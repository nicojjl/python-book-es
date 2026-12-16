import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => JSON.parse(readFileSync(new URL(`../optimizacion/data/${name}.json`, import.meta.url)));
const catalog = read("catalog");
const lessons = new Map(catalog.modules.flatMap((module) => module.lessons).map((lesson) => [lesson.code, lesson]));
const teaches = new Map();
for (const lesson of lessons.values()) {
  for (const skill of lesson.teaches) {
    assert.ok(!teaches.has(skill), `Más de una clase declara introducir ${skill}`);
    teaches.set(skill, lesson);
  }
}
const final = read("certamen-final");
const evaluations = [...catalog.controls, ...catalog.projects, { ...final, code: final.id, units: [] }];

for (const evaluation of evaluations) {
  const skills = [
    ...evaluation.units.map((unit) => "fundamentos-" + unit.toLowerCase()),
    ...(evaluation.requiredSkills || []),
  ];
  for (const release of evaluation.afterLessons) {
    const lesson = lessons.get(release);
    assert.ok(lesson && lesson.weeks[0] === evaluation.week, `${evaluation.code}: clase previa inválida ${release}`);
  }
  for (const skill of skills) {
    const lesson = teaches.get(skill);
    assert.ok(lesson, `${evaluation.code}: nadie enseña ${skill}`);
    const [week] = lesson.weeks;
    const after = evaluation.afterLessons.some((code) =>
      lessons.get(code).moduleCode === lesson.moduleCode &&
      Number(code.split("-")[1]) >= Number(lesson.code.split("-")[1]));
    assert.ok(week < evaluation.week || (week === evaluation.week && after),
      `${evaluation.code} exige ${skill} antes de ${lesson.code} (semana ${week})`);
  }
}

for (const project of read("proyectos").projects) {
  const requirements = project.entregables.join(" ");
  if (/\blinprog\b/.test(requirements)) assert.ok(project.requiredSkills.includes("linprog-highs"), project.code);
  if (/\bmilp\b/.test(requirements)) assert.ok(project.requiredSkills.includes("scipy-milp"), project.code);
}
console.log("Precedencia validada para controles, proyectos y simulacro, incluidos C6/O9 y C7/O12.");

for (const code of ["O3-2", "O5-2", "O9-2"]) {
  const lesson = lessons.get(code);
  const extension = lesson.extension;
  assert.ok(extension.example && extension.practice && extension.answer, code);
  const control = catalog.controls.find((record) => record.code === extension.control);
  assert.ok(control.extensionChecks.some((check) => check.id === extension.check.id && check.lesson === code), code);
  assert.ok(lesson.weeks[0] < control.week || control.afterLessons?.includes(code), code);
}
