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
