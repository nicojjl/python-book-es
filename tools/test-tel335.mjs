#!/usr/bin/env node
/**
 * Pruebas unitarias e integración del piloto TEL-335 (M01 · C1):
 * - Catálogo y reparto de tiempo exacto (5 + 8 + 7 + 5 = 25 min)
 * - Datos ficticios reservados (RFC 2606 .example y RFC 5737 203.0.113.42)
 * - Diagrama SVG original accesible + alternativa textual equivalente (7 pasos)
 * - Sin imágenes generativas ni <img>
 * - Ruta normal del estudiante, práctica interactiva y persistencia de progreso
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

console.log("=== TESTS DEL PILOTO TEL-335 (M01 · C1) ===");

// 1. Catálogo y distribución de tiempo
const catalog = JSON.parse(read("tel335/data/catalog.json"));
assert.equal(catalog.course.code, "TEL-335");
assert.equal(catalog.course.pilot, true);
assert.equal(catalog.welcomeId, "tel335-bienvenida");
assert.equal(catalog.modules.length, 1);
assert.equal(catalog.modules[0].lessons.length, 1);
const lesson = catalog.modules[0].lessons[0];
assert.equal(lesson.id, "tel335-m01-l1");
assert.equal(lesson.durationMinutes, 25);
assert.deepEqual(lesson.timeSplit, { planteamiento: 5, explicacionVisual: 8, analisisCaso: 7, practica: 5 });
assert.equal(
  lesson.timeSplit.planteamiento +
    lesson.timeSplit.explicacionVisual +
    lesson.timeSplit.analisisCaso +
    lesson.timeSplit.practica,
  25
);
assert.match(lesson.fictionalExample.url, /\.example\b/, "Debe usar dominio reservado RFC 2606 (.example)");
assert.equal(lesson.fictionalExample.ip, "203.0.113.42", "Debe usar IP reservada RFC 5737");
console.log("  ✅ Catálogo TEL-335 y reparto 5+8+7+5=25 min verificados");

// 2. Puntos de entrada normales del estudiante
const portadaHtml = read("content/intro/portada.html");
const indexHtml = read("index.html");
const iconsSvg = read("assets/sidebar-icons.svg");
const navJs = read("js/app/nav.js");
const progressJs = read("js/app/progress.js");
const loaderJs = read("js/loader.js");
const storageJs = read("js/storage.js");
const appJs = read("app.js");
const buildSwJs = read("tools/build-sw.mjs");

assert.match(portadaHtml, /href="#tel335-bienvenida"/, "portada.html debe enlazar a #tel335-bienvenida");
assert.match(indexHtml, /id="tel335-progress-summary"/, "index.html debe incluir tel335-progress-summary");
assert.match(indexHtml, /id="tel335-progress-bar"/, "index.html debe incluir tel335-progress-bar");
assert.match(iconsSvg, /id="web"/, "sidebar-icons.svg debe incluir el símbolo web");
assert.match(navJs, /course-tel335/, "nav.js debe registrar el curso TEL-335");
assert.match(progressJs, /pybook_tel335_progress_v1/, "progress.js debe sincronizar el progreso de TEL-335");
assert.match(loaderJs, /ensureTel335Route/, "loader.js debe definir ensureTel335Route");
assert.match(storageJs, /TEL335_PROGRESS/, "storage.js debe registrar TEL335_PROGRESS");
assert.match(appJs, /_toggleTel335Complete/, "app.js debe delegar el toggle de completado a TEL-335");
assert.match(buildSwJs, /js\/tel335-route\.js/, "build-sw.mjs debe precachear js/tel335-route.js");
assert.match(buildSwJs, /tel335\/data\/catalog\.json/, "build-sw.mjs debe precachear tel335/data/catalog.json");
console.log("  ✅ Punto de entrada, navegación, progreso, storage y SW registrados");

// 3. Renderizado real en sandbox VM y verificación de interacciones
function makeEl(id = "") {
  const listeners = new Map();
  const el = {
    id,
    innerHTML: "",
    textContent: "",
    className: "",
    dataset: {},
    style: {},
    attributes: {},
    hidden: false,
    classList: {
      _s: new Set(),
      add(...c) { c.forEach((x) => this._s.add(x)); },
      remove(...c) { c.forEach((x) => this._s.delete(x)); },
      toggle(c, f) { if (f === undefined) f = !this._s.has(c); if (f) this._s.add(c); else this._s.delete(c); },
      contains(c) { return this._s.has(c); },
    },
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    dispatch(type, ev = {}) {
      for (const fn of listeners.get(type) || []) fn({ target: el, preventDefault() {}, ...ev });
    },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    focus() {},
  };
  return el;
}

const mem = new Map();
const byId = new Map([
  ["tel335-progress-summary", makeEl("tel335-progress-summary")],
  ["tel335-progress-bar", makeEl("tel335-progress-bar")],
  ["tel335-step-panel", makeEl("tel335-step-panel")],
  ["tel335-order-list", makeEl("tel335-order-list")],
  ["tel335-order-feedback", makeEl("tel335-order-feedback")],
  ["tel335-check-order", makeEl("tel335-check-order")],
  ["tel335-reset-order", makeEl("tel335-reset-order")],
  ["tel335-practice-summary", makeEl("tel335-practice-summary")],
  ["tel335-finish-lesson", makeEl("tel335-finish-lesson")],
  ["tel335-fb-q1", makeEl("tel335-fb-q1")],
  ["tel335-fb-q2", makeEl("tel335-fb-q2")],
  ["tel335-fb-q3", makeEl("tel335-fb-q3")],
  ["tel335-fb-q4", makeEl("tel335-fb-q4")],
]);
const article = makeEl("chapter-article");
article.querySelector = (sel) => (sel.startsWith("#") ? byId.get(sel.slice(1)) || null : null);
article.querySelectorAll = () => [];

const announcements = [];
const sb = {
  console,
  Promise,
  Set,
  Map,
  Array,
  Object,
  Number,
  String,
  Boolean,
  JSON,
  Math,
  fetch: async (url) => {
    assert.equal(url, "tel335/data/catalog.json");
    return { ok: true, json: async () => catalog };
  },
  document: {
    title: "",
    body: { dataset: {} },
    getElementById: (id) => byId.get(id) || null,
  },
  localStorage: {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, String(v)),
    removeItem: (k) => mem.delete(k),
  },
  PyBook: {},
};
sb.window = sb;

vm.runInNewContext(read("js/app/html.js"), sb, { filename: "js/app/html.js" });
vm.runInNewContext(read("js/storage.js"), sb, { filename: "js/storage.js" });

sb.PyBook._ctx = {
  els: {
    article,
    topbarTitle: makeEl("topbar-title"),
    prevLink: makeEl("prev-chapter"),
    prevTitle: makeEl("prev-title"),
    nextLink: makeEl("next-chapter"),
    nextTitle: makeEl("next-title"),
    markCompleteBtn: makeEl("mark-complete-btn"),
  },
  expandedNodes: new Set(),
  currentChapterId: "portada",
  activeRenderToken: 1,
  isInitialPageLoad: true,
  html: sb.PyBook.html,
  raw: sb.PyBook.raw,
  setSafeHtml: sb.PyBook.setSafeHtml,
  escapeHtml: sb.PyBook.escapeHtml,
};
sb.PyBook.nav = { renderSidebar() {} };
sb.PyBook.progress = { updateProgressUI() {} };
sb.PyBook.announce = (msg) => announcements.push(msg);

vm.runInNewContext(read("js/tel335-route.js"), sb, { filename: "js/tel335-route.js" });

// Bienvenida
await sb.PyBook._renderTel335Route("tel335-bienvenida", 1);
assert.match(article.innerHTML, /Desarrollo Web, APIs y Clientes Móviles/);
assert.match(article.innerHTML, /href="#tel335-m01-l1"/);
assert.match(article.innerHTML, /no publicado aún/i);

// Outline lateral
const outline = String(sb.PyBook._renderTel335Outline(catalog));
assert.match(outline, /data-id="tel335-bienvenida"/);
assert.match(outline, /data-id="tel335-m01-l1"/);

// Clase piloto
await sb.PyBook._renderTel335Route("tel335-m01-l1", 1);
const html = article.innerHTML;
assert.doesNotMatch(html, /<img\b/i, "No debe contener imágenes externas ni generativas (<img>)");
assert.match(html, /<svg[^>]*role="img"[^>]*aria-labelledby="tel335-svg-title tel335-svg-desc"/);
assert.match(html, /<title id="tel335-svg-title">/);
assert.match(html, /<desc id="tel335-svg-desc">/);
assert.match(html, /Alternativa textual equivalente al diagrama/);

// Los 7 pasos deben aparecer tanto en diagrama como en alternativa textual
for (let i = 1; i <= 7; i++) {
  assert.match(html, new RegExp(`Paso ${i}`), `Falta Paso ${i} en el contenido`);
}
for (const token of ["URL", "DNS", "TCP", "TLS", "GET /catalogo?q=redes", "200 OK", "#resultados", "203.0.113.42", "NXDOMAIN", "404 Not Found"]) {
  assert.ok(html.includes(token), `Falta explicación de '${token}'`);
}

// Verificación de encabezados (sin saltos) y th scope
for (const th of html.match(/<th\b[^>]*>/gi) || []) {
  assert.match(th, /\bscope=/i, "Todo <th> debe incluir scope");
}
const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
assert.equal(levels[0], 1, "La clase debe abrir con <h1>");
let prev = 1;
for (const lvl of levels.slice(1)) {
  assert.ok(lvl <= prev + 1, `Salto de encabezado h${prev} -> h${lvl}`);
  prev = lvl;
}

// Orden de actividad A y 4 preguntas de actividad B
const data = sb.PyBook._tel335Data;
assert.equal(data.STEPS.length, 7);
assert.equal(data.ORDER_CORRECT.length, 6);
assert.equal(data.QUIZ.length, 4);
for (const q of data.QUIZ) {
  assert.equal(q.options.filter((o) => o.ok).length, 1, `Pregunta ${q.id} debe tener exactamente 1 opción correcta`);
  for (const o of q.options) assert.ok(o.fb && o.fb.length > 15, `Opción ${q.id}.${o.id} debe tener retroalimentación`);
}

// Persistencia y completado
assert.equal(byId.get("tel335-progress-summary").textContent, "TEL-335: 0/1");
assert.equal(sb.PyBook._toggleTel335Complete(), true);
assert.equal(byId.get("tel335-progress-summary").textContent, "TEL-335: 1/1");
assert.deepEqual(JSON.parse(JSON.stringify(sb.PyBook.storage.get("pybook_tel335_progress_v1", []))), ["tel335-m01-l1"]);
assert.equal(sb.PyBook._toggleTel335Complete(), true);
assert.equal(byId.get("tel335-progress-summary").textContent, "TEL-335: 0/1");

// Botón finalizar clase desde la práctica
byId.get("tel335-finish-lesson").dispatch("click");
assert.equal(byId.get("tel335-progress-summary").textContent, "TEL-335: 1/1");
assert.ok(announcements.some((m) => m.includes("completada")));
console.log("  ✅ Renderizado, SVG+alternativa textual, accesibilidad, práctica y progreso verificados");

console.log("\n✅ test:tel335 OK.");
