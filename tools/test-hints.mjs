#!/usr/bin/env node
/**
 * Pruebas unitarias puras (sin navegador) para la lógica de pistas,
 * desbloqueo de solución y niveles en js/hints-logic.js.
 */

import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const HL = require("../js/hints-logic.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS UNITARIOS: SISTEMA DE PISTAS Y NIVELES ===");

test("Normaliza pistas antiguas y estructuradas en orden", () => {
  const input = ["Primera", { level: 2, text: "Usa <code>with</code>." }, null, {}];
  assert.deepEqual(HL.normalizeHints(input), ["Primera", "Usa <code>with</code>."]);
});

test("Claves de localStorage están versionadas", () => {
  assert.equal(HL.STORAGE_HINTS_USED, "pybook_hints_used_v1");
  assert.equal(HL.STORAGE_FAILED_ATTEMPTS, "pybook_attempts_v1");
});

test("Niveles 1, 2 y 3 devuelven estrellas y etiquetas correctas", () => {
  assert.deepEqual(HL.getLevelBadge(1), { stars: "★", label: "Guiado" });
  assert.deepEqual(HL.getLevelBadge(2), { stars: "★★", label: "Aplicado" });
  assert.deepEqual(HL.getLevelBadge(3), { stars: "★★★", label: "Reto" });
  assert.equal(HL.getLevelBadge(null), null);
  assert.equal(HL.getLevelBadge(99), null);
});

test("revealNextHint avanza de 1 en 1 y no supera el total de pistas", () => {
  let state = {};
  let r = HL.revealNextHint(state, "ej-m1-1-1", 3);
  assert.equal(r.revealedCount, 1);
  assert.equal(r.hasMore, true);
  state = r.nextState;

  r = HL.revealNextHint(state, "ej-m1-1-1", 3);
  assert.equal(r.revealedCount, 2);
  assert.equal(r.hasMore, true);
  state = r.nextState;

  r = HL.revealNextHint(state, "ej-m1-1-1", 3);
  assert.equal(r.revealedCount, 3);
  assert.equal(r.hasMore, false);
  state = r.nextState;

  // Llamada extra no debe pasar de 3
  r = HL.revealNextHint(state, "ej-m1-1-1", 3);
  assert.equal(r.revealedCount, 3);
  assert.equal(r.hasMore, false);
});

test("Ejercicios legacy sin pistas (totalHints = 0) desbloquean solución inmediatamente", () => {
  const st = HL.canUnlockSolution({ hintsUsed: 0, totalHints: 0, failedAttempts: 0 });
  assert.equal(st.unlocked, true);
  assert.equal(st.reason, "legacy");
});

test("Solución permanece bloqueada con < 3 intentos fallidos y < todas las pistas", () => {
  const st = HL.canUnlockSolution({ hintsUsed: 2, totalHints: 3, failedAttempts: 2 });
  assert.equal(st.unlocked, false);
  assert.equal(st.reason, "locked");
  assert.equal(st.remainingAttempts, 1);
  assert.equal(st.remainingHints, 1);
  assert.match(HL.getUnlockMessage(st), /desbloquear la solución oficial/);
});

test("Solución se desbloquea tras >= 3 intentos fallidos aunque no haya pedido pistas", () => {
  let attempts = {};
  attempts = HL.recordFailedAttempt(attempts, "ej-m1-1-2").nextState;
  attempts = HL.recordFailedAttempt(attempts, "ej-m1-1-2").nextState;
  assert.equal(
    HL.canUnlockSolution({ hintsUsed: 0, totalHints: 3, failedAttempts: attempts["ej-m1-1-2"] }).unlocked,
    false
  );
  attempts = HL.recordFailedAttempt(attempts, "ej-m1-1-2").nextState;
  const st = HL.canUnlockSolution({ hintsUsed: 0, totalHints: 3, failedAttempts: attempts["ej-m1-1-2"] });
  assert.equal(st.unlocked, true);
  assert.equal(st.reason, "attempts");
  assert.match(HL.getUnlockMessage(st), /Buen esfuerzo/);
});

test("Solución se desbloquea tras ver todas las pistas incluso con 0 intentos fallidos", () => {
  const st = HL.canUnlockSolution({ hintsUsed: 3, totalHints: 3, failedAttempts: 0 });
  assert.equal(st.unlocked, true);
  assert.equal(st.reason, "all_hints");
});

console.log(`\n✅ ${passed}/${passed} pruebas unitarias de pistas pasaron.`);
