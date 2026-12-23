"""Status sensor for Smart Plant Cockpit."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN, SIGNAL_DATA_UPDATED


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up the Smart Plant Cockpit status sensor."""
    manager = hass.data[DOMAIN]["manager"]
    async_add_entities([SmartPlantStatusSensor(manager, entry)], True)


class SmartPlantStatusSensor(SensorEntity):
    """Summary sensor showing total plants and thirsty count."""

    _attr_has_entity_name = True
    _attr_name = "Status"
    _attr_icon = "mdi:sprout"

    def __init__(self, manager: Any, entry: ConfigEntry) -> None:
        self._manager = manager
        self._attr_unique_id = f"{entry.entry_id}_status"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name="Smart Plant Cockpit",
            manufacturer="Smart Plant Cockpit",
            model="SQLite Plant Care DB",
            entry_type=DeviceEntryType.SERVICE,
        )
        self._data: dict[str, Any] = {}

    async def async_added_to_hass(self) -> None:
        @callback
        def _on_update() -> None:
            self.hass.async_create_task(self._async_refresh_data())

        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_DATA_UPDATED, _on_update)
        )
        await self._async_refresh_data()

    async def _async_refresh_data(self) -> None:
        self._data = await self._manager.async_get_data()
        self.async_write_ha_state()

    @property
    def native_value(self) -> int:
        return int(self._data.get("thirsty_count", 0))

    @property
    def native_unit_of_measurement(self) -> str:
        return "thirsty"

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "total_plants": self._data.get("total_plants", 0),
            "thirsty_count": self._data.get("thirsty_count", 0),
            "fertilize_due_count": self._data.get("fertilize_due_count", 0),
            "sensor_linked_count": self._data.get("sensor_linked_count", 0),
            "is_winter": self._data.get("is_winter", False),
            "last_updated": self._data.get("generated_at"),
        }
