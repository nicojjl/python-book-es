#!/usr/bin/env node
/**
 * Pruebas unitarias Paso 1 de calidad:
 *  - Verifica barajado de opciones de quizzes (Fisher-Yates) en js/widgets/core.js
 *  - Verifica ausencia de Computer Modern Web Font (licencia sin verificar)
 *  - Verifica formato unificado de H1 ("Módulo N · Lección K:") en M17 y M18
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
console.log("=== TESTS PASO 1 (BARAJADO QUIZZES, LICENCIA FUENTES Y TÍTULOS M17–M18) ===");

// 1. Probar shuffleQuizOptions en sandbox
const coreSrc = fs.readFileSync(path.join(ROOT, "js/widgets/core.js"), "utf8");
const sb = { window: null, document: { querySelectorAll: () => [] }, PyBook: {}, console };
sb.window = sb;
vm.runInNewContext(coreSrc, sb, { filename: "js/widgets/core.js" });
assert.equal(typeof sb.PyBook.shuffleQuizOptions, "function", "PyBook.shuffleQuizOptions debe existir");

let firstIsA = 0;
const trials = 600;
let seed = 42;
const lcg = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
for (let i = 0; i < trials; i++) {
  const res = sb.PyBook.shuffleQuizOptions(["a", "b", "c"], lcg);
  assert.equal(res.length, 3);
  assert.deepEqual([...res].sort(), ["a", "b", "c"]);
  if (res[0] === "a") firstIsA++;
}
const pctA = firstIsA / trials;
assert.ok(pctA > 0.25 && pctA < 0.42, `Distribución esperada ~33% para 'a' en posición 0, obtenida ${(pctA * 100).toFixed(1)}%`);
console.log(`  ✅ shuffleQuizOptions distribuye uniformemente ('a' primero en ${(pctA * 100).toFixed(1)}% de ${trials} pruebas)`);

// 2. Verificar eliminación de Computer Modern sin licencia
const idx = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
assert.ok(!idx.includes("computer-modern-web-font"), "index.html no debe cargar Computer Modern sin licencia verificada");
const notices = fs.readFileSync(path.join(ROOT, "THIRD_PARTY_NOTICES.md"), "utf8");
assert.ok(!notices.includes("Sin verificar"), "THIRD_PARTY_NOTICES.md no debe tener recursos sin licencia verificada");
console.log("  ✅ Fuentes 100% con licencia verificada (STIX Two Text + JetBrains Mono OFL-1.1)");

// 3. Verificar títulos H1 unificados en M17 y M18
let checked = 0;
for (const [modNum, dir] of [[17, "content/mod-17"], [18, "content/mod-18"]]) {
  for (const f of fs.readdirSync(path.join(ROOT, dir))) {
    if (!f.endsWith(".html") || f.includes("resumen") || f.includes("proyecto")) continue;
    const html = fs.readFileSync(path.join(ROOT, dir, f), "utf8");
    const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    assert.ok(m, `Falta <h1> en ${dir}/${f}`);
    assert.ok(m[1].startsWith(`Módulo ${modNum} · Lección `), `Formato H1 inconsistente en ${dir}/${f}: ${m[1]}`);
    checked++;
  }
}
console.log(`  ✅ ${checked} lecciones de M17–M18 con formato H1 unificado ('Módulo N · Lección K:')`);

console.log("\n✅ test:paso1 OK.");
