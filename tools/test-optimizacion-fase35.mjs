import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const sandbox = { window: {} };
vm.runInNewContext(readFileSync(new URL("../js/optimizacion-o5.js", import.meta.url), "utf8"), sandbox);
const { compareTree, comparisonCaps } = sandbox.window.PyBook.optBnBComparison;
const fixtures = comparisonCaps.flatMap((cap) =>
  ["fifo", "bound"].flatMap((node) =>
    ["first", "fractional"].map((variable) => ({ cap, node, variable, ...compareTree(cap, node, variable) }))));
for (const { trace, solved, visited, incumbent } of fixtures) {
  assert.ok(solved >= visited);
  assert.ok(Number.isInteger(incumbent));
  assert.equal(trace.at(-1).gap, 0);
  for (let i = 1; i < trace.length; i++) {
    assert.ok(trace[i].bound <= trace[i - 1].bound + 1e-8);
  }
}
assert.notEqual(compareTree(6.5, "fifo", "first").firstVariable,
  compareTree(6.5, "fifo", "fractional").firstVariable);
if (process.argv.includes("--fixtures")) console.log(JSON.stringify(fixtures));
else console.log("Doce corridas B&B con cotas monotónicas y cierre comprobado.");


if (!process.argv.includes("--fixtures")) {
  const simplexSource = readFileSync(new URL("../js/optimizacion-o3.js", import.meta.url), "utf8");
  assert.doesNotMatch(simplexSource, /(?<![A-Za-z_])[xs][1-9](?![\d\w])/u,
    "En el explorador simplex usa x_1 y s_1 como notación de fuente.");

  vm.runInNewContext(readFileSync(new URL("../js/optimizacion-repaso.js", import.meta.url), "utf8"), sandbox);
  const { addCalibration } = sandbox.window.PyBook.optReview;
  const empty = {};
  assert.equal(addCalibration(empty, "O1", "", false), empty);
  assert.equal(addCalibration(empty, "O1", 101, false), empty);
  const metric = addCalibration(addCalibration(empty, "O1", 80, false), "O1", 100, true).O1;
  assert.equal(metric.count, 2);
  assert.equal(metric.highWrong, 1);
  assert.ok(Math.abs(metric.errorSum / metric.count - 0.32) < 1e-8);
}
