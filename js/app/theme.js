(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const STORAGE_THEME = "pybook_theme";
  const STORAGE_FOV = "pybook_reading_fov_v1";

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

    document.addEventListener("click", () => {
      if (!els.fovMenu.classList.contains("hidden")) closeFovMenu();
    });
  }

  PyBook.theme = {
    applyTheme,
    closeThemeMenu,
    initTheme,
    applyReadingFov,
    closeFovMenu,
    initReadingFov
  };
})();
