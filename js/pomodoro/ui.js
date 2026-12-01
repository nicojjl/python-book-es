(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function initPomodoro() {
    const STORAGE_CFG = "pybook_pomodoro_cfg";
    const STORAGE_HIST = "pybook_pomodoro_history";
    const STORAGE_STUDY = "pybook_study_calendar";
    const STORAGE_TOPICS = "pybook_study_topics";
    const CIRC = 2 * Math.PI * 68;
    const MONTHS_ES = [
      "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];


    const pickerEl = document.querySelector(".pomodoro-picker");
    if (pickerEl && !document.getElementById("pomodoro-menu")) {
      pickerEl.insertAdjacentHTML("beforeend", "            <div id=\"pomodoro-menu\" class=\"pomodoro-menu hidden\" data-phase=\"focus\" role=\"dialog\" aria-label=\"Temporizador Pomodoro\">\n              <div class=\"pomo-shell\">\n                <div class=\"pomo-main\">\n                  <div class=\"pomo-header\">\n                    <div class=\"pomo-header-left\">\n                      <button id=\"pomo-settings-btn\" class=\"pomo-icon-btn\" type=\"button\" title=\"Ajustes de tiempos\" aria-label=\"Ajustes\" aria-pressed=\"false\">\n                        <svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                          <line x1=\"4\" y1=\"6\" x2=\"20\" y2=\"6\"></line>\n                          <line x1=\"4\" y1=\"12\" x2=\"20\" y2=\"12\"></line>\n                          <line x1=\"4\" y1=\"18\" x2=\"20\" y2=\"18\"></line>\n                          <circle cx=\"9\" cy=\"6\" r=\"2\" fill=\"currentColor\"></circle>\n                          <circle cx=\"15\" cy=\"12\" r=\"2\" fill=\"currentColor\"></circle>\n                          <circle cx=\"11\" cy=\"18\" r=\"2\" fill=\"currentColor\"></circle>\n                        </svg>\n                      </button>\n                      <button id=\"pomo-cal-btn\" class=\"pomo-icon-btn\" type=\"button\" title=\"Calendario de estudio (opcional)\" aria-label=\"Calendario de estudio\" aria-pressed=\"false\">\n                        <svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                          <rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"></rect>\n                          <line x1=\"16\" y1=\"2\" x2=\"16\" y2=\"6\"></line>\n                          <line x1=\"8\" y1=\"2\" x2=\"8\" y2=\"6\"></line>\n                          <line x1=\"3\" y1=\"10\" x2=\"21\" y2=\"10\"></line>\n                        </svg>\n                      </button>\n                    </div>\n                    <span class=\"pomo-title\">Pomodoro</span>\n                    <button id=\"pomo-close-btn\" class=\"pomo-icon-btn\" type=\"button\" title=\"Cerrar\" aria-label=\"Cerrar Pomodoro\">\u2715</button>\n                  </div>\n\n                  <div class=\"pomo-ring-wrap\">\n                    <svg class=\"pomo-ring\" viewBox=\"0 0 160 160\" width=\"156\" height=\"156\" aria-hidden=\"true\">\n                      <circle class=\"pomo-ring-bg\" cx=\"80\" cy=\"80\" r=\"68\" fill=\"none\" stroke-width=\"5\"></circle>\n                      <circle id=\"pomo-ring-progress\" class=\"pomo-ring-fg\" cx=\"80\" cy=\"80\" r=\"68\" fill=\"none\" stroke-width=\"5.5\" stroke-dasharray=\"427.26\" stroke-dashoffset=\"0\" stroke-linecap=\"round\" transform=\"rotate(-90 80 80)\"></circle>\n                    </svg>\n                    <div class=\"pomo-ring-center\">\n                      <span id=\"pomo-time-display\" class=\"pomo-time\">25:00</span>\n                      <span id=\"pomo-phase-label\" class=\"pomo-phase\">Enfoque</span>\n                    </div>\n                  </div>\n\n                  <div class=\"pomo-controls\">\n                    <button id=\"pomo-prev-btn\" class=\"pomo-ctrl-btn\" type=\"button\" title=\"Reiniciar fase actual\" aria-label=\"Reiniciar fase actual\">\n                      <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\">\n                        <rect x=\"4\" y=\"5\" width=\"3\" height=\"14\" rx=\"1\"></rect>\n                        <polygon points=\"19,5 9,12 19,19\"></polygon>\n                      </svg>\n                    </button>\n                    <button id=\"pomo-start-btn\" class=\"pomo-start-btn\" type=\"button\" title=\"Iniciar o pausar\" aria-label=\"Iniciar\">\n                      <svg id=\"pomo-play-icon\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\">\n                        <polygon points=\"7,4 20,12 7,20\"></polygon>\n                      </svg>\n                      <svg id=\"pomo-pause-icon\" class=\"hidden\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\">\n                        <rect x=\"6\" y=\"4\" width=\"4.5\" height=\"16\" rx=\"1\"></rect>\n                        <rect x=\"13.5\" y=\"4\" width=\"4.5\" height=\"16\" rx=\"1\"></rect>\n                      </svg>\n                    </button>\n                    <button id=\"pomo-skip-btn\" class=\"pomo-ctrl-btn\" type=\"button\" title=\"Saltar a la siguiente fase\" aria-label=\"Saltar fase\">\n                      <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\">\n                        <polygon points=\"5,5 15,12 5,19\"></polygon>\n                        <rect x=\"17\" y=\"5\" width=\"3\" height=\"14\" rx=\"1\"></rect>\n                      </svg>\n                    </button>\n                  </div>\n\n                  <div class=\"pomo-footer\">\n                    <div class=\"pomo-round-wrap\" title=\"Ronda actual\">\n                      <span id=\"pomo-round-text\" class=\"pomo-round-text\">1 / 4</span>\n                      <div id=\"pomo-dots\" class=\"pomo-dots\" aria-label=\"Ciclos completados\">\n                        <span class=\"pomo-dot\"></span>\n                        <span class=\"pomo-dot\"></span>\n                        <span class=\"pomo-dot\"></span>\n                        <span class=\"pomo-dot\"></span>\n                      </div>\n                    </div>\n                    <button id=\"pomo-reset-btn\" class=\"pomo-text-btn\" type=\"button\" title=\"Reiniciar ciclo completo\">Reiniciar</button>\n                    <button id=\"pomo-sound-btn\" class=\"pomo-icon-btn\" type=\"button\" title=\"Silenciar o activar sonido\" aria-label=\"Sonido\"><span aria-hidden=\"true\">\ud83d\udd0a</span></button>\n                  </div>\n                </div>\n\n                <!-- Panel lateral opcional: Bit\u00e1cora y Calendario de estudio -->\n                <div id=\"pomo-cal-panel\" class=\"pomo-side-panel hidden\" aria-label=\"Calendario de estudio\">\n                  <div class=\"pomo-side-header\">\n                    <button id=\"pomo-cal-prev\" class=\"pomo-icon-btn\" type=\"button\" aria-label=\"Mes anterior\">\u2039</button>\n                    <span id=\"pomo-cal-month\" class=\"pomo-side-title\">Noviembre 2026</span>\n                    <button id=\"pomo-cal-next\" class=\"pomo-icon-btn\" type=\"button\" aria-label=\"Mes siguiente\">\u203a</button>\n                  </div>\n                  <div class=\"pomo-cal-weekdays\" aria-hidden=\"true\">\n                    <span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span>\n                  </div>\n                  <div id=\"pomo-cal-grid\" class=\"pomo-cal-grid\"></div>\n\n                  <div class=\"pomo-day-log\">\n                    <div class=\"pomo-day-log-head\">\n                      <span id=\"pomo-cal-detail\" class=\"pomo-day-label\">Hoy</span>\n                      <button id=\"pomo-day-toggle-btn\" class=\"pomo-day-toggle-btn\" type=\"button\" aria-pressed=\"false\">Marcar estudiado</button>\n                    </div>\n\n                    <div class=\"pomo-topics-bar\">\n                      <div class=\"pomo-course-chips\" id=\"pomo-course-chips\" aria-label=\"Temas de estudio\"></div>\n                      <button id=\"pomo-add-topic-toggle\" class=\"pomo-add-topic-btn\" type=\"button\" title=\"Crear nuevo tema con color\">+ Tema</button>\n                    </div>\n\n                    <div id=\"pomo-topic-creator\" class=\"pomo-topic-creator hidden\">\n                      <div class=\"pomo-note-row\">\n                        <input id=\"pomo-new-topic-input\" class=\"pomo-note-input\" type=\"text\" maxlength=\"28\" placeholder=\"Ej: Redes, C\u00e1lculo, FIS-121\" aria-label=\"Nombre del nuevo tema\" />\n                        <button id=\"pomo-create-topic-btn\" class=\"pomo-note-save-btn\" type=\"button\">Crear</button>\n                      </div>\n                      <div id=\"pomo-color-swatches\" class=\"pomo-color-swatches\" role=\"radiogroup\" aria-label=\"Color del tema\"></div>\n                    </div>\n\n                    <div class=\"pomo-note-row\">\n                      <input id=\"pomo-day-note-input\" class=\"pomo-note-input\" type=\"text\" maxlength=\"120\" placeholder=\"\u00bfQu\u00e9 estudiaste? (puedes agregar varios)\" aria-label=\"Qu\u00e9 estudiaste este d\u00eda\" />\n                      <button id=\"pomo-day-save-btn\" class=\"pomo-note-save-btn\" type=\"button\" title=\"Agregar registro al d\u00eda\">+ Agregar</button>\n                    </div>\n\n                    <div id=\"pomo-day-entries\" class=\"pomo-day-entries hidden\" aria-label=\"Registros del d\u00eda\"></div>\n                  </div>\n\n                  <div class=\"pomo-cal-stats\">\n                    <div class=\"pomo-stat\">\n                      <span class=\"pomo-stat-val\" id=\"pomo-stat-streak\">0d</span>\n                      <span class=\"pomo-stat-lbl\">Racha</span>\n                    </div>\n                    <div class=\"pomo-stat\">\n                      <span class=\"pomo-stat-val\" id=\"pomo-stat-month\">0</span>\n                      <span class=\"pomo-stat-lbl\">Mes</span>\n                    </div>\n                    <div class=\"pomo-stat\">\n                      <span class=\"pomo-stat-val\" id=\"pomo-stat-total\">0</span>\n                      <span class=\"pomo-stat-lbl\">Total</span>\n                    </div>\n                  </div>\n                </div>\n\n                <!-- Panel lateral opcional: Ajustes (solo visible al hacer clic) -->\n                <div id=\"pomo-settings-panel\" class=\"pomo-side-panel hidden\" aria-label=\"Ajustes del Pomodoro\">\n                  <div class=\"pomo-side-header\">\n                    <span class=\"pomo-side-title\">Ajustes</span>\n                  </div>\n                  <div class=\"pomo-presets\">\n                    <button type=\"button\" class=\"pomo-preset-btn\" data-pomo-focus=\"25\" data-pomo-short=\"5\" data-pomo-long=\"15\">25/5</button>\n                    <button type=\"button\" class=\"pomo-preset-btn\" data-pomo-focus=\"50\" data-pomo-short=\"10\" data-pomo-long=\"20\">50/10</button>\n                    <button type=\"button\" class=\"pomo-preset-btn\" data-pomo-focus=\"15\" data-pomo-short=\"3\" data-pomo-long=\"10\">15/3</button>\n                  </div>\n                  <div class=\"pomo-custom-inputs\">\n                    <label class=\"pomo-input-group\">\n                      <span>Enfoque (min)</span>\n                      <input id=\"pomo-focus-input\" type=\"number\" min=\"1\" max=\"120\" value=\"25\" />\n                    </label>\n                    <label class=\"pomo-input-group\">\n                      <span>Descanso corto</span>\n                      <input id=\"pomo-break-input\" type=\"number\" min=\"1\" max=\"60\" value=\"5\" />\n                    </label>\n                    <label class=\"pomo-input-group\">\n                      <span>Descanso largo</span>\n                      <input id=\"pomo-long-input\" type=\"number\" min=\"1\" max=\"60\" value=\"15\" />\n                    </label>\n                    <label class=\"pomo-input-group\">\n                      <span>Rondas</span>\n                      <input id=\"pomo-rounds-input\" type=\"number\" min=\"2\" max=\"8\" value=\"4\" />\n                    </label>\n                  </div>\n                  <div class=\"pomo-alarm-block\">\n                    <span class=\"pomo-field-label\">Alarma (hasta 30 s)</span>\n                    <div class=\"pomo-alarm-row\">\n                      <div class=\"pomo-select-box\">\n                        <select id=\"pomo-alarm-select\" class=\"pomo-select\" aria-label=\"Sonido de alarma\">\n                          <option value=\"campana\">1. Campana suave</option>\n                          <option value=\"digital\">2. Reloj digital</option>\n                          <option value=\"marimba\">3. Marimba tranquila</option>\n                          <option value=\"radar\">4. Pulso radar</option>\n                          <option value=\"acorde\">5. Acorde ascendente</option>\n                        </select>\n                      </div>\n                      <button id=\"pomo-alarm-test-btn\" class=\"pomo-alarm-test-btn\" type=\"button\" title=\"Probar o detener alarma\">Probar</button>\n                    </div>\n                  </div>\n                  <div class=\"pomo-volume-block\">\n                    <div class=\"pomo-volume-head\">\n                      <span class=\"pomo-field-label\">Volumen</span>\n                      <span id=\"pomo-volume-value\" class=\"pomo-volume-value\">75%</span>\n                    </div>\n                    <input id=\"pomo-volume-input\" class=\"pomo-range\" type=\"range\" min=\"0\" max=\"100\" step=\"5\" value=\"75\" aria-label=\"Volumen de la alarma\" />\n                  </div>\n                  <label class=\"pomo-toggle-row\">\n                    <span class=\"pomo-switch\">\n                      <input id=\"pomo-autostart-input\" type=\"checkbox\" />\n                      <span class=\"pomo-switch-slider\" aria-hidden=\"true\"></span>\n                    </span>\n                    <span>Auto-iniciar siguiente fase</span>\n                  </label>\n                  <div class=\"pomo-danger-row\">\n                    <button id=\"pomo-clear-cal-btn\" class=\"pomo-danger-btn\" type=\"button\">Reiniciar calendario</button>\n                  </div>\n                </div>\n              </div>\n            </div>");
    }
    if (!document.getElementById("pomodoro-toast")) {
      document.body.insertAdjacentHTML("beforeend", "  <div id=\"pomodoro-toast\" class=\"pomodoro-toast hidden\" data-phase=\"focus\" role=\"status\" aria-live=\"polite\">\n    <span id=\"pomodoro-toast-msg\" class=\"pomodoro-toast-msg\"></span>\n    <button id=\"pomodoro-stop-alarm-btn\" class=\"pomodoro-stop-alarm-btn hidden\" type=\"button\">Detener alarma</button>\n  </div>");
    }

    const toggleBtn = document.getElementById("pomodoro-toggle");
    const statusDot = document.getElementById("pomodoro-status-dot");
    const menuEl = document.getElementById("pomodoro-menu");
    const pillEl = document.getElementById("pomodoro-pill");
    const closeBtn = document.getElementById("pomo-close-btn");
    const settingsBtn = document.getElementById("pomo-settings-btn");
    const calBtn = document.getElementById("pomo-cal-btn");
    const settingsPanel = document.getElementById("pomo-settings-panel");
    const calPanel = document.getElementById("pomo-cal-panel");
    const soundBtn = document.getElementById("pomo-sound-btn");
    const resetBtn = document.getElementById("pomo-reset-btn");
    const prevBtn = document.getElementById("pomo-prev-btn");
    const ringFg = document.getElementById("pomo-ring-progress");
    const phaseEl = document.getElementById("pomo-phase-label");
    const timeEl = document.getElementById("pomo-time-display");
    const roundTextEl = document.getElementById("pomo-round-text");
    const dotsEl = document.getElementById("pomo-dots");
    const startBtn = document.getElementById("pomo-start-btn");
    const playIcon = document.getElementById("pomo-play-icon");
    const pauseIcon = document.getElementById("pomo-pause-icon");
    const skipBtn = document.getElementById("pomo-skip-btn");
    const focusInput = document.getElementById("pomo-focus-input");
    const breakInput = document.getElementById("pomo-break-input");
    const longInput = document.getElementById("pomo-long-input");
    const roundsInput = document.getElementById("pomo-rounds-input");
    const autoStartInput = document.getElementById("pomo-autostart-input");
    const calPrevBtn = document.getElementById("pomo-cal-prev");
    const calNextBtn = document.getElementById("pomo-cal-next");
    const calMonthEl = document.getElementById("pomo-cal-month");
    const calGridEl = document.getElementById("pomo-cal-grid");
    const calDetailEl = document.getElementById("pomo-cal-detail");
    const statStreakEl = document.getElementById("pomo-stat-streak");
    const statMonthEl = document.getElementById("pomo-stat-month");
    const statTotalEl = document.getElementById("pomo-stat-total");
    const dayToggleBtn = document.getElementById("pomo-day-toggle-btn");
    const courseChipsEl = document.getElementById("pomo-course-chips");
    const dayNoteInput = document.getElementById("pomo-day-note-input");
    const daySaveBtn = document.getElementById("pomo-day-save-btn");
    const dayEntriesEl = document.getElementById("pomo-day-entries");
    const addTopicToggleBtn = document.getElementById("pomo-add-topic-toggle");
    const topicCreatorEl = document.getElementById("pomo-topic-creator");
    const newTopicInput = document.getElementById("pomo-new-topic-input");
    const createTopicBtn = document.getElementById("pomo-create-topic-btn");
    const colorSwatchesEl = document.getElementById("pomo-color-swatches");
    const clearCalBtn = document.getElementById("pomo-clear-cal-btn");
    const toastEl = document.getElementById("pomodoro-toast");
    const toastMsgEl = document.getElementById("pomodoro-toast-msg");
    const stopAlarmBtn = document.getElementById("pomodoro-stop-alarm-btn");
    const alarmSelect = document.getElementById("pomo-alarm-select");
    const alarmTestBtn = document.getElementById("pomo-alarm-test-btn");
    const volumeInput = document.getElementById("pomo-volume-input");
    const volumeValueEl = document.getElementById("pomo-volume-value");
    if (!toggleBtn || !menuEl) return;
    if (toggleBtn.dataset.pomoInit) return;
    toggleBtn.dataset.pomoInit = "1";

    const baseTitle = document.title;

    let cfg = {
      focusMin: 25,
      breakMin: 5,
      longBreakMin: 15,
      rounds: 4,
      soundEnabled: true,
      autoStart: false,
      alarmSound: "campana",
      volume: 75
    };
    {
      const saved = PyBook.storage.get(STORAGE_CFG, {}) || {};
      if (saved.focusMin >= 1 && saved.focusMin <= 120) cfg.focusMin = saved.focusMin;
      if (saved.breakMin >= 1 && saved.breakMin <= 60) cfg.breakMin = saved.breakMin;
      if (saved.longBreakMin >= 1 && saved.longBreakMin <= 60) cfg.longBreakMin = saved.longBreakMin;
      if (saved.rounds >= 2 && saved.rounds <= 8) cfg.rounds = saved.rounds;
      if (typeof saved.soundEnabled === "boolean") cfg.soundEnabled = saved.soundEnabled;
      if (typeof saved.autoStart === "boolean") cfg.autoStart = saved.autoStart;
      if (["campana", "digital", "marimba", "radar", "acorde"].includes(saved.alarmSound)) {
        cfg.alarmSound = saved.alarmSound;
      }
      if (typeof saved.volume === "number" && saved.volume >= 0 && saved.volume <= 100) {
        cfg.volume = saved.volume;
      }
    }

    const TOPIC_PALETTE = [
      "#e84855", "#2563eb", "#16a34a", "#9333ea",
      "#ea580c", "#0891b2", "#ca8a04", "#db2777"
    ];
    const DEFAULT_TOPICS = [{ id: "python", name: "Python", color: "#e84855", builtin: true }];

    let topics = [...DEFAULT_TOPICS];
    {
      const savedTopics = PyBook.storage.get(STORAGE_TOPICS, null);
      if (Array.isArray(savedTopics) && savedTopics.length > 0) {
        const hasPy = savedTopics.some((t) => t && t.id === "python");
        topics = hasPy ? savedTopics : [...DEFAULT_TOPICS, ...savedTopics];
      }
    }

    let selectedTopicId = topics[0].id;
    let newTopicColor = TOPIC_PALETTE[1];

    const saveTopics = () => {
      PyBook.storage.set(STORAGE_TOPICS, topics);
    };

    const getTopicById = (id) => topics.find((t) => t.id === id) || topics[0];

    const normalizeDayEntry = (raw) => {
      if (!raw || typeof raw !== "object") return { studied: false, items: [] };
      if (Array.isArray(raw.items)) {
        const seen = new Set();
        const unique = [];
        raw.items.forEach((it) => {
          if (!it) return;
          const k = String(it.topicId || it.topicName || "").toLowerCase();
          if (!k || seen.has(k)) return;
          seen.add(k);
          unique.push(it);
        });
        return { studied: Boolean(raw.studied), items: unique };
      }
      // Migrar formato anterior { studied, course, note } -> { studied, items: [...] }
      const items = [];
      if (raw.course || raw.note) {
        const match = topics.find((t) => t.name.toLowerCase() === String(raw.course || "").toLowerCase());
        items.push({
          id: `mig_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          topicName: raw.course || "Python",
          color: match ? match.color : "#e84855",
          text: raw.note || ""
        });
      }
      return { studied: Boolean(raw.studied), items };
    };

    let studyLog = {};
    {
      const rawStudy = PyBook.storage.get(STORAGE_STUDY, {});
      if (rawStudy && typeof rawStudy === "object" && !Array.isArray(rawStudy)) {
        Object.keys(rawStudy).forEach((k) => {
          studyLog[k] = normalizeDayEntry(rawStudy[k]);
        });
      }
      const legacy = PyBook.storage.get(STORAGE_HIST, {});
      if (legacy && typeof legacy === "object" && !Array.isArray(legacy)) {
        Object.keys(legacy).forEach((k) => {
          if (!studyLog[k] && legacy[k] && legacy[k].count > 0) {
            studyLog[k] = { studied: true, items: [] };
          }
        });
      }
    }

    const saveCfg = () => {
      PyBook.storage.set(STORAGE_CFG, cfg);
    };

    const saveStudyLog = () => {
      PyBook.storage.set(STORAGE_STUDY, studyLog);
    };

    const dateKey = (d) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${y}-${m}-${day}`;
    };

    const isDayStudied = (key) => Boolean(studyLog[key] && studyLog[key].studied);

    const logCompletedFocus = () => {
      const key = dateKey(new Date());
      const prev = normalizeDayEntry(studyLog[key]);
      studyLog[key] = { ...prev, studied: true };
      saveStudyLog();
      if (activeSide === "calendar") renderCalendar();
    };

    const calcStreak = () => {
      let streak = 0;
      const cur = new Date();
      const todayKey = dateKey(cur);
      if (!isDayStudied(todayKey)) {
        cur.setDate(cur.getDate() - 1);
      }
      while (isDayStudied(dateKey(cur))) {
        streak += 1;
        cur.setDate(cur.getDate() - 1);
      }
      return streak;
    };

    // Estado del temporizador
    let phase = "focus"; // "focus" | "short" | "long"
    let round = 1; // 1..cfg.rounds
    let totalSec = cfg.focusMin * 60;
    let remainingSec = totalSec;
    let running = false;
    let hasStarted = false;
    let timerId = null;
    let toastTimer = null;
    let audioCtx = null;
    let masterGain = null;

    // Estado de paneles opcionales (ambos cerrados por defecto)
    let activeSide = null; // null | "calendar" | "settings"
    const nowInit = new Date();
    let calYear = nowInit.getFullYear();
    let calMonth = nowInit.getMonth();
    let selectedDayKey = dateKey(nowInit);

    const phaseDurationSec = (p) => {
      if (p === "focus") return cfg.focusMin * 60;
      if (p === "short") return cfg.breakMin * 60;
      return cfg.longBreakMin * 60;
    };

    const phaseLabelText = (p) => {
      if (p === "focus") return "Enfoque";
      if (p === "short") return "Descanso corto";
      return "Descanso largo";
    };

    const phaseColor = (p) => {
      if (p === "focus") return "var(--pomo-focus, #e84855)";
      if (p === "short") return "var(--pomo-short, #2563eb)";
      return "var(--pomo-long, #1d4ed8)";
    };

    const syncMasterVolume = () => {
      if (masterGain && audioCtx) {
        const vol = cfg.soundEnabled ? Math.max(0, Math.min(1, cfg.volume / 100)) : 0;
        masterGain.gain.setValueAtTime(vol, audioCtx.currentTime);
      }
    };

    const unlockAudio = () => {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) {
          audioCtx = new Ctx();
          masterGain = audioCtx.createGain();
          masterGain.connect(audioCtx.destination);
        }
        syncMasterVolume();
        if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
        return audioCtx;
      } catch {
        return null;
      }
    };

    const ALARM_MAX_MS = 30000;
    const ALARM_PATTERNS = {
      campana: {
        intervalMs: 1800,
        wave: "sine",
        notes: [
          [523.25, 0.0, 0.45, 0.13],
          [659.25, 0.22, 0.45, 0.13],
          [783.99, 0.44, 0.65, 0.14]
        ]
      },
      digital: {
        intervalMs: 1200,
        wave: "square",
        notes: [
          [880.0, 0.0, 0.11, 0.07],
          [880.0, 0.16, 0.11, 0.07],
          [880.0, 0.32, 0.11, 0.07],
          [880.0, 0.48, 0.11, 0.07]
        ]
      },
      marimba: {
        intervalMs: 1600,
        wave: "triangle",
        notes: [
          [440.0, 0.0, 0.22, 0.14],
          [554.37, 0.18, 0.22, 0.14],
          [659.25, 0.36, 0.26, 0.14],
          [880.0, 0.56, 0.35, 0.13]
        ]
      },
      radar: {
        intervalMs: 1500,
        wave: "sine",
        notes: [
          [740.0, 0.0, 0.35, 0.12],
          [987.77, 0.4, 0.45, 0.12]
        ]
      },
      acorde: {
        intervalMs: 2000,
        wave: "triangle",
        notes: [
          [392.0, 0.0, 0.75, 0.11],
          [493.88, 0.12, 0.75, 0.11],
          [587.33, 0.24, 0.75, 0.11],
          [783.99, 0.36, 0.85, 0.12]
        ]
      }
    };

    let alarmRinging = false;
    let alarmLoopId = null;
    let alarmAutoStopId = null;
    let activeOscs = [];
    let pendingPhaseStart = false;
    let alarmButtonLabel = "Detener alarma";

    const playAlarmBurst = async (presetKey) => {
      try {
        const ctx = unlockAudio();
        if (!ctx) return;
        if (ctx.state === "suspended") await ctx.resume();
        const pat = ALARM_PATTERNS[presetKey] || ALARM_PATTERNS.campana;
        const now = ctx.currentTime;
        pat.notes.forEach(([freq, offset, dur, vol]) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = pat.wave;
          const amp = Math.min(0.45, vol * 2.4);
          osc.frequency.setValueAtTime(freq, now + offset);
          gain.gain.setValueAtTime(0.001, now + offset);
          gain.gain.exponentialRampToValueAtTime(amp, now + offset + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
          osc.connect(gain);
          gain.connect(masterGain || ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + dur + 0.02);
          activeOscs.push(osc);
          osc.onended = () => {
            activeOscs = activeOscs.filter((o) => o !== osc);
          };
        });
      } catch {
        // Ignorar si AudioContext no está disponible
      }
    };

    const syncAlarmButtons = () => {
      if (stopAlarmBtn) {
        stopAlarmBtn.textContent = alarmButtonLabel;
        stopAlarmBtn.classList.toggle("hidden", !alarmRinging && !pendingPhaseStart);
      }
      if (alarmTestBtn) {
        alarmTestBtn.textContent = alarmRinging ? "Detener" : "Probar";
        alarmTestBtn.classList.toggle("is-ringing", alarmRinging);
      }
    };

    const stopAlarm = (startPending = false) => {
      const shouldStart = startPending && pendingPhaseStart;
      pendingPhaseStart = false;
      alarmButtonLabel = "Detener alarma";
      if (alarmLoopId) {
        clearInterval(alarmLoopId);
        alarmLoopId = null;
      }
      if (alarmAutoStopId) {
        clearTimeout(alarmAutoStopId);
        alarmAutoStopId = null;
      }
      activeOscs.forEach((osc) => {
        try { osc.stop(); } catch { /* ya detenido */ }
      });
      activeOscs = [];
      alarmRinging = false;
      syncAlarmButtons();
      if (toastEl && !toastEl.classList.contains("hidden")) {
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 1200);
      }
      if (shouldStart && !running) {
        startTimer();
      }
    };

    const startAlarm = (presetKey, forceSound, isPhaseTransition = false) => {
      stopAlarm(false);
      pendingPhaseStart = Boolean(isPhaseTransition);
      alarmButtonLabel = isPhaseTransition
        ? (phase === "focus" ? "Empezar estudio" : "Empezar descanso")
        : "Detener alarma";
      if (!cfg.soundEnabled && !forceSound) {
        syncAlarmButtons();
        return;
      }
      const key = ALARM_PATTERNS[presetKey] ? presetKey : "campana";
      const pat = ALARM_PATTERNS[key];
      alarmRinging = true;
      unlockAudio();
      if (forceSound && masterGain && audioCtx) {
        const previewVol = Math.max(0.2, Math.min(1, (cfg.volume || 75) / 100));
        masterGain.gain.setValueAtTime(previewVol, audioCtx.currentTime);
      }
      syncAlarmButtons();
      playAlarmBurst(key);
      alarmLoopId = setInterval(() => {
        if (alarmRinging) playAlarmBurst(key);
      }, pat.intervalMs);
      alarmAutoStopId = setTimeout(() => {
        stopAlarm(true);
      }, ALARM_MAX_MS);
    };

    const showToast = (msg, keepOpenForAlarm) => {
      if (!toastEl) return;
      toastEl.setAttribute("data-phase", phase);
      if (toastMsgEl) toastMsgEl.textContent = msg;
      else toastEl.textContent = msg;
      toastEl.classList.remove("hidden");
      if (toastTimer) clearTimeout(toastTimer);
      if (!keepOpenForAlarm) {
        toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 4500);
      }
    };

    const fmtTime = (sec) => {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${m}:${s}`;
    };

    const syncSidePanel = () => {
      const showCal = activeSide === "calendar";
      const showSet = activeSide === "settings";
      if (calPanel) calPanel.classList.toggle("hidden", !showCal);
      if (settingsPanel) settingsPanel.classList.toggle("hidden", !showSet);
      menuEl.style.width = "";
      menuEl.classList.toggle("has-side", showCal || showSet);
      if (calBtn) calBtn.setAttribute("aria-pressed", String(showCal));
      if (settingsBtn) settingsBtn.setAttribute("aria-pressed", String(showSet));
      if (showCal) renderCalendar();
    };

    const renderColorSwatches = () => {
      if (!colorSwatchesEl) return;
      colorSwatchesEl.innerHTML = "";
      TOPIC_PALETTE.forEach((hex) => {
        const sw = document.createElement("button");
        sw.type = "button";
        sw.className = "pomo-swatch";
        sw.style.backgroundColor = hex;
        sw.setAttribute("aria-label", `Color ${hex}`);
        sw.setAttribute("aria-checked", String(hex === newTopicColor));
        if (hex === newTopicColor) sw.classList.add("is-selected");
        sw.addEventListener("click", (e) => {
          e.stopPropagation();
          newTopicColor = hex;
          renderColorSwatches();
        });
        colorSwatchesEl.appendChild(sw);
      });
    };

    const renderTopicChips = () => {
      if (!courseChipsEl) return;
      courseChipsEl.innerHTML = "";
      if (!topics.some((t) => t.id === selectedTopicId)) {
        selectedTopicId = topics[0].id;
      }
      topics.forEach((topic) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pomo-chip";
        btn.dataset.topicId = topic.id;
        btn.style.setProperty("--chip-color", topic.color);
        if (topic.id === selectedTopicId) btn.classList.add("is-active");

        const dot = document.createElement("span");
        dot.className = "pomo-chip-dot";
        btn.appendChild(dot);

        const lbl = document.createElement("span");
        lbl.textContent = topic.name;
        btn.appendChild(lbl);

        if (!topic.builtin) {
          const del = document.createElement("span");
          del.className = "pomo-chip-del";
          del.textContent = "×";
          del.title = `Eliminar tema ${topic.name}`;
          del.addEventListener("click", (e) => {
            e.stopPropagation();
            topics = topics.filter((t) => t.id !== topic.id);
            if (selectedTopicId === topic.id) selectedTopicId = topics[0].id;
            saveTopics();
            renderTopicChips();
          });
          btn.appendChild(del);
        }

        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          selectedTopicId = topic.id;
          renderTopicChips();
        });
        courseChipsEl.appendChild(btn);
      });
      if (daySaveBtn) {
        const cur = normalizeDayEntry(studyLog[selectedDayKey]);
        const selTopic = getTopicById(selectedTopicId);
        const alreadyInDay = cur.items.some(
          (x) =>
            x.topicId === selTopic.id ||
            String(x.topicName || "").toLowerCase() === selTopic.name.toLowerCase()
        );
        daySaveBtn.textContent = alreadyInDay ? "Actualizar" : "+ Agregar";
      }
    };

    const syncDayEditor = () => {
      const todayKey = dateKey(new Date());
      const entry = normalizeDayEntry(studyLog[selectedDayKey]);
      const parts = selectedDayKey.split("-");
      const labelDia =
        selectedDayKey === todayKey
          ? "Hoy"
          : `${Number(parts[2])} ${MONTHS_ES[Number(parts[1]) - 1].slice(0, 3).toLowerCase()} ${parts[0]}`;

      if (calDetailEl) calDetailEl.textContent = labelDia;
      if (dayToggleBtn) {
        dayToggleBtn.setAttribute("aria-pressed", String(Boolean(entry.studied)));
        dayToggleBtn.textContent = entry.studied ? "Estudiado ✓" : "Marcar estudiado";
      }

      renderTopicChips();

      if (dayEntriesEl) {
        dayEntriesEl.innerHTML = "";
        const items = entry.items || [];
        dayEntriesEl.classList.toggle("hidden", items.length === 0);
        items.forEach((item) => {
          const row = document.createElement("div");
          row.className = "pomo-entry-item";
          row.style.setProperty("--entry-color", item.color || "#e84855");

          const badge = document.createElement("span");
          badge.className = "pomo-entry-badge";
          badge.textContent = item.topicName || "Python";
          row.appendChild(badge);

          if (item.text) {
            const txt = document.createElement("span");
            txt.className = "pomo-entry-text";
            txt.textContent = item.text;
            row.appendChild(txt);
          }

          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "pomo-entry-del";
          delBtn.textContent = "✕";
          delBtn.title = "Quitar registro";
          delBtn.setAttribute("aria-label", "Quitar registro");
          delBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const cur = normalizeDayEntry(studyLog[selectedDayKey]);
            cur.items = cur.items.filter((x) => x.id !== item.id);
            studyLog[selectedDayKey] = cur;
            saveStudyLog();
            renderCalendar();
          });
          row.appendChild(delBtn);

          dayEntriesEl.appendChild(row);
        });
      }
    };

    const renderCalendar = () => {
      if (!calGridEl || !calMonthEl) return;
      calMonthEl.textContent = `${MONTHS_ES[calMonth]} ${calYear}`;
      calGridEl.innerHTML = "";

      const firstDay = new Date(calYear, calMonth, 1);
      const startOffset = (firstDay.getDay() + 6) % 7; // Lunes = 0
      const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
      const todayKey = dateKey(new Date());

      let monthDays = 0;

      for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement("span");
        empty.className = "pomo-cal-cell is-empty";
        calGridEl.appendChild(empty);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const dObj = new Date(calYear, calMonth, day);
        const key = dateKey(dObj);
        const entry = normalizeDayEntry(studyLog[key]);
        const studied = Boolean(entry.studied);
        if (studied) monthDays += 1;

        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "pomo-cal-cell";
        cell.textContent = String(day);
        if (studied) cell.classList.add("is-studied");
        if (key === todayKey) cell.classList.add("is-today");
        if (key === selectedDayKey) cell.classList.add("is-selected");

        // Mostrar hasta 3 puntitos con los colores de los temas estudiados ese día
        if (studied && entry.items.length > 0) {
          const colors = [];
          entry.items.forEach((it) => {
            const c = it.color || "#e84855";
            if (!colors.includes(c) && colors.length < 3) colors.push(c);
          });
          const dotsWrap = document.createElement("span");
          dotsWrap.className = "pomo-cal-cell-dots";
          colors.forEach((c) => {
            const d = document.createElement("span");
            d.className = "pomo-cal-cell-dot";
            d.style.backgroundColor = c;
            dotsWrap.appendChild(d);
          });
          cell.appendChild(dotsWrap);
        }

        const dayStr = `${day} ${MONTHS_ES[calMonth].slice(0, 3).toLowerCase()}`;
        if (studied && entry.items.length > 0) {
          const summary = entry.items
            .map((it) => (it.text ? `${it.topicName}: ${it.text}` : it.topicName))
            .join(" | ");
          cell.title = `${dayStr}: ${summary}`;
        } else if (studied) {
          cell.title = `${dayStr}: Estudiado`;
        } else {
          cell.title = `${dayStr}: Sin registrar`;
        }

        cell.addEventListener("click", (e) => {
          e.stopPropagation();
          selectedDayKey = key;
          renderCalendar();
        });
        calGridEl.appendChild(cell);
      }

      syncDayEditor();

      const totalDays = Object.keys(studyLog).filter((k) => isDayStudied(k)).length;
      if (statStreakEl) statStreakEl.textContent = `${calcStreak()}d`;
      if (statMonthEl) statMonthEl.textContent = String(monthDays);
      if (statTotalEl) statTotalEl.textContent = String(totalDays);
    };

    const renderDots = () => {
      if (!dotsEl) return;
      if (dotsEl.children.length !== cfg.rounds) {
        dotsEl.innerHTML = "";
        for (let i = 0; i < cfg.rounds; i++) {
          const sp = document.createElement("span");
          sp.className = "pomo-dot";
          dotsEl.appendChild(sp);
        }
      }
      const completedInCycle = phase === "focus" ? round - 1 : round;
      dotsEl.querySelectorAll(".pomo-dot").forEach((dot, idx) => {
        dot.classList.toggle("is-filled", idx < completedInCycle);
      });
    };

    const renderUI = () => {
      const text = fmtTime(remainingSec);
      menuEl.setAttribute("data-phase", phase);
      toggleBtn.style.setProperty("--pomo-accent", phaseColor(phase));

      timeEl.textContent = text;
      pillEl.textContent = text;
      pillEl.classList.toggle("hidden", !hasStarted);
      if (statusDot) statusDot.classList.toggle("hidden", !running);
      phaseEl.textContent = phaseLabelText(phase);

      if (playIcon && pauseIcon) {
        playIcon.classList.toggle("hidden", running);
        pauseIcon.classList.toggle("hidden", !running);
      }
      startBtn.setAttribute("aria-label", running ? "Pausar" : "Iniciar");
      soundBtn.textContent = cfg.soundEnabled ? "🔊" : "🔇";

      if (roundTextEl) roundTextEl.textContent = `${round} / ${cfg.rounds}`;
      if (focusInput) focusInput.value = String(cfg.focusMin);
      if (breakInput) breakInput.value = String(cfg.breakMin);
      if (longInput) longInput.value = String(cfg.longBreakMin);
      if (roundsInput) roundsInput.value = String(cfg.rounds);
      if (autoStartInput) autoStartInput.checked = cfg.autoStart;
      if (alarmSelect) alarmSelect.value = cfg.alarmSound;
      if (volumeInput) volumeInput.value = String(cfg.volume);
      if (volumeValueEl) volumeValueEl.textContent = `${cfg.volume}%`;

      const progress = totalSec > 0 ? remainingSec / totalSec : 0;
      ringFg.setAttribute("stroke-dasharray", CIRC.toFixed(2));
      ringFg.setAttribute("stroke-dashoffset", (CIRC * (1 - progress)).toFixed(2));

      renderDots();

      if (running) {
        document.title = `(${text}) ${baseTitle}`;
      } else if (document.title !== baseTitle) {
        document.title = baseTitle;
      }
    };

    const stopInterval = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      running = false;
    };

    const startTimer = () => {
      stopInterval();
      running = true;
      hasStarted = true;
      renderUI();
      timerId = setInterval(() => {
        if (remainingSec > 1) {
          remainingSec -= 1;
          renderUI();
        } else {
          remainingSec = 0;
          switchPhase(true);
        }
      }, 1000);
    };

    const switchPhase = (completedNaturally) => {
      stopInterval();
      if (phase === "focus") {
        if (completedNaturally) {
          logCompletedFocus();
        }
        if (round >= cfg.rounds) {
          phase = "long";
        } else {
          phase = "short";
        }
      } else {
        if (phase === "long") {
          round = 1;
        } else {
          round = Math.min(cfg.rounds, round + 1);
        }
        phase = "focus";
      }

      totalSec = phaseDurationSec(phase);
      remainingSec = totalSec;
      hasStarted = false;
      renderUI();

      if (completedNaturally) {
        const msg =
          phase === "long"
            ? "¡Ciclo completo! Listo para tu descanso largo."
            : phase === "short"
            ? "¡Enfoque terminado! Listo para tu descanso corto."
            : "¡Descanso terminado! Listo para volver a estudiar.";
        startAlarm(cfg.alarmSound, false, true);
        showToast(msg, true);
      }
    };

    const closeMenu = () => {
      menuEl.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menuEl.classList.contains("hidden");
      menuEl.classList.toggle("hidden", !willOpen);
      toggleBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && activeSide === "calendar") renderCalendar();
    });

    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    menuEl.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", closeMenu);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menuEl.classList.contains("hidden")) {
        closeMenu();
      }
    });

    if (calBtn) {
      calBtn.addEventListener("click", () => {
        activeSide = activeSide === "calendar" ? null : "calendar";
        syncSidePanel();
      });
    }

    if (settingsBtn) {
      settingsBtn.addEventListener("click", () => {
        activeSide = activeSide === "settings" ? null : "settings";
        syncSidePanel();
      });
    }

    if (calPrevBtn) {
      calPrevBtn.addEventListener("click", () => {
        calMonth -= 1;
        if (calMonth < 0) {
          calMonth = 11;
          calYear -= 1;
        }
        renderCalendar();
      });
    }

    if (calNextBtn) {
      calNextBtn.addEventListener("click", () => {
        calMonth += 1;
        if (calMonth > 11) {
          calMonth = 0;
          calYear += 1;
        }
        renderCalendar();
      });
    }

    const addCurrentDayEntry = () => {
      const topic = getTopicById(selectedTopicId);
      const text = dayNoteInput ? dayNoteInput.value.trim() : "";
      const cur = normalizeDayEntry(studyLog[selectedDayKey]);
      cur.studied = true;
      const existing = cur.items.find(
        (x) =>
          x.topicId === topic.id ||
          String(x.topicName || "").toLowerCase() === topic.name.toLowerCase()
      );
      if (existing) {
        if (text) existing.text = text;
        existing.color = topic.color;
        existing.topicName = topic.name;
      } else {
        cur.items.push({
          id: `it_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          topicId: topic.id,
          topicName: topic.name,
          color: topic.color,
          text
        });
      }
      studyLog[selectedDayKey] = cur;
      if (dayNoteInput) dayNoteInput.value = "";
      saveStudyLog();
      renderCalendar();
    };

    const createCustomTopic = () => {
      if (!newTopicInput) return;
      const name = newTopicInput.value.trim();
      if (!name) return;
      const existing = topics.find((t) => t.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        selectedTopicId = existing.id;
      } else {
        const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
        topics.push({ id, name, color: newTopicColor, builtin: false });
        selectedTopicId = id;
        saveTopics();
      }
      newTopicInput.value = "";
      if (topicCreatorEl) topicCreatorEl.classList.add("hidden");
      if (addTopicToggleBtn) addTopicToggleBtn.setAttribute("aria-expanded", "false");
      renderTopicChips();
    };

    if (addTopicToggleBtn && topicCreatorEl) {
      addTopicToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = topicCreatorEl.classList.contains("hidden");
        topicCreatorEl.classList.toggle("hidden", !willOpen);
        addTopicToggleBtn.setAttribute("aria-expanded", String(willOpen));
        if (willOpen) {
          renderColorSwatches();
          if (newTopicInput) newTopicInput.focus();
        }
      });
    }

    if (createTopicBtn) {
      createTopicBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        createCustomTopic();
      });
    }

    if (newTopicInput) {
      newTopicInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          createCustomTopic();
        }
      });
    }

    if (dayToggleBtn) {
      dayToggleBtn.addEventListener("click", () => {
        const cur = normalizeDayEntry(studyLog[selectedDayKey]);
        cur.studied = !cur.studied;
        studyLog[selectedDayKey] = cur;
        saveStudyLog();
        renderCalendar();
      });
    }

    if (daySaveBtn) {
      daySaveBtn.addEventListener("click", addCurrentDayEntry);
    }

    if (dayNoteInput) {
      dayNoteInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          addCurrentDayEntry();
        }
      });
    }

    if (stopAlarmBtn) {
      stopAlarmBtn.addEventListener("click", () => stopAlarm(true));
    }

    if (alarmSelect) {
      alarmSelect.addEventListener("change", () => {
        cfg.alarmSound = alarmSelect.value;
        saveCfg();
        if (alarmRinging) startAlarm(cfg.alarmSound, true, pendingPhaseStart);
      });
    }

    if (volumeInput) {
      volumeInput.addEventListener("input", () => {
        cfg.volume = Math.min(100, Math.max(0, Number(volumeInput.value) || 0));
        if (volumeValueEl) volumeValueEl.textContent = `${cfg.volume}%`;
        if (cfg.volume > 0 && !cfg.soundEnabled) {
          cfg.soundEnabled = true;
          soundBtn.textContent = "🔊";
        }
        syncMasterVolume();
        saveCfg();
      });
    }

    if (alarmTestBtn) {
      alarmTestBtn.addEventListener("click", () => {
        unlockAudio();
        if (alarmRinging) {
          stopAlarm();
        } else {
          startAlarm(cfg.alarmSound, true, false);
          showToast("Probando alarma (se detiene en 30 s).", true);
        }
      });
    }

    startBtn.addEventListener("click", () => {
      unlockAudio();
      stopAlarm();
      if (running) {
        stopInterval();
        renderUI();
      } else {
        startTimer();
      }
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        stopInterval();
        hasStarted = false;
        totalSec = phaseDurationSec(phase);
        remainingSec = totalSec;
        renderUI();
      });
    }

    skipBtn.addEventListener("click", () => { stopAlarm(); switchPhase(false); });

    resetBtn.addEventListener("click", () => {
      stopAlarm();
      stopInterval();
      phase = "focus";
      round = 1;
      hasStarted = false;
      totalSec = phaseDurationSec("focus");
      remainingSec = totalSec;
      renderUI();
    });

    soundBtn.addEventListener("click", () => {
      cfg.soundEnabled = !cfg.soundEnabled;
      if (!cfg.soundEnabled) stopAlarm();
      saveCfg();
      renderUI();
    });

    menuEl.querySelectorAll(".pomo-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = Number(btn.dataset.pomoFocus);
        const s = Number(btn.dataset.pomoShort);
        const l = Number(btn.dataset.pomoLong);
        if (!f || !s || !l) return;
        stopInterval();
        cfg.focusMin = f;
        cfg.breakMin = s;
        cfg.longBreakMin = l;
        saveCfg();
        phase = "focus";
        round = 1;
        hasStarted = false;
        totalSec = phaseDurationSec("focus");
        remainingSec = totalSec;
        renderUI();
      });
    });

    const handleSettingsChange = () => {
      cfg.focusMin = Math.min(120, Math.max(1, Number(focusInput.value) || 25));
      cfg.breakMin = Math.min(60, Math.max(1, Number(breakInput.value) || 5));
      if (longInput) cfg.longBreakMin = Math.min(60, Math.max(1, Number(longInput.value) || 15));
      if (roundsInput) cfg.rounds = Math.min(8, Math.max(2, Number(roundsInput.value) || 4));
      if (autoStartInput) cfg.autoStart = Boolean(autoStartInput.checked);
      saveCfg();
      if (round > cfg.rounds) round = cfg.rounds;
      if (!running) {
        totalSec = phaseDurationSec(phase);
        remainingSec = totalSec;
        hasStarted = false;
      }
      renderUI();
    };

    focusInput.addEventListener("change", handleSettingsChange);
    breakInput.addEventListener("change", handleSettingsChange);
    if (longInput) longInput.addEventListener("change", handleSettingsChange);
    if (roundsInput) roundsInput.addEventListener("change", handleSettingsChange);
    if (autoStartInput) autoStartInput.addEventListener("change", handleSettingsChange);

    let clearCalArmed = false;
    let clearCalTimer = null;
    const disarmClearCal = () => {
      clearCalArmed = false;
      if (clearCalTimer) {
        clearTimeout(clearCalTimer);
        clearCalTimer = null;
      }
      if (clearCalBtn) {
        clearCalBtn.textContent = "Reiniciar calendario";
        clearCalBtn.classList.remove("is-armed");
      }
    };

    if (clearCalBtn) {
      clearCalBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!clearCalArmed) {
          clearCalArmed = true;
          clearCalBtn.textContent = "¿Seguro? Clic para borrar todo";
          clearCalBtn.classList.add("is-armed");
          clearCalTimer = setTimeout(disarmClearCal, 4000);
          return;
        }
        studyLog = {};
        PyBook.storage.remove(STORAGE_STUDY);
        PyBook.storage.remove(STORAGE_HIST);
        disarmClearCal();
        renderCalendar();
        showToast("Calendario reiniciado.", false);
      });
    }

    syncSidePanel();
    renderUI();
  }

  PyBook.initPomodoro = initPomodoro;
})();
