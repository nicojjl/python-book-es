#!/usr/bin/env node
/**
 * Validador del módulo Inglés · Speaking (A1–C2).
 * Verifica:
 * - Estructura de ingles/data/speaking.json (niveles A1–C2, unidades y lecciones).
 * - Presencia de [data-speaking-session] y esquema de ejercicios (11 tipos permitidos).
 * - Contraste WCAG AA en los 4 temas de ingles/css/themes.css, uso exclusivo de variables de tema en
 *   ingles/css/speaking.css, y sintaxis JS/HTML sin errores.
 * - Comportamiento básico de speaking-score.js y tts-voices.js en Node.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const INGLES_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(INGLES_ROOT, "..");

const ALLOWED_TYPES = new Set([
  "repeat",
  "read-aloud",
  "shadowing",
  "minimal-pair",
  "tongue-twister",
  "answer",
  "describe",
  "roleplay",
  "translate-say",
  "number-say",
  "stress-intonation",
]);

function parseAttrs(tag) {
  const attrs = {};
  for (const m of String(tag || "").matchAll(/([a-zA-Z0-9_-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    attrs[m[1]] = m[2] !== undefined ? m[2] : m[3];
  }
  return attrs;
}

function decodeHtmlEntities(str) {
  return String(str || "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function parseHexColor(hex) {
  const clean = String(hex || "").trim().replace(/^#/, "");
  if (!/^[0-9a-f]{6}$/i.test(clean)) return null;
  return [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255);
}

function relativeLuminance(rgb) {
  const [r, g, b] = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const a = parseHexColor(hexA);
  const b = parseHexColor(hexB);
  if (!a || !b) return 0;
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function validateCssAndThemes() {
  const themesPath = path.join(INGLES_ROOT, "css/themes.css");
  const speakingCssPath = path.join(INGLES_ROOT, "css/speaking.css");
  assert.ok(fs.existsSync(themesPath), "Falta ingles/css/themes.css");
  assert.ok(fs.existsSync(speakingCssPath), "Falta ingles/css/speaking.css");

  const themesCss = fs.readFileSync(themesPath, "utf8");
  const speakingCss = fs.readFileSync(speakingCssPath, "utf8");

  assert.ok(speakingCss.includes(".speaking-lesson"), "ingles/css/speaking.css debe definir .speaking-lesson");

  const declaredVars = new Set([...themesCss.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));
  const usedVars = [...speakingCss.matchAll(/var\(\s*(--[a-z0-9-]+)/gi)].map((m) => m[1]);
  for (const v of usedVars) {
    assert.ok(declaredVars.has(v), `ingles/css/speaking.css usa variable no definida en themes.css: ${v}`);
  }
  assert.ok(
    !/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(speakingCss),
    "ingles/css/speaking.css no debe contener colores hardcodeados fuera de las variables de themes.css"
  );
  assert.ok(
    speakingCss.includes("prefers-reduced-motion"),
    "ingles/css/speaking.css debe respetar prefers-reduced-motion"
  );

  for (const theme of ["paper", "light", "coal", "ayu"]) {
    const blockMatch = themesCss.match(new RegExp(`\\[data-theme="${theme}"\\]\\s*\\{([\\s\\S]*?)\\}`));
    assert.ok(blockMatch, `Falta bloque [data-theme="${theme}"] en ingles/css/themes.css`);
    const vars = {};
    for (const m of blockMatch[1].matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
      vars[m[1]] = m[2].trim();
    }
    const pairs = [
      ["--fg", "--bg"],
      ["--fg-muted", "--bg"],
      ["--accent", "--bg"],
      ["--success", "--bg"],
      ["--danger", "--bg"],
      ["--fg", "--code-card-bg"],
      ["--fg", "--callout-bg"],
    ];
    for (const [fgVar, bgVar] of pairs) {
      const ratio = contrastRatio(vars[fgVar], vars[bgVar]);
      assert.ok(
        ratio >= 4.5,
        `Contraste insuficiente en tema ${theme} (${fgVar} sobre ${bgVar}): ${ratio.toFixed(2)}:1 < 4.5:1`
      );
    }
  }
}

function validateJsSyntaxAndUnits() {
  const scripts = [
    path.join(INGLES_ROOT, "js/speaking-engine.js"),
    path.join(INGLES_ROOT, "js/speech-recognition.js"),
    path.join(INGLES_ROOT, "js/speaking-score.js"),
    path.join(INGLES_ROOT, "js/tts-voices.js"),
    path.join(INGLES_ROOT, "js/storage.js"),
  ];
  for (const script of scripts) {
    assert.ok(fs.existsSync(script), `Falta script ${path.relative(REPO_ROOT, script)}`);
    execFileSync(process.execPath, ["--check", script], { stdio: "pipe" });
  }

  const scoreMod = require(path.join(INGLES_ROOT, "js/speaking-score.js"));
  const exact = scoreMod.scoreUtterance("Hello! My name is Sam.", "hello my name is sam");
  assert.equal(exact.score, 100);
  assert.equal(exact.passed, true);
  const partial = scoreMod.scoreUtterance("Hello! My name is Sam.", "hello");
  assert.ok(partial.score < 70 && partial.passed === false);

  const voicesMod = require(path.join(INGLES_ROOT, "js/tts-voices.js"));
  const chosen = voicesMod.chooseVoice(
    [
      { name: "US", lang: "en-US", localService: true, default: false },
      { name: "GB", lang: "en-GB", localService: true, default: true },
    ],
    "en-GB"
  );
  assert.equal(chosen?.lang, "en-GB");
}

function validateLessonHtml(lesson) {
  const filePath = path.join(REPO_ROOT, lesson.file);
  assert.ok(fs.existsSync(filePath), `No existe el archivo de lección: ${lesson.file}`);
  const html = fs.readFileSync(filePath, "utf8");

  assert.ok(/<!doctype\s+html>/i.test(html), `${lesson.file}: falta <!doctype html>`);
  assert.ok(html.includes(`data-speaking-lesson="${lesson.lessonId}"`), `${lesson.file}: data-speaking-lesson no coincide con ${lesson.lessonId}`);
  assert.ok(html.includes("speaking.css"), `${lesson.file}: debe enlazar speaking.css`);

  const sessionMatch = html.match(/<div\b[^>]*data-speaking-session[^>]*>/i);
  assert.ok(sessionMatch, `${lesson.file}: falta [data-speaking-session]`);
  const attrs = parseAttrs(sessionMatch[0]);
  assert.ok(attrs["data-exercises"], `${lesson.file}: falta atributo data-exercises en [data-speaking-session]`);

  const exercises = JSON.parse(decodeHtmlEntities(attrs["data-exercises"]));
  assert.ok(Array.isArray(exercises) && exercises.length >= 1, `${lesson.file}: data-exercises debe tener al menos 1 ejercicio`);

  const seenExIds = new Set();
  for (const ex of exercises) {
    assert.ok(ex.id && !seenExIds.has(ex.id), `${lesson.file}: id de ejercicio faltante o duplicado (${ex.id})`);
    seenExIds.add(ex.id);
    assert.ok(ALLOWED_TYPES.has(ex.type), `${lesson.file}: tipo de actividad inválido (${ex.type})`);
    assert.ok(typeof ex.prompt_es === "string" && ex.prompt_es.trim(), `${lesson.file}: prompt_es faltante en ${ex.id}`);
    assert.ok(typeof ex.target_en === "string" && ex.target_en.trim(), `${lesson.file}: target_en faltante en ${ex.id}`);
    assert.ok(typeof ex.accent === "string" && ex.accent.trim(), `${lesson.file}: accent faltante en ${ex.id}`);
    assert.ok(Array.isArray(ex.vocab), `${lesson.file}: vocab debe ser un arreglo en ${ex.id}`);
    assert.ok(Array.isArray(ex.audio_models) && ex.audio_models.length >= 1, `${lesson.file}: audio_models debe tener >= 1 acento en ${ex.id}`);
  }
}

function main() {
  validateCssAndThemes();
  validateJsSyntaxAndUnits();

  const manifestPath = path.join(INGLES_ROOT, "data/speaking.json");
  assert.ok(fs.existsSync(manifestPath), "Falta ingles/data/speaking.json");
  const catalog = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  assert.equal(catalog.courseId, "ingles-speaking");
  assert.ok(Array.isArray(catalog.levels), "speaking.json: falta arreglo levels");

  const expectedCodes = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const codes = catalog.levels.map((lvl) => lvl.code);
  assert.deepEqual(codes, expectedCodes, `Se esperaban niveles ${expectedCodes.join(", ")} en ingles/data/speaking.json`);

  for (const code of expectedCodes) {
    const dir = path.join(INGLES_ROOT, "speaking", code.toLowerCase());
    assert.ok(fs.existsSync(dir), `Falta carpeta ingles/speaking/${code.toLowerCase()}`);
  }

  const seenIds = new Set();
  const seenLessonIds = new Set();
  const seenFiles = new Set();
  let totalLessons = 0;

  for (const level of catalog.levels) {
    assert.ok(Array.isArray(level.units), `Nivel ${level.code} sin arreglo units`);
    for (const unit of level.units) {
      assert.ok(Array.isArray(unit.lessons), `Unidad ${unit.id} sin arreglo lessons`);
      for (const lesson of unit.lessons) {
        totalLessons += 1;
        for (const field of ["id", "lessonId", "kind", "title", "shortTitle", "file", "description"]) {
          assert.ok(lesson[field], `Lección en ${unit.id} sin campo ${field}`);
        }
        assert.ok(!seenIds.has(lesson.id), `id duplicado en speaking.json: ${lesson.id}`);
        assert.ok(!seenLessonIds.has(lesson.lessonId), `lessonId duplicado en speaking.json: ${lesson.lessonId}`);
        assert.ok(!seenFiles.has(lesson.file), `file duplicado en speaking.json: ${lesson.file}`);
        seenIds.add(lesson.id);
        seenLessonIds.add(lesson.lessonId);
        seenFiles.add(lesson.file);
        validateLessonHtml(lesson);
      }
    }
  }

  assert.ok(totalLessons >= 1, "Debe existir al menos 1 lección de Speaking registrada y validada");
  console.log(`✅ validate-speaking OK (6 niveles A1–C2, ${totalLessons} lección(es) verificada(s), contraste WCAG AA y sintaxis JS/HTML válidos).`);
}

main();
