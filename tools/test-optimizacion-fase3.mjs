#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/catalog.json"), "utf8"));

console.log("=== TESTS OPTIMIZACIÓN FASE 3 (PLANTILLAS COMPARTIDAS) ===");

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
      toggle: (c, force) => (force ? classes.add(c) : classes.delete(c)),
      contains: (c) => classes.has(c),
    },
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
    removeAttribute: (k) => attrs.delete(k),
    addEventListener() {},
    querySelector: () => null,
    querySelectorAll: () => [],
    replaceChildren: (...nodes) => {
      textVal = nodes.map((n) => (typeof n === "string" ? n : n?.textContent || "")).join("");
    },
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
  fetch: async (url) => (url === "optimizacion/data/catalog.json" ? { ok: true, json: async () => catalog } : { ok: false, json: async () => null }),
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

const _baseRender = PyBook.render.renderChapter;
PyBook.render.renderChapter = async (id, ...rest) => {
  if (typeof id === "string" && (id === "optimizacion-bienvenida" || id.startsWith("opt-"))) {
    const t = ++PyBook._ctx.activeRenderToken;
    return PyBook._renderOptimizacionRoute(id, t);
  }
  return _baseRender(id, ...rest);
};

// 1. Verificar 8 bloques y orden flexible en plantilla de lección
const sampleLesson = catalog.modules[0].lessons[0];
const standardOut = String(PyBook.optTemplates.renderLesson(catalog, sampleLesson, { layoutMode: "estandar" }));
for (const sec of PyBook.optTemplates.DEFAULT_SECTION_ORDER) {
  assert.ok(standardOut.includes(`data-opt-section="${sec}"`), `Falta sección ${sec}`);
}
const customOut = String(
  PyBook.optTemplates.renderLesson(catalog, sampleLesson, {
    sectionOrder: ["resumen", "preguntaInicial"],
  })
);
assert.ok(customOut.indexOf('data-opt-section="resumen"') < customOut.indexOf('data-opt-section="preguntaInicial"'));
console.log("  ✅ Plantilla de lección incluye los 8 bloques pedagógicos y soporta orden personalizado");

// 2. Verificar priorización por tema: Gráfico, Simplex, Modelamiento
await PyBook.render.renderChapter("opt-o3-1");
assert.ok(els.article.innerHTML.includes("opt-layout-grafico"));
assert.ok(
  els.article.innerHTML.indexOf('data-opt-section="visualizacion"') < els.article.innerHTML.indexOf('data-opt-section="notacion"'),
  "En método gráfico la región factible (visualización) debe ir primero"
);

await PyBook.render.renderChapter("opt-o4-2");
assert.ok(els.article.innerHTML.includes("opt-layout-simplex"));
assert.ok(els.article.innerHTML.includes("is-pivot-cell"));
assert.ok(els.article.innerHTML.includes("opt-pivot-tag"));
assert.ok(
  els.article.innerHTML.indexOf('data-opt-section="ejemploResuelto"') < els.article.innerHTML.indexOf('data-opt-section="intuicion"'),
  "En Simplex la tabla y pivote deben priorizarse"
);

await PyBook.render.renderChapter("opt-o1-1");
assert.ok(els.article.innerHTML.includes("opt-layout-modelamiento"));
assert.ok(els.article.innerHTML.includes("opt-translation-table"));
assert.ok(
  els.article.innerHTML.indexOf('data-opt-section="notacion"') < els.article.innerHTML.indexOf('data-opt-section="intuicion"'),
  "En modelamiento el enunciado y la traducción a ecuaciones deben priorizarse"
);
console.log("  ✅ Layouts especializados verificados: Gráfico, Simplex y Modelamiento");

// 3. Verificar plantillas de preparación, control, resultado y proyecto
await PyBook.render.renderChapter("opt-prep-c1");
assert.ok(els.article.innerHTML.includes("opt-template-prep"));
await PyBook.render.renderChapter("opt-c1");
assert.ok(els.article.innerHTML.includes("opt-template-control"));
await PyBook.render.renderChapter("opt-resultado-c1");
assert.ok(els.article.innerHTML.includes("opt-template-result"));
await PyBook.render.renderChapter("opt-p1");
assert.ok(els.article.innerHTML.includes("opt-template-project"));
console.log("  ✅ Plantillas compartidas de preparación, control, resultado y proyecto verificadas");

// 4. Verificar XSS y estilos responsivos para fórmulas/tablas en móvil y temas
const xssOut = String(
  PyBook.optTemplates.renderLesson(catalog, sampleLesson, {
    intuicion: '<img src=x onerror="alert(1)">',
  })
);
assert.ok(!xssOut.includes("<img src=x"));
assert.ok(xssOut.includes("&lt;img src=x"));

const css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
assert.ok(css.includes(".opt-table-wrap") && css.includes("overflow-x: auto"));
assert.ok(css.includes(".opt-formula-wrap") && css.includes("@media (max-width: 640px)"));
assert.ok(css.includes(".opt-pivot-tag") && css.includes("var(--fg)"));
console.log("  ✅ Saneamiento XSS y reglas CSS responsivas/temáticas verificadas");
