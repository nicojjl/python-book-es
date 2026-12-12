#!/usr/bin/env node
/**
 * Genera data/manifest.js y data/exercises/<modId>.js a partir de los datos fuente.
 * Sin dependencias externas.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const DATA_GROUPS = [
  { modId: "intro", modTitle: "Introducción", track: "track-basico", files: ["data/intro.js"], globalVars: ["BOOK_INTRO"] },
  { modId: "mod-0", modTitle: "Módulo 0. Antes de empezar a programar", track: "track-basico", files: ["data/mod0.js"], globalVars: ["MOD0_DATA"] },
  { modId: "mod-1", modTitle: "Módulo 1. Fundamentos de Python", track: "track-basico", files: ["data/mod1_part1.js", "data/mod1_part2.js"], globalVars: ["MOD1_PART1", "MOD1_PART2"] },
  { modId: "mod-2", modTitle: "Módulo 2. Listas", track: "track-basico", files: ["data/mod2_part1.js", "data/mod2_part2.js"], globalVars: ["MOD2_PART1", "MOD2_PART2"] },
  { modId: "mod-3", modTitle: "Módulo 3. Bucles, Rangos y Tuplas", track: "track-basico", files: ["data/mod3_part1.js", "data/mod3_part2.js"], globalVars: ["MOD3_PART1", "MOD3_PART2"] },
  { modId: "mod-4", modTitle: "Módulo 4. Sentencias if", track: "track-basico", files: ["data/mod4_part1.js", "data/mod4_part2.js"], globalVars: ["MOD4_PART1", "MOD4_PART2"] },
  { modId: "mod-5", modTitle: "Módulo 5. Diccionarios y Anidamiento", track: "track-basico", files: ["data/mod5_part1.js", "data/mod5_part2.js"], globalVars: ["MOD5_PART1", "MOD5_PART2"] },
  { modId: "mod-6", modTitle: "Módulo 6. input() y Bucles while", track: "track-basico", files: ["data/mod6_part1.js", "data/mod6_part2.js"], globalVars: ["MOD6_PART1", "MOD6_PART2"] },
  { modId: "mod-7", modTitle: "Módulo 7. Funciones", track: "track-basico", files: ["data/mod7_part1.js", "data/mod7_part2.js"], globalVars: ["MOD7_PART1", "MOD7_PART2"] },
  { modId: "mod-8", modTitle: "Módulo 8. Clases", track: "track-basico", files: ["data/mod8_part1.js", "data/mod8_part2.js"], globalVars: ["MOD8_PART1", "MOD8_PART2"] },
  { modId: "mod-9", modTitle: "Módulo 9. Archivos y Excepciones", track: "track-basico", files: ["data/mod9_part1.js", "data/mod9_part2.js"], globalVars: ["MOD9_PART1", "MOD9_PART2"] },
  { modId: "mod-10", modTitle: "Módulo 10. Probar tu código", track: "track-basico", files: ["data/mod10_part1.js", "data/mod10_part2.js"], globalVars: ["MOD10_PART1", "MOD10_PART2"] },
  { modId: "mod-11", modTitle: "Módulo 11. Python Pythónico", track: "track-intermedio", files: ["data/mod11.js"], globalVars: ["MOD11_DATA"] },
  { modId: "mod-12", modTitle: "Módulo 12. Funciones Avanzadas", track: "track-intermedio", files: ["data/mod12.js"], globalVars: ["MOD12_DATA"] },
  { modId: "mod-13", modTitle: "Módulo 13. POO Avanzada", track: "track-intermedio", files: ["data/mod13.js"], globalVars: ["MOD13_DATA"] },
  { modId: "mod-14", modTitle: "Módulo 14. Errores, Recursos y Datos", track: "track-intermedio", files: ["data/mod14.js"], globalVars: ["MOD14_DATA"] },
  { modId: "mod-15", modTitle: "Módulo 15. Herramientas del Desarrollador", track: "track-profesional", files: ["data/mod15.js"], globalVars: ["MOD15_DATA"] },
  { modId: "mod-16", modTitle: "Módulo 16. Algoritmos y Estructuras", track: "track-profesional", files: ["data/mod16.js"], globalVars: ["MOD16_DATA"] },
  { modId: "mod-17", modTitle: "Módulo 17. Regex y Procesamiento de Texto", track: "track-profesional", files: ["data/mod17.js"], globalVars: ["MOD17_DATA"] },
  { modId: "mod-18", modTitle: "Módulo 18. Concurrencia y Rendimiento", track: "track-profesional", files: ["data/mod18.js"], globalVars: ["MOD18_DATA"] },
  { modId: "mdb", modTitle: "Ruta: Bases de datos", track: "track-rutas", files: ["data/mod_db.js"], globalVars: ["MOD_DB_DATA"] },
  { modId: "mauto", modTitle: "Ruta: Automatización", track: "track-rutas", files: ["data/mod_auto.js"], globalVars: ["MOD_AUTO_DATA"] },
  { modId: "mweb", modTitle: "Ruta: Web y APIs", track: "track-rutas", files: ["data/mod_web.js"], globalVars: ["MOD_WEB_DATA"] },
  { modId: "mdatos", modTitle: "Ruta: Datos", track: "track-rutas", files: ["data/mod_datos.js"], globalVars: ["MOD_DATOS_DATA"] },
  { modId: "mportafolio", modTitle: "Proyecto final", track: "track-portafolio", files: ["data/mod_portafolio.js"], globalVars: ["MOD_PORTAFOLIO_DATA"] },
  { modId: "mdiag", modTitle: "Evaluación diagnóstica", track: "track-evaluacion", files: ["data/mod_evaluacion.js"], globalVars: ["MOD_DIAG_DATA"] },
  { modId: "mexam", modTitle: "Exámenes y competencias", track: "track-evaluacion", files: ["data/mod_evaluacion.js"], globalVars: ["MOD_EXAM_DATA"] },
];

function decodeEntities(s) {
  return String(s)
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}


function extractWidgetKeys(html) {
  const keys = new Set();
  for (const m of String(html || "").matchAll(/\bid=["'](m\d+)-[^"']+["']/g)) {
    const modKey = "mod" + m[1].slice(1);
    if (fs.existsSync(path.join(ROOT, "js/widgets", `${modKey}.js`))) {
      keys.add(modKey);
    }
  }
  const ordered = [...keys].sort((a, b) => Number(a.slice(3)) - Number(b.slice(3)));
  if (/\bdata-anim=["'][a-z0-9-]+["']/.test(html)) ordered.push("stepper");
  return ordered;
}

function listWidgetFiles() {
  const dir = path.join(ROOT, "js/widgets");
  if (!fs.existsSync(dir)) return {};
  const out = {};
  for (const f of fs.readdirSync(dir).filter((x) => /^(mod\d+|stepper)\.js$/.test(x)).sort((a, b) => a.localeCompare(b, "en", { numeric: true }))) {
    const key = f.replace(/\.js$/, "");
    out[key] = `js/widgets/${f}`;
  }
  return out;
}

function extractHeadingsFromHtml(html, chapterId) {
  const matches = [...String(html || "").matchAll(/<h2(?:\s+[^>]*id="([^"]+)")?[^>]*>([\s\S]*?)<\/h2>/gi)];
  return matches.map((m, idx) => ({
    id: m[1] || `sec-${chapterId}-${idx + 1}`,
    text: decodeEntities(m[2].replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim(),
  }));
}


function sha256Hex(str) {
  return crypto.createHash("sha256").update(String(str), "utf8").digest("hex");
}

function splitExerciseForClient(ex) {
  const sol = {};
  if (ex.solution !== undefined) sol.solution = ex.solution;
  if (ex.solutionFiles !== undefined) sol.solutionFiles = ex.solutionFiles;
  const clientEx = { ...ex };
  if (clientEx.solution !== undefined) {
    clientEx.hasSolution = true;
    delete clientEx.solution;
  }
  if (clientEx.solutionFiles !== undefined) {
    clientEx.hasSolution = true;
    delete clientEx.solutionFiles;
  }
  if (Array.isArray(clientEx.tests)) {
    clientEx.tests = clientEx.tests.map((t) => {
      if (
        t &&
        t.hidden &&
        t.expectedOutput !== undefined &&
        !t.expectedLines &&
        !t.expectedNumericLines &&
        !t.regex
      ) {
        const clone = { ...t };
        clone.expectedOutputHash = sha256Hex(String(clone.expectedOutput).trim());
        delete clone.expectedOutput;
        return clone;
      }
      return t;
    });
  }
  return { clientEx, sol: Object.keys(sol).length ? sol : null };
}

export function buildAll({ write = true } = {}) {
  const sb = { window: {} };
  sb.window = sb;
  vm.createContext(sb);

  const loadedFiles = new Set();
  for (const g of DATA_GROUPS) {
    for (const rel of g.files) {
      if (loadedFiles.has(rel)) continue;
      loadedFiles.add(rel);
      vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), sb, { filename: rel });
    }
  }
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data/chapters.js"), "utf8"), sb, { filename: "data/chapters.js" });
  vm.runInContext(fs.readFileSync(path.join(ROOT, "tools/fixtures/exercises.js"), "utf8"), sb, { filename: "tools/fixtures/exercises.js" });

  const chapters = sb.BOOK_CHAPTERS || [];
  const exercises = sb.BOOK_EXERCISES || {};
  const chToMod = new Map(chapters.map((c) => [c.id, c.moduleId]));
  const mountedExToMod = new Map();
  for (const ch of chapters) {
    for (const m of String(ch.html || "").matchAll(/data-exercise-id="([^"]+)"/g)) {
      mountedExToMod.set(m[1], ch.moduleId);
    }
  }
  const modExMap = new Map();
  const modSolMap = new Map();
  for (const g of DATA_GROUPS) {
    modExMap.set(g.modId, {});
    modSolMap.set(g.modId, {});
  }
  const extraEx = {};
  const extraSol = {};

  for (const [exId, ex] of Object.entries(exercises)) {
    const modId = mountedExToMod.get(exId) || (ex.chapterId ? chToMod.get(ex.chapterId) : null);
    const { clientEx, sol } = splitExerciseForClient(ex);
    if (modId && modExMap.has(modId)) {
      modExMap.get(modId)[exId] = clientEx;
      if (sol) modSolMap.get(modId)[exId] = sol;
    } else {
      extraEx[exId] = clientEx;
      if (sol) extraSol[exId] = sol;
    }
  }

  const exDir = path.join(ROOT, "data/exercises");
  const solDir = path.join(ROOT, "data/solutions");
  if (write) {
    fs.mkdirSync(exDir, { recursive: true });
    fs.mkdirSync(solDir, { recursive: true });
  }

  const generatedExFiles = new Map();
  const generatedSolFiles = new Map();
  if (Object.keys(extraEx).length > 0) {
    const relExtra = "data/exercises/extra.js";
    const extraContent = `window.BOOK_EXERCISES = Object.assign(window.BOOK_EXERCISES || {}, ${JSON.stringify(extraEx)});\n`;
    generatedExFiles.set(relExtra, extraContent);
    if (write) fs.writeFileSync(path.join(ROOT, relExtra), extraContent, "utf8");
  }
  if (Object.keys(extraSol).length > 0) {
    const relExtraSol = "data/solutions/extra.js";
    const extraSolContent = `window.BOOK_SOLUTIONS = Object.assign(window.BOOK_SOLUTIONS || {}, ${JSON.stringify(extraSol)});\n`;
    generatedSolFiles.set(relExtraSol, extraSolContent);
    if (write) fs.writeFileSync(path.join(ROOT, relExtraSol), extraSolContent, "utf8");
  }
  for (const g of DATA_GROUPS) {
    const modEx = modExMap.get(g.modId);
    const exIds = Object.keys(modEx);
    if (exIds.length === 0) continue;
    const relEx = `data/exercises/${g.modId}.js`;
    const content = `window.BOOK_EXERCISES = Object.assign(window.BOOK_EXERCISES || {}, ${JSON.stringify(modEx)});\n`;
    generatedExFiles.set(relEx, content);
    if (write) fs.writeFileSync(path.join(ROOT, relEx), content, "utf8");

    const modSol = modSolMap.get(g.modId);
    if (Object.keys(modSol).length > 0) {
      const relSol = `data/solutions/${g.modId}.js`;
      const solContent = `window.BOOK_SOLUTIONS = Object.assign(window.BOOK_SOLUTIONS || {}, ${JSON.stringify(modSol)});\n`;
      generatedSolFiles.set(relSol, solContent);
      if (write) fs.writeFileSync(path.join(ROOT, relSol), solContent, "utf8");
    }
  }

  const manifestModules = DATA_GROUPS.map((g, order) => {
    const modChapters = chapters.filter((c) => c.moduleId === g.modId);
    const modEx = modExMap.get(g.modId);
    const exCount = Object.keys(modEx).length;
    return {
      id: g.modId,
      title: g.modTitle,
      track: g.track,
      order,
      files: g.files,
      globalVars: g.globalVars,
      exerciseFile: exCount > 0 ? `data/exercises/${g.modId}.js` : null,
      solutionFile: Object.keys(modSolMap.get(g.modId)).length > 0 ? `data/solutions/${g.modId}.js` : null,
      exerciseCount: exCount,
      chapterIds: modChapters.map((c) => c.id),
    };
  });

  const manifestChapters = chapters.map((ch, order) => {
    const g = DATA_GROUPS.find((x) => x.modId === ch.moduleId);
    const mounted = [...String(ch.html || "").matchAll(/data-exercise-id="([^"]+)"/g)].map((m) => m[1]);
    return {
      id: ch.id,
      title: ch.title,
      moduleId: ch.moduleId,
      moduleTitle: ch.moduleTitle,
      track: g ? g.track : "track-basico",
      order,
      files: g ? g.files : [],
      exerciseCount: mounted.length,
      exerciseIds: mounted,
      widgets: extractWidgetKeys(ch.html),
      headings: extractHeadingsFromHtml(ch.html, ch.id),
    };
  });

  let existingHashes = {};
  const manifestPath = path.join(ROOT, "data/manifest.js");
  if (fs.existsSync(manifestPath)) {
    try {
      const prevSb = { window: {} };
      prevSb.window = prevSb;
      vm.runInNewContext(fs.readFileSync(manifestPath, "utf8"), prevSb);
      if (prevSb.BOOK_MANIFEST && prevSb.BOOK_MANIFEST.assetHashes) {
        existingHashes = prevSb.BOOK_MANIFEST.assetHashes;
      }
    } catch {}
  }

  const englishLessonIds = Object.fromEntries(
    [["texto", "lessons.json"], ["listening", "listening.json"], ["speaking", "speaking.json"]].map(([track, file]) => {
      const syllabus = JSON.parse(fs.readFileSync(path.join(ROOT, "ingles", "data", file), "utf8"));
      const lessons = syllabus.levels.flatMap((level) => level.units.flatMap((unit) => unit.lessons));
      return [track, [...(syllabus.diagnostic ? [syllabus.diagnostic] : []), ...lessons].map(({ lessonId }) => lessonId)];
    })
  );

  const manifestObj = {
    certamenModules: fs.readdirSync(path.join(ROOT, "data/certamenes"))
      .filter(file => file.endsWith(".js")).map(file => path.basename(file, ".js")).sort(),
    totalChapters: manifestChapters.length,
    englishLessonIds,
    totalExercises: Object.keys(exercises).length,
    exerciseIds: Object.keys(exercises),
    extraExerciseFile: Object.keys(extraEx).length > 0 ? "data/exercises/extra.js" : null,
    extraExerciseCount: Object.keys(extraEx).length,
    widgetFiles: listWidgetFiles(),
    modules: manifestModules,
    chapters: manifestChapters,
    assetHashes: existingHashes,
  };

  const manifestContent = `window.BOOK_MANIFEST = ${JSON.stringify(manifestObj, null, 2)};\n`;
  if (write) fs.writeFileSync(manifestPath, manifestContent, "utf8");

  return { manifestObj, manifestContent, generatedExFiles, generatedSolFiles };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { manifestObj, generatedExFiles } = buildAll({ write: true });
  console.log(`✅ Generado data/manifest.js (${manifestObj.totalChapters} capítulos, ${manifestObj.totalExercises} ejercicios) y ${generatedExFiles.size} archivos en data/exercises/.`);
}
