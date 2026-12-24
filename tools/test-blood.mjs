import assert from "node:assert/strict";
import fs from "node:fs";
import { createOptimizationKernels } from "../blood/optimizacion/kernels.mjs";

const binary = fs.readFileSync(new URL("../assets/optimizacion-blood.wasm", import.meta.url));
const module = new WebAssembly.Module(binary);
assert.deepEqual(WebAssembly.Module.imports(module), []);
const kernels = createOptimizationKernels(new WebAssembly.Instance(module));
const reference = (rows, point) => rows.map(row => row.reduce((sum, value, i) => sum + value * point[i], 0));

assert.deepEqual(kernels.matrixProducts([[2, 1], [1, 2]], [4, 2]), [10, 8]);
assert.deepEqual(kernels.matrixProducts([], [4, 2]), []);
assert.throws(() => kernels.matrixProducts([[1]], [4, 2]), RangeError);
let seed = 42;
const next = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return (seed % 2001 - 1000) / 8;
};
for (let count = 0; count < 1000; count++) {
  const width = count % 20 + 1;
  const height = count % 101;
  const point = Array.from({ length: width }, next);
  const rows = Array.from({ length: height }, () => Array.from({ length: width }, next));
  assert.deepEqual(kernels.matrixProducts(rows, point), reference(rows, point));
}
console.log("Blood/WASM: 1000 matrices verificadas contra JavaScript.");

const { createSpeakingKernel } = await import("../ingles/js/speaking-blood.mjs");
const { default: speaking } = await import("../ingles/js/speaking-score.js");
const speakingModule = new WebAssembly.Module(fs.readFileSync(new URL("../ingles/assets/speaking-blood.wasm", import.meta.url)));
assert.deepEqual(WebAssembly.Module.imports(speakingModule), []);
const distance = createSpeakingKernel(new WebAssembly.Instance(speakingModule));
const samples = ["", "kitten", "sitting", "hello", "café", "😀", "a\u0301", "a".repeat(256)];
for (const a of samples) {
  for (const b of samples) assert.equal(distance(a, b), speaking.editDistance(a, b));
}
for (let i = 0; i < 2000; i++) {
  const word = (length) => Array.from({ length }, () => String.fromCharCode(97 + Math.abs(next() * 8) % 26)).join("");
  const a = word(i % 45);
  const b = word(i % 32);
  assert.equal(distance(a, b), speaking.editDistance(a, b));
}
const before = speaking.scoreUtterance("I am going to the shop", { transcript: "I am goin to the shop", confidence: 0.8 });
speaking.setDistanceKernel(distance);
assert.deepEqual(speaking.scoreUtterance("I am going to the shop", { transcript: "I am goin to the shop", confidence: 0.8 }), before);
assert.equal(speaking.editDistance("a".repeat(257), "a"), 256);
speaking.setDistanceKernel(() => { throw Error("fallo de WASM"); });
assert.equal(speaking.editDistance("kitten", "sitting"), 3);
console.log("Blood/Speaking: 2064 pares, paridad de la evaluación y recuperación.");

const { gunzipSync } = await import("node:zlib");
const { normalizeSearchText, prepareSearchIndex } = await import("../js/search.worker.mjs");
const { createSearchKernel } = await import("../blood/buscador/kernels.mjs");
const searchModule = new WebAssembly.Module(fs.readFileSync(new URL("../assets/search-blood.wasm", import.meta.url)));
assert.deepEqual(WebAssembly.Module.imports(searchModule), []);
const packedIndex = JSON.parse(fs.readFileSync(new URL("../data/search-index.json", import.meta.url)));
const index = prepareSearchIndex(JSON.parse(gunzipSync(Buffer.from(packedIndex.gzip, "base64"))));
const rank = createSearchKernel(new WebAssembly.Instance(searchModule), index);
const queries = ["python", "lista", "optimización", "the", "gramática", "simplex", "xxxxxxx", "matriz", "error", "transporte", "a", "é", "😀"];
for (let i = 0; i < 100; i++) {
  const text = index[i % index.length].bodyKey;
  const start = Math.floor(text.length / 2);
  queries.push(text.slice(start, start + 4));
}
for (const raw of queries) {
  const query = normalizeSearchText(raw);
  if (!query) continue;
  const expected = index.map(row => row.titleKey.includes(query) ? 0
    : row.headingKeys.some(heading => heading.includes(query)) ? 1
    : row.bodyKey.includes(query) ? 2 : 3);
  assert.deepEqual(Array.from(rank(query)), expected);
}
assert.equal(rank(""), null);
assert.equal(rank("x".repeat(257)), null);
console.log("Blood/buscador: paridad de ranking en 113 consultas sobre el catálogo.");

function enumerate(model) {
  const constraints = model.A.map((row, i) => [...row, model.b[i]]);
  constraints.push([-1, 0, 0], [0, -1, 0]);
  let best = Infinity;
  for (let i = 0; i < constraints.length; i++) {
    const [a, b, r] = constraints[i];
    for (const [d, e, s] of constraints.slice(i + 1)) {
      const det = a * e - d * b;
      if (!det) continue;
      const x = (r * e - b * s) / det;
      const y = (a * s - r * d) / det;
      if (constraints.every(([p, q, t]) => p * x + q * y <= t + 1e-7)) {
        best = Math.min(best, model.c[0] * x + model.c[1] * y);
      }
    }
  }
  return best;
}
const smallLP = { c: [-60, -50], A: [[2, 1], [1, 2]], b: [16, 14], integralidad: [0, 0] };
assert.deepEqual(kernels.solveLinear2(smallLP).x, [6, 4]);
for (const model of [
  { ...smallLP, integralidad: [1, 0] },
  { ...smallLP, b: [-1, 14] },
  { ...smallLP, A: [[1, 0], [2, 0]] },
  { ...smallLP, c: [-0.5, 1] },
]) assert.equal(kernels.solveLinear2(model), null);
for (let i = 0; i < 1000; i++) {
  const positive = () => Math.abs(next() * 8) % 31;
  const A = [[1, 0], [0, 1], ...Array.from({ length: i % 8 }, () => [positive(), positive()])];
  const model = { c: [positive() - 15, positive() - 15], A, b: A.map(() => positive()), integralidad: [0, 0] };
  const solved = kernels.solveLinear2(model);
  assert.ok(solved, JSON.stringify(model));
  assert.ok(Math.abs(solved.value - enumerate(model)) < 1e-7, JSON.stringify(model));
}
console.log("Blood/PL2: 1000 instancias comparadas, y casos reservados para HiGHS.");

const integerExample = { c: [-4, -3], A: [[2, 3], [3, 1]], b: [9, 8], integralidad: [1, 1] };
assert.deepEqual(kernels.solveInteger2(integerExample).x, [2, 1]);
assert.equal(kernels.solveInteger2({ ...integerExample, integralidad: [0, 1] }), null);
for (let i = 0; i < 500; i++) {
  const random = () => Math.abs(next() * 8) % 15;
  const A = [[1, 0], [0, 1], ...Array.from({ length: i % 6 }, () => [random(), random()])];
  const model = { c: [random() - 7, random() - 7], A, b: A.map(() => random()), integralidad: [1, 1] };
  let expected = Infinity;
  for (let x = 0; x <= model.b[0]; x++) for (let y = 0; y <= model.b[1]; y++) {
    if (A.every(([a, b], j) => a * x + b * y <= model.b[j])) expected = Math.min(expected, model.c[0] * x + model.c[1] * y);
  }
  assert.equal(kernels.solveInteger2(model)?.value, expected, JSON.stringify(model));
}
console.log("Blood/PLE2: 500 instancias comparadas con búsqueda exhaustiva.");

const { createAnkiKernel } = await import("../ingles/js/anki-blood.mjs");
const { default: scheduler } = await import("../ingles/js/anki-scheduler.js");
const ankiModule = new WebAssembly.Module(fs.readFileSync(new URL("../ingles/assets/anki-blood.wasm", import.meta.url)));
assert.deepEqual(WebAssembly.Module.imports(ankiModule), []);
const pick = createAnkiKernel(new WebAssembly.Instance(ankiModule));
const now = Date.UTC(2026, 11, 23, 12);
const stateTypes = ["new", "learning", "relearning", "review", "suspended"];
for (let trial = 0; trial < 500; trial++) {
  const cards = Array.from({ length: trial % 80 }, (_, i) => ({ id: String(i), deckId: "deck" }));
  const states = new Map();
  for (const card of cards) {
    const random = Math.abs(next() * 8);
    if (random % 7) states.set(card.id, { state: stateTypes[random % stateTypes.length], due: now + random % 7 - 3 });
  }
  const limits = { newPerDay: trial % 2, reviewPerDay: trial % 3 };
  scheduler.setPickKernel(undefined);
  const expected = scheduler.pickNextCard(cards, states, null, limits, now);
  scheduler.setPickKernel(pick);
  assert.deepEqual(scheduler.pickNextCard(cards, states, null, limits, now), expected);
}
scheduler.setPickKernel(undefined);
console.log("Blood/Anki: 500 mazos, prioridades, empates y límites comprobados.");

const { default: grade } = await import("../js/certamen-grade.js");
const { default: access } = await import("../js/certamen-access.js");
const certModule = new WebAssembly.Module(fs.readFileSync(new URL("../assets/certamen-blood.wasm", import.meta.url)));
assert.deepEqual(WebAssembly.Module.imports(certModule), []);
const certificate = new WebAssembly.Instance(certModule).exports;
certificate.__wasm_call_ctors?.();
let checked = 0;
for (let normal = 1; normal <= 8; normal++) for (let edge = 1; edge <= 8; edge++) {
  for (let passNormal = 0; passNormal <= normal; passNormal++) for (let passEdge = 0; passEdge <= edge; passEdge++) {
    const testsOcultos = [
      ...Array.from({ length: normal }, (_, i) => ({ tipo: "normal", inputs: [i < passNormal ? "yes" : "no"], expectedOutput: "yes" })),
      ...Array.from({ length: edge }, (_, i) => ({ tipo: "borde", inputs: [i < passEdge ? "yes" : "no"], expectedOutput: "yes" })),
    ];
    const score = await grade.gradeProblem({ testsOcultos }, "", async (_, [answer]) => ({ ok: true, output: answer }));
    assert.equal(certificate.grade_counts(normal, passNormal, edge, passEdge, 0), score);
    if (passNormal < normal || passEdge < edge) {
      testsOcultos.find(item => item.inputs[0] === "no").obligatorio = true;
      const mandatory = await grade.gradeProblem({ testsOcultos }, "", async (_, [answer]) => ({ ok: true, output: answer }));
      assert.equal(certificate.grade_counts(normal, passNormal, edge, passEdge, 1), mandatory);
    }
    checked++;
  }
}
const labels = ["No aprobado", "Repechaje", "Aprobado", "Excelente", "Puntaje perfecto"];
for (const score of Array.from({ length: 10001 }, (_, i) => i / 100)) {
  assert.equal(labels[certificate.score_category(score)], access.scoreLabel(score));
}
console.log(`Blood/certámenes: ${checked} combinaciones de pruebas y 10.001 puntajes de acceso contrastados.`);

function assignmentReference(costs, row = 0, used = new Set()) {
  if (row === costs.length) return 0;
  let best = Infinity;
  for (const [col, cost] of costs[row].entries()) {
    if (used.has(col) || cost === null) continue;
    used.add(col);
    best = Math.min(best, cost + assignmentReference(costs, row + 1, used));
    used.delete(col);
  }
  return best;
}
assert.equal(kernels.assignmentMinimum([[10, 15, 20], [12, 18, 25], [14, 22, 30]]), 52);
assert.equal(kernels.assignmentMinimum([[null, 2], [null, 3]]), null);
for (let i = 0; i < 250; i++) {
  const width = i % 7 + 1;
  const costs = Array.from({ length: i % width + 1 }, () =>
    Array.from({ length: width }, () => {
      const value = Math.abs(next() * 8);
      return value % 7 === 0 ? null : value % 100;
    }));
  const expected = assignmentReference(costs);
  assert.equal(kernels.assignmentMinimum(costs), Number.isFinite(expected) ? expected : null);
}
const graph = [[0, 2, 5, 4], [2, 0, 3, 4], [5, 3, 0, 2], [4, 4, 2, 0]];
assert.equal(kernels.tourCost(graph, [1, 2, 3, 0]), 11);
assert.equal(kernels.tourCost(graph, [1, 0, 3, 2]), null);
assert.equal(kernels.tourCost(graph, [1, 2, 3, 1]), null);
const bank = JSON.parse(fs.readFileSync(new URL("../optimizacion/data/ejercicios-bank.json", import.meta.url)));
const controls = JSON.parse(fs.readFileSync(new URL("../optimizacion/data/controles.json", import.meta.url)));
let realMatrices = 0;
function visit(data) {
  if (!data || typeof data !== "object") return;
  if (Array.isArray(data.costs) && !data.supply && data.costs.every(row => Array.isArray(row))) {
    const expected = assignmentReference(data.costs);
    assert.equal(kernels.assignmentMinimum(data.costs), Number.isFinite(expected) ? expected : null);
    realMatrices++;
  }
  Object.values(data).forEach(visit);
}
visit(bank);
visit(controls);
assert.ok(realMatrices >= 4);
console.log(`Blood/grafos: 250 asignaciones, ${realMatrices} matrices reales y detección de subciclos.`);

function transportReference({ supply, demand, costs, caps }) {
  let best = Infinity;
  for (let x = 0; x <= demand[0]; x++) for (let y = 0; y <= demand[1]; y++) {
    const second = [demand[0] - x, demand[1] - y];
    const plan = [[x, y], second];
    if (plan.some((row, i) => row[0] + row[1] > supply[i] || row.some((value, j) => value > (caps[i][j] ?? Infinity)))) continue;
    best = Math.min(best, plan.reduce((sum, row, i) => sum + row[0] * costs[i][0] + row[1] * costs[i][1], 0));
  }
  return Number.isFinite(best) ? best : null;
}
for (let i = 0; i < 250; i++) {
  const random = () => Math.abs(next() * 8) % 12;
  const model = { supply: [random(), random()], demand: [random(), random()],
    costs: [[random(), random()], [random(), random()]], caps: [[random(), null], [null, random()]] };
  assert.equal(kernels.transportMinimum(model), transportReference(model), JSON.stringify(model));
}
let realTransport = 0;
function visitTransport(data) {
  if (!data || typeof data !== "object") return;
  if (Array.isArray(data.supply) && Array.isArray(data.demand) && data.supply.length === 2 && data.demand.length === 2) {
    assert.equal(kernels.transportMinimum(data), transportReference(data));
    realTransport++;
  }
  Object.values(data).forEach(visitTransport);
}
visitTransport(bank);
visitTransport(controls);
assert.ok(realTransport >= 6);
console.log(`Blood/transporte: 250 instancias y ${realTransport} problemas del banco y controles contrastados.`);
