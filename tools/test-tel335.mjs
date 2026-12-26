#!/usr/bin/env node
/**
 * Pruebas unitarias e integración del curso completo TEL-335:
 * - 14 módulos, 56 clases (25 min c/u: 5+8+7+5), 3 certámenes (10%, 15%, 20%) y proyecto (40%)
 * - Diagrama SVG accesible + alternativa textual equivalente en cada clase
 * - Sin imágenes externas (<img>), jerarquía de encabezados válida y <th scope>
 * - Práctica verificable (ordenamiento + quiz con retroalimentación diferenciada)
 * - Evaluaciones con rúbrica y ejemplos parciales
 * - Persistencia de progreso (0/56 -> 1/56 -> 0/56)
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

console.log("=== TESTS DEL CURSO COMPLETO TEL-335 (14 MÓDULOS · 56 CLASES) ===");

// 1. Catálogo y estructura de los 14 módulos
const catalog = JSON.parse(read("tel335/data/catalog.json"));
assert.equal(catalog.course.code, "TEL-335");
assert.equal(catalog.course.status, "completo");
assert.equal(catalog.welcomeId, "tel335-bienvenida");
assert.equal(catalog.modules.length, 14, "Deben existir exactamente 14 módulos");

const allLessonIds = new Set();
const modDataByFile = new Map();
for (const mod of catalog.modules) {
  assert.equal(mod.lessons.length, 4, `${mod.code} debe tener exactamente 4 clases`);
  const modJson = JSON.parse(read(mod.dataFile));
  modDataByFile.set(mod.dataFile, modJson);
  assert.equal(modJson.lessons.length, 4);
  for (const l of modJson.lessons) {
    assert.ok(!allLessonIds.has(l.id), `ID duplicado: ${l.id}`);
    allLessonIds.add(l.id);
    assert.equal(l.durationMinutes, 25, `${l.id} debe planificar 25 min`);
    assert.deepEqual(l.timeSplit, { planteamiento: 5, explicacionVisual: 8, analisisCaso: 7, practica: 5 });
    assert.ok(l.problem?.title && l.problem?.body && l.problem?.ticket, `${l.id} requiere planteamiento`);
    assert.ok(l.diagram?.steps?.length >= 5, `${l.id} requiere al menos 5 pasos en diagrama`);
    assert.ok(l.analysis?.headers?.length >= 2 && l.analysis?.rows?.length >= 1, `${l.id} requiere tabla comparativa`);
    assert.ok(l.practice?.orderItems?.length >= 4, `${l.id} requiere actividad de ordenamiento`);
    assert.ok(l.practice?.quiz?.length >= 3, `${l.id} requiere al menos 3 preguntas`);
    for (const q of l.practice.quiz) {
      assert.equal(q.options.filter((o) => o.ok).length, 1, `${l.id}.${q.id} debe tener exactamente 1 correcta`);
      for (const o of q.options) assert.ok(o.fb && o.fb.length > 10, `${l.id}.${q.id}.${o.id} requiere retroalimentación`);
    }
  }
}
assert.equal(allLessonIds.size, 56, "Deben existir exactamente 56 clases únicas");
console.log("  ✅ 14 módulos y 56 clases verificados (reparto 5+8+7+5=25 min, diagramas y quizzes)");

// 2. Evaluaciones y proyecto
const evalJson = JSON.parse(read("tel335/data/evaluaciones.json"));
assert.equal(evalJson.evaluations.length, 4, "Deben existir C1, C2, C3 y Proyecto");
const weights = Object.fromEntries(evalJson.evaluations.map((e) => [e.id, e.weightPercent]));
assert.equal(weights["tel335-certamen-1"], 10);
assert.equal(weights["tel335-certamen-2"], 15);
assert.equal(weights["tel335-certamen-3"], 20);
assert.equal(weights["tel335-proyecto"], 40);
for (const ev of evalJson.evaluations) {
  if (ev.kind === "exam") {
    assert.equal(ev.duracionMin, 90, `${ev.id} debe durar 90 min`);
    assert.equal(ev.totalPoints, 100, `${ev.id} debe sumar 100 pts`);
    assert.ok(ev.versions?.A && ev.versions?.B, `${ev.id} debe tener Forma A y Forma B`);
    for (const ver of ["A", "B"]) {
      const v = ev.versions[ver];
      const mcSum = v.mcQuestions.reduce((s, q) => s + q.points, 0);
      const devSum = v.devTasks.reduce((s, t) => s + t.points, 0);
      assert.equal(mcSum, 40, `${ev.id}.${ver} MC debe sumar 40 pts`);
      assert.equal(devSum, 60, `${ev.id}.${ver} desarrollo debe sumar 60 pts`);
      for (const q of v.mcQuestions) {
        assert.equal(q.options.filter((o) => o.ok).length, 1, `${ev.id}.${ver}.${q.id} 1 correcta`);
      }
      for (const t of v.devTasks) {
        assert.ok(t.rubric && t.partialExample, `${ev.id}.${ver}.${t.id} requiere rúbrica y ejemplo parcial`);
      }
    }
  } else {
    assert.ok(ev.tasks.length >= 4, `${ev.id} debe tener consignas`);
    for (const t of ev.tasks) {
      assert.ok(t.rubric && t.partialExample, `${ev.id}.${t.id} requiere rúbrica y ejemplo parcial`);
    }
  }
}
console.log("  ✅ 3 certámenes 90 min (Formas A/B, 40+60=100 pts) y proyecto (40%) verificados");

// 3. Puntos de integración en LibroInteractivo
assert.match(read("content/intro/portada.html"), /href="#tel335-bienvenida"/);
assert.match(read("index.html"), /id="tel335-progress-summary"/);
assert.match(read("js/app/nav.js"), /course-tel335/);
assert.match(read("js/app/progress.js"), /pybook_tel335_progress_v1/);
assert.match(read("js/loader.js"), /ensureTel335Route/);
assert.match(read("js/storage.js"), /TEL335_PROGRESS/);
assert.match(read("tools/build-sw.mjs"), /js\/tel335-route\.js/);
console.log("  ✅ Puntos de entrada, navegación, progreso, storage y SW verificados");

// 4. Renderizado real de las 56 clases + bienvenida + 4 evaluaciones en VM
function makeEl(id = "") {
  const listeners = new Map();
  return {
    id, innerHTML: "", textContent: "", className: "", dataset: {}, style: {}, attributes: {}, hidden: false,
    classList: {
      _s: new Set(),
      add(...c) { c.forEach((x) => this._s.add(x)); },
      remove(...c) { c.forEach((x) => this._s.delete(x)); },
      toggle(c, f) { if (f === undefined) f = !this._s.has(c); if (f) this._s.add(c); else this._s.delete(c); },
      contains(c) { return this._s.has(c); },
    },
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    addEventListener(type, fn) { if (!listeners.has(type)) listeners.set(type, []); listeners.get(type).push(fn); },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    focus() {},
  };
}

const mem = new Map();
const byId = new Map([
  ["tel335-progress-summary", makeEl("tel335-progress-summary")],
  ["tel335-progress-bar", makeEl("tel335-progress-bar")],
]);
const article = makeEl("chapter-article");
article.querySelector = (sel) => (sel.startsWith("#") ? byId.get(sel.slice(1)) || null : null);

const sb = {
  console, Promise, Set, Map, Array, Object, Number, String, Boolean, JSON, Math, Date,
  setInterval: () => 1,
  clearInterval: () => {},
  crypto: { randomUUID: () => "test-uuid-1" },
  fetch: async (url) => {
    if (url === "tel335/data/catalog.json") return { ok: true, json: async () => catalog };
    if (url === "tel335/data/evaluaciones.json") return { ok: true, json: async () => evalJson };
    if (modDataByFile.has(url)) return { ok: true, json: async () => modDataByFile.get(url) };
    return { ok: false, status: 404, json: async () => ({}) };
  },
  document: { title: "", body: { dataset: {} }, getElementById: (id) => byId.get(id) || null },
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
vm.runInNewContext(read("js/certamen-session.js"), sb, { filename: "js/certamen-session.js" });
sb.PyBook._ctx = {
  els: {
    article, topbarTitle: makeEl("topbar-title"),
    prevLink: makeEl("prev-chapter"), prevTitle: makeEl("prev-title"),
    nextLink: makeEl("next-chapter"), nextTitle: makeEl("next-title"),
    markCompleteBtn: makeEl("mark-complete-btn"),
  },
  expandedNodes: new Set(), currentChapterId: "portada", activeRenderToken: 1, isInitialPageLoad: true,
  html: sb.PyBook.html, raw: sb.PyBook.raw, setSafeHtml: sb.PyBook.setSafeHtml, escapeHtml: sb.PyBook.escapeHtml,
};
sb.PyBook.nav = { renderSidebar() {} };
sb.PyBook.progress = { updateProgressUI() {} };
sb.PyBook.announce = () => {};
vm.runInNewContext(read("js/tel335-route.js"), sb, { filename: "js/tel335-route.js" });

// Bienvenida y outline lateral compatible con nav.js
await sb.PyBook._renderTel335Route("tel335-bienvenida", 1);
assert.match(article.innerHTML, /Diseño de Aplicaciones Web y Móviles/);
assert.match(article.innerHTML, /PS = C1×0,10/);
assert.equal(sb.PyBook._ctx.tel335Lessons.length, 56, "ctx.tel335Lessons debe contener las 56 clases para progress.js");
assert.equal(byId.get("tel335-progress-summary").textContent, "TEL-335: 0/56");
const outline = String(sb.PyBook._renderTel335Outline(catalog));
assert.ok(!outline.trimStart().startsWith("<ul"), "renderTel335Outline debe devolver <li> directos para nav.js");
assert.match(outline, /class="nav-group[^"]*" data-node-id="tel335-m01"/);
assert.match(outline, /class="nav-group[^"]*" data-node-id="tel335-evals"/);
assert.match(outline, /class="nav-module-btn"/);

// Todas las 56 clases
for (const lid of allLessonIds) {
  await sb.PyBook._renderTel335Route(lid, 1);
  const html = article.innerHTML;
  assert.doesNotMatch(html, /<img\b/i, `${lid} no debe usar <img>`);
  assert.match(html, /<svg[^>]*role="img"[^>]*aria-labelledby="tel335-svg-title tel335-svg-desc"/, `${lid} SVG accesible`);
  assert.match(html, /Alternativa textual equivalente al diagrama/, `${lid} alternativa textual`);
  for (const th of html.match(/<th\b[^>]*>/gi) || []) assert.match(th, /\bscope=/i);
  const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  assert.equal(levels[0], 1, `${lid} debe iniciar con <h1>`);
  let prev = 1;
  for (const lvl of levels.slice(1)) { assert.ok(lvl <= prev + 1, `${lid} salto h${prev}->h${lvl}`); prev = lvl; }
}

// Las 4 evaluaciones (3 certámenes 90 min + proyecto)
for (const ev of evalJson.evaluations) {
  await sb.PyBook._renderTel335Route(ev.id, 1);
  if (ev.kind === "exam") {
    assert.match(article.innerHTML, /90 min/);
    assert.match(article.innerHTML, /Forma A/);
    assert.match(article.innerHTML, /Forma B/);
    assert.match(article.innerHTML, /Iniciar certamen \(90 min\)/);
  } else {
    assert.match(article.innerHTML, /Pauta de corrección y ejemplo de respuesta parcial/);
  }
}

// Toggle completado
await sb.PyBook._renderTel335Route("tel335-m08-l4", 1);
assert.equal(sb.PyBook._toggleTel335Complete(), true);
assert.equal(byId.get("tel335-progress-summary").textContent, "TEL-335: 1/56");
assert.equal(sb.PyBook._toggleTel335Complete(), true);
assert.equal(byId.get("tel335-progress-summary").textContent, "TEL-335: 0/56");

console.log("  ✅ 56 clases, bienvenida, 4 evaluaciones, SVG+alt textual, encabezados y progreso 0/56->1/56 OK");
console.log("\n✅ test:tel335 OK.");
