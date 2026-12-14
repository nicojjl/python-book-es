/**
 * Motor Leitner con fechas de vencimiento (dueAt), consultas suaves (lookups)
 * y respaldo/importación JSON para Inglés A1–C2 (ReadBookEval).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookEval = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const LEITNER_KEY = "readbook_leitner_v1";
  const EXPORT_SCHEMA = "readbook_progress_export_v1";
  const PROGRESS_KEYS = Object.freeze({
    completed: "readbook_completed_v1",
    listeningCompleted: "readbook_listening_completed_v1",
    speakingCompleted: "readbook_speaking_completed_v1",
    speakingStats: "readbook_speaking_stats_v1",
    quizStats: "readbook_quiz_stats_v1",
    leitner: LEITNER_KEY,
    diagnostic: "readbook_diagnostic_v1",
    examPractice: "readbook_exam_practice_v1",
    userGoal: "readbook_goal_v1",
    studyPlan: "readbook_study_plan_v1",
  });

  const DAY_MS = 24 * 60 * 60 * 1000;
  const BOX_INTERVAL_DAYS = Object.freeze({ 1: 1, 2: 3, 3: 7 });

  function createLeitnerState(items, now = Date.now()) {
    const boxes = {};
    for (const item of items || []) {
      const id = typeof item === "string" ? item : item && item.id;
      if (!id) continue;
      boxes[id] = {
        box: 1,
        hits: 0,
        misses: 0,
        lookups: 0,
        es: (typeof item === "object" && item.es) || "",
        colloc: (typeof item === "object" && item.colloc) || "",
        context: (typeof item === "object" && item.context) || "",
        addedAt: now,
        dueAt: now + BOX_INTERVAL_DAYS[1] * DAY_MS,
      };
    }
    return { version: 1, boxes };
  }

  function addLeitnerCard(state, itemId, meta = {}, now = Date.now()) {
    const next = {
      version: 1,
      boxes: { ...(state && state.boxes ? state.boxes : {}) },
    };
    if (!itemId) return next;
    if (!next.boxes[itemId]) {
      next.boxes[itemId] = {
        box: 1,
        hits: 0,
        misses: 0,
        lookups: 0,
        es: meta.es || "",
        colloc: meta.colloc || "",
        context: meta.context || "",
        addedAt: now,
        dueAt: now + BOX_INTERVAL_DAYS[1] * DAY_MS,
      };
    }
    return next;
  }

  function recordLeitnerAnswer(state, itemId, isCorrect, now = Date.now()) {
    const next = {
      version: 1,
      boxes: { ...(state && state.boxes ? state.boxes : {}) },
    };
    if (!itemId) return next;
    const prev = next.boxes[itemId] || {
      box: 1,
      hits: 0,
      misses: 0,
      lookups: 0,
      es: "",
      colloc: "",
      addedAt: now,
      dueAt: now,
    };
    const newBox = isCorrect ? Math.min(3, (prev.box || 1) + 1) : 1;
    const intervalDays = BOX_INTERVAL_DAYS[newBox] || 1;
    next.boxes[itemId] = {
      ...prev,
      box: newBox,
      hits: (prev.hits || 0) + (isCorrect ? 1 : 0),
      misses: (prev.misses || 0) + (isCorrect ? 0 : 1),
      lookups: prev.lookups || 0,
      addedAt: prev.addedAt || now,
      dueAt: now + intervalDays * DAY_MS,
    };
    return next;
  }

  /**
   * Consulta suave: solo suma lookups si la tarjeta YA existe en el mazo
   * (no crea tarjetas silenciosamente ni baja la caja).
   */
  function recordLeitnerLookup(state, itemId) {
    const next = {
      version: 1,
      boxes: { ...(state && state.boxes ? state.boxes : {}) },
    };
    if (!itemId || !next.boxes[itemId]) return next;
    const prev = next.boxes[itemId];
    next.boxes[itemId] = {
      ...prev,
      lookups: (prev.lookups || 0) + 1,
    };
    return next;
  }

  /**
   * Selecciona el siguiente lote de repaso.
   * Orden de prioridad: box ascendente -> dueAt más antiguo -> lookups descendente -> alfabético.
   */
  function pickNextLeitnerBatch(state, opts = {}) {
    const options = typeof opts === "number" ? { limit: opts } : opts || {};
    const max = typeof options.limit === "number" && options.limit > 0 ? options.limit : 6;
    const now = typeof options.now === "number" ? options.now : Date.now();
    const includeNotDue = Boolean(options.includeNotDue);
    const prefix = typeof options.prefix === "string" ? options.prefix : "";
    const boxes = (state && state.boxes) || {};

    return Object.keys(boxes)
      .filter((id) => (!prefix || id.startsWith(prefix)))
      .filter((id) => includeNotDue || !boxes[id].dueAt || boxes[id].dueAt <= now)
      .sort((a, b) => {
        const ea = boxes[a] || {};
        const eb = boxes[b] || {};
        const ba = ea.box || 1;
        const bb = eb.box || 1;
        if (ba !== bb) return ba - bb;
        const da = typeof ea.dueAt === "number" ? ea.dueAt : 0;
        const db = typeof eb.dueAt === "number" ? eb.dueAt : 0;
        if (da !== db) return da - db;
        const la = ea.lookups || 0;
        const lb = eb.lookups || 0;
        if (la !== lb) return lb - la;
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

  function isValidSpeakingStats(stats) {
    if (!stats || typeof stats !== "object" || Array.isArray(stats)) return false;
    for (const [lessonId, entry] of Object.entries(stats)) {
      if (typeof lessonId !== "string" || !lessonId.trim()) return false;
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) return false;
      if (typeof entry.bestScore !== "number" || !Number.isFinite(entry.bestScore) || entry.bestScore < 0 || entry.bestScore > 100) return false;
      if (typeof entry.attempts !== "number" || !Number.isFinite(entry.attempts) || entry.attempts < 0) return false;
      if (typeof entry.lastAt !== "number" || !Number.isFinite(entry.lastAt) || entry.lastAt < 0) return false;
      if (!entry.wordStats || typeof entry.wordStats !== "object" || Array.isArray(entry.wordStats)) return false;
      for (const counts of Object.values(entry.wordStats)) {
        if (!counts || typeof counts !== "object" || Array.isArray(counts)) return false;
        for (const k of ["ok", "warn", "bad"]) {
          if (typeof counts[k] !== "number" || !Number.isFinite(counts[k]) || counts[k] < 0) return false;
        }
      }
    }
    return true;
  }

  function isValidQuizStats(stats) {
    if (!stats || typeof stats !== "object" || Array.isArray(stats)) return false;
    for (const [lessonId, entry] of Object.entries(stats)) {
      if (typeof lessonId !== "string" || !lessonId.trim()) return false;
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) return false;
      if (entry.track !== "reading" && entry.track !== "listening") return false;
      if (typeof entry.bestScore !== "number" || !Number.isFinite(entry.bestScore) || entry.bestScore < 0 || entry.bestScore > 100) return false;
      if (typeof entry.lastScore !== "number" || !Number.isFinite(entry.lastScore) || entry.lastScore < 0 || entry.lastScore > 100) return false;
      if (typeof entry.attempts !== "number" || !Number.isFinite(entry.attempts) || entry.attempts < 0) return false;
      if (typeof entry.lastAt !== "number" || !Number.isFinite(entry.lastAt) || entry.lastAt < 0) return false;
      if (!entry.byType || typeof entry.byType !== "object" || Array.isArray(entry.byType)) return false;
      for (const [typeKey, counts] of Object.entries(entry.byType)) {
        if (typeof typeKey !== "string" || !typeKey.trim()) return false;
        if (!counts || typeof counts !== "object" || Array.isArray(counts)) return false;
        for (const k of ["ok", "miss"]) {
          if (typeof counts[k] !== "number" || !Number.isFinite(counts[k]) || counts[k] < 0) return false;
        }
      }
    }
    return true;
  }

  const VALID_EXAM_STATUSES = new Set(["active", "submitted", "expired", "passed", "practiced"]);

  const isRecord = value => Boolean(value && typeof value === "object" && !Array.isArray(value));
  const inRange = (value, min, max) => Number.isSafeInteger(value) && value >= min && value <= max;

  function isValidExamSelfEval(selfEval) {
    if (!isRecord(selfEval)) return false;
    return Object.entries(selfEval).every(([position, task]) => /^\d+$/.test(position) && isRecord(task)
      && (!Object.hasOwn(task, "scores") || (isRecord(task.scores)
        && Object.values(task.scores).every(score => inRange(score, 0, 5))))
      && (!Object.hasOwn(task, "checks") || (isRecord(task.checks)
        && Object.values(task.checks).every(check => typeof check === "boolean"))));
  }

  function isValidExamPractice(records) {
    if (!records || typeof records !== "object" || Array.isArray(records)) return false;
    for (const [key, entry] of Object.entries(records)) {
      if (typeof key !== "string" || !key.trim()) return false;
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) return false;
      if (typeof entry.status !== "string" || !VALID_EXAM_STATUSES.has(entry.status)) return false;
      if (Object.hasOwn(entry, "trackPlays") && (!isRecord(entry.trackPlays)
        || Object.values(entry.trackPlays).some(count => !inRange(count, 0, 2)))) return false;
      if (Object.hasOwn(entry, "selfEval") && !isValidExamSelfEval(entry.selfEval)) return false;
      if (Object.hasOwn(entry, "listeningContingency") && typeof entry.listeningContingency !== "boolean") return false;
      if (Object.hasOwn(entry, "listeningMode") && entry.listeningMode !== "reading-contingency") return false;
      if (Object.hasOwn(entry, "finalPercent") && !inRange(entry.finalPercent, 0, 100)) return false;
      for (const field of ["openPoints", "openMax"]) {
        if (Object.hasOwn(entry, field) && !inRange(entry[field], 0, Number.MAX_SAFE_INTEGER)) return false;
      }
      if (entry.openPoints > entry.openMax) return false;
      if (!Array.isArray(entry.answers) || entry.answers.some((a) => a !== null && a !== undefined && typeof a !== "string")) return false;
      if (Object.hasOwn(entry, "plays") && (typeof entry.plays !== "number" || !Number.isFinite(entry.plays) || entry.plays < 0)) return false;
      if (Object.hasOwn(entry, "index") && (typeof entry.index !== "number" || !Number.isFinite(entry.index) || entry.index < 0)) return false;
      if (Object.hasOwn(entry, "attempts") && (typeof entry.attempts !== "number" || !Number.isFinite(entry.attempts) || entry.attempts < 0)) return false;
      if (Object.hasOwn(entry, "deadline") && entry.deadline !== null && (typeof entry.deadline !== "number" || !Number.isFinite(entry.deadline))) return false;
      if (Object.hasOwn(entry, "contentRevision") && (typeof entry.contentRevision !== "number" || !Number.isFinite(entry.contentRevision) || entry.contentRevision < 0)) return false;
    }
    return true;
  }

  function exportProgressSnapshot(storage) {
    const payload = {
      schema: EXPORT_SCHEMA,
      version: 1,
      completed: safeParseJson(storage.getItem(PROGRESS_KEYS.completed), []),
      leitner: safeParseJson(storage.getItem(PROGRESS_KEYS.leitner), { version: 1, boxes: {} }),
    };
    const diagnostic = safeParseJson(storage.getItem(PROGRESS_KEYS.diagnostic), null);
    if (diagnostic !== null) payload.diagnostic = diagnostic;
    const listeningCompleted = safeParseJson(storage.getItem(PROGRESS_KEYS.listeningCompleted), null);
    if (Array.isArray(listeningCompleted)) payload.listeningCompleted = listeningCompleted;
    const speakingCompleted = safeParseJson(storage.getItem(PROGRESS_KEYS.speakingCompleted), null);
    if (Array.isArray(speakingCompleted)) payload.speakingCompleted = speakingCompleted;
    const speakingStats = safeParseJson(storage.getItem(PROGRESS_KEYS.speakingStats), null);
    if (speakingStats && typeof speakingStats === "object" && !Array.isArray(speakingStats)) {
      payload.speakingStats = speakingStats;
    }
    const quizStats = safeParseJson(storage.getItem(PROGRESS_KEYS.quizStats), null);
    if (quizStats && typeof quizStats === "object" && !Array.isArray(quizStats)) {
      payload.quizStats = quizStats;
    }
    const examPractice = safeParseJson(storage.getItem(PROGRESS_KEYS.examPractice), null);
    if (examPractice && typeof examPractice === "object" && !Array.isArray(examPractice)) {
      payload.examPractice = examPractice;
    }
    const userGoal = safeParseJson(storage.getItem(PROGRESS_KEYS.userGoal), null);
    if (userGoal && typeof userGoal === "object" && !Array.isArray(userGoal)) {
      payload.userGoal = userGoal;
    }
    const studyPlan = safeParseJson(storage.getItem(PROGRESS_KEYS.studyPlan), null);
    if (studyPlan && typeof studyPlan === "object" && !Array.isArray(studyPlan)) {
      payload.studyPlan = studyPlan;
    }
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

  function importProgressSnapshot(rawJson, storage) {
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
    if (!data || typeof data !== "object" || Array.isArray(data) || data.schema !== EXPORT_SCHEMA || data.version !== 1) {
      return { ok: false, error: "Esquema o versión incompatible." };
    }
    if (!Array.isArray(data.completed) || data.completed.some((id) => typeof id !== "string" || !id.trim())) {
      return { ok: false, error: "Lista de lecciones completadas inválida." };
    }
    if (
      !data.leitner ||
      typeof data.leitner !== "object" ||
      Array.isArray(data.leitner) ||
      !data.leitner.boxes ||
      typeof data.leitner.boxes !== "object" ||
      Array.isArray(data.leitner.boxes) ||
      Object.values(data.leitner.boxes).some((entry) => !entry || typeof entry !== "object" || Array.isArray(entry))
    ) {
      return { ok: false, error: "Estado Leitner inválido." };
    }
    const hasDiagnostic = Object.prototype.hasOwnProperty.call(data, "diagnostic");
    if (hasDiagnostic && (!data.diagnostic || typeof data.diagnostic !== "object" || Array.isArray(data.diagnostic))) {
      return { ok: false, error: "Diagnóstico de inglés inválido." };
    }
    const hasListening = Object.hasOwn(data, "listeningCompleted");
    if (hasListening && (!Array.isArray(data.listeningCompleted) || data.listeningCompleted.some((id) => typeof id !== "string" || !id.trim()))) {
      return { ok: false, error: "Lista de lecciones de Listening completadas inválida." };
    }
    const hasSpeakingCompleted = Object.hasOwn(data, "speakingCompleted");
    if (hasSpeakingCompleted && (!Array.isArray(data.speakingCompleted) || data.speakingCompleted.some((id) => typeof id !== "string" || !id.trim()))) {
      return { ok: false, error: "Lista de lecciones de Speaking completadas inválida." };
    }
    const hasSpeakingStats = Object.hasOwn(data, "speakingStats");
    if (hasSpeakingStats && !isValidSpeakingStats(data.speakingStats)) {
      return { ok: false, error: "Estadísticas de Speaking inválidas." };
    }
    const hasQuizStats = Object.hasOwn(data, "quizStats");
    if (hasQuizStats && !isValidQuizStats(data.quizStats)) {
      return { ok: false, error: "Estadísticas de cuestionarios inválidas." };
    }
    const hasExamPractice = Object.hasOwn(data, "examPractice");
    if (hasExamPractice && !isValidExamPractice(data.examPractice)) {
      return { ok: false, error: "Historial de certámenes de inglés inválido." };
    }
    const hasUserGoal = Object.hasOwn(data, "userGoal");
    if (hasUserGoal && (!isRecord(data.userGoal) || typeof data.userGoal.targetLevel !== "string")) {
      return { ok: false, error: "Meta de estudio inválida." };
    }
    const hasStudyPlan = Object.hasOwn(data, "studyPlan");
    if (hasStudyPlan && !isRecord(data.studyPlan)) {
      return { ok: false, error: "Plan de estudio inválido." };
    }
    storage.setItem(PROGRESS_KEYS.completed, JSON.stringify(data.completed));
    storage.setItem(PROGRESS_KEYS.leitner, JSON.stringify(data.leitner));
    if (hasDiagnostic) storage.setItem(PROGRESS_KEYS.diagnostic, JSON.stringify(data.diagnostic));
    if (hasListening) storage.setItem(PROGRESS_KEYS.listeningCompleted, JSON.stringify(data.listeningCompleted));
    if (hasSpeakingCompleted) storage.setItem(PROGRESS_KEYS.speakingCompleted, JSON.stringify(data.speakingCompleted));
    if (hasSpeakingStats) storage.setItem(PROGRESS_KEYS.speakingStats, JSON.stringify(data.speakingStats));
    if (hasQuizStats) storage.setItem(PROGRESS_KEYS.quizStats, JSON.stringify(data.quizStats));
    if (hasExamPractice) storage.setItem(PROGRESS_KEYS.examPractice, JSON.stringify(data.examPractice));
    if (hasUserGoal) storage.setItem(PROGRESS_KEYS.userGoal, JSON.stringify(data.userGoal));
    if (hasStudyPlan) storage.setItem(PROGRESS_KEYS.studyPlan, JSON.stringify(data.studyPlan));
    return { ok: true };
  }

  return {
    LEITNER_KEY,
    EXPORT_SCHEMA,
    PROGRESS_KEYS,
    DAY_MS,
    BOX_INTERVAL_DAYS,
    createLeitnerState,
    addLeitnerCard,
    recordLeitnerAnswer,
    recordLeitnerLookup,
    pickNextLeitnerBatch,
    exportProgressSnapshot,
    importProgressSnapshot,
  };
});
