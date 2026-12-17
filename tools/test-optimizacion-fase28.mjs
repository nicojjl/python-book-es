import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const load = (name) => JSON.parse(read(`optimizacion/data/${name}.json`));
const catalog = load("catalog");
const bank = new Set(load("ejercicios-bank").exercises.map((exercise) => exercise.id));
const controls = load("controles").controls;
const questions = new Map(controls.flatMap((control) =>
  Object.values(control.versions).flat().map((question) => [question.id, control])));
for (const control of catalog.controls) {
  for (const check of control.retrievalChecks) questions.set(check.id, check);
}
const diagnostic = read("js/optimizacion-o0.js");
const activities = new Set();

for (const lesson of catalog.modules.flatMap((module) => module.lessons)) {
  const { condition, action, criterion, assessment } = lesson.alignment || {};
  for (const fragment of [condition, action, criterion]) {
    assert.ok(fragment?.trim() && lesson.objetivoVerificable.includes(fragment), lesson.code);
  }
  assert.notEqual(lesson.objetivoVerificable, lesson.rawTitle, lesson.code);
  assert.ok(lesson.ejercicioComprobacion?.startsWith("ej-opt-") && !activities.has(lesson.ejercicioComprobacion), lesson.code);
  activities.add(lesson.ejercicioComprobacion);
  assert.ok(bank.has(lesson.practiceId), `Objetivo sin práctica: ${lesson.code}`);

  if (assessment?.startsWith("diagnostico:")) {
    assert.equal(lesson.moduleCode, "O0", lesson.code);
    assert.ok(diagnostic.includes(`id: "${assessment.split(":")[1]}"`), lesson.code);
  } else {
    const control = questions.get(assessment);
    assert.ok(control, `Objetivo sin evaluación: ${lesson.code}`);
    assert.ok(control.week >= lesson.weeks[0], lesson.code);
  }
}
console.log(`Alineación verificada para ${activities.size} objetivos, actividades, prácticas y preguntas de evaluación.`);
