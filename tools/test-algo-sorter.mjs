#!/usr/bin/env node
/**
 * Pruebas unitarias puras (sin navegador) para la validación por dependencias
 * del widget #m0-algo-sorter (js/algo-sorter-logic.js).
 */

import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const AS = require("../js/algo-sorter-logic.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS UNITARIOS: DEPENDENCIAS #m0-algo-sorter ===");

test("Acepta el orden clásico [1, 2, 3, 4, 5]", () => {
  const r = AS.validateOrder([1, 2, 3, 4, 5]);
  assert.equal(r.ok, true);
});

test("Permite intercambiar pasos 1 y 2: [2, 1, 3, 4, 5]", () => {
  const r = AS.validateOrder([2, 1, 3, 4, 5]);
  assert.equal(r.ok, true);
});

test("Permite hervir antes de poner la bolsita: [1, 3, 2, 4, 5]", () => {
  const r = AS.validateOrder([1, 3, 2, 4, 5]);
  assert.equal(r.ok, true);
});

test("Rechaza 3 antes de 1 y nombra la dependencia rota", () => {
  const r = AS.validateOrder([3, 1, 2, 4, 5]);
  assert.equal(r.ok, false);
  assert.equal(r.stepId, 3);
  assert.equal(r.missingDepId, 1);
  assert.match(r.message, /esperar a que el agua hierva.*necesita que antes ocurra.*llenar el hervidor/i);
});

test("Rechaza 4 antes de 2 y nombra la dependencia rota", () => {
  const r = AS.validateOrder([1, 3, 4, 2, 5]);
  assert.equal(r.ok, false);
  assert.equal(r.stepId, 4);
  assert.equal(r.missingDepId, 2);
  assert.match(r.message, /verter el agua caliente.*necesita que antes ocurra.*colocar la bolsita/i);
});

test("Rechaza 4 antes de 3 y nombra la dependencia rota", () => {
  const r = AS.validateOrder([1, 2, 4, 3, 5]);
  assert.equal(r.ok, false);
  assert.equal(r.stepId, 4);
  assert.equal(r.missingDepId, 3);
  assert.match(r.message, /verter el agua caliente.*necesita que antes ocurra.*esperar a que el agua hierva/i);
});

test("Rechaza 5 antes de 4 y nombra la dependencia rota", () => {
  const r = AS.validateOrder([1, 2, 3, 5, 4]);
  assert.equal(r.ok, false);
  assert.equal(r.stepId, 5);
  assert.equal(r.missingDepId, 4);
  assert.match(r.message, /retirar la bolsita.*necesita que antes ocurra.*verter el agua caliente/i);
});

console.log(`\n✅ ${passed}/${passed} pruebas unitarias de #m0-algo-sorter pasaron.`);
