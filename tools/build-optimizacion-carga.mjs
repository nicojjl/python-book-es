import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (file) => JSON.parse(readFileSync(new URL(file, root), "utf8"));
const load = (name) => read(`optimizacion/data/${name}.json`);
const catalog = load("catalog");
const { exercises } = load("ejercicios-bank");
const { controls } = load("controles");
const final = load("certamen-final");
const plan = read("optimizacion/plan-estudio.json");
const { course } = catalog;
const weeks = Array.from({ length: course.weeks }, (_, index) => ({
  number: index + 1, reading: 0, activities: 0, bank: 0, controls: 0, deadline: 0, projects: 0,
  lessons: [], practice: [], tasks: [],
}));
const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);
const at = (week) => weeks[week - 1];

for (const module of catalog.modules) {
  for (const lesson of module.lessons) {
    const row = at(lesson.weeks[0]);
    const words = plan.visibleWords[lesson.code];
    assert.ok(Number.isFinite(words) && words > 0, `Lectura sin estimar en ${lesson.code}`);
    row.reading += Math.ceil(words / plan.readingWordsPerMinute);
    row.activities += plan.activeMinutesPerLesson;
    if (lesson.teaches.some((skill) => ["linprog-highs", "scipy-milp"].includes(skill))) row.activities += 25;
    row.lessons.push(lesson.code);
  }
  for (const exercise of exercises.filter((q) => q.moduleCode === module.code)) {
    const lesson = module.lessons.find((entry) => entry.practiceId === exercise.id);
    const row = at((lesson?.weeks ?? module.weeks).at(-1));
    row.bank += exercise.tiempoEstimadoMin;
    row.practice.push(exercise.id);
  }
}

at(1).activities += plan.diagnosticMinutes;
for (const control of controls) {
  const time = Math.max(...Object.values(control.versions).map((questions) =>
    sum(questions.map((question) => plan.controlMinutes[question.tipoPregunta]))));
  assert.ok(Number.isFinite(time) && time > 0, control.code);
  for (const check of catalog.controls.find(({ code }) => code === control.code).retrievalChecks) {
    at(check.week).activities += check.minutes;
    at(check.week).tasks.push(`Recuperación ${check.lesson} · ${check.minutes} min en la preparación de ${control.code}.`);
  }
  at(control.week).controls += time;
  at(control.week).tasks.push(`Rendir ${control.code}${control.afterLessons?.length ? " después de " + control.afterLessons.join(", ") : ""}.`);
}
for (const project of catalog.projects) {
  const tasks = plan.projectPlan[project.code];
  assert.ok(tasks?.length, project.code);
  assert.equal(tasks.at(-1).week, project.week, project.code);
  for (const { week, minutes, task } of tasks) {
    assert.ok(week <= project.week && week >= 1 && minutes > 0 && minutes % 25 === 0, project.code);
    at(week).projects += minutes;
    at(week).tasks.push(`${project.code} · ${minutes / 25} sesiones. ${task}`);
  }
  at(project.week).deadline += sum(tasks.map(({ minutes }) => minutes));
}

const limit = course.totalHours * 60 / course.weeks;
const regular = (row) => row.reading + row.activities + row.bank + row.controls;
const concentrated = (row) => regular(row) + row.deadline;
const planned = (row) => regular(row) + row.projects;
const hours = (minutes) => (minutes / 60).toFixed(2).replace(".", ",");
const overloaded = (getTotal) => weeks.filter((row) => getTotal(row) > limit).map((row) => `${row.number} (${hours(getTotal(row))} h)`);
const total = sum(weeks.map(planned));
const supplementary = weeks.map((row, index) => {
  const target = Math.floor((index + 1) * limit) - Math.floor(index * limit);
  return Math.max(0, target - planned(row));
});
const supplementTable = weeks.map(({ number }, index) => {
  const extra = supplementary[index];
  const reading = Math.floor(extra * .3);
  const practice = Math.floor(extra * .4);
  return `| ${number} | ${reading} | ${practice} | ${extra - reading - practice} | ${extra} |`;
});
const measurements = Object.entries(plan.viewportMeasurement.lessons).map(([code, values]) =>
  `| ${code} | ${plan.visibleWords[code]} | ${Math.ceil(plan.visibleWords[code] / plan.readingWordsPerMinute)} | ${values.headings} | ${values.introducedSkills} |`);

const table = weeks.map((row) =>
  `| ${row.number} | ${row.lessons.join(", ")} | ${row.reading} | ${row.activities} | ${row.bank} | ${row.controls} | ${row.projects} | ${hours(concentrated(row))} | ${hours(planned(row))} | ${Math.ceil(planned(row) / 25)} |`);

const doc = `# Carga y plan semanal de Optimización

<!-- Generado por tools/build-optimizacion-carga.mjs -->

El programa INF30625 declara **${course.totalHours.toFixed(2).replace(".", ",")} h en ${course.weeks} semanas**. El promedio de referencia es **${hours(limit)} h por semana**. Incluye docencia y trabajo autónomo. La programación de abajo estima el trabajo dentro del libro y sus proyectos, con un total de **${hours(total)} h**. La diferencia de **${hours(course.totalHours * 60 - total)} h** corresponde a tiempo del programa que estas actividades no presupuestan ni pretenden acreditar.

La lectura usa palabras visibles medidas en Chromium y ${plan.readingWordsPerMinute} palabras por minuto. La actividad suma dos sesiones por clase para cálculos, visualizaciones y problemas, una sesión para cada introducción a SciPy y una para el diagnóstico. El banco usa los minutos publicados por ítem. Los controles presupuestan una sola forma y la duración se estima por tipo de pregunta. Los proyectos usan los presupuestos de sus hitos. Estos tiempos permiten planificar, pero aún faltan tiempos observados de estudiantes.

Sin anticipar proyectos se sobrecargan las semanas **${overloaded(concentrated).join(", ") || "ninguna"}**. Con la distribución propuesta, ${overloaded(planned).length ? "siguen sobre la referencia las semanas " + overloaded(planned).join(", ") : "ninguna semana supera el promedio oficial"}.

| Semana | Clases | Lectura (min) | Actividad (min) | Banco (min) | Control (min) | Proyecto (min) | Todo al vencimiento (h) | Distribuido (h) | Sesiones de 25 min |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
${table.join("\n")}

## Orden de las sesiones

Combina lectura y práctica corta en el primer bloque. Usa las siguientes sesiones para resolver en papel y comprobar con el libro. El último bloque puede ser más corto. Reserva un bloque corrido para cada control, según los minutos de la tabla.

${weeks.map((row) => `- **Semana ${row.number}**. Estudia ${row.lessons.join(", ")}. Banco ${row.practice.join(", ") || "según los objetivos de la clase"}. ${row.tasks.join(" ")}`.trimEnd()).join("\n")}

## Propuesta para las horas de trabajo complementario

Las 62,76 h de la estimación anterior son una referencia histórica. La ampliación del banco y la recuperación programada cambian el saldo. La propuesta distribuye **${hours(sum(supplementary))} h** complementarias según el margen de cada semana y redondea al minuto inferior. Puedes usar las lecturas para derivar modelos, la práctica para resolver variantes a mano y el proyecto para documentar decisiones o comparar escenarios. Las tres columnas son estimaciones, no tiempos observados ni una equivalencia acreditada con las horas de docencia.

| Semana | Lectura complementaria (min) | Ejercicios (min) | Proyecto o revisión (min) | Total extra (min) |
| --- | ---: | ---: | ---: | ---: |
${supplementTable.join("\n")}

## Densidad de las clases

Medición en Chromium a ${plan.viewportMeasurement.width} × ${plan.viewportMeasurement.height} píxeles con los recursos desplegables cerrados. Se observan palabras visibles y el máximo de encabezados dentro de una ventana vertical de 800 píxeles. Las habilidades introducidas son los conceptos declarados en el glosario de prerrequisitos y el catálogo; sirven como aproximación de ideas nuevas. Los minutos a ${plan.readingWordsPerMinute} palabras por minuto son estimaciones.

| Clase | Palabras medidas | Minutos estimados | Encabezados máximos | Habilidades declaradas |
| --- | ---: | ---: | ---: | ---: |
${measurements.join("\n")}

El simulacro de ${final.duracionMin} minutos es opcional y queda fuera de la tabla. Hazlo en un bloque continuo de 90 minutos o en tres bloques de 30, según quieras ensayar el ritmo completo o repasar por problema. Si la semana 17 ya está ocupada, toma la modalidad completa después de entregar P3.

Fuente del presupuesto oficial: Programa INF30625, secciones 1 y 5, recuperado del historial de este repositorio.
`;

const output = new URL("docs/OPTIMIZACION_CARGA_SEMANAL.md", root);
if (process.argv.includes("--check")) {
  assert.equal(readFileSync(output, "utf8").replace(/\r\n/g, "\n"), doc, "Regenera la estimación con npm run build");
} else {
  writeFileSync(output, doc, "utf8");
}
