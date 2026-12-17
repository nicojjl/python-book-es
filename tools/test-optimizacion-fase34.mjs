import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const curriculum = read("../optimizacion/curriculum.json");
const catalog = read("../optimizacion/data/catalog.json");
const lessons = curriculum.units.flatMap(({ classes }) => classes);
const rendered = catalog.modules.flatMap(({ lessons }) => lessons);
const positions = new Map(lessons.map(({ id }, index) => [id, index]));
const outside = new Set(["MAT061", "INF129"]);

for (const [index, lesson] of lessons.entries()) {
  const ids = lesson.prerequisiteSkills;
  assert.ok(ids.length, lesson.id);
  assert.equal(new Set(ids).size, ids.length, lesson.id);
  const edges = ids.map((id) => {
    const entry = curriculum.skillGlossary[id];
    assert.ok(entry?.skill, `${lesson.id} usa una habilidad ausente del glosario: ${id}`);
    assert.ok(outside.has(entry.source) || positions.get(entry.source) < index,
      `${lesson.id} usa ${id} antes de introducirla en ${entry.source}`);
    return { id, ...entry };
  });
  assert.deepEqual(rendered[index].prerequisiteMap, edges, lesson.id);
  assert.deepEqual(lesson.prerrequisitos, [...new Set(edges.map(({ source }) => source))], lesson.id);
}
console.log("Precedencia de las habilidades declaradas comprobada en las 29 clases.");

for (const lesson of lessons) {
  const { full, new: transfer } = lesson.sequence;
  assert.equal(transfer.level, "lejana", lesson.id);
  assert.ok(transfer.structuralChange?.length > 10, lesson.id);
  assert.notDeepEqual(transfer.verificacion.parametros, full.verificacion.parametros, lesson.id);
}
console.log("Las 29 clases declaran una transferencia lejana con cambio estructural.");


for (const { id, sequence } of lessons) {
  const { stage, question, answer } = sequence.contrast;
  assert.ok(question.endsWith("?") && answer.length > 25, id);
  assert.notDeepEqual(sequence[stage].verificacion.resultado, sequence.full.verificacion.resultado, id);
}
console.log("Contrastes de autoexplicación vinculados a un resultado distinto en cada clase.");

const sandbox = { window: {} };
vm.runInNewContext(readFileSync(new URL("../js/optimizacion-proyectos.js", import.meta.url), "utf8"), sandbox);
const { verifyCreation } = sandbox.window.PyBook.optProyectos;
const { cases } = read("../optimizacion/data/encargos.json");
assert.equal(cases.length, 12);
for (const task of cases) {
  const direct = verifyCreation(task, "directa", task.reference);
  const reduced = verifyCreation(task, "reducida", [task.reference[0]]);
  assert.ok(direct.optimal && reduced.optimal, task.id);
  assert.equal(direct.objective, reduced.objective, task.id);
  assert.ok(verifyCreation(task, "directa", [0, 0]).error, task.id);
  assert.ok(verifyCreation(task, "reducida", [0.5]).error, task.id);
}
console.log("Los 12 encargos aceptan ambos formatos y rechazan cantidades inválidas.");

for (const control of catalog.controls) {
  for (const check of control.retrievalChecks) {
    const lesson = lessons.find(({ id }) => id === check.lesson);
    assert.ok(lesson.week < check.week && check.week < control.week, check.id);
    assert.ok(check.verificacion, check.id);
  }
}
assert.equal(lessons.find(({ id }) => id === "O6-2").alignment.assessment, "C5-REP-CP");
assert.notEqual(lessons.find(({ id }) => id === "O11-1").alignment.assessment,
  lessons.find(({ id }) => id === "O12-1").alignment.assessment);

const exam = read("../optimizacion/data/certamen-final.json");
for (const { problemas } of Object.values(exam.versions)) {
  for (const problem of problemas) {
    for (const criterion of problem.rubricaApartados) {
      assert.equal(criterion.criteriosBinarios.length, 2, problem.id);
      assert.deepEqual(criterion.anclas.map(({ porcentaje }) => porcentaje), [0, 50, 100], problem.id);
      assert.ok(criterion.anclas.every(({ respuesta }) => respuesta.length > 25), problem.id);
    }
  }
}

for (const project of read("../optimizacion/data/proyectos.json").projects) {
  assert.match(project.reflexion, /qué supuesto cambió/i);
  assert.ok(project.entregables.some((item) => item.includes(project.reflexion)), project.code);
  const dirty = read(`../${project.datoSucio.path}`).instancias.find(({ escala }) => escala === "dato_sucio");
  assert.equal(project.datoSucio.prompt, dirty.decision_solicitada, project.code);
  for (const criterion of project.rubrica) {
    for (const level of Object.keys(criterion.niveles)) {
      assert.ok(criterion.anclas[level].length >= 3 && criterion.anclas[level].length <= 5, project.code);
    }
  }
}
