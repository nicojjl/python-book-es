import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => JSON.parse(readFileSync(new URL(`../optimizacion/data/${file}.json`, import.meta.url)));
const { modules, misconceptions } = read("catalog");
const { exercises } = read("ejercicios-bank");
const { controls } = read("controles");
const lessons = new Set(modules.flatMap((module) => module.lessons).map((lesson) => lesson.code));
const bank = new Set(exercises.map((exercise) => exercise.id));
const questions = [...exercises, ...controls.flatMap(({ versions }) => Object.values(versions).flat())];
for (const module of modules) {
  const count = Object.keys(misconceptions).filter((id) => id.startsWith(module.code + ".")).length;
  assert.ok(count >= 5 && count <= 8, module.code);
}
for (const [id, entry] of Object.entries(misconceptions)) {
  assert.ok(entry.title && lessons.has(entry.lesson) && bank.has(entry.practice), id);
}
let mapped = 0;
for (const question of questions) {
  for (const option of question.opciones) {
    if (option.esCorrecta || option.credito === 1) {
      assert.equal(option.errorId, undefined, question.id);
      continue;
    }
    assert.ok(typeof option.errorId === "string" && Object.hasOwn(misconceptions, option.errorId), question.id);
    assert.ok((option.feedback || option.diagnostico)?.trim(), question.id);
    mapped++;
  }
}
console.log(`${mapped} distractores vinculados a una clase y a una práctica de remediación.`);
