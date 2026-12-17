#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CURRICULUM_PATH = path.join(ROOT, "optimizacion/curriculum.json");
const OUT_PATH = path.join(ROOT, "optimizacion/data/catalog.json");

const curriculum = JSON.parse(fs.readFileSync(CURRICULUM_PATH, "utf8"));

const loadData = (name) => JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data", name + ".json"), "utf8"));
const miniLabs = loadData("mini-labs");
const bank = new Map(loadData("ejercicios-bank").exercises.map((exercise) => [exercise.id, exercise]));
const controlBank = new Map(loadData("controles").controls.map((control) => [control.code, control]));
const projectBank = new Map(loadData("proyectos").projects.map((project) => [project.code, project]));

function controlUnits(control) {
  return [...new Set(Object.values(control.versions).flat().map((question) => question.moduloOrigen))]
    .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
}

function lessonPractice(id, unitId) {
  const practice = bank.get(id);
  if (!practice || practice.moduleCode !== unitId) throw new Error(`Práctica ${id} ajena a ${unitId}`);
  return practice;
}

const modules = (curriculum.units || []).map((unit) => {
  const modId = `opt-${unit.id.toLowerCase()}`;
  const weeks = Array.isArray(unit.weeks) ? unit.weeks : [unit.week];
  return {
    id: modId,
    code: unit.id,
    title: `${unit.id} · ${unit.title}`,
    rawTitle: unit.title,
    category: unit.category,
    weeks,
    lessons: (unit.classes || []).map((cls) => {
      const practice = lessonPractice(cls.practiceId, unit.id);
      const assessmentIds = [...controlBank.values()].filter((ctrl) => controlUnits(ctrl).includes(unit.id)).map((ctrl) => ctrl.code);
      return {
        id: `opt-${cls.id.toLowerCase()}`,
        code: cls.id,
        moduleId: modId,
        moduleCode: unit.id,
        moduleTitle: `${unit.id} · ${unit.title}`,
        category: unit.category,
        weeks: [cls.week],
        teaches: cls.teaches || [],
        title: `${cls.id} · ${cls.title}`,
        shortTitle: `${cls.id} · ${cls.title}`,
        rawTitle: cls.title,
        officialIds: cls.officialIds || [],
        objetivoVerificable: `${cls.alignment.condition}, ${cls.alignment.action}. Para comprobarlo, ${cls.alignment.criterion}.`,
        alignment: cls.alignment,
        ...(cls.sequence ? { sequence: cls.sequence } : {}),
        ...(cls.lessonPilot ? { lessonPilot: cls.lessonPilot } : {}),
        ...(cls.extension ? { extension: cls.extension } : {}),
        ...(miniLabs[cls.id] ? { miniLab: true } : {}),
        prerrequisitos: cls.prerrequisitos || [],
        prerequisiteMap: cls.prerequisiteSkills.map((id) => ({ id, ...curriculum.skillGlossary[id] })),
        ejercicioComprobacion: cls.ejercicioComprobacion,
        practica: `${practice.id} · ${practice.objetivo}`,
        practiceId: practice.id,
        practiceRoute: `${modId}-prep`,
        evaluacion: assessmentIds.join(", ") || "Formativa",
        assessmentIds,
      };
    }),
  };
});

const controls = [...controlBank.values()].map((ctrl) => ({
  id: ctrl.id,
  code: ctrl.code,
  groupId: "opt-controles",
  title: ctrl.title,
  shortTitle: `${ctrl.code} · Semana ${ctrl.week}`,
  week: ctrl.week,
  units: controlUnits(ctrl),
  officialIds: ctrl.officialIds || [],
  focus: ctrl.title.split(" · ").slice(1).join(" · "),
  afterLessons: ctrl.afterLessons || [],
  retrievalChecks: curriculum.retrievalChecks.filter((check) => check.control === ctrl.code),
  extensionChecks: modules.flatMap((module) => module.lessons.filter((lesson) => lesson.extension?.control === ctrl.code)
    .map((lesson) => ({ ...lesson.extension.check, lesson: lesson.code }))),
  type: "control",
}));

const projects = [...projectBank.values()].map((project) => ({
  id: project.id,
  code: project.code,
  groupId: "opt-proyectos",
  title: project.title,
  shortTitle: `${project.code} · Semana ${project.week}`,
  week: project.week,
  units: project.units,
  officialIds: project.officialIds || [],
  deliverables: project.entregables,
  requiredSkills: project.requiredSkills || [],
  afterLessons: project.afterLessons || [],
  type: "proyecto",
}));

const allLessons = modules.flatMap((module) => module.lessons);
const officialContents = curriculum.officialContents.map((content) => {
  const covered = allLessons.filter((lesson) => lesson.officialIds.includes(content.id));
  const units = [...new Set(covered.map((lesson) => lesson.moduleCode))];
  return {
    ...content,
    units,
    classes: covered.map((lesson) => lesson.code),
    practices: [...new Set(covered.map((lesson) => lesson.practica))],
    evaluations: [...new Set(covered.flatMap((lesson) => lesson.assessmentIds).concat(
      projects.filter((project) => project.units.some((unit) => units.includes(unit))).map((project) => project.code)))],
  };
});

const catalog = {
  schemaVersion: "1.0.0",
  welcomeId: "optimizacion-bienvenida",
  course: curriculum.course,
  courseDecisions: curriculum.courseDecisions || [],
  officialContents,
  glossary: curriculum.glossary,
  misconceptions: curriculum.misconceptions || {},
  modules,
  controls,
  projects,
};

const output = `${JSON.stringify(catalog, null, 2)}\n`;
if (process.argv.includes("--check")) {
  if (fs.readFileSync(OUT_PATH, "utf8").replace(/\r\n/g, "\n") !== output) {
    console.error("El catálogo diverge del currículo o de los bancos. Ejecuta npm run build.");
    process.exitCode = 1;
  }
} else {
  fs.writeFileSync(OUT_PATH, output, "utf8");
  console.log(`Catálogo de Optimización generado · ${modules.length} módulos · ${allLessons.length} clases.`);
}
