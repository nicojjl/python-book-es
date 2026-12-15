#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/catalog.json"), "utf8"));

console.log("=== TESTS OPTIMIZACIÓN FASE 2 ===");

// 1. Verificar IDs estables en catalog.json
assert.equal(catalog.welcomeId, "optimizacion-bienvenida");
assert.equal(catalog.modules.length, 13, "Deben existir 13 módulos O0-O12");
const allLessons = catalog.modules.flatMap((m) => m.lessons);
assert.equal(allLessons.length, 29, "Deben existir 29 clases O0-1..O12-2");
assert.equal(catalog.controls.length, 7, "Deben existir 7 controles C1-C7");
assert.equal(catalog.projects.length, 3, "Deben existir 3 proyectos P1-P3");

const seenIds = new Set([catalog.welcomeId]);
for (const m of catalog.modules) {
  assert.match(m.id, /^opt-o\d+$/);
  assert.ok(!seenIds.has(m.id), `ID duplicado: ${m.id}`);
  seenIds.add(m.id);
  for (const l of m.lessons) {
    assert.match(l.id, /^opt-o\d+-\d+$/);
    assert.ok(!seenIds.has(l.id), `ID duplicado: ${l.id}`);
    seenIds.add(l.id);
  }
}
for (const c of catalog.controls) {
  assert.match(c.id, /^opt-c\d+$/);
  assert.ok(!seenIds.has(c.id), `ID duplicado: ${c.id}`);
  seenIds.add(c.id);
}
for (const p of catalog.projects) {
  assert.match(p.id, /^opt-p\d+$/);
  assert.ok(!seenIds.has(p.id), `ID duplicado: ${p.id}`);
  seenIds.add(p.id);
}
console.log("  ✅ Catálogo e IDs estables verificados (13 módulos, 29 clases, 7 controles, 3 proyectos)");

// 2. Simular runtime de navegador para nav + progress + render + optimizacion-route + backup
function makeEl(id = "") {
  const classes = new Set();
  const attrs = new Map();
  let htmlContent = "";
  let textVal = "";
  const listeners = new Map();
  const el = {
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
      toggle: (c, force) => {
        if (force === undefined) {
          if (classes.has(c)) { classes.delete(c); return false; }
          classes.add(c); return true;
        }
        if (force) classes.add(c); else classes.delete(c);
        return Boolean(force);
      },
      contains: (c) => classes.has(c),
    },
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
    removeAttribute: (k) => attrs.delete(k),
    addEventListener: (ev, fn) => {
      if (!listeners.has(ev)) listeners.set(ev, []);
      listeners.get(ev).push(fn);
    },
    querySelector: () => null,
    querySelectorAll: () => [],
    replaceChildren: (...nodes) => {
      textVal = nodes.map((n) => (typeof n === "string" ? n : n?.textContent || "")).join("");
    },
    focus() {},
  };
  return el;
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
  resetProgressBtn: makeEl("reset-progress-btn"),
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
    if (url === "optimizacion/data/catalog.json") {
      return { ok: true, json: async () => catalog };
    }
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
  "js/optimizacion-route.js",
]) {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), sandbox, { filename: file });
}

const PyBook = sandbox.PyBook;
PyBook.announce = () => {};
PyBook.ensureOptimizacionRoute = () => Promise.resolve();
const _baseRender = PyBook.render.renderChapter;
PyBook.render.renderChapter = async (id, ...rest) => {
  if (typeof id === "string" && (id === "optimizacion-bienvenida" || id.startsWith("opt-"))) {
    const t = ++PyBook._ctx.activeRenderToken;
    return PyBook._renderOptimizacionRoute(id, t);
  }
  return _baseRender(id, ...rest);
};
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

// Render inicial del sidebar: debe incluir Python, Inglés y Optimización
PyBook.nav.renderSidebar();
assert.ok(els.nav.innerHTML.includes('data-node-id="course-python"'));
assert.ok(els.nav.innerHTML.includes('data-node-id="course-ingles"'));
assert.ok(els.nav.innerHTML.includes('data-node-id="course-optimizacion"'));
console.log("  ✅ Sidebar incluye los 3 cursos propios: Python, Inglés y Optimización");

// Navegación directa a bienvenida
await PyBook.render.renderChapter("optimizacion-bienvenida");
assert.ok(PyBook._ctx.expandedNodes.has("course-optimizacion"));
assert.ok(els.article.innerHTML.includes("Optimización: Modelamiento, Algoritmos y Toma de Decisiones"));
assert.ok(els.article.innerHTML.includes('data-opt-module="opt-o0"'));
assert.ok(els.article.innerHTML.includes('data-opt-module="opt-o12"'));
assert.ok(els.prevLink.classList.contains("hidden"));
assert.equal(els.nextLink.href, "#opt-o0-1");
assert.equal(els.markCompleteBtn.hidden, true);
console.log("  ✅ Bienvenida de Optimización con temario plegable y enlace siguiente verificado");

// Enlace directo a una clase profunda (#opt-o4-2) despliega course-optimizacion y opt-o4
await PyBook.render.renderChapter("opt-o4-2");
assert.ok(PyBook._ctx.expandedNodes.has("course-optimizacion"));
assert.ok(PyBook._ctx.expandedNodes.has("opt-o4"));
assert.equal(els.prevLink.href, "#opt-o4-1");
assert.equal(els.nextLink.href, "#opt-o4-3");
assert.equal(els.markCompleteBtn.hidden, false);
assert.ok(els.nav.innerHTML.includes('data-node-id="opt-o4"'));
assert.ok(els.nav.innerHTML.includes('href="#opt-o4-2" class="nav-label" data-id="opt-o4-2" aria-current="page"'));
console.log("  ✅ Enlace directo #opt-o4-2 despliega unidad O4 y configura anterior/siguiente");

// Enlace directo a control (#opt-c3) y proyecto (#opt-p2)
await PyBook.render.renderChapter("opt-c3");
assert.ok(PyBook._ctx.expandedNodes.has("opt-controles"));
await PyBook.render.renderChapter("opt-p2");
assert.ok(PyBook._ctx.expandedNodes.has("opt-proyectos"));
console.log("  ✅ Enlaces directos a controles (#opt-c3) y proyectos (#opt-p2) despliegan sus grupos");

// Progreso en panel lateral + Respaldo + Importar + Compatibilidad legada + Reinicio
PyBook.progress.saveOptCompletedSet(new Set(["opt-o4-2", "opt-o0-1"]));
PyBook.progress.updateProgressUI();
assert.equal(els.optProgressSummary.textContent, "Optimización: 2/29");
assert.equal(els.optProgressPercent.textContent, "7%");
assert.equal(els.optProgressBar.style.width, "7%");

const storage = PyBook.storage;
storage.set(storage.KEYS.THEME.key, "coal");
const adapter = PyBook.backup.createEvalStorageAdapter(storage);
const baseSnapshot = JSON.parse(sandbox.PyBookEval.exportProgressSnapshot(adapter));
baseSnapshot.optimizacion = { completed: storage.get(storage.KEYS.OPT_PROGRESS.key, []) };
const exportedJson = JSON.stringify(baseSnapshot);

// Reinicio borra progress (incluyendo Optimización), preserva theme
storage.clearGroups(["progress", "drafts", "hints", "vfs"]);
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.OPT_PROGRESS.key, []))), []);
assert.equal(storage.get(storage.KEYS.THEME.key), "coal");

// Importar respaldo con Optimización restaura pybook_opt_progress_v1
const backupCtrl = PyBook.backup.createUiController();
const importNew = backupCtrl.importProgressFromJson(exportedJson);
assert.equal(importNew.ok, true);
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.OPT_PROGRESS.key, []))), ["opt-o4-2", "opt-o0-1"]);

// Importar respaldo legado (sin bloque optimizacion) sigue funcionando sin errores
const legacyJson = JSON.stringify({
  schema: "pybook_progress_export_v1",
  version: 1,
  completed: ["m0-leccion-1"],
  solved: [],
  hints: {},
  leitner: { version: 1, boxes: {} },
});
const importLegacy = backupCtrl.importProgressFromJson(legacyJson);
assert.equal(importLegacy.ok, true);
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.PROGRESS.key, []))), ["m0-leccion-1"]);

// Importar respaldo con bloque optimizacion inválido falla limpiamente
const badOptJson = JSON.stringify({
  schema: "pybook_progress_export_v1",
  version: 1,
  completed: [],
  solved: [],
  hints: {},
  leitner: { version: 1, boxes: {} },
  optimizacion: { completed: [123] },
});
const importBad = backupCtrl.importProgressFromJson(badOptJson);
assert.equal(importBad.ok, false);

console.log("  ✅ Progreso lateral, reinicio acotado, exportar/importar y compatibilidad legada verificados");
