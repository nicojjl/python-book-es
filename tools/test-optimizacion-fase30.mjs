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
assert.ok(mixed.some((code) => code.startsWith("O3-")) && mixed.some((code) => code.startsWith("O1-")), "Intercala módulos previos y actuales");
assert.ok(!mixed.some((code) => code.startsWith("O5-")), "Excluye habilidades de módulos que aún no se enseñan");
assert.notEqual(variant("O1", 1).answer, variant("O1", 2).answer);

let state = record(initial, "O3-1", true, 0, 4);
assert.equal(state.due["O3-1"], 7 * day);
assert.equal(chooseUnits(catalog, control, state, 6 * day).includes("O3-1"), false);
assert.equal(chooseUnits(catalog, control, state, 7 * day).includes("O3-1"), true);
state = record(state, "O3-1", true, 7 * day, 5);
assert.equal(state.due["O3-1"], 28 * day);
assert.equal(state.metrics.d7.correct, 1);
state = record(state, "O3-1", false, 28 * day, 6);
assert.equal(state.due["O3-1"], 29 * day);
assert.equal(state.leitner.boxes["O3-1"].box, 1);
assert.equal(state.metrics.d21.correct, 0);
assert.equal(state.metrics.d21.total, 1);
for (const { code } of catalog.modules.flatMap(({ lessons }) => lessons)) {
  assert.notEqual(variant(code, 4).prompt, variant(code, 5).prompt, code);
}
assert.equal(state.lastSeed["O3-1"], 6);
assert.equal(state.retained["O3-1"].d21, false);
console.log("Leitner de Optimización: intervalos, variación y retención local verificados.");
