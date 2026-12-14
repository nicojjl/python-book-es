/**
 * Lógica pura del sistema de pistas progresivas, desbloqueo de solución
 * y niveles de dificultad (sin dependencias de DOM ni navegador).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === "object") {
    root.PyBook = root.PyBook || {};
    root.PyBook.HintsLogic = api;
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const STORAGE_HINTS_USED = "pybook_hints_used_v1";
  const STORAGE_FAILED_ATTEMPTS = "pybook_attempts_v1";
  const MIN_FAILED_FOR_UNLOCK = 3;

  const LEVEL_META = {
    1: { stars: "★", label: "Guiado" },
    2: { stars: "★★", label: "Aplicado" },
    3: { stars: "★★★", label: "Reto" }
  };

  function normalizeHints(hints) {
    if (!Array.isArray(hints)) return [];
    return hints
      .map(hint => typeof hint === "string" ? hint : hint?.text)
      .filter(text => typeof text === "string" && text.trim());
  }

  function getLevelBadge(level) {
    const num = Number(level);
    return LEVEL_META[num] || null;
  }

  function clampHintsCount(used, totalHints) {
    const total = Math.max(0, Number(totalHints) || 0);
    const n = Math.max(0, Math.floor(Number(used) || 0));
    return Math.min(n, total);
  }

  function revealNextHint(state, exId, totalHints) {
    const total = Math.max(0, Number(totalHints) || 0);
    const prev = clampHintsCount(state[exId] || 0, total);
    const next = Math.min(prev + 1, total);
    return {
      nextState: { ...state, [exId]: next },
      revealedCount: next,
      hasMore: next < total
    };
  }

  function recordFailedAttempt(attemptsState, exId) {
    const prev = Math.max(0, Math.floor(Number(attemptsState[exId]) || 0));
    const next = prev + 1;
    return {
      nextState: { ...attemptsState, [exId]: next },
      failedAttempts: next
    };
  }

  function canUnlockSolution({ hintsUsed = 0, totalHints = 0, failedAttempts = 0 }) {
    const total = Math.max(0, Number(totalHints) || 0);
    if (total === 0) {
      // Ejercicios legacy sin pistas: comportamiento idéntico al actual (siempre disponible)
      return { unlocked: true, reason: "legacy" };
    }
    const used = clampHintsCount(hintsUsed, total);
    const fails = Math.max(0, Math.floor(Number(failedAttempts) || 0));
    if (fails >= MIN_FAILED_FOR_UNLOCK) {
      return { unlocked: true, reason: "attempts" };
    }
    if (used >= total) {
      return { unlocked: true, reason: "all_hints" };
    }
    return {
      unlocked: false,
      reason: "locked",
      remainingAttempts: MIN_FAILED_FOR_UNLOCK - fails,
      remainingHints: total - used
    };
  }

  function getUnlockMessage(status) {
    if (status.unlocked) {
      return "¡Buen esfuerzo intentándolo! Compara tu solución con la oficial y prueba mejorar tu código.";
    }
    return `Intenta al menos ${status.remainingAttempts} vez/veces más o revisa las ${status.remainingHints} pista(s) restantes para desbloquear la solución oficial.`;
  }

  return {
    STORAGE_HINTS_USED,
    STORAGE_FAILED_ATTEMPTS,
    MIN_FAILED_FOR_UNLOCK,
    normalizeHints,
    getLevelBadge,
    clampHintsCount,
    revealNextHint,
    recordFailedAttempt,
    canUnlockSolution,
    getUnlockMessage
  };
});
