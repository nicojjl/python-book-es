#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loadAllBookData } from "./load-book.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { exercises } = loadAllBookData(ROOT);
const judgeSrc = fs.readFileSync(path.join(ROOT, "js/judge.js"), "utf8");

console.log("=== TESTS UNITARIOS FASE 3 (PROBLEM SETS HARVARD CS50P) ===");

const PSET_IDS = [
  "ej-pset-m9",
  "ej-pset-m12",
  "ej-pset-m13",
  "ej-pset-m14",
  "ej-pset-m16",
  "ej-pset-portafolio",
];

for (const id of PSET_IDS) {
  const ex = exercises[id];
  assert.ok(ex, `Falta el Problem Set ${id}`);
  assert.equal(ex.level, 3, `${id} debe ser nivel 3 (Reto)`);
  assert.equal(ex.pset, true, `${id} debe tener pset: true`);
  assert.ok(Array.isArray(ex.designSteps) && ex.designSteps.length >= 3, `${id} debe incluir guía designSteps de >= 3 pasos`);
  assert.ok(Array.isArray(ex.tests) && ex.tests.length >= 10, `${id} debe tener >= 10 casos de prueba (tiene ${(ex.tests || []).length})`);
  const hidden = ex.tests.filter((t) => t && t.hidden).length;
  assert.ok(hidden >= 5, `${id} debe incluir >= 5 casos ocultos (tiene ${hidden})`);
}
console.log(`  ✅ ${PSET_IDS.length}/${PSET_IDS.length} Problem Sets verificados (Nivel 3, >= 10 tests, >= 5 ocultos, guía de diseño)`);

assert.match(judgeSrc, /pset-badge/, "judge.js debe renderizar .pset-badge");
assert.match(judgeSrc, /design-guide-box/, "judge.js debe renderizar .design-guide-box");
assert.match(judgeSrc, /judge-hidden-tag/, "judge.js debe etiquetar casos ocultos con .judge-hidden-tag");
console.log("  ✅ Contratos visuales y pedagógicos verificados en js/judge.js");

console.log("\n✅ test:fase3 OK.");
