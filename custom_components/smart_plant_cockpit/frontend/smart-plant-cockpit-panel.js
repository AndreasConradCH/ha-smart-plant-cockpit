/* Smart Plant Cockpit – Native Home Assistant Sidebar Panel (v1.1.0, DE/EN) */

const SPC_I18N = {
  de: {
    loading: "Lade Pflanzen-Datenbank...",
    add_plant: "➕ Neue Pflanze",
    import_sensors: "📡 Sensoren importieren",
    sync: "🔄 Sync",
    kpi_total: "Pflanzen gesamt",
    kpi_total_sub: "SQLite Pflanzen-DB",
    kpi_thirsty: "Durstig / Fällig",
    kpi_thirsty_sub: "Jetzt gießen",
    kpi_fert: "Düngen fällig",
    kpi_fert_sub: "Nährstoffe geben",
    kpi_sens: "Mit Boden-Sensor",
    kpi_sens_sub: "Live-Überwachung",
    tab_plants: "🌿 Meine Pflanzen",
    tab_log: "📓 Pflege-Tagebuch",
    view_cards: "▦ Karten",
    view_list: "☰ Liste",
    search_ph: "🔍 Pflanze oder Standort...",
    all_locations: "Alle Standorte",
    water_loc_btn: '💧 Alle in "{loc}" gießen',
    th_plant: "Pflanze",
    th_loc: "Standort",
    th_status: "Status",
    th_moist: "Feuchte / Rhythmus",
    th_light: "Licht",
    th_last_watered: "Zuletzt gegossen",
    th_action: "Aktion",
    th_date: "Datum",
    th_moist_short: "Feuchte",
    th_note: "Notiz",
    footer_sub: "Lokale SQLite Pflanzen-DB",
    ready: "Bereit",
    new_plant_title: "🌱 Neue Pflanze anlegen",
    edit_plant_title: "✏️ {name} bearbeiten",
    photo_drop_title: "Foto (Kamera, Datei, Drag & Drop oder Strg+V) & KI-Erkennung",
    btn_camera: "📷 Kamera",
    btn_file: "📁 Datei",
    btn_ai_id: "✨ Mit KI erkennen",
    ai_analyzing: "✨ KI analysiert Foto...",
    ai_hint_active: "✨ Gemini Vision ist aktiv – Foto wählen & auf 'Mit KI erkennen' klicken!",
    ai_hint_off: "Hinweis: Für KI-Erkennung deinen Google Gemini API Key in den Integration-Optionen eintragen.",
    lbl_name: "Name *",
    ph_name: "z. B. Kleiner Kaktus",
    lbl_botanical: "Botanischer Name",
    ph_botanical: "z. B. Mammillaria",
    lbl_category: "Kategorie",
    cat_foliage: "Grünpflanze (Foliage)",
    cat_cactus: "Kaktus / Sukkulente",
    cat_herb: "Kräuter",
    cat_orchid: "Orchidee",
    cat_palm: "Palme",
    cat_other: "Sonstige",
    lbl_location: "Standort (HA-Bereich & HA-Label)",
    no_area: "— Bereich —",
    no_label: "— Kein Label —",
    new_label_title: "Neues HA-Label anlegen",
    new_label_prompt: "Neues Home-Assistant-Label anlegen (z. B. Fenster, Tisch, Kakteen-Regal):",
    lbl_moist_sensor: "Bodenfeuchte-Sensor (optional)",
    lbl_temp_sensor: "Temperatur-Sensor (optional)",
    lbl_watering: "Bewässerung",
    manual_watering: "🪴 Manuell (Gießkanne)",
    lbl_pump_sec: "Pumpdauer (Sek.)",
    lbl_moist_min: "Optimale Feuchte Min (%)",
    lbl_moist_max: "Optimale Feuchte Max (%)",
    lbl_water_days: "Gieß-Intervall Sommer (Tage)",
    lbl_fert_days: "Dünge-Intervall (Tage)",
    lbl_light: "Lichtbedarf",
    ph_light: "Hell, indirekt / Vollsonnig",
    def_light: "Hell, indirekt",
    lbl_toxicity: "Giftigkeit",
    ph_toxicity: "Ungiftig / Giftig für Haustiere",
    lbl_notes: "Pflegetipps & Notizen",
    ph_notes: "Tipps zu Substrat, Winterruhe, Standort...",
    cancel: "Abbrechen",
    save: "💾 Speichern",
    edit: "✏️ Bearbeiten",
    close: "✕ Schließen",
    watered: "💧 Gegossen",
    fertilized: "🧪 Gedüngt",
    repotted: "🪴 Umgetopft",
    pump_start: "🚿 Pumpe starten",
    pump_short: "🚿 Pumpe",
    btn_photo: "📁 Foto",
    btn_web_search: "🔍 Bildersuche",
    btn_url: "🔗 URL",
    btn_ai_doc: "🩺 KI-Doktor",
    web_search_ph: "Pflanzenname oder botanischer Name...",
    btn_search: "🔍 Suchen",
    web_search_hint: "Freie Pflanzenfotos (iNaturalist & Wikimedia) – Klick speichert das Foto direkt in der Galerie.",
    chart_title: "📈 Bodenfeuchte-Verlauf (bis 90 Tage in SQLite)",
    chart_no_data: "Noch keine Verlaufsdaten gespeichert – klicke auf Sync.",
    chart_no_sensor: "Kein Bodenfeuchte-Sensor verknüpft (reiner Gieß-Timer aktiv).",
    gallery_title: "📸 Fotogalerie ({n})",
    gallery_hint: "Klick = Großansicht · ⭐ = Titelbild · Drag & Drop / Strg+V zum Hinzufügen",
    badge_thirsty: "💧 Durstig",
    badge_wet: "🌊 Sehr feucht",
    badge_soon: "⏳ Bald fällig",
    badge_ok: "✅ Optimal",
    winter_active: "❄️ Winter-Rhythmus aktiv",
    summer_active: "☀️ Wachstums-Saison",
    winter_short: "❄️ Winter-Modus",
    summer_short: "☀️ Sommer-Modus",
    status_line: "Stand: {ts} · SQLite DB · {season}",
    footer_line: "{total} Pflanzen · {thirsty} durstig · {season} · Stand {ts}",
    empty_title: "Noch keine Pflanzen erfasst",
    empty_hint: "Klicke oben auf <strong>📡 Sensoren importieren</strong>, um deine vorhandenen Bodenfeuchte-Sensoren mit 1 Klick anzulegen — oder auf <strong>➕ Neue Pflanze</strong> für Kakteen & Fotos!",
    log_empty: "Noch keine Pflege-Einträge vorhanden.",
    moist_label: "💧 Bodenfeuchte",
    rhythm_label: "🗓️ Gieß-Rhythmus (alle {d}d)",
    every_d: "alle {d}d",
    due_now: "Jetzt fällig!",
    due_short: "Fällig!",
    in_days: "in {d} Tagen",
    in_d: "in {d}d",
    last_watered_lbl: "Zuletzt gegossen:",
    never: "Nie",
    fert_due: "🧪 Düngen fällig",
    details: "📈 Details",
    det_light: "Licht",
    det_tox: "Giftigkeit",
    det_interval: "Gieß-Intervall",
    det_every_days: "alle {d} Tage",
    det_winter_tag: "(❄️ Winter-Rhythmus)",
    det_target: "Ziel-Feuchte",
    det_tips: "Pflegetipps",
    act_watered: "💧 Gegossen",
    act_fertilized: "🧪 Gedüngt",
    act_repotted: "🪴 Umgetopft",
    act_pump: "🚿 Pumpe",
    act_ai: "🩺 KI-Check",
    act_note: "📝 Notiz",
    toast_syncing: "🔄 Lese Live-Sensoren...",
    toast_synced: "✅ Sensoren aktualisiert!",
    toast_imported: "📡 {n} neue Pflanzensensoren importiert!",
    toast_no_new_sens: "Alle gefundenen Sensoren sind bereits angelegt.",
    toast_watered: "💧 Als gegossen geloggt!",
    toast_fertilized: "🧪 Gedüngt geloggt!",
    toast_repotted: "🪴 Umgetopft geloggt!",
    toast_saved: "✅ Gespeichert!",
    toast_loc_watered: '💧 {n} Pflanzen in "{loc}" gegossen!',
    toast_pump_run: "🚿 Pumpe läuft ({dur}s)...",
    toast_pump_done: '✅ Bewässerung für "{name}" abgeschlossen!',
    toast_deleted: '🗑️ "{name}" gelöscht.',
    toast_pick_photo: "Bitte zuerst ein Pflanzenfoto auswählen!",
    toast_identified: "✨ Erkannt: {name} ({bot})!",
    toast_enter_name: "Bitte einen Pflanzennamen eingeben.",
    toast_updated: '✅ "{name}" aktualisiert!',
    toast_created: '🌱 "{name}" angelegt!',
    toast_label_created: '🏷️ HA-Label "{name}" angelegt!',
    toast_pasted: "📋 Foto aus Zwischenablage eingefügt!",
    toast_uploading: "📸 Lade Foto hoch...",
    toast_photo_saved: "✅ Foto in Galerie gespeichert!",
    toast_downloading: "⬇️ Lade Bild auf Home Assistant...",
    toast_cover_updated: "⭐ Titelbild aktualisiert!",
    toast_photo_deleted: "🗑️ Foto gelöscht.",
    confirm_water_loc: 'Alle Pflanzen am Standort "{loc}" jetzt als gegossen markieren?',
    confirm_pump: 'Wasserpumpe für "{name}" ({dur} Sekunden) jetzt starten?',
    confirm_delete: 'Pflanze "{name}" inklusive Verlauf wirklich löschen?',
    confirm_del_photo: "Dieses Foto wirklich aus der Galerie löschen?",
    prompt_url: "Direkte Bild-URL einfügen (https://...):",
    doc_running: "🩺 KI-Pflanzendoktor analysiert dein Foto...",
    doc_title: "🩺 KI-Diagnose:\n\n",
    web_enter_q: "Bitte einen Suchbegriff eingeben (z. B. Epipremnum aureum oder Efeutute).",
    web_searching: '🔍 Suche freie Pflanzenfotos für "{q}"...',
    web_no_hits: 'Keine Treffer für "{q}". Tipp: Botanischen Namen probieren.',
    web_hits: "{n} Treffer gefunden – Bild anklicken zum Speichern in der Galerie:",
    star_current: "Aktuelles Titelbild",
    star_set: "Als Titelbild setzen",
    del_photo_title: "Foto löschen",
    default_loc: "Wohnzimmer",
    note_manual_water: "Manuell gegossen",
    note_fert: "Gedüngt",
    note_repot: "Umgetopft",
  },
  en: {
    loading: "Loading plant database...",
    add_plant: "➕ Add Plant",
    import_sensors: "📡 Import Sensors",
    sync: "🔄 Sync",
    kpi_total: "Total Plants",
    kpi_total_sub: "SQLite Plant DB",
    kpi_thirsty: "Thirsty / Due",
    kpi_thirsty_sub: "Water now",
    kpi_fert: "Fertilize Due",
    kpi_fert_sub: "Add nutrients",
    kpi_sens: "With Soil Sensor",
    kpi_sens_sub: "Live monitoring",
    tab_plants: "🌿 My Plants",
    tab_log: "📓 Care Journal",
    view_cards: "▦ Cards",
    view_list: "☰ List",
    search_ph: "🔍 Plant or location...",
    all_locations: "All Locations",
    water_loc_btn: '💧 Water all in "{loc}"',
    th_plant: "Plant",
    th_loc: "Location",
    th_status: "Status",
    th_moist: "Moisture / Schedule",
    th_light: "Light",
    th_last_watered: "Last Watered",
    th_action: "Action",
    th_date: "Date",
    th_moist_short: "Moisture",
    th_note: "Note",
    footer_sub: "Local SQLite Plant DB",
    ready: "Ready",
    new_plant_title: "🌱 Add New Plant",
    edit_plant_title: "✏️ Edit {name}",
    photo_drop_title: "Photo (Camera, File, Drag & Drop or Ctrl+V) & AI Identification",
    btn_camera: "📷 Camera",
    btn_file: "📁 File",
    btn_ai_id: "✨ Identify with AI",
    ai_analyzing: "✨ AI analyzing photo...",
    ai_hint_active: "✨ Gemini Vision active – pick a photo & click 'Identify with AI'!",
    ai_hint_off: "Tip: Add your Google Gemini API key in the integration options to enable AI identification.",
    lbl_name: "Name *",
    ph_name: "e.g. Small Cactus",
    lbl_botanical: "Botanical Name",
    ph_botanical: "e.g. Mammillaria",
    lbl_category: "Category",
    cat_foliage: "Foliage Plant",
    cat_cactus: "Cactus / Succulent",
    cat_herb: "Herb",
    cat_orchid: "Orchid",
    cat_palm: "Palm",
    cat_other: "Other",
    lbl_location: "Location (HA Area & HA Label)",
    no_area: "— Area —",
    no_label: "— No Label —",
    new_label_title: "Create new HA Label",
    new_label_prompt: "Create new Home Assistant Label (e.g. Window, Desk, Cactus Shelf):",
    lbl_moist_sensor: "Soil Moisture Sensor (optional)",
    lbl_temp_sensor: "Temperature Sensor (optional)",
    lbl_watering: "Watering",
    manual_watering: "🪴 Manual (Watering Can)",
    lbl_pump_sec: "Pump Duration (sec)",
    lbl_moist_min: "Optimal Moisture Min (%)",
    lbl_moist_max: "Optimal Moisture Max (%)",
    lbl_water_days: "Watering Interval Summer (days)",
    lbl_fert_days: "Fertilizing Interval (days)",
    lbl_light: "Light Requirement",
    ph_light: "Bright, indirect / Full sun",
    def_light: "Bright, indirect",
    lbl_toxicity: "Toxicity",
    ph_toxicity: "Non-toxic / Toxic to pets",
    lbl_notes: "Care Tips & Notes",
    ph_notes: "Tips on soil, winter rest, placement...",
    cancel: "Cancel",
    save: "💾 Save",
    edit: "✏️ Edit",
    close: "✕ Close",
    watered: "💧 Watered",
    fertilized: "🧪 Fertilized",
    repotted: "🪴 Repotted",
    pump_start: "🚿 Start Pump",
    pump_short: "🚿 Pump",
    btn_photo: "📁 Photo",
    btn_web_search: "🔍 Image Search",
    btn_url: "🔗 URL",
    btn_ai_doc: "🩺 AI Doctor",
    web_search_ph: "Plant name or botanical name...",
    btn_search: "🔍 Search",
    web_search_hint: "Free plant photos (iNaturalist & Wikimedia) – click any image to save to gallery.",
    chart_title: "📈 Soil Moisture History (up to 90 days in SQLite)",
    chart_no_data: "No history recorded yet – click Sync.",
    chart_no_sensor: "No soil moisture sensor linked (watering timer active).",
    gallery_title: "📸 Photo Gallery ({n})",
    gallery_hint: "Click = Fullscreen · ⭐ = Cover photo · Drag & Drop / Ctrl+V to add",
    badge_thirsty: "💧 Thirsty",
    badge_wet: "🌊 Very wet",
    badge_soon: "⏳ Due soon",
    badge_ok: "✅ Optimal",
    winter_active: "❄️ Winter rhythm active",
    summer_active: "☀️ Growing season",
    winter_short: "❄️ Winter mode",
    summer_short: "☀️ Summer mode",
    status_line: "Updated: {ts} · SQLite DB · {season}",
    footer_line: "{total} plants · {thirsty} thirsty · {season} · Updated {ts}",
    empty_title: "No plants added yet",
    empty_hint: "Click <strong>📡 Import Sensors</strong> above to auto-import existing soil moisture sensors — or click <strong>➕ Add Plant</strong> to add cacti & photos!",
    log_empty: "No care journal entries yet.",
    moist_label: "💧 Soil moisture",
    rhythm_label: "🗓️ Schedule (every {d}d)",
    every_d: "every {d}d",
    due_now: "Due now!",
    due_short: "Due!",
    in_days: "in {d} days",
    in_d: "in {d}d",
    last_watered_lbl: "Last watered:",
    never: "Never",
    fert_due: "🧪 Fertilize due",
    details: "📈 Details",
    det_light: "Light",
    det_tox: "Toxicity",
    det_interval: "Watering interval",
    det_every_days: "every {d} days",
    det_winter_tag: "(❄️ Winter rhythm)",
    det_target: "Target moisture",
    det_tips: "Care tips",
    act_watered: "💧 Watered",
    act_fertilized: "🧪 Fertilized",
    act_repotted: "🪴 Repotted",
    act_pump: "🚿 Pump",
    act_ai: "🩺 AI Check",
    act_note: "📝 Note",
    toast_syncing: "🔄 Reading live sensors...",
    toast_synced: "✅ Sensors updated!",
    toast_imported: "📡 Imported {n} new plant sensors!",
    toast_no_new_sens: "All discovered sensors are already added.",
    toast_watered: "💧 Logged as watered!",
    toast_fertilized: "🧪 Logged as fertilized!",
    toast_repotted: "🪴 Logged as repotted!",
    toast_saved: "✅ Saved!",
    toast_loc_watered: '💧 Watered {n} plants in "{loc}"!',
    toast_pump_run: "🚿 Pump running ({dur}s)...",
    toast_pump_done: '✅ Watering for "{name}" finished!',
    toast_deleted: '🗑️ Deleted "{name}".',
    toast_pick_photo: "Please select a plant photo first!",
    toast_identified: "✨ Identified: {name} ({bot})!",
    toast_enter_name: "Please enter a plant name.",
    toast_updated: '✅ Updated "{name}"!',
    toast_created: '🌱 Created "{name}"!',
    toast_label_created: '🏷️ Created HA Label "{name}"!',
    toast_pasted: "📋 Photo pasted from clipboard!",
    toast_uploading: "📸 Uploading photo...",
    toast_photo_saved: "✅ Photo saved to gallery!",
    toast_downloading: "⬇️ Saving image to Home Assistant...",
    toast_cover_updated: "⭐ Cover photo updated!",
    toast_photo_deleted: "🗑️ Photo deleted.",
    confirm_water_loc: 'Mark all plants in "{loc}" as watered now?',
    confirm_pump: 'Start watering pump for "{name}" ({dur} seconds) now?',
    confirm_delete: 'Really delete plant "{name}" including its history?',
    confirm_del_photo: "Really delete this photo from the gallery?",
    prompt_url: "Paste direct image URL (https://...):",
    doc_running: "🩺 AI Plant Doctor is analyzing your photo...",
    doc_title: "🩺 AI Diagnosis:\n\n",
    web_enter_q: "Please enter a search term (e.g. Epipremnum aureum or Monstera).",
    web_searching: '🔍 Searching free plant photos for "{q}"...',
    web_no_hits: 'No results for "{q}". Tip: Try the Latin botanical name.',
    web_hits: "{n} results found – click any photo to save to gallery:",
    star_current: "Current cover photo",
    star_set: "Set as cover photo",
    del_photo_title: "Delete photo",
    default_loc: "Living Room",
    note_manual_water: "Watered manually",
    note_fert: "Fertilized",
    note_repot: "Repotted",
  },
};

class SmartPlantCockpitPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._data = null;
    this._activeTab = "plants";
    this._viewMode = localStorage.getItem("spc_view_mode") || "cards";
    this._locationFilter = "";
    this._search = "";
    this._rendered = false;
    this._editingPlantId = null;
    this._detailPlantId = null;
    this._pendingPhotoB64 = null;
    this._pendingPhotoMime = "image/jpeg";
    this._pendingPhotoFilename = "";
  }

  _t(key, vars = {}) {
    const lang = (this._hass?.language || "en").toLowerCase().startsWith("de") ? "de" : "en";
    let str = (SPC_I18N[lang] && SPC_I18N[lang][key]) || SPC_I18N.en[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v ?? ""));
    }
    return str;
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (!this._rendered) {
      this._renderShell();
      this._rendered = true;
    }
    if (first) {
      this._loadData();
    }
  }

  async _loadData() {
    if (!this._hass) return;
    try {
      this._data = await this._hass.callWS({ type: "smart_plant_cockpit/get_data" });
      this._updateUI();
    } catch (err) {
      this._showToast("Fehler beim Laden: " + (err.message || err), "#dc2626");
    }
  }

  async _syncNow() {
    if (!this._hass) return;
    this._showToast(this._t("toast_syncing"), "#0284c7");
    try {
      this._data = await this._hass.callWS({ type: "smart_plant_cockpit/sync_now" });
      this._updateUI();
      this._showToast(this._t("toast_synced"), "#16a34a");
    } catch (err) {
      this._showToast("Sync: " + (err.message || err), "#dc2626");
    }
  }

  async _importSensors() {
    if (!this._hass) return;
    try {
      const res = await this._hass.callWS({ type: "smart_plant_cockpit/import_sensors" });
      this._data = res;
      this._updateUI();
      const cnt = res.imported_count || 0;
      this._showToast(
        cnt > 0 ? this._t("toast_imported", { n: cnt }) : this._t("toast_no_new_sens"),
        cnt > 0 ? "#16a34a" : "#64748b"
      );
    } catch (err) {
      this._showToast("Import: " + (err.message || err), "#dc2626");
    }
  }

  async _logCare(plantId, action, notes = "") {
    if (!this._hass) return;
    try {
      this._data = await this._hass.callWS({
        type: "smart_plant_cockpit/log_care",
        plant_id: plantId,
        action,
        notes,
      });
      this._updateUI();
      if (this._detailPlantId === plantId) this._openDetailModal(plantId);
      const labels = { watered: this._t("toast_watered"), fertilized: this._t("toast_fertilized"), repotted: this._t("toast_repotted"), note: this._t("toast_saved") };
      this._showToast(labels[action] || this._t("toast_saved"), "#16a34a");
    } catch (err) {
      this._showToast((err.message || err), "#dc2626");
    }
  }

  async _waterLocation(location) {
    if (!this._hass || !location) return;
    if (!confirm(this._t("confirm_water_loc", { loc: location }))) return;
    try {
      const res = await this._hass.callWS({
        type: "smart_plant_cockpit/water_location",
        location,
        notes: `Group (${location})`,
      });
      this._data = res;
      this._updateUI();
      this._showToast(this._t("toast_loc_watered", { n: res.watered_count || 0, loc: location }), "#16a34a");
    } catch (err) {
      this._showToast((err.message || err), "#dc2626");
    }
  }

  async _triggerPump(plantId, plantName, dur) {
    if (!this._hass) return;
    if (!confirm(this._t("confirm_pump", { name: plantName, dur }))) return;
    this._showToast(this._t("toast_pump_run", { dur }), "#0284c7");
    try {
      this._data = await this._hass.callWS({
        type: "smart_plant_cockpit/trigger_pump",
        plant_id: plantId,
        duration_sec: dur,
      });
      this._updateUI();
      if (this._detailPlantId === plantId) this._openDetailModal(plantId);
      this._showToast(this._t("toast_pump_done", { name: plantName }), "#16a34a");
    } catch (err) {
      this._showToast((err.message || err), "#dc2626");
    }
  }

  async _deletePlant(plantId, name) {
    if (!this._hass) return;
    if (!confirm(this._t("confirm_delete", { name }))) return;
    try {
      this._data = await this._hass.callWS({
        type: "smart_plant_cockpit/delete_plant",
        plant_id: plantId,
      });
      this.shadowRoot.getElementById("detailModal").classList.remove("open");
      this._detailPlantId = null;
      this._updateUI();
      this._showToast(this._t("toast_deleted", { name }), "#64748b");
    } catch (err) {
      this._showToast((err.message || err), "#dc2626");
    }
  }

  _readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async _compressImage(file, maxDim = 1280) {
    const dataUrl = await this._readFileAsDataUrl(file);
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
          else { w = Math.round((w * maxDim) / h); h = maxDim; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  }

  async _runAiIdentify() {
    if (!this._pendingPhotoB64) {
      this._showToast(this._t("toast_pick_photo"), "#f59e0b");
      return;
    }
    const sr = this.shadowRoot;
    const btn = sr.getElementById("btnAiIdentify");
    btn.disabled = true;
    btn.textContent = this._t("ai_analyzing");
    try {
      const res = await this._hass.callWS({
        type: "smart_plant_cockpit/ai_identify",
        image_b64: this._pendingPhotoB64,
        mime_type: this._pendingPhotoMime,
      });
      const info = res.identified || {};
      if (info.name) sr.getElementById("fName").value = info.name;
      if (info.botanical_name) sr.getElementById("fBotanical").value = info.botanical_name;
      if (info.category) sr.getElementById("fCategory").value = info.category;
      if (info.moisture_min != null) sr.getElementById("fMoistMin").value = info.moisture_min;
      if (info.moisture_max != null) sr.getElementById("fMoistMax").value = info.moisture_max;
      if (info.watering_interval_days != null) sr.getElementById("fWaterDays").value = info.watering_interval_days;
      if (info.fertilize_interval_days != null) sr.getElementById("fFertDays").value = info.fertilize_interval_days;
      if (info.light_requirement) sr.getElementById("fLight").value = info.light_requirement;
      if (info.toxicity) sr.getElementById("fToxicity").value = info.toxicity;
      if (info.care_notes) sr.getElementById("fNotes").value = info.care_notes;
      this._showToast(this._t("toast_identified", { name: info.name || "Plant", bot: info.botanical_name || "" }), "#16a34a");
    } catch (err) {
      this._showToast("AI: " + (err.message || err), "#dc2626");
    } finally {
      btn.disabled = false;
      btn.textContent = this._t("btn_ai_id");
    }
  }

  async _savePlantForm() {
    const sr = this.shadowRoot;
    const name = sr.getElementById("fName").value.trim();
    if (!name) {
      this._showToast(this._t("toast_enter_name"), "#f59e0b");
      return;
    }
    let photoFilename = this._pendingPhotoFilename;
    try {
      if (this._pendingPhotoB64 && !photoFilename) {
        const up = await this._hass.callWS({
          type: "smart_plant_cockpit/upload_photo",
          image_b64: this._pendingPhotoB64,
          mime_type: this._pendingPhotoMime,
        });
        photoFilename = up.filename || "";
      }
      const areaVal = sr.getElementById("fArea").value.trim();
      const spotVal = sr.getElementById("fSpot").value.trim();
      const combinedLoc = areaVal && spotVal ? `${areaVal} · ${spotVal}` : (areaVal || spotVal || this._t("default_loc"));
      const plant = {
        name,
        botanical_name: sr.getElementById("fBotanical").value.trim(),
        category: sr.getElementById("fCategory").value,
        location: combinedLoc,
        moisture_entity_id: sr.getElementById("fMoistureSensor").value.trim(),
        temp_entity_id: sr.getElementById("fTempSensor").value.trim(),
        pump_entity_id: sr.getElementById("fPumpSwitch").value.trim(),
        pump_duration_sec: parseInt(sr.getElementById("fPumpSec").value || "10", 10),
        moisture_min: parseFloat(sr.getElementById("fMoistMin").value || "30"),
        moisture_max: parseFloat(sr.getElementById("fMoistMax").value || "75"),
        watering_interval_days: parseInt(sr.getElementById("fWaterDays").value || "7", 10),
        fertilize_interval_days: parseInt(sr.getElementById("fFertDays").value || "30", 10),
        light_requirement: sr.getElementById("fLight").value.trim(),
        toxicity: sr.getElementById("fToxicity").value.trim(),
        care_notes: sr.getElementById("fNotes").value.trim(),
      };
      if (photoFilename) plant.photo_filename = photoFilename;

      if (this._editingPlantId) {
        this._data = await this._hass.callWS({
          type: "smart_plant_cockpit/update_plant",
          plant_id: this._editingPlantId,
          plant,
        });
        this._showToast(this._t("toast_updated", { name }), "#16a34a");
      } else {
        this._data = await this._hass.callWS({
          type: "smart_plant_cockpit/add_plant",
          plant,
        });
        this._showToast(this._t("toast_created", { name }), "#16a34a");
      }
      sr.getElementById("editModal").classList.remove("open");
      this._updateUI();
    } catch (err) {
      this._showToast((err.message || err), "#dc2626");
    }
  }

  _showToast(msg, bg = "#0284c7") {
    const t = this.shadowRoot.getElementById("toast");
    t.textContent = msg;
    t.style.background = bg;
    t.style.display = "block";
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => (t.style.display = "none"), 3600);
  }

  _statusBadge(p) {
    if (p.status === "thirsty") return `<span class="badge badge-thirsty">${this._t("badge_thirsty")}</span>`;
    if (p.status === "wet") return `<span class="badge badge-wet">${this._t("badge_wet")}</span>`;
    if (p.status === "soon") return `<span class="badge badge-soon">${this._t("badge_soon")}</span>`;
    return `<span class="badge badge-ok">${this._t("badge_ok")}</span>`;
  }

  _photoUrl(filename) {
    if (!filename) return "";
    const base = this._data?.photos_url_base || "/smart_plant_cockpit_photos";
    return `${base}/${filename}`;
  }

  _renderShell() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: flex; flex-direction: column; height: 100vh; overflow: hidden;
          background: var(--primary-background-color, #0f172a);
          color: var(--primary-text-color, #f8fafc);
          font-family: var(--paper-font-body1_-_font-family, 'Segoe UI', system-ui, sans-serif);
          box-sizing: border-box;
        }
        * { box-sizing: border-box; }
        .app-header {
          flex-shrink: 0; padding: 14px 20px 12px;
          background: var(--primary-background-color, #0f172a);
          border-bottom: 1px solid var(--divider-color, #334155);
          z-index: 10;
        }
        .app-main {
          flex: 1; overflow-y: auto; padding: 16px 20px 20px;
        }
        @media (max-width: 768px) {
          :host { height: auto; min-height: 100vh; overflow: visible; }
          .app-main { overflow: visible; }
        }
        .app-footer {
          flex-shrink: 0; padding: 10px 24px;
          background: var(--card-background-color, #1e293b);
          border-top: 1px solid var(--divider-color, #334155);
          color: var(--secondary-text-color, #94a3b8);
          font-size: 0.78rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
        }
        .container { max-width: 1420px; margin: 0 auto; width: 100%; }
        header {
          display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px;
          padding: 16px 22px; background: var(--card-background-color, #1e293b);
          border: 1px solid var(--divider-color, #334155); border-radius: 16px;
          box-shadow: var(--ha-card-box-shadow, 0 4px 14px rgba(0,0,0,0.08));
        }
        .view-toggle { display: inline-flex; border: 1px solid var(--divider-color, #334155); border-radius: 10px; overflow: hidden; }
        .view-toggle button { border: none; border-radius: 0; padding: 7px 12px; background: var(--card-background-color, #1e293b); color: var(--secondary-text-color, #94a3b8); cursor: pointer; font-weight: 600; font-size: 0.82rem; }
        .view-toggle button.active { background: #16a34a; color: #fff; }
        .list-thumb { width: 42px; height: 42px; border-radius: 8px; object-fit: cover; background: rgba(22,163,74,0.16); display: inline-flex; align-items: center; justify-content: center; font-size: 1.3rem; flex-shrink: 0; }
        header h1 { margin: 0; font-size: 1.45rem; }
        .sub { color: var(--secondary-text-color, #94a3b8); font-size: 0.86rem; margin-top: 4px; }
        .btn {
          display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px;
          border-radius: 10px; border: 1px solid var(--divider-color, #334155);
          background: var(--secondary-background-color, #1e293b); color: var(--primary-text-color, #f8fafc);
          font-weight: 600; font-size: 0.84rem; cursor: pointer;
        }
        .btn:hover { border-color: var(--primary-color, #22c55e); filter: brightness(1.06); }
        .btn-primary { background: #16a34a; border-color: #22c55e; color: #fff; }
        .btn-blue { background: #0284c7; border-color: #38bdf8; color: #fff; }
        .btn-purple { background: #7c3aed; border-color: #a78bfa; color: #fff; }
        .btn-danger { background: #dc2626; border-color: #ef4444; color: #fff; }
        .btn-sm { padding: 5px 10px; font-size: 0.78rem; border-radius: 8px; }
        .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin: 12px 0; }
        .kpi-card { background: var(--card-background-color, #1e293b); border: 1px solid var(--divider-color, #334155); border-radius: 14px; padding: 12px 18px; }
        .kpi-label { color: var(--secondary-text-color, #94a3b8); font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.05em; }
        .kpi-val { font-size: 1.65rem; font-weight: 700; margin-top: 2px; }
        .kpi-sub { font-size: 0.76rem; color: var(--secondary-text-color, #94a3b8); margin-top: 2px; }
        .toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 0; }
        .tabs { display: flex; gap: 8px; flex-wrap: wrap; }
        .tab { padding: 8px 16px; border-radius: 10px; background: var(--card-background-color, #1e293b); border: 1px solid var(--divider-color, #334155); color: var(--secondary-text-color, #94a3b8); cursor: pointer; font-weight: 600; font-size: 0.86rem; }
        .tab.active { background: #16a34a; color: #fff; border-color: #22c55e; }
        .filters { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
        input, select, textarea { background: var(--card-background-color, #1e293b); border: 1px solid var(--divider-color, #334155); color: var(--primary-text-color, #f8fafc); padding: 8px 12px; border-radius: 10px; font-size: 0.86rem; font-family: inherit; }
        .plant-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 18px; margin-bottom: 24px; }
        .plant-card {
          background: var(--card-background-color, #1e293b); border: 1px solid var(--divider-color, #334155);
          border-radius: 16px; overflow: hidden; display: flex; flex-direction: column;
          box-shadow: var(--ha-card-box-shadow, 0 4px 12px rgba(0,0,0,0.08));
          transition: transform 0.12s ease, border-color 0.12s ease;
        }
        .plant-card:hover { border-color: #22c55e; transform: translateY(-2px); }
        .plant-card.thirsty { border-color: rgba(239,68,68,0.7); }
        .plant-hero {
          height: 165px; position: relative; background: linear-gradient(135deg, rgba(22,163,74,0.22), rgba(14,165,233,0.18));
          display: flex; align-items: center; justify-content: center; cursor: pointer; overflow: hidden;
        }
        .plant-hero img { width: 100%; height: 100%; object-fit: cover; }
        .plant-hero .placeholder { font-size: 3.4rem; opacity: 0.75; }
        .hero-badges { position: absolute; top: 10px; left: 10px; right: 10px; display: flex; justify-content: space-between; align-items: flex-start; gap: 6px; }
        .plant-body { padding: 14px 16px; flex: 1; display: flex; flex-direction: column; gap: 10px; }
        .plant-title { font-size: 1.08rem; font-weight: 700; display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .botanical { font-size: 0.78rem; font-style: italic; color: var(--secondary-text-color, #94a3b8); margin-top: 2px; }
        .badge { display: inline-block; padding: 3px 9px; border-radius: 999px; font-size: 0.74rem; font-weight: 600; white-space: nowrap; }
        .badge-ok { background: rgba(22,163,74,0.88); color: #fff; }
        .badge-thirsty { background: rgba(220,38,38,0.92); color: #fff; }
        .badge-soon { background: rgba(245,158,11,0.92); color: #fff; }
        .badge-wet { background: rgba(2,132,199,0.9); color: #fff; }
        .badge-loc { background: rgba(15,23,42,0.75); color: #f8fafc; backdrop-filter: blur(4px); }
        .moist-wrap { display: flex; flex-direction: column; gap: 4px; }
        .moist-track { height: 10px; background: var(--divider-color, #0f172a); border-radius: 999px; position: relative; overflow: hidden; }
        .moist-opt { position: absolute; top: 0; bottom: 0; background: rgba(34,197,94,0.22); border-left: 1px dashed rgba(34,197,94,0.7); border-right: 1px dashed rgba(34,197,94,0.7); }
        .moist-fill { position: relative; height: 100%; border-radius: 999px; }
        .plant-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--secondary-text-color, #94a3b8); }
        .plant-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: auto; padding-top: 6px; border-top: 1px solid var(--divider-color, #334155); }
        .table-wrap { background: var(--card-background-color, #1e293b); border: 1px solid var(--divider-color, #334155); border-radius: 16px; overflow-x: auto; margin-bottom: 24px; }
        table { width: 100%; border-collapse: collapse; text-align: left; }
        th, td { padding: 11px 14px; border-bottom: 1px solid var(--divider-color, #334155); font-size: 0.86rem; }
        th { background: var(--secondary-background-color, rgba(15,23,42,0.5)); color: var(--secondary-text-color, #94a3b8); font-size: 0.76rem; text-transform: uppercase; }
        .modal-backdrop { position: fixed; inset: 0; background: rgba(2,6,23,0.72); backdrop-filter: blur(5px); display: none; align-items: center; justify-content: center; padding: 20px; z-index: 1000; overflow-y: auto; }
        .modal-backdrop.open { display: flex; }
        .modal-box { background: var(--card-background-color, #1e293b); color: var(--primary-text-color, #f8fafc); border: 1px solid var(--divider-color, #334155); border-radius: 18px; width: 100%; max-width: 820px; max-height: 92vh; overflow-y: auto; padding: 24px; box-shadow: 0 25px 60px rgba(0,0,0,0.45); }
        .modal-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 16px; }
        .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; }
        .field { display: flex; flex-direction: column; gap: 4px; }
        .field label { font-size: 0.76rem; color: var(--secondary-text-color, #94a3b8); font-weight: 600; }
        .photo-drop { display: flex; align-items: center; gap: 14px; padding: 12px; border: 2px dashed var(--divider-color, #475569); border-radius: 12px; margin-bottom: 14px; background: var(--secondary-background-color, rgba(15,23,42,0.35)); flex-wrap: wrap; transition: border-color 0.15s, background 0.15s; }
        .photo-drop.dragover { border-color: #22c55e; background: rgba(34,197,94,0.14); }
        .photo-preview { width: 88px; height: 88px; border-radius: 10px; object-fit: cover; background: rgba(15,23,42,0.5); display: flex; align-items: center; justify-content: center; font-size: 2rem; overflow: hidden; }
        .photo-preview img { width: 100%; height: 100%; object-fit: cover; }
        .gallery { display: flex; gap: 10px; overflow-x: auto; padding: 6px 0; }
        .gallery-item { position: relative; flex-shrink: 0; width: 124px; height: 124px; border-radius: 10px; overflow: hidden; border: 2px solid var(--divider-color, #334155); cursor: pointer; background: rgba(15,23,42,0.5); }
        .gallery-item.is-cover { border-color: #f59e0b; box-shadow: 0 0 0 2px rgba(245,158,11,0.35); }
        .gallery-item img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.15s; }
        .gallery-item:hover img { transform: scale(1.04); }
        .gallery-actions { position: absolute; top: 5px; right: 5px; display: flex; gap: 4px; z-index: 2; }
        .gallery-btn { width: 24px; height: 24px; border-radius: 6px; border: none; background: rgba(15,23,42,0.8); color: #fff; cursor: pointer; font-size: 0.72rem; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px); padding: 0; }
        .gallery-btn:hover { background: rgba(15,23,42,0.96); transform: scale(1.08); }
        .gallery-btn.active-star { background: #f59e0b; color: #0f172a; }
        .gallery-caption { position: absolute; left: 0; right: 0; bottom: 0; background: linear-gradient(transparent, rgba(2,6,23,0.88)); color: #f8fafc; font-size: 0.66rem; padding: 14px 6px 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; }
        .web-search-box { background: var(--secondary-background-color, rgba(15,23,42,0.45)); border: 1px solid var(--divider-color, #334155); border-radius: 12px; padding: 12px; margin-bottom: 14px; display: none; }
        .web-search-box.open { display: block; }
        .web-search-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(105px, 1fr)); gap: 8px; margin-top: 10px; }
        .web-search-item { position: relative; aspect-ratio: 1; border-radius: 8px; overflow: hidden; border: 2px solid var(--divider-color, #334155); cursor: pointer; background: rgba(15,23,42,0.5); transition: border-color 0.12s, transform 0.12s; }
        .web-search-item:hover { border-color: #22c55e; transform: scale(1.03); }
        .web-search-item img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .web-search-item span { position: absolute; left: 0; right: 0; bottom: 0; background: rgba(2,6,23,0.75); color: #fff; font-size: 0.64rem; padding: 3px 5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .lightbox-backdrop { position: fixed; inset: 0; background: rgba(2,6,23,0.9); backdrop-filter: blur(6px); display: none; align-items: center; justify-content: center; flex-direction: column; gap: 12px; padding: 24px; z-index: 1500; }
        .lightbox-backdrop.open { display: flex; }
        .lightbox-backdrop img { max-width: 92vw; max-height: 82vh; border-radius: 12px; box-shadow: 0 20px 60px rgba(0,0,0,0.6); object-fit: contain; }
        .lightbox-meta { color: #e2e8f0; font-size: 0.88rem; display: flex; align-items: center; gap: 14px; }
        .diag-box { background: rgba(124,58,237,0.12); border: 1px solid rgba(167,139,250,0.5); border-radius: 12px; padding: 14px; margin-top: 12px; white-space: pre-wrap; font-size: 0.86rem; display: none; }
        .chart-wrap { background: var(--secondary-background-color, #0f172a); border: 1px solid var(--divider-color, #334155); border-radius: 14px; padding: 12px; margin: 12px 0; }
        .toast { position: fixed; bottom: 24px; right: 24px; color: #fff; padding: 12px 20px; border-radius: 12px; font-weight: 600; display: none; z-index: 1200; box-shadow: 0 10px 25px rgba(0,0,0,0.3); }
        .empty-state { text-align: center; padding: 48px 20px; background: var(--card-background-color, #1e293b); border: 1px dashed var(--divider-color, #475569); border-radius: 16px; }
      </style>

      <div class="app-header">
        <div class="container">
          <header>
            <div>
              <h1>🪴 Smart Plant Cockpit</h1>
              <div class="sub" id="subStatus">${this._t("loading")}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-primary" id="btnAddPlant">${this._t("add_plant")}</button>
              <button class="btn btn-blue" id="btnImportSensors">${this._t("import_sensors")}</button>
              <button class="btn" id="btnSync">${this._t("sync")}</button>
            </div>
          </header>

          <div class="kpi-grid">
            <div class="kpi-card"><div class="kpi-label">${this._t("kpi_total")}</div><div class="kpi-val" id="kpiTotal">0</div><div class="kpi-sub" id="kpiSeason">${this._t("kpi_total_sub")}</div></div>
            <div class="kpi-card"><div class="kpi-label">${this._t("kpi_thirsty")}</div><div class="kpi-val" id="kpiThirsty" style="color:#ef4444">0</div><div class="kpi-sub">${this._t("kpi_thirsty_sub")}</div></div>
            <div class="kpi-card"><div class="kpi-label">${this._t("kpi_fert")}</div><div class="kpi-val" id="kpiFert" style="color:#f59e0b">0</div><div class="kpi-sub">${this._t("kpi_fert_sub")}</div></div>
            <div class="kpi-card"><div class="kpi-label">${this._t("kpi_sens")}</div><div class="kpi-val" id="kpiSens" style="color:#38bdf8">0</div><div class="kpi-sub">${this._t("kpi_sens_sub")}</div></div>
          </div>

          <div class="toolbar">
            <div class="tabs">
              <div class="tab active" data-tab="plants">${this._t("tab_plants")} (<span id="tabCntPlants">0</span>)</div>
              <div class="tab" data-tab="log">${this._t("tab_log")} (<span id="tabCntLog">0</span>)</div>
            </div>
            <div class="filters" id="plantFilters">
              <div class="view-toggle">
                <button id="btnViewCards">${this._t("view_cards")}</button>
                <button id="btnViewList">${this._t("view_list")}</button>
              </div>
              <input type="text" id="searchInput" placeholder="${this._t("search_ph")}" />
              <select id="locFilter"><option value="">${this._t("all_locations")}</option></select>
              <button class="btn btn-blue btn-sm" id="btnWaterLoc" style="display:none;"></button>
            </div>
          </div>
        </div>
      </div>

      <div class="app-main">
        <div class="container">
          <div id="viewPlants">
            <div class="plant-grid" id="plantGrid"></div>
            <div class="table-wrap" id="plantListWrap" style="display:none;">
              <table>
                <thead>
                  <tr>
                    <th>${this._t("th_plant")}</th>
                    <th>${this._t("th_loc")}</th>
                    <th>${this._t("th_status")}</th>
                    <th>${this._t("th_moist")}</th>
                    <th>${this._t("th_light")}</th>
                    <th>${this._t("th_last_watered")}</th>
                    <th>${this._t("th_action")}</th>
                  </tr>
                </thead>
                <tbody id="plantListBody"></tbody>
              </table>
            </div>
          </div>

          <div id="viewLog" class="table-wrap" style="display:none;">
            <table>
              <thead><tr><th>${this._t("th_date")}</th><th>${this._t("th_plant")}</th><th>${this._t("th_action")}</th><th>${this._t("th_moist_short")}</th><th>${this._t("th_note")}</th></tr></thead>
              <tbody id="logBody"></tbody>
            </table>
          </div>
        </div>
      </div>

      <footer class="app-footer">
        <div>🪴 <strong>Smart Plant Cockpit</strong> v1.1.0 · ${this._t("footer_sub")}</div>
        <div id="footerInfo">${this._t("ready")}</div>
      </footer>

      <!-- Add / Edit Plant Modal -->
      <div class="modal-backdrop" id="editModal">
        <div class="modal-box" style="max-width:680px;">
          <div class="modal-header">
            <h2 id="editModalTitle" style="margin:0;font-size:1.2rem;">${this._t("new_plant_title")}</h2>
            <button class="btn btn-sm" id="btnCloseEdit">✕</button>
          </div>

          <div class="photo-drop" id="editPhotoDrop">
            <div class="photo-preview" id="editPhotoPreview">🪴</div>
            <div style="flex:1;min-width:200px;">
              <div style="font-weight:600;margin-bottom:6px;">${this._t("photo_drop_title")}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <label class="btn btn-sm" style="cursor:pointer;">${this._t("btn_camera")}<input type="file" id="fPhotoCam" accept="image/*" capture="environment" style="display:none;" /></label>
                <label class="btn btn-sm" style="cursor:pointer;">${this._t("btn_file")}<input type="file" id="fPhotoFile" accept="image/*" style="display:none;" /></label>
                <button type="button" class="btn btn-purple btn-sm" id="btnAiIdentify">${this._t("btn_ai_id")}</button>
              </div>
              <div class="sub" id="aiHint" style="font-size:0.75rem;">${this._t("ai_hint_active")}</div>
            </div>
          </div>

          <div class="form-grid">
            <div class="field"><label>${this._t("lbl_name")}</label><input type="text" id="fName" placeholder="${this._t("ph_name")}" /></div>
            <div class="field"><label>${this._t("lbl_botanical")}</label><input type="text" id="fBotanical" placeholder="${this._t("ph_botanical")}" /></div>
            <div class="field">
              <label>${this._t("lbl_category")}</label>
              <select id="fCategory">
                <option value="Foliage">${this._t("cat_foliage")}</option>
                <option value="Cactus / Succulent">${this._t("cat_cactus")}</option>
                <option value="Herb">${this._t("cat_herb")}</option>
                <option value="Orchid">${this._t("cat_orchid")}</option>
                <option value="Palm">${this._t("cat_palm")}</option>
                <option value="Other">${this._t("cat_other")}</option>
              </select>
            </div>
            <div class="field">
              <label>${this._t("lbl_location")}</label>
              <div style="display:flex;gap:6px;">
                <select id="fArea" style="flex:1;min-width:0;"></select>
                <select id="fSpot" style="flex:1;min-width:0;"></select>
                <button type="button" class="btn btn-sm" id="btnNewLabel" title="${this._t("new_label_title")}">➕</button>
              </div>
            </div>
            <div class="field"><label>${this._t("lbl_moist_sensor")}</label><input type="text" id="fMoistureSensor" list="dlMoisture" placeholder="sensor.plant_soil_moisture" /></div>
            <div class="field"><label>${this._t("lbl_temp_sensor")}</label><input type="text" id="fTempSensor" placeholder="sensor.plant_temperature" /></div>
            <div class="field">
              <label>${this._t("lbl_watering")}</label>
              <select id="fPumpSwitch"></select>
            </div>
            <div class="field" id="fPumpSecWrap"><label>${this._t("lbl_pump_sec")}</label><input type="number" id="fPumpSec" value="10" min="1" max="120" /></div>
            <div class="field"><label>${this._t("lbl_moist_min")}</label><input type="number" id="fMoistMin" value="30" min="0" max="100" /></div>
            <div class="field"><label>${this._t("lbl_moist_max")}</label><input type="number" id="fMoistMax" value="75" min="0" max="100" /></div>
            <div class="field"><label>${this._t("lbl_water_days")}</label><input type="number" id="fWaterDays" value="7" min="1" max="90" /></div>
            <div class="field"><label>${this._t("lbl_fert_days")}</label><input type="number" id="fFertDays" value="30" min="7" max="180" /></div>
            <div class="field"><label>${this._t("lbl_light")}</label><input type="text" id="fLight" placeholder="${this._t("ph_light")}" /></div>
            <div class="field"><label>${this._t("lbl_toxicity")}</label><input type="text" id="fToxicity" placeholder="${this._t("ph_toxicity")}" /></div>
          </div>
          <div class="field" style="margin-top:12px;">
            <label>${this._t("lbl_notes")}</label>
            <textarea id="fNotes" rows="3" placeholder="${this._t("ph_notes")}"></textarea>
          </div>
          <datalist id="dlMoisture"></datalist>
          <datalist id="dlPumps"></datalist>

          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
            <button class="btn" id="btnCancelEdit">${this._t("cancel")}</button>
            <button class="btn btn-primary" id="btnSavePlant">${this._t("save")}</button>
          </div>
        </div>
      </div>

      <!-- Detail Modal -->
      <div class="modal-backdrop" id="detailModal">
        <div class="modal-box">
          <div class="modal-header">
            <div>
              <h2 id="detTitle" style="margin:0;font-size:1.3rem;">🪴 Plant</h2>
              <div class="sub" id="detSub"></div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-sm" id="btnDetEdit">${this._t("edit")}</button>
              <button class="btn btn-sm btn-danger" id="btnDetDelete">🗑️</button>
              <button class="btn btn-sm" id="btnCloseDetail">${this._t("close")}</button>
            </div>
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn btn-blue btn-sm" id="btnDetWater">${this._t("watered")}</button>
            <button class="btn btn-sm" id="btnDetFert">${this._t("fertilized")}</button>
            <button class="btn btn-sm" id="btnDetRepot">${this._t("repotted")}</button>
            <button class="btn btn-primary btn-sm" id="btnDetPump" style="display:none;">${this._t("pump_start")}</button>
            <label class="btn btn-sm" style="cursor:pointer;">${this._t("btn_photo")}<input type="file" id="detPhotoInput" accept="image/*" style="display:none;" /></label>
            <label class="btn btn-sm" style="cursor:pointer;">${this._t("btn_camera")}<input type="file" id="detCamInput" accept="image/*" capture="environment" style="display:none;" /></label>
            <button class="btn btn-sm" id="btnDetWebSearch">${this._t("btn_web_search")}</button>
            <button class="btn btn-sm" id="btnDetUrl">${this._t("btn_url")}</button>
            <label class="btn btn-purple btn-sm" style="cursor:pointer;">${this._t("btn_ai_doc")}<input type="file" id="detDoctorInput" accept="image/*" style="display:none;" /></label>
          </div>

          <div class="web-search-box" id="detWebSearchBox">
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              <input type="text" id="detWebQuery" placeholder="${this._t("web_search_ph")}" style="flex:1;min-width:180px;" />
              <button type="button" class="btn btn-blue btn-sm" id="btnRunDetWebSearch">${this._t("btn_search")}</button>
              <button type="button" class="btn btn-sm" id="btnCloseDetWebSearch">✕</button>
            </div>
            <div class="sub" id="detWebStatus" style="font-size:0.74rem;margin-top:6px;">${this._t("web_search_hint")}</div>
            <div class="web-search-grid" id="detWebResults"></div>
          </div>

          <div id="detCareInfo" class="sub" style="margin-bottom:12px;line-height:1.5;"></div>
          <div class="diag-box" id="detDiagBox"></div>

          <div class="chart-wrap">
            <div style="font-size:0.78rem;color:var(--secondary-text-color,#94a3b8);margin-bottom:6px;">${this._t("chart_title")}</div>
            <svg id="detChartSvg" viewBox="0 0 760 220" style="width:100%;height:auto;display:block;"></svg>
          </div>

          <div id="detGalleryWrap" style="margin-top:12px;display:none;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
              <div style="font-size:0.84rem;font-weight:700;" id="detGalleryTitle">📸 Gallery</div>
              <div style="font-size:0.72rem;color:var(--secondary-text-color,#94a3b8);">${this._t("gallery_hint")}</div>
            </div>
            <div class="gallery" id="detGallery"></div>
          </div>
        </div>
      </div>

      <!-- Fullscreen Photo Lightbox -->
      <div class="lightbox-backdrop" id="lightboxModal">
        <img id="lightboxImg" src="" alt="" />
        <div class="lightbox-meta">
          <span id="lightboxCaption"></span>
          <button class="btn btn-sm" id="btnCloseLightbox">${this._t("close")}</button>
        </div>
      </div>

      <div class="toast" id="toast"></div>
    `;

    const sr = this.shadowRoot;
    sr.getElementById("btnAddPlant").addEventListener("click", () => this._openEditModal(null));
    sr.getElementById("btnImportSensors").addEventListener("click", () => this._importSensors());
    sr.getElementById("btnSync").addEventListener("click", () => this._syncNow());
    sr.getElementById("btnCloseEdit").addEventListener("click", () => sr.getElementById("editModal").classList.remove("open"));
    sr.getElementById("btnCancelEdit").addEventListener("click", () => sr.getElementById("editModal").classList.remove("open"));
    sr.getElementById("btnSavePlant").addEventListener("click", () => this._savePlantForm());
    sr.getElementById("btnAiIdentify").addEventListener("click", () => this._runAiIdentify());
    sr.getElementById("btnNewLabel").addEventListener("click", async () => {
      const name = prompt(this._t("new_label_prompt"));
      if (!name || !name.trim()) return;
      const clean = name.trim();
      try {
        await this._hass.callWS({
          type: "config/label_registry/create",
          name: clean,
          icon: "mdi:sprout",
        });
        await this._populateLabelsDropdown(clean);
        this._showToast(this._t("toast_label_created", { name: clean }), "#16a34a");
      } catch (err) {
        this._showToast((err.message || err), "#dc2626");
      }
    });
    sr.getElementById("fPumpSwitch").addEventListener("change", (e) => {
      sr.getElementById("fPumpSecWrap").style.display = e.target.value ? "flex" : "none";
    });
    sr.getElementById("btnCloseDetail").addEventListener("click", () => sr.getElementById("detailModal").classList.remove("open"));
    sr.getElementById("detailModal").addEventListener("click", (e) => {
      if (e.target.id === "detailModal") sr.getElementById("detailModal").classList.remove("open");
    });

    const handleEditPhotoFile = async (file) => {
      if (!file || !file.type.startsWith("image/")) return;
      const compressed = await this._compressImage(file, 1280);
      this._pendingPhotoB64 = compressed;
      this._pendingPhotoMime = "image/jpeg";
      this._pendingPhotoFilename = "";
      sr.getElementById("editPhotoPreview").innerHTML = `<img src="${compressed}" />`;
    };

    sr.getElementById("fPhotoFile").addEventListener("change", async (e) => {
      await handleEditPhotoFile(e.target.files?.[0]);
      e.target.value = "";
    });
    sr.getElementById("fPhotoCam").addEventListener("change", async (e) => {
      await handleEditPhotoFile(e.target.files?.[0]);
      e.target.value = "";
    });

    // Helper: Run iNaturalist + Wikimedia web image search in Detail Modal
    const runDetailWebImageSearch = async () => {
      const qInput = sr.getElementById("detWebQuery");
      const statusEl = sr.getElementById("detWebStatus");
      const gridEl = sr.getElementById("detWebResults");
      const q = (qInput.value || "").trim();
      if (!q) {
        statusEl.textContent = this._t("web_enter_q");
        return;
      }
      statusEl.textContent = this._t("web_searching", { q });
      gridEl.innerHTML = "";
      try {
        const res = await this._hass.callWS({ type: "smart_plant_cockpit/search_web_images", query: q });
        const imgs = res.images || [];
        if (imgs.length === 0) {
          statusEl.textContent = this._t("web_no_hits", { q });
          return;
        }
        statusEl.textContent = this._t("web_hits", { n: imgs.length });
        gridEl.innerHTML = imgs
          .map((im, idx) => `<div class="web-search-item" data-idx="${idx}" title="${im.title}"><img src="${im.thumb_url}" loading="lazy" /><span>${im.title}</span></div>`)
          .join("");
        gridEl.querySelectorAll(".web-search-item").forEach((el) => {
          el.addEventListener("click", async () => {
            const chosen = imgs[parseInt(el.dataset.idx, 10)];
            if (!chosen || !this._detailPlantId) return;
            this._showToast(this._t("toast_downloading"), "#0284c7");
            try {
              const imp = await this._hass.callWS({
                type: "smart_plant_cockpit/import_photo_url",
                plant_id: this._detailPlantId,
                url: chosen.full_url,
                caption: chosen.title,
              });
              if (imp.data) {
                this._data = imp.data;
                this._updateUI();
                this._openDetailModal(this._detailPlantId);
              }
              sr.getElementById("detWebSearchBox").classList.remove("open");
              this._showToast(this._t("toast_photo_saved"), "#16a34a");
            } catch (err) {
              this._showToast((err.message || err), "#dc2626");
            }
          });
        });
      } catch (err) {
        statusEl.textContent = "❌ " + (err.message || err);
      }
    };

    // Detail Modal: Web Search & URL import
    sr.getElementById("btnDetWebSearch").addEventListener("click", () => {
      const box = sr.getElementById("detWebSearchBox");
      box.classList.toggle("open");
      if (box.classList.contains("open")) {
        const p = this._data?.plants?.find((x) => x.id === this._detailPlantId);
        const inp = sr.getElementById("detWebQuery");
        inp.value = p?.botanical_name || p?.name || "";
        inp.focus();
        if (inp.value.trim()) runDetailWebImageSearch();
      }
    });
    sr.getElementById("btnCloseDetWebSearch").addEventListener("click", () => sr.getElementById("detWebSearchBox").classList.remove("open"));
    sr.getElementById("btnRunDetWebSearch").addEventListener("click", () => runDetailWebImageSearch());
    sr.getElementById("detWebQuery").addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); runDetailWebImageSearch(); }
    });
    sr.getElementById("btnDetUrl").addEventListener("click", async () => {
      if (!this._detailPlantId) return;
      const url = prompt(this._t("prompt_url"));
      if (!url || !url.trim()) return;
      this._showToast(this._t("toast_downloading"), "#0284c7");
      try {
        const imp = await this._hass.callWS({
          type: "smart_plant_cockpit/import_photo_url",
          plant_id: this._detailPlantId,
          url: url.trim(),
          caption: "URL",
        });
        if (imp.data) {
          this._data = imp.data;
          this._updateUI();
          this._openDetailModal(this._detailPlantId);
        }
        this._showToast(this._t("toast_photo_saved"), "#16a34a");
      } catch (err) {
        this._showToast((err.message || err), "#dc2626");
      }
    });

    // Lightbox close handlers
    const lb = sr.getElementById("lightboxModal");
    sr.getElementById("btnCloseLightbox").addEventListener("click", () => lb.classList.remove("open"));
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });

    // Drag & Drop support on the edit photo dropzone
    const dropZone = sr.getElementById("editPhotoDrop");
    ["dragenter", "dragover"].forEach((evt) => {
      dropZone.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.add("dragover");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      dropZone.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.remove("dragover");
      });
    });
    dropZone.addEventListener("drop", async (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) await handleEditPhotoFile(file);
    });

    // Clipboard Paste (Ctrl+V) support while edit modal is open
    sr.getElementById("editModal").addEventListener("paste", async (e) => {
      const items = e.clipboardData?.items || [];
      for (const item of items) {
        if (item.type && item.type.startsWith("image/")) {
          e.preventDefault();
          await handleEditPhotoFile(item.getAsFile());
          this._showToast(this._t("toast_pasted"), "#16a34a");
          break;
        }
      }
    });

    const uploadDetailPhotoFile = async (file, caption = "Gallery") => {
      if (!file || !file.type.startsWith("image/") || !this._detailPlantId) return;
      this._showToast(this._t("toast_uploading"), "#0284c7");
      try {
        const compressed = await this._compressImage(file, 1280);
        const res = await this._hass.callWS({
          type: "smart_plant_cockpit/upload_photo",
          plant_id: this._detailPlantId,
          image_b64: compressed,
          mime_type: "image/jpeg",
          caption,
        });
        if (res.data) {
          this._data = res.data;
          this._updateUI();
          this._openDetailModal(this._detailPlantId);
        }
        this._showToast(this._t("toast_photo_saved"), "#16a34a");
      } catch (err) {
        this._showToast((err.message || err), "#dc2626");
      }
    };

    // Drag & Drop and Clipboard Paste (Ctrl+V) onto Detail Modal to add a gallery photo
    const detModal = sr.getElementById("detailModal");
    detModal.addEventListener("dragover", (e) => { e.preventDefault(); });
    detModal.addEventListener("drop", async (e) => {
      e.preventDefault();
      await uploadDetailPhotoFile(e.dataTransfer?.files?.[0], "Drag & Drop Foto");
    });
    detModal.addEventListener("paste", async (e) => {
      const items = e.clipboardData?.items || [];
      for (const item of items) {
        if (item.type && item.type.startsWith("image/")) {
          e.preventDefault();
          await uploadDetailPhotoFile(item.getAsFile(), "Zwischenablage");
          break;
        }
      }
    });

    sr.getElementById("detPhotoInput").addEventListener("change", async (e) => {
      await uploadDetailPhotoFile(e.target.files?.[0], "Galerie-Foto");
      e.target.value = "";
    });
    sr.getElementById("detCamInput").addEventListener("change", async (e) => {
      await uploadDetailPhotoFile(e.target.files?.[0], "Kamera-Foto");
      e.target.value = "";
    });

    sr.getElementById("detDoctorInput").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file || !this._detailPlantId) return;
      const box = sr.getElementById("detDiagBox");
      box.style.display = "block";
      box.textContent = this._t("doc_running");
      try {
        const compressed = await this._compressImage(file, 1280);
        const res = await this._hass.callWS({
          type: "smart_plant_cockpit/ai_diagnose",
          plant_id: this._detailPlantId,
          image_b64: compressed,
          mime_type: "image/jpeg",
        });
        box.textContent = this._t("doc_title") + (res.diagnosis || "-");
        if (res.data) { this._data = res.data; this._updateUI(); }
      } catch (err) {
        box.textContent = "❌ " + (err.message || err);
      }
      e.target.value = "";
    });

    const applyViewMode = (mode) => {
      this._viewMode = mode;
      localStorage.setItem("spc_view_mode", mode);
      sr.getElementById("btnViewCards").classList.toggle("active", mode === "cards");
      sr.getElementById("btnViewList").classList.toggle("active", mode === "list");
      sr.getElementById("plantGrid").style.display = mode === "cards" ? "grid" : "none";
      sr.getElementById("plantListWrap").style.display = mode === "list" ? "block" : "none";
      this._renderPlants();
    };
    sr.getElementById("btnViewCards").addEventListener("click", () => applyViewMode("cards"));
    sr.getElementById("btnViewList").addEventListener("click", () => applyViewMode("list"));
    applyViewMode(this._viewMode);

    sr.getElementById("searchInput").addEventListener("input", (e) => {
      this._search = e.target.value.toLowerCase();
      this._renderPlants();
    });
    sr.getElementById("locFilter").addEventListener("change", (e) => {
      this._locationFilter = e.target.value;
      const wBtn = sr.getElementById("btnWaterLoc");
      wBtn.style.display = this._locationFilter ? "inline-flex" : "none";
      wBtn.textContent = this._t("water_loc_btn", { loc: this._locationFilter });
      this._renderPlants();
    });
    sr.getElementById("btnWaterLoc").addEventListener("click", () => this._waterLocation(this._locationFilter));

    sr.querySelectorAll(".tab").forEach((t) => {
      t.addEventListener("click", () => {
        sr.querySelectorAll(".tab").forEach((x) => x.classList.remove("active"));
        t.classList.add("active");
        this._activeTab = t.dataset.tab;
        sr.getElementById("viewPlants").style.display = this._activeTab === "plants" ? "block" : "none";
        sr.getElementById("plantFilters").style.display = this._activeTab === "plants" ? "flex" : "none";
        sr.getElementById("viewLog").style.display = this._activeTab === "log" ? "block" : "none";
      });
    });
  }

  async _populateLabelsDropdown(selectedVal = "") {
    const sr = this.shadowRoot;
    const spotSel = sr.getElementById("fSpot");
    let labels = [];
    try {
      const res = await this._hass.callWS({ type: "config/label_registry/list" });
      labels = (res || []).map((l) => l.name).filter(Boolean).sort((a, b) => a.localeCompare(b));
    } catch (_err) {
      labels = [];
    }
    spotSel.innerHTML =
      `<option value="">${this._t("no_label")}</option>` +
      labels.map((n) => `<option value="${n}">🏷️ ${n}</option>`).join("");
    if (selectedVal && !labels.includes(selectedVal)) {
      spotSel.innerHTML += `<option value="${selectedVal}">${selectedVal}</option>`;
    }
    spotSel.value = selectedVal || "";
  }

  _openEditModal(plant) {
    const sr = this.shadowRoot;
    this._editingPlantId = plant ? plant.id : null;
    this._pendingPhotoB64 = null;
    this._pendingPhotoFilename = plant?.photo_filename || "";
    sr.getElementById("fPhotoFile").value = "";
    sr.getElementById("fPhotoCam").value = "";
    sr.getElementById("editModalTitle").textContent = plant ? this._t("edit_plant_title", { name: plant.name }) : this._t("new_plant_title");
    sr.getElementById("editPhotoPreview").innerHTML = plant?.photo_filename
      ? `<img src="${this._photoUrl(plant.photo_filename)}" />`
      : "🪴";

    sr.getElementById("fName").value = plant?.name || "";
    sr.getElementById("fBotanical").value = plant?.botanical_name || "";
    sr.getElementById("fCategory").value = plant?.category || "Foliage";

    // Populate HA Areas dropdown from hass.areas
    const haAreas = Object.values(this._hass?.areas || {})
      .map((a) => a.name)
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));
    const areaSel = sr.getElementById("fArea");
    areaSel.innerHTML =
      `<option value="">${this._t("no_area")}</option>` +
      haAreas.map((n) => `<option value="${n}">${n}</option>`).join("");

    const rawLoc = plant?.location || this._locationFilter || "";
    let initArea = "";
    let initSpot = "";
    if (rawLoc.includes(" · ")) {
      const parts = rawLoc.split(" · ");
      initArea = parts[0].trim();
      initSpot = parts.slice(1).join(" · ").trim();
    } else if (haAreas.includes(rawLoc)) {
      initArea = rawLoc;
    } else {
      initSpot = rawLoc;
    }
    if (initArea && !haAreas.includes(initArea)) {
      areaSel.innerHTML += `<option value="${initArea}">${initArea}</option>`;
    }
    areaSel.value = initArea;
    this._populateLabelsDropdown(initSpot);
    sr.getElementById("fMoistureSensor").value = plant?.moisture_entity_id || "";
    sr.getElementById("fTempSensor").value = plant?.temp_entity_id || "";
    sr.getElementById("fPumpSwitch").value = plant?.pump_entity_id || "";
    sr.getElementById("fPumpSec").value = plant?.pump_duration_sec ?? 10;
    sr.getElementById("fMoistMin").value = plant?.moisture_min ?? 30;
    sr.getElementById("fMoistMax").value = plant?.moisture_max ?? 75;
    sr.getElementById("fWaterDays").value = plant?.watering_interval_days ?? 7;
    sr.getElementById("fFertDays").value = plant?.fertilize_interval_days ?? 30;
    sr.getElementById("fLight").value = plant?.light_requirement || this._t("def_light");
    sr.getElementById("fToxicity").value = plant?.toxicity || "";
    sr.getElementById("fNotes").value = plant?.care_notes || "";

    const aiEnabled = this._data?.ai_enabled;
    sr.getElementById("aiHint").textContent = aiEnabled ? this._t("ai_hint_active") : this._t("ai_hint_off");

    // Populate moisture datalist and watering/pump dropdown (with Manual as default)
    const dlM = sr.getElementById("dlMoisture");
    dlM.innerHTML = (this._data?.discovered?.moisture_sensors || [])
      .map((s) => `<option value="${s.entity_id}">${s.name} (${s.current_pct ?? "?"}%)</option>`)
      .join("");
    const pumpSel = sr.getElementById("fPumpSwitch");
    const pumps = this._data?.discovered?.pumps || [];
    pumpSel.innerHTML =
      `<option value="">${this._t("manual_watering")}</option>` +
      pumps.map((p) => `<option value="${p.entity_id}">🚿 ${p.name} (${p.entity_id})</option>`).join("");
    const curPump = plant?.pump_entity_id || "";
    if (curPump && !pumps.some((p) => p.entity_id === curPump)) {
      pumpSel.innerHTML += `<option value="${curPump}">🚿 ${curPump}</option>`;
    }
    pumpSel.value = curPump;
    sr.getElementById("fPumpSecWrap").style.display = curPump ? "flex" : "none";

    sr.getElementById("editModal").classList.add("open");
  }

  _openDetailModal(plantId) {
    const p = this._data?.plants?.find((x) => x.id === plantId);
    if (!p) return;
    this._detailPlantId = plantId;
    const sr = this.shadowRoot;
    sr.getElementById("detTitle").textContent = `🪴 ${p.name}`;
    sr.getElementById("detSub").textContent = `${p.botanical_name ? p.botanical_name + " · " : ""}${p.location} · ${p.category}`;
    sr.getElementById("detDiagBox").style.display = "none";
    sr.getElementById("detWebSearchBox").classList.remove("open");
    sr.getElementById("detWebResults").innerHTML = "";

    const lines = [
      `☀️ <strong>${this._t("det_light")}:</strong> ${p.light_requirement || "-"} &nbsp;|&nbsp; ⚠️ <strong>${this._t("det_tox")}:</strong> ${p.toxicity || "-"}`,
      `💧 <strong>${this._t("det_interval")}:</strong> ${this._t("det_every_days", { d: p.effective_watering_interval })} ${this._data.is_winter ? this._t("det_winter_tag") : ""} &nbsp;|&nbsp; 🎯 <strong>${this._t("det_target")}:</strong> ${Math.round(p.moisture_min)}–${Math.round(p.moisture_max)} %`,
    ];
    if (p.care_notes) lines.push(`📝 <strong>${this._t("det_tips")}:</strong> ${p.care_notes}`);
    sr.getElementById("detCareInfo").innerHTML = lines.join("<br/>");

    sr.getElementById("btnDetEdit").onclick = () => {
      sr.getElementById("detailModal").classList.remove("open");
      this._openEditModal(p);
    };
    sr.getElementById("btnDetDelete").onclick = () => this._deletePlant(p.id, p.name);
    sr.getElementById("btnDetWater").onclick = () => this._logCare(p.id, "watered", this._t("note_manual_water"));
    sr.getElementById("btnDetFert").onclick = () => this._logCare(p.id, "fertilized", this._t("note_fert"));
    sr.getElementById("btnDetRepot").onclick = () => this._logCare(p.id, "repotted", this._t("note_repot"));

    const pumpBtn = sr.getElementById("btnDetPump");
    if (p.pump_entity_id) {
      pumpBtn.style.display = "inline-flex";
      pumpBtn.textContent = `${this._t("pump_short")} (${p.pump_duration_sec || 10}s)`;
      pumpBtn.onclick = () => this._triggerPump(p.id, p.name, p.pump_duration_sec || 10);
    } else {
      pumpBtn.style.display = "none";
    }

    // SVG Moisture Chart
    const svg = sr.getElementById("detChartSvg");
    const hist = (p.history || []).filter((h) => h.moisture_pct != null);
    if (hist.length === 0) {
      svg.innerHTML = `<text x="380" y="115" fill="#94a3b8" text-anchor="middle" font-size="14">${p.moisture_entity_id ? this._t("chart_no_data") : this._t("chart_no_sensor")}</text>`;
    } else {
      const W = 760, H = 220, padL = 44, padR = 20, padT = 16, padB = 34;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const xFor = (i) => (hist.length === 1 ? padL + plotW / 2 : padL + (i / (hist.length - 1)) * plotW);
      const yFor = (v) => padT + plotH - (Math.max(0, Math.min(100, v)) / 100) * plotH;
      const yMin = yFor(p.moisture_max), yMax = yFor(p.moisture_min);

      let grid = `<rect x="${padL}" y="${yMin}" width="${plotW}" height="${Math.max(2, yMax - yMin)}" fill="rgba(34,197,94,0.14)"/>`;
      [0, 25, 50, 75, 100].forEach((val) => {
        const y = yFor(val);
        grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#1e293b" stroke-width="1"/>`;
        grid += `<text x="${padL - 8}" y="${y + 4}" fill="#94a3b8" font-size="11" text-anchor="end">${val}%</text>`;
      });
      const step = Math.max(1, Math.ceil(hist.length / 8));
      hist.forEach((h, i) => {
        if (i % step === 0 || i === hist.length - 1) {
          grid += `<text x="${xFor(i)}" y="${H - 10}" fill="#94a3b8" font-size="11" text-anchor="middle">${h.date.substring(5).split("-").reverse().join(".")}</text>`;
        }
      });
      const pts = hist.map((h, i) => `${xFor(i).toFixed(1)},${yFor(h.moisture_pct).toFixed(1)}`);
      const line = `M ${pts.join(" L ")}`;
      const dots = hist.map((h, i) => `<circle cx="${xFor(i).toFixed(1)}" cy="${yFor(h.moisture_pct).toFixed(1)}" r="4" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5"><title>${h.date}: ${Math.round(h.moisture_pct)}%</title></circle>`).join("");
      svg.innerHTML = `${grid}<path d="${line}" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${dots}`;
    }

    // Gallery with Lightbox, Set Cover Photo (⭐), and Delete (🗑️)
    const gWrap = sr.getElementById("detGalleryWrap");
    const gEl = sr.getElementById("detGallery");
    const photos = p.photos || [];
    if (photos.length > 0) {
      gWrap.style.display = "block";
      sr.getElementById("detGalleryTitle").textContent = this._t("gallery_title", { n: photos.length });
      gEl.innerHTML = photos
        .map((ph) => {
          const isCover = ph.filename === p.photo_filename;
          const dateStr = (ph.taken_at || "").substring(0, 10).split("-").reverse().join(".");
          const url = this._photoUrl(ph.filename);
          return `
            <div class="gallery-item ${isCover ? "is-cover" : ""}" data-url="${url}" data-cap="${dateStr}${ph.caption ? " · " + ph.caption : ""}">
              <img src="${url}" alt="${ph.caption || p.name}" />
              <div class="gallery-actions">
                <button class="gallery-btn ${isCover ? "active-star" : ""}" data-star="${ph.filename}" title="${isCover ? this._t("star_current") : this._t("star_set")}">⭐</button>
                <button class="gallery-btn" data-del-photo="${ph.id}" title="${this._t("del_photo_title")}">🗑️</button>
              </div>
              <div class="gallery-caption">${dateStr}${ph.caption ? " · " + ph.caption : ""}</div>
            </div>`;
        })
        .join("");

      gEl.querySelectorAll(".gallery-item").forEach((item) => {
        item.addEventListener("click", () => {
          sr.getElementById("lightboxImg").src = item.dataset.url;
          sr.getElementById("lightboxCaption").textContent = item.dataset.cap || p.name;
          sr.getElementById("lightboxModal").classList.add("open");
        });
      });
      gEl.querySelectorAll("[data-star]").forEach((btn) => {
        btn.addEventListener("click", async (e) => {
          e.stopPropagation();
          try {
            this._data = await this._hass.callWS({
              type: "smart_plant_cockpit/set_primary_photo",
              plant_id: p.id,
              filename: btn.dataset.star,
            });
            this._updateUI();
            this._openDetailModal(p.id);
            this._showToast(this._t("toast_cover_updated"), "#16a34a");
          } catch (err) {
            this._showToast((err.message || err), "#dc2626");
          }
        });
      });
      gEl.querySelectorAll("[data-del-photo]").forEach((btn) => {
        btn.addEventListener("click", async (e) => {
          e.stopPropagation();
          if (!confirm(this._t("confirm_del_photo"))) return;
          try {
            this._data = await this._hass.callWS({
              type: "smart_plant_cockpit/delete_photo",
              plant_id: p.id,
              photo_id: parseInt(btn.dataset.delPhoto, 10),
            });
            this._updateUI();
            this._openDetailModal(p.id);
            this._showToast(this._t("toast_photo_deleted"), "#64748b");
          } catch (err) {
            this._showToast((err.message || err), "#dc2626");
          }
        });
      });
    } else {
      gWrap.style.display = "none";
    }

    sr.getElementById("detailModal").classList.add("open");
  }

  _updateUI() {
    const d = this._data;
    if (!d) return;
    const sr = this.shadowRoot;
    sr.getElementById("subStatus").textContent = this._t("status_line", {
      ts: d.generated_at,
      season: d.is_winter ? this._t("winter_active") : this._t("summer_active"),
    });
    const fi = sr.getElementById("footerInfo");
    if (fi) fi.textContent = this._t("footer_line", {
      total: d.total_plants,
      thirsty: d.thirsty_count,
      season: d.is_winter ? this._t("winter_short") : this._t("summer_short"),
      ts: d.generated_at,
    });
    sr.getElementById("kpiTotal").textContent = d.total_plants;
    sr.getElementById("kpiThirsty").textContent = d.thirsty_count;
    sr.getElementById("kpiFert").textContent = d.fertilize_due_count;
    sr.getElementById("kpiSens").textContent = d.sensor_linked_count;
    sr.getElementById("tabCntPlants").textContent = d.total_plants;
    sr.getElementById("tabCntLog").textContent = (d.care_log || []).length;

    const lf = sr.getElementById("locFilter");
    const prev = this._locationFilter;
    lf.innerHTML = `<option value="">${this._t("all_locations")}</option>` + (d.locations || []).map((l) => `<option value="${l}">${l}</option>`).join("");
    lf.value = prev;

    // Care log
    const actMap = {
      watered: this._t("act_watered"),
      fertilized: this._t("act_fertilized"),
      repotted: this._t("act_repotted"),
      pump: this._t("act_pump"),
      ai_check: this._t("act_ai"),
      note: this._t("act_note"),
    };
    sr.getElementById("logBody").innerHTML = (d.care_log || [])
      .map((l) => `
        <tr>
          <td><strong>${(l.logged_at || "").replace("T", " ").substring(0, 16)}</strong></td>
          <td><strong>${l.plant_name}</strong></td>
          <td>${actMap[l.action] || l.action}</td>
          <td>${l.moisture_before != null ? Math.round(l.moisture_before) + "%" : "-"}${l.moisture_after != null ? " → " + Math.round(l.moisture_after) + "%" : ""}</td>
          <td>${l.notes || ""}</td>
        </tr>`)
      .join("") || `<tr><td colspan="5" style="text-align:center;color:#94a3b8;padding:24px;">${this._t("log_empty")}</td></tr>`;

    this._renderPlants();
  }

  _renderPlants() {
    if (!this._data) return;
    const sr = this.shadowRoot;
    const grid = sr.getElementById("plantGrid");
    const listBody = sr.getElementById("plantListBody");
    const list = (this._data.plants || []).filter((p) => {
      if (this._locationFilter && p.location !== this._locationFilter) return false;
      if (this._search && !`${p.name} ${p.botanical_name} ${p.location} ${p.category}`.toLowerCase().includes(this._search)) return false;
      return true;
    });

    if (list.length === 0) {
      const emptyMsg = this._t("empty_title");
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <div style="font-size:2.5rem;margin-bottom:8px;">🪴</div>
          <div style="font-weight:700;font-size:1.1rem;margin-bottom:6px;">${emptyMsg}</div>
          <div class="sub" style="margin-bottom:14px;">${this._t("empty_hint")}</div>
        </div>`;
      listBody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#94a3b8;padding:28px;">${emptyMsg}</td></tr>`;
      return;
    }

    if (this._viewMode === "list") {
      listBody.innerHTML = list
        .map((p) => {
          const hasSensor = !!p.moisture_entity_id && p.last_moisture_pct != null;
          const mPct = hasSensor ? Math.max(0, Math.min(100, Math.round(p.last_moisture_pct))) : null;
          const barColor = p.status === "thirsty" ? "#ef4444" : p.status === "wet" ? "#0284c7" : "#22c55e";
          const thumb = p.photo_filename
            ? `<img class="list-thumb" src="${this._photoUrl(p.photo_filename)}" alt="${p.name}" />`
            : `<span class="list-thumb">${p.category === "Cactus / Succulent" ? "🌵" : "🪴"}</span>`;
          const moistCell = hasSensor
            ? `<strong style="color:${barColor}">${mPct} %</strong> <span style="font-size:0.75rem;color:#94a3b8">(${Math.round(p.moisture_min)}–${Math.round(p.moisture_max)}%)</span>`
            : `<span>${this._t("every_d", { d: p.effective_watering_interval })} · <strong>${p.days_until_water <= 0 ? this._t("due_short") : this._t("in_d", { d: p.days_until_water })}</strong></span>`;
          const lastW = p.last_watered_at ? p.last_watered_at.substring(0, 10).split("-").reverse().join(".") : this._t("never");
          return `
            <tr>
              <td style="cursor:pointer;" data-detail="${p.id}">
                <div style="display:flex;align-items:center;gap:10px;">
                  ${thumb}
                  <div>
                    <div style="font-weight:700;">${p.name}</div>
                    ${p.botanical_name ? `<div class="botanical">${p.botanical_name}</div>` : ""}
                  </div>
                </div>
              </td>
              <td>📍 ${p.location}</td>
              <td>${this._statusBadge(p)}</td>
              <td>${moistCell}</td>
              <td style="font-size:0.8rem;color:var(--secondary-text-color,#94a3b8);">${p.light_requirement || "-"}</td>
              <td><strong>${lastW}</strong></td>
              <td>
                <div style="display:flex;gap:5px;flex-wrap:nowrap;">
                  <button class="btn btn-sm btn-blue" data-water="${p.id}" title="${this._t("watered")}">💧</button>
                  ${p.pump_entity_id ? `<button class="btn btn-sm btn-primary" data-pump="${p.id}" title="${this._t("pump_start")}">🚿</button>` : ""}
                  <button class="btn btn-sm" data-detail="${p.id}" title="${this._t("details")}">📈</button>
                  <button class="btn btn-sm" data-edit="${p.id}" title="${this._t("edit")}">✏️</button>
                </div>
              </td>
            </tr>`;
        })
        .join("");

      listBody.querySelectorAll("[data-detail]").forEach((el) => {
        el.addEventListener("click", () => this._openDetailModal(parseInt(el.dataset.detail, 10)));
      });
      listBody.querySelectorAll("[data-edit]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          const p = this._data.plants.find((x) => x.id === parseInt(el.dataset.edit, 10));
          this._openEditModal(p);
        });
      });
      listBody.querySelectorAll("[data-water]").forEach((el) => {
        el.addEventListener("click", () => this._logCare(parseInt(el.dataset.water, 10), "watered", this._t("note_manual_water")));
      });
      listBody.querySelectorAll("[data-pump]").forEach((el) => {
        el.addEventListener("click", () => {
          const p = this._data.plants.find((x) => x.id === parseInt(el.dataset.pump, 10));
          if (p) this._triggerPump(p.id, p.name, p.pump_duration_sec || 10);
        });
      });
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const hasSensor = !!p.moisture_entity_id && p.last_moisture_pct != null;
        const mPct = hasSensor ? Math.max(0, Math.min(100, Math.round(p.last_moisture_pct))) : null;
        const barColor = p.status === "thirsty" ? "#ef4444" : p.status === "wet" ? "#0284c7" : "#22c55e";
        const heroInner = p.photo_filename
          ? `<img src="${this._photoUrl(p.photo_filename)}" alt="${p.name}" />`
          : `<div class="placeholder">${p.category === "Cactus / Succulent" ? "🌵" : "🪴"}</div>`;

        const moistBlock = hasSensor
          ? `<div class="moist-wrap">
               <div class="plant-meta"><span>${this._t("moist_label")}</span><strong style="color:${barColor}">${mPct} % ${p.last_temp_c != null ? `· ${p.last_temp_c.toFixed(1)} °C` : ""}</strong></div>
               <div class="moist-track">
                 <div class="moist-opt" style="left:${p.moisture_min}%;width:${Math.max(5, p.moisture_max - p.moisture_min)}%;"></div>
                 <div class="moist-fill" style="width:${mPct}%;background:${barColor};"></div>
               </div>
             </div>`
          : `<div class="plant-meta">
               <span>${this._t("rhythm_label", { d: p.effective_watering_interval })}</span>
               <strong>${p.days_until_water <= 0 ? this._t("due_now") : this._t("in_days", { d: p.days_until_water })}</strong>
             </div>`;

        const lastW = p.last_watered_at ? p.last_watered_at.substring(0, 10).split("-").reverse().join(".") : this._t("never");
        return `
          <div class="plant-card ${p.status === "thirsty" ? "thirsty" : ""}">
            <div class="plant-hero" data-detail="${p.id}">
              ${heroInner}
              <div class="hero-badges">
                <span class="badge badge-loc">📍 ${p.location}</span>
                ${this._statusBadge(p)}
              </div>
            </div>
            <div class="plant-body">
              <div>
                <div class="plant-title"><span>${p.name}</span><button class="btn btn-sm" data-edit="${p.id}" title="${this._t("edit")}">✏️</button></div>
                ${p.botanical_name ? `<div class="botanical">${p.botanical_name}</div>` : ""}
              </div>
              ${moistBlock}
              <div class="plant-meta">
                <span>${this._t("last_watered_lbl")} <strong>${lastW}</strong></span>
                <span>${p.fertilize_due ? this._t("fert_due") : ""}</span>
              </div>
              <div class="plant-actions">
                <button class="btn btn-sm btn-blue" data-water="${p.id}">${this._t("watered")}</button>
                ${p.pump_entity_id ? `<button class="btn btn-sm btn-primary" data-pump="${p.id}">${this._t("pump_short")}</button>` : ""}
                <button class="btn btn-sm" data-detail="${p.id}" style="margin-left:auto;">${this._t("details")}</button>
              </div>
            </div>
          </div>`;
      })
      .join("");

    grid.querySelectorAll("[data-detail]").forEach((el) => {
      el.addEventListener("click", () => this._openDetailModal(parseInt(el.dataset.detail, 10)));
    });
    grid.querySelectorAll("[data-edit]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const p = this._data.plants.find((x) => x.id === parseInt(el.dataset.edit, 10));
        this._openEditModal(p);
      });
    });
    grid.querySelectorAll("[data-water]").forEach((el) => {
      el.addEventListener("click", () => this._logCare(parseInt(el.dataset.water, 10), "watered", this._t("note_manual_water")));
    });
    grid.querySelectorAll("[data-pump]").forEach((el) => {
      el.addEventListener("click", () => {
        const p = this._data.plants.find((x) => x.id === parseInt(el.dataset.pump, 10));
        if (p) this._triggerPump(p.id, p.name, p.pump_duration_sec || 10);
      });
    });
  }
}

if (!customElements.get("smart-plant-cockpit-panel")) {
  customElements.define("smart-plant-cockpit-panel", SmartPlantCockpitPanel);
}
