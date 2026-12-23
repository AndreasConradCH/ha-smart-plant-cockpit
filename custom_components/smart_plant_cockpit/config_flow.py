"""Config flow and options flow for Smart Plant Cockpit."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.data_entry_flow import FlowResult

from .const import (
    CONF_GEMINI_API_KEY,
    CONF_NOTIFY_HOUR,
    CONF_NOTIFY_SERVICE,
    CONF_SHOW_SIDEBAR,
    CONF_WATERING_JUMP_PCT,
    CONF_WINTER_FACTOR,
    DEFAULT_GEMINI_API_KEY,
    DEFAULT_NOTIFY_HOUR,
    DEFAULT_NOTIFY_SERVICE,
    DEFAULT_SHOW_SIDEBAR,
    DEFAULT_WATERING_JUMP_PCT,
    DEFAULT_WINTER_FACTOR,
    DOMAIN,
)


def _build_options_schema(defaults: dict[str, Any]) -> vol.Schema:
    return vol.Schema(
        {
            vol.Optional(
                CONF_GEMINI_API_KEY,
                default=defaults.get(CONF_GEMINI_API_KEY, DEFAULT_GEMINI_API_KEY),
            ): str,
            vol.Optional(
                CONF_NOTIFY_SERVICE,
                default=defaults.get(CONF_NOTIFY_SERVICE, DEFAULT_NOTIFY_SERVICE),
            ): str,
            vol.Optional(
                CONF_NOTIFY_HOUR,
                default=defaults.get(CONF_NOTIFY_HOUR, DEFAULT_NOTIFY_HOUR),
            ): vol.All(vol.Coerce(int), vol.Range(min=0, max=23)),
            vol.Optional(
                CONF_WATERING_JUMP_PCT,
                default=defaults.get(CONF_WATERING_JUMP_PCT, DEFAULT_WATERING_JUMP_PCT),
            ): vol.All(vol.Coerce(float), vol.Range(min=5.0, max=60.0)),
            vol.Optional(
                CONF_WINTER_FACTOR,
                default=defaults.get(CONF_WINTER_FACTOR, DEFAULT_WINTER_FACTOR),
            ): vol.All(vol.Coerce(float), vol.Range(min=1.0, max=3.0)),
            vol.Optional(
                CONF_SHOW_SIDEBAR,
                default=defaults.get(CONF_SHOW_SIDEBAR, DEFAULT_SHOW_SIDEBAR),
            ): bool,
        }
    )


class SmartPlantCockpitConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Handle a config flow for Smart Plant Cockpit."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")

        if user_input is not None:
            return self.async_create_entry(
                title="Smart Plant Cockpit",
                data={},
                options=user_input,
            )

        return self.async_show_form(
            step_id="user",
            data_schema=_build_options_schema({}),
        )

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: config_entries.ConfigEntry,
    ) -> SmartPlantCockpitOptionsFlow:
        return SmartPlantCockpitOptionsFlow()


class SmartPlantCockpitOptionsFlow(config_entries.OptionsFlow):
    """Handle options flow for Smart Plant Cockpit."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        if user_input is not None:
            return self.async_create_entry(title="", data=user_input)

        return self.async_show_form(
            step_id="init",
            data_schema=_build_options_schema(dict(self.config_entry.options)),
        )
