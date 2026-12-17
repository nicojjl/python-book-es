#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/catalog.json"), "utf8"));
const bank = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/ejercicios-bank.json"), "utf8"));

console.log("=== TESTS OPTIMIZACIÓN FASE 19 ===");

// 1. Validar esquema del banco versionado
assert.equal(bank.schemaVersion, "1.0.0", "schemaVersion debe ser 1.0.0");
assert.ok(typeof bank.bankVersion === "string" && bank.bankVersion.length > 0);
assert.equal(Object.keys(bank.modulesPrep || {}).length, 13, "Debe haber repaso breve para los 13 módulos O0-O12");
assert.ok(bank.exercises.length >= 104, "Debe haber al menos ocho ejercicios por módulo");

for (const mod of catalog.modules) {
  const prep = bank.modulesPrep[mod.code];
  assert.ok(prep && Array.isArray(prep.repasoBreve) && prep.repasoBreve.length >= 3, `Falta repasoBreve en ${mod.code}`);
  const exs = bank.exercises.filter((e) => e.moduleCode === mod.code);
  assert.ok(exs.length >= 8, `${mod.code} debe tener ocho ejercicios o más`);
  assert.ok(exs.filter((exercise) => exercise.dificultad === "Avanzada").length / exs.length >= 0.25, mod.code);
  assert.ok(exs.filter((exercise) => exercise.rolPrep === "problema_autonomo").length >= 3, mod.code);
  assert.ok(exs.filter((exercise) => exercise.intercalados?.length).length >= 2, mod.code);
  for (const exercise of exs) {
    for (const prerequisite of exercise.intercalados || []) {
      const previousIndex = catalog.modules.findIndex(({ code }) => code === prerequisite);
      assert.ok(["MAT061", "INF129"].includes(prerequisite) ||
        (previousIndex >= 0 && previousIndex < catalog.modules.indexOf(mod)), exercise.id);
    }
  }
  const tipos = new Set(exs.map((e) => e.tipo));
  assert.ok(tipos.has("conceptual") && tipos.has("calculo") && tipos.has("formulacion"), `${mod.code} debe distinguir conceptual, calculo y formulacion`);
  for (const ex of exs) {
    assert.ok(ex.objetivo && ex.dificultad && ex.tiempoEstimadoMin > 0);
    assert.equal(ex.pistas.length, 3, ex.id);
    assert.ok(ex.respuesta && ex.solucionDesarrollada);
    assert.ok(Array.isArray(ex.opciones) && ex.opciones.length >= 3);
    assert.ok(ex.opciones.every((o) => ["supuesto", "ecuación", "paso"].includes(o.revisarTipo) && o.diagnostico));
  }
}
console.log("  ✅ Banco versionado verificado (13 módulos con práctica avanzada, autónoma e intercalada)");

// 2. Simular renderizado de #opt-o0-prep .. #opt-o12-prep
function makeEl(id = "") {
  const classes = new Set();
  const attrs = new Map();
  let htmlContent = "";
  let textVal = "";
  return {
    id,
    href: "",
    hidden: false,
    style: {},
    dataset: {},
    get innerHTML() { return htmlContent; },
    set innerHTML(v) { htmlContent = String(v); },
    get textContent() { return textVal; },
    set textContent(v) { textVal = String(v); },
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      toggle: (c, f) => (f ? classes.add(c) : classes.delete(c)),
      contains: (c) => classes.has(c),
    },
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
    removeAttribute: (k) => attrs.delete(k),
    addEventListener() {},
    querySelector: () => null,
    querySelectorAll: () => [],
    replaceChildren: (...n) => { textVal = n.map((x) => (typeof x === "string" ? x : x?.textContent || "")).join(""); },
    focus() {},
  };
}

const lsMap = new Map();
const els = {
  nav: makeEl("chapter-nav"),
  article: makeEl("chapter-article"),
  topbarTitle: makeEl("topbar-title"),
  prevLink: makeEl("prev-chapter"),
  prevTitle: makeEl("prev-title"),
  nextLink: makeEl("next-chapter"),
  nextTitle: makeEl("next-title"),
  markCompleteBtn: makeEl("mark-complete-btn"),
  progressSummary: makeEl("progress-summary"),
  progressBar: makeEl("progress-bar"),
  inglesProgressSummary: makeEl("ingles-progress-summary"),
  inglesProgressPercent: makeEl("ingles-progress-percent"),
  inglesProgressBar: makeEl("ingles-progress-bar"),
  optProgressSummary: makeEl("opt-progress-summary"),
  optProgressPercent: makeEl("opt-progress-percent"),
  optProgressBar: makeEl("opt-progress-bar"),
  sidebarToggle: makeEl("sidebar-toggle"),
  sidebarClose: makeEl("sidebar-close"),
  sidebarOverlay: makeEl("sidebar-overlay"),
};

const sandbox = {
  window: null,
  console,
  CSS: { escape: (s) => String(s) },
  AbortController,
  localStorage: {
    getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null),
    setItem: (k, v) => lsMap.set(k, String(v)),
    removeItem: (k) => lsMap.delete(k),
  },
  fetch: async (url) => {
    if (url === "optimizacion/data/catalog.json") return { ok: true, json: async () => catalog };
    if (url === "optimizacion/data/ejercicios-bank.json") return { ok: true, json: async () => bank };
    return { ok: false, json: async () => null };
  },
  document: {
    readyState: "complete",
    title: "",
    body: { dataset: {}, classList: makeEl("body").classList },
    getElementById: (id) => Object.values(els).find((e) => e.id === id) || null,
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => makeEl(),
    addEventListener() {},
  },
  scrollTo() {},
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  setTimeout,
  clearTimeout,
};
sandbox.window = sandbox;

for (const file of [
  "js/storage.js",
  "js/app/html.js",
  "js/highlighter.js",
  "js/eval.js",
  "js/backup.js",
  "js/app/progress.js",
  "js/app/nav.js",
  "js/app/render.js",
  "js/optimizacion-templates.js",
  "js/optimizacion-options.js",
  "js/optimizacion-prep.js",
  "js/optimizacion-route.js",
]) {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), sandbox, { filename: file });
}

const PyBook = sandbox.PyBook;
PyBook.announce = () => {};
PyBook._ctx = {
  manifest: { chapters: [{ id: "portada", title: "Portada", moduleId: "mod-0" }], modules: [{ id: "mod-0", title: "Módulo 0", chapters: [{ id: "portada", title: "Portada", moduleId: "mod-0", html: "<h1>Portada</h1>" }] }] },
  chapters: [{ id: "portada", title: "Portada", moduleId: "mod-0", html: "<h1>Portada</h1>" }],
  modules: [{ id: "mod-0", title: "Módulo 0", chapters: [{ id: "portada", title: "Portada", moduleId: "mod-0", html: "<h1>Portada</h1>" }] }],
  expandedNodes: new Set(),
  activeRenderToken: 0,
  isInitialPageLoad: false,
  els,
  html: PyBook.html,
  raw: PyBook.raw,
  escapeHtml: PyBook.escapeHtml,
};

for (const mod of catalog.modules) {
  const prepId = `${mod.id}-prep`;
  await PyBook._renderOptimizacionRoute(prepId, ++PyBook._ctx.activeRenderToken);
  const out = els.article.innerHTML;
  assert.ok(out.includes(`${mod.code} · Preparación y banco de ejercicios`), `Título faltante en ${prepId}`);
  assert.ok(out.includes("1. Repaso breve del módulo"), `Repaso breve faltante en ${prepId}`);
  assert.ok(out.includes("2. Detección de errores"), `Detección de errores faltante en ${prepId}`);
  assert.ok(out.includes("3. Práctica guiada"), `Práctica guiada faltante en ${prepId}`);
  assert.ok(out.includes("4. Problema autónomo"), `Problema autónomo faltante en ${prepId}`);
  assert.ok(out.includes("5. Banco versionado de ejercicios"), `Banco versionado faltante en ${prepId}`);

  // Verificar que todas las soluciones están ocultas inicialmente (hidden)
  const solBoxes = out.match(/data-solution-box[^>]*>/g) || [];
  assert.equal(solBoxes.length, bank.exercises.filter(({ moduleCode }) => moduleCode === mod.code).length, prepId);
  assert.ok(solBoxes.every((tag) => tag.includes("hidden")), `Las soluciones en ${prepId} deben iniciar ocultas (hidden)`);

  // Verificar enlace previo apunta a la última clase del módulo
  const lastLesson = mod.lessons[mod.lessons.length - 1];
  assert.equal(els.prevLink.href, `#${lastLesson.id}`, `Enlace previo de ${prepId} debe apuntar a ${lastLesson.id}`);
}

console.log("  ✅ 13 páginas de preparación (#opt-o0-prep..#opt-o12-prep) y soluciones ocultas verificadas");
