#!/usr/bin/env node
/**
 * Guardián CI de orden curricular de conceptos y comportamiento PRIMM ("Predice"):
 *  - Verifica que conceptos clave exigidos por ejercicios se enseñen antes en el libro
 *    (raise en M9-L3 antes de ej-pset-m9, unicodedata.category en M17-L1 antes de ej-e17-2, etc.)
 *  - Verifica que .predict-reveal se oculte solo vía JS (.is-concealed) y no por defecto en CSS,
 *    preservando las páginas estáticas de lecciones/ (<noscript>).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
console.log("=== TESTS DE ORDEN DE CONCEPTOS Y PRIMM (test:concept-order) ===");

const checks = [
  {
    name: "raise enseñado en M9-L3 antes del Problem Set de cierre básico (ej-pset-m9)",
    file: "content/mod-9/m9-leccion-3.html",
    pattern: /raise\s+ValueError\(/,
  },
  {
    name: "unicodedata.category enseñado en M17-L1 antes de ej-e17-2",
    file: "content/mod-17/m17-leccion-1.html",
    pattern: /unicodedata\.category\(/,
  },
  {
    name: "def enseñado en M7-L1 antes de los ejercicios de funciones",
    file: "content/mod-7/m7-leccion-1.html",
    pattern: /def\s+[a-z_]+\(/,
  },
  {
    name: "class enseñado en M8-L1 antes de los ejercicios de POO",
    file: "content/mod-8/m8-leccion-1.html",
    pattern: /class\s+[A-Z]/,
  },
  {
    name: "yield enseñado en M12-L4 antes de los ejercicios de generadores",
    file: "content/mod-12/m12-leccion-4.html",
    pattern: /\byield\b/,
  },
  {
    name: "async def enseñado en M18-L4 antes de los ejercicios de asyncio",
    file: "content/mod-18/m18-leccion-4.html",
    pattern: /async\s+def\s+/,
  },
];

for (const c of checks) {
  const html = fs.readFileSync(path.join(ROOT, c.file), "utf8");
  assert.match(html, c.pattern, `Falta concepto previo en ${c.file}: ${c.name}`);
  console.log(`  ✅ ${c.name}`);
}

// Verificar pista de raise en ej-pset-m9
const exSrc = fs.readFileSync(path.join(ROOT, "tools/fixtures/exercises.js"), "utf8");
const psetBlock = exSrc.slice(exSrc.indexOf('"ej-pset-m9"'), exSrc.indexOf('"ej-pset-m9"') + 2500);
assert.match(psetBlock, /raise ValueError/, "Las pistas de ej-pset-m9 deben mencionar raise ValueError");
console.log("  ✅ Pista de ej-pset-m9 menciona raise ValueError");

// Verificar que .predict-reveal NO se oculta por defecto en CSS (solo con .is-concealed añadido por JS)
const appSrc = fs.readFileSync(path.join(ROOT, "js/app/render.js"), "utf8");
const cssSrc = fs.readFileSync(path.join(ROOT, "css/lecciones.css"), "utf8");
assert.match(appSrc, /function enhancePredictBoxes/, "app.js debe definir enhancePredictBoxes");
assert.match(appSrc, /is-concealed/, "app.js debe ocultar .predict-reveal vía JS con .is-concealed");
assert.match(appSrc, /aria-expanded/, "El botón de revelar predicción debe manejar aria-expanded");
assert.match(cssSrc, /\.predict-reveal\.is-concealed\s*\{\s*display:\s*none;/, "css/lecciones.css debe ocultar solo .predict-reveal.is-concealed");
assert.ok(!/\.predict-reveal\s*\{\s*display:\s*none;/.test(cssSrc), "css/lecciones.css NO debe ocultar .predict-reveal por defecto (rompería <noscript>)");
console.log("  ✅ Bloques PRIMM 'Predice' ocultan respuesta solo vía JS con botón accesible (compatible con <noscript>)");


// Verificar que no queden IDs legados ej-N-M (numeración desplazada) en exercises.js
const legacyIdHit = exSrc.match(/id:\s*"ej-\d+-\d+"/);
assert.ok(!legacyIdHit, `Se encontró un ID legado ej-N-M en tools/fixtures/exercises.js: ${legacyIdHit && legacyIdHit[0]}`);
console.log("  ✅ 0 IDs legados ej-N-M en tools/fixtures/exercises.js (numeración alineada a cada módulo)");

console.log("\n✅ test:concept-order OK.");
