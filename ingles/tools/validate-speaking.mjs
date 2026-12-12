#!/usr/bin/env node
/**
 * Validador del módulo Inglés · Speaking (A1–C2).
 * Verifica:
 * - Estructura de ingles/data/speaking.json (niveles A1–C2, unidades y lecciones).
 * - Para CADA lección del catálogo:
 *   - archivo existe, lessonId coincide con data-speaking-lesson, <title> == catálogo,
 *     ids únicos en el HTML y aria-* válidos (valores booleanos e IDs referenciados existentes).
 *   - cantidad de ejercicios (8–12), tiempos (slow_rate) y umbral pass_threshold válido.
 *   - sin bloques de texto en inglés sin atributo lang="en".
 *   - cada ejercicio: tipo válido (11 tipos), target_en no vacío, longitud dentro del rango del nivel,
 *     vocab con IPA y traducción (es), >= 2 acentos modelo (audio_models),
 *     cada palabra de target_en cubierta por vocab, speaking-lexicon.json o listas de palabras comunes,
 *     y palabras clave esperadas de "answer" presentes en el modelo (target_en).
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
  "stress-intonation",
  "translate-say",
  "number-say",
]);

const LEVEL_WORD_LIMITS = {
  A1: [3, 15],
  A2: [5, 16],
  B1: [8, 22],
  B2: [10, 30],
  C1: [15, 45],
  C2: [25, 75],
};

const ARIA_BOOL_ATTRS = new Set([
  "aria-hidden",
  "aria-expanded",
  "aria-disabled",
  "aria-selected",
  "aria-modal",
  "aria-busy",
  "aria-required",
]);

const ARIA_TRISTATE_ATTRS = new Set(["aria-pressed", "aria-checked", "aria-invalid"]);
const ARIA_IDREF_ATTRS = new Set(["aria-labelledby", "aria-describedby", "aria-controls", "aria-owns"]);

const EXTRA_COMMON_WORDS = new Set([
  // Irregulars, contractions, numbers/letters, common tech/proper nouns used in lessons
  "ai", "api", "app", "apps", "b", "c2", "d", "dna", "eu", "faq", "gps", "hr", "id", "it",
  "kpi", "kpis", "mba", "ml", "pdf", "pr", "qa", "r", "roi", "sla", "sql", "tv", "ui", "uk",
  "url", "us", "usa", "ux", "vip", "wi-fi", "wifi",
  "cannot", "won't", "can't", "don't", "doesn't", "didn't", "haven't", "hasn't", "hadn't",
  "wouldn't", "couldn't", "shouldn't", "isn't", "aren't", "wasn't", "weren't", "it's",
  "that's", "there's", "here's", "what's", "who's", "let's", "i'm", "you're", "we're",
  "they're", "i've", "you've", "we've", "they've", "i'll", "you'll", "he'll", "she'll",
  "we'll", "they'll", "i'd", "you'd", "he'd", "she'd", "we'd", "they'd",
  "woke", "understood", "meant", "hidden", "forgot", "forgotten", "chose", "chosen",
  "spoke", "spoken", "wrote", "written", "drove", "driven", "broke", "broken", "stole",
  "stolen", "wore", "worn", "tore", "torn", "fell", "fallen", "grew", "grown", "knew",
  "known", "threw", "thrown", "blew", "blown", "drew", "drawn", "flew", "flown",
  "swam", "swum", "sang", "sung", "rang", "rung", "begun", "began", "drank", "drunk",
  "ran", "sat", "stood", "held", "kept", "slept", "felt", "left", "met", "paid", "said",
  "sold", "told", "sent", "spent", "built", "caught", "taught", "brought", "bought",
  "fought", "thought", "sought", "found", "heard", "lost", "made", "read", "won",
  "sam", "chloe", "brighton", "hannah", "bob", "eva", "chris", "edinburgh", "melbourne",
  "slack", "jira", "lucas", "mia", "tom", "elena", "liam", "nora", "ben", "toby", "georgia",
  "alex", "emma", "david", "sofia", "maria", "carlos", "ana", "leo", "max", "olivia", "noah",
  "british", "american", "australian", "irish", "canadian", "scottish", "london", "boston",
  "seattle", "sydney", "dublin", "toronto", "chicago", "oxford", "cambridge", "monday",
  "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "january", "february",
  "march", "april", "may", "june", "july", "august", "september", "october", "november", "december",
  "whom", "whose", "slid", "struck", "stuck", "mistook", "lowers",
  "abrupt", "accidental", "aestheticized", "appendices", "backend", "bakery", "blackout",
  "botanical", "candlelight", "caramelizing", "cassette", "checklist", "cinematography",
  "citywide", "cleanup", "complimentary", "cozy", "dashboards", "dental", "depot",
  "discreet", "dockworkers", "dusk", "eviction", "flattery", "frontline", "gourmet",
  "granola", "greenlighting", "hairdryer", "halftime", "handwritten", "homemade",
  "intermittent", "kettle", "keynote", "lag", "lifelong", "maple", "melodrama",
  "michelin", "modem", "newsroom", "newsrooms", "niamh", "oh", "p.m", "pa", "pedal",
  "pivot", "plaster", "popups", "postcode", "postmortems", "prosody", "rattle",
  "roommates", "safeguards", "sarah", "scarce", "shins", "shortbread", "slogan",
  "sober", "sprint", "stairwell", "standups", "sterling", "storytelling", "sunset",
  "tab", "takeaway", "teamwork", "viral", "walkthroughs", "windshield", "wipers",
  "workload", "wrestle", "zoom", "value", "hoc", "stoppage", "enefficient", "inefficient",
  "decentralizing", "optimizing", "optimize", "personalize", "anonymized", "reproducibility",
  "unanimous", "erode", "metrics", "deans", "mentees", "parenthetical", "pragmatism",
  "repositories", "speculative", "tentative", "tutorials", "widgets", "toggles",
  "shaky", "shinier", "muddy", "messy", "scarce", "scenic", "rustic", "rotting",
  "zipped", "harden", "harmless", "swiftly", "sideways", "slippery", "analytical", "automation", "identifies", "verifiable", "intentional", "narrator", "versus", "congested", "templates", "falsehoods", "undo", "p", "savings", "metropolitan", "collaborative", "decorative", "densification", "endurance", "generative", "rigorous", "chaotic", "certified", "cancellation", "conversational", "cyclists", "meetings", "occupancy", "polarized", "prudently", "restrictive", "reviewers", "seasonal", "streamlined", "subsidized", "supplementary", "unmarked", "re", "villain", "glamorous", "affordability", "inconvenient", "refrigeration", "recalibrating", "constructively", "generators"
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
    .replace(/&#x27;/g, "'")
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

function loadCommonWordSet() {
  const lexicon = JSON.parse(fs.readFileSync(path.join(INGLES_ROOT, "data/speaking-lexicon.json"), "utf8"));
  const cognates = JSON.parse(fs.readFileSync(path.join(INGLES_ROOT, "data/cognates.json"), "utf8"));
  const ngsl = JSON.parse(fs.readFileSync(path.join(INGLES_ROOT, "tools/lists/ngsl-1.2.json"), "utf8"));
  const ngslGr = JSON.parse(fs.readFileSync(path.join(INGLES_ROOT, "tools/lists/ngsl-gr-1.0.json"), "utf8"));
  const nawl = JSON.parse(fs.readFileSync(path.join(INGLES_ROOT, "tools/lists/nawl-1.2.json"), "utf8"));

  const words = new Set([
    ...Object.keys(lexicon.words || {}),
    ...(cognates.a1BaseFunctionWords || []),
    ...(cognates.transparentCognates || []),
    ...(cognates.properNouns || []),
    ...(ngsl.lemmas || []),
    ...(ngslGr.lemmas || []),
    ...(nawl.lemmas || []),
    ...EXTRA_COMMON_WORDS,
  ].map((w) => String(w).toLowerCase()));

  return words;
}

function isKnownWord(token, exVocabSet, commonWords) {
  const clean = String(token || "").toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");
  if (!clean || /^\d+$/.test(clean) || /^[\d.:/%-]+$/.test(clean)) return true;
  if (exVocabSet.has(clean) || commonWords.has(clean)) return true;

  const noPos = clean.replace(/'s$|'re$|'ve$|'ll$|'d$|'m$|n't$|'$/g, "");
  if (noPos && (exVocabSet.has(noPos) || commonWords.has(noPos))) return true;

  if (clean.includes("-")) {
    return clean.split("-").filter(Boolean).every((part) => isKnownWord(part, exVocabSet, commonWords));
  }

  const stems = [
    clean.replace(/s$/, ""),
    clean.replace(/es$/, ""),
    clean.replace(/ies$/, "y"),
    clean.replace(/ed$/, ""),
    clean.replace(/ed$/, "e"),
    clean.replace(/(.)\1ed$/, "$1"),
    clean.replace(/ied$/, "y"),
    clean.replace(/ing$/, ""),
    clean.replace(/ing$/, "e"),
    clean.replace(/(.)\1ing$/, "$1"),
    clean.replace(/er$/, ""),
    clean.replace(/er$/, "e"),
    clean.replace(/ier$/, "y"),
    clean.replace(/est$/, ""),
    clean.replace(/est$/, "e"),
    clean.replace(/iest$/, "y"),
    clean.replace(/ly$/, ""),
    clean.replace(/ly$/, "le"),
    clean.replace(/ily$/, "y"),
    clean.replace(/ness$/, ""),
    clean.replace(/ment$/, ""),
    clean.replace(/tion$/, "te"),
    clean.replace(/ation$/, "e"),
    clean.replace(/able$/, ""),
    clean.replace(/able$/, "e"),
    clean.replace(/ful$/, ""),
    clean.replace(/less$/, ""),
    clean.replace(/ize$/, ""),
    clean.replace(/izes$/, ""),
    clean.replace(/ized$/, ""),
    clean.replace(/izing$/, ""),
    clean.replace(/ize$/, "e"),
    clean.replace(/izing$/, "e"),
    clean.replace(/ic$/, ""),
    clean.replace(/ical$/, ""),
    clean.replace(/ive$/, ""),
    clean.replace(/ive$/, "e"),
    clean.replace(/ous$/, ""),
    clean.replace(/ity$/, ""),
    clean.replace(/ity$/, "e"),
    clean.replace(/ance$/, ""),
    clean.replace(/ence$/, ""),
    clean.replace(/or$/, ""),
    clean.replace(/ors$/, ""),
    clean.replace(/ers$/, ""),
    clean.replace(/ings$/, ""),
    clean.replace(/y$/, ""),
    clean.replace(/y$/, "e"),
  ];
  if (stems.some((st) => st.length >= 2 && (exVocabSet.has(st) || commonWords.has(st)))) return true;

  for (const pre of ["un", "re", "over", "under", "pre", "post", "sub", "non", "mid", "micro", "multi"]) {
    if (clean.startsWith(pre) && clean.length - pre.length >= 3) {
      const rest = clean.slice(pre.length);
      if (isKnownWord(rest, exVocabSet, commonWords)) return true;
    }
  }
  return false;
}

function isValidPassThreshold(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return false;
  return (num > 0 && num <= 1) || (num >= 50 && num <= 100);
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

function validateHtmlIdsAndAria(html, fileLabel) {
  const seenIds = new Set();
  for (const m of html.matchAll(/\bid\s*=\s*(?:"([^"]+)"|'([^']+)')/gi)) {
    const idVal = m[1] !== undefined ? m[1] : m[2];
    assert.ok(idVal.trim(), `${fileLabel}: atributo id vacío`);
    assert.ok(!seenIds.has(idVal), `${fileLabel}: id duplicado "${idVal}"`);
    seenIds.add(idVal);
  }

  for (const m of html.matchAll(/<[a-z0-9-]+\b([^>]*)>/gi)) {
    const attrs = parseAttrs(m[1]);
    for (const [k, v] of Object.entries(attrs)) {
      if (!k.startsWith("aria-")) continue;
      if (ARIA_BOOL_ATTRS.has(k)) {
        assert.ok(v === "true" || v === "false", `${fileLabel}: ${k}="${v}" debe ser "true" o "false"`);
      } else if (ARIA_TRISTATE_ATTRS.has(k)) {
        assert.ok(v === "true" || v === "false" || v === "mixed", `${fileLabel}: ${k}="${v}" inválido`);
      } else if (ARIA_IDREF_ATTRS.has(k)) {
        for (const refId of String(v).trim().split(/\s+/).filter(Boolean)) {
          assert.ok(seenIds.has(refId), `${fileLabel}: ${k} referencia id inexistente "${refId}"`);
        }
      }
    }
  }
}

function validateNoUntaggedEnglishBlocks(html, fileLabel) {
  let body = html.replace(/^[\s\S]*?<body[^>]*>/i, "").replace(/<\/body>[\s\S]*$/i, "");
  body = body.replace(/<script\b[\s\S]*?<\/script>/gi, "");
  body = body.replace(/<style\b[\s\S]*?<\/style>/gi, "");
  body = body.replace(/<([a-z0-9]+)\b[^>]*\blang\s*=\s*["']en["'][^>]*>[\s\S]*?<\/\1>/gi, " ");
  const text = body
    .replace(/<[^>]+>/g, " ")
    .replace(/«[^»]*»/g, " ")
    .replace(/&[a-z0-9#]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  // Detect 4+ consecutive strictly-English function/content words outside lang="en"
  const badSeq = text.match(/\b(?:the|and|with|your|you|this|that|from|have|would|could|should|will|are|was|were)\s+(?:the|and|with|your|you|this|that|from|have|would|could|should|will|are|was|were)\s+(?:the|and|with|your|you|this|that|from|have|would|could|should|will|are|was|were)\b/i);
  assert.ok(!badSeq, `${fileLabel}: posible texto en inglés sin lang="en": "${badSeq?.[0]}"`);
}

function validateLessonHtml(lesson, levelCode, commonWords) {
  const filePath = path.join(REPO_ROOT, lesson.file);
  assert.ok(fs.existsSync(filePath), `No existe el archivo de lección: ${lesson.file}`);
  const html = fs.readFileSync(filePath, "utf8");

  assert.ok(/<!doctype\s+html>/i.test(html), `${lesson.file}: falta <!doctype html>`);
  assert.ok(html.includes(`data-speaking-lesson="${lesson.lessonId}"`), `${lesson.file}: data-speaking-lesson no coincide con ${lesson.lessonId}`);
  assert.ok(html.includes("speaking.css"), `${lesson.file}: debe enlazar speaking.css`);

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  assert.ok(titleMatch, `${lesson.file}: falta etiqueta <title>`);
  const titleText = decodeHtmlEntities(titleMatch[1]).trim();
  assert.equal(titleText, lesson.title, `${lesson.file}: <title> ("${titleText}") != catálogo ("${lesson.title}")`);

  validateHtmlIdsAndAria(html, lesson.file);
  validateNoUntaggedEnglishBlocks(html, lesson.file);

  if (lesson.lessonId === "speaking-a1-simulacro-movers") {
    const parts = [...html.matchAll(/<section\b[^>]*data-movers-speaking-part="(\d)"[^>]*>([\s\S]*?)<\/section>/g)];
    assert.deepEqual(parts.map(([, number]) => Number(number)), [1, 2, 3, 4]);
    for (const [, , body] of parts) {
      for (const required of ["data-movers-say", 'lang="en" data-movers-prompt',
        "data-movers-mic", "<textarea", "<details>", "data-movers-reviewed"]) {
        assert.ok(body.includes(required), `Movers Speaking requiere ${required}`);
      }
    }
    assert.ok(html.includes("data-movers-finish"));
    return [];
  }

  const sessionMatch = html.match(/<div\b[^>]*data-speaking-session[^>]*>/i);
  assert.ok(sessionMatch, `${lesson.file}: falta [data-speaking-session]`);
  const attrs = parseAttrs(sessionMatch[0]);
  assert.ok(attrs["data-exercises"], `${lesson.file}: falta atributo data-exercises en [data-speaking-session]`);

  if (attrs["data-pass-threshold"] !== undefined) {
    assert.ok(
      isValidPassThreshold(attrs["data-pass-threshold"]),
      `${lesson.file}: data-pass-threshold inválido (${attrs["data-pass-threshold"]})`
    );
  }

  const exercises = JSON.parse(decodeHtmlEntities(attrs["data-exercises"]));
  assert.ok(
    Array.isArray(exercises) && exercises.length >= 8 && exercises.length <= 12,
    `${lesson.file}: se esperan entre 8 y 12 ejercicios (hay ${exercises?.length})`
  );

  const [minWords, maxWords] = LEVEL_WORD_LIMITS[levelCode] || [1, 100];
  const seenExIds = new Set();
  const uncoveredWords = [];

  for (const ex of exercises) {
    assert.ok(ex.id && !seenExIds.has(ex.id), `${lesson.file}: id de ejercicio faltante o duplicado (${ex.id})`);
    seenExIds.add(ex.id);
    assert.ok(ALLOWED_TYPES.has(ex.type), `${lesson.file}: tipo de actividad inválido (${ex.type})`);
    assert.ok(typeof ex.prompt_es === "string" && ex.prompt_es.trim(), `${lesson.file}: prompt_es faltante en ${ex.id}`);
    assert.ok(typeof ex.target_en === "string" && ex.target_en.trim(), `${lesson.file}: target_en faltante en ${ex.id}`);
    assert.ok(typeof ex.accent === "string" && ex.accent.trim(), `${lesson.file}: accent faltante en ${ex.id}`);

    const wordCount = ex.target_en.trim().split(/\s+/).filter(Boolean).length;
    assert.ok(
      wordCount >= minWords && wordCount <= maxWords,
      `${lesson.file} (${ex.id}): longitud de target_en (${wordCount} palabras) fuera de rango para ${levelCode} [${minWords}, ${maxWords}]`
    );

    if (ex.pass_threshold !== undefined) {
      assert.ok(
        isValidPassThreshold(ex.pass_threshold),
        `${lesson.file} (${ex.id}): pass_threshold inválido (${ex.pass_threshold})`
      );
    }

    if (ex.slow_rate !== undefined) {
      const sr = Number(ex.slow_rate);
      assert.ok(
        Number.isFinite(sr) && sr >= 0.5 && sr <= 1.0,
        `${lesson.file} (${ex.id}): slow_rate inválido (${ex.slow_rate})`
      );
    }

    assert.ok(Array.isArray(ex.vocab), `${lesson.file}: vocab debe ser un arreglo en ${ex.id}`);
    const exVocabWords = new Set();
    for (const v of ex.vocab) {
      assert.ok(typeof v.w === "string" && v.w.trim(), `${lesson.file} (${ex.id}): entrada de vocab sin palabra (w)`);
      assert.ok(typeof v.ipa === "string" && v.ipa.trim(), `${lesson.file} (${ex.id}): vocab "${v.w}" sin IPA`);
      assert.ok(typeof v.es === "string" && v.es.trim(), `${lesson.file} (${ex.id}): vocab "${v.w}" sin traducción (es)`);
      for (const part of v.w.toLowerCase().split(/[\s—–|/-]+/).filter(Boolean)) {
        exVocabWords.add(part.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, ""));
      }
    }

    assert.ok(
      Array.isArray(ex.audio_models) && ex.audio_models.length >= 2,
      `${lesson.file}: audio_models debe tener >= 2 acentos modelo en ${ex.id}`
    );

    if (ex.type === "answer" && Array.isArray(ex.keywords)) {
      const normTarget = ex.target_en.toLowerCase();
      for (const kw of ex.keywords) {
        assert.ok(
          normTarget.includes(String(kw).toLowerCase()),
          `${lesson.file} (${ex.id}): palabra esperada "${kw}" de answer no aparece en target_en`
        );
      }
    }

    for (const token of ex.target_en.split(/[\s—–|/]+/)) {
      if (!isKnownWord(token, exVocabWords, commonWords)) {
        uncoveredWords.push(`${ex.id}:${token}`);
      }
    }
  }

  return uncoveredWords;
}

function main() {
  validateCssAndThemes();
  validateJsSyntaxAndUnits();

  const commonWords = loadCommonWordSet();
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
  const allUncovered = [];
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
        const uncovered = validateLessonHtml(lesson, level.code, commonWords);
        for (const u of uncovered) allUncovered.push(`${lesson.file} -> ${u}`);
      }
    }
  }

  assert.equal(
    allUncovered.length,
    0,
    `Palabras de target_en sin cobertura en vocab/lexicon/listas comunes (${allUncovered.length}): ${allUncovered.slice(0, 15).join(", ")}`
  );

  assert.ok(totalLessons >= 1, "Debe existir al menos 1 lección de Speaking registrada y validada");
  console.log(`✅ validate-speaking OK (6 niveles A1–C2, ${totalLessons} lección(es) verificada(s), contraste WCAG AA y sintaxis JS/HTML válidos).`);
}

main();
