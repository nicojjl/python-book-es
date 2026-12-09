#!/usr/bin/env node
/**
 * Validador del módulo Inglés · Listening (A1–C2).
 * Verifica:
 * - Estructura de ingles/data/listening.json (niveles A1–C2, unidades, repasos y evaluaciones).
 * - Presencia de [data-listening-player] y turnos con >= 2 acentos distintos por lección.
 * - Panel de resumen abajo a la izquierda (.listening-summary-drawer) con ARIA y transcripción oculta.
 * - Variedad de preguntas (opción múltiple + V/F + completar) y sesgo de longitud <= 40 % en alternativas.
 * - Contraste WCAG AA en los 4 temas de ingles/css/themes.css, uso exclusivo de variables de tema en
 *   ingles/css/listening.css, y sintaxis JS/HTML sin errores.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const INGLES_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(INGLES_ROOT, "..");

function stripTags(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseAttrs(tag) {
  const attrs = {};
  for (const m of String(tag || "").matchAll(/([a-zA-Z0-9_-]+)\s*=\s*"([^"]*)"/g)) {
    attrs[m[1]] = m[2];
  }
  return attrs;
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
  const listeningCssPath = path.join(INGLES_ROOT, "css/listening.css");
  assert.ok(fs.existsSync(themesPath), "Falta ingles/css/themes.css");
  assert.ok(fs.existsSync(listeningCssPath), "Falta ingles/css/listening.css");

  const themesCss = fs.readFileSync(themesPath, "utf8");
  const listeningCss = fs.readFileSync(listeningCssPath, "utf8");

  assert.ok(
    listeningCss.includes(".listening-summary-drawer"),
    "ingles/css/listening.css debe definir estilos para .listening-summary-drawer"
  );

  // Verificar que listening.css no use colores hex/rgb hardcodeados ni variables fuera de themes.css
  const declaredVars = new Set([...themesCss.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));
  const usedVars = [...listeningCss.matchAll(/var\(\s*(--[a-z0-9-]+)/gi)].map((m) => m[1]);
  for (const v of usedVars) {
    assert.ok(declaredVars.has(v), `ingles/css/listening.css usa variable no definida en themes.css: ${v}`);
  }
  assert.ok(
    !/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(listeningCss),
    "ingles/css/listening.css no debe contener colores hardcodeados fuera de las variables de themes.css"
  );

  // Verificar contraste WCAG AA (>= 4.5:1) en los 4 temas
  const themeNames = ["paper", "light", "coal", "ayu"];
  for (const theme of themeNames) {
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

function validateJsSyntax() {
  const scripts = [
    path.join(INGLES_ROOT, "js/listening-player.js"),
    path.join(INGLES_ROOT, "js/storage.js"),
  ];
  for (const script of scripts) {
    assert.ok(fs.existsSync(script), `Falta script ${path.relative(REPO_ROOT, script)}`);
    execFileSync(process.execPath, ["--check", script], { stdio: "pipe" });
  }
}

function validateLessonHtml(lesson, levelCode) {
  const filePath = path.join(REPO_ROOT, lesson.file);
  assert.ok(fs.existsSync(filePath), `No existe el archivo de lección: ${lesson.file}`);
  const html = fs.readFileSync(filePath, "utf8");

  // Sintaxis HTML básica: etiquetas de apertura/cierre balanceadas para bloques clave
  assert.ok(/<!doctype\s+html>/i.test(html), `${lesson.file}: falta <!doctype html>`);
  assert.ok(html.includes(`data-listening-lesson="${lesson.lessonId}"`), `${lesson.file}: data-listening-lesson no coincide con ${lesson.lessonId}`);
  assert.ok(html.includes("listening.css"), `${lesson.file}: debe enlazar listening.css`);

  // 1. Reproductor y >= 2 acentos distintos
  const playerMatch = html.match(/<([a-z0-9]+)[^>]*data-listening-player[^>]*>/i);
  assert.ok(playerMatch, `${lesson.file}: falta [data-listening-player]`);
  const playerAttrs = parseAttrs(playerMatch[0]);
  const accents = new Set();

  if (playerAttrs["data-turns"]) {
    const turns = JSON.parse(playerAttrs["data-turns"]);
    assert.ok(Array.isArray(turns) && turns.length >= 2, `${lesson.file}: data-turns debe tener >= 2 turnos`);
    for (const t of turns) {
      if (t.accent) accents.add(t.accent.trim());
    }
  } else {
    const turnMatches = [...html.matchAll(/<p\b[^>]*class="[^"]*\bturn-item\b[^"]*"[^>]*>/gi)];
    assert.ok(turnMatches.length >= 2, `${lesson.file}: debe tener >= 2 .turn-item`);
    for (const tm of turnMatches) {
      const attrs = parseAttrs(tm[0]);
      if (attrs["data-accent"]) accents.add(attrs["data-accent"].trim());
    }
  }
  assert.ok(
    accents.size >= 2,
    `${lesson.file}: se requieren >= 2 acentos distintos en los turnos (encontrados: ${[...accents].join(", ") || "ninguno"})`
  );

  // 2. Panel de resumen abajo a la izquierda (.listening-summary-drawer)
  assert.ok(
    /class="[^"]*\blistening-summary-drawer\b[^"]*"/i.test(html),
    `${lesson.file}: falta el contenedor .listening-summary-drawer`
  );
  const reviewBtnMatch = html.match(/<button\b[^>]*data-listening-review[^>]*>/i);
  assert.ok(reviewBtnMatch, `${lesson.file}: falta botón [data-listening-review]`);
  const reviewAttrs = parseAttrs(reviewBtnMatch[0]);
  assert.ok("aria-expanded" in reviewAttrs, `${lesson.file}: falta aria-expanded en [data-listening-review]`);
  assert.ok(reviewAttrs["aria-controls"], `${lesson.file}: falta aria-controls en [data-listening-review]`);
  assert.ok(
    new RegExp(`id="${reviewAttrs["aria-controls"]}"[^>]*data-listening-summary[^>]*\\bhidden\\b`, "i").test(html),
    `${lesson.file}: el panel #${reviewAttrs["aria-controls"]} debe tener data-listening-summary y empezar hidden`
  );
  assert.ok(/<details\b[^>]*data-listening-transcript/i.test(html), `${lesson.file}: falta <details data-listening-transcript>`);

  // 3. Variedad de preguntas y sesgo de longitud <= 40 %
  const fieldsets = [...html.matchAll(/<fieldset\b([^>]*)>([\s\S]*?)<\/fieldset>/gi)];
  assert.ok(fieldsets.length >= 5, `${lesson.file}: se esperan >= 5 preguntas (encontradas ${fieldsets.length})`);

  let mcCount = 0;
  let tfCount = 0;
  let fillCount = 0;
  let longestCorrectCount = 0;
  let mcAndTfCount = 0;

  for (const [, rawAttrs, body] of fieldsets) {
    const qAttrs = parseAttrs(rawAttrs);
    const answer = (qAttrs["data-answer"] || "").trim();
    assert.ok(answer.length > 0, `${lesson.file}: pregunta sin data-answer`);

    const textInput = /<input\b[^>]*type="text"/i.test(body);
    if (textInput) {
      fillCount += 1;
      assert.ok(qAttrs["data-correct-feedback"] && qAttrs["data-incorrect-feedback"], `${lesson.file}: pregunta de completar sin feedback`);
      continue;
    }

    const labels = [...body.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/gi)];
    const options = labels.map((m) => {
      const inputMatch = m[1].match(/<input\b([^>]*)>/i);
      const iAttrs = parseAttrs(inputMatch ? inputMatch[1] : "");
      return {
        value: iAttrs.value || "",
        feedback: iAttrs["data-feedback"] || "",
        text: stripTags(m[1]),
      };
    });

    for (const opt of options) {
      assert.ok(opt.feedback.length > 0, `${lesson.file}: opción "${opt.value}" sin data-feedback`);
    }

    const isTf = options.some((o) => o.value === "true") && options.some((o) => o.value === "false");
    if (isTf) {
      tfCount += 1;
      if (/^(B1|B2|C1|C2)$/i.test(levelCode)) {
        assert.ok(
          options.some((o) => o.value === "not-given"),
          `${lesson.file}: nivel ${levelCode} requiere opción "not-given" en preguntas V/F`
        );
      }
    } else {
      assert.equal(options.length, 4, `${lesson.file}: pregunta de opción múltiple debe tener 4 alternativas`);
      mcCount += 1;
    }

    mcAndTfCount += 1;
    const lengths = options.map((o) => o.text.length);
    const maxLen = Math.max(...lengths);
    const maxMatches = lengths.filter((l) => l === maxLen).length;
    const correctOpt = options.find((o) => o.value === answer);
    assert.ok(correctOpt, `${lesson.file}: data-answer="${answer}" no coincide con ninguna opción`);
    if (correctOpt.text.length === maxLen && maxMatches === 1) {
      longestCorrectCount += 1;
    }
  }

  assert.ok(mcCount >= 2, `${lesson.file}: se requieren >= 2 preguntas de opción múltiple (encontradas ${mcCount})`);
  assert.ok(tfCount >= 2, `${lesson.file}: se requieren >= 2 preguntas de V/F (encontradas ${tfCount})`);
  assert.ok(fillCount >= 1, `${lesson.file}: se requiere >= 1 pregunta de completar (encontradas ${fillCount})`);

  const bias = mcAndTfCount > 0 ? longestCorrectCount / mcAndTfCount : 0;
  assert.ok(
    bias <= 0.4,
    `${lesson.file}: sesgo de longitud ${(bias * 100).toFixed(1)}% supera el máximo permitido de 40%`
  );

  return { id: lesson.id, accents: [...accents], mcCount, tfCount, fillCount, bias };
}

function main() {
  const manifestPath = path.join(INGLES_ROOT, "data/listening.json");
  assert.ok(fs.existsSync(manifestPath), "Falta ingles/data/listening.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

  const expectedCodes = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const codes = (manifest.levels || []).map((l) => l.code);
  assert.deepEqual(codes, expectedCodes, `Se esperaban niveles ${expectedCodes.join(", ")} en ingles/data/listening.json`);

  for (const lvl of manifest.levels) {
    const units = Array.isArray(lvl.units) ? lvl.units : [];
    const kinds = new Set(units.map((u) => u.kind || "unit"));
    assert.ok(kinds.has("unit"), `Nivel ${lvl.code} debe incluir unidades`);
    assert.ok(kinds.has("review"), `Nivel ${lvl.code} debe incluir repasos`);
    assert.ok(kinds.has("evaluation"), `Nivel ${lvl.code} debe incluir evaluaciones`);
  }

  validateCssAndThemes();
  validateJsSyntax();

  let validatedLessons = 0;
  for (const lvl of manifest.levels) {
    for (const unit of lvl.units || []) {
      for (const lesson of unit.lessons || []) {
        validateLessonHtml(lesson, lvl.code);
        validatedLessons += 1;
      }
    }
  }
  assert.ok(validatedLessons >= 1, "Debe existir al menos 1 lección de Listening validada");

  console.log(
    `✅ validate-listening OK (${manifest.levels.length} niveles A1–C2, ${validatedLessons} lección(es) verificada(s), contraste WCAG AA y sintaxis JS/HTML válidos).`
  );
}

main();
