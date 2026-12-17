import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const { controls } = JSON.parse(read("optimizacion/data/controles.json"));
const sandbox = { window: {} };
vm.runInNewContext(read("js/optimizacion-options.js"), sandbox);
const { ordered } = sandbox.window.PyBook.optOptions;
const average = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
const len = ({ texto }) => [...texto.trim().replace(/\s+/g, " ")].length;
const rows = [];
const sampledSeeds = 2048;

for (const control of controls) {
  for (const [label, questions] of Object.entries(control.versions)) {
    const expected = { first: 0, longest: 0, random: 0, mastery: 0 };
    const points = (question, option) => Math.round(question.puntaje * option.credito);

    for (const question of questions) {
      const maximumLength = Math.max(...question.opciones.map(len));
      expected.longest += Math.max(...question.opciones.filter((option) => len(option) === maximumLength)
        .map((option) => points(question, option)));
      expected.random += average(question.opciones.map((option) => points(question, option)));
      expected.mastery += .7 * question.puntaje + .3 * average(question.opciones
        .filter((option) => option.credito < 1).map((option) => points(question, option)));
    }
    const firstByFamily = [0, 0, 0, 0];
    for (let i = 1; i <= sampledSeeds; i++) {
      const seed = Math.imul(i, 0x9e3779b9) >>> 0;
      const shown = ordered(questions, seed, (option) => option.credito === 1);
      const score = questions.reduce((sum, question) => sum + points(question, shown.get(question.id)[0]), 0);
      expected.first += score / sampledSeeds;
      firstByFamily[i % 4] += score / (sampledSeeds / 4);
    }
    for (const [index, score] of firstByFamily.entries()) {
      assert.ok(Math.max(score, expected.longest, expected.random) < 45,
        `${control.code}-${label}, familia ${index + 1}: una estrategia supera el umbral`);
    }
    rows.push({ control: control.code, forma: label, ...expected });
  }
}

console.table(rows.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) =>
  [key, typeof value === "number" ? Number(value.toFixed(2)) : value]))));
for (const row of rows) {
  for (const strategy of ["first", "longest", "random"]) {
    assert.ok(row[strategy] <= 45, `${row.control}-${row.forma}: ${strategy} obtiene ${row[strategy].toFixed(2)}%`);
  }
}
