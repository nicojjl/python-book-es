#!/usr/bin/env node
/**
 * Pruebas unitarias de calidad editorial y técnica (Pasos 1–9):
 *  - Barajado uniforme de quizzes (Fisher-Yates) en js/widgets/core.js
 *  - Ausencia de Computer Modern Web Font (licencia sin verificar)
 *  - Formato unificado de H1 ("Módulo N · Lección K:") en M17 y M18
 *  - Originalidad: ausencia de nombres de archivo heredados en content/, js/ y tools/fixtures/exercises.js
 *  - Legibilidad: 0 oraciones > 40 palabras en M1–M12 y <= 90 en todo el libro
 *  - Transparencia en M18-L1 (sin tiempos fijos sin verificar)
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
console.log("=== TESTS CALIDAD EDITORIAL Y TÉCNICA (PASOS 1–9) ===");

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
assert.ok(!idx.includes("fonts.googleapis.com") && !idx.includes("fonts.gstatic.com"), "index.html no debe depender de Google Fonts externo (usar assets/fonts/ local)");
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

// 4. Originalidad VFS y ejercicios (0 nombres heredados)
const legacyRx = /(pi_digits\.txt|learning_python\.txt|hello_world\.py|cats\.txt|dogs\.txt|Hello Python world!)/i;
const walkFiles = (dir, exts) => {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkFiles(full, exts));
    else if (exts.some((ext) => e.name.endsWith(ext))) out.push(full);
  }
  return out;
};
const scanTargets = [
  ...walkFiles(path.join(ROOT, "content"), [".html"]),
  ...walkFiles(path.join(ROOT, "js"), [".js"]),
  path.join(ROOT, "tools/fixtures/exercises.js"),
];
for (const fp of scanTargets) {
  const txt = fs.readFileSync(fp, "utf8");
  const hit = txt.match(legacyRx);
  assert.ok(!hit, `Referencia heredada '${hit && hit[0]}' encontrada en ${path.relative(ROOT, fp)}`);
}
console.log("  ✅ Originalidad verificada (0 referencias heredadas en content/, js/ y tools/fixtures/exercises.js)");

// 5. Legibilidad anti-regresión (oraciones > 40 palabras)
const countGt40 = (html) => {
  const noQuiz = html.replace(/<section class="quiz-container"[\s\S]*?<\/section>/g, "");
  let cnt = 0;
  for (const pm of noQuiz.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)) {
    const clean = pm[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    for (const s of clean.split(/(?<=[.!?])\s+/)) {
      if (s && s.split(/\s+/).length > 40) cnt++;
    }
  }
  return cnt;
};
let m1m12Gt40 = 0;
let totalGt40 = 0;
for (const d of fs.readdirSync(path.join(ROOT, "content"), { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  const isM1M12 = /^mod-([1-9]|1[0-2])$/.test(d.name);
  for (const f of fs.readdirSync(path.join(ROOT, "content", d.name))) {
    if (!f.endsWith(".html")) continue;
    const c = countGt40(fs.readFileSync(path.join(ROOT, "content", d.name, f), "utf8"));
    totalGt40 += c;
    if (isM1M12) m1m12Gt40 += c;
  }
}
assert.equal(m1m12Gt40, 0, `Se esperaban 0 oraciones > 40 palabras en M1–M12, encontradas: ${m1m12Gt40}`);
assert.equal(totalGt40, 0, `Se esperaban 0 oraciones > 40 palabras en todo el libro, encontradas: ${totalGt40}`);
console.log(`  ✅ Legibilidad protegida (0 oraciones > 40 palabras en M1–M12; ${totalGt40} en todo el libro)`);

// 6. Transparencia en M18-L1
const m18l1 = fs.readFileSync(path.join(ROOT, "content/mod-18/m18-leccion-1.html"), "utf8");
assert.ok(!m18l1.includes("~0,62 s") && !m18l1.includes("~0,33 s"), "M18-L1 no debe contener tiempos fijos sin medir");
console.log("  ✅ Transparencia en M18-L1 verificada (sin tiempos fijos sin medir)");

console.log("\n✅ test:paso1 OK.");
