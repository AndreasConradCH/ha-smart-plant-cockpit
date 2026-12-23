"""Constants for the Smart Plant Cockpit integration."""

DOMAIN = "smart_plant_cockpit"
DB_FILENAME = "smart_plant_cockpit.db"
PHOTOS_SUBDIR = "smart_plant_cockpit"

PANEL_URL_PATH = "smart-plant-cockpit"
PANEL_TITLE = "Plant Cockpit"
PANEL_ICON = "mdi:sprout"
STATIC_URL_PATH = "/smart_plant_cockpit_static"
PHOTOS_URL_PATH = "/smart_plant_cockpit_photos"

SIGNAL_DATA_UPDATED = f"{DOMAIN}_data_updated"

CONF_GEMINI_API_KEY = "gemini_api_key"
CONF_NOTIFY_SERVICE = "notify_service"
CONF_NOTIFY_HOUR = "notify_hour"
CONF_SHOW_SIDEBAR = "show_sidebar"
CONF_WATERING_JUMP_PCT = "watering_jump_pct"
CONF_WINTER_FACTOR = "winter_factor"

DEFAULT_GEMINI_API_KEY = ""
DEFAULT_NOTIFY_SERVICE = ""
DEFAULT_NOTIFY_HOUR = 9
DEFAULT_SHOW_SIDEBAR = True
DEFAULT_WATERING_JUMP_PCT = 20.0
DEFAULT_WINTER_FACTOR = 1.5
