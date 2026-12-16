import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const sandbox = {};
sandbox.window = sandbox;
sandbox.self = sandbox;
for (const script of ["js/eval.js", "js/optimizacion-repaso.js"]) vm.runInNewContext(read(script), sandbox);
const { chooseUnits, record, variant } = sandbox.PyBook.optReview;
const catalog = JSON.parse(read("optimizacion/data/catalog.json"));
const control = catalog.controls.find((entry) => entry.code === "C3");
const initial = { leitner: sandbox.PyBookEval.createLeitnerState([]), due: {}, last: {}, metrics: {} };
const day = 86_400_000;

const mixed = [...chooseUnits(catalog, control, initial, 0)];
assert.ok(mixed.includes("O3") && mixed.includes("O1"), "Intercala módulos previos y actuales");
assert.ok(!mixed.includes("O5"), "Excluye habilidades de módulos que aún no se enseñan");
assert.notEqual(variant("O1", 1).answer, variant("O1", 2).answer);

let state = record(initial, "O3", true, 0);
assert.equal(state.due.O3, 7 * day);
assert.equal(chooseUnits(catalog, control, state, 6 * day).includes("O3"), false);
assert.equal(chooseUnits(catalog, control, state, 7 * day).includes("O3"), true);
state = record(state, "O3", true, 7 * day);
assert.equal(state.due.O3, 21 * day);
assert.equal(state.metrics.d7.correct, 1);
state = record(state, "O3", false, 21 * day);
assert.equal(state.due.O3, 22 * day);
assert.equal(state.leitner.boxes.O3.box, 1);
assert.equal(state.metrics.d14.correct, 0);
assert.equal(state.metrics.d14.total, 1);
console.log("Leitner de Optimización: intervalos, variación y retención local verificados.");
