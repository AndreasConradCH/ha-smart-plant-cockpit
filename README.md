# 🪴 Smart Plant Cockpit for Home Assistant

**Zero-YAML, SQLite-backed Houseplant Management, Soil-Sensor Tracking, Pump Automation & Optional Gemini Vision AI Identification — right inside your Home Assistant sidebar.**

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=AndreasConradCH&repository=ha-smart-plant-cockpit&category=integration)

![Smart Plant Cockpit Dashboard](docs/screenshot_dashboard.jpg)

### 📈 Plant Detail View, 90-Day Moisture Chart & Photo Gallery

![Smart Plant Cockpit Detail View](docs/screenshot_detail.jpg)

---

## ✨ Key Features

- **Zero-YAML Setup & Native Sidebar Panel**: Installs cleanly via HACS + UI Config Flow. Automatically adapts to your Home Assistant **Light / Dark theme** and **Language (English / German)**.
- **Works With OR Without Soil Sensors**:
  - **1-Click Sensor Discovery**: Automatically finds soil moisture sensors (Zigbee, BLE, ESPHome, MiFlora, Tuya, etc.) and pump switches.
  - **Smart Watering Timers**: Manage plants without sensors (e.g., cactus shelves) using species-specific watering intervals with automatic **Winter Rhythm** scaling (Nov–Feb).
  - **Auto-Watering Detection**: Detects real watering events automatically when a soil moisture sensor jumps by a configurable threshold (default `+20%`) and logs them to the care journal.
- **📸 Mobile Camera, Gallery & Botanical Photo Search**:
  - Snap photos directly from your phone camera (`capture="environment"`), upload files, drag & drop, or paste from clipboard (`Ctrl+V`).
  - **Built-in 1-Click Botanical Image Search** powered by **iNaturalist** (primary) + **Wikimedia Commons** (fallback) — zero API key required!
  - Fullscreen photo **Lightbox**, **⭐ Set as Cover Photo**, and **🗑️ Delete Photo**.
- **✨ Optional Gemini Vision AI Botanist & Plant Doctor**:
  - Snap a photo of any plant and click **Identify with AI** to auto-fill common name, Latin botanical name, category, target moisture range, watering/fertilizing intervals, light requirements, toxicity, and practical care tips.
  - Use the **AI Plant Doctor** in the detail view to diagnose yellowing leaves, pests, or over-/underwatering.
- **📍 Native HA Areas & Labels**: Organize plants using your existing Home Assistant **Areas** and **Labels** (with inline `➕` label creation directly from the panel) and water an entire shelf or room with one click.
- **🚿 Optional Pump Control**: Link any Home Assistant `switch.*` entity with a safe, timed duration (auto-off guaranteed) or keep watering set to **Manual (Watering Can)**.
- **📈 90-Day SQLite History & Care Journal**: All moisture readings, watering/fertilizing/repotting logs, and plant photos stay **100% local** in `/config/smart_plant_cockpit.db` and `/config/www/smart_plant_cockpit/`.
- **▦ Cards & ☰ Compact List View**: Switch seamlessly between rich photo cards and a compact overview table.

---

## 📦 Installation

### Option 1: HACS (Recommended)
1. Click the **Open in HACS** badge above — or go to **HACS → Integrations → ⋮ → Custom repositories**, add:
   `https://github.com/AndreasConradCH/ha-smart-plant-cockpit` (Category: **Integration**).
2. Download **Smart Plant Cockpit** and restart Home Assistant.
3. Go to **Settings → Devices & Services → + Add Integration → Smart Plant Cockpit**.

### Option 2: Manual
Copy `custom_components/smart_plant_cockpit` into your Home Assistant `/config/custom_components/` directory and restart Home Assistant.

---

## ⚙️ Configuration Options

All settings can be adjusted anytime via **Settings → Devices & Services → Smart Plant Cockpit → Configure**:

| Option | Default | Description |
| :--- | :---: | :--- |
| **Google Gemini API Key** | *(empty)* | Optional free API key from [Google AI Studio](https://aistudio.google.com/apikey) to unlock AI Plant ID & Plant Doctor. Everything else works 100% offline without a key. |
| **Notification Service** | *(empty)* | Optional HA notify service (e.g. `notify.mobile_app_phone`) for daily watering reminders. |
| **Daily Reminder Hour** | `9` | Hour of the day (0–23) to send a summary if any plants are thirsty. |
| **Auto-Watering Jump (%)** | `20` | Soil moisture increase threshold that automatically logs a watering event. |
| **Winter Multiplier** | `1.5` | Multiplier applied to watering intervals during winter months (Nov–Feb). |
| **Show Sidebar Panel** | `true` | Adds **🪴 Plant Cockpit** directly to the Home Assistant sidebar. |

---

## 🔒 Privacy & Local Storage

- All plant profiles, 90-day moisture curves, care logs, and photos are stored locally on your Home Assistant instance.
- External requests are **only** made when you explicitly click **Identify with AI / AI Plant Doctor** (Google Gemini API) or **Image Search** (iNaturalist / Wikimedia Commons).

---

## 📄 License

MIT License — see [LICENSE](LICENSE). Built with ❤️ by the Home Assistant community, *User for User*.
