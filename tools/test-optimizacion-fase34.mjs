import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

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
