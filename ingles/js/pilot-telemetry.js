"use strict";

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookPilot = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const STORAGE_KEY = "pybook.ingles.pilotTelemetry.v1";

  function loadState() {
    try {
      const raw = typeof window !== "undefined" && window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) return { schemaVersion: 1, optIn: false, records: [] };
      const parsed = JSON.parse(raw);
      return {
        schemaVersion: 1,
        optIn: Boolean(parsed.optIn),
        records: Array.isArray(parsed.records) ? parsed.records : []
      };
    } catch {
      return { schemaVersion: 1, optIn: false, records: [] };
    }
  }

  function saveState(state) {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch {
      // Sin almacenamiento disponible
    }
  }

  function isOptedIn() {
    return loadState().optIn;
  }

  function setOptIn(enabled) {
    const st = loadState();
    st.optIn = Boolean(enabled);
    saveState(st);
    return st.optIn;
  }

  function recordItemAttempt(entry, forceState) {
    const st = forceState || loadState();
    if (!st.optIn) return false;
    const itemId = String(entry?.itemId || "").trim().slice(0, 80);
    if (!itemId) return false;
    const ms = Math.max(0, Math.min(3_600_000, Math.round(Number(entry.timeSpentMs) || 0)));
    st.records.push({
      itemId,
      level: String(entry.level || "").toUpperCase().slice(0, 4),
      section: String(entry.section || "").slice(0, 32),
      part: String(entry.part || "").slice(0, 32),
      correct: Boolean(entry.correct),
      points: Number(entry.points) || 0,
      maxPoints: Number(entry.maxPoints) || 1,
      timeSpentMs: ms
    });
    if (st.records.length > 2000) {
      st.records = st.records.slice(-2000);
    }
    if (!forceState) saveState(st);
    return true;
  }

  function analyzeItems(records) {
    const byId = new Map();
    for (const r of records || []) {
      if (!r || !r.itemId) continue;
      if (!byId.has(r.itemId)) {
        byId.set(r.itemId, {
          itemId: r.itemId,
          level: r.level,
          section: r.section,
          part: r.part,
          attempts: 0,
          hits: 0,
          times: []
        });
      }
      const agg = byId.get(r.itemId);
      agg.attempts += 1;
      if (r.correct) agg.hits += 1;
      agg.times.push(Number(r.timeSpentMs) || 0);
    }

    const items = [];
    for (const agg of byId.values()) {
      const sorted = agg.times.slice().sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      const medianTimeMs = sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
      const accuracyPct = Math.round((agg.hits / agg.attempts) * 100);
      let flag = "saludable";
      if (agg.attempts >= 3 && accuracyPct >= 95 && medianTimeMs < 15000) {
        flag = "demasiado_facil";
      } else if (agg.attempts >= 3 && accuracyPct <= 30) {
        flag = "demasiado_dificil";
      } else if (agg.attempts >= 2 && medianTimeMs >= 90000 && accuracyPct < 60) {
        flag = "ambiguo";
      }
      items.push({
        itemId: agg.itemId,
        level: agg.level,
        section: agg.section,
        part: agg.part,
        attempts: agg.attempts,
        accuracyPct,
        medianTimeMs,
        flag
      });
    }
    return items;
  }

  function exportAnonymousPilotJson(customRecords) {
    const st = loadState();
    const records = customRecords || st.records;
    const items = analyzeItems(records);
    const totalAttempts = records.length;
    const totalHits = records.filter((r) => r.correct).length;
    return {
      schemaVersion: 1,
      protocol: "docs/PILOTO_INGLES.md",
      anonymous: true,
      exportedDate: new Date().toISOString().slice(0, 10),
      summary: {
        totalAttempts,
        uniqueItems: items.length,
        overallAccuracyPct: totalAttempts ? Math.round((totalHits / totalAttempts) * 100) : 0,
        flaggedTooEasy: items.filter((i) => i.flag === "demasiado_facil").length,
        flaggedTooHard: items.filter((i) => i.flag === "demasiado_dificil").length,
        flaggedAmbiguous: items.filter((i) => i.flag === "ambiguo").length
      },
      items
    };
  }

  function clearPilotData() {
    const st = loadState();
    st.records = [];
    saveState(st);
  }

  return {
    STORAGE_KEY,
    isOptedIn,
    setOptIn,
    recordItemAttempt,
    analyzeItems,
    exportAnonymousPilotJson,
    clearPilotData,
    loadState
  };
});
