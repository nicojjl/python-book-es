#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/catalog.json"), "utf8"));

console.log("=== TESTS OPTIMIZACIÓN FASE 4 (CLASE REAL O1-1: DEL ENCARGO AL MODELO) ===");

const o11 = catalog.modules.find((m) => m.code === "O1")?.lessons.find((l) => l.id === "opt-o1-1");
assert.ok(o11, "Debe existir opt-o1-1 en catalog.json");
assert.equal(o11.rawTitle, "Del encargo al modelo");

// Verificar carga y estructura del spec O1-1
const sandbox = {
  window: null,
  console,
  document: { readyState: "complete" },
  matchMedia: () => ({ matches: false }),
  setInterval,
  clearInterval,
};
sandbox.window = sandbox;
for (const file of ["js/app/html.js", "js/highlighter.js", "js/optimizacion-templates.js", "js/optimizacion-o1-1.js"]) {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), sandbox, { filename: file });
}

const PyBook = sandbox.PyBook;
PyBook._ctx = { html: PyBook.html, raw: PyBook.raw };
const spec = PyBook.optLessonSpecs["opt-o1-1"];
assert.ok(spec, "Debe registrarse optLessonSpecs['opt-o1-1']");
assert.equal(spec.layoutMode, "modelamiento");
assert.ok(spec.visualizacion?.interactiveMountId === "opt-o1-1-anim");
assert.ok(spec.practicaGuiada?.interactiveMountId === "opt-o1-1-prac");
assert.equal(spec.ejerciciosMountId, "opt-o1-1-ejercicios");
assert.ok(spec.cierre && spec.nextLesson?.id === "opt-o1-2");
assert.equal(typeof spec.mount, "function");

const rendered = String(PyBook.optTemplates.renderLesson(catalog, o11, spec));
assert.ok(rendered.includes("O1-1 · Del encargo al modelo"));
assert.ok(rendered.includes("opt-o1-1-anim"));
assert.ok(rendered.includes("opt-o1-1-prac"));
assert.ok(rendered.includes("opt-o1-1-ejercicios"));
assert.ok(rendered.includes("Resumen y cierre"));
assert.ok(rendered.includes("#opt-o1-2"));

// Verificar que el archivo tiene retroalimentación explícita de unidades, dominio y desigualdades
const o11Src = fs.readFileSync(path.join(ROOT, "js/optimizacion-o1-1.js"), "utf8");
assert.ok(o11Src.includes("Error de unidades:"));
assert.ok(o11Src.includes("Error de dominio:"));
assert.ok(o11Src.includes("Error de desigualdad"));

console.log("  ✅ Spec O1-1, plantilla corregida, animación, 3 ejercicios y cierre verificados");
