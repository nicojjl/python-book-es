#!/usr/bin/env node
/**
 * Valida la integridad del banco de certámenes (ingles/js/exam-bank.js)
 * y de las lecturas Parte 5 (ingles/js/exam-reading-part5.js).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const TRANSFORM_RANGES = { B2: [2, 5], C1: [3, 6], C2: [3, 8] };

const normalize = (text) =>
  String(text || "")
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ");

const NUMBER_WORDS = {
  "0": ["zero", "oh"],
  "1": ["one"],
  "2": ["two"],
  "3": ["three"],
  "4": ["four"],
  "5": ["five"],
  "6": ["six"],
  "7": ["seven"],
  "8": ["eight"],
  "9": ["nine"],
  "10": ["ten"],
  "11": ["eleven"],
  "12": ["twelve"],
  "20": ["twenty"],
  "30": ["thirty"],
};

function expandNumericTokens(answer) {
  const norm = normalize(answer).replace(/^£/, "");
  const variants = new Set([norm]);
  if (/^\d{1,2}:00$/.test(norm)) {
    const h = norm.split(":")[0];
    for (const w of NUMBER_WORDS[h] || []) variants.add(w);
  }
  if (norm === "3:30") {
    variants.add("half past three");
    variants.add("three thirty");
  }
  if (norm === "9:20") variants.add("nine twenty");
  for (const [digit, words] of Object.entries(NUMBER_WORDS)) {
    if (norm === digit) words.forEach((w) => variants.add(w));
    for (const w of words) {
      if (norm === w) variants.add(digit);
      if (norm.startsWith(w + " ")) variants.add(digit + norm.slice(w.length));
      if (norm.startsWith(digit + " ")) variants.add(w + norm.slice(digit.length));
    }
  }
  return Array.from(variants);
}

function checkUniqueOptions(options, label) {
  assert.ok(Array.isArray(options) && options.length >= 2, `${label}: debe tener al menos 2 opciones`);
  const seen = new Set();
  for (const opt of options) {
    const key = normalize(opt);
    assert.ok(!seen.has(key), `${label}: opción repetida "${opt}"`);
    seen.add(key);
  }
}

function checkIndex(idx, options, label) {
  assert.ok(
    Number.isInteger(idx) && idx >= 0 && idx < options.length,
    `${label}: índice de respuesta fuera de rango (${idx} de ${options.length})`
  );
}

const sb = { window: {} };
sb.window = sb;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "ingles/js/exam-bank.js"), "utf8"), sb, {
  filename: "ingles/js/exam-bank.js",
});
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "ingles/js/exam-reading-part5.js"), "utf8"), sb, {
  filename: "ingles/js/exam-reading-part5.js",
});

const bank = sb.ReadBookExamBank;
const partFive = sb.ReadBookPartFive;
assert.ok(bank && typeof bank === "object", "Falta window.ReadBookExamBank");
assert.ok(partFive && typeof partFive === "object", "Falta window.ReadBookPartFive");

let totalVersions = 0;
let totalPart5 = 0;

for (const level of LEVELS) {
  const versions = bank[level];
  assert.ok(Array.isArray(versions), `Falta el nivel ${level} en ReadBookExamBank`);
  assert.ok(versions.length >= 3, `${level}: hay menos de 3 versiones (${versions.length})`);

  if (TRANSFORM_RANGES[level]) {
    const p5List = partFive[level];
    assert.ok(Array.isArray(p5List), `Falta Parte 5 para el nivel ${level}`);
    assert.ok(
      p5List.length >= versions.length,
      `${level}: faltan versiones en Parte 5 (${p5List.length} < ${versions.length})`
    );
    p5List.forEach((paper, idx) => {
      const prefix = `Part5 ${level}[${idx}]`;
      assert.ok(Array.isArray(paper.passage) && paper.passage.length > 0, `${prefix}: falta pasaje`);
      assert.ok(Array.isArray(paper.questions) && paper.questions.length > 0, `${prefix}: faltan preguntas`);
      paper.questions.forEach(([q, options, ansIdx], qIdx) => {
        assert.ok(typeof q === "string" && q.trim(), `${prefix} Q${qIdx + 1}: falta enunciado`);
        checkUniqueOptions(options, `${prefix} Q${qIdx + 1}`);
        checkIndex(ansIdx, options, `${prefix} Q${qIdx + 1}`);
      });
      totalPart5++;
    });
  }

  versions.forEach((spec, idx) => {
    const prefix = `${level}[${idx}] (${spec.title || "sin título"})`;
    totalVersions++;

    // Grammar
    const [gSent, gOpts, gIdx] = spec.grammar;
    assert.ok(typeof gSent === "string" && gSent.includes("___"), `${prefix} grammar: falta "___"`);
    checkUniqueOptions(gOpts, `${prefix} grammar`);
    checkIndex(gIdx, gOpts, `${prefix} grammar`);

    // Cloze
    const [cSent, cGap] = spec.cloze;
    assert.ok(typeof cSent === "string" && cSent.includes("___"), `${prefix} cloze: falta "___"`);
    assert.ok(typeof cGap === "string" && cGap.trim().length > 0, `${prefix} cloze: falta respuesta`);

    // Formation (B2-C2)
    if (TRANSFORM_RANGES[level]) {
      assert.ok(Array.isArray(spec.formation), `${prefix}: falta formation`);
      const [fText, fKeyword, fAns] = spec.formation;
      assert.ok(typeof fText === "string" && fText.includes("___"), `${prefix} formation: falta "___"`);
      assert.ok(typeof fKeyword === "string" && fKeyword.trim(), `${prefix} formation: falta palabra clave`);
      assert.ok(typeof fAns === "string" && fAns.trim(), `${prefix} formation: falta respuesta`);

      // Transform (B2-C2)
      assert.ok(Array.isArray(spec.transform), `${prefix}: falta transform`);
      const [tBefore, tKeyword, tAfter, tExpected] = spec.transform;
      assert.ok(typeof tBefore === "string" && tBefore.trim(), `${prefix} transform: falta oración base`);
      assert.ok(typeof tAfter === "string" && tAfter.includes("___"), `${prefix} transform: falta "___"`);
      assert.ok(Array.isArray(tExpected) && tExpected.length > 0, `${prefix} transform: faltan respuestas`);
      const [minW, maxW] = TRANSFORM_RANGES[level];
      const normKey = normalize(tKeyword);
      for (const ans of tExpected) {
        const words = normalize(ans).split(" ");
        assert.ok(
          words.length >= minW && words.length <= maxW,
          `${prefix} transform: respuesta "${ans}" fuera de rango ${minW}–${maxW} palabras (${words.length})`
        );
        assert.ok(
          words.includes(normKey),
          `${prefix} transform: respuesta "${ans}" no contiene la palabra clave "${tKeyword}"`
        );
      }
    }

    // Reading
    const [rPassage, rPrompt, rOpts, rIdx] = spec.read;
    assert.ok(typeof rPassage === "string" && rPassage.trim(), `${prefix} read: falta pasaje`);
    assert.ok(typeof rPrompt === "string" && rPrompt.trim(), `${prefix} read: falta pregunta`);
    checkUniqueOptions(rOpts, `${prefix} read`);
    checkIndex(rIdx, rOpts, `${prefix} read`);

    // Listening
    const [lAudio, lQ, lOpts, lIdx, lDetail, lDetailAns] = spec.listen;
    assert.ok(typeof lAudio === "string" && lAudio.trim(), `${prefix} listen: falta transcripción`);
    assert.ok(typeof lQ === "string" && lQ.trim(), `${prefix} listen: falta pregunta`);
    checkUniqueOptions(lOpts, `${prefix} listen`);
    checkIndex(lIdx, lOpts, `${prefix} listen`);
    assert.ok(typeof lDetail === "string" && lDetail.trim(), `${prefix} listen: falta pregunta de dato`);
    assert.ok(Array.isArray(lDetailAns) && lDetailAns.length > 0, `${prefix} listen: faltan respuestas de dato`);

    const normAudio = normalize(lAudio);
    const hasMatch = lDetailAns.some((ans) =>
      expandNumericTokens(ans).some((variant) => normAudio.includes(variant))
    );
    assert.ok(
      hasMatch,
      `${prefix} listen: ningún dato esperado (${lDetailAns.join(", ")}) aparece en la transcripción`
    );

    // Writing & Speaking
    assert.ok(Array.isArray(spec.write) && spec.write.length >= 2, `${prefix}: faltan tareas de Writing`);
    assert.ok(Array.isArray(spec.speak) && spec.speak.length >= 2, `${prefix}: faltan consignas de Speaking`);
  });
}

console.log(`✅ validate-exams OK (${LEVELS.length} niveles, ${totalVersions} versiones, ${totalPart5} textos Parte 5).`);
