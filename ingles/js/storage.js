/**
 * Módulo único de persistencia para Lectura en Inglés A1–C2 (espacio de nombres ReadBook).
 * El progreso usa el prefijo readbook_* y el tema se comparte con el libro de Python.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    const ReadBook = (root.ReadBook = root.ReadBook || {});
    ReadBook.storage = factory();
    const script = root.document?.currentScript;
    if (script && root.navigator?.serviceWorker) {
      const course = new URL("../", script.src);
      if (root.location.href.startsWith(course.href)) {
        root.navigator.serviceWorker.register(new URL("../sw.js", course))
          .then(() => root.navigator.serviceWorker.ready)
          .then((registration) => registration.active?.postMessage({ type: "CACHE_ENGLISH_BUNDLE" }))
          .catch(() => {});
      }
    }
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const KEYS = Object.freeze({
    LEITNER: { key: "readbook_leitner_v1", group: "progress", schemaVersion: 1 },
    COMPLETED: { key: "readbook_completed_v1", group: "progress", schemaVersion: 1 },
    LISTENING_COMPLETED: { key: "readbook_listening_completed_v1", group: "progress", schemaVersion: 1 },
    DIAGNOSTIC: { key: "readbook_diagnostic_v1", group: "progress", schemaVersion: 1 },
    THEME: { key: "readbook_theme_v1", group: "prefs", schemaVersion: 1 },
    FOV: { key: "readbook_fov_v1", group: "prefs", schemaVersion: 1 },
  });

  const memStore = new Map();
  const SHARED_THEME_KEY = "pybook_theme";
  const THEMES = new Set(["paper", "light", "coal", "ayu"]);
  let storageAvailable = null;

  function isAvailable() {
    if (storageAvailable !== null) return storageAvailable;
    try {
      const probe = "__readbook_probe__";
      localStorage.setItem(probe, "1");
      localStorage.removeItem(probe);
      storageAvailable = true;
    } catch {
      storageAvailable = false;
    }
    return storageAvailable;
  }

  function get(key, fallback = null) {
    let raw = null;
    if (isAvailable()) {
      try {
        raw = localStorage.getItem(key);
      } catch {
        raw = memStore.has(key) ? memStore.get(key) : null;
      }
    } else {
      raw = memStore.has(key) ? memStore.get(key) : null;
    }
    if (raw === null || raw === undefined) return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return key === SHARED_THEME_KEY && THEMES.has(raw) ? raw : fallback;
    }
  }

  function set(key, value) {
    const serialized = JSON.stringify(value);
    memStore.set(key, serialized);
    if (isAvailable()) {
      try {
        localStorage.setItem(key, serialized);
        return true;
      } catch {
        return false;
      }
    }
    return true;
  }

  function remove(key) {
    memStore.delete(key);
    if (isAvailable()) {
      try {
        localStorage.removeItem(key);
      } catch {
        // noop
      }
    }
  }

  function getListeningCompleted() {
    const stored = get(KEYS.LISTENING_COMPLETED.key);
    if (Array.isArray(stored)) return stored;
    const legacy = get(KEYS.COMPLETED.key, []);
    return Array.isArray(legacy)
      ? legacy.filter((id) => typeof id === "string" && id.startsWith("listening-"))
      : [];
  }

  function getTheme() {
    const shared = get(SHARED_THEME_KEY);
    if (THEMES.has(shared)) return shared;
    const legacy = get(KEYS.THEME.key);
    return THEMES.has(legacy) ? legacy : "paper";
  }

  function setTheme(theme) {
    if (!THEMES.has(theme)) return;
    set(SHARED_THEME_KEY, theme);
    set(KEYS.THEME.key, theme);
  }

  function clearGroups(groups) {
    const setG = new Set(Array.isArray(groups) ? groups : [groups]);
    for (const entry of Object.values(KEYS)) {
      if (setG.has(entry.group)) {
        remove(entry.key);
      }
    }
  }

  function createEvalAdapter() {
    return {
      getItem(k) {
        const val = get(k, null);
        return val === null ? null : JSON.stringify(val);
      },
      setItem(k, v) {
        let parsed = v;
        if (typeof v === "string") {
          try {
            parsed = JSON.parse(v);
          } catch {
            parsed = v;
          }
        }
        set(k, parsed);
      },
    };
  }

  return {
    KEYS,
    isAvailable,
    get,
    set,
    remove,
    clearGroups,
    getTheme,
    getListeningCompleted,
    setTheme,
    createEvalAdapter,
  };
});
