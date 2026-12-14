#!/usr/bin/env node
/**
 * Validador escalable del contrato pedagógico para Lectura en Inglés A1–C2.
 * - Lee ingles/data/lessons.json como fuente única de verdad (niveles, unidades, rangos y patrones).
 * - Carga NGSL 1.2 (2.809 lemas, CC BY-SA 4.0) desde ingles/tools/lists/ngsl-1.2.json para calibrar A2+.
 * - Tokenizador Unicode (/\p{L}[\p{L}\p{N}'-]*\/gu) sin partir palabras con tilde (p. ej. Pérez).
 * - Recorre las lecciones en orden acumulando el vocabulario ya enseñado en lecciones previas.
 * - Verifica longitud y cobertura por nivel (B2: 500–900, C1: 900–1500 y C2: 1500–2500 palabras, NGSL-GR + NAWL),
 *   patrones gramaticales declarados, preguntas con 100 % data-feedback, sesgo de longitud <= 40 %
 *   por unidad y global, modo examen L30, diagnóstico adaptativo, fuentes, CSS y contraste WCAG AA.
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

// Cargar y verificar NGSL 1.2 (CC BY-SA 4.0, 2.809 palabras)
const ngslPath = path.join(ROOT, "tools/lists/ngsl-1.2.json");
assert.ok(fs.existsSync(ngslPath), "Falta ingles/tools/lists/ngsl-1.2.json (NGSL 1.2)");
const ngslData = JSON.parse(fs.readFileSync(ngslPath, "utf8"));
assert.equal(ngslData.count, 2809, `Se esperaban 2809 lemas en NGSL 1.2, encontrados: ${ngslData.count}`);
assert.equal(ngslData.lemmas?.length, 2809, `Array lemmas de NGSL 1.2 debe tener 2809 elementos`);
assert.equal(ngslData.license, "CC BY-SA 4.0", `Licencia de NGSL 1.2 debe ser CC BY-SA 4.0`);
const NGSL_LEMMAS = ngslData.lemmas;

// Cargar y verificar NGSL-GR 1.0 (CC BY-SA 4.0, 5.050 palabras para B1+)
const ngslGrPath = path.join(ROOT, "tools/lists/ngsl-gr-1.0.json");
assert.ok(fs.existsSync(ngslGrPath), "Falta ingles/tools/lists/ngsl-gr-1.0.json (NGSL-GR 1.0)");
const ngslGrData = JSON.parse(fs.readFileSync(ngslGrPath, "utf8"));
assert.equal(ngslGrData.count, 5050, `Se esperaban 5050 lemas en NGSL-GR 1.0, encontrados: ${ngslGrData.count}`);
assert.equal(ngslGrData.lemmas?.length, 5050, "Array lemmas de NGSL-GR 1.0 debe tener 5050 elementos");
assert.equal(ngslGrData.license, "CC BY-SA 4.0", "Licencia de NGSL-GR 1.0 debe ser CC BY-SA 4.0");
const NGSL_GR_LEMMAS = ngslGrData.lemmas;

const nawlData = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/lists/nawl-1.2.json"), "utf8"));
assert.equal(nawlData.count, 957, "NAWL 1.2 debe declarar 957 lemas");
assert.equal(nawlData.lemmas?.length, 957, "NAWL 1.2 debe contener 957 entradas");
assert.equal(new Set(nawlData.lemmas).size, 957, "NAWL 1.2 debe contener 957 lemas únicos");
assert.equal(nawlData.license, "CC BY-SA 4.0", "Licencia de NAWL 1.2 debe ser CC BY-SA 4.0");
const NAWL_LEMMAS = nawlData.lemmas;

const BASE_KNOWN = new Set([
  ...cognatesData.a1BaseFunctionWords,
  ...cognatesData.transparentCognates,
  ...cognatesData.properNouns,
].map((w) => w.toLowerCase()));

const SUMMARY_CRITERIA = [
  "¿Captura tesis/idea central?",
  "¿Omite detalles accesorios?",
  "¿Usa tus propias palabras?",
];
const isB2Plus = (level) => /^(B2|C1|C2)$/i.test(level);

function defaultWordRange(level) {
  if (/^B2$/i.test(level)) return [500, 900];
  if (/^C1$/i.test(level)) return [900, 1500];
  if (/^C2$/i.test(level)) return [1500, 2500];
  if (/^B1$/i.test(level)) return [250, 500];
  return level === "A2" ? [100, 250] : [80, 120];
}

function defaultNgslBandLimit(level) {
  if (isB2Plus(level)) return 0;
  if (/^B1$/i.test(level)) return 2809;
  return level === "A2" ? 1000 : 0;
}

const IRREGULAR_FORMS = new Map(Object.entries({
  being: "be", been: "be", did: "do", doing: "do", done: "do", drew: "draw", drawn: "draw",
  arose: "arise", began: "begin", begun: "begin", blew: "blow", blown: "blow", bore: "bear", borne: "bear",
  brought: "bring", burnt: "burn", caught: "catch", came: "come", clung: "cling", dealt: "deal",
  drove: "drive", driven: "drive", fell: "fall", fallen: "fall", feet: "foot", fought: "fight",
  fled: "flee", flew: "fly", flown: "fly", gave: "give", given: "give", got: "get",
  had: "have", hath: "have", heard: "hear", held: "hold", hid: "hide", kept: "keep", known: "know",
  lay: "lie", laid: "lay", led: "lead", lost: "lose", made: "make", meant: "mean", met: "meet",
  rang: "ring", rose: "rise", risen: "rise", sank: "sink", sunk: "sink", saw: "see", seen: "see",
  sought: "seek", spoke: "speak", spoken: "speak", sprang: "spring", sprung: "spring",
  stole: "steal", stolen: "steal", stood: "stand", struck: "strike", stung: "sting",
  teeth: "tooth", threw: "throw", thrown: "throw", told: "tell", took: "take", taken: "take",
  tore: "tear", torn: "tear", understood: "understand", went: "go", gone: "go", wove: "weave",
  wore: "wear", worn: "wear", wrote: "write", written: "write", wrung: "wring",
}));

export function matchesKnownStem(rawToken, isKnown) {
  const low = rawToken.toLowerCase();
  if (isKnown(low) || isKnown(IRREGULAR_FORMS.get(low))) return true;
  if (low.endsWith("'s") && isKnown(low.slice(0, -2))) return true;
  if (low.endsWith("s") && low.length > 3 && isKnown(low.slice(0, -1))) return true;
  if (low.endsWith("es") && low.length > 4 && isKnown(low.slice(0, -2))) return true;
  if (low.endsWith("ies") && low.length > 4 && isKnown(low.slice(0, -3) + "y")) return true;
  // Gerundio regular -ing (reading, playing, running, writing)
  if (low.endsWith("ing") && low.length > 5) {
    const stem = low.slice(0, -3);
    if (
      isKnown(stem) ||
      isKnown(stem + "e") ||
      (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2] && isKnown(stem.slice(0, -1)))
    ) {
      return true;
    }
  }
  // Pasado / participio regular -ed / -d / -ied (worked, lived, studied, stopped)
  if (low.endsWith("ed") && low.length > 4) {
    const stem = low.slice(0, -2);
    if (
      isKnown(stem) ||
      isKnown(stem + "e") ||
      (low.endsWith("ied") && isKnown(low.slice(0, -3) + "y")) ||
      (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2] && isKnown(stem.slice(0, -1)))
    ) {
      return true;
    }
  }
  // Comparativo / superlativo regular -er / -est / -ier / -iest (cheaper, fastest, easier, heavier)
  if ((low.endsWith("er") && low.length > 4) || (low.endsWith("est") && low.length > 5)) {
    const sufLen = low.endsWith("est") ? 3 : 2;
    const stem = low.slice(0, -sufLen);
    if (
      isKnown(stem) ||
      isKnown(stem + "e") ||
      (stem.endsWith("i") && isKnown(stem.slice(0, -1) + "y")) ||
      (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2] && isKnown(stem.slice(0, -1)))
    ) {
      return true;
    }
  }
  return false;
}

const LOWER_LEVELS = new Set(["A1", "A2"]);
const TFNG = ["false", "not given", "true"];
const NO_EVIDENCE = "No aparece en el texto";

function normalizedVocabText(markup) {
  return markup.replace(/<[^>]+>/g, "")
    .replace(/&(?:#39|#x27|apos);/gi, "'")
    .replace(/&(?:#34|#x22|quot);/gi, '"')
    .replace(/&(?:#32|#160|#xa0|nbsp);/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ").trim().toLowerCase();
}

function vocabCardIssues(html, hints, requireDistinctFields) {
  const issues = [];
  for (const card of html.matchAll(/<div\b[^>]*\bclass="vocab-card"[^>]*>/g)) {
    const term = card[0].match(/\bdata-vocab-term="([^"]+)"/)?.[1].toLowerCase();
    let depth = 1;
    let end = html.length;
    const start = card.index + card[0].length;
    const tags = /<\/?div\b[^>]*>/g;
    tags.lastIndex = start;
    for (let tag = tags.exec(html); tag; tag = tags.exec(html)) {
      depth += tag[0].startsWith("</") ? -1 : 1;
      if (depth === 0) {
        end = tag.index;
        break;
      }
    }
    const fields = new Map([...html.slice(start, end).matchAll(
      /<div\b[^>]*\bclass="(vocab-colloc|vocab-ex)"[^>]*>([\s\S]*?)<\/div>/g
    )].map(([, name, value]) => [name, normalizedVocabText(value)]));
    const example = fields.get("vocab-ex");
    const collocation = fields.get("vocab-colloc");
    const hint = hints.get(term);
    const problems = [];
    if (!fields.get("vocab-colloc")) problems.push("falta .vocab-colloc no vacío");
    if (!example) problems.push("falta .vocab-ex no vacío");
    else if (example === hint) problems.push(".vocab-ex repite data-hint-en");
    if (requireDistinctFields && collocation && (collocation === example || collocation === hint)) {
      problems.push(".vocab-colloc debe ser distinta de la pista y del ejemplo");
    }
    if (problems.length) issues.push((term ?? "(sin término)") + ": " + problems.join(", "));
  }
  return issues;
}

export function validateLessonHtml({
  html,
  lessonId,
  levelCode = "A1",
  kind = "lesson",
  rules = {},
  requiredPatterns = [],
  baseKnown = BASE_KNOWN,
  taughtVocab = new Set(),
  ngslLemmas = NGSL_LEMMAS,
  ngslGrLemmas = NGSL_GR_LEMMAS,
  nawlLemmas = NAWL_LEMMAS,
}) {
  const isUpperB1Plus = /^(B1|B2|C1|C2)$/i.test(levelCode);
  const effectiveRules = {
    wordRange: rules.wordRange || defaultWordRange(levelCode),
    segmentWordRange: rules.segmentWordRange || [400, 500],
    segmented: Boolean(rules.segmented),
    minMicrotexts: rules.minMicrotexts ?? (levelCode === "A1" ? 2 : 1),
    newGlosses: rules.newGlosses || [8, 12],
    trapGlosses: rules.trapGlosses || (levelCode === "A1" ? [1, 2] : [1, 3]),
    minCoverage: rules.minCoverage ?? (isUpperB1Plus ? 95.0 : 98.0),
    ngslBandLimit: rules.ngslBandLimit ?? defaultNgslBandLimit(levelCode),
    useNgslGr: rules.useNgslGr ?? isUpperB1Plus,
    useNawl: rules.useNawl ?? isB2Plus(levelCode),
    requireNotGiven: rules.requireNotGiven ?? (isUpperB1Plus && kind !== "exam"),
    questions: rules.questions ?? 5,
  };

  // 1. Microtextos y conteo Unicode de palabras (tolera 1 o múltiples microtextos en A2+)
  const bodies = [...html.matchAll(/<div class="microtext-body"[^>]*>([\s\S]*?)<\/div>/g)].map((m) => m[1]);
  assert.ok(
    bodies.length >= effectiveRules.minMicrotexts,
    `${lessonId}: se esperaban >= ${effectiveRules.minMicrotexts} microtextos (encontrados: ${bodies.length})`
  );

  // Las etiquetas de párrafo y la notación técnica no forman parte de la prosa calibrada.
  const plainReadingText = (body) => (isB2Plus(levelCode)
    ? body.replace(/<strong>Paragraph \d+:<\/strong>/gi, " ")
      .replace(/<code class="reading-notation">[^<]*<\/code>/g, " ")
    : body)
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:apos|#39|#x27);/gi, "'")
    .replace(/&[a-z]+;/gi, " ");
  const englishText = bodies
    .map(plainReadingText)
    .join(" ");
  // Distingue los apóstrofos internos y los guiones de las rayas editoriales.
  const readingWords = (text) => text.replace(/[’‘]/g, "'").replace(/--+/g, " ")
    .match(/\p{L}[\p{L}\p{N}]*(?:['-][\p{L}\p{N}]+)*/gu) ?? [];
  const readingNumbers = (text) => text.match(/\b\d+\b/g) ?? [];
  const countReading = (text) => readingWords(text).length + readingNumbers(text).length;
  const wordTokens = readingWords(englishText);
  const totalWords = wordTokens.length + readingNumbers(englishText).length;
  let verseWords;
  if (rules.minVersePct !== undefined) {
    const stanzas = bodies.flatMap((body) => [...body.matchAll(/<p class="poem-stanza"[^>]*>([\s\S]*?)<\/p>/g)]
      .map(([, stanza]) => plainReadingText(stanza)));
    verseWords = countReading(stanzas.join(" "));
    const versePct = 100 * verseWords / Math.max(totalWords, 1);
    assert.ok(versePct >= rules.minVersePct, lessonId + ": la proporción de verso es " +
      versePct.toFixed(1) + "%, mínimo " + rules.minVersePct + "%");
  }

  if (effectiveRules.segmented) {
    const [segMin, segMax] = effectiveRules.segmentWordRange;
    bodies.forEach((b, idx) => {
      const segText = plainReadingText(b);
      const segW = countReading(segText);
      assert.ok(
        segW >= segMin && segW <= segMax,
        `${lessonId}: segmento ${idx + 1} fuera de rango ${levelCode} (${segMin}–${segMax}): tiene ${segW} palabras`
      );
    });
  } else {
    const [minW, maxW] = effectiveRules.wordRange;
    assert.ok(
      totalWords >= minW && totalWords <= maxW,
      `${lessonId}: longitud fuera de rango ${levelCode} (${minW}–${maxW}): tiene ${totalWords} palabras`
    );
  }

  // 2. Glosas únicas en la lección
  const glossMatches = [...bodies.join("\n").matchAll(/<button[^>]*class="gloss-btn"[^>]*>/g)].map((m) => m[0]);
  const newTerms = new Set();
  const trapTerms = new Set();
  const seenTerms = new Set();
  const hints = new Map();
  for (const tag of glossMatches) {
    const termM = tag.match(/data-term="([^"]+)"/);
    const kindM = tag.match(/data-kind="([^"]+)"/);
    if (!termM) continue;
    const term = termM[1].toLowerCase();
    const hint = normalizedVocabText(tag.match(/\bdata-hint-en="([^"]+)"/)?.[1] ?? "");
    if (hint) hints.set(term, hint);
    const gKind = kindM ? kindM[1] : "new";
    if (gKind === "trap") trapTerms.add(term);
    else if (gKind === "seen") seenTerms.add(term);
    else newTerms.add(term);
  }
  const [minNew, maxNew] = effectiveRules.newGlosses;
  const [minTrap, maxTrap] = effectiveRules.trapGlosses;
  if (kind === "lesson") {
    assert.ok(minTrap >= 1, lessonId + ": trapGlosses debe exigir al menos un falso amigo");
  }
  assert.ok(newTerms.size >= minNew && newTerms.size <= maxNew, `${lessonId}: glosas nuevas fuera de rango (${minNew}–${maxNew}): ${newTerms.size}`);
  assert.ok(trapTerms.size >= minTrap && trapTerms.size <= maxTrap, `${lessonId}: falsos amigos fuera de rango (${minTrap}–${maxTrap}): ${trapTerms.size}`);

  if (kind === "exam") {
    assert.equal(glossMatches.length, 0, `${lessonId}: modo examen no debe tener glosas visibles`);
    const timer = html.match(/<[^>]*\bid="exam-timer-display"[^>]*>/)?.[0];
    const submit = html.match(/<button\b[^>]*\bid="check-quiz-btn"[^>]*>/)?.[0];
    assert.ok(timer, `${lessonId}: falta temporizador #exam-timer-display`);
    assert.match(submit || "", /\bdata-exam-mode="true"/, `${lessonId}: falta activar el modo examen`);
    assert.equal(Number(submit?.match(/\bdata-pass-threshold="([^"]+)"/)?.[1]), rules.passThreshold ?? 0.8,
      `${lessonId}: el umbral del examen no coincide con el catálogo`);
    if (rules.durationMin !== undefined) {
      assert.equal(Number(timer.match(/\bdata-minutes="([^"]+)"/)?.[1]), rules.durationMin,
        `${lessonId}: la duración del examen no coincide con el catálogo`);
    }
  }
  if (isB2Plus(levelCode) && kind !== "exam") {
    const closing = html.match(/<section\b[^>]*aria-labelledby="stage-6"[^>]*>([\s\S]*?)<\/section>/)?.[1] || "";
    const checklist = closing.match(/<fieldset\b[^>]*class="summary-checklist"[^>]*>([\s\S]*?)<\/fieldset>/)?.[1] || "";
    const criteria = [...checklist.matchAll(/<label>\s*<input\b[^>]*type="checkbox"[^>]*>\s*([^<]+?)\s*<\/label>/g)].map((entry) => entry[1]);
    assert.deepEqual(criteria, SUMMARY_CRITERIA, `${lessonId}: faltan los tres criterios del checklist de cierre B2+`);
  }

  if (rules.minSeenGlosses !== undefined) {
    assert.ok(seenTerms.size >= rules.minSeenGlosses,
      lessonId + ": se requieren al menos " + rules.minSeenGlosses + " glosas vistas");
  }

  for (const s of seenTerms) {
    assert.ok(taughtVocab.has(s), `${lessonId}: palabra marcada data-kind="seen" ('${s}') no fue enseñada en lecciones previas`);
  }

  // 3. Cobertura léxica efectiva (base + cognados + vocabulario acumulado + banda NGSL si aplica + glosas)
  const ngslBand =
    effectiveRules.ngslBandLimit > 0
      ? new Set(ngslLemmas.slice(0, effectiveRules.ngslBandLimit))
      : new Set();
  const ngslGrBand = effectiveRules.useNgslGr ? new Set(ngslGrLemmas) : new Set();
  const nawlBand = effectiveRules.useNawl ? new Set(nawlLemmas) : new Set();
  const glosadasNow = new Set([...newTerms, ...trapTerms]);
  const isKnown = (w) => baseKnown.has(w) || taughtVocab.has(w) || ngslBand.has(w) || ngslGrBand.has(w) || nawlBand.has(w) || glosadasNow.has(w);

  const unknown = [];
  for (const tok of wordTokens) {
    if (/^[A-Z]$/.test(tok)) continue;
    if (matchesKnownStem(tok, isKnown)) continue;
    const lower = tok.toLowerCase();
    const contraction = lower.match(/^(.+?)(n't|'ll|'ve|'d|'re|'m)$/);
    if (contraction) {
      const [, host, ending] = contraction;
      const base = ending === "n't" ? ({ ca: "can", wo: "will", sha: "shall" }[host] ?? host) : host;
      if (isKnown(base)) continue;
    }
    if (lower.includes("-") && lower.split("-").every((part) => matchesKnownStem(part, isKnown))) continue;
    unknown.push(tok);
  }
  const coverage = ((totalWords - unknown.length) / Math.max(1, totalWords)) * 100;
  assert.ok(
    coverage >= effectiveRules.minCoverage,
    `${lessonId}: cobertura efectiva ${coverage.toFixed(1)}% < ${effectiveRules.minCoverage}% (no cubiertas: ${unknown.join(", ")})`
  );

  // 4. Objetivos gramaticales declarados para la unidad/lección
  for (const patternStr of requiredPatterns) {
    const re = new RegExp(patternStr, "i");
    assert.match(englishText, re, `${lessonId}: falta estructura objetivo /${patternStr}/i`);
  }

  // 5. Preguntas de comprensión (100 % data-feedback)
  const qBlocks = [...html.matchAll(/<fieldset class="quiz-question"[^>]*data-answer="([a-z])"[^>]*>([\s\S]*?)<\/fieldset>/g)];
  assert.equal(qBlocks.length, effectiveRules.questions, `${lessonId}: se esperaban ${effectiveRules.questions} preguntas, encontradas: ${qBlocks.length}`);
  const validateMix = kind === "lesson" || rules.minSeenGlosses !== undefined;
  const numberedParagraphs = bodies.flatMap((body) => [...body.matchAll(
    /<strong>Paragraph (\d+)\b[^<]*<\/strong>|<p\b[^>]*\bdata-para="(\d+)"/gi
  )].map(([, inline, marginal]) => "Párrafo " + (inline ?? marginal)));
  const evidenceTargets = numberedParagraphs.length || !LOWER_LEVELS.has(levelCode)
    ? [...new Set(numberedParagraphs)]
    : bodies.map((_, index) => "Texto " + (levelCode === "A1" ? String.fromCharCode(65 + index) : index + 1));
  const skills = [];
  let tfngCount = 0;
  let lessonLongest = 0;
  for (let i = 0; i < qBlocks.length; i++) {
    const ans = qBlocks[i][1];
    const body = qBlocks[i][2];
    const opts = [...body.matchAll(/<label class="quiz-option"([^>]*)>[\s\S]*?value="([a-z])"[^>]*\/>([\s\S]*?)<\/label>/g)];
    assert.equal(opts.length, 3, `${lessonId} Q${i + 1}: debe tener 3 opciones`);
    const attributes = qBlocks[i][0].slice(0, qBlocks[i][0].indexOf(">"));
    const evidence = attributes.match(/\bdata-evidence="([^"]+)"/)?.[1];
    const evidenceOptions = attributes.match(/\bdata-evidence-options="([^"]+)"/)?.[1]?.split("|");
    const labels = opts.map((option) => normalizedVocabText(option[3]));
    if (validateMix && labels.slice().sort().join("|") === TFNG.join("|")) {
      tfngCount++;
      assert.ok(evidence && evidenceOptions?.includes(evidence) && evidenceOptions.includes(NO_EVIDENCE),
        lessonId + " Q" + (i + 1) + ": evidencia T/F/NG incompleta");
      if (evidenceTargets.length) {
        assert.deepEqual(evidenceOptions, [...evidenceTargets, NO_EVIDENCE],
          lessonId + " Q" + (i + 1) + ": las opciones deben incluir todos los párrafos");
      }
      const right = opts.find((option) => option[2] === ans);
      assert.equal(evidence === NO_EVIDENCE, normalizedVocabText(right?.[3] ?? "") === "not given",
        lessonId + " Q" + (i + 1) + ": evidencia incompatible con la respuesta T/F/NG");
    } else if (validateMix) {
      assert.doesNotMatch(attributes, /\bdata-evidence(?:-options)?=/,
        lessonId + " Q" + (i + 1) + ": MCQ no debe pedir evidencia");
      assert.equal(new Set(labels).size, 3, lessonId + " Q" + (i + 1) + ": opciones MCQ repetidas");
      skills.push(attributes.match(/\bdata-skill="([^"]+)"/)?.[1]);
    }
    const lens = {};
    for (const o of opts) {
      assert.match(o[1], /data-feedback="[^"]+"/, `${lessonId} Q${i + 1} opción ${o[2]} sin data-feedback`);
      lens[o[2]] = o[3].replace(/<[^>]+>/g, "").trim().length;
    }
    const maxOther = Math.max(...Object.keys(lens).filter((k) => k !== ans).map((k) => lens[k]));
    if (lens[ans] > maxOther) {
      lessonLongest++;
    }
  }
  assert.ok(lessonLongest <= Math.floor(qBlocks.length * 0.4),
    lessonId + ": sesgo de longitud por archivo > 40 % (" + lessonLongest + "/" + qBlocks.length + ")");
  if (validateMix) {
    assert.equal(qBlocks.length, 5, lessonId + ": la comprensión debe tener cinco preguntas");
    assert.ok(tfngCount >= 1 && tfngCount <= 2 && qBlocks.length - tfngCount >= 3,
      lessonId + ": se requiere entre 1 y 2 preguntas True / False / Not Given y al menos 3 MCQ");
    if (skills.some(Boolean)) {
      assert.deepEqual(skills, ["main", "detail", "grammar", "vocabulary"].slice(0, 5 - tfngCount),
        lessonId + ": faltan habilidades de comprensión variadas en el orden de la lección");
    }
  }
  if (effectiveRules.requireNotGiven) {
    const hasNotGiven = qBlocks.some((q) => /not given/i.test(q[2]));
    assert.ok(hasNotGiven, `${lessonId}: en ${levelCode}+ se requiere al menos una pregunta True / False / Not Given`);
  }

  // 6. Coincidencia 1:1 entre .vocab-card[data-vocab-term] y newTerms ∪ trapTerms
  const vocabTerms = [...html.matchAll(/data-vocab-term="([^"]+)"/g)].map((m) => m[1].toLowerCase());
  const vocabSet = new Set(vocabTerms);
  const expectedSet = new Set([...newTerms, ...trapTerms]);
  assert.deepEqual(
    [...vocabSet].sort(),
    [...expectedSet].sort(),
    `${lessonId}: .vocab-card (${[...vocabSet].sort().join(",")}) no coincide 1:1 con glosas (${[...expectedSet].sort().join(",")})`
  );

  if (validateMix) {
    const vocabIssues = vocabCardIssues(html, hints, !LOWER_LEVELS.has(levelCode));
    assert.equal(vocabIssues.length, 0, lessonId + ": " + vocabIssues.join("; "));
  }

  return {
    lessonId,
    totalWords,
    verseWords,
    newCount: newTerms.size,
    trapCount: trapTerms.size,
    seenCount: seenTerms.size,
    coverage,
    questions: qBlocks.length,
    lessonLongest,
    vocabTerms,
  };
}

function buildLessonEntries() {
  if (process.argv.slice(2).length) {
    return process.argv.slice(2).map((relFile) => ({
      file: path.isAbsolute(relFile) ? relFile : path.join(ROOT, relFile),
      lessonId: relFile,
      levelCode: "A1",
      unitId: "cli",
      kind: "lesson",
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
          wordRange: lesson.wordRange || unit.wordRange || levelRules.wordRange || defaultWordRange(lvl.code),
          minMicrotexts: lesson.minMicrotexts ?? unit.minMicrotexts ?? levelRules.minMicrotexts ?? (lvl.code === "A2" ? 1 : 2),
          newGlosses: lesson.newGlosses || levelRules.newGlosses || [8, 12],
          trapGlosses: lesson.trapGlosses || levelRules.trapGlosses || (lvl.code === "A2" ? [1, 3] : [1, 2]),
          segmentWordRange: lesson.segmentWordRange || unit.segmentWordRange || levelRules.segmentWordRange || [400, 500],
          segmented: Boolean(lesson.segmented ?? unit.segmented ?? levelRules.segmented ?? false),
          minCoverage: Math.max(levelRules.minCoverage, lesson.minCoverage ?? 0),
          ngslBandLimit: lesson.ngslBandLimit ?? levelRules.ngslBandLimit ?? defaultNgslBandLimit(lvl.code),
          useNgslGr: lesson.useNgslGr ?? levelRules.useNgslGr ?? /^(B1|B2|C1|C2)$/i.test(lvl.code),
          useNawl: lesson.useNawl ?? levelRules.useNawl ?? isB2Plus(lvl.code),
          minSeenGlosses: lesson.minSeenGlosses,
          minVersePct: lesson.minVersePct,
          requireNotGiven: lesson.requireNotGiven ?? levelRules.requireNotGiven ?? (/^(B1|B2|C1|C2)$/i.test(lvl.code) && (lesson.kind || "lesson") !== "exam"),
          questions: lesson.questions ?? levelRules.questions ?? 5,
          passThreshold: lesson.passThreshold,
          durationMin: lesson.durationMin,
          maxUnitBiasPct: levelRules.maxUnitBiasPct ?? 40.0,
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

function runMain() {
  const LESSON_ENTRIES = buildLessonEntries();
  assert.ok(LESSON_ENTRIES.length > 0, "ingles/data/lessons.json no contiene lecciones");

  const missingFiles = [...new Set(LESSON_ENTRIES.map(({ file }) => file))]
    .filter((file) => !fs.existsSync(file))
    .map((file) => path.relative(REPO_ROOT, file).split(path.sep).join("/"));
  assert.equal(missingFiles.length, 0,
    "El catálogo de inglés referencia archivos ausentes:\n" + missingFiles.map((file) => "  - " + file).join("\n"));

  const nextExamTargets = new Map(manifest.levels.map((level, index) => [
    level.code, manifest.levels[index + 1]?.units[0]?.lessons[0]?.id ?? manifest.diagnostic.id,
  ]));
  const taughtVocab = new Set();
  let totalQuestions = 0;
  let totalLongestCorrect = 0;
  const unitStats = new Map();

  console.log(`=== VALIDACIÓN DE CONTRATO PEDAGÓGICO (${LESSON_ENTRIES.length} lecciones desde ingles/data/lessons.json) ===`);

  for (const entry of LESSON_ENTRIES) {
    const html = fs.readFileSync(entry.file, "utf8");
    const lessonId = (html.match(/data-lesson-id="([^"]+)"/) || [])[1] || entry.lessonId;
    if (entry.kind === "exam") {
      const passBox = html.match(/<div\b[^>]*\bid="exam-pass-box"[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? "";
      const links = [...passBox.matchAll(/<a\b[^>]*\bhref="#(ingles-[^"]+)"/g)].map((match) => match[1]);
      assert.deepEqual(links, [nextExamTargets.get(entry.levelCode)],
        lessonId + ": #exam-pass-box debe enlazar al inicio del nivel siguiente o al diagnóstico al cerrar C2");
    }
    const res = validateLessonHtml({
      html,
      lessonId,
      levelCode: entry.levelCode,
      kind: entry.kind,
      rules: entry.rules,
      requiredPatterns: entry.requiredPatterns,
      baseKnown: BASE_KNOWN,
      taughtVocab,
      ngslLemmas: NGSL_LEMMAS,
    });
    if (res.verseWords !== undefined) {
      const percent = (100 * res.verseWords / res.totalWords).toFixed(1);
      console.log("  ✅ " + res.lessonId + " verso primario: " + res.verseWords + "/" + res.totalWords + " (" + percent + "%)");
    }
    res.vocabTerms.forEach((t) => taughtVocab.add(t));
    totalQuestions += res.questions;
    totalLongestCorrect += res.lessonLongest;

    const uKey = entry.unitId || lessonId;
    if (!unitStats.has(uKey)) {
      unitStats.set(uKey, { questions: 0, longest: 0, maxBias: entry.rules.maxUnitBiasPct ?? 40.0, levelCode: entry.levelCode });
    }
    const u = unitStats.get(uKey);
    u.questions += res.questions;
    u.longest += res.lessonLongest;

    console.log(
      `  ✅ ${res.lessonId.padEnd(15)} (${entry.levelCode}) | ${String(res.totalWords).padStart(3)} pal. | ${res.newCount} nuevas + ${res.trapCount} trampa(s) + ${res.seenCount} vistas | cob. ${res.coverage.toFixed(1)}% | ${res.questions}/${res.questions} quiz (más larga: ${res.lessonLongest}/${res.questions})`
    );
  }

  // Sesgo por unidad (en unidades de >= 10 preguntas, p. ej. 3 lecciones x 5 preguntas)
  for (const [unitId, st] of unitStats.entries()) {
    if (st.questions >= 10) {
      const uBias = (100 * st.longest) / st.questions;
      assert.ok(
        uBias <= st.maxBias,
        `Sesgo de longitud en unidad ${unitId} (${st.levelCode}) demasiado alto: ${st.longest}/${st.questions} (${uBias.toFixed(1)}%) > ${st.maxBias}%`
      );
    }
  }

  const biasPct = (100 * totalLongestCorrect) / Math.max(1, totalQuestions);
  assert.ok(biasPct <= 40.0, `Sesgo de longitud global demasiado alto: ${biasPct.toFixed(1)}% (> 40%)`);
  console.log(`  ✅ Sesgo de longitud global, por unidad y por archivo: ${totalLongestCorrect}/${totalQuestions} (${biasPct.toFixed(1)}%) <= 40%`);

  // Autotest sintético del validador A2 (100–250 pal., NGSL banda inicial + A1 + cognados >= 98 %, 5 preguntas)
  {
    const mkOpts = (ans) =>
      ["a", "b", "c"]
        .map((v) => `<label class="quiz-option" data-feedback="Feedback ${v}."><input type="radio" name="q" value="${v}" /> Opción ${v} breve</label>`)
        .join("");
    const fiveQs = ["a", "b", "c", "a"]
      .map((a) => `<fieldset class="quiz-question" data-answer="${a}">${mkOpts(a)}</fieldset>`)
      .join("") +
      '<fieldset class="quiz-question" data-answer="a" data-evidence="Texto 1" data-evidence-options="Texto 1|No aparece en el texto">' +
      ["True", "False", "Not Given"].map((label, index) =>
        '<label class="quiz-option" data-feedback="Explicación de prueba"><input type="radio" name="q5" value="' +
        "abc"[index] + '" /> ' + label + "</label>").join("") + "</fieldset>";
    const glossWords = ["journey", "luggage", "receipt", "refund", "schedule", "borough", "commute", "delayed"];
    const glossHtml = glossWords
      .map((w) => `<button type="button" class="gloss-btn" data-kind="new" data-term="${w}" data-es="${w}" data-colloc="${w}">${w}</button>`)
      .join(" ") +
      ' <button type="button" class="gloss-btn" data-kind="trap" data-term="actual" data-es="real" data-colloc="actual">actual</button>';
    const vocabHtml = [...glossWords, "actual"].map((w) => `<div class="vocab-card" data-vocab-term="${w}"><div class="vocab-colloc">a phrase with ${w}</div><div class="vocab-ex">We read the word ${w} in class.</div></div>`).join("");
    // 115 palabras combinando A1 + banda inicial NGSL 1.2 (p. ej. yesterday, arrived, decided, company, service, problem, money, important, explain, office) + glosas
    const validA2Html = `<div class="microtext-body"><p>Yesterday morning, Ana arrived at the central station early because her train was ${glossHtml}. She decided to walk to the local office and explain the problem to the company service desk. People in the city often use public transport every day, and many students think it is important to check the time before they leave home. After work, she visited a quiet restaurant near the park, asked about the price, and paid with her card. Everything worked well and she returned home before night with enough energy to read a short story and plan her next week.</p></div>${fiveQs}${vocabHtml}`;
    const a2Ok = validateLessonHtml({
      html: validA2Html,
      lessonId: "a2-self-test",
      levelCode: "A2",
      rules: manifest.levelRules.A2,
      taughtVocab,
    });
    assert.ok(a2Ok.totalWords >= 100 && a2Ok.totalWords <= 250 && a2Ok.coverage >= 98.0);
    const checkA2 = (html, overrides = {}) => validateLessonHtml({
      html, lessonId: "a2-self-test", levelCode: "A2", taughtVocab,
      rules: { ...manifest.levelRules.A2, ...overrides },
    });
    const biased = (n) => {
      let count = 0;
      return validA2Html.replace(/(<fieldset class="quiz-question" data-answer="([a-z])">)([\s\S]*?)<\/fieldset>/g,
        (question, opening, answer, options) => count++ < n
          ? opening + options.replace('value="' + answer + '" />', 'value="' + answer + '" /> explicación claramente más extensa ') + "</fieldset>"
          : question);
    };
    assert.equal(checkA2(biased(2)).lessonLongest, 2);
    assert.throws(() => checkA2(biased(3)), /sesgo de longitud por archivo/);
    assert.throws(() => checkA2(validA2Html.replace(/<div class="vocab-colloc">[^<]+<\/div>/, "")), /falta \.vocab-colloc/);
    assert.throws(() => checkA2(validA2Html.replace(
      'data-term="journey"', 'data-term="journey" data-hint-en=" WE READ THE WORD JOURNEY IN CLASS. "'
    )), /\.vocab-ex repite data-hint-en/);
    assert.throws(() => checkA2(validA2Html, { trapGlosses: [0, 1] }), /trapGlosses debe exigir/);
    // Verificar que una lección A2 demasiado corta (< 100 pal.) sea rechazada
    assert.throws(
      () =>
        validateLessonHtml({
          html: `<div class="microtext-body"><p>Short text ${glossHtml}.</p></div>${fiveQs}${vocabHtml}`,
          lessonId: "a2-too-short",
          levelCode: "A2",
          rules: manifest.levelRules.A2,
          taughtVocab,
        }),
      /longitud fuera de rango A2/
    );
    console.log(`  ✅ Soporte A2 verificado: NGSL 1.2 (${NGSL_LEMMAS.length} lemas, banda inicial ${manifest.levelRules.A2.ngslBandLimit}), rango 100–250 pal., cob. >= 98 % y sesgo <= 40 %/unidad`);
  }


  // Autotest sintético del validador B1 (250–500 pal. o segmentos 400–500 pal., NGSL 1.2 + NGSL-GR >= 95 %, Not Given)
  {
    const mkOpts = (isTfng) =>
      isTfng
        ? [
            '<label class="quiz-option" data-feedback="Fb a."><input type="radio" name="q5" value="a" /> True</label>',
            '<label class="quiz-option" data-feedback="Fb b."><input type="radio" name="q5" value="b" /> False</label>',
            '<label class="quiz-option" data-feedback="Fb c."><input type="radio" name="q5" value="c" /> Not Given</label>',
          ].join("")
        : ["a", "b", "c"]
            .map((v) => `<label class="quiz-option" data-feedback="Feedback ${v}."><input type="radio" name="q" value="${v}" /> Opción ${v} breve</label>`)
            .join("");
    const b1Qs = [
      '<fieldset class="quiz-question" data-answer="a">' + mkOpts(false) + "</fieldset>",
      '<fieldset class="quiz-question" data-answer="b">' + mkOpts(false) + "</fieldset>",
      '<fieldset class="quiz-question" data-answer="c">' + mkOpts(false) + "</fieldset>",
      '<fieldset class="quiz-question" data-answer="a">' + mkOpts(false) + "</fieldset>",
      '<fieldset class="quiz-question" data-answer="c" data-evidence="No aparece en el texto" data-evidence-options="Párrafo 1|No aparece en el texto">' + mkOpts(true) + "</fieldset>",
    ].join("");
    const b1QsNoNg = ["a", "b", "c", "a", "b"]
      .map((a) => `<fieldset class="quiz-question" data-answer="${a}">${mkOpts(false)}</fieldset>`)
      .join("");
    const b1GlossWords = ["commute", "deadline", "feedback", "proposal", "strategy", "colleague", "outage", "reliable"];
    const b1GlossHtml =
      b1GlossWords
        .map((w) => `<button type="button" class="gloss-btn" data-kind="new" data-term="${w}" data-hint-en="English hint for ${w}" data-es="${w}" data-colloc="${w}">${w}</button>`)
        .join(" ") +
      ' <button type="button" class="gloss-btn" data-kind="trap" data-term="eventually" data-hint-en="in the end, finally" data-es="finalmente (NO eventualmente)" data-colloc="eventually arrived">eventually</button>';
    const b1VocabHtml = [...b1GlossWords, "eventually"].map((word) =>
      '<div class="vocab-card" data-vocab-term="' + word + '"><div class="vocab-colloc">example with ' + word +
      '</div><div class="vocab-ex">We read a sentence with ' + word + ' in class.</div></div>').join("");
    const paraBase =
      "Every morning, thousands of people across the region travel to work by train while engineers monitor the network from a central office. Modern public transport requires careful planning, clear communication, and regular maintenance so that every station stays safe and efficient during winter storms. Last month, a regional committee reviewed service quality, compared ticket prices, and collected opinions from local students and older citizens. Although most passengers appreciated the cleaner coaches and faster boarding process, several commuters asked for better lighting near suburban platforms and clearer signs in both languages. In response, the transport authority published a detailed schedule for the next quarter and promised to share weekly progress reports online. ";
    const b1Text270 = `<div class="microtext-body"><p>${paraBase}</p><p>${paraBase}</p><p>${paraBase} Key terms: ${b1GlossHtml}.</p></div>`;
    const b1Ok = validateLessonHtml({
      html: `${b1Text270}${b1Qs}${b1VocabHtml}`,
      lessonId: "b1-self-test",
      levelCode: "B1",
      rules: manifest.levelRules.B1,
      taughtVocab,
    });
    assert.ok(b1Ok.totalWords >= 250 && b1Ok.totalWords <= 500 && b1Ok.coverage >= 95.0);
    const checkB1Quiz = (questions) => validateLessonHtml({
      html: b1Text270 + questions + b1VocabHtml,
      lessonId: "b1-quiz-self-test", levelCode: "B1", rules: manifest.levelRules.B1, taughtVocab,
    });
    const tfngQuestion = [...b1Qs.matchAll(/<fieldset class="quiz-question"[^>]*>[\s\S]*?<\/fieldset>/g)].at(-1)[0];
    const mixedQuestions = [...b1Qs.matchAll(/<fieldset class="quiz-question"[^>]*>[\s\S]*?<\/fieldset>/g)];
    const mcq = mixedQuestions.slice(0, 4).map(([question]) => question);
    assert.equal(checkB1Quiz(mcq.slice(0, 3).join("") + tfngQuestion.repeat(2)).questions, 5);
    const trueAnswer = tfngQuestion.replace('data-answer="c"', 'data-answer="a"')
      .replace('data-evidence="No aparece en el texto"', 'data-evidence="Párrafo 1"');
    assert.throws(() => checkB1Quiz(mcq.slice(0, 2).join("") + tfngQuestion + trueAnswer.repeat(2)),
      /se requiere entre 1 y 2 preguntas/);
    assert.throws(() => checkB1Quiz(b1Qs.replace(/ data-evidence-options="[^"]+"/, "")), /evidencia T\/F\/NG incompleta/);
    // Verificar cuento dividido en segmentos de 400–500 palabras cada uno
    const seg420 = `${paraBase} ${paraBase} ${paraBase} ${paraBase}`;
    const b1SegOk = validateLessonHtml({
      html: `<div class="microtext-body"><p>${seg420}</p></div><div class="microtext-body"><p>${seg420} ${b1GlossHtml}.</p></div>${b1Qs}${b1VocabHtml}`,
      lessonId: "b1-segmented-self-test",
      levelCode: "B1",
      rules: { ...manifest.levelRules.B1, segmented: true },
      taughtVocab,
    });
    assert.ok(b1SegOk.coverage >= 95.0);
    // Rechazar B1 demasiado corta (< 250 pal.)
    assert.throws(
      () =>
        validateLessonHtml({
          html: `<div class="microtext-body"><p>Short B1 text ${b1GlossHtml}.</p></div>${b1Qs}${b1VocabHtml}`,
          lessonId: "b1-too-short",
          levelCode: "B1",
          rules: manifest.levelRules.B1,
          taughtVocab,
        }),
      /longitud fuera de rango B1/
    );
    // Rechazar B1 sin pregunta Not Given
    assert.throws(
      () =>
        validateLessonHtml({
          html: `${b1Text270}${b1QsNoNg}${b1VocabHtml}`,
          lessonId: "b1-no-not-given",
          levelCode: "B1",
          rules: manifest.levelRules.B1,
          taughtVocab,
        }),
      /Not Given/
    );
    console.log(`  ✅ Soporte B1 verificado: NGSL 1.2 (${NGSL_LEMMAS.length}) + NGSL-GR 1.0 (${NGSL_GR_LEMMAS.length} lemas), rango 250–500 pal. (o segmentos 400–500), cob. >= 95 % y Not Given obligatorio`);
  }

  // La cobertura B2 combina ambas listas y el 95 % se aplica sin redondeo.
  {
    const criteria = SUMMARY_CRITERIA
      .map((label) => `<label><input type="checkbox"> ${label}</label>`).join("");
    const closing = `<section aria-labelledby="stage-6"><fieldset class="summary-checklist">${criteria}</fieldset></section>`;
    const makeHtml = (text, hasChecklist = true) =>
      `<div class="microtext-body">${text}</div>${hasChecklist ? closing : ""}`;
    const verify = (text, rules = {}, hasChecklist = true, levelCode = "B2") => validateLessonHtml({
      html: makeHtml(text, hasChecklist),
      lessonId: levelCode.toLowerCase() + "-self-test",
      kind: "review",
      levelCode,
      rules: { questions: 0, requireNotGiven: false, newGlosses: [0, 0], trapGlosses: [0, 0], ...rules },
      baseKnown: new Set(),
      ngslGrLemmas: ["report"],
    });
    const combined = "report ".repeat(474) + "abdominal ".repeat(26);
    assert.equal(verify(combined).coverage, 100);
    assert.throws(() => verify(combined, { useNawl: false }), /cobertura efectiva 94\.8%/);
    assert.equal(verify("report ".repeat(475) + "unlistedtoken ".repeat(25)).coverage, 95);
    assert.throws(() => verify("report ".repeat(499)), /longitud fuera de rango B2/);
    assert.equal(verify("report ".repeat(900)).totalWords, 900);
    assert.throws(() => verify("report ".repeat(901)), /longitud fuera de rango B2/);
    assert.throws(() => verify(combined, {}, false), /checklist de cierre B2\+/);
    console.log(`  ✅ Soporte B2 verificado: NGSL-GR + NAWL 1.2 (${NAWL_LEMMAS.length} lemas), rango 500–900, cob. >= 95 % y checklist de cierre`);

    const verifyC1 = (text, rules) => verify(text, rules, true, "C1");
    const c1Combined = "report ".repeat(846) + "abdominal ".repeat(54);
    assert.equal(verifyC1(c1Combined).coverage, 100);
    assert.throws(() => verifyC1(c1Combined, { useNawl: false }), /cobertura efectiva 94\.0%/);
    assert.throws(() => verifyC1("report ".repeat(899)), /longitud fuera de rango C1/);
    const notation = '<code class="reading-notation">θ̂ = ((t2 − t1) − (t4 − t3)) / 2</code> ';
    assert.throws(() => verifyC1("report ".repeat(899) + notation), /longitud fuera de rango C1/);
    assert.equal(verifyC1(c1Combined + notation).coverage, 100);
    assert.equal(verifyC1("report ".repeat(1500)).totalWords, 1500);
    assert.throws(() => verifyC1("report ".repeat(1501)), /longitud fuera de rango C1/);
    console.log("  ✅ Soporte C1 verificado: NGSL-GR + NAWL, rango 900–1500 palabras");

    const verifyC2 = (words) => verify("report ".repeat(words), {}, true, "C2");
    assert.throws(() => verifyC2(1499), /longitud fuera de rango C2/);
    assert.equal(verifyC2(1500).totalWords, 1500);
    assert.equal(verifyC2(2500).totalWords, 2500);
    assert.throws(() => verifyC2(2501), /longitud fuera de rango C2/);
    console.log("  ✅ Soporte C2 verificado: rango 1500–2500 palabras");
  }

  // Diagnóstico adaptativo de 4 etapas (ingles/diagnostico.html)
  if (manifest.diagnostic && manifest.diagnostic.file) {
    const diagPath = path.join(REPO_ROOT, manifest.diagnostic.file);
    assert.ok(fs.existsSync(diagPath), `Falta archivo de diagnóstico: ${manifest.diagnostic.file}`);
    const diagHtml = fs.readFileSync(diagPath, "utf8");
    for (const stage of ["a2b1", "a1", "b2", "c1", "c2", "use", "listening"]) {
      assert.match(diagHtml, new RegExp(`data-stage-form="${stage}"`), `Falta etapa ${stage} en ${manifest.diagnostic.file}`);
    }
    const diagQs = [...diagHtml.matchAll(/<fieldset class="quiz-question"[^>]*data-answer="([a-z])"[^>]*>/g)];
    assert.equal(diagQs.length, 30, `Se esperaban 30 preguntas (7 etapas A1–C2 + Uso + Listening) en diagnóstico, encontradas: ${diagQs.length}`);
    console.log("  ✅ Diagnóstico adaptativo multi-destreza: 7 etapas (a2b1/a1/b2/c1/c2/use/listening) · 30 preguntas verificadas");
  }

  // Fuentes reales + NGSL 1.2 en THIRD_PARTY_NOTICES.md
  const notices = fs.readFileSync(path.join(ROOT, "THIRD_PARTY_NOTICES.md"), "utf8");
  const fontFiles = fs.readdirSync(path.join(REPO_ROOT, "assets/fonts")).filter((f) => f.endsWith(".woff2"));
  assert.equal(fontFiles.length, 14, `Se esperaban 14 archivos .woff2 en assets/fonts/, encontrados: ${fontFiles.length}`);
  assert.match(notices, /stix-two-text-latin-\*\.woff2/);
  assert.match(notices, /jetbrains-mono-latin-\*\.woff2/);
  assert.match(notices, /Browne, C\., & Culligan, B\. \(2024\)/);
  assert.match(notices, /NGSL_1\.2_stats\.csv/);
  assert.match(notices, /NGSL-GR_rank\.csv/);
  assert.match(notices, /nawl-1\.2\.json/);
  assert.match(notices, /CC BY-SA 4\.0/);
  console.log("  ✅ THIRD_PARTY_NOTICES.md sincronizado (14 fuentes OFL-1.1 y listas NGSL, NGSL-GR y NAWL CC BY-SA 4.0)");

  // Variables CSS, :focus-visible, prefers-reduced-motion y contraste WCAG AA (>= 4.5:1)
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
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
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
        assert.ok(ratio >= 4.5, `${tf.label} [${theme}] ${pairLabel}: ${ratio.toFixed(2)}:1 < 4.5:1 (${fg} sobre ${bg})`);
      }
    }
  }

  console.log(`  ✅ CSS /ingles/: ${usedVars.size}/${usedVars.size} variables definidas, :focus-visible + reduced-motion y contraste >= 4.5:1 en los 4 temas (temas.css + themes.css)`);
  console.log("\n✅ validate-reading OK.");
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMain) {
  runMain();
}
