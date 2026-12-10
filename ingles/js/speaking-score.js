/**
 * Alineación y puntuación de pronunciación para Inglés · Speaking.
 * Módulo UMD puro (sin DOM, testeable en Node) preparado para el Prompt 3.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else if (typeof define === "function" && define.amd) {
    define([], factory);
  } else {
    root.ReadBookSpeakingScore = factory();
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  function normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenize(text) {
    const clean = normalizeText(text);
    return clean ? clean.split(" ") : [];
  }

  function editDistance(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function scoreUtterance(expected, actual, { passThreshold = 70 } = {}) {
    const targetTokens = tokenize(expected);
    const spokenTokens = tokenize(actual);
    if (targetTokens.length === 0) {
      return { score: 0, passed: false, words: [], wordStats: {} };
    }

    const used = new Set();
    const words = [];
    const wordStats = {};
    let totalPoints = 0;

    for (const target of targetTokens) {
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let j = 0; j < spokenTokens.length; j++) {
        if (used.has(j)) continue;
        const d = editDistance(target, spokenTokens[j]);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = j;
        }
      }

      let status = "bad";
      if (bestIdx >= 0 && bestDist === 0) {
        status = "ok";
        used.add(bestIdx);
        totalPoints += 1;
      } else if (bestIdx >= 0 && bestDist <= Math.max(1, Math.floor(target.length / 3))) {
        status = "warn";
        used.add(bestIdx);
        totalPoints += 0.5;
      }

      words.push({ word: target, status });
      if (!wordStats[target]) wordStats[target] = { ok: 0, warn: 0, bad: 0 };
      wordStats[target][status] += 1;
    }

    const score = Math.round((totalPoints / targetTokens.length) * 100);
    return {
      score,
      passed: score >= passThreshold,
      words,
      wordStats,
    };
  }

  return {
    normalizeText,
    tokenize,
    scoreUtterance,
  };
});
