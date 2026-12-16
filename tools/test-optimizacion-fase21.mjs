#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/catalog.json"), "utf8"));
const proyectos = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/proyectos.json"), "utf8"));

console.log("=== TESTS OPTIMIZACIÓN FASE 21 ===");

assert.equal(proyectos.projects.length, 3, "Deben existir 3 proyectos P1-P3");

for (const p of proyectos.projects) {
  assert.ok(p.empresa && p.cargo && p.encargo, `Falta empresa/cargo/encargo en ${p.code}`);
  assert.ok(Array.isArray(p.datosDescargables) && p.datosDescargables.length >= 2, `Faltan datos descargables en ${p.code}`);
  for (const d of p.datosDescargables) {
    assert.ok(fs.existsSync(path.join(ROOT, d.path)), `Archivo descargable no existe: ${d.path}`);
  }
  assert.ok(Array.isArray(p.entregables) && p.entregables.length >= 3, `Faltan entregables en ${p.code}`);
  assert.ok(Array.isArray(p.rubrica) && p.rubrica.length >= 3, `Falta rúbrica en ${p.code}`);
  assert.equal(p.rubrica.length, 5, p.code);
  assert.equal(p.rubrica.reduce((total, row) => total + parseInt(row.ponderacion, 10), 0), 100, p.code);
  for (const { niveles } of p.rubrica) {
    assert.deepEqual(Object.keys(niveles), ["avanzado", "logrado", "enProceso", "sinEvidencia"], p.code);
    assert.ok(Object.values(niveles).every((desc) => desc.length > 20), p.code);
  }
  assert.ok(p.guia?.formulacion && p.guia?.implementacion && p.guia?.validacion && p.guia?.interpretacion, `Guía incompleta en ${p.code}`);
  assert.ok(p.escenarioNuevo?.enunciado && Array.isArray(p.escenarioNuevo?.opciones) && p.escenarioNuevo.opciones.length >= 3, `Falta escenario nuevo en ${p.code}`);
}

function makeEl(id = "") {
  const classes = new Set();
  const attrs = new Map();
  let htmlContent = "";
  let textVal = "";
  return {
    id, href: "", hidden: false, style: {}, dataset: {},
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
  nav: makeEl("chapter-nav"), article: makeEl("chapter-article"), topbarTitle: makeEl("topbar-title"),
  prevLink: makeEl("prev-chapter"), prevTitle: makeEl("prev-title"),
  nextLink: makeEl("next-chapter"), nextTitle: makeEl("next-title"),
  markCompleteBtn: makeEl("mark-complete-btn"), progressSummary: makeEl("progress-summary"),
  progressBar: makeEl("progress-bar"), inglesProgressSummary: makeEl("ingles-progress-summary"),
  inglesProgressPercent: makeEl("ingles-progress-percent"), inglesProgressBar: makeEl("ingles-progress-bar"),
  optProgressSummary: makeEl("opt-progress-summary"), optProgressPercent: makeEl("opt-progress-percent"),
  optProgressBar: makeEl("opt-progress-bar"), sidebarToggle: makeEl("sidebar-toggle"),
  sidebarClose: makeEl("sidebar-close"), sidebarOverlay: makeEl("sidebar-overlay"),
};

const sandbox = {
  window: null, console, CSS: { escape: (s) => String(s) }, AbortController,
  localStorage: { getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null), setItem: (k, v) => lsMap.set(k, String(v)), removeItem: (k) => lsMap.delete(k) },
  fetch: async (url) => {
    if (url === "optimizacion/data/catalog.json") return { ok: true, json: async () => catalog };
    if (url === "optimizacion/data/proyectos.json") return { ok: true, json: async () => proyectos };
    return { ok: false, json: async () => null };
  },
  document: {
    readyState: "complete", title: "", body: { dataset: {}, classList: makeEl("body").classList },
    getElementById: (id) => Object.values(els).find((e) => e.id === id) || null,
    querySelector: () => null, querySelectorAll: () => [], createElement: () => makeEl(), addEventListener() {},
  },
  scrollTo() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), setTimeout, clearTimeout,
};
sandbox.window = sandbox;

for (const file of [
  "js/storage.js", "js/app/html.js", "js/highlighter.js", "js/eval.js", "js/backup.js",
  "js/app/progress.js", "js/app/nav.js", "js/app/render.js", "js/optimizacion-templates.js",
  "js/optimizacion-proyectos.js", "js/optimizacion-route.js",
]) {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), sandbox, { filename: file });
}

const PyBook = sandbox.PyBook;
PyBook.announce = () => {};
PyBook._ctx = {
  manifest: { chapters: [{ id: "portada", title: "Portada", moduleId: "mod-0" }], modules: [{ id: "mod-0", title: "Módulo 0", chapters: [{ id: "portada", title: "Portada", moduleId: "mod-0", html: "<h1>Portada</h1>" }] }] },
  chapters: [{ id: "portada", title: "Portada", moduleId: "mod-0", html: "<h1>Portada</h1>" }],
  modules: [{ id: "mod-0", title: "Módulo 0", chapters: [{ id: "portada", title: "Portada", moduleId: "mod-0", html: "<h1>Portada</h1>" }] }],
  expandedNodes: new Set(), activeRenderToken: 0, isInitialPageLoad: false,
  els, html: PyBook.html, raw: PyBook.raw, escapeHtml: PyBook.escapeHtml,
};

for (const p of proyectos.projects) {
  await PyBook._renderOptimizacionRoute(p.id, ++PyBook._ctx.activeRenderToken);
  const out = els.article.innerHTML;
  const idxEncargo = out.indexOf("1. Encargo laboral completo");
  const idxGuia = out.indexOf("3. Guía desplegable de apoyo");
  const idxNuevo = out.indexOf("4. Escenario nuevo de adaptación");
  assert.ok(idxEncargo > 0 && idxGuia > idxEncargo && idxNuevo > idxGuia, `Orden de secciones incorrecto en ${p.code}`);
  assert.ok(out.includes('class="opt-module-card" data-proj-guide>'), `Guía debe ser desplegable cerrada inicialmente en ${p.code}`);
  assert.ok(out.includes("download"), `Debe incluir enlaces de descarga en ${p.code}`);
}

console.log("  ✅ 3 proyectos laborales (encargo, datos descargables, rúbrica, guía desplegable y escenario nuevo) verificados");
