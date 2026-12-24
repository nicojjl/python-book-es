/**
 * Planificador de repaso FSRS para Anki · Tarjetas de repaso (A1–C2).
 * Módulo puro sin dependencia del DOM: recibe la fecha (`now`) por parámetro.
 * Envuelve `ts-fsrs` (MIT) para botones Otra vez / Difícil / Bien / Fácil,
 * límites diarios de nuevas y repasos, y pila de deshacer.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./vendor/ts-fsrs.umd.js"));
  } else {
    const ReadBook = (root.ReadBook = root.ReadBook || {});
    const scheduler = factory(root.FSRS);
    ReadBook.ankiScheduler = scheduler;
    const source = root.document?.currentScript?.src;
    if (root.PyBook && source && root.WebAssembly) {
      scheduler.bloodReady = import(new URL("./anki-blood.mjs", source).href)
        .then(async ({ createAnkiKernel }) => {
          const response = await fetch(new URL("../assets/anki-blood.wasm", source));
          if (!response.ok) throw new Error("No se pudo cargar Blood");
          const { instance } = await WebAssembly.instantiate(await response.arrayBuffer());
          scheduler.setPickKernel(createAnkiKernel(instance));
          return true;
        })
        .catch(() => false);
    }
  }
})(typeof self !== "undefined" ? self : this, function (FSRS) {
  "use strict";

  if (!FSRS || typeof FSRS.fsrs !== "function") {
    throw new Error("ts-fsrs no está cargado antes de anki-scheduler.js");
  }

  const DAY_MS = 24 * 60 * 60 * 1000;
  const HOUR_MS = 60 * 60 * 1000;
  const MINUTE_MS = 60 * 1000;

  const DEFAULT_LIMITS = Object.freeze({
    newPerDay: 20,
    reviewPerDay: 200,
    resetHour: 4,
  });

  const RATING_DEFS = Object.freeze([
    { rating: 1, key: "again", label: "Otra vez", fsrsRating: FSRS.Rating.Again },
    { rating: 2, key: "hard", label: "Difícil", fsrsRating: FSRS.Rating.Hard },
    { rating: 3, key: "good", label: "Bien", fsrsRating: FSRS.Rating.Good },
    { rating: 4, key: "easy", label: "Fácil", fsrsRating: FSRS.Rating.Easy },
  ]);

  const STATE_TO_STR = Object.freeze({
    [FSRS.State.New]: "new",
    [FSRS.State.Learning]: "learning",
    [FSRS.State.Review]: "review",
    [FSRS.State.Relearning]: "relearning",
  });

  const STR_TO_STATE = Object.freeze({
    new: FSRS.State.New,
    learning: FSRS.State.Learning,
    review: FSRS.State.Review,
    relearning: FSRS.State.Relearning,
  });

  function normalizeNow(now) {
    if (now instanceof Date) return now.getTime();
    if (typeof now === "number" && Number.isFinite(now)) return now;
    return Date.now();
  }

  function formatIntervalEs(intervalMs) {
    const ms = Math.max(0, Number(intervalMs) || 0);
    if (ms < MINUTE_MS) return "< 1 min";
    const mins = Math.round(ms / MINUTE_MS);
    if (mins < 60) return `${mins} min`;
    const hours = Math.round(ms / HOUR_MS);
    if (hours < 24) return `${hours} h`;
    const days = Math.round(ms / DAY_MS);
    if (days === 1) return "1 día";
    if (days < 30) return `${days} días`;
    const months = Math.round(days / 30);
    if (months === 1) return "1 mes";
    if (months < 12) return `${months} meses`;
    const years = Math.round(days / 365);
    return years === 1 ? "1 año" : `${years} años`;
  }

  function toFsrsCard(reviewState, nowMs) {
    const t = normalizeNow(nowMs);
    const st = reviewState || {};
    const base = FSRS.createEmptyCard(new Date(t));
    const stateStr = typeof st.state === "string" ? st.state : "new";
    return {
      ...base,
      due: new Date(Number.isFinite(Number(st.due)) ? Number(st.due) : t),
      stability: Number.isFinite(Number(st.stability)) ? Number(st.stability) : 0,
      difficulty: Number.isFinite(Number(st.difficulty)) ? Number(st.difficulty) : 0,
      elapsed_days: Number.isFinite(Number(st.elapsedDays)) ? Number(st.elapsedDays) : 0,
      scheduled_days: Number.isFinite(Number(st.scheduledDays)) ? Number(st.scheduledDays) : 0,
      learning_steps: Number.isFinite(Number(st.learningSteps)) ? Number(st.learningSteps) : 0,
      reps: Number.isFinite(Number(st.reps)) ? Number(st.reps) : 0,
      lapses: Number.isFinite(Number(st.lapses)) ? Number(st.lapses) : 0,
      state: STR_TO_STATE[stateStr] !== undefined ? STR_TO_STATE[stateStr] : FSRS.State.New,
      last_review:
        st.lastReview != null && Number.isFinite(Number(st.lastReview))
          ? new Date(Number(st.lastReview))
          : undefined,
    };
  }

  function fromFsrsCard(fsrsCard, prevState, nowMs) {
    const t = normalizeNow(nowMs);
    const dueMs = fsrsCard.due instanceof Date ? fsrsCard.due.getTime() : Number(fsrsCard.due) || t;
    const lastMs =
      fsrsCard.last_review instanceof Date
        ? fsrsCard.last_review.getTime()
        : Number.isFinite(Number(fsrsCard.last_review))
          ? Number(fsrsCard.last_review)
          : t;
    return {
      cardId: String(prevState.cardId),
      deckId: String(prevState.deckId),
      state: STATE_TO_STR[fsrsCard.state] || "new",
      due: dueMs,
      stability: Number(fsrsCard.stability) || 0,
      difficulty: Number(fsrsCard.difficulty) || 0,
      elapsedDays: Number(fsrsCard.elapsed_days) || 0,
      scheduledDays: Number(fsrsCard.scheduled_days) || 0,
      learningSteps: Number(fsrsCard.learning_steps) || 0,
      reps: Number(fsrsCard.reps) || 0,
      lapses: Number(fsrsCard.lapses) || 0,
      lastReview: lastMs,
      updatedAt: t,
    };
  }

  function createScheduler(params = {}) {
    const engine = FSRS.fsrs({
      enable_fuzz: false,
      enable_short_term: true,
      ...params,
    });

    function previewRatings(reviewState, now) {
      const nowMs = normalizeNow(now);
      const card = toFsrsCard(reviewState, nowMs);
      const recordLog = engine.repeat(card, new Date(nowMs));
      return RATING_DEFS.map((def) => {
        const outcome = recordLog[def.fsrsRating];
        const nextDue = outcome.card.due.getTime();
        const intervalMs = Math.max(0, nextDue - nowMs);
        return {
          rating: def.rating,
          key: def.key,
          label: def.label,
          nextState: STATE_TO_STR[outcome.card.state] || "learning",
          nextDue,
          intervalMs,
          intervalLabel: formatIntervalEs(intervalMs),
        };
      });
    }

    function rateCard(reviewState, rating, now, seq = 0) {
      const nowMs = normalizeNow(now);
      const def = RATING_DEFS.find((d) => d.rating === Number(rating) || d.key === rating);
      if (!def) {
        throw new Error(`Calificación inválida: ${rating}`);
      }
      const prevState = {
        cardId: String(reviewState.cardId),
        deckId: String(reviewState.deckId),
        state: reviewState.state || "new",
        due: Number.isFinite(Number(reviewState.due)) ? Number(reviewState.due) : nowMs,
        stability: Number(reviewState.stability) || 0,
        difficulty: Number(reviewState.difficulty) || 0,
        elapsedDays: Number(reviewState.elapsedDays) || 0,
        scheduledDays: Number(reviewState.scheduledDays) || 0,
        learningSteps: Number(reviewState.learningSteps) || 0,
        reps: Number(reviewState.reps) || 0,
        lapses: Number(reviewState.lapses) || 0,
        lastReview: reviewState.lastReview ?? null,
        updatedAt: reviewState.updatedAt ?? nowMs,
      };

      const card = toFsrsCard(prevState, nowMs);
      const outcome = engine.next(card, new Date(nowMs), def.fsrsRating);
      const nextState = fromFsrsCard(outcome.card, prevState, nowMs);
      const countedAs =
        prevState.state === "new"
          ? "new"
          : prevState.state === "review"
            ? "review"
            : "learning";

      const log = outcome.log || {};
      const reviewLog = {
        id: `log:${prevState.cardId}:${nowMs}:${seq}`,
        cardId: prevState.cardId,
        deckId: prevState.deckId,
        rating: def.rating,
        state: STATE_TO_STR[log.state] || prevState.state,
        due: nextState.due,
        stability: Number(log.stability) || nextState.stability,
        difficulty: Number(log.difficulty) || nextState.difficulty,
        elapsedDays: Number(log.elapsed_days) || nextState.elapsedDays,
        scheduledDays: Number(log.scheduled_days) || nextState.scheduledDays,
        reviewedAt: nowMs,
      };

      return {
        prevState,
        nextState,
        reviewLog,
        countedAs,
      };
    }

    return {
      engine,
      previewRatings,
      rateCard,
    };
  }

  function getDayKey(now, { resetHour = DEFAULT_LIMITS.resetHour, tzOffsetMinutes = 0 } = {}) {
    const nowMs = normalizeNow(now);
    const shifted = new Date(nowMs + (Number(tzOffsetMinutes) || 0) * MINUTE_MS - (Number(resetHour) || 0) * HOUR_MS);
    const y = shifted.getUTCFullYear();
    const m = String(shifted.getUTCMonth() + 1).padStart(2, "0");
    const d = String(shifted.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function normalizeDailyTracker(tracker, now, dayOpts = {}) {
    const dayKey = getDayKey(now, dayOpts);
    if (!tracker || tracker.dayKey !== dayKey) {
      return { dayKey, newDone: 0, reviewDone: 0 };
    }
    return {
      dayKey,
      newDone: Math.max(0, Number(tracker.newDone) || 0),
      reviewDone: Math.max(0, Number(tracker.reviewDone) || 0),
    };
  }

  function recordDailyUsage(tracker, countedAs, now, dayOpts = {}) {
    const current = normalizeDailyTracker(tracker, now, dayOpts);
    return {
      dayKey: current.dayKey,
      newDone: current.newDone + (countedAs === "new" ? 1 : 0),
      reviewDone: current.reviewDone + (countedAs === "review" ? 1 : 0),
    };
  }

  function normalizeLimits(limits = {}) {
    return {
      newPerDay: Number.isFinite(Number(limits.newPerDay))
        ? Math.max(0, Math.floor(Number(limits.newPerDay)))
        : DEFAULT_LIMITS.newPerDay,
      reviewPerDay: Number.isFinite(Number(limits.reviewPerDay))
        ? Math.max(0, Math.floor(Number(limits.reviewPerDay)))
        : DEFAULT_LIMITS.reviewPerDay,
      resetHour: Number.isFinite(Number(limits.resetHour))
        ? Number(limits.resetHour)
        : DEFAULT_LIMITS.resetHour,
    };
  }

  function getDeckCounts(cards, statesMap, dailyTracker, limitsInput, now, dayOpts = {}) {
    const nowMs = normalizeNow(now);
    const limits = normalizeLimits(limitsInput);
    const tracker = normalizeDailyTracker(dailyTracker, nowMs, { ...dayOpts, resetHour: limits.resetHour });
    const map = statesMap instanceof Map ? statesMap : new Map(Object.entries(statesMap || {}));

    let newTotal = 0;
    let learningDue = 0;
    let reviewDueTotal = 0;

    for (const card of cards || []) {
      const st = map.get(card.id) || { cardId: card.id, deckId: card.deckId, state: "new", due: nowMs };
      if (st.state === "new") {
        newTotal += 1;
      } else if (st.state === "learning" || st.state === "relearning") {
        if ((Number(st.due) || 0) <= nowMs) learningDue += 1;
      } else if (st.state === "review") {
        if ((Number(st.due) || 0) <= nowMs) reviewDueTotal += 1;
      }
    }

    const newRemainingToday = Math.max(0, limits.newPerDay - tracker.newDone);
    const reviewRemainingToday = Math.max(0, limits.reviewPerDay - tracker.reviewDone);
    const newAvailable = Math.min(newTotal, newRemainingToday);
    const reviewAvailable = Math.min(reviewDueTotal, reviewRemainingToday);

    return {
      dayKey: tracker.dayKey,
      newTotal,
      newAvailable,
      learningDue,
      reviewDueTotal,
      reviewAvailable,
      newRemainingToday,
      reviewRemainingToday,
      totalAvailable: learningDue + reviewAvailable + newAvailable,
    };
  }

  let pickKernel;
  function setPickKernel(kernel) {
    pickKernel = kernel;
  }

  function newReviewState(card, nowMs) {
    return {
      cardId: card.id,
      deckId: card.deckId,
      state: "new",
      due: nowMs,
      stability: 0,
      difficulty: 0,
      elapsedDays: 0,
      scheduledDays: 0,
      learningSteps: 0,
      reps: 0,
      lapses: 0,
      lastReview: null,
    };
  }

  function pickNextCard(cards, statesMap, dailyTracker, limitsInput, now, dayOpts = {}) {
    const nowMs = normalizeNow(now);
    const limits = normalizeLimits(limitsInput);
    const tracker = normalizeDailyTracker(dailyTracker, nowMs, { ...dayOpts, resetHour: limits.resetHour });
    const map = statesMap instanceof Map ? statesMap : new Map(Object.entries(statesMap || {}));

    if (pickKernel) {
      try {
        const selected = pickKernel(cards, map, nowMs, limits.reviewPerDay > tracker.reviewDone, limits.newPerDay > tracker.newDone);
        if (selected === -1) return null;
        if (Number.isInteger(selected) && selected >= 0 && selected < cards.length) {
          const card = cards[selected];
          const reviewState = map.get(card.id) || newReviewState(card, nowMs);
          const bucket = reviewState.state === "relearning" ? "learning" : reviewState.state;
          return { card, reviewState, bucket };
        }
      } catch {
        pickKernel = undefined;
      }
    }

    const learningList = [];
    const reviewList = [];
    const newList = [];

    for (const card of cards || []) {
      const st = map.get(card.id) || newReviewState(card, nowMs);
      if (st.state === "learning" || st.state === "relearning") {
        if ((Number(st.due) || 0) <= nowMs) learningList.push({ card, reviewState: st });
      } else if (st.state === "review") {
        if ((Number(st.due) || 0) <= nowMs) reviewList.push({ card, reviewState: st });
      } else if (st.state === "new") {
        newList.push({ card, reviewState: st });
      }
    }

    if (learningList.length > 0) {
      learningList.sort((a, b) => (a.reviewState.due || 0) - (b.reviewState.due || 0));
      return { ...learningList[0], bucket: "learning" };
    }

    const reviewRemaining = Math.max(0, limits.reviewPerDay - tracker.reviewDone);
    if (reviewList.length > 0 && reviewRemaining > 0) {
      reviewList.sort((a, b) => (a.reviewState.due || 0) - (b.reviewState.due || 0));
      return { ...reviewList[0], bucket: "review" };
    }

    const newRemaining = Math.max(0, limits.newPerDay - tracker.newDone);
    if (newList.length > 0 && newRemaining > 0) {
      return { ...newList[0], bucket: "new" };
    }

    return null;
  }

  function pushUndoEntry(stack, entry, maxEntries = 20) {
    const list = Array.isArray(stack) ? stack.slice() : [];
    list.push(entry);
    if (list.length > maxEntries) {
      return list.slice(list.length - maxEntries);
    }
    return list;
  }

  function undoLastReview(stack, dailyTracker, now, dayOpts = {}) {
    const list = Array.isArray(stack) ? stack.slice() : [];
    if (list.length === 0) return null;
    const entry = list.pop();
    const tracker = normalizeDailyTracker(dailyTracker, now, dayOpts);
    let nextDailyTracker = tracker;
    if (entry.dayKey === tracker.dayKey) {
      nextDailyTracker = {
        dayKey: tracker.dayKey,
        newDone: Math.max(0, tracker.newDone - (entry.countedAs === "new" ? 1 : 0)),
        reviewDone: Math.max(0, tracker.reviewDone - (entry.countedAs === "review" ? 1 : 0)),
      };
    }
    return {
      entry,
      nextStack: list,
      restoredState: entry.prevState,
      removedLogId: entry.reviewLogId || null,
      nextDailyTracker,
    };
  }

  return {
    DAY_MS,
    DEFAULT_LIMITS,
    RATING_DEFS,
    formatIntervalEs,
    toFsrsCard,
    fromFsrsCard,
    createScheduler,
    getDayKey,
    normalizeDailyTracker,
    recordDailyUsage,
    normalizeLimits,
    getDeckCounts,
    pickNextCard,
    setPickKernel,
    pushUndoEntry,
    undoLastReview,
  };
});
