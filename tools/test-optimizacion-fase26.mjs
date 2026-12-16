import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const load = (name) => JSON.parse(read(`optimizacion/data/${name}.json`));
const catalog = load("catalog");
const controls = load("controles").controls;
const projects = load("proyectos").projects;
const bank = load("ejercicios-bank").exercises;
const matrix = JSON.parse(read("docs/matriz-cobertura-optimizacion.json"));
const ficha = read("docs/OPTIMIZACION_FICHA_PUBLICA.md");

for (const ctrl of controls) {
  const coverage = [...new Set(Object.values(ctrl.versions).flat().map((q) => q.moduloOrigen))];
  const listed = catalog.controls.find((c) => c.code === ctrl.code);
  const documented = matrix.assessments.controls.find((c) => c.id === ctrl.code);
  assert.deepEqual(new Set(listed.units), new Set(coverage), ctrl.code);
  assert.deepEqual(listed.units, documented.units, ctrl.code);
  assert.equal(listed.week, ctrl.week, ctrl.code);
  assert.equal(listed.week, documented.week, ctrl.code);
  assert.ok(ficha.includes(`${ctrl.code}\x60 (Semana ${ctrl.week},`), ctrl.code);
}

for (const project of projects) {
  const listed = catalog.projects.find((p) => p.code === project.code);
  const documented = matrix.assessments.projects.find((p) => p.id === project.code);
  assert.equal(listed.title, project.title, project.code);
  assert.equal(`${project.code} · ${documented.title}`, project.title, project.code);
  assert.deepEqual(listed.units, project.units, project.code);
  assert.deepEqual(listed.deliverables, project.entregables, project.code);
  assert.deepEqual(documented.deliverables, project.entregables, project.code);
  assert.deepEqual(documented.units, project.units, project.code);
  assert.ok(listed.units.length && listed.deliverables.length, project.code);
  assert.equal(listed.week, project.week, project.code);
  assert.equal(listed.week, documented.week, project.code);
  assert.ok(ficha.includes(`${project.code}\x60 (Semana ${project.week},`), project.code);
}

for (const module of catalog.modules) {
  const documented = matrix.units.find((u) => u.id === module.code);
  assert.equal(documented.title, module.rawTitle, module.code);
  assert.ok(ficha.includes(`**${module.title}**`), module.code);
  const assessments = catalog.controls.filter((c) => c.units.includes(module.code)).map((c) => c.code);
  for (const lesson of module.lessons) {
    const record = documented.classes.find((c) => c.id === lesson.code);
    const item = bank.find((q) => q.id === lesson.practiceId);
    assert.equal(item.moduleCode, module.code, lesson.code);
    assert.equal(lesson.practiceId, record.practiceId, lesson.code);
    assert.equal(lesson.practica, record.practica, lesson.code);
    assert.equal(lesson.practiceRoute, `${module.id}-prep`, lesson.code);
    assert.deepEqual(lesson.assessmentIds, assessments, lesson.code);
    assert.equal(lesson.evaluacion, record.evaluacion, lesson.code);
  }
}
console.log("Catálogo, bancos, ficha pública y matriz coinciden en prácticas, controles y proyectos.");
