#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/catalog.json"), "utf8"));
const controles = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/controles.json"), "utf8"));

console.log("=== TESTS OPTIMIZACIÓN FASE 20 ===");

assert.equal(controles.controls.length, 7, "Deben existir 7 controles C1-C7");

const expectedThemes = [
  /formulaci[oó]n y factibilidad/i,
  /m[eé]todo gr[aá]fico/i,
  /simplex/i,
  /programaci[oó]n entera y ramificaci[oó]n/i,
  /programaci[oó]n con restricciones y transporte/i,
  /transbordo y asignaci[oó]n/i,
  /vendedor viajero e integraci[oó]n/i,
];

controles.controls.forEach((ctrl, idx) => {
  assert.match(ctrl.title, expectedThemes[idx], `Tema incorrecto en ${ctrl.code}`);
  for (const ver of ["A", "B"]) {
    const qs = ctrl.versions[ver];
    assert.equal(qs.length, 4, `${ctrl.code} Forma ${ver} debe tener 4 preguntas`);
    const tipos = new Set(qs.map((q) => q.tipoPregunta));
    for (const t of ["formular", "calcular", "interpretar", "justificar"]) {
      assert.ok(tipos.has(t), `${ctrl.code} Forma ${ver} debe incluir pregunta de ${t}`);
    }
    if (idx >= 1) {
      assert.ok(qs.some((q) => q.habilidadPrevia === true), `${ctrl.code} Forma ${ver} debe incorporar al menos una habilidad previa`);
    }
    for (const q of qs) {
      assert.ok(q.rubrica.some((row) => row.porcentaje === 100) &&
        q.rubrica.some((row) => row.porcentaje === 0), q.id);
      for (const option of q.opciones.filter(({ credito }) => credito > 0 && credito < 1)) {
        assert.notEqual(q.desarrollo.tipo, "numerica", q.id);
        const row = q.rubrica.find((entry) => entry.id === option.criterioRubrica);
        assert.ok(row?.criterio, q.id);
        assert.equal(row.porcentaje, option.credito * 100, q.id);
        assert.equal(row.puntos, Math.round(q.puntaje * option.credito), q.id);
      }
    }
  }
});

// Simular runtime y verificar checkVersionEquivalence + renderizado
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
    if (url === "optimizacion/data/controles.json") return { ok: true, json: async () => controles };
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
  "js/optimizacion-controles.js",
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

for (const ctrlSpec of controles.controls) {
  const eq = PyBook.optControles.checkVersionEquivalence(ctrlSpec);
  assert.equal(eq.ok, true, `Equivalencia A/B falló en ${ctrlSpec.code}: ${JSON.stringify(eq)}`);

  await PyBook._renderOptimizacionRoute(ctrlSpec.id, ++PyBook._ctx.activeRenderToken);
  const out = els.article.innerHTML;
  assert.ok(out.includes(ctrlSpec.title), `Falta título en ${ctrlSpec.id}`);
  assert.ok(out.includes("Matriz de equivalencia (Forma A vs. Forma B)"), `Falta matriz de equivalencia en ${ctrlSpec.id}`);
  assert.ok(out.includes("Pauta de selección"), `Falta rúbrica en ${ctrlSpec.id}`);
  const sols = out.match(/data-ctrl-q-sol[^>]*>/g) || [];
  assert.equal(sols.length, 4, `Deben haber 4 soluciones ocultas inicialmente en ${ctrlSpec.id}`);
  assert.ok(sols.every((s) => s.includes("hidden")), `Soluciones deben iniciar ocultas en ${ctrlSpec.id}`);
}

console.log("  ✅ 7 controles acumulativos, rúbrica parcial y equivalencia A/B por habilidad/dificultad/cantidad verificados");
