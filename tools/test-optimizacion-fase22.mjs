#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/catalog.json"), "utf8"));
const certamen = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/certamen-final.json"), "utf8"));

console.log("=== TESTS OPTIMIZACIÓN FASE 22 ===");

assert.equal(certamen.isPractice, true);
assert.equal(certamen.duracionMin, 90);
assert.equal(certamen.timeBreakdown.reduce((s, x) => s + x.minutos, 0), 90);
assert.equal(certamen.timeBreakdown.reduce((s, x) => s + x.puntaje, 0), 100);

for (const ver of ["A", "B"]) {
  const ps = certamen.versions[ver].problemas;
  assert.equal(ps.length, 3, `Forma ${ver} debe tener 3 problemas`);
  assert.deepEqual(ps.map((p) => p.rol), ["formulacion_interpretacion", "resolucion_justificacion", "transferencia_escenario"]);
  assert.equal(ps.reduce((s, p) => s + p.puntaje, 0), 100);
  for (const p of ps) {
    assert.ok(p.solucionDesarrollada && p.rubricaApartados.reduce((s, r) => s + r.puntos, 0) === p.puntaje);
  }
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
      add: (c) => classes.add(c), remove: (c) => classes.delete(c),
      toggle: (c, f) => (f ? classes.add(c) : classes.delete(c)), contains: (c) => classes.has(c),
    },
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
    removeAttribute: (k) => attrs.delete(k),
    addEventListener() {}, querySelector: () => null, querySelectorAll: () => [],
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
  crypto: { randomUUID: () => "uuid-cf-1" },
  localStorage: { getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null), setItem: (k, v) => lsMap.set(k, String(v)), removeItem: (k) => lsMap.delete(k) },
  fetch: async (url) => {
    if (url === "optimizacion/data/catalog.json") return { ok: true, json: async () => catalog };
    if (url === "optimizacion/data/certamen-final.json") return { ok: true, json: async () => certamen };
    return { ok: false, json: async () => null };
  },
  document: {
    readyState: "complete", title: "", body: { dataset: {}, classList: makeEl("body").classList },
    getElementById: (id) => Object.values(els).find((e) => e.id === id) || null,
    querySelector: () => null, querySelectorAll: () => [], createElement: () => makeEl(), addEventListener() {},
  },
  scrollTo() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), setTimeout, clearTimeout, setInterval, clearInterval,
};
sandbox.window = sandbox;

for (const file of [
  "js/storage.js", "js/app/html.js", "js/highlighter.js", "js/eval.js", "js/backup.js",
  "js/app/progress.js", "js/app/nav.js", "js/app/render.js", "js/certamen-session.js",
  "js/optimizacion-templates.js", "js/optimizacion-certamen.js", "js/optimizacion-route.js",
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

// Verificar render inicial
await PyBook._renderOptimizacionRoute("opt-certamen-final", ++PyBook._ctx.activeRenderToken);
assert.ok(els.article.innerHTML.includes("Práctica del curso (no calificatoria)"));
assert.ok(els.article.innerHTML.includes("Desglose de tiempo (90 min)"));

// Verificar ciclo de vida completo con certamenSession: iniciar -> guardar -> reanudar -> entregar -> revisar
const exam = {
  duracion: 90,
  revision: 1,
  problemas: certamen.versions.A.problemas.map((p) => ({ ...p, codigoInicial: JSON.stringify({ version: "A", choice: "", why: "" }) })),
};
const optStorage = {
  KEYS: { CERTAMEN_ATTEMPTS: { key: "pybook_opt_certamen_v1" } },
  get(k, f) { const r = sandbox.localStorage.getItem(k); return r ? JSON.parse(r) : f; },
  set(k, v) { sandbox.localStorage.setItem(k, JSON.stringify(v)); return true; },
};
const session = PyBook.certamenSession.createSession({ storage: optStorage, moduleId: "opt-certamen-final", exam });
const att1 = session.start();
assert.equal(att1.estado, "en_curso");
session.save(att1.id, [
  JSON.stringify({ version: "A", choice: "a", why: "Porque el costo fijo es discontinuo y requiere variable binaria." }),
  JSON.stringify({ version: "A", choice: "a", why: "Porque Branch & Bound evita la cota relajada fraccionaria." }),
  JSON.stringify({ version: "A", choice: "a", why: "Porque G1+Batería ahorra $190 frente a G1+G2." }),
]);

// Reanudar tras volver a la ruta
const resumed = session.start();
assert.equal(resumed.id, att1.id, "Debe reanudar el intento en curso");
await PyBook._renderOptimizacionRoute("opt-certamen-final", ++PyBook._ctx.activeRenderToken);
assert.ok(els.article.innerHTML.includes("Reanudar simulacro en curso"));
assert.ok(els.article.innerHTML.includes("Entregar y revisar simulacro"));

// Entregar y revisar
session.freeze(att1.id, resumed.codigos);
session.recordGrade(att1.id, [35, 35, 30]);
await PyBook._renderOptimizacionRoute("opt-certamen-final", ++PyBook._ctx.activeRenderToken);
assert.ok(els.article.innerHTML.includes("Resultado de revisión (Forma A)"));
assert.ok(els.article.innerHTML.includes("Afirmaciones presentes en mi justificación"));
assert.ok(!els.article.innerHTML.includes("Estimación por palabras clave"));
assert.ok(els.article.innerHTML.includes("Solución desarrollada:"));

console.log("  ✅ Simulacro 90 min (práctica), 2 versiones, rúbrica y flujo reanudar/entregar/revisar verificados");
