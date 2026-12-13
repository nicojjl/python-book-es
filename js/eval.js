(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.PyBookEval = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  const LEITNER_KEY = "pybook_leitner_v1";
  const PROGRESS_KEYS = {
    completed: "pybook_completed_v1",
    solved: "pybook_solved_v1",
    hints: "pybook_hints_v1",
    leitner: LEITNER_KEY,
    animations: "pybook_animation_progress_v1",
  };

  function createLeitnerState(items) {
    const boxes = {};
    for (const item of items || []) {
      const id = typeof item === "string" ? item : item.id;
      if (id) boxes[id] = { box: 1, hits: 0, misses: 0 };
    }
    return { version: 1, boxes };
  }

  function recordLeitnerAnswer(state, itemId, isCorrect) {
    const next = {
      version: 1,
      boxes: { ...(state && state.boxes ? state.boxes : {}) },
    };
    const prev = next.boxes[itemId] || { box: 1, hits: 0, misses: 0 };
    if (isCorrect) {
      next.boxes[itemId] = {
        box: Math.min(3, (prev.box || 1) + 1),
        hits: (prev.hits || 0) + 1,
        misses: prev.misses || 0,
      };
    } else {
      next.boxes[itemId] = {
        box: 1,
        hits: prev.hits || 0,
        misses: (prev.misses || 0) + 1,
      };
    }
    return next;
  }

  function pickNextLeitnerBatch(state, limit) {
    const max = typeof limit === "number" && limit > 0 ? limit : 10;
    const boxes = (state && state.boxes) || {};
    return Object.keys(boxes)
      .sort((a, b) => {
        const ba = boxes[a].box || 1;
        const bb = boxes[b].box || 1;
        if (ba !== bb) return ba - bb;
        return a.localeCompare(b);
      })
      .slice(0, max);
  }

  function safeParseJson(raw, fallback) {
    if (!raw || typeof raw !== "string") return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function exportProgressSnapshot(storage = globalThis.localStorage) {
    const payload = {
      schema: "pybook_progress_export_v1",
      version: 1,
      completed: safeParseJson(storage.getItem(PROGRESS_KEYS.completed), []),
      solved: safeParseJson(storage.getItem(PROGRESS_KEYS.solved), []),
      hints: safeParseJson(storage.getItem(PROGRESS_KEYS.hints), {}),
      leitner: safeParseJson(storage.getItem(PROGRESS_KEYS.leitner), { version: 1, boxes: {} }),
    };
    const animations = safeParseJson(storage.getItem(PROGRESS_KEYS.animations), null);
    if (animations) payload.animations = animations;
    return JSON.stringify(payload, null, 2);
  }

  const MAX_BACKUP_BYTES = 2 * 1024 * 1024;
  const FORBIDDEN_PROTO_KEYS = new Set(["__proto__", "constructor", "prototype"]);

  function hasForbiddenProtoKey(value) {
    if (!value || typeof value !== "object") return false;
    if (Array.isArray(value)) return value.some(hasForbiddenProtoKey);
    for (const k of Object.getOwnPropertyNames(value)) {
      if (FORBIDDEN_PROTO_KEYS.has(k) || hasForbiddenProtoKey(value[k])) return true;
    }
    return false;
  }

  function isStringIdList(list) {
    return Array.isArray(list) && list.every((item) => typeof item === "string" && item.trim().length > 0 && item.length <= 200);
  }

  function isValidHintsMap(hints) {
    if (!hints || typeof hints !== "object" || Array.isArray(hints)) return false;
    return Object.values(hints).every(
      (v) => (typeof v === "number" && Number.isFinite(v) && v >= 0) || typeof v === "boolean" || Array.isArray(v)
    );
  }

  function isValidLeitnerBoxes(boxes) {
    if (!boxes || typeof boxes !== "object" || Array.isArray(boxes)) return false;
    return Object.values(boxes).every((entry) => entry && typeof entry === "object" && !Array.isArray(entry));
  }

  function importProgressSnapshot(rawJson, storage = globalThis.localStorage) {
    if (typeof rawJson !== "string" || !rawJson.trim()) {
      return { ok: false, error: "Archivo vacío o ilegible." };
    }
    if (rawJson.length > MAX_BACKUP_BYTES) {
      return { ok: false, error: "El archivo de respaldo supera el límite máximo permitido (2 MB)." };
    }
    let data;
    try {
      data = JSON.parse(rawJson);
    } catch {
      return { ok: false, error: "JSON mal formado: no se modificó el progreso actual." };
    }
    if (hasForbiddenProtoKey(data)) {
      return { ok: false, error: "El respaldo contiene claves de prototipo no permitidas." };
    }
    if (!data || typeof data !== "object" || Array.isArray(data) || data.schema !== "pybook_progress_export_v1" || data.version !== 1) {
      return { ok: false, error: "Esquema o versión incompatible." };
    }
    if (!isStringIdList(data.completed) || !isStringIdList(data.solved)) {
      return { ok: false, error: "Listas de progreso inválidas." };
    }
    if (!isValidHintsMap(data.hints)) {
      return { ok: false, error: "Objeto de pistas inválido." };
    }
    if (
      !data.leitner ||
      typeof data.leitner !== "object" ||
      Array.isArray(data.leitner) ||
      !isValidLeitnerBoxes(data.leitner.boxes)
    ) {
      return { ok: false, error: "Estado Leitner inválido." };
    }
    const animations = data.animations;
    if (Object.hasOwn(data, "animations")) {
      if (animations?.version !== 1 || !animations.byId || typeof animations.byId !== "object" ||
          Array.isArray(animations.byId) || Object.entries(animations.byId).some(([id, entry]) =>
            !/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(id) ||
            !Number.isSafeInteger(entry?.attempts) || entry.attempts < 0 ||
            !Number.isSafeInteger(entry?.correct) || entry.correct < 0 || entry.correct > entry.attempts)) {
        return { ok: false, error: "Progreso de animaciones inválido." };
      }
      storage.setItem(PROGRESS_KEYS.animations, JSON.stringify(animations));
    }
    storage.setItem(PROGRESS_KEYS.completed, JSON.stringify(data.completed));
    storage.setItem(PROGRESS_KEYS.solved, JSON.stringify(data.solved));
    storage.setItem(PROGRESS_KEYS.hints, JSON.stringify(data.hints));
    storage.setItem(PROGRESS_KEYS.leitner, JSON.stringify(data.leitner));
    return { ok: true };
  }

  return {
    LEITNER_KEY,
    PROGRESS_KEYS,
    createLeitnerState,
    recordLeitnerAnswer,
    pickNextLeitnerBatch,
    exportProgressSnapshot,
    importProgressSnapshot,
  };
});
