"""SQLite database engine for Smart Plant Cockpit."""

from __future__ import annotations

import datetime
import logging
import sqlite3
from typing import Any

_LOGGER = logging.getLogger(__name__)


def parse_float(val: Any) -> float | None:
    """Safely parse a numeric state into float."""
    try:
        return float(val)
    except (TypeError, ValueError):
        return None


def is_winter_season(today: datetime.date | None = None) -> bool:
    """Return True during Northern Hemisphere winter dormancy (Nov–Feb)."""
    d = today or datetime.date.today()
    return d.month in (11, 12, 1, 2)


class PlantDatabase:
    """Thread-safe SQLite wrapper (intended to be called via hass.async_add_executor_job)."""

    def __init__(self, db_path: str) -> None:
        self.db_path = db_path
        self.init_db()

    def _connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn

    def init_db(self) -> None:
        """Create tables if they do not exist."""
        with self._connect() as conn:
            cur = conn.cursor()
            cur.execute("""
                CREATE TABLE IF NOT EXISTS plants (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    botanical_name TEXT DEFAULT '',
                    category TEXT DEFAULT 'Foliage',
                    location TEXT DEFAULT 'Wohnzimmer',
                    photo_filename TEXT DEFAULT '',
                    moisture_entity_id TEXT DEFAULT '',
                    temp_entity_id TEXT DEFAULT '',
                    pump_entity_id TEXT DEFAULT '',
                    pump_duration_sec INTEGER DEFAULT 10,
                    moisture_min REAL DEFAULT 30.0,
                    moisture_max REAL DEFAULT 75.0,
                    watering_interval_days INTEGER DEFAULT 7,
                    fertilize_interval_days INTEGER DEFAULT 30,
                    light_requirement TEXT DEFAULT 'Bright indirect',
                    toxicity TEXT DEFAULT 'Unknown',
                    care_notes TEXT DEFAULT '',
                    last_watered_at TEXT,
                    last_fertilized_at TEXT,
                    last_repotted_at TEXT,
                    last_moisture_pct REAL,
                    last_temp_c REAL,
                    last_updated TEXT,
                    created_at TEXT NOT NULL
                )
            """)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS daily_moisture (
                    date TEXT NOT NULL,
                    plant_id INTEGER NOT NULL,
                    moisture_pct REAL,
                    temp_c REAL,
                    PRIMARY KEY (date, plant_id)
                )
            """)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS care_log (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    plant_id INTEGER NOT NULL,
                    plant_name TEXT NOT NULL,
                    action TEXT NOT NULL,
                    logged_at TEXT NOT NULL,
                    moisture_before REAL,
                    moisture_after REAL,
                    notes TEXT DEFAULT ''
                )
            """)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS plant_photos (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    plant_id INTEGER NOT NULL,
                    filename TEXT NOT NULL,
                    caption TEXT DEFAULT '',
                    taken_at TEXT NOT NULL
                )
            """)
            conn.commit()

    def add_plant(self, data: dict[str, Any]) -> int:
        """Insert a new plant and return its ID."""
        now_iso = datetime.datetime.now().isoformat(timespec="seconds")
        with self._connect() as conn:
            cur = conn.cursor()
            cur.execute(
                """
                INSERT INTO plants (
                    name, botanical_name, category, location, photo_filename,
                    moisture_entity_id, temp_entity_id, pump_entity_id, pump_duration_sec,
                    moisture_min, moisture_max, watering_interval_days, fertilize_interval_days,
                    light_requirement, toxicity, care_notes,
                    last_watered_at, last_fertilized_at, last_repotted_at, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    (data.get("name") or "New Plant").strip(),
                    (data.get("botanical_name") or "").strip(),
                    (data.get("category") or "Foliage").strip(),
                    (data.get("location") or "Wohnzimmer").strip(),
                    (data.get("photo_filename") or "").strip(),
                    (data.get("moisture_entity_id") or "").strip(),
                    (data.get("temp_entity_id") or "").strip(),
                    (data.get("pump_entity_id") or "").strip(),
                    int(data.get("pump_duration_sec") or 10),
                    float(data.get("moisture_min") if data.get("moisture_min") is not None else 30.0),
                    float(data.get("moisture_max") if data.get("moisture_max") is not None else 75.0),
                    int(data.get("watering_interval_days") or 7),
                    int(data.get("fertilize_interval_days") or 30),
                    (data.get("light_requirement") or "Bright indirect").strip(),
                    (data.get("toxicity") or "Unknown").strip(),
                    (data.get("care_notes") or "").strip(),
                    data.get("last_watered_at") or now_iso,
                    data.get("last_fertilized_at"),
                    data.get("last_repotted_at"),
                    now_iso,
                ),
            )
            plant_id = int(cur.lastrowid)
            if data.get("photo_filename"):
                cur.execute(
                    "INSERT INTO plant_photos (plant_id, filename, caption, taken_at) VALUES (?, ?, ?, ?)",
                    (plant_id, data["photo_filename"], "Initial photo", now_iso),
                )
            conn.commit()
            return plant_id

    def update_plant(self, plant_id: int, data: dict[str, Any]) -> bool:
        """Update fields of an existing plant."""
        allowed = {
            "name", "botanical_name", "category", "location", "photo_filename",
            "moisture_entity_id", "temp_entity_id", "pump_entity_id", "pump_duration_sec",
            "moisture_min", "moisture_max", "watering_interval_days", "fertilize_interval_days",
            "light_requirement", "toxicity", "care_notes",
            "last_watered_at", "last_fertilized_at", "last_repotted_at",
        }
        updates = {k: v for k, v in data.items() if k in allowed}
        if not updates:
            return False
        cols = ", ".join(f"{k} = ?" for k in updates)
        vals = list(updates.values()) + [plant_id]
        with self._connect() as conn:
            cur = conn.cursor()
            cur.execute(f"UPDATE plants SET {cols} WHERE id = ?", vals)
            conn.commit()
            return cur.rowcount > 0

    def delete_plant(self, plant_id: int) -> bool:
        """Delete a plant and its associated history."""
        with self._connect() as conn:
            cur = conn.cursor()
            cur.execute("DELETE FROM daily_moisture WHERE plant_id = ?", (plant_id,))
            cur.execute("DELETE FROM care_log WHERE plant_id = ?", (plant_id,))
            cur.execute("DELETE FROM plant_photos WHERE plant_id = ?", (plant_id,))
            cur.execute("DELETE FROM plants WHERE id = ?", (plant_id,))
            conn.commit()
            return cur.rowcount > 0

    def add_photo(self, plant_id: int, filename: str, caption: str = "", set_primary: bool = True) -> bool:
        """Attach a photo to a plant's gallery and optionally make it the cover photo."""
        now_iso = datetime.datetime.now().isoformat(timespec="seconds")
        with self._connect() as conn:
            cur = conn.cursor()
            cur.execute(
                "INSERT INTO plant_photos (plant_id, filename, caption, taken_at) VALUES (?, ?, ?, ?)",
                (plant_id, filename, caption.strip(), now_iso),
            )
            if set_primary:
                cur.execute(
                    "UPDATE plants SET photo_filename = ? WHERE id = ?",
                    (filename, plant_id),
                )
            conn.commit()
            return True

    def set_primary_photo(self, plant_id: int, filename: str) -> bool:
        """Set an existing gallery photo as the plant's cover image."""
        with self._connect() as conn:
            cur = conn.cursor()
            cur.execute(
                "UPDATE plants SET photo_filename = ? WHERE id = ?",
                (filename, plant_id),
            )
            conn.commit()
            return cur.rowcount > 0

    def delete_photo(self, plant_id: int, photo_id: int) -> str | None:
        """Delete a photo from plant_photos and update cover image if needed."""
        with self._connect() as conn:
            cur = conn.cursor()
            cur.execute(
                "SELECT filename FROM plant_photos WHERE id = ? AND plant_id = ?",
                (photo_id, plant_id),
            )
            row = cur.fetchone()
            if not row:
                return None
            fname = row["filename"]
            cur.execute("DELETE FROM plant_photos WHERE id = ?", (photo_id,))
            cur.execute("SELECT photo_filename FROM plants WHERE id = ?", (plant_id,))
            prow = cur.fetchone()
            if prow and prow["photo_filename"] == fname:
                cur.execute(
                    "SELECT filename FROM plant_photos WHERE plant_id = ? ORDER BY taken_at DESC LIMIT 1",
                    (plant_id,),
                )
                nxt = cur.fetchone()
                cur.execute(
                    "UPDATE plants SET photo_filename = ? WHERE id = ?",
                    (nxt["filename"] if nxt else "", plant_id),
                )
            conn.commit()
            return fname

    def log_care(
        self,
        plant_id: int,
        action: str,
        notes: str = "",
        moisture_before: float | None = None,
        moisture_after: float | None = None,
    ) -> bool:
        """Log a care event (watered, fertilized, repotted, pump, ai_check, note)."""
        now_iso = datetime.datetime.now().isoformat(timespec="seconds")
        with self._connect() as conn:
            cur = conn.cursor()
            cur.execute("SELECT name, last_moisture_pct FROM plants WHERE id = ?", (plant_id,))
            row = cur.fetchone()
            if not row:
                return False
            m_before = moisture_before if moisture_before is not None else row["last_moisture_pct"]
            cur.execute(
                """
                INSERT INTO care_log (plant_id, plant_name, action, logged_at, moisture_before, moisture_after, notes)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (plant_id, row["name"], action, now_iso, m_before, moisture_after, notes.strip()),
            )
            if action in ("watered", "pump"):
                cur.execute("UPDATE plants SET last_watered_at = ? WHERE id = ?", (now_iso, plant_id))
            elif action == "fertilized":
                cur.execute("UPDATE plants SET last_fertilized_at = ? WHERE id = ?", (now_iso, plant_id))
            elif action == "repotted":
                cur.execute("UPDATE plants SET last_repotted_at = ? WHERE id = ?", (now_iso, plant_id))
            conn.commit()
            return True

    def water_location(self, location: str, notes: str = "Group watering") -> int:
        """Mark all plants in a given location (e.g. 'Kakteen-Regal') as watered."""
        with self._connect() as conn:
            cur = conn.cursor()
            cur.execute("SELECT id FROM plants WHERE location = ?", (location,))
            ids = [r["id"] for r in cur.fetchall()]
        for pid in ids:
            self.log_care(pid, "watered", notes=notes)
        return len(ids)

    def sync_sensor_readings(
        self,
        readings: dict[int, dict[str, float | None]],
        watering_jump_pct: float = 20.0,
    ) -> list[dict[str, Any]]:
        """Update live sensor readings, write daily snapshot, and auto-detect watering jumps."""
        today_str = datetime.date.today().isoformat()
        now_iso = datetime.datetime.now().isoformat(timespec="seconds")
        auto_watered: list[dict[str, Any]] = []

        with self._connect() as conn:
            cur = conn.cursor()
            for pid, r in readings.items():
                m_pct = r.get("moisture_pct")
                temp_c = r.get("temp_c")
                cur.execute("SELECT name, last_moisture_pct, last_watered_at FROM plants WHERE id = ?", (pid,))
                row = cur.fetchone()
                if not row:
                    continue
                prev_m = row["last_moisture_pct"]
                # Auto-detect manual watering when soil moisture jumps significantly
                if (
                    m_pct is not None
                    and prev_m is not None
                    and (m_pct - prev_m) >= watering_jump_pct
                    and (not row["last_watered_at"] or row["last_watered_at"][:10] != today_str)
                ):
                    cur.execute(
                        """
                        INSERT INTO care_log (plant_id, plant_name, action, logged_at, moisture_before, moisture_after, notes)
                        VALUES (?, ?, 'watered', ?, ?, ?, ?)
                        """,
                        (pid, row["name"], now_iso, prev_m, m_pct, f"Auto-detected moisture jump (+{round(m_pct - prev_m)}%)"),
                    )
                    cur.execute("UPDATE plants SET last_watered_at = ? WHERE id = ?", (now_iso, pid))
                    auto_watered.append({"plant_id": pid, "name": row["name"], "from": prev_m, "to": m_pct})

                cur.execute(
                    """
                    UPDATE plants
                    SET last_moisture_pct = COALESCE(?, last_moisture_pct),
                        last_temp_c = COALESCE(?, last_temp_c),
                        last_updated = ?
                    WHERE id = ?
                    """,
                    (m_pct, temp_c, now_iso, pid),
                )
                if m_pct is not None or temp_c is not None:
                    cur.execute(
                        """
                        INSERT INTO daily_moisture (date, plant_id, moisture_pct, temp_c)
                        VALUES (?, ?, ?, ?)
                        ON CONFLICT(date, plant_id) DO UPDATE SET
                            moisture_pct = COALESCE(excluded.moisture_pct, daily_moisture.moisture_pct),
                            temp_c = COALESCE(excluded.temp_c, daily_moisture.temp_c)
                        """,
                        (today_str, pid, m_pct, temp_c),
                    )
            conn.commit()
        return auto_watered

    def get_dashboard_data(self, winter_factor: float = 1.5) -> dict[str, Any]:
        """Return full JSON-serializable payload for WebSocket API and status sensor."""
        today = datetime.date.today()
        winter = is_winter_season(today)
        with self._connect() as conn:
            cur = conn.cursor()
            cur.execute("SELECT * FROM plants ORDER BY location ASC, name ASC")
            plants = [dict(r) for r in cur.fetchall()]

            for p in plants:
                pid = p["id"]
                cur.execute(
                    "SELECT date, moisture_pct, temp_c FROM daily_moisture WHERE plant_id = ? ORDER BY date DESC LIMIT 90",
                    (pid,),
                )
                p["history"] = [dict(r) for r in cur.fetchall()][::-1]

                cur.execute(
                    "SELECT id, filename, caption, taken_at FROM plant_photos WHERE plant_id = ? ORDER BY taken_at DESC LIMIT 30",
                    (pid,),
                )
                p["photos"] = [dict(r) for r in cur.fetchall()]

                # Effective watering interval (slower in winter, especially for cacti/succulents!)
                base_int = max(1, int(p.get("watering_interval_days") or 7))
                eff_int = int(round(base_int * winter_factor)) if winter else base_int
                p["effective_watering_interval"] = eff_int

                # Days since last watering & due calculation
                days_since_water = None
                if p.get("last_watered_at"):
                    try:
                        days_since_water = (today - datetime.date.fromisoformat(p["last_watered_at"][:10])).days
                    except ValueError:
                        pass
                p["days_since_watered"] = days_since_water
                p["days_until_water"] = (eff_int - days_since_water) if days_since_water is not None else 0

                # Fertilize due
                fert_int = max(7, int(p.get("fertilize_interval_days") or 30))
                days_since_fert = None
                if p.get("last_fertilized_at"):
                    try:
                        days_since_fert = (today - datetime.date.fromisoformat(p["last_fertilized_at"][:10])).days
                    except ValueError:
                        pass
                p["days_since_fertilized"] = days_since_fert
                p["fertilize_due"] = (not winter) and (days_since_fert is None or days_since_fert >= fert_int)

                # Overall health status: thirsty / overwatered / ok
                m_pct = p.get("last_moisture_pct")
                m_min = p.get("moisture_min") if p.get("moisture_min") is not None else 30.0
                m_max = p.get("moisture_max") if p.get("moisture_max") is not None else 75.0
                if p.get("moisture_entity_id") and m_pct is not None:
                    if m_pct < m_min:
                        p["status"] = "thirsty"
                    elif m_pct > m_max:
                        p["status"] = "wet"
                    else:
                        p["status"] = "ok"
                else:
                    if p["days_until_water"] <= 0:
                        p["status"] = "thirsty"
                    elif p["days_until_water"] <= 2:
                        p["status"] = "soon"
                    else:
                        p["status"] = "ok"

            cur.execute("SELECT * FROM care_log ORDER BY logged_at DESC, id DESC LIMIT 120")
            care_log = [dict(r) for r in cur.fetchall()]

        thirsty = [p for p in plants if p["status"] == "thirsty"]
        fert_due = [p for p in plants if p["fertilize_due"]]
        with_sensor = [p for p in plants if p.get("moisture_entity_id")]
        locations = sorted({p["location"] for p in plants if p.get("location")})

        return {
            "generated_at": datetime.datetime.now().strftime("%d.%m.%Y %H:%M:%S"),
            "is_winter": winter,
            "total_plants": len(plants),
            "thirsty_count": len(thirsty),
            "fertilize_due_count": len(fert_due),
            "sensor_linked_count": len(with_sensor),
            "locations": locations,
            "plants": plants,
            "care_log": care_log,
        }
