#!/usr/bin/env node
/**
 * Pruebas unitarias con reloj fijo para ingles/js/anki-scheduler.js (Fase 2):
 * - Tarjeta nueva (4 calificaciones: Otra vez, Difícil, Bien, Fácil + intervalos visibles)
 * - Fallo (Otra vez en tarjeta en repaso → relearning, lapses +1)
 * - Tarjeta vencida (due en el pasado → elapsedDays y reprogramación coherente)
 * - Cambio de día (límites diarios de nuevas y repasos se agotan y se reinician al día siguiente)
 * - Deshacer la última respuesta (restaura estado previo y cuota diaria)
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const schedMod = require("../js/anki-scheduler.js");

const T0 = Date.UTC(2026, 11, 14, 12, 0, 0); // 2026-12-14 12:00 UTC
const DAY_MS = schedMod.DAY_MS;
const scheduler = schedMod.createScheduler();

console.log("=== TESTS ANKI-SCHEDULER (FASE 2 · FSRS CON RELOJ FIJO) ===");

// 1. Tarjeta nueva: 4 botones e intervalos visibles
const newCardState = {
  cardId: "card:a1:c1:0",
  deckId: "deck:a1",
  state: "new",
  due: T0,
  stability: 0,
  difficulty: 0,
  elapsedDays: 0,
  scheduledDays: 0,
  learningSteps: 0,
  reps: 0,
  lapses: 0,
  lastReview: null,
};

const previews = scheduler.previewRatings(newCardState, T0);
assert.equal(previews.length, 4);
assert.deepEqual(
  previews.map((p) => p.label),
  ["Otra vez", "Difícil", "Bien", "Fácil"]
);
assert.ok(previews.every((p) => typeof p.intervalLabel === "string" && p.intervalLabel.length > 0));
assert.ok(previews[0].nextDue <= previews[1].nextDue);
assert.ok(previews[1].nextDue <= previews[2].nextDue);
assert.ok(previews[2].nextDue <= previews[3].nextDue);

const goodRes = scheduler.rateCard(newCardState, 3, T0, 1);
assert.equal(goodRes.countedAs, "new");
assert.equal(goodRes.nextState.reps, 1);
assert.equal(goodRes.nextState.lapses, 0);
assert.ok(["learning", "review"].includes(goodRes.nextState.state));
assert.ok(goodRes.nextState.due > T0);
console.log("  ✅ Tarjeta nueva: 4 botones, intervalos visibles y transición FSRS correcta");

// 2. Fallo (Otra vez en tarjeta en estado review → relearning y lapses + 1)
const reviewCardState = {
  cardId: "card:a1:c2:0",
  deckId: "deck:a1",
  state: "review",
  due: T0,
  stability: 8.5,
  difficulty: 4.8,
  elapsedDays: 5,
  scheduledDays: 5,
  learningSteps: 0,
  reps: 4,
  lapses: 0,
  lastReview: T0 - 5 * DAY_MS,
};

const failRes = scheduler.rateCard(reviewCardState, 1, T0, 2);
assert.equal(failRes.countedAs, "review");
assert.equal(failRes.nextState.state, "relearning");
assert.equal(failRes.nextState.lapses, 1);
assert.equal(failRes.nextState.reps, 5);
assert.ok(failRes.nextState.due < T0 + DAY_MS);
console.log("  ✅ Fallo en repaso: pasa a relearning, suma lapse y programa intervalo corto");

// 3. Tarjeta vencida (due hace 10 días)
const overdueState = {
  cardId: "card:a1:c3:0",
  deckId: "deck:a1",
  state: "review",
  due: T0 - 10 * DAY_MS,
  stability: 6.0,
  difficulty: 5.0,
  elapsedDays: 6,
  scheduledDays: 6,
  learningSteps: 0,
  reps: 3,
  lapses: 0,
  lastReview: T0 - 16 * DAY_MS,
};
const overdueRes = scheduler.rateCard(overdueState, 3, T0, 3);
assert.equal(overdueRes.nextState.state, "review");
assert.ok(overdueRes.nextState.scheduledDays > 16);
assert.ok(overdueRes.nextState.stability > overdueState.stability);
assert.ok(overdueRes.nextState.due > T0 + 6 * DAY_MS);
console.log("  ✅ Tarjeta vencida: calcula elapsedDays reales y reprograma hacia el futuro");

// 4. Límites diarios y cambio de día con reloj fijo
const cards = [
  { id: "c1", deckId: "deck:a1" },
  { id: "c2", deckId: "deck:a1" },
  { id: "c3", deckId: "deck:a1" },
];
const statesMap = new Map([
  ["c1", { cardId: "c1", deckId: "deck:a1", state: "new", due: T0, reps: 0, lapses: 0 }],
  ["c2", { cardId: "c2", deckId: "deck:a1", state: "new", due: T0, reps: 0, lapses: 0 }],
  ["c3", { cardId: "c3", deckId: "deck:a1", state: "review", due: T0 - DAY_MS, stability: 4, difficulty: 5, reps: 2, lapses: 0, lastReview: T0 - 4 * DAY_MS }],
]);
const limits = { newPerDay: 1, reviewPerDay: 1, resetHour: 4 };
let tracker = schedMod.normalizeDailyTracker(null, T0, limits);

// Primero debe salir la tarjeta en repaso vencida (c3)
let nextPick = schedMod.pickNextCard(cards, statesMap, tracker, limits, T0);
assert.equal(nextPick.card.id, "c3");
assert.equal(nextPick.bucket, "review");
const r1 = scheduler.rateCard(nextPick.reviewState, 3, T0, 1);
statesMap.set("c3", r1.nextState);
tracker = schedMod.recordDailyUsage(tracker, r1.countedAs, T0, limits);

// Luego debe salir 1 nueva (c1)
nextPick = schedMod.pickNextCard(cards, statesMap, tracker, limits, T0);
assert.equal(nextPick.card.id, "c1");
assert.equal(nextPick.bucket, "new");
const r2 = scheduler.rateCard(nextPick.reviewState, 4, T0, 2); // Fácil -> pasa a review futuro
statesMap.set("c1", r2.nextState);
tracker = schedMod.recordDailyUsage(tracker, r2.countedAs, T0, limits);

// Se alcanzó el límite de 1 nueva/día -> c2 NO debe aparecer hoy
const countsEndDay1 = schedMod.getDeckCounts(cards, statesMap, tracker, limits, T0);
assert.equal(countsEndDay1.newRemainingToday, 0);
assert.equal(countsEndDay1.totalAvailable, 0);
assert.equal(schedMod.pickNextCard(cards, statesMap, tracker, limits, T0), null);

// Cambio de día (+24h): se reinicia el límite diario y aparece c2
const T1 = T0 + DAY_MS;
const countsDay2 = schedMod.getDeckCounts(cards, statesMap, tracker, limits, T1);
assert.equal(countsDay2.newRemainingToday, 1);
assert.equal(countsDay2.newAvailable, 1);
const pickDay2 = schedMod.pickNextCard(cards, statesMap, tracker, limits, T1);
assert.equal(pickDay2.card.id, "c2");
console.log("  ✅ Límites diarios bloquean exceso en el día y se reinician al cambiar de día");

// 5. Deshacer la última respuesta (restaura estado previo y cuota diaria)
let undoStack = [];
undoStack = schedMod.pushUndoEntry(undoStack, {
  cardId: "c1",
  deckId: "deck:a1",
  prevState: r2.prevState,
  reviewLogId: r2.reviewLog.id,
  countedAs: r2.countedAs,
  dayKey: tracker.dayKey,
});

const undone = schedMod.undoLastReview(undoStack, tracker, T0, limits);
assert.ok(undone);
assert.equal(undone.restoredState.state, "new");
assert.equal(undone.restoredState.reps, 0);
assert.equal(undone.removedLogId, r2.reviewLog.id);
assert.equal(undone.nextDailyTracker.newDone, 0);
assert.equal(undone.nextStack.length, 0);
console.log("  ✅ Deshacer restaura exactamente el estado previo, logId y cuota diaria");

console.log("✅ test-anki-scheduler OK (todas las pruebas pasaron).");
