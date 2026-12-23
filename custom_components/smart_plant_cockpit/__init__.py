"""Smart Plant Cockpit integration for Home Assistant."""

from __future__ import annotations

import asyncio
import base64
import datetime
import logging
import os
import uuid
from typing import Any

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED, Platform
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers import (
    area_registry as ar,
    device_registry as dr,
    entity_registry as er,
)
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_call_later, async_track_time_change

from .ai_vision import async_diagnose_plant, async_identify_plant
from .const import (
    CONF_GEMINI_API_KEY,
    CONF_NOTIFY_HOUR,
    CONF_NOTIFY_SERVICE,
    CONF_SHOW_SIDEBAR,
    CONF_WATERING_JUMP_PCT,
    CONF_WINTER_FACTOR,
    DB_FILENAME,
    DEFAULT_GEMINI_API_KEY,
    DEFAULT_NOTIFY_HOUR,
    DEFAULT_NOTIFY_SERVICE,
    DEFAULT_SHOW_SIDEBAR,
    DEFAULT_WATERING_JUMP_PCT,
    DEFAULT_WINTER_FACTOR,
    DOMAIN,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    PHOTOS_SUBDIR,
    PHOTOS_URL_PATH,
    SIGNAL_DATA_UPDATED,
    STATIC_URL_PATH,
)
from .database import PlantDatabase, parse_float
from .websocket_api import async_register_websocket_api

_LOGGER = logging.getLogger(__name__)
PLATFORMS = [Platform.SENSOR]


class SmartPlantManager:
    """Coordinates SQLite plant database, HA soil sensors, pumps, photos, and Gemini Vision."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.db = PlantDatabase(hass.config.path(DB_FILENAME))
        self.photos_dir = hass.config.path("www", PHOTOS_SUBDIR)
        os.makedirs(self.photos_dir, exist_ok=True)
        self._unsubs: list[Any] = []

    @property
    def gemini_api_key(self) -> str:
        return str(self.entry.options.get(CONF_GEMINI_API_KEY, DEFAULT_GEMINI_API_KEY)).strip()

    @property
    def notify_service(self) -> str:
        return str(self.entry.options.get(CONF_NOTIFY_SERVICE, DEFAULT_NOTIFY_SERVICE)).strip()

    @property
    def notify_hour(self) -> int:
        return int(self.entry.options.get(CONF_NOTIFY_HOUR, DEFAULT_NOTIFY_HOUR))

    @property
    def watering_jump_pct(self) -> float:
        return float(self.entry.options.get(CONF_WATERING_JUMP_PCT, DEFAULT_WATERING_JUMP_PCT))

    @property
    def winter_factor(self) -> float:
        return float(self.entry.options.get(CONF_WINTER_FACTOR, DEFAULT_WINTER_FACTOR))

    def discover_plant_sensors(self) -> dict[str, Any]:
        """Auto-discover soil moisture sensors, temp sensors, and pump switches in HA."""
        ent_reg = er.async_get(self.hass)
        dev_reg = dr.async_get(self.hass)
        area_reg = ar.async_get(self.hass)

        temp_by_dev: dict[str, str] = {}
        for e in ent_reg.entities.values():
            if e.device_id and not e.disabled and e.entity_id.startswith("sensor."):
                low = e.entity_id.lower()
                if "temp" in low:
                    temp_by_dev[e.device_id] = e.entity_id

        moisture_sensors: list[dict[str, Any]] = []
        pumps: list[dict[str, str]] = []

        for st in self.hass.states.async_all("sensor"):
            eid = st.entity_id
            low = eid.lower()
            attrs = st.attributes
            dc = attrs.get("device_class")
            is_soil = (
                dc == "moisture"
                or "soil_moisture" in low
                or "bodenfeuchte" in low
                or ("sgs01" in low and ("humidity" in low or "luftfeuchtigkeit" in low))
            )
            if not is_soil:
                continue
            e_entry = ent_reg.async_get(eid)
            if e_entry and (e_entry.disabled or e_entry.hidden_by is not None):
                continue
            dev_id = e_entry.device_id if e_entry else None
            dev = dev_reg.async_get(dev_id) if dev_id else None
            area_id = (e_entry.area_id if e_entry else None) or (dev.area_id if dev else None)
            area = area_reg.async_get_area(area_id) if area_id else None

            raw_name = (dev.name_by_user or dev.name) if dev else attrs.get("friendly_name", eid)
            clean_name = (
                raw_name.replace(" Feuchtigkeit", "")
                .replace(" Luftfeuchtigkeit", "")
                .replace(" Soil moisture", "")
                .replace("TU ", "")
                .strip()
            )
            is_cactus = any(k in clean_name.lower() for k in ("kaktus", "cactus", "sansev", "sansi", "sukkul", "aloe"))
            moisture_sensors.append(
                {
                    "entity_id": eid,
                    "name": clean_name,
                    "location": area.name if area else ("Kakteen-Regal" if is_cactus else "Wohnzimmer"),
                    "category": "Cactus / Succulent" if is_cactus else "Foliage",
                    "temp_entity_id": temp_by_dev.get(dev_id, "") if dev_id else "",
                    "current_pct": parse_float(st.state),
                }
            )

        for st in self.hass.states.async_all("switch"):
            low = st.entity_id.lower()
            fn = (st.attributes.get("friendly_name") or st.entity_id).lower()
            if any(k in low or k in fn for k in ("pump", "wasser", "bewaess", "irrigat", "valve", "water")):
                pumps.append({"entity_id": st.entity_id, "name": st.attributes.get("friendly_name", st.entity_id)})

        return {"moisture_sensors": moisture_sensors, "pumps": pumps}

    async def async_import_discovered_sensors(self) -> int:
        """Import any newly discovered soil moisture sensors not yet linked to a plant."""
        disc = self.discover_plant_sensors()["moisture_sensors"]
        data = await self.async_get_data()
        existing_eids = {p["moisture_entity_id"] for p in data["plants"] if p.get("moisture_entity_id")}

        count = 0
        for s in disc:
            if s["entity_id"] in existing_eids:
                continue
            is_cactus = s["category"] == "Cactus / Succulent"
            await self.hass.async_add_executor_job(
                self.db.add_plant,
                {
                    "name": s["name"],
                    "category": s["category"],
                    "location": s["location"],
                    "moisture_entity_id": s["entity_id"],
                    "temp_entity_id": s["temp_entity_id"],
                    "moisture_min": 10.0 if is_cactus else 30.0,
                    "moisture_max": 45.0 if is_cactus else 75.0,
                    "watering_interval_days": 21 if is_cactus else 7,
                    "fertilize_interval_days": 45 if is_cactus else 21,
                    "light_requirement": "Vollsonnig / Hell" if is_cactus else "Hell, indirekt",
                },
            )
            count += 1

        if count > 0:
            await self.async_sync_sensors()
        return count

    async def async_sync_sensors(self, _now: Any = None, *, notify: bool = False) -> None:
        """Read live moisture & temperature values from HA and persist daily snapshots."""
        data = await self.hass.async_add_executor_job(self.db.get_dashboard_data, self.winter_factor)
        readings: dict[int, dict[str, float | None]] = {}
        for p in data["plants"]:
            m_eid = p.get("moisture_entity_id")
            t_eid = p.get("temp_entity_id")
            if not m_eid and not t_eid:
                continue
            m_val = None
            t_val = None
            if m_eid:
                st = self.hass.states.get(m_eid)
                if st:
                    m_val = parse_float(st.state)
            if t_eid:
                st = self.hass.states.get(t_eid)
                if st:
                    t_val = parse_float(st.state)
            readings[p["id"]] = {"moisture_pct": m_val, "temp_c": t_val}

        if readings:
            await self.hass.async_add_executor_job(
                self.db.sync_sensor_readings, readings, self.watering_jump_pct
            )
        if notify:
            await self.async_send_watering_reminder()
        async_dispatcher_send(self.hass, SIGNAL_DATA_UPDATED)

    async def async_send_watering_reminder(self) -> None:
        """Send a consolidated daily watering reminder for thirsty plants."""
        data = await self.async_get_data()
        thirsty = [p for p in data["plants"] if p["status"] == "thirsty"]
        if not thirsty:
            return
        lines = []
        for p in thirsty[:10]:
            if p.get("moisture_entity_id") and p.get("last_moisture_pct") is not None:
                detail = f"{round(p['last_moisture_pct'])}% (min {round(p['moisture_min'])}%)"
            else:
                detail = f"fällig ({p.get('days_since_watered', '?')}d seit letztem Gießen)"
            lines.append(f"- {p['name']} ({p['location']}): {detail}")
        title = f"🪴 {len(thirsty)} Pflanze{'n' if len(thirsty) > 1 else ''} brauchen Wasser"
        msg = "\n".join(lines)

        await self.hass.services.async_call(
            "persistent_notification",
            "create",
            {
                "notification_id": "spc_watering_reminder",
                "title": title,
                "message": f"{msg}\n\nÖffne **[Plant Cockpit](/{PANEL_URL_PATH})**.",
            },
            blocking=False,
        )
        if self.notify_service and "." in self.notify_service:
            dom, srv = self.notify_service.split(".", 1)
            try:
                await self.hass.services.async_call(
                    dom, srv, {"title": title, "message": msg}, blocking=False
                )
            except Exception as err:  # noqa: BLE001
                _LOGGER.warning("Could not send plant reminder via %s: %s", self.notify_service, err)

    async def async_get_data(self) -> dict[str, Any]:
        data = await self.hass.async_add_executor_job(self.db.get_dashboard_data, self.winter_factor)
        data["ai_enabled"] = bool(self.gemini_api_key)
        data["photos_url_base"] = PHOTOS_URL_PATH
        data["discovered"] = self.discover_plant_sensors()
        return data

    async def async_add_plant(self, plant: dict[str, Any]) -> int:
        pid = await self.hass.async_add_executor_job(self.db.add_plant, plant)
        await self.async_sync_sensors()
        return pid

    async def async_update_plant(self, plant_id: int, plant: dict[str, Any]) -> None:
        await self.hass.async_add_executor_job(self.db.update_plant, plant_id, plant)
        await self.async_sync_sensors()

    async def async_delete_plant(self, plant_id: int) -> None:
        await self.hass.async_add_executor_job(self.db.delete_plant, plant_id)
        async_dispatcher_send(self.hass, SIGNAL_DATA_UPDATED)

    async def async_log_care(self, plant_id: int, action: str, notes: str = "") -> None:
        await self.hass.async_add_executor_job(self.db.log_care, plant_id, action, notes)
        async_dispatcher_send(self.hass, SIGNAL_DATA_UPDATED)

    async def async_water_location(self, location: str, notes: str = "Group watering") -> int:
        cnt = await self.hass.async_add_executor_job(self.db.water_location, location, notes)
        async_dispatcher_send(self.hass, SIGNAL_DATA_UPDATED)
        return cnt

    async def async_trigger_pump(self, plant_id: int, duration_sec: int | None = None) -> None:
        """Turn on the linked watering pump switch for duration_sec and guarantee turning it off."""
        data = await self.async_get_data()
        plant = next((p for p in data["plants"] if p["id"] == plant_id), None)
        if not plant or not plant.get("pump_entity_id"):
            raise ValueError("No watering pump switch linked to this plant.")
        switch_eid = plant["pump_entity_id"]
        dur = max(1, min(120, int(duration_sec or plant.get("pump_duration_sec") or 10)))

        await self.hass.services.async_call("switch", "turn_on", {"entity_id": switch_eid}, blocking=True)
        try:
            await asyncio.sleep(dur)
        finally:
            await self.hass.services.async_call("switch", "turn_off", {"entity_id": switch_eid}, blocking=True)

        await self.hass.async_add_executor_job(
            self.db.log_care, plant_id, "pump", f"Pump {switch_eid} ran for {dur}s"
        )
        async_dispatcher_send(self.hass, SIGNAL_DATA_UPDATED)

    async def async_save_photo(
        self,
        image_b64: str,
        mime_type: str = "image/jpeg",
        plant_id: int | None = None,
        caption: str = "",
    ) -> str:
        """Decode a base64 photo and save it to /config/www/smart_plant_cockpit/."""
        raw_b64 = image_b64.split(",", 1)[1] if "," in image_b64 else image_b64
        ext = "png" if "png" in mime_type else ("webp" if "webp" in mime_type else "jpg")
        filename = f"plant_{datetime.datetime.now().strftime('%Y%m%d_%H%M%S')}_{uuid.uuid4().hex[:6]}.{ext}"
        filepath = os.path.join(self.photos_dir, filename)
        img_bytes = base64.b64decode(raw_b64)

        def _write() -> None:
            os.makedirs(self.photos_dir, exist_ok=True)
            with open(filepath, "wb") as f:
                f.write(img_bytes)

        await self.hass.async_add_executor_job(_write)
        if plant_id:
            await self.hass.async_add_executor_job(self.db.add_photo, plant_id, filename, caption, True)
            async_dispatcher_send(self.hass, SIGNAL_DATA_UPDATED)
        return filename

    async def async_import_photo_url(
        self,
        url: str,
        plant_id: int | None = None,
        caption: str = "",
        set_primary: bool = False,
    ) -> str:
        """Download an image from a web URL server-side and save it locally."""
        clean_url = (url or "").strip()
        if not clean_url.startswith(("http://", "https://")):
            raise ValueError("URL muss mit http:// oder https:// beginnen.")
        session = async_get_clientsession(self.hass)
        headers = {"User-Agent": "SmartPlantCockpit/1.1 (Home Assistant)"}
        async with session.get(clean_url, headers=headers, timeout=25) as resp:
            if resp.status != 200:
                raise RuntimeError(f"Bild-Download fehlgeschlagen (HTTP {resp.status}).")
            ctype = (resp.headers.get("Content-Type") or "").lower()
            img_bytes = await resp.read()
        if len(img_bytes) > 12 * 1024 * 1024:
            raise ValueError("Bild ist größer als 12 MB.")
        ext = "png" if "png" in ctype or clean_url.lower().endswith(".png") else (
            "webp" if "webp" in ctype or clean_url.lower().endswith(".webp") else "jpg"
        )
        filename = f"plant_{datetime.datetime.now().strftime('%Y%m%d_%H%M%S')}_{uuid.uuid4().hex[:6]}.{ext}"
        filepath = os.path.join(self.photos_dir, filename)

        def _write() -> None:
            os.makedirs(self.photos_dir, exist_ok=True)
            with open(filepath, "wb") as f:
                f.write(img_bytes)

        await self.hass.async_add_executor_job(_write)
        if plant_id:
            # Make primary automatically if plant currently has no cover photo
            data = await self.hass.async_add_executor_job(self.db.get_dashboard_data, self.winter_factor)
            pl = next((x for x in data["plants"] if x["id"] == plant_id), None)
            make_primary = set_primary or (pl is not None and not pl.get("photo_filename"))
            await self.hass.async_add_executor_job(
                self.db.add_photo, plant_id, filename, caption or "Web-Bild", make_primary
            )
            async_dispatcher_send(self.hass, SIGNAL_DATA_UPDATED)
        return filename

    async def async_search_web_images(self, query: str) -> list[dict[str, str]]:
        """Search iNaturalist (primary, curated botanical photos) with Wikimedia Commons fallback."""
        q = (query or "").strip()
        if not q:
            return []
        session = async_get_clientsession(self.hass)
        headers = {"User-Agent": "SmartPlantCockpit/1.1 (Home Assistant; https://github.com/AndreasConradCH)"}
        results: list[dict[str, str]] = []
        seen_urls: set[str] = set()

        # 1. Primary: iNaturalist Taxa API (free, no key, curated botanical photos, supports DE + EN + Latin)
        inat_locale = "de" if (self.hass.config.language or "en").startswith("de") else "en"
        try:
            async with session.get(
                "https://api.inaturalist.org/v1/taxa",
                params={"q": q, "per_page": "4", "locale": inat_locale},
                headers=headers,
                timeout=12,
            ) as resp:
                if resp.status == 200:
                    idata = await resp.json()
                    taxa = idata.get("results") or []
                    if taxa:
                        top_taxon = taxa[0]
                        top_id = top_taxon.get("id")
                        top_label = top_taxon.get("preferred_common_name") or top_taxon.get("name") or q
                        # Fetch curated taxon_photos gallery for best matching plant species
                        if top_id:
                            async with session.get(
                                f"https://api.inaturalist.org/v1/taxa/{top_id}",
                                headers=headers,
                                timeout=12,
                            ) as resp2:
                                if resp2.status == 200:
                                    d2 = await resp2.json()
                                    tphotos = ((d2.get("results") or [{}])[0]).get("taxon_photos") or []
                                    for idx, tp in enumerate(tphotos):
                                        ph = tp.get("photo") or {}
                                        thumb = ph.get("medium_url") or ph.get("square_url")
                                        full = ph.get("large_url") or ph.get("medium_url") or ph.get("original_url")
                                        if thumb and full and full not in seen_urls:
                                            seen_urls.add(full)
                                            results.append({
                                                "title": f"{top_label} #{idx + 1}"[:60],
                                                "thumb_url": thumb,
                                                "full_url": full,
                                            })
                                        if len(results) >= 8:
                                            break
                        # Supplement with default photos from other matching taxa if < 8
                        for t in taxa:
                            if len(results) >= 8:
                                break
                            dp = t.get("default_photo") or {}
                            thumb = dp.get("medium_url")
                            full = dp.get("large_url") or dp.get("medium_url")
                            lbl = t.get("preferred_common_name") or t.get("name") or q
                            if thumb and full and full not in seen_urls:
                                seen_urls.add(full)
                                results.append({
                                    "title": lbl[:60],
                                    "thumb_url": thumb,
                                    "full_url": full,
                                })
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("iNaturalist search fallback triggered for '%s': %s", q, err)

        if len(results) >= 4:
            return results[:8]

        # 2. Fallback: Wikimedia Commons API (if iNaturalist returned < 4 photos)
        try:
            params = {
                "action": "query",
                "generator": "search",
                "gsrnamespace": "6",
                "gsrsearch": f"{q} filetype:bitmap",
                "gsrlimit": "12",
                "prop": "imageinfo",
                "iiprop": "url|mime",
                "iiurlwidth": "480",
                "format": "json",
            }
            async with session.get(
                "https://commons.wikimedia.org/w/api.php",
                params=params,
                headers=headers,
                timeout=15,
            ) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    if not data.get("error"):
                        pages = (data.get("query") or {}).get("pages") or {}
                        for page in pages.values():
                            infos = page.get("imageinfo") or []
                            if not infos:
                                continue
                            info = infos[0]
                            mime = (info.get("mime") or "").lower()
                            if mime not in ("image/jpeg", "image/png", "image/webp"):
                                continue
                            thumb = info.get("thumburl") or info.get("url")
                            full = info.get("thumburl") or info.get("url")
                            if not thumb or full in seen_urls:
                                continue
                            seen_urls.add(full)
                            title = (page.get("title") or "").replace("File:", "").rsplit(".", 1)[0]
                            results.append({"title": title[:60], "thumb_url": thumb, "full_url": full})
                            if len(results) >= 8:
                                break
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Wikimedia fallback failed for '%s': %s", q, err)

        return results[:8]

    async def async_set_primary_photo(self, plant_id: int, filename: str) -> None:
        await self.hass.async_add_executor_job(self.db.set_primary_photo, plant_id, filename)
        async_dispatcher_send(self.hass, SIGNAL_DATA_UPDATED)

    async def async_delete_photo(self, plant_id: int, photo_id: int) -> None:
        fname = await self.hass.async_add_executor_job(self.db.delete_photo, plant_id, photo_id)
        if fname:
            fp = os.path.join(self.photos_dir, fname)
            if os.path.isfile(fp):
                try:
                    await self.hass.async_add_executor_job(os.remove, fp)
                except OSError:
                    pass
        async_dispatcher_send(self.hass, SIGNAL_DATA_UPDATED)

    async def async_ai_identify(self, image_b64: str, mime_type: str = "image/jpeg") -> dict[str, Any]:
        raw_b64 = image_b64.split(",", 1)[1] if "," in image_b64 else image_b64
        session = async_get_clientsession(self.hass)
        lang = self.hass.config.language or "de"
        return await async_identify_plant(session, self.gemini_api_key, raw_b64, mime_type, lang)

    async def async_ai_diagnose(self, plant_id: int, image_b64: str, mime_type: str = "image/jpeg") -> str:
        raw_b64 = image_b64.split(",", 1)[1] if "," in image_b64 else image_b64
        data = await self.async_get_data()
        plant = next((p for p in data["plants"] if p["id"] == plant_id), None)
        name = plant["name"] if plant else ""
        session = async_get_clientsession(self.hass)
        lang = self.hass.config.language or "de"
        diagnosis = await async_diagnose_plant(session, self.gemini_api_key, raw_b64, mime_type, name, lang)
        await self.hass.async_add_executor_job(
            self.db.log_care, plant_id, "ai_check", diagnosis[:400]
        )
        async_dispatcher_send(self.hass, SIGNAL_DATA_UPDATED)
        return diagnosis

    async def async_start(self) -> None:
        """Start periodic sensor sync (every 30 min) and daily watering reminder."""
        self._unsubs.append(
            async_track_time_change(
                self.hass,
                lambda _now: self.hass.async_create_task(self.async_sync_sensors()),
                minute=[0, 30],
                second=15,
            )
        )
        self._unsubs.append(
            async_track_time_change(
                self.hass,
                lambda _now: self.hass.async_create_task(self.async_sync_sensors(notify=True)),
                hour=self.notify_hour,
                minute=0,
                second=0,
            )
        )
        if self.hass.is_running:
            await self.async_sync_sensors()
        else:
            @callback
            def _on_ha_started(_event: Event) -> None:
                self._unsubs.append(
                    async_call_later(
                        self.hass,
                        15,
                        lambda _now: self.hass.async_create_task(self.async_sync_sensors()),
                    )
                )

            self._unsubs.append(
                self.hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _on_ha_started)
            )

    def stop(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Smart Plant Cockpit from a config entry."""
    hass.data.setdefault(DOMAIN, {})
    manager = SmartPlantManager(hass, entry)
    hass.data[DOMAIN]["manager"] = manager

    async_register_websocket_api(hass)

    if not hass.data[DOMAIN].get("static_registered"):
        frontend_dir = os.path.join(os.path.dirname(__file__), "frontend")
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(STATIC_URL_PATH, frontend_dir, cache_headers=False),
                StaticPathConfig(PHOTOS_URL_PATH, manager.photos_dir, cache_headers=False),
            ]
        )
        hass.data[DOMAIN]["static_registered"] = True

    show_sidebar = entry.options.get(CONF_SHOW_SIDEBAR, DEFAULT_SHOW_SIDEBAR)
    if show_sidebar:
        await panel_custom.async_register_panel(
            hass,
            webcomponent_name="smart-plant-cockpit-panel",
            frontend_url_path=PANEL_URL_PATH,
            sidebar_title=PANEL_TITLE,
            sidebar_icon=PANEL_ICON,
            module_url=f"{STATIC_URL_PATH}/smart-plant-cockpit-panel.js?v=1.1.0",
            embed_iframe=False,
            require_admin=False,
        )

    await manager.async_start()
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_reload_entry))
    return True


async def _async_reload_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    manager: SmartPlantManager | None = hass.data.get(DOMAIN, {}).pop("manager", None)
    if manager:
        manager.stop()
    frontend.async_remove_panel(hass, PANEL_URL_PATH)
    return unload_ok
