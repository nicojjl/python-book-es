import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const data = (name) => JSON.parse(readFileSync(new URL(`optimizacion/data/${name}.json`, root), "utf8"));
const catalog = data("catalog");
const bank = data("ejercicios-bank");
const { controls } = data("controles");
const { projects } = data("proyectos");
const final = data("certamen-final");
const { course, modules, officialContents } = catalog;
const header = "<!-- Generado por tools/build-optimizacion-docs.mjs -->";
const inline = (value) => "\x60" + value + "\x60";
const cell = (value) => String(value).replaceAll("|", "\\|").replace(/\r?\n/g, "<br>");
const row = (...cells) => `| ${cells.map(cell).join(" | ")} |`;
const weeks = (values) => values.join(", ");
const percent = (ratio) => `${(ratio * 100).toFixed(2).replace(/\.00$/, "")}%`;
const items = (values) => values.map((value) => `- ${value}`).join("\n");

const calendar = Array.from({ length: course.weeks }, (_, index) => {
  const week = index + 1;
  const units = modules.filter((module) => module.weeks.includes(week));
  const assessments = [...catalog.controls, ...catalog.projects].filter((entry) => entry.week === week);
  return {
    week,
    units: units.map((module) => module.code),
    focus: units.map((module) => module.rawTitle).join(" · "),
    evaluations: [...(week === 1 ? ["Diagnóstico O0"] : []), ...assessments.map((entry) =>
      entry.title + ((entry.afterLessons || []).length ? ` (después de ${entry.afterLessons.join(", ")})` : ""))],
  };
});
const formula = course.evaluationFormula;
const matrix = {
  schemaVersion: catalog.schemaVersion,
  course,
  courseDecisions: catalog.courseDecisions,
  officialContents,
  units: modules.map((module) => ({
    id: module.code, title: module.rawTitle, category: module.category, weeks: module.weeks,
    classes: module.lessons.map((lesson) => ({
      id: lesson.code, title: lesson.rawTitle, officialIds: lesson.officialIds, weeks: lesson.weeks, teaches: lesson.teaches,
      objetivoVerificable: lesson.objetivoVerificable, prerrequisitos: lesson.prerrequisitos,
      ejercicioComprobacion: lesson.ejercicioComprobacion, practiceId: lesson.practiceId,
      practica: lesson.practica, evaluacion: lesson.evaluacion,
    })),
  })),
  weeklyRoute: calendar,
  assessments: {
    controls: catalog.controls.map((ctrl) => ({
      id: ctrl.code, week: ctrl.week, weight: percent(formula.controlsWeight / catalog.controls.length),
      scope: ctrl.units.join(", "), focus: ctrl.focus, units: ctrl.units,
    })),
    projects: catalog.projects.map((project) => ({
      id: project.code, week: project.week, weight: percent(formula.projectsWeight / catalog.projects.length),
      title: project.title.split(" · ").slice(1).join(" · "), units: project.units, deliverables: project.deliverables,
      scope: projects.find(({ code }) => code === project.code).tipoModelo,
    })),
  },
};

const moduleTable = [
  row("Módulo", "Semanas", "Clases"),
  row("---", "---", "---"),
  ...modules.map((module) => row(`**${module.title}**`, weeks(module.weeks),
    module.lessons.map((lesson) => `${inline("#" + lesson.id)} ${lesson.rawTitle}`).join("; "))),
].join("\n");
const listAssessments = (entries) => entries.map((entry) =>
  `${inline(entry.code)} (Semana ${entry.week}, ${inline("#" + entry.id)})`).join(", ");

const provenance = `## Procedencia y licencias

Los textos, bancos, pautas y conjuntos de datos se redactaron para este curso. Las visualizaciones usan HTML, SVG y JavaScript. Los ejemplos computacionales usan Python y SciPy con HiGHS como referencia.
`;

const ficha = `# Ficha Pública · ${course.name} (${course.code})

${header}

- **Código y créditos** · ${inline(course.code)} · ${course.sctCredits} SCT-Chile · ${course.weeks} semanas.
- **Ruta principal** · ${inline("#" + catalog.welcomeId)}
- **Prerrequisitos** · ${course.prerequisites.join(" y ")}. El módulo O0 incluye un diagnóstico formativo.
- **Evaluación** · Controles ${percent(formula.controlsWeight)} y proyectos ${percent(formula.projectsWeight)}. Promedios mínimos de ${formula.minControlsAvg} en controles y ${formula.minProjectsAvg} en proyectos. Nota final mínima de ${formula.minFinalGrade}.
- **Herramienta computacional** · ${catalog.courseDecisions.find((decision) => decision.id === "DEC-01").decision}

## Temario y recorrido semanal

${moduleTable}

## Calendario de evaluaciones y práctica

${catalog.courseDecisions.find((decision) => decision.id === "DEC-06").decision}

- **Controles acumulativos** · ${listAssessments(catalog.controls)}
- **Proyectos** · ${listAssessments(catalog.projects)}
- **Simulacro** · ${final.duracionMin} minutos · ${inline("#" + final.id)}. ${final.practiceNotice}

${provenance}
[Mapa de cobertura](MATRIZ_COBERTURA_OPTIMIZACION.md) · [Dossier de revisión](OPTIMIZACION_DOSSIER_REVISION.md)
`;

const coverage = `# Matriz de cobertura de Optimización

${header}

${[
  row("Contenido " + course.code, "Módulos", "Clases", "Prácticas", "Evaluaciones asociadas"),
  row("---", "---", "---", "---", "---"),
  ...officialContents.map((content) => row(`${content.id} · ${content.title}`, content.units.join(", "),
    content.classes.join(", "), content.practices.join("; "), content.evaluations.join(", "))),
].join("\n")}

La asociación de evaluaciones se calcula por módulo. La tabla registra trazabilidad curricular. Para confirmar que una pregunta mide un objetivo específico, consulta su enunciado y su pauta.

[Recorrido del curso](OPTIMIZACION_FICHA_PUBLICA.md) · [Matriz estructurada](matriz-cobertura-optimizacion.json)
`;

function item(q) {
  return [
    `### ${q.id}`,
    q.objetivo,
    q.enunciado,
    items(q.opciones.map((option) => {
      const status = option.esCorrecta === true || option.credito === 1
        ? "correcta" : option.credito ? `crédito parcial ${percent(option.credito)}` : "sin crédito";
      return `${option.id.toUpperCase()}) ${option.texto} **[${status}]** ${option.feedback ?? option.diagnostico ?? ""}`;
    })),
    `**Solución** · ${q.solucionDesarrollada ?? q.solucion}`,
    q.verificacion?.revisionManual ? `**Verificación manual** · ${q.verificacion.revisionManual}` : "",
  ].filter(Boolean).join("\n\n");
}

const dossier = `# Dossier de revisión externa · ${course.name} (${course.code})

${header}

${modules.length} módulos, ${matrix.units.flatMap(({ classes }) => classes).length} clases, ${bank.exercises.length} ítems de banco, ${controls.length} controles en dos formas, ${projects.length} proyectos y un simulacro de ${final.duracionMin} minutos.

## Hallazgos de la auditoría didáctica

El banco y los controles mezclan sus alternativas por intento. El verificador numérico identifica los ítems que requieren revisión manual. El simulacro permite practicar con pautas locales.

## Trayectoria y objetivos

${moduleTable}

- **Controles** · ${listAssessments(catalog.controls)}
- **Proyectos** · ${listAssessments(catalog.projects)}
- **Simulacro** · ${inline("#" + final.id)}


${modules.map((module) => [
  `### ${module.title}`,
  items(module.lessons.map((lesson) =>
    `${inline("#" + lesson.id)} · ${lesson.objetivoVerificable} Práctica ${inline(lesson.practiceId)}. Evaluaciones del módulo ${lesson.evaluacion}.`)),
].join("\n\n")).join("\n\n")}

## Banco ${bank.bankVersion}

${bank.exercises.map(item).join("\n\n")}

## Controles

${controls.map((control) => [
  `## ${control.title} · semana ${control.week}`,
  ...Object.entries(control.versions).map(([form, questions]) => [
    `### Forma ${form}`,
    [
      row("Objetivo", "Nivel cognitivo", "Formato", "Puntos"), row("---", "---", "---", "---"),
      ...control.tablaEspecificaciones.filter((entry) => entry.forma === form)
        .map((entry) => row(entry.objetivo, entry.nivelCognitivo, entry.tipo, entry.puntaje)),
    ].join("\n"),
    ...questions.map((question) => [
      item(question),
      `**Rúbrica (${question.puntaje} puntos)**`,
      items(question.rubrica.map((level) => `${level.nivel} · ${level.puntos} pts · ${level.criterio}`)),
    ].join("\n\n")),
  ].join("\n\n")),
].join("\n\n")).join("\n\n")}

## Proyectos

${projects.map((project) => [
  `### ${project.title} · semana ${project.week}`,
  project.encargo,
  "**Entregables**",
  items(project.entregables),
  "**Pauta**",
  items(Object.values(project.guia)),
  "**Rúbrica**",
  items(project.rubrica.map((criterion) =>
    `${criterion.criterio} · ${criterion.ponderacion}. Avanzado: ${criterion.niveles.avanzado} Logrado: ${criterion.niveles.logrado} En proceso: ${criterion.niveles.enProceso} Sin evidencia: ${criterion.niveles.sinEvidencia}`)),
  "**Escenario de transferencia**",
  project.escenarioNuevo.enunciado,
  items(project.escenarioNuevo.opciones.map((option) => `${option.texto} ${option.feedback}`)),
].join("\n\n")).join("\n\n")}

## Simulacro

${Object.values(final.versions).map((version) => [
  `### ${version.label}`,
  ...version.problemas.map((problem) => [
    item(problem),
    "**Rúbrica**",
    items(problem.rubricaApartados.map((criterion) => `${criterion.puntos} pts · ${criterion.criterio}`)),
  ].join("\n\n")),
].join("\n\n")).join("\n\n")}

## Decisiones de contenido

${catalog.courseDecisions.map((entry) => `- **${entry.id} · ${entry.topic}**. ${entry.decision}${entry.source ? " " + entry.source : ""}`).join("\n")}

## Alcance del mapa curricular

${officialContents.filter((content) => content.classes.length && content.practices.length && content.evaluations.length).length} de ${officialContents.length} contenidos oficiales tienen clase, práctica y evaluación asociadas en el catálogo. La trazabilidad no mide por sí sola el dominio ni la profundidad del contenido.

${provenance}`;

const alignment = `# Alineación de objetivos de Optimización

${header}

La actividad es la comprobación autónoma de la clase. La práctica es un ítem del banco. O0 usa el diagnóstico formativo.

${[
  row("Clase", "Objetivo verificable", "Actividad", "Práctica", "Pregunta de evaluación"),
  row("---", "---", "---", "---", "---"),
  ...modules.flatMap((module) => module.lessons.map((lesson) =>
    row(inline("#" + lesson.id), lesson.objetivoVerificable, inline(lesson.ejercicioComprobacion),
      inline(lesson.practiceId), inline(lesson.alignment.assessment)))),
].join("\n")}
`;

const misconceptionCatalog = `# Errores conceptuales de Optimización

${header}

Cada alternativa incorrecta del banco y de los controles se vincula con un error. La selección de una alternativa orienta el repaso, pero por sí sola no demuestra qué razonamiento siguió el estudiante.

${modules.map((module) => [
  `## ${module.title}`,
  row("ID", "Razonamiento a revisar", "Clase", "Práctica"),
  row("---", "---", "---", "---"),
  ...Object.entries(catalog.misconceptions).filter(([id]) => id.startsWith(module.code + "."))
    .map(([id, entry]) => row(inline(id), entry.title, inline("#opt-" + entry.lesson.toLowerCase()), inline(entry.practice))),
].join("\n")).join("\n\n")}
`;

const outputs = new Map([
  ["matriz-cobertura-optimizacion.json", JSON.stringify(matrix, null, 2) + "\n"],
  ["OPTIMIZACION_FICHA_PUBLICA.md", ficha],
  ["MATRIZ_COBERTURA_OPTIMIZACION.md", coverage],
  ["OPTIMIZACION_ALINEACION_OBJETIVOS.md", alignment],
  ["MISCONCEPCIONES_OPTIMIZACION.md", misconceptionCatalog],
  ["OPTIMIZACION_DOSSIER_REVISION.md", dossier],
]);
for (const [file, content] of outputs) {
  const target = new URL(`docs/${file}`, root);
  if (process.argv.includes("--check")) {
    if (readFileSync(target, "utf8").replace(/\r\n/g, "\n") !== content) {
      console.error(`${file} diverge del catálogo o de los bancos. Ejecuta npm run build.`);
      process.exitCode = 1;
    }
  } else {
    writeFileSync(target, content, "utf8");
  }
}
