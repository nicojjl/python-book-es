/**
 * Módulo único de persistencia para Inglés A1–C2 (espacio de nombres ReadBook).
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
    SPEAKING_COMPLETED: { key: "readbook_speaking_completed_v1", group: "progress", schemaVersion: 1 },
    SPEAKING_STATS: { key: "readbook_speaking_stats_v1", group: "progress", schemaVersion: 1 },
    QUIZ_STATS: { key: "readbook_quiz_stats_v1", group: "progress", schemaVersion: 1 },
    DIAGNOSTIC: { key: "readbook_diagnostic_v1", group: "progress", schemaVersion: 2 },
    EXAM_PRACTICE: { key: "readbook_exam_practice_v1", group: "progress", schemaVersion: 1 },
    USER_GOAL: { key: "readbook_goal_v1", group: "progress", schemaVersion: 1 },
    STUDY_PLAN: { key: "readbook_study_plan_v1", group: "progress", schemaVersion: 1 },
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

  function getSpeakingCompleted() {
    const stored = get(KEYS.SPEAKING_COMPLETED.key);
    if (Array.isArray(stored)) {
      return stored.filter((id) => typeof id === "string" && id.trim().length > 0);
    }
    const legacy = get(KEYS.COMPLETED.key, []);
    return Array.isArray(legacy)
      ? legacy.filter((id) => typeof id === "string" && id.startsWith("speaking-"))
      : [];
  }

  function nonNegInt(value) {
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
  }

  function normalizeSpeakingStats(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
    const out = {};
    for (const [lessonId, entry] of Object.entries(raw)) {
      if (typeof lessonId !== "string" || !lessonId.trim()) continue;
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) continue;
      const rawScore = Number(entry.bestScore ?? entry.score ?? 0);
      const bestScore = Number.isFinite(rawScore) ? Math.max(0, Math.min(100, Math.round(rawScore))) : 0;
      const attempts = nonNegInt(entry.attempts ?? (entry.lastAt ? 1 : 0));
      const lastAt = nonNegInt(entry.lastAt ?? 0);
      const wordStats = {};
      if (entry.wordStats && typeof entry.wordStats === "object" && !Array.isArray(entry.wordStats)) {
        for (const [word, counts] of Object.entries(entry.wordStats)) {
          if (typeof word !== "string" || !word.trim()) continue;
          if (!counts || typeof counts !== "object" || Array.isArray(counts)) continue;
          wordStats[word] = {
            ok: nonNegInt(counts.ok),
            warn: nonNegInt(counts.warn),
            bad: nonNegInt(counts.bad),
          };
        }
      }
      const item = { bestScore, attempts, lastAt, wordStats };
      if (entry.selfEvaluated && typeof entry.selfEvaluated === "object" && !Array.isArray(entry.selfEvaluated)) {
        const se = entry.selfEvaluated;
        const seRawScore = Number(se.bestScore ?? se.score ?? 0);
        const seScore = Number.isFinite(seRawScore) ? Math.max(0, Math.min(100, Math.round(seRawScore))) : 0;
        const seWords = {};
        if (se.wordStats && typeof se.wordStats === "object" && !Array.isArray(se.wordStats)) {
          for (const [word, counts] of Object.entries(se.wordStats)) {
            if (typeof word !== "string" || !word.trim()) continue;
            if (!counts || typeof counts !== "object" || Array.isArray(counts)) continue;
            seWords[word] = {
              ok: nonNegInt(counts.ok),
              warn: nonNegInt(counts.warn),
              bad: nonNegInt(counts.bad),
            };
          }
        }
        item.selfEvaluated = {
          status: "autoevaluada",
          bestScore: seScore,
          attempts: nonNegInt(se.attempts ?? (se.lastAt ? 1 : 0)),
          lastAt: nonNegInt(se.lastAt ?? 0),
          wordStats: seWords,
        };
      }
      out[lessonId] = item;
    }
    return out;
  }

  function getSpeakingStats() {
    return normalizeSpeakingStats(get(KEYS.SPEAKING_STATS.key, {}));
  }

  function recordSpeakingResult(lessonId, { score = 0, wordStats = {}, passThreshold = 70, now = Date.now() } = {}) {
    if (typeof lessonId !== "string" || !lessonId.trim()) return null;
    const cleanScore = Number.isFinite(Number(score))
      ? Math.max(0, Math.min(100, Math.round(Number(score))))
      : 0;
    const allStats = getSpeakingStats();
    const prev = allStats[lessonId] || { bestScore: 0, attempts: 0, lastAt: 0, wordStats: {} };
    const mergedWords = { ...prev.wordStats };
    if (wordStats && typeof wordStats === "object" && !Array.isArray(wordStats)) {
      for (const [word, counts] of Object.entries(wordStats)) {
        const key = String(word || "").trim().toLowerCase();
        if (!key || !counts || typeof counts !== "object") continue;
        const prevW = mergedWords[key] || { ok: 0, warn: 0, bad: 0 };
        mergedWords[key] = {
          ok: prevW.ok + nonNegInt(counts.ok),
          warn: prevW.warn + nonNegInt(counts.warn),
          bad: prevW.bad + nonNegInt(counts.bad),
        };
      }
    }
    allStats[lessonId] = {
      bestScore: Math.max(prev.bestScore, cleanScore),
      attempts: prev.attempts + 1,
      lastAt: nonNegInt(now),
      wordStats: mergedWords,
      ...(prev.selfEvaluated ? { selfEvaluated: prev.selfEvaluated } : {}),
    };
    set(KEYS.SPEAKING_STATS.key, allStats);

    const completed = getSpeakingCompleted();
    if (cleanScore >= passThreshold && !completed.includes(lessonId)) {
      completed.push(lessonId);
      set(KEYS.SPEAKING_COMPLETED.key, completed);
    }
    return { stats: allStats[lessonId], completed };
  }

  function recordSpeakingSelfEval(lessonId, { score = 0, wordStats = {}, now = Date.now() } = {}) {
    if (typeof lessonId !== "string" || !lessonId.trim()) return null;
    const cleanScore = Number.isFinite(Number(score))
      ? Math.max(0, Math.min(100, Math.round(Number(score))))
      : 0;
    const allStats = getSpeakingStats();
    const prev = allStats[lessonId] || { bestScore: 0, attempts: 0, lastAt: 0, wordStats: {} };
    const prevSe = prev.selfEvaluated || { status: "autoevaluada", bestScore: 0, attempts: 0, lastAt: 0, wordStats: {} };
    const mergedWords = { ...prevSe.wordStats };
    if (wordStats && typeof wordStats === "object" && !Array.isArray(wordStats)) {
      for (const [word, counts] of Object.entries(wordStats)) {
        const key = String(word || "").trim().toLowerCase();
        if (!key || !counts || typeof counts !== "object") continue;
        const prevW = mergedWords[key] || { ok: 0, warn: 0, bad: 0 };
        mergedWords[key] = {
          ok: prevW.ok + nonNegInt(counts.ok),
          warn: prevW.warn + nonNegInt(counts.warn),
          bad: prevW.bad + nonNegInt(counts.bad),
        };
      }
    }
    allStats[lessonId] = {
      bestScore: prev.bestScore,
      attempts: prev.attempts,
      lastAt: prev.lastAt,
      wordStats: prev.wordStats,
      selfEvaluated: {
        status: "autoevaluada",
        bestScore: Math.max(prevSe.bestScore, cleanScore),
        attempts: prevSe.attempts + 1,
        lastAt: nonNegInt(now),
        wordStats: mergedWords,
      },
    };
    set(KEYS.SPEAKING_STATS.key, allStats);
    return { stats: allStats[lessonId] };
  }

  function normalizeQuizStats(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
    const out = {};
    for (const [lessonId, entry] of Object.entries(raw)) {
      if (typeof lessonId !== "string" || !lessonId.trim()) continue;
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) continue;
      const track = entry.track === "listening" ? "listening" : "reading";
      const rawBest = Number(entry.bestScore ?? entry.lastScore ?? 0);
      const rawLast = Number(entry.lastScore ?? entry.bestScore ?? 0);
      const bestScore = Number.isFinite(rawBest) ? Math.max(0, Math.min(100, Math.round(rawBest))) : 0;
      const lastScore = Number.isFinite(rawLast) ? Math.max(0, Math.min(100, Math.round(rawLast))) : 0;
      const attempts = nonNegInt(entry.attempts ?? (entry.lastAt ? 1 : 0));
      const lastAt = nonNegInt(entry.lastAt ?? 0);
      const byType = {};
      if (entry.byType && typeof entry.byType === "object" && !Array.isArray(entry.byType)) {
        for (const [typeKey, counts] of Object.entries(entry.byType)) {
          if (typeof typeKey !== "string" || !typeKey.trim()) continue;
          if (!counts || typeof counts !== "object" || Array.isArray(counts)) continue;
          byType[typeKey] = {
            ok: nonNegInt(counts.ok),
            miss: nonNegInt(counts.miss),
          };
        }
      }
      out[lessonId] = { track, attempts, bestScore, lastScore, lastAt, byType };
    }
    return out;
  }

  function getQuizStats() {
    return normalizeQuizStats(get(KEYS.QUIZ_STATS.key, {}));
  }

  function recordQuizResult(lessonId, { track = "reading", score = 0, byType = {}, now = Date.now() } = {}) {
    if (typeof lessonId !== "string" || !lessonId.trim()) return null;
    const cleanTrack = track === "listening" ? "listening" : "reading";
    const cleanScore = Number.isFinite(Number(score))
      ? Math.max(0, Math.min(100, Math.round(Number(score))))
      : 0;
    const allStats = getQuizStats();
    const prev = allStats[lessonId] || {
      track: cleanTrack,
      attempts: 0,
      bestScore: 0,
      lastScore: 0,
      lastAt: 0,
      byType: {},
    };
    const mergedByType = { ...prev.byType };
    if (byType && typeof byType === "object" && !Array.isArray(byType)) {
      for (const [typeKey, counts] of Object.entries(byType)) {
        const key = String(typeKey || "").trim().toLowerCase();
        if (!key || !counts || typeof counts !== "object") continue;
        const prevT = mergedByType[key] || { ok: 0, miss: 0 };
        mergedByType[key] = {
          ok: prevT.ok + nonNegInt(counts.ok),
          miss: prevT.miss + nonNegInt(counts.miss),
        };
      }
    }
    allStats[lessonId] = {
      track: cleanTrack,
      attempts: prev.attempts + 1,
      bestScore: Math.max(prev.bestScore, cleanScore),
      lastScore: cleanScore,
      lastAt: nonNegInt(now),
      byType: mergedByType,
    };
    set(KEYS.QUIZ_STATS.key, allStats);
    return { stats: allStats[lessonId] };
  }


  const CEFR_LEVELS = new Set(["A1", "A2", "B1", "B2", "C1", "C2"]);

  function normalizeUserGoal(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const lvl = String(raw.targetLevel || "").toUpperCase();
    if (!CEFR_LEVELS.has(lvl)) return null;
    const rawDate = typeof raw.targetDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.targetDate.trim())
      ? raw.targetDate.trim()
      : null;
    const minsNum = Number(raw.minutesPerDay);
    const minutesPerDay = Number.isFinite(minsNum)
      ? Math.max(10, Math.min(240, Math.round(minsNum)))
      : 30;
    return {
      schemaVersion: 1,
      targetLevel: lvl,
      targetDate: rawDate,
      minutesPerDay,
      updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : new Date().toISOString(),
    };
  }

  function getUserGoal() {
    return normalizeUserGoal(get(KEYS.USER_GOAL.key, null));
  }

  function setUserGoal(goal) {
    const clean = normalizeUserGoal(goal);
    if (!clean) return null;
    set(KEYS.USER_GOAL.key, clean);
    return clean;
  }

  function getStudyPlan() {
    const raw = get(KEYS.STUDY_PLAN.key, null);
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    return raw;
  }

  function setStudyPlan(plan) {
    if (!plan || typeof plan !== "object" || Array.isArray(plan)) return null;
    set(KEYS.STUDY_PLAN.key, plan);
    return plan;
  }

  function migrateDiagnostic(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    if (raw.schemaVersion === 2 && raw.skills && typeof raw.skills === "object") {
      return raw;
    }
    const level = CEFR_LEVELS.has(String(raw.recommendedLevel || "").toUpperCase())
      ? String(raw.recommendedLevel).toUpperCase()
      : "A1";
    const migrated = {
      ...raw,
      schemaVersion: 2,
      migratedFrom: raw.schemaVersion || 1,
      recommendedLevel: level,
      skills: raw.skills && typeof raw.skills === "object"
        ? raw.skills
        : {
            reading: {
              level,
              uncertainty: "±1 banda",
              note: "Migrado desde diagnóstico de lectura v1.",
            },
          },
    };
    return migrated;
  }

  function getDiagnostic() {
    const raw = get(KEYS.DIAGNOSTIC.key, null);
    const migrated = migrateDiagnostic(raw);
    if (migrated && raw && raw.schemaVersion !== 2) {
      set(KEYS.DIAGNOSTIC.key, migrated);
    }
    return migrated;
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
    getSpeakingCompleted,
    getSpeakingStats,
    normalizeSpeakingStats,
    recordSpeakingResult,
    recordSpeakingSelfEval,
    getQuizStats,
    normalizeQuizStats,
    recordQuizResult,
    normalizeUserGoal,
    getUserGoal,
    setUserGoal,
    getStudyPlan,
    setStudyPlan,
    migrateDiagnostic,
    getDiagnostic,
    setTheme,
    createEvalAdapter,
  };
});
