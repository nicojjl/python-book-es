(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  const SCHEMA_VERSION = 2;

  const KEYS = {
    ANIMATION_PROGRESS: { key: "pybook_animation_progress_v1", group: "progress", exportable: true },
    THEME: { key: "pybook_theme", group: "theme", exportable: false },
    READING_FOV: { key: "pybook_reading_fov_v1", group: "theme", exportable: false },
    PROGRESS: { key: "pybook_progress", group: "progress", exportable: true },
    SOLVED_EXERCISES: { key: "pybook_solved_exercises", group: "progress", exportable: true },
    EXERCISE_DRAFTS: { key: "pybook_exercise_drafts", group: "drafts", exportable: false },
    HINTS_USED: { key: "pybook_hints_used_v1", group: "hints", exportable: true },
    FAILED_ATTEMPTS: { key: "pybook_attempts_v1", group: "hints", exportable: false },
    USED_SOLUTION: { key: "pybook_used_solution_v1", group: "hints", exportable: false },
    VFS: { key: "pybook_vfs_v1", group: "vfs", exportable: false },
    M10_TDD: { key: "pybook_m10_tdd_v1", group: "progress", exportable: false },
    POMODORO_CFG: { key: "pybook_pomodoro_cfg", group: "pomodoro", exportable: false },
    POMODORO_HISTORY: { key: "pybook_pomodoro_history", group: "pomodoro", exportable: false },
    STUDY_CALENDAR: { key: "pybook_study_calendar", group: "pomodoro", exportable: false },
    STUDY_TOPICS: { key: "pybook_study_topics", group: "pomodoro", exportable: false },
    EVAL_COMPLETED: { key: "pybook_completed_v1", group: "progress", exportable: true },
    EVAL_SOLVED: { key: "pybook_solved_v1", group: "progress", exportable: true },
    EVAL_HINTS: { key: "pybook_hints_v1", group: "hints", exportable: true },
    EVAL_LEITNER: { key: "pybook_leitner_v1", group: "progress", exportable: true },
    MISCONCEPTIONS: { key: "pybook_misconceptions_v1", group: "progress", exportable: true },
    WEEKLY_GOAL: { key: "pybook_weekly_goal_v1", group: "progress", exportable: true },
    PROJECT_CHECKS: { key: "pybook_project_checks_v1", group: "progress", exportable: true },
    MEXAM_HISTORY: { key: "pybook_mexam_history_v1", group: "progress", exportable: true },
    CERTAMEN_ATTEMPTS: { key: "pybook_certamen_v1", group: "progress", exportable: true },
    OPT_OPTION_ATTEMPTS: { key: "pybook_opt_option_attempts_v1", group: "progress" },
    OPT_REVIEW: { key: "pybook_opt_review_v1", group: "progress", exportable: false },
    OPT_PSYCHOMETRICS: { key: "pybook_opt_psychometrics_v1", group: "progress", exportable: false },
    OPT_CONTROLS: { key: "pybook_opt_controls_v1", group: "progress" },
    OPT_SELF_REVIEW: { key: "pybook_opt_self_review_v1", group: "progress", exportable: false },
    OPT_CERTAMEN: { key: "pybook_opt_certamen_v1", group: "progress" },
    OPT_PROGRESS: { key: "pybook_opt_progress_v1", group: "progress", exportable: true },
    SCHEMA_VERSION: { key: "pybook_schema_version", group: "misc", exportable: false },
    BACKUP_META: { key: "pybook_backup_meta_v1", group: "misc", exportable: false },
  };

  // Claves legadas que pudieron haberse guardado como string plano sin JSON.stringify
  const LEGACY_PLAIN_KEYS = new Set(["pybook_theme", "pybook_m10_tdd_v1"]);

  // Lista ordenada de migraciones futuras (la v1 inicial es no-op)
  const MIGRATIONS = [
    {
      version: 1,
      up: function () {
        // Migración inicial vacía: preserva los datos existentes sin alterarlos
      },
    },
    {
      version: 2,
      up(storage) {
        // La clave es opcional hasta el primer intento. No se reescriben datos previos.
        storage.get(KEYS.CERTAMEN_ATTEMPTS.key);
      },
    },
  ];

  const memStore = new Map();
  const corruptedRaw = new Map();
  const errorListeners = new Set();

  function notifyError(payload) {
    errorListeners.forEach((cb) => {
      try {
        cb(payload);
      } catch {
        // Ignorar errores en listeners
      }
    });
  }

  function getNativeStorage() {
    try {
      return typeof window !== "undefined" && window.localStorage ? window.localStorage : null;
    } catch {
      return null;
    }
  }

  function isAvailable() {
    const ls = getNativeStorage();
    if (!ls) return false;
    const probeKey = "__pybook_storage_probe__";
    try {
      ls.setItem(probeKey, "1");
      const ok = ls.getItem(probeKey) === "1";
      ls.removeItem(probeKey);
      return ok;
    } catch {
      return false;
    }
  }

  function cloneFallback(val) {
    if (val === null || val === undefined || typeof val !== "object") return val;
    try {
      return JSON.parse(JSON.stringify(val));
    } catch {
      return val;
    }
  }

  function isQuotaError(err) {
    if (!err) return false;
    return (
      err.name === "QuotaExceededError" ||
      err.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
      err.code === 22 ||
      err.code === 1014
    );
  }

  function isCertamenModuleId(id) {
    return /^(?:m(?:[1-9]|1[0-8])|mauto|mdatos|mdb|mweb|mportafolio)$/.test(id);
  }

  function isRecord(value) {
    return Object.prototype.toString.call(value) === "[object Object]";
  }

  function isCertamenAttempts(value) {
    if (!isRecord(value)) return false;
    return Object.entries(value).every(([moduleId, attempts]) => {
      if (!isCertamenModuleId(moduleId) || !Array.isArray(attempts) || attempts.length > 3) return false;
      const ids = new Set();
      let active = 0;
      return [...attempts].every(attempt => {
        if (!isRecord(attempt) || typeof attempt.id !== "string" || !attempt.id.trim() || ids.has(attempt.id)) return false;
        ids.add(attempt.id);
        const { inicio, fin_absoluto, estado, codigos, puntajes, total, entrega_iniciada, revision } = attempt;
        if (revision !== undefined && (!Number.isSafeInteger(revision) || revision < 1)) return false;
        if (!Number.isSafeInteger(inicio) || inicio < 0 || !Number.isSafeInteger(fin_absoluto) || fin_absoluto <= inicio) return false;
        if (!Array.isArray(codigos) || codigos.length !== 2 || ![...codigos].every(code => typeof code === "string")) return false;
        if (entrega_iniciada !== undefined && typeof entrega_iniciada !== "boolean") return false;
        if (estado === "en_curso") return ++active <= 1 && puntajes === null && total === null;
        return estado === "entregado" && Array.isArray(puntajes) && puntajes.length === 2 &&
          [...puntajes].every(score => Number.isFinite(score) && score >= 0 && score <= 50) &&
          Number.isFinite(total) && Math.abs(total - (puntajes[0] + puntajes[1])) < 1e-8;
      });
    });
  }

  function get(key, fallback = null) {
    if (memStore.has(key)) {
      return cloneFallback(memStore.get(key));
    }
    const ls = getNativeStorage();
    if (!ls) {
      return cloneFallback(fallback);
    }
    let raw = null;
    try {
      raw = ls.getItem(key);
    } catch (err) {
      notifyError({ type: "blocked", key, error: err });
      return cloneFallback(fallback);
    }
    if (raw === null || raw === undefined) {
      return cloneFallback(fallback);
    }
    try {
      const value = JSON.parse(raw);
      if (key === KEYS.CERTAMEN_ATTEMPTS.key && !isCertamenAttempts(value)) {
        throw new Error("Registro de certámenes inválido");
      }
      if (key === KEYS.CERTAMEN_ATTEMPTS.key) corruptedRaw.delete(key);
      return value;
    } catch (err) {
      if (LEGACY_PLAIN_KEYS.has(key) && typeof raw === "string") {
        if (key === "pybook_theme" && /^(paper|light|coal|ayu)$/.test(raw)) {
          return raw;
        }
        if (key === "pybook_m10_tdd_v1" && (raw === "1" || raw === "0")) {
          return raw;
        }
      }
      // Conservar el valor original si está corrupto.
      corruptedRaw.set(key, raw);
      notifyError({ type: "corrupt", key, raw, error: err });
      return cloneFallback(fallback);
    }
  }

  function set(key, value) {
    if (key === KEYS.CERTAMEN_ATTEMPTS.key) {
      if (!isCertamenAttempts(value)) {
        notifyError({ type: "invalid", key, error: new Error("Registro de certámenes inválido") });
        return false;
      }
      get(key);
      if (corruptedRaw.has(key)) return false;
    }
    memStore.set(key, cloneFallback(value));
    const ls = getNativeStorage();
    if (!ls) {
      notifyError({ type: "blocked", key, error: new Error("localStorage unavailable") });
      return false;
    }
    try {
      ls.setItem(key, JSON.stringify(value));
      if (key === KEYS.CERTAMEN_ATTEMPTS.key) memStore.delete(key);
      corruptedRaw.delete(key);
      return true;
    } catch (err) {
      notifyError({
        type: isQuotaError(err) ? "quota" : "blocked",
        key,
        error: err,
      });
      return false;
    }
  }

  function remove(key) {
    memStore.delete(key);
    corruptedRaw.delete(key);
    const ls = getNativeStorage();
    if (!ls) return false;
    try {
      ls.removeItem(key);
      return true;
    } catch (err) {
      notifyError({ type: "blocked", key, error: err });
      return false;
    }
  }

  function has(key) {
    if (memStore.has(key)) return true;
    const ls = getNativeStorage();
    if (!ls) return false;
    try {
      return ls.getItem(key) !== null;
    } catch {
      return false;
    }
  }

  function onError(callback) {
    if (typeof callback !== "function") return () => {};
    errorListeners.add(callback);
    return () => errorListeners.delete(callback);
  }

  function clearGroups(groups) {
    const groupSet = new Set(Array.isArray(groups) ? groups : [groups]);
    Object.values(KEYS).forEach((entry) => {
      if (groupSet.has(entry.group)) {
        remove(entry.key);
      }
    });
  }

  function getCorruptedRaw(key) {
    return corruptedRaw.get(key);
  }

  function runMigrations() {
    const current = get(KEYS.SCHEMA_VERSION.key, 0);
    const ver = typeof current === "number" ? current : 0;
    if (ver >= SCHEMA_VERSION) return ver;
    for (const mig of MIGRATIONS) {
      if (mig.version > ver && mig.version <= SCHEMA_VERSION) {
        try {
          mig.up(api);
        } catch (err) {
          notifyError({ type: "migration", key: KEYS.SCHEMA_VERSION.key, error: err });
          return ver;
        }
      }
    }
    set(KEYS.SCHEMA_VERSION.key, SCHEMA_VERSION);
    return SCHEMA_VERSION;
  }

  const api = {
    KEYS,
    SCHEMA_VERSION,
    MIGRATIONS,
    get,
    set,
    remove,
    has,
    isAvailable,
    onError,
    clearGroups,
    getCorruptedRaw,
    isCertamenModuleId,
    isCertamenAttempts,
    runMigrations,
  };

  PyBook.storage = api;
  runMigrations();
})();
