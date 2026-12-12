import assert from "node:assert/strict";
import access from "../js/certamen-access.js";

const lessons = [
  { id: "m1-l1", title: "Variables", exercises: [{ id: "e1", title: "Ejercicio" }] },
  { id: "m1-l2", title: "Cadenas", exercises: [{ id: "e2", title: "Ejercicio 2" }] },
];

// 1. Cero lecciones completadas: solo lecciones en checklist, sin ejercicios, y canStart sigue habilitado
const zeroInput = { lessons, completed: new Set(), solved: new Set(), attempts: [] };
const zeroState = access.getAccess(zeroInput);
assert.equal(zeroState.checklist.length, 2);
assert.equal(zeroState.checklist.some(item => "exerciseId" in item), false);
assert.equal(zeroState.doneCount, 0);
assert.equal(zeroState.totalCount, 2);
assert.equal(zeroState.missing.length, 2);
assert.equal(zeroState.canStart, true);

// 2. Algunas lecciones pendientes
const partialInput = { lessons, completed: new Set(["m1-l1"]), solved: new Set(), attempts: [] };
const partialState = access.getAccess(partialInput);
assert.equal(partialState.doneCount, 1);
assert.equal(partialState.missing.length, 1);
assert.equal(partialState.missing[0].chapterId, "m1-l2");
assert.equal(partialState.canStart, true);

// 3. Todas las lecciones completadas (sin exigir ejercicios resueltos)
const fullInput = { lessons, completed: new Set(["m1-l1", "m1-l2"]), solved: new Set(), attempts: [] };
const fullState = access.getAccess(fullInput);
assert.equal(fullState.doneCount, 2);
assert.equal(fullState.missing.length, 0);
assert.equal(fullState.canStart, true);

// 4. Intento en curso
assert.equal(access.getAccess({ ...fullInput, attempts: [{ estado: "en_curso" }] }).canStart, false);

// 5. Tres oportunidades agotadas y aprobación con > 55 aunque falten lecciones
const failedAttempts = Array.from({ length: 3 }, () => ({ estado: "entregado", total: 55 }));
assert.equal(access.scoreLabel(49.99), "No aprobado");
assert.equal(access.scoreLabel(50), "Repechaje");
assert.equal(access.scoreLabel(55), "Repechaje");
assert.equal(access.scoreLabel(55.01), "Aprobado");
assert.equal(access.scoreLabel(95), "Excelente");
assert.equal(access.scoreLabel(100), "Puntaje perfecto");
const exhaustedState = access.getAccess({ ...zeroInput, attempts: failedAttempts });
assert.equal(exhaustedState.available, 0);
assert.equal(exhaustedState.canStart, false);
assert.equal(exhaustedState.passed, false);

const passedWithPending = [...failedAttempts.slice(0, 2), { estado: "entregado", total: 56 }];
const passedState = access.getAccess({ ...zeroInput, attempts: passedWithPending });
assert.equal(passedState.passed, true);
assert.equal(passedState.missing.length, 2);

console.log("✅ test-certamen-access OK.");
