import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const sandbox = { window: {} };
vm.runInNewContext(readFileSync(new URL("../js/optimizacion-variantes.js", import.meta.url), "utf8"), sandbox);
const { generators, numeric } = sandbox.window.PyBook.optVariants;
const cases = [];
for (const [skill, generate] of Object.entries(generators)) {
  const prompts = new Set();
  for (let offset = 0; offset < 32; offset++) {
    const seed = Math.imul(offset, 0x9e3779b9) >>> 0;
    const current = generate(seed);
    const next = generate((seed + 0x9e3779b9) >>> 0);
    assert.deepEqual(current, generate(seed), skill);
    assert.notEqual(current.prompt, next.prompt, skill);
    assert.ok(Number.isFinite(current.answer), skill);
    cases.push({ skill, ...current });
    prompts.add(current.prompt);
  }
  assert.ok(prompts.size > 8, skill);
}
const controls = JSON.parse(readFileSync(new URL("../optimizacion/data/controles.json", import.meta.url))).controls;
for (const control of controls) {
  const generator = generators[numeric[control.code]];
  assert.ok(generator, control.code);
  const four = [0, 1, 2, 3].map((index) => generator(Math.imul(index, 0x9e3779b9) >>> 0));
  assert.equal(new Set(four.map(({ prompt }) => prompt)).size, 4, control.code);
}
if (process.argv.includes("--fixtures")) console.log(JSON.stringify(cases));
else console.log(`${cases.length} variantes deterministas de nueve habilidades.`);
