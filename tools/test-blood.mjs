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
