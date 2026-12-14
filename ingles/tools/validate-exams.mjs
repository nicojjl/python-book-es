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
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "ingles/js/exam-listening.js"), "utf8"), sb, {
  filename: "ingles/js/exam-listening.js",
});
const a2FullPath = path.join(ROOT, "ingles/js/exam-a2-full.js");
if (fs.existsSync(a2FullPath)) {
  vm.runInNewContext(fs.readFileSync(a2FullPath, "utf8"), sb, {
    filename: "ingles/js/exam-a2-full.js",
  });
}
const extPath = path.join(ROOT, "ingles/js/exam-extended-reading.js");
if (fs.existsSync(extPath)) {
  vm.runInNewContext(fs.readFileSync(extPath, "utf8"), sb, {
    filename: "ingles/js/exam-extended-reading.js",
  });
}

const bank = sb.ReadBookExamBank;
const partFive = sb.ReadBookPartFive;
const listenBank = sb.ReadBookExamListening;
assert.ok(bank && typeof bank === "object", "Falta window.ReadBookExamBank");
assert.ok(partFive && typeof partFive === "object", "Falta window.ReadBookPartFive");
assert.ok(listenBank && typeof listenBank === "object", "Falta window.ReadBookExamListening");


const examSpecs = JSON.parse(fs.readFileSync(path.join(ROOT, "ingles/data/exam-specs.json"), "utf8"));
assert.equal(examSpecs.schemaVersion, 1, "exam-specs.json: schemaVersion debe ser 1");
assert.ok(examSpecs.levels && typeof examSpecs.levels === "object", "exam-specs.json: falta levels");
for (const level of LEVELS) {
  const lvlSpec = examSpecs.levels[level];
  assert.ok(lvlSpec && lvlSpec.papers, `exam-specs.json: falta nivel ${level}`);
  for (const [paperKey, paper] of Object.entries(lvlSpec.papers)) {
    assert.ok(Array.isArray(paper.parts) && paper.parts.length === paper.partsCount,
      `exam-specs.json ${level}.${paperKey}: parts.length debe coincidir con partsCount`);
    if (typeof paper.itemsCount === "number") {
      const sumItems = paper.parts.reduce((acc, p) => acc + (typeof p.items === "number" ? p.items : 0), 0);
      assert.equal(sumItems, paper.itemsCount,
        `exam-specs.json ${level}.${paperKey}: suma de ítems (${sumItems}) != itemsCount (${paper.itemsCount})`);
    }
  }
}

const workspaceJs = fs.readFileSync(path.join(ROOT, "ingles/js/exam-workspace.js"), "utf8");
assert.match(workspaceJs, /Práctica abreviada/, "exam-workspace.js debe etiquetar las versiones actuales como 'Práctica abreviada'");
assert.match(workspaceJs, /práctica abreviada/, "exam-workspace.js debe etiquetar las versiones actuales como 'práctica abreviada'");

function countPaperItems(level, spec, extList, listenList, idx) {
  // Calcula ítems reales disponibles por destreza para validar simulacros "completo"
  const ext = Array.isArray(extList) ? extList[idx] : null;
  const lis = Array.isArray(listenList) ? listenList[idx] : null;
  const counts = {
    reading: 0,
    reading_and_use_of_english: 0,
    reading_and_writing: 0,
    listening: 0,
    writing: Array.isArray(spec.write) ? spec.write.length : 0,
    speaking: Array.isArray(spec.speak) ? spec.speak.length : 0,
  };
  if (ext) {
    const rParts = [ext.part1?.items, ext.part2?.items, ext.part3?.items, ext.part4?.items, ext.part5?.questions, ext.part6?.items, ext.part7?.items, ext.part8?.items]
      .filter(Array.isArray)
      .reduce((a, b) => a + b.length, 0);
    counts.reading_and_use_of_english = rParts;
    counts.reading = rParts;
  } else {
    counts.reading = (spec.grammar ? 1 : 0) + (spec.cloze ? 1 : 0) + (spec.read ? 1 : 0);
    counts.reading_and_writing = counts.reading + counts.writing;
  }
  if (lis) {
    const lEx = Array.isArray(lis.extracts) ? lis.extracts.length : 0;
    const lParts = ["monologue", "dialogue", "interview"]
      .reduce((a, k) => a + (Array.isArray(lis[k]?.questions) ? lis[k].questions.length : 0), 0);
    counts.listening = lEx + lParts;
  } else if (spec.listen) {
    counts.listening = 2;
  }
  return counts;
}

function validateFullExamAgainstSpec(level, spec, idx, extList, listenList) {
  const isMarkedFull = spec.scope === "full" || spec.isFullExam === true ||
    (/\bcompleto\b/i.test(String(spec.title || "")) && !/abreviad/i.test(String(spec.title || "")));
  if (!isMarkedFull) {
    assert.ok(spec.scope !== "full", `${level}[${idx}]: versión abreviada no debe tener scope='full'`);
    return;
  }
  const lvlSpec = examSpecs.levels[level];
  const actual = countPaperItems(level, spec, extList, listenList, idx);
  for (const [paperKey, paperSpec] of Object.entries(lvlSpec.papers)) {
    if (typeof paperSpec.itemsCount === "number") {
      const got = actual[paperKey] ?? 0;
      assert.ok(
        got >= paperSpec.itemsCount,
        `Simulacro completo ${level}[${idx}] (${spec.title}): ${paperKey} tiene ${got} ítems, pero exam-specs.json exige ${paperSpec.itemsCount} (${paperSpec.partsCount} partes)`
      );
    }
  }
}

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


  // Validar banco multiparte de Listening
  const lVersions = listenBank[level];
  assert.ok(Array.isArray(lVersions) && lVersions.length >= versions.length, `${level}: faltan versiones en ReadBookExamListening`);
  lVersions.forEach((lv, lIdx) => {
    const lp = `Listening ${level}[${lIdx}]`;
    assert.ok(Array.isArray(lv.extracts) && lv.extracts.length >= 2, `${lp}: faltan extractos Parte 1`);
    lv.extracts.forEach((exItem, ei) => {
      assert.ok(Array.isArray(exItem.turns) && exItem.turns.length >= 1, `${lp} P1[${ei}]: faltan turnos`);
      const joined = exItem.turns.map((t) => t.text).join(" ");
      checkUniqueOptions(exItem.options, `${lp} P1[${ei}]`);
      checkIndex(exItem.correct, exItem.options, `${lp} P1[${ei}]`);
      assert.ok(typeof exItem.evidence === "string" && joined.includes(exItem.evidence), `${lp} P1[${ei}]: evidencia no aparece en turns`);
      assert.ok(typeof exItem.typicalError === "string" && exItem.typicalError.trim(), `${lp} P1[${ei}]: falta typicalError`);
    });
    for (const partKey of ["monologue", "dialogue", "interview"]) {
      const part = lv[partKey];
      assert.ok(part && Array.isArray(part.turns) && part.turns.length >= 1, `${lp} ${partKey}: faltan turnos`);
      assert.ok(Array.isArray(part.questions) && part.questions.length >= 2, `${lp} ${partKey}: faltan preguntas`);
      const joined = part.turns.map((t) => t.text).join(" ");
      const normJoined = normalize(joined);
      part.questions.forEach((q, qi) => {
        assert.ok(typeof q.prompt === "string" && q.prompt.trim(), `${lp} ${partKey} Q${qi + 1}: falta prompt`);
        assert.ok(typeof q.evidence === "string" && joined.includes(q.evidence), `${lp} ${partKey} Q${qi + 1}: evidencia no aparece en turns`);
        assert.ok(typeof q.typicalError === "string" && q.typicalError.trim(), `${lp} ${partKey} Q${qi + 1}: falta typicalError`);
        if (q.type === "mc") {
          checkUniqueOptions(q.options, `${lp} ${partKey} Q${qi + 1}`);
          checkIndex(q.correct, q.options, `${lp} ${partKey} Q${qi + 1}`);
        } else {
          assert.ok(Array.isArray(q.expected) && q.expected.length > 0, `${lp} ${partKey} Q${qi + 1}: faltan expected`);
          const foundAns = q.expected.some((ans) => expandNumericTokens(ans).some((v) => normJoined.includes(v)));
          assert.ok(foundAns, `${lp} ${partKey} Q${qi + 1}: respuesta esperada no aparece en turns`);
        }
      });
    }
  });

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

    validateFullExamAgainstSpec(level, spec, idx, sb.ReadBookExtendedReading?.[level], lVersions);
  });
}

let totalExtended = 0;
const extBank = sb.ReadBookExtendedReading;
if (extBank) {
  for (const level of ["B2", "C1", "C2"]) {
    const list = extBank[level];
    if (!Array.isArray(list)) continue;
    list.forEach((ext, idx) => {
      const ep = `ExtendedReading ${level}[${idx}]`;
      assert.ok(ext.part1 && ext.part1.items.length === 8, `${ep} Part 1 debe tener 8 ítems`);
      ext.part1.items.forEach((it, i) => {
        checkUniqueOptions(it.options, `${ep} P1[${i}]`);
        checkIndex(it.correct, it.options, `${ep} P1[${i}]`);
      });
      assert.ok(ext.part2 && ext.part2.items.length === 8, `${ep} Part 2 debe tener 8 ítems`);
      ext.part2.items.forEach((it, i) => assert.ok(Array.isArray(it.expected) && it.expected.length > 0, `${ep} P2[${i}] falta expected`));
      assert.ok(ext.part3 && ext.part3.items.length === 8, `${ep} Part 3 debe tener 8 ítems`);
      ext.part3.items.forEach((it, i) => assert.ok(it.keyword && Array.isArray(it.expected) && it.expected.length > 0, `${ep} P3[${i}] incompleto`));
      assert.ok(ext.part4 && ext.part4.items.length === 6, `${ep} Part 4 debe tener 6 ítems`);
      ext.part4.items.forEach((it, i) => {
        const [minW, maxW] = TRANSFORM_RANGES[level];
        for (const ans of it.expected) {
          const w = normalize(ans).split(" ");
          assert.ok(w.length >= minW && w.length <= maxW, `${ep} P4[${i}] "${ans}" fuera de rango ${minW}-${maxW}`);
          assert.ok(w.includes(normalize(it.keyword)), `${ep} P4[${i}] falta clave ${it.keyword}`);
        }
      });
      assert.ok(ext.part5 && ext.part5.questions.length === 6, `${ep} Part 5 debe tener 6 ítems`);
      ext.part5.questions.forEach(([q, opts, corr], i) => {
        assert.ok(q && q.trim(), `${ep} P5[${i}] falta pregunta`);
        checkUniqueOptions(opts, `${ep} P5[${i}]`);
        checkIndex(corr, opts, `${ep} P5[${i}]`);
      });
      assert.ok(ext.part6 && ext.part6.items.length === 6 && ext.part6.pool.length === 7, `${ep} Part 6 debe tener 6 huecos y 7 párrafos`);
      const poolSet = new Set(ext.part6.pool.map(x => x.label));
      ext.part6.items.forEach((it, i) => assert.ok(poolSet.has(it.expected), `${ep} P6[${i}] etiqueta inválida ${it.expected}`));
      assert.ok(ext.part7 && ext.part7.items.length === 10 && ext.part7.texts.length >= 4, `${ep} Part 7 debe tener 10 ítems y >=4 textos`);
      const textSet = new Set(ext.part7.texts.map(x => x.label));
      ext.part7.items.forEach((it, i) => assert.ok(textSet.has(it.expected), `${ep} P7[${i}] etiqueta inválida ${it.expected}`));
      totalExtended++;
    });
  }
}

const fullExams = sb.ReadBookFullExams || {};
for (const [lvl, fullSpec] of Object.entries(fullExams)) {
  const lvlSpec = examSpecs.levels[lvl];
  assert.ok(lvlSpec, `FullExam ${lvl}: falta en exam-specs.json`);
  const rw = fullSpec.readingAndWriting;
  if (rw && lvlSpec.papers.reading_and_writing) {
    const rwCount = (rw.part1?.items?.length || 0)
      + (rw.part2?.items?.length || 0)
      + (rw.part3?.questions?.length || 0)
      + (rw.part4?.items?.length || 0)
      + (rw.part5?.items?.length || 0)
      + (rw.part6 ? 1 : 0)
      + (rw.part7 ? 1 : 0);
    assert.equal(rwCount, lvlSpec.papers.reading_and_writing.itemsCount,
      `FullExam ${lvl} reading_and_writing: ${rwCount} != ${lvlSpec.papers.reading_and_writing.itemsCount}`);
    rw.part1.items.forEach((it, i) => {
      checkUniqueOptions(it.options, `FullExam ${lvl} RW P1[${i}]`);
      checkIndex(it.correct, it.options, `FullExam ${lvl} RW P1[${i}]`);
    });
    const p2Set = new Set(rw.part2.texts.map(t => t.label));
    rw.part2.items.forEach((it, i) => assert.ok(p2Set.has(it.expected), `FullExam ${lvl} RW P2[${i}] inválido`));
    rw.part3.questions.forEach(([q, opts, corr], i) => {
      assert.ok(q && q.trim(), `FullExam ${lvl} RW P3[${i}] falta pregunta`);
      checkUniqueOptions(opts, `FullExam ${lvl} RW P3[${i}]`);
      checkIndex(corr, opts, `FullExam ${lvl} RW P3[${i}]`);
    });
    rw.part4.items.forEach((it, i) => {
      checkUniqueOptions(it.options, `FullExam ${lvl} RW P4[${i}]`);
      checkIndex(it.correct, it.options, `FullExam ${lvl} RW P4[${i}]`);
    });
    rw.part5.items.forEach((it, i) => assert.ok(Array.isArray(it.expected) && it.expected.length > 0, `FullExam ${lvl} RW P5[${i}]`));
    assert.ok(Array.isArray(rw.part7.pictures) && rw.part7.pictures.length === 3, `FullExam ${lvl} RW P7 debe tener 3 viñetas`);
  }
  const lis = fullSpec.listening;
  if (lis && lvlSpec.papers.listening) {
    const lCount = (lis.part1?.items?.length || 0)
      + (lis.part2?.questions?.length || 0)
      + (lis.part3?.questions?.length || 0)
      + (lis.part4?.items?.length || 0)
      + (lis.part5?.items?.length || 0);
    assert.equal(lCount, lvlSpec.papers.listening.itemsCount,
      `FullExam ${lvl} listening: ${lCount} != ${lvlSpec.papers.listening.itemsCount}`);
    for (const pk of ["part1", "part4"]) {
      lis[pk].items.forEach((it, i) => {
        const joined = it.turns.map(t => t.text).join(" ");
        checkUniqueOptions(it.options, `FullExam ${lvl} L ${pk}[${i}]`);
        checkIndex(it.correct, it.options, `FullExam ${lvl} L ${pk}[${i}]`);
        assert.ok(joined.includes(it.evidence), `FullExam ${lvl} L ${pk}[${i}] evidencia ausente`);
      });
    }
    const p2Joined = normalize(lis.part2.turns.map(t => t.text).join(" "));
    lis.part2.questions.forEach((q, i) => {
      assert.ok(q.expected.some(ans => expandNumericTokens(ans).some(v => p2Joined.includes(v))),
        `FullExam ${lvl} L part2[${i}] respuesta ausente en turns`);
    });
    lis.part3.questions.forEach((q, i) => {
      checkUniqueOptions(q.options, `FullExam ${lvl} L part3[${i}]`);
      checkIndex(q.correct, q.options, `FullExam ${lvl} L part3[${i}]`);
    });
    const p5Set = new Set(lis.part5.options.map(o => o.label));
    lis.part5.items.forEach((it, i) => assert.ok(p5Set.has(it.expected), `FullExam ${lvl} L part5[${i}] etiqueta inválida`));
  }
  if (fullSpec.speaking && lvlSpec.papers.speaking) {
    assert.equal(fullSpec.speaking.parts.length, lvlSpec.papers.speaking.partsCount,
      `FullExam ${lvl} speaking: partes != ${lvlSpec.papers.speaking.partsCount}`);
  }
}

console.log(`✅ validate-exams OK (${LEVELS.length} niveles, ${totalVersions} versiones, ${totalPart5} textos Parte 5, ${totalExtended} extendidas).`);
