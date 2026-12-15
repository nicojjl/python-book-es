#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/catalog.json"), "utf8"));

console.log("=== TESTS OPTIMIZACIÓN FASE 6 (O0 · DIAGNÓSTICO Y REPASO) ===");

const o01 = catalog.modules[0].lessons[0];
const o02 = catalog.modules[0].lessons[1];
assert.equal(o01.id, "opt-o0-1");
assert.equal(o02.id, "opt-o0-2");

const sandbox = {
  window: null,
  console,
  document: { readyState: "complete" },
  matchMedia: () => ({ matches: false }),
  setInterval,
  clearInterval,
};
sandbox.window = sandbox;
for (const file of ["js/app/html.js", "js/highlighter.js", "js/optimizacion-templates.js", "js/optimizacion-o0.js"]) {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), sandbox, { filename: file });
}
const PyBook = sandbox.PyBook;
PyBook._ctx = {
  html: PyBook.html,
  raw: PyBook.raw,
  els: { article: { innerHTML: "", querySelector: () => null } },
};
PyBook.setSafeHtml = (el, val) => { el.innerHTML = String(val); };

// 1. Verificar diagnóstico sin nota y los 6 temas
assert.ok(PyBook.optO0Diagnostic && typeof PyBook.optO0Diagnostic.render === "function");
PyBook.optO0Diagnostic.render(catalog);
const diagHtml = PyBook._ctx.els.article.innerHTML;
for (const topic of [
  "Sin nota",
  "Sistemas lineales",
  "Inecuaciones",
  "Rectas",
  "Matrices",
  "Sumatorias",
  "Código Python",
]) {
  assert.ok(diagHtml.includes(topic), `Falta tema en diagnóstico: ${topic}`);
}
const o0Src = fs.readFileSync(path.join(ROOT, "js/optimizacion-o0.js"), "utf8");
assert.ok(o0Src.includes('href="#${r.reviewId}"') || o0Src.includes("#opt-o0-1"));
assert.ok(o0Src.includes("#opt-o0-2"));
console.log("  ✅ Diagnóstico O0 sin nota evalúa los 6 temas y enlaza a repasos cortos");

// 2. Verificar O0-1 (animación intersección de dos rectas) y O0-2 (animación semiplano)
const spec01 = PyBook.optLessonSpecs["opt-o0-1"];
const spec02 = PyBook.optLessonSpecs["opt-o0-2"];
assert.ok(spec01 && spec02);

const html01 = String(PyBook.optTemplates.renderLesson(catalog, o01, spec01));
const html02 = String(PyBook.optTemplates.renderLesson(catalog, o02, spec02));
assert.ok(html01.includes("opt-o0-1-anim") && html01.includes("intersección de dos rectas"));
assert.ok(html02.includes("opt-o0-2-anim") && html02.includes("selección de un semiplano"));
assert.ok(o0Src.includes("Intersección de dos rectas mediante eliminación lineal"));
assert.ok(o0Src.includes("Cómo una desigualdad selecciona un semiplano"));
console.log("  ✅ O0-1 y O0-2 usan plantilla común e incluyen animaciones de rectas y semiplano");
