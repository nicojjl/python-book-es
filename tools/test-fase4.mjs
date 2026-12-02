#!/usr/bin/env node
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
import { loadAllBookData } from "./load-book.mjs";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { exercises } = loadAllBookData(ROOT);
const backup = require(path.join(ROOT, "js/backup.js"));

console.log("=== TESTS UNITARIOS FASE 4 (10 PROBLEM SETS + CERTIFICADO SVG) ===");

const ALL_10_PSETS = [
  "ej-pset-m9",
  "ej-pset-m12",
  "ej-pset-m13",
  "ej-pset-m14",
  "ej-pset-m16",
  "ej-pset-portafolio",
  "ej-pset-mdb",
  "ej-pset-mauto",
  "ej-pset-mweb",
  "ej-pset-mdatos",
];

for (const id of ALL_10_PSETS) {
  const ex = exercises[id];
  assert.ok(ex, `Falta Problem Set ${id}`);
  assert.equal(ex.level, 3, `${id} debe ser nivel 3`);
  assert.equal(ex.pset, true, `${id} debe tener pset: true`);
  assert.ok(Array.isArray(ex.designSteps) && ex.designSteps.length >= 3, `${id} requiere >= 3 designSteps`);
  assert.ok(Array.isArray(ex.tests) && ex.tests.length >= 10, `${id} requiere >= 10 tests`);
  const hid = ex.tests.filter((t) => t && t.hidden).length;
  assert.ok(hid >= 5, `${id} requiere >= 5 casos ocultos (tiene ${hid})`);
}
console.log("  ✅ 10/10 Problem Sets verificados (núcleo, portafolio y las 4 rutas opcionales)");

const svg = backup.buildCertificateSvg({
  studentName: "Nicolás <Silva>",
  completedCount: 165,
  totalChapters: 165,
  solvedCount: 376,
  totalExercises: 376,
  psetSolvedCount: 10,
  totalPsets: 10,
  dateStr: "2026-12-01",
});
assert.ok(svg.includes("<svg") && svg.includes("</svg>"), "Debe generar SVG válido");
assert.ok(svg.includes("Nicolás &lt;Silva&gt;"), "Debe escapar caracteres HTML/XML en el nombre");
assert.ok(svg.includes("10/10"), "Debe mostrar 10/10 Problem Sets");
assert.ok(/PYBOOK-[0-9A-F]{4}-[0-9A-F]{4}/.test(svg), "Debe incluir código verificable determinista");
console.log("  ✅ Generador de certificado SVG verificable y escapado XML probado");

console.log("\n✅ test:fase4 OK.");
