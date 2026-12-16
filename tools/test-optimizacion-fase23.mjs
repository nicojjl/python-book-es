#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const certamen = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/certamen-final.json"), "utf8"));

console.log("=== TESTS OPTIMIZACIÓN FASE 23 ===");

const sandbox = { window: null, console };
sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/optimizacion-validator.js"), "utf8"), sandbox, { filename: "js/optimizacion-validator.js" });

const v = sandbox.PyBook.optValidator;

// 1. LP con óptimos múltiples: max Z = 60x1 + 30x2, 2x1 + x2 <= 10, x1 + 2x2 <= 8, x >= 0 (Z* = 300 en segmento (4,2)-(5,0))
const lpMult = {
  sense: "max",
  c: [60, 30],
  zOpt: 300,
  constraints: [
    { a: [2, 1], op: "<=", b: 10 },
    { a: [1, 2], op: "<=", b: 8 },
  ],
};
assert.equal(v.validateLPOrMILP(lpMult, [4, 2], 300).status, "optimal");
assert.equal(v.validateLPOrMILP(lpMult, [5, 0], 300).status, "optimal");
assert.equal(v.validateLPOrMILP(lpMult, [4.5, 1], 300).status, "optimal"); // óptimo alternativo en arista
assert.equal(v.validateLPOrMILP(lpMult, [0, 4], 120).status, "feasible_suboptimal"); // casi correcta / subóptima
assert.equal(v.validateLPOrMILP(lpMult, [4, 2], 290).status, "objective_mismatch"); // x correcto, Z mal calculado
assert.equal(v.validateLPOrMILP(lpMult, [6, 0], 360).status, "infeasible"); // no factible
assert.equal(v.validateLPOrMILP(lpMult, [0, 0], 0).status, "feasible_suboptimal"); // respuesta fija [0,0] no acierta óptimo
assert.equal(v.validateLPOrMILP(lpMult, [NaN, 0], 0).status, "invalid_input"); // entrada inválida

// 2. MILP con integralidad
const milp = {
  sense: "max",
  c: [4, 3],
  zOpt: 11,
  integerIndices: [0, 1],
  constraints: [
    { a: [2, 3], op: "<=", b: 9 },
    { a: [3, 1], op: "<=", b: 8 },
  ],
};
assert.equal(v.validateLPOrMILP(milp, [2, 1], 11).status, "optimal");
assert.equal(v.validateLPOrMILP(milp, [2.14, 1.57], 13.27).status, "infeasible"); // viola integralidad
assert.equal(v.validateLPOrMILP(milp, [2, 2], 14).status, "infeasible"); // redondeo infactible

// 3. Flujo en redes (transbordo): balances nodo por nodo y capacidades
const net = {
  nodes: ["O1", "H1", "D1"],
  arcs: [
    { from: "O1", to: "H1", cost: 4, cap: 80 },
    { from: "H1", to: "D1", cost: 3, cap: 80 },
    { from: "O1", to: "D1", cost: 9, cap: 25 },
  ],
  nodeBalances: {
    O1: { op: "=", b: -60 },
    H1: { op: "=", b: 0 },
    D1: { op: "=", b: 60 },
  },
  zOpt: 420,
};
assert.equal(v.validateNetworkFlow(net, { "O1->H1": 60, "H1->D1": 60, "O1->D1": 0 }, 420).status, "optimal");
assert.equal(v.validateNetworkFlow(net, { "O1->H1": 40, "H1->D1": 40, "O1->D1": 20 }, 460).status, "feasible_suboptimal");
assert.equal(v.validateNetworkFlow(net, { "O1->H1": 60, "H1->D1": 50, "O1->D1": 0 }, 390).status, "infeasible"); // rompe balance en H1 y D1
assert.equal(v.validateNetworkFlow(net, { "O1->H1": 0, "H1->D1": 0, "O1->D1": 0 }, 0).status, "infeasible"); // respuesta fija 0

// 4. TSP: ciclo único vs. subciclos desconectados
const tsp = {
  dist: [
    [0, 2, 9, 3],
    [2, 0, 4, 8],
    [9, 4, 0, 2],
    [3, 8, 2, 0],
  ],
  zOpt: 11,
};
assert.equal(v.validateTSPTour(tsp, [0, 1, 2, 3, 0], 11).status, "optimal");
assert.equal(v.validateTSPTour(tsp, [0, 3, 2, 1, 0], 11).status, "optimal"); // tour inverso equivalente
assert.equal(v.validateTSPTour(tsp, [[0, 1], [1, 0], [2, 3], [3, 2]], 8).status, "subtour_detected"); // subciclos rechazados

// 5. Justificaciones abiertas y rechazo de respuestas fijas/relleno
const prob1 = certamen.versions.A.problemas[0];
assert.equal(v.evaluateOpenJustification(prob1, "aaaaaaaaaaaaaaaaaaaaaaaa").accepted, false);
assert.equal(v.evaluateOpenJustification(prob1, "123456789012345678901234").accepted, false);
assert.equal(v.evaluateOpenJustification(prob1, "ok ok ok ok ok ok ok").accepted, false);
const goodJust = v.evaluateOpenJustification(prob1, "Se requiere variable binaria porque el costo fijo de encendido es discontinuo en cero y la implicación y_2 <= y_1 obliga a encender G1.");
assert.equal(goodJust.accepted, true);
assert.equal(goodJust.points, undefined);
assert.ok(Array.isArray(goodJust.rubric) && goodJust.solucionComentada.length > 0);

console.log("  ✅ Validador matemático (óptimos alternativos, flujos, TSP sin subciclos, antitrampa y rúbrica) verificado");
