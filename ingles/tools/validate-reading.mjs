#!/usr/bin/env node
/**
 * Validador escalable del contrato pedagógico para Lectura en Inglés A1–C2.
 * - Tokenizador Unicode (/\p{L}[\p{L}\p{N}'-]*\/gu) sin partir palabras con tilde (p. ej. Pérez).
 * - Recorre una lista ordenada de lecciones acumulando el vocabulario ya enseñado en lecciones previas.
 * - Verifica longitud, cantidad de glosas, cobertura efectiva >= 98 % en A1, objetivos gramaticales,
 *   5 preguntas con 100 % data-feedback, sesgo de longitud <= 40 % y fuentes reales en assets/fonts/.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cognatesData = JSON.parse(fs.readFileSync(path.join(ROOT, "data/cognates.json"), "utf8"));

const BASE_KNOWN = new Set([
  ...cognatesData.a1BaseFunctionWords,
  ...cognatesData.transparentCognates,
  ...cognatesData.properNouns,
].map((w) => w.toLowerCase()));

const LESSONS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["index.html", "a1-u1-l2.html", "a1-u1-l3.html"];

const taughtVocab = new Set();
let totalQuestions = 0;
let totalLongestCorrect = 0;

console.log(`=== VALIDACIÓN DE CONTRATO PEDAGÓGICO (${LESSONS.length} lecciones en orden acumulativo) ===`);

for (const relFile of LESSONS) {
  const fp = path.isAbsolute(relFile) ? relFile : path.join(ROOT, relFile);
  const html = fs.readFileSync(fp, "utf8");
  const lessonId = (html.match(/data-lesson-id="([^"]+)"/) || [])[1] || relFile;

  // 1. Microtextos y conteo Unicode de palabras
  const bodies = [...html.matchAll(/<div class="microtext-body"[^>]*>([\s\S]*?)<\/div>/g)].map((m) => m[1]);
  assert.ok(bodies.length >= 2, `${lessonId}: se esperaban >= 2 microtextos emparejados`);

  const englishText = bodies
    .map((b) => b.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/gi, " "))
    .join(" ");
  const wordTokens = englishText.match(/\p{L}[\p{L}\p{N}'-]*/gu) || [];
  const numTokens = englishText.match(/\b\d+\b/g) || [];
  const totalWords = wordTokens.length + numTokens.length;

  assert.ok(
    totalWords >= 80 && totalWords <= 120,
    `${lessonId}: longitud fuera de rango A1 (80–120): tiene ${totalWords} palabras`
  );

  // 2. Glosas únicas en la lección
  const glossMatches = [...bodies.join("\n").matchAll(/<button[^>]*class="gloss-btn"[^>]*>/g)].map((m) => m[0]);
  const newTerms = new Set();
  const trapTerms = new Set();
  const seenTerms = new Set();
  for (const tag of glossMatches) {
    const termM = tag.match(/data-term="([^"]+)"/);
    const kindM = tag.match(/data-kind="([^"]+)"/);
    if (!termM) continue;
    const term = termM[1].toLowerCase();
    const kind = kindM ? kindM[1] : "new";
    if (kind === "trap") trapTerms.add(term);
    else if (kind === "seen") seenTerms.add(term);
    else newTerms.add(term);
  }
  assert.ok(newTerms.size >= 8 && newTerms.size <= 12, `${lessonId}: glosas nuevas fuera de rango (8–12): ${newTerms.size}`);
  assert.ok(trapTerms.size >= 1 && trapTerms.size <= 2, `${lessonId}: falsos amigos fuera de rango (1–2): ${trapTerms.size}`);

  // Verificar que todas las palabras 'seen' fueron enseñadas en una lección anterior
  for (const s of seenTerms) {
    assert.ok(taughtVocab.has(s), `${lessonId}: palabra marcada data-kind="seen" ('${s}') no fue enseñada en lecciones previas`);
  }

  // 3. Cobertura léxica efectiva (base + cognados + vocabulario acumulado + glosas de esta lección)
  const glosadasNow = new Set([...newTerms, ...trapTerms]);
  const unknown = [];
  for (const tok of wordTokens) {
    if (/^[A-Z]$/.test(tok)) continue;
    const low = tok.toLowerCase();
    if (BASE_KNOWN.has(low) || taughtVocab.has(low) || glosadasNow.has(low)) continue;
    unknown.push(tok);
  }
  const coverage = ((totalWords - unknown.length) / Math.max(1, totalWords)) * 100;
  assert.ok(
    coverage >= 98.0,
    `${lessonId}: cobertura efectiva ${coverage.toFixed(1)}% < 98.0% (no cubiertas: ${unknown.join(", ")})`
  );

  // 4. Objetivos gramaticales (I am / you are / he is / she is)
  for (const phrase of [/\bI am\b/, /\bYou are\b/i, /\bHe is\b/i, /\bShe is\b/i]) {
    assert.match(englishText, phrase, `${lessonId}: falta estructura objetivo ${phrase}`);
  }

  // 5. Preguntas de comprensión (5 preguntas, 100 % data-feedback)
  const qBlocks = [...html.matchAll(/<fieldset class="quiz-question"[^>]*data-answer="([a-z])"[^>]*>([\s\S]*?)<\/fieldset>/g)];
  assert.equal(qBlocks.length, 5, `${lessonId}: se esperaban 5 preguntas, encontradas: ${qBlocks.length}`);
  let lessonLongest = 0;
  for (let i = 0; i < qBlocks.length; i++) {
    const ans = qBlocks[i][1];
    const body = qBlocks[i][2];
    const opts = [...body.matchAll(/<label class="quiz-option"([^>]*)>[\s\S]*?value="([a-z])"[^>]*\/>([\s\S]*?)<\/label>/g)];
    assert.equal(opts.length, 3, `${lessonId} Q${i + 1}: debe tener 3 opciones`);
    const lens = {};
    for (const o of opts) {
      assert.match(o[1], /data-feedback="[^"]+"/, `${lessonId} Q${i + 1} opción ${o[2]} sin data-feedback`);
      lens[o[2]] = o[3].replace(/<[^>]+>/g, "").trim().length;
    }
    const maxOther = Math.max(...Object.keys(lens).filter((k) => k !== ans).map((k) => lens[k]));
    if (lens[ans] > maxOther) {
      lessonLongest++;
      totalLongestCorrect++;
    }
    totalQuestions++;
  }

  // Verificar coincidencia 1:1 entre .vocab-card[data-vocab-term] y newTerms ∪ trapTerms
  const vocabTerms = [...html.matchAll(/data-vocab-term="([^"]+)"/g)].map((m) => m[1].toLowerCase());
  const vocabSet = new Set(vocabTerms);
  const expectedSet = new Set([...newTerms, ...trapTerms]);
  assert.deepEqual(
    [...vocabSet].sort(),
    [...expectedSet].sort(),
    `${lessonId}: .vocab-card (${[...vocabSet].sort().join(",")}) no coincide 1:1 con glosas (${[...expectedSet].sort().join(",")})`
  );
  vocabTerms.forEach((t) => taughtVocab.add(t));

  console.log(
    `  ✅ ${lessonId.padEnd(9)} | ${String(totalWords).padStart(3)} pal. | ${newTerms.size} nuevas + ${trapTerms.size} trampa(s) + ${seenTerms.size} vistas | cob. ${coverage.toFixed(1)}% | 5/5 quiz (más larga: ${lessonLongest}/5)`
  );
}

const biasPct = (100 * totalLongestCorrect) / Math.max(1, totalQuestions);
assert.ok(biasPct <= 40.0, `Sesgo de longitud en unidad demasiado alto: ${biasPct.toFixed(1)}% (> 40%)`);
console.log(`  ✅ Sesgo de longitud global Unidad 1: ${totalLongestCorrect}/${totalQuestions} (${biasPct.toFixed(1)}%) <= 40%`);

// 6. Fuentes reales vs THIRD_PARTY_NOTICES.md
const notices = fs.readFileSync(path.join(ROOT, "THIRD_PARTY_NOTICES.md"), "utf8");
const fontFiles = fs.readdirSync(path.join(ROOT, "..", "assets/fonts")).filter((f) => f.endsWith(".woff2"));
assert.equal(fontFiles.length, 14, `Se esperaban 14 archivos .woff2 en assets/fonts/, encontrados: ${fontFiles.length}`);
assert.match(notices, /stix-two-text-latin-\*\.woff2/);
assert.match(notices, /jetbrains-mono-latin-\*\.woff2/);
assert.match(notices, /Browne, C\., & Culligan, B\. \(2024\)/);
console.log("  ✅ THIRD_PARTY_NOTICES.md sincronizado con los 14 archivos reales de assets/fonts/");

// 7. Verificar que toda var(--nombre) usada en ingles/css/*.css esté definida en ingles/css/*.css
const cssDir = path.join(ROOT, "css");
const allCss = fs
  .readdirSync(cssDir)
  .filter((f) => f.endsWith(".css"))
  .sort()
  .map((f) => fs.readFileSync(path.join(cssDir, f), "utf8"))
  .join("\n");
const definedVars = new Set([...allCss.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));
const usedVars = new Set([...allCss.matchAll(/var\((--[a-z0-9-]+)/gi)].map((m) => m[1]));
const missingVars = [...usedVars].filter((v) => !definedVars.has(v));
assert.equal(missingVars.length, 0, `Variables CSS indefinidas en ingles/css/: ${missingVars.join(", ")}`);
for (const theme of ["paper", "light", "coal", "ayu"]) {
  assert.match(allCss, new RegExp(`\\[data-theme="${theme}"\\]`), `Falta tema [data-theme="${theme}"] en ingles/css/`);
}
console.log(`  ✅ CSS /ingles/: ${usedVars.size}/${usedVars.size} variables var(--*) definidas en los 4 temas (paper/light/coal/ayu)`);

console.log("\n✅ validate-reading OK.");
