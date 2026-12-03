#!/usr/bin/env node
/**
 * Validador escalable del contrato pedagógico para Lectura en Inglés A1–C2.
 * - Lee ingles/data/lessons.json como fuente única de verdad (niveles, unidades, rangos y patrones).
 * - Tokenizador Unicode (/\p{L}[\p{L}\p{N}'-]*\/gu) sin partir palabras con tilde (p. ej. Pérez).
 * - Recorre las lecciones en orden acumulando el vocabulario ya enseñado en lecciones previas.
 * - Verifica longitud, cantidad de glosas, cobertura efectiva, objetivos gramaticales declarados
 *   por unidad/lección, preguntas con 100 % data-feedback, sesgo de longitud <= 40 %,
 *   diagnóstico adaptativo de 4 etapas, fuentes reales, variables CSS y contraste WCAG AA (>= 4.5:1)
 *   en los 4 temas (paper, light, coal, ayu).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(ROOT, "..");
const cognatesData = JSON.parse(fs.readFileSync(path.join(ROOT, "data/cognates.json"), "utf8"));
const manifestPath = path.join(ROOT, "data/lessons.json");
assert.ok(fs.existsSync(manifestPath), "Falta ingles/data/lessons.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

const BASE_KNOWN = new Set([
  ...cognatesData.a1BaseFunctionWords,
  ...cognatesData.transparentCognates,
  ...cognatesData.properNouns,
].map((w) => w.toLowerCase()));

function buildLessonEntries() {
  if (process.argv.slice(2).length) {
    return process.argv.slice(2).map((relFile) => ({
      file: path.isAbsolute(relFile) ? relFile : path.join(ROOT, relFile),
      lessonId: relFile,
      levelCode: "A1",
      rules: manifest.levelRules?.A1 || {},
      requiredPatterns: [],
    }));
  }
  const entries = [];
  for (const lvl of manifest.levels || []) {
    const levelRules = manifest.levelRules?.[lvl.code] || {};
    for (const unit of lvl.units || []) {
      const unitPatterns = Array.isArray(unit.requiredPatterns) ? unit.requiredPatterns : [];
      for (const lesson of unit.lessons || []) {
        const mergedRules = {
          wordRange: lesson.wordRange || unit.wordRange || levelRules.wordRange || [80, 120],
          minMicrotexts: lesson.minMicrotexts ?? unit.minMicrotexts ?? levelRules.minMicrotexts ?? 1,
          newGlosses: lesson.newGlosses || levelRules.newGlosses || [8, 12],
          trapGlosses: lesson.trapGlosses || levelRules.trapGlosses || [1, 2],
          minCoverage: lesson.minCoverage ?? levelRules.minCoverage ?? 98.0,
          questions: lesson.questions ?? levelRules.questions ?? 5,
        };
        const patterns = Array.isArray(lesson.requiredPatterns) ? lesson.requiredPatterns : unitPatterns;
        entries.push({
          file: path.join(REPO_ROOT, lesson.file),
          lessonId: lesson.lessonId || lesson.id,
          kind: lesson.kind || "lesson",
          levelCode: lvl.code,
          unitId: unit.id,
          rules: mergedRules,
          requiredPatterns: patterns,
        });
      }
    }
  }
  return entries;
}

const LESSON_ENTRIES = buildLessonEntries();
assert.ok(LESSON_ENTRIES.length > 0, "ingles/data/lessons.json no contiene lecciones");

const taughtVocab = new Set();
let totalQuestions = 0;
let totalLongestCorrect = 0;

console.log(`=== VALIDACIÓN DE CONTRATO PEDAGÓGICO (${LESSON_ENTRIES.length} lecciones desde ingles/data/lessons.json) ===`);

for (const entry of LESSON_ENTRIES) {
  const html = fs.readFileSync(entry.file, "utf8");
  const lessonId = (html.match(/data-lesson-id="([^"]+)"/) || [])[1] || entry.lessonId;
  const rules = entry.rules;

  // 1. Microtextos y conteo Unicode de palabras
  const bodies = [...html.matchAll(/<div class="microtext-body"[^>]*>([\s\S]*?)<\/div>/g)].map((m) => m[1]);
  assert.ok(
    bodies.length >= rules.minMicrotexts,
    `${lessonId}: se esperaban >= ${rules.minMicrotexts} microtextos (encontrados: ${bodies.length})`
  );

  const englishText = bodies
    .map((b) => b.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/gi, " "))
    .join(" ");
  const wordTokens = englishText.match(/\p{L}[\p{L}\p{N}'-]*/gu) || [];
  const numTokens = englishText.match(/\b\d+\b/g) || [];
  const totalWords = wordTokens.length + numTokens.length;

  const [minW, maxW] = rules.wordRange;
  assert.ok(
    totalWords >= minW && totalWords <= maxW,
    `${lessonId}: longitud fuera de rango ${entry.levelCode} (${minW}–${maxW}): tiene ${totalWords} palabras`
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
  const [minNew, maxNew] = rules.newGlosses;
  const [minTrap, maxTrap] = rules.trapGlosses;
  assert.ok(newTerms.size >= minNew && newTerms.size <= maxNew, `${lessonId}: glosas nuevas fuera de rango (${minNew}–${maxNew}): ${newTerms.size}`);
  assert.ok(trapTerms.size >= minTrap && trapTerms.size <= maxTrap, `${lessonId}: falsos amigos fuera de rango (${minTrap}–${maxTrap}): ${trapTerms.size}`);

  if (entry.kind === "exam") {
    assert.equal(glossMatches.length, 0, `${lessonId}: modo examen no debe tener glosas visibles`);
    assert.match(html, /id="exam-timer-display"/, `${lessonId}: falta temporizador #exam-timer-display`);
    assert.match(html, /data-pass-threshold="0\.8"/, `${lessonId}: falta umbral data-pass-threshold="0.8"`);
  }

  // Verificar que todas las palabras 'seen' fueron enseñadas en una lección anterior
  for (const s of seenTerms) {
    assert.ok(taughtVocab.has(s), `${lessonId}: palabra marcada data-kind="seen" ('${s}') no fue enseñada en lecciones previas`);
  }

  // 3. Cobertura léxica efectiva (base + cognados + vocabulario acumulado + glosas de esta lección)
  const glosadasNow = new Set([...newTerms, ...trapTerms]);
  const unknown = [];
  const isKnown = (w) => BASE_KNOWN.has(w) || taughtVocab.has(w) || glosadasNow.has(w);
  for (const tok of wordTokens) {
    if (/^[A-Z]$/.test(tok)) continue;
    const low = tok.toLowerCase();
    if (isKnown(low)) continue;
    // Posesivo 's (p. ej. Ana's, mother's) y plural regular -s / -es sobre raíz ya conocida
    if (low.endsWith("'s") && isKnown(low.slice(0, -2))) continue;
    if (low.endsWith("s") && low.length > 3 && isKnown(low.slice(0, -1))) continue;
    if (low.endsWith("es") && low.length > 4 && isKnown(low.slice(0, -2))) continue;
    if (low.endsWith("ies") && low.length > 4 && isKnown(low.slice(0, -3) + "y")) continue;
    // Gerundio regular -ing (reading, playing, running, writing) sobre raíz ya conocida
    if (low.endsWith("ing") && low.length > 5) {
      const stem = low.slice(0, -3);
      if (isKnown(stem) || isKnown(stem + "e") || (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2] && isKnown(stem.slice(0, -1)))) continue;
    }
    unknown.push(tok);
  }
  const coverage = ((totalWords - unknown.length) / Math.max(1, totalWords)) * 100;
  assert.ok(
    coverage >= rules.minCoverage,
    `${lessonId}: cobertura efectiva ${coverage.toFixed(1)}% < ${rules.minCoverage}% (no cubiertas: ${unknown.join(", ")})`
  );

  // 4. Objetivos gramaticales declarados en el manifiesto para esa unidad/lección (no hardcodeado globalmente)
  for (const patternStr of entry.requiredPatterns) {
    const re = new RegExp(patternStr, "i");
    assert.match(englishText, re, `${lessonId}: falta estructura objetivo /${patternStr}/i`);
  }

  // 5. Preguntas de comprensión (100 % data-feedback)
  const qBlocks = [...html.matchAll(/<fieldset class="quiz-question"[^>]*data-answer="([a-z])"[^>]*>([\s\S]*?)<\/fieldset>/g)];
  assert.equal(qBlocks.length, rules.questions, `${lessonId}: se esperaban ${rules.questions} preguntas, encontradas: ${qBlocks.length}`);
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
    `  ✅ ${lessonId.padEnd(9)} (${entry.levelCode}) | ${String(totalWords).padStart(3)} pal. | ${newTerms.size} nuevas + ${trapTerms.size} trampa(s) + ${seenTerms.size} vistas | cob. ${coverage.toFixed(1)}% | ${rules.questions}/${rules.questions} quiz (más larga: ${lessonLongest}/${rules.questions})`
  );
}

const biasPct = (100 * totalLongestCorrect) / Math.max(1, totalQuestions);
assert.ok(biasPct <= 40.0, `Sesgo de longitud global demasiado alto: ${biasPct.toFixed(1)}% (> 40%)`);
console.log(`  ✅ Sesgo de longitud global: ${totalLongestCorrect}/${totalQuestions} (${biasPct.toFixed(1)}%) <= 40%`);

// 6. Diagnóstico adaptativo de 4 etapas (ingles/diagnostico.html)
if (manifest.diagnostic && manifest.diagnostic.file) {
  const diagPath = path.join(REPO_ROOT, manifest.diagnostic.file);
  assert.ok(fs.existsSync(diagPath), `Falta archivo de diagnóstico: ${manifest.diagnostic.file}`);
  const diagHtml = fs.readFileSync(diagPath, "utf8");
  for (const stage of ["a2b1", "a1", "b2", "c1"]) {
    assert.match(diagHtml, new RegExp(`data-stage-form="${stage}"`), `Falta etapa ${stage} en ${manifest.diagnostic.file}`);
  }
  const diagQs = [...diagHtml.matchAll(/<fieldset class="quiz-question"[^>]*data-answer="([a-z])"[^>]*>/g)];
  assert.equal(diagQs.length, 16, `Se esperaban 16 preguntas (4x4 etapas) en diagnóstico, encontradas: ${diagQs.length}`);
  console.log("  ✅ Diagnóstico adaptativo: 4 etapas (a2b1/a1/b2/c1) · 16 preguntas verificadas");
}

// 7. Fuentes reales vs THIRD_PARTY_NOTICES.md
const notices = fs.readFileSync(path.join(ROOT, "THIRD_PARTY_NOTICES.md"), "utf8");
const fontFiles = fs.readdirSync(path.join(REPO_ROOT, "assets/fonts")).filter((f) => f.endsWith(".woff2"));
assert.equal(fontFiles.length, 14, `Se esperaban 14 archivos .woff2 en assets/fonts/, encontrados: ${fontFiles.length}`);
assert.match(notices, /stix-two-text-latin-\*\.woff2/);
assert.match(notices, /jetbrains-mono-latin-\*\.woff2/);
assert.match(notices, /Browne, C\., & Culligan, B\. \(2024\)/);
console.log("  ✅ THIRD_PARTY_NOTICES.md sincronizado con los 14 archivos reales de assets/fonts/");

// 8. Verificar variables CSS, :focus-visible, prefers-reduced-motion y contraste WCAG AA (>= 4.5:1)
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

for (const cssFile of ["lectura-inline.css", "base.css"]) {
  const txt = fs.readFileSync(path.join(cssDir, cssFile), "utf8");
  assert.match(txt, /:focus-visible/, `Falta :focus-visible en ingles/css/${cssFile}`);
  assert.match(txt, /prefers-reduced-motion:\s*reduce/, `Falta prefers-reduced-motion en ingles/css/${cssFile}`);
}

function parseLuminance(hex) {
  const h = hex.replace("#", "").trim();
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const rgb = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrastRatio(hexA, hexB) {
  const l1 = parseLuminance(hexA);
  const l2 = parseLuminance(hexB);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function extractThemeHexVars(cssText, themeName) {
  const sel = `[data-theme="${themeName}"]`;
  const idx = cssText.indexOf(sel);
  assert.ok(idx !== -1, `Falta bloque ${sel}`);
  const start = cssText.indexOf("{", idx);
  const end = cssText.indexOf("}", start);
  const block = cssText.slice(start + 1, end);
  const vars = {};
  for (const m of block.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\s*;/g)) {
    vars[m[1]] = m[2];
  }
  return vars;
}

const themesCssFiles = [
  { label: "css/temas.css", content: fs.readFileSync(path.join(REPO_ROOT, "css/temas.css"), "utf8"), dangerVar: "--viz-del", successVar: "--viz-add" },
  { label: "ingles/css/themes.css", content: fs.readFileSync(path.join(cssDir, "themes.css"), "utf8"), dangerVar: "--danger", successVar: "--success" },
];

for (const tf of themesCssFiles) {
  for (const theme of ["paper", "light", "coal", "ayu"]) {
    const v = extractThemeHexVars(tf.content, theme);
    const pairs = [
      ["--fg vs --bg", v["--fg"], v["--bg"]],
      ["--fg-muted vs --bg", v["--fg-muted"], v["--bg"]],
      ["--accent vs --bg", v["--accent"], v["--bg"]],
      ["--accent vs --code-card-bg", v["--accent"], v["--code-card-bg"]],
      ["--accent-link vs --bg", v["--accent-link"], v["--bg"]],
      [`${tf.dangerVar} vs --bg`, v[tf.dangerVar], v["--bg"]],
      [`${tf.successVar} vs --bg`, v[tf.successVar], v["--bg"]],
    ];
    for (const [pairLabel, fg, bg] of pairs) {
      assert.ok(fg && bg, `${tf.label} [${theme}]: falta variable en ${pairLabel}`);
      const ratio = contrastRatio(fg, bg);
      assert.ok(
        ratio >= 4.5,
        `${tf.label} [${theme}] ${pairLabel}: ${ratio.toFixed(2)}:1 < 4.5:1 (${fg} sobre ${bg})`
      );
    }
  }
}

console.log(`  ✅ CSS /ingles/: ${usedVars.size}/${usedVars.size} variables definidas, :focus-visible + reduced-motion y contraste >= 4.5:1 en los 4 temas (temas.css + themes.css)`);
console.log("\n✅ validate-reading OK.");
