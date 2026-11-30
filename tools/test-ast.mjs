#!/usr/bin/env node
/**
 * Pruebas unitarias puras para el analizador AST real (AST_ANALYZER_PY en js/pyodide.worker.js),
 * verificando requireNumericAdd y el rechazo de concatenación de strings en ej-m0-1-3 y ej-m1-1-2.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const workerJs = fs.readFileSync(path.join(ROOT, "js/pyodide.worker.js"), "utf8");
const astMatch = workerJs.match(/const\s+AST_ANALYZER_PY\s*=\s*`([\s\S]*?)`;/);
assert.ok(astMatch, "No se pudo extraer AST_ANALYZER_PY de js/pyodide.worker.js");
const AST_PY = astMatch[1];

const sb = { window: {} };
sb.window = sb;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data/exercises.js"), "utf8"), sb);
const exercises = sb.BOOK_EXERCISES;

function runAst(code, checks) {
  const py = `${AST_PY}\nimport json\nprint(_analyze(${JSON.stringify(code)}, ${JSON.stringify(JSON.stringify(checks))}))`;
  const proc = spawnSync("python3", ["-c", py], { encoding: "utf8" });
  assert.equal(proc.status, 0, proc.stderr);
  return JSON.parse(proc.stdout);
}

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS UNITARIOS: AST requireNumericAdd ===");

test("requireNumericAdd acepta suma de dos constantes numéricas (1500 + 900)", () => {
  const res = runAst('print("Total:", 1500 + 900)', [{ requireNumericAdd: true, message: "Suma numérica" }]);
  assert.equal(res[0].ok, true);
});

test("requireNumericAdd rechaza concatenación de strings ('Total: ' + '2400')", () => {
  const res = runAst('print("Total a pagar: " + "2400")', [{ requireNumericAdd: true, message: "Suma numérica" }]);
  assert.equal(res[0].ok, false);
});

test("requireNumericAdd rechaza suma de booleanos (True + True)", () => {
  const res = runAst("print(True + True)", [{ requireNumericAdd: true, message: "Suma numérica" }]);
  assert.equal(res[0].ok, false);
});

test("ej-m0-1-3 rechaza print('Total a pagar: ' + '2400') y aprueba solución oficial", () => {
  const ex = exercises["ej-m0-1-3"];
  const cheat = 'print("Verdulería El Puerto")\nprint("Paltas y tomates")\nprint("Total a pagar: " + "2400")';
  const rCheat = runAst(cheat, ex.astChecks);
  assert.equal(rCheat.every((x) => x.ok), false);

  const rSol = runAst(ex.solution, ex.astChecks);
  assert.equal(rSol.every((x) => x.ok), true);
});

test("ej-m1-1-2 rechaza print('Total a pagar: ' + '1500') y aprueba solución oficial", () => {
  const ex = exercises["ej-m1-1-2"];
  const cheat = 'print("=== Almacén La Esquina ===")\nprint("Producto:", "Pan amasado")\nprint("Total a pagar: " + "1500")';
  const rCheat = runAst(cheat, ex.astChecks);
  assert.equal(rCheat.every((x) => x.ok), false);

  const rSol = runAst(ex.solution, ex.astChecks);
  assert.equal(rSol.every((x) => x.ok), true);
});

console.log(`\n✅ ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M1 ej-2-1 rechaza print directo hardcodeado y aprueba solución oficial", () => {
  const ex = exercises["ej-2-1"];
  assert.equal(runAst('print("Biblioteca abierta hasta las 20:00")', ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true);
});

test("M1 ej-2-8 rechaza 12 precalculado y concatenación '1' + '2', y aprueba solución oficial", () => {
  const ex = exercises["ej-2-8"];
  assert.equal(runAst("print(12)\nprint(12)\nprint(12)\nprint(12)", ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst('print("1" + "2")\nprint(20 - 8)\nprint(3 * 4)\nprint(25 // 2)', ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true);
});

test("M1 ej-suma-input rechaza 4000/4760 precalculados y aprueba solución oficial", () => {
  const ex = exercises["ej-suma-input"];
  assert.equal(runAst('print("Subtotal: 4000 | Total: 4760")', ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true);
});

test("M1 ej-2-10, ej-m1-5-2, ej-2-11 y ej-m1-6-2 rechazan salidas hardcodeadas y aprueban soluciones oficiales", () => {
  for (const [id, cheat] of [
    ["ej-2-10", 'print("20 °C equivalen a 68.0 °F")'],
    ["ej-m1-5-2", 'print("Precio final: 8500.0")'],
    ["ej-2-11", 'print("Total por 3 entradas: 13500")'],
    ["ej-m1-6-2", 'print("Tarifa total del viaje: 2050")']
  ]) {
    const ex = exercises[id];
    assert.equal(runAst(cheat, ex.astChecks).every((x) => x.ok), false, `${id} debería rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debería aprobar solución`);
  }
});

console.log(`\n✅ Total actualizado: ${passed}/${passed} pruebas unitarias de AST pasaron.`);
