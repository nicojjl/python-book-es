(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    const PyBook = (root.PyBook = root.PyBook || {});
    PyBook.pomodoroLogic = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  const DEFAULT_CFG = {
    focusMin: 25,
    breakMin: 5,
    longBreakMin: 15,
    rounds: 4,
    soundEnabled: true,
    autoStart: false,
    alarmSound: "campana",
    volume: 75,
  };

  const VALID_ALARMS = new Set(["campana", "digital", "marimba", "radar", "acorde"]);

  function sanitizeConfig(saved) {
    const cfg = { ...DEFAULT_CFG };
    if (!saved || typeof saved !== "object") return cfg;
    if (saved.focusMin >= 1 && saved.focusMin <= 120) cfg.focusMin = Number(saved.focusMin);
    if (saved.breakMin >= 1 && saved.breakMin <= 60) cfg.breakMin = Number(saved.breakMin);
    if (saved.longBreakMin >= 1 && saved.longBreakMin <= 60) cfg.longBreakMin = Number(saved.longBreakMin);
    if (saved.rounds >= 2 && saved.rounds <= 8) cfg.rounds = Number(saved.rounds);
    if (typeof saved.soundEnabled === "boolean") cfg.soundEnabled = saved.soundEnabled;
    if (typeof saved.autoStart === "boolean") cfg.autoStart = saved.autoStart;
    if (VALID_ALARMS.has(saved.alarmSound)) cfg.alarmSound = saved.alarmSound;
    if (typeof saved.volume === "number" && saved.volume >= 0 && saved.volume <= 100) {
      cfg.volume = saved.volume;
    }
    return cfg;
  }

  function formatSeconds(totalSec) {
    const s = Math.max(0, Math.floor(Number(totalSec) || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function phaseDurationSec(phase, cfg) {
    const c = cfg || DEFAULT_CFG;
    if (phase === "shortBreak") return c.breakMin * 60;
    if (phase === "longBreak") return c.longBreakMin * 60;
    return c.focusMin * 60;
  }

  function nextPhaseState(phase, round, rounds) {
    const totalRounds = Math.max(2, Number(rounds) || 4);
    const curRound = Math.max(1, Number(round) || 1);
    if (phase === "focus") {
      if (curRound >= totalRounds) {
        return { nextPhase: "longBreak", nextRound: curRound, completedFocus: true };
      }
      return { nextPhase: "shortBreak", nextRound: curRound, completedFocus: true };
    }
    if (phase === "longBreak") {
      return { nextPhase: "focus", nextRound: 1, completedFocus: false };
    }
    return {
      nextPhase: "focus",
      nextRound: curRound < totalRounds ? curRound + 1 : 1,
      completedFocus: false,
    };
  }

  function toDayKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function computeStudyStats(studyLog, viewYear, viewMonth, todayDate) {
    const log = studyLog || {};
    const studiedKeys = Object.keys(log).filter((k) => log[k] && log[k].studied);
    const prefix = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-`;
    const monthCount = studiedKeys.filter((k) => k.startsWith(prefix)).length;
    const totalCount = studiedKeys.length;

    const today = todayDate instanceof Date ? new Date(todayDate.getTime()) : new Date();
    today.setHours(0, 0, 0, 0);
    let streak = 0;
    const cursor = new Date(today.getTime());
    if (!log[toDayKey(cursor)]?.studied) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (log[toDayKey(cursor)]?.studied) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return { streak, monthCount, totalCount };
  }

  function normalizeDayEntry(raw, topics) {
    if (!raw || typeof raw !== "object") return { studied: false, items: [] };
    if (Array.isArray(raw.items)) {
      const seen = new Set();
      const unique = [];
      for (const it of raw.items) {
        if (!it) continue;
        const k = String(it.topicId || it.topicName || "").toLowerCase();
        if (!k || seen.has(k)) continue;
        seen.add(k);
        unique.push(it);
      }
      return { studied: Boolean(raw.studied), items: unique };
    }
    const items = [];
    if (raw.course || raw.note) {
      const list = Array.isArray(topics) ? topics : [];
      const match = list.find((t) => t.name.toLowerCase() === String(raw.course || "").toLowerCase());
      items.push({
        id: `mig_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        topicName: raw.course || "Python",
        color: match ? match.color : "#e84855",
        text: raw.note || "",
      });
    }
    return { studied: Boolean(raw.studied), items };
  }

  return {
    DEFAULT_CFG,
    sanitizeConfig,
    formatSeconds,
    phaseDurationSec,
    nextPhaseState,
    toDayKey,
    computeStudyStats,
    normalizeDayEntry,
  };
});
