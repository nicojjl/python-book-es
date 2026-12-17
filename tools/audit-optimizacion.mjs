import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const json = (path) => JSON.parse(read(path));
const catalog = json("optimizacion/data/catalog.json");
const curriculum = json("optimizacion/curriculum.json");
const plan = json("optimizacion/plan-estudio.json");
const bank = json("optimizacion/data/ejercicios-bank.json");
const labs = json("optimizacion/data/mini-labs.json");
const controlQuestions = json("optimizacion/data/controles.json").controls.flatMap(({ versions }) => Object.values(versions).flat());
const knownAssessments = new Set([
  ...controlQuestions.map(({ id }) => id),
  ...catalog.controls.flatMap(({ retrievalChecks }) => retrievalChecks.map(({ id }) => id)),
  "diagnostico:sistemas", "diagnostico:inecuaciones",
]);
const ctx = { window: {} };
const source = (code) => {
  const module = code.split("-")[0].toLowerCase();
  return "js/optimizacion-" + (code === "O1-1" ? "o1-1" : module === "o1" ? "o1-2-3" : module) + ".js";
};
const lessons = catalog.modules.flatMap((module) => module.lessons);
for (const file of new Set(lessons.map(({ code }) => source(code)))) vm.runInNewContext(read(file), ctx, { filename: file });

const criterion = (score, evidence, limit) => ({ score, evidence, ...(limit ? { limit } : {}) });
const structural = (passed, evidence) => criterion(passed ? 4 : 0, evidence);
const auditedAccess = new Set(["O0-1", "O3-1"]);
const positions = new Map(lessons.map(({ id }, index) => [id, index]));
const evidence = {
  coverage: "tools/test-optimizacion-fase28.mjs",
  sequence: "tools/verify-optimizacion.py",
  editorial: "tools/test-optimizacion-fase34.mjs",
  reading: "tools/browser/optimizacion-carga.spec.mjs",
  retention: "tools/test-optimizacion-fase30.mjs",
  access: "tools/browser/optimizacion-accesibilidad.spec.mjs",
};
const result = lessons.map((lesson, index) => {
  const { code, id, prerequisiteMap, sequence, alignment, practiceId } = lesson;
  const spec = ctx.window.PyBook.optLessonSpecs[id];
  const pilot = lesson.lessonPilot || spec.lessonPilot;
  const measured = plan.viewportMeasurement.lessons[code];
  const minutes = Math.ceil(plan.visibleWords[code] / plan.readingWordsPerMinute);
  const item = bank.exercises.find((exercise) => exercise.id === practiceId);
  const errors = item?.opciones.filter((option) => !option.esCorrecta) || [];
  const distinctions = [
    ["objetivoMedible", structural(
      ["condition", "action", "criterion"].every((key) => alignment[key]?.length), [evidence.coverage, practiceId])],
    ["prerrequisitos", structural(
      prerequisiteMap.length > 0 && prerequisiteMap.every(({ id: skill, source: previous }) =>
        curriculum.skillGlossary[skill] && (["MAT061", "INF129"].includes(previous) ||
        positions.get("opt-" + previous.toLowerCase()) < index)), [evidence.editorial, ...prerequisiteMap.map(({ id }) => id)])],
    ["ejemploResuelto", structural(
      Boolean(sequence.full.verificacion && sequence.full.answer), [evidence.sequence, `${code}:full`])],
    ["practicaGuiada", structural(
      Boolean(sequence.guided.verificacion && sequence.guided.prompt && sequence.guided.answer), [evidence.sequence, `${code}:guided`])],
    ["transferencia", structural(
      sequence.new.level === "lejana" && Boolean(sequence.new.structuralChange), [evidence.sequence, sequence.new.structuralChange])],
    ["autoexplicacion", structural(
      Boolean(sequence.explanation.answer && sequence.contrast.answer), [evidence.editorial, `${code}:contrast`])],
    ["retroalimentacion", criterion(errors.length && errors.every((option) => curriculum.misconceptions[option.errorId])
      ? (pilot.errorId ? 4 : 3) : 0, ["tools/test-optimizacion-fase29.mjs", practiceId],
      pilot.errorId ? undefined : "El ejemplo de error de la plantilla piloto usa una explicación local.")],
    ["evaluacion", criterion(
      pilot.ticket.length === 3 && knownAssessments.has(alignment.assessment) ? 4 : 0,
      [source(code), evidence.coverage, alignment.assessment], "Alineación estructural; la dificultad aún se estima.")],
    ["repasoEspaciado", criterion(3, [evidence.retention, "js/optimizacion-repaso.js"],
      "Las variantes y los intervalos están comprobados. Falta observar recuperación real.")],
    ["cargaLectura", criterion(measured.headings <= 4 && minutes <= 25 ? 4 : 0,
      [evidence.reading, `${plan.visibleWords[code]} palabras; ${minutes} min estimados; ${measured.headings} encabezados por 800 px`])],
    ["accesibilidad", auditedAccess.has(code)
      ? criterion(3, [evidence.access], "Teclado y árbol de accesibilidad comprobados; lectura hablada pendiente.")
      : criterion(null, [], "Falta un recorrido de accesibilidad específico para esta clase.")],
    ["notacionMatematica", code.startsWith("O3-")
      ? criterion(4, ["tools/test-optimizacion-fase35.mjs", source(code)])
      : criterion(null, [], "Falta una comprobación de consistencia del texto matemático de esta clase.")],
  ];
  assert.equal(distinctions.length, 12, code);
  // Los mini-labs son evidencia adicional y no sustituyen criterios sin medición.
  return { id, code, title: lesson.rawTitle, criteria: Object.fromEntries(distinctions),
    optionalComputationalEvidence: labs[code] ? ["optimizacion/data/mini-labs.json", evidence.sequence] : [] };
});

const output = JSON.stringify({
  schema: 1,
  scale: "0 significa que la comprobación detectó ausencia. 3 significa evidencia parcial. 4 significa que se cumple el criterio observado. 5 requiere validación independiente o con usuarios. null significa que falta evidencia específica.",
  scope: "Auditoría reproducible de artefactos y comportamiento. No mide aprendizaje ni acredita notas.",
  lessons: result,
}, null, 2) + "\n";
const target = new URL("docs/optimizacion-auditoria-por-clase.json", root);
if (process.argv.includes("--check")) {
  assert.equal(readFileSync(target, "utf8").replace(/\r\n/g, "\n"), output, "Regenera la auditoría por clase.");
} else writeFileSync(target, output);
console.log(`Auditoría reproducible: ${result.length} clases y 12 criterios por clase.`);
