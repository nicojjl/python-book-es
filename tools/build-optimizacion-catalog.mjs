#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MATRIX_PATH = path.join(ROOT, "docs/matriz-cobertura-optimizacion.json");
const OUT_PATH = path.join(ROOT, "optimizacion/data/catalog.json");

const matrix = JSON.parse(fs.readFileSync(MATRIX_PATH, "utf8"));

const modules = (matrix.units || []).map((unit) => {
  const modId = `opt-${unit.id.toLowerCase()}`;
  const weeks = Array.isArray(unit.weeks) ? unit.weeks : [unit.week];
  return {
    id: modId,
    code: unit.id,
    title: `${unit.id} · ${unit.title}`,
    rawTitle: unit.title,
    category: unit.category,
    weeks,
    lessons: (unit.classes || []).map((cls) => ({
      id: `opt-${cls.id.toLowerCase()}`,
      code: cls.id,
      moduleId: modId,
      moduleCode: unit.id,
      moduleTitle: `${unit.id} · ${unit.title}`,
      category: unit.category,
      weeks,
      title: `${cls.id} · ${cls.title}`,
      shortTitle: `${cls.id} · ${cls.title}`,
      rawTitle: cls.title,
      officialIds: cls.officialIds || [],
      objetivoVerificable: cls.objetivoVerificable,
      prerrequisitos: cls.prerrequisitos || [],
      ejercicioComprobacion: cls.ejercicioComprobacion,
      practica: cls.practica,
      evaluacion: cls.evaluacion,
    })),
  };
});

const controls = (matrix.assessments?.controls || []).map((ctrl) => ({
  id: `opt-${ctrl.id.toLowerCase()}`,
  code: ctrl.id,
  groupId: "opt-controles",
  title: `${ctrl.id} · ${ctrl.focus}`,
  shortTitle: `${ctrl.id} · Semana ${ctrl.week}`,
  week: ctrl.week,
  units: ctrl.units || [],
  officialIds: ctrl.officialIds || [],
  focus: ctrl.focus,
  type: "control",
}));

const projects = (matrix.assessments?.projects || []).map((proj) => ({
  id: `opt-${proj.id.toLowerCase()}`,
  code: proj.id,
  groupId: "opt-proyectos",
  title: `${proj.id} · ${proj.title}`,
  shortTitle: `${proj.id} · Semana ${proj.week}`,
  week: proj.week,
  units: proj.units || [],
  officialIds: proj.officialIds || [],
  deliverables: proj.deliverables || [],
  type: "proyecto",
}));

const catalog = {
  schemaVersion: "1.0.0",
  welcomeId: "optimizacion-bienvenida",
  course: matrix.course,
  courseDecisions: matrix.courseDecisions || [],
  officialContents: matrix.officialContents || [],
  modules,
  controls,
  projects,
};

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");
console.log(
  `✅ optimizacion/data/catalog.json generado (${modules.length} módulos, ${modules.reduce((acc, m) => acc + m.lessons.length, 0)} clases, ${controls.length} controles, ${projects.length} proyectos).`
);
