"""Native Home Assistant WebSocket API for Smart Plant Cockpit."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN


@callback
def async_register_websocket_api(hass: HomeAssistant) -> None:
    """Register WebSocket commands for Smart Plant Cockpit."""
    websocket_api.async_register_command(hass, ws_get_data)
    websocket_api.async_register_command(hass, ws_sync_now)
    websocket_api.async_register_command(hass, ws_discover_sensors)
    websocket_api.async_register_command(hass, ws_import_sensors)
    websocket_api.async_register_command(hass, ws_add_plant)
    websocket_api.async_register_command(hass, ws_update_plant)
    websocket_api.async_register_command(hass, ws_delete_plant)
    websocket_api.async_register_command(hass, ws_log_care)
    websocket_api.async_register_command(hass, ws_water_location)
    websocket_api.async_register_command(hass, ws_trigger_pump)
    websocket_api.async_register_command(hass, ws_upload_photo)
    websocket_api.async_register_command(hass, ws_import_photo_url)
    websocket_api.async_register_command(hass, ws_search_web_images)
    websocket_api.async_register_command(hass, ws_set_primary_photo)
    websocket_api.async_register_command(hass, ws_delete_photo)
    websocket_api.async_register_command(hass, ws_ai_identify)
    websocket_api.async_register_command(hass, ws_ai_diagnose)


def _get_manager(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]):
    manager = hass.data.get(DOMAIN, {}).get("manager")
    if manager is None:
        connection.send_error(msg["id"], "not_ready", "Smart Plant Cockpit is not initialized.")
        return None
    return manager


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/get_data"})
@websocket_api.async_response
async def ws_get_data(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    connection.send_result(msg["id"], await manager.async_get_data())


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/sync_now"})
@websocket_api.async_response
async def ws_sync_now(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    await manager.async_sync_sensors()
    connection.send_result(msg["id"], await manager.async_get_data())


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/discover_sensors"})
@websocket_api.async_response
async def ws_discover_sensors(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    connection.send_result(msg["id"], manager.discover_plant_sensors())


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/import_sensors"})
@websocket_api.async_response
async def ws_import_sensors(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    imported = await manager.async_import_discovered_sensors()
    data = await manager.async_get_data()
    data["imported_count"] = imported
    connection.send_result(msg["id"], data)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/add_plant",
        vol.Required("plant"): dict,
    }
)
@websocket_api.async_response
async def ws_add_plant(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    plant_id = await manager.async_add_plant(msg["plant"])
    data = await manager.async_get_data()
    data["created_plant_id"] = plant_id
    connection.send_result(msg["id"], data)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/update_plant",
        vol.Required("plant_id"): vol.Coerce(int),
        vol.Required("plant"): dict,
    }
)
@websocket_api.async_response
async def ws_update_plant(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    await manager.async_update_plant(msg["plant_id"], msg["plant"])
    connection.send_result(msg["id"], await manager.async_get_data())


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/delete_plant",
        vol.Required("plant_id"): vol.Coerce(int),
    }
)
@websocket_api.async_response
async def ws_delete_plant(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    await manager.async_delete_plant(msg["plant_id"])
    connection.send_result(msg["id"], await manager.async_get_data())


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/log_care",
        vol.Required("plant_id"): vol.Coerce(int),
        vol.Required("action"): vol.In(["watered", "fertilized", "repotted", "pump", "ai_check", "note"]),
        vol.Optional("notes", default=""): str,
    }
)
@websocket_api.async_response
async def ws_log_care(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    await manager.async_log_care(msg["plant_id"], msg["action"], msg.get("notes", ""))
    connection.send_result(msg["id"], await manager.async_get_data())


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/water_location",
        vol.Required("location"): str,
        vol.Optional("notes", default="Group watering"): str,
    }
)
@websocket_api.async_response
async def ws_water_location(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    count = await manager.async_water_location(msg["location"], msg.get("notes", "Group watering"))
    data = await manager.async_get_data()
    data["watered_count"] = count
    connection.send_result(msg["id"], data)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/trigger_pump",
        vol.Required("plant_id"): vol.Coerce(int),
        vol.Optional("duration_sec"): vol.Coerce(int),
    }
)
@websocket_api.async_response
async def ws_trigger_pump(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    try:
        await manager.async_trigger_pump(msg["plant_id"], msg.get("duration_sec"))
        connection.send_result(msg["id"], await manager.async_get_data())
    except Exception as err:  # noqa: BLE001
        connection.send_error(msg["id"], "pump_error", str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/upload_photo",
        vol.Optional("plant_id"): vol.Coerce(int),
        vol.Required("image_b64"): str,
        vol.Optional("mime_type", default="image/jpeg"): str,
        vol.Optional("caption", default=""): str,
    }
)
@websocket_api.async_response
async def ws_upload_photo(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    try:
        filename = await manager.async_save_photo(
            msg["image_b64"],
            msg.get("mime_type", "image/jpeg"),
            plant_id=msg.get("plant_id"),
            caption=msg.get("caption", ""),
        )
        result: dict[str, Any] = {"filename": filename}
        if msg.get("plant_id"):
            result["data"] = await manager.async_get_data()
        connection.send_result(msg["id"], result)
    except Exception as err:  # noqa: BLE001
        connection.send_error(msg["id"], "upload_error", str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/import_photo_url",
        vol.Required("url"): str,
        vol.Optional("plant_id"): vol.Coerce(int),
        vol.Optional("caption", default=""): str,
        vol.Optional("set_primary", default=False): bool,
    }
)
@websocket_api.async_response
async def ws_import_photo_url(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    try:
        filename = await manager.async_import_photo_url(
            msg["url"],
            plant_id=msg.get("plant_id"),
            caption=msg.get("caption", ""),
            set_primary=msg.get("set_primary", False),
        )
        result: dict[str, Any] = {"filename": filename}
        if msg.get("plant_id"):
            result["data"] = await manager.async_get_data()
        connection.send_result(msg["id"], result)
    except Exception as err:  # noqa: BLE001
        connection.send_error(msg["id"], "import_url_error", str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/search_web_images",
        vol.Required("query"): str,
    }
)
@websocket_api.async_response
async def ws_search_web_images(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    try:
        images = await manager.async_search_web_images(msg["query"])
        connection.send_result(msg["id"], {"images": images})
    except Exception as err:  # noqa: BLE001
        connection.send_error(msg["id"], "search_error", str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/set_primary_photo",
        vol.Required("plant_id"): vol.Coerce(int),
        vol.Required("filename"): str,
    }
)
@websocket_api.async_response
async def ws_set_primary_photo(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    await manager.async_set_primary_photo(msg["plant_id"], msg["filename"])
    connection.send_result(msg["id"], await manager.async_get_data())


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/delete_photo",
        vol.Required("plant_id"): vol.Coerce(int),
        vol.Required("photo_id"): vol.Coerce(int),
    }
)
@websocket_api.async_response
async def ws_delete_photo(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    await manager.async_delete_photo(msg["plant_id"], msg["photo_id"])
    connection.send_result(msg["id"], await manager.async_get_data())


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/ai_identify",
        vol.Required("image_b64"): str,
        vol.Optional("mime_type", default="image/jpeg"): str,
    }
)
@websocket_api.async_response
async def ws_ai_identify(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    try:
        info = await manager.async_ai_identify(msg["image_b64"], msg.get("mime_type", "image/jpeg"))
        connection.send_result(msg["id"], {"identified": info})
    except Exception as err:  # noqa: BLE001
        connection.send_error(msg["id"], "ai_error", str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/ai_diagnose",
        vol.Required("plant_id"): vol.Coerce(int),
        vol.Required("image_b64"): str,
        vol.Optional("mime_type", default="image/jpeg"): str,
    }
)
@websocket_api.async_response
async def ws_ai_diagnose(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    manager = _get_manager(hass, connection, msg)
    if not manager:
        return
    try:
        diagnosis = await manager.async_ai_diagnose(
            msg["plant_id"], msg["image_b64"], msg.get("mime_type", "image/jpeg")
        )
        connection.send_result(msg["id"], {"diagnosis": diagnosis, "data": await manager.async_get_data()})
    except Exception as err:  # noqa: BLE001
        connection.send_error(msg["id"], "ai_error", str(err))
