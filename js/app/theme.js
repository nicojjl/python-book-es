(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const STORAGE_MOTION = "pybook_motion_v1";
  const STORAGE_THEME = "pybook_theme";
  const STORAGE_FOV = "pybook_reading_fov_v1";
  const STORAGE_READING = "pybook_reading_prefs_v1";

  const DEFAULT_READING_PREFS = {
    fontSize: 1.0,
    lineHeight: 1.65,
    letterSpacing: 0,
    fontFamily: "editorial",
    focusMode: false,
    collapseAdvanced: false
  };

  const FONT_STACKS = {
    editorial: "'STIX Two Text', Georgia, serif",
    sans: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    dyslexia: "'Atkinson Hyperlegible', Verdana, system-ui, sans-serif"
  };

  function getReadingPrefs() {
    const saved = PyBook.storage.get(STORAGE_READING, null);
    return {
      ...DEFAULT_READING_PREFS,
      ...(saved && typeof saved === "object" ? saved : {})
    };
  }

  function applyAdvancedCollapse(root) {
    const prefs = getReadingPrefs();
    if (!prefs.collapseAdvanced || !root) return;
    root.querySelectorAll("details:not(.exercise-solution)").forEach((det) => {
      det.open = false;
    });
  }

  function applyReadingPrefs(rawPrefs) {
    const prefs = { ...DEFAULT_READING_PREFS, ...(rawPrefs || {}) };
    const size = Math.min(1.35, Math.max(0.9, Number(prefs.fontSize) || 1.0));
    const lh = Math.min(2.0, Math.max(1.4, Number(prefs.lineHeight) || 1.65));
    const ls = Math.min(0.06, Math.max(0, Number(prefs.letterSpacing) || 0));
    const fontKey = FONT_STACKS[prefs.fontFamily] ? prefs.fontFamily : "editorial";
    const focusMode = Boolean(prefs.focusMode);
    const collapseAdvanced = Boolean(prefs.collapseAdvanced);

    const docStyle = document.documentElement.style;
    docStyle.setProperty("--reading-font-size", `${size.toFixed(2)}rem`);
    docStyle.setProperty("--reading-line-height", `${lh.toFixed(2)}`);
    docStyle.setProperty("--reading-letter-spacing", `${ls.toFixed(2)}em`);
    docStyle.setProperty("--reading-font-family", FONT_STACKS[fontKey]);

    if (document.body) {
      document.body.classList.toggle("focus-mode", focusMode);
      document.body.classList.toggle("collapse-advanced", collapseAdvanced);
    }

    const sizeSlider = document.getElementById("reading-size-slider");
    const sizeVal = document.getElementById("reading-size-val");
    if (sizeSlider) sizeSlider.value = String(size);
    if (sizeVal) sizeVal.textContent = `${size.toFixed(2)}rem`;

    const lhSlider = document.getElementById("reading-lh-slider");
    const lhVal = document.getElementById("reading-lh-val");
    if (lhSlider) lhSlider.value = String(lh);
    if (lhVal) lhVal.textContent = lh.toFixed(2);

    const lsSlider = document.getElementById("reading-ls-slider");
    const lsVal = document.getElementById("reading-ls-val");
    if (lsSlider) lsSlider.value = String(ls);
    if (lsVal) lsVal.textContent = `${ls.toFixed(2)}em`;

    const fontSelect = document.getElementById("reading-font-select");
    if (fontSelect) fontSelect.value = fontKey;

    const focusToggle = document.getElementById("focus-mode-toggle");
    if (focusToggle) focusToggle.checked = focusMode;

    const collapseToggle = document.getElementById("collapse-adv-toggle");
    if (collapseToggle) collapseToggle.checked = collapseAdvanced;

    PyBook.storage.set(STORAGE_READING, {
      fontSize: size,
      lineHeight: lh,
      letterSpacing: ls,
      fontFamily: fontKey,
      focusMode,
      collapseAdvanced
    });

    if (collapseAdvanced) {
      applyAdvancedCollapse(document.getElementById("chapter-article"));
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    PyBook.storage.set(STORAGE_THEME, theme);
    window.ReadBook?.storage?.setTheme?.(theme);
    document.querySelectorAll(".theme-option").forEach((btn) => {
      btn.setAttribute("aria-checked", btn.dataset.themeValue === theme ? "true" : "false");
    });
  }

  function closeThemeMenu({ returnFocus = false } = {}) {
    const els = PyBook._ctx?.els;
    if (!els?.themeMenu || !els?.themeToggle) return;
    els.themeMenu.classList.add("hidden");
    els.themeToggle.setAttribute("aria-expanded", "false");
    if (returnFocus) els.themeToggle.focus();
  }

  function initMotion() {
    const button = document.getElementById("motion-toggle");
    if (!button) return;
    const system = window.matchMedia("(prefers-reduced-motion: reduce)");
    const status = document.getElementById("motion-status");
    const saved = PyBook.storage.get(STORAGE_MOTION, null);
    let preference = saved === true || saved === "off" ? "off" : saved === "on" ? "on" : null;
    let feedbackTimer;

    function syncMotion() {
      const enabled = preference ? preference === "on" : !system.matches;
      document.documentElement.toggleAttribute("data-motion-on", preference === "on");
      document.documentElement.toggleAttribute("data-motion-off", !enabled);
      button.setAttribute("aria-pressed", String(enabled));
      button.title = enabled ? "Desactivar animaciones" : "Activar animaciones";
    }

    system.addEventListener("change", syncMotion);
    button.addEventListener("click", () => {
      preference = button.getAttribute("aria-pressed") === "true" ? "off" : "on";
      PyBook.storage.set(STORAGE_MOTION, preference);
      syncMotion();
      if (status) {
        status.hidden = false;
        status.textContent = preference === "on" ? "Animaciones activadas" : "Animaciones desactivadas";
        clearTimeout(feedbackTimer);
        feedbackTimer = setTimeout(() => { status.hidden = true; }, 2200);
      }
    });
    syncMotion();
  }

  function initTheme() {
    const els = PyBook._ctx?.els;
    if (!els?.themeToggle || !els?.themeMenu) return;
    const saved = PyBook.storage.get(STORAGE_THEME, null) || window.ReadBook?.storage?.getTheme?.() || "paper";
    applyTheme(saved);

    const options = Array.from(document.querySelectorAll(".theme-option"));

    els.themeToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const opening = els.themeMenu.classList.contains("hidden");
      els.themeMenu.classList.toggle("hidden", !opening);
      els.themeToggle.setAttribute("aria-expanded", opening ? "true" : "false");
      if (opening) {
        const checked = options.find((b) => b.getAttribute("aria-checked") === "true") || options[0];
        if (checked) checked.focus();
      }
    });

    options.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.dataset.themeValue);
        closeThemeMenu({ returnFocus: true });
      });
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          options[(idx + 1) % options.length].focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          options[(idx - 1 + options.length) % options.length].focus();
        } else if (e.key === "Home") {
          e.preventDefault();
          options[0].focus();
        } else if (e.key === "End") {
          e.preventDefault();
          options[options.length - 1].focus();
        } else if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          closeThemeMenu({ returnFocus: true });
        }
      });
    });

    document.addEventListener("click", () => {
      closeThemeMenu({ returnFocus: false });
    });
  }

  function applyReadingFov(val) {
    const els = PyBook._ctx?.els;
    const isFull = val === "full";
    const num = isFull ? 1.8 : Math.min(1.8, Math.max(0.5, Number(val) || 1.0));
    const rounded = Math.round(num * 100) / 100;
    const label = isFull ? "Max" : `${rounded.toFixed(Math.round(rounded * 10) === rounded * 10 ? 1 : 2)}×`;

    if (isFull) {
      document.documentElement.setAttribute("data-fov-mode", "full");
      document.documentElement.style.removeProperty("--reading-fov");
    } else {
      document.documentElement.removeAttribute("data-fov-mode");
      document.documentElement.style.setProperty("--reading-fov", String(rounded));
    }

    if (els?.fovSlider) els.fovSlider.value = String(rounded);
    if (els?.fovValue) els.fovValue.textContent = label;
    if (els?.fovPill) els.fovPill.textContent = label;

    document.querySelectorAll(".fov-preset-btn").forEach((btn) => {
      const target = btn.dataset.fov;
      const active = isFull ? target === "full" : Math.abs(Number(target) - rounded) < 0.01;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    PyBook.storage.set(STORAGE_FOV, isFull ? "full" : rounded);
  }

  function closeFovMenu({ returnFocus = false } = {}) {
    const els = PyBook._ctx?.els;
    if (!els?.fovMenu || !els?.fovToggle) return;
    els.fovMenu.classList.add("hidden");
    els.fovToggle.setAttribute("aria-expanded", "false");
    if (returnFocus) els.fovToggle.focus();
  }

  function initReadingFov() {
    const els = PyBook._ctx?.els;
    if (!els?.fovToggle || !els?.fovMenu) return;
    const saved = PyBook.storage.get(STORAGE_FOV, 1.0);
    applyReadingFov(saved === null || saved === undefined ? 1.0 : saved);
    applyReadingPrefs(getReadingPrefs());

    els.fovToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const opening = els.fovMenu.classList.contains("hidden");
      if (opening && els.themeMenu && !els.themeMenu.classList.contains("hidden")) {
        closeThemeMenu();
      }
      els.fovMenu.classList.toggle("hidden", !opening);
      els.fovToggle.setAttribute("aria-expanded", opening ? "true" : "false");
      if (opening && els.fovSlider) els.fovSlider.focus();
    });

    els.fovMenu.addEventListener("click", (e) => {
      e.stopPropagation();
    });

    els.fovMenu.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeFovMenu({ returnFocus: true });
      }
    });

    if (els.fovSlider) {
      els.fovSlider.addEventListener("input", () => {
        applyReadingFov(els.fovSlider.value);
      });
    }

    document.querySelectorAll(".fov-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyReadingFov(btn.dataset.fov);
      });
    });

    const bindReadingControl = (id, eventName, updater) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(eventName, () => {
        const next = getReadingPrefs();
        updater(next, el);
        applyReadingPrefs(next);
      });
    };

    bindReadingControl("reading-size-slider", "input", (p, el) => { p.fontSize = Number(el.value); });
    bindReadingControl("reading-lh-slider", "input", (p, el) => { p.lineHeight = Number(el.value); });
    bindReadingControl("reading-ls-slider", "input", (p, el) => { p.letterSpacing = Number(el.value); });
    bindReadingControl("reading-font-select", "change", (p, el) => { p.fontFamily = el.value; });
    bindReadingControl("focus-mode-toggle", "change", (p, el) => { p.focusMode = el.checked; });
    bindReadingControl("collapse-adv-toggle", "change", (p, el) => { p.collapseAdvanced = el.checked; });

    const resetBtn = document.getElementById("reading-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        applyReadingFov(1.0);
        applyReadingPrefs(DEFAULT_READING_PREFS);
      });
    }

    document.addEventListener("click", () => {
      if (!els.fovMenu.classList.contains("hidden")) closeFovMenu();
    });
  }

  PyBook.theme = {
    applyTheme,
    closeThemeMenu,
    initTheme,
    initMotion,
    applyReadingFov,
    closeFovMenu,
    initReadingFov,
    getReadingPrefs,
    applyReadingPrefs,
    applyAdvancedCollapse
  };
})();
