import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const eb = require(path.join(ROOT, "ingles/js/error-bank.js"));
const gm = require(path.join(ROOT, "ingles/js/grammar-matrix.js"));
const st = require(path.join(ROOT, "ingles/js/spanish-traps.js"));
const strat = require(path.join(ROOT, "ingles/js/exam-strategy.js"));
const rg = require(path.join(ROOT, "ingles/js/readiness-gate.js"));

// 23. Banco de errores + FSRS + ejercicio nuevo
assert.equal(eb.classifyItemError({ section: "Use of English", part: "uoe-part4", keyword: "DESPITE" }), "gramatica");
assert.equal(eb.classifyItemError({ section: "Use of English", part: "uoe-part1", typicalError: "Falso amigo" }), "lexico");
assert.equal(eb.classifyItemError({ section: "Reading", typicalError: "Error de inferencia del autor" }), "inferencia");
assert.equal(eb.classifyItemError({ section: "Listening", typicalError: "Distractor por negación" }), "distractor");

const errEntry = {
  id: "test-1",
  level: "B2",
  category: "gramatica",
  prompt: "Despite of the rain",
  expected: ["Despite the rain"],
  typicalError: "No usar 'of' tras 'despite'"
};
const card = eb.createFsrsCardFromError(errEntry, 1000);
assert.equal(card.state, "new");
const fu = eb.generateFollowupExercise(errEntry);
assert.equal(fu.category, "gramatica");
assert.ok(Array.isArray(fu.options) && fu.options.length >= 3);

// 24. Vocabulario ampliado sin duplicados entre niveles
const seenWords = new Set();
for (const lvl of ["a1", "a2", "b1", "b2", "c1", "c2"]) {
  const deck = JSON.parse(fs.readFileSync(path.join(ROOT, `ingles/data/anki-${lvl}-vocab.json`), "utf8"));
  assert.equal(deck.cards.length, 100);
  for (const c of deck.cards) {
    assert.ok(c.collocation && c.phrasalVerb && c.wordFamily && c.sourceList, `Falta enriquecimiento en ${c.guid}`);
    const k = c.word.trim().toLowerCase().replace(/\s+/g, " ");
    if (!(c.newSense === true && c.senseNote)) {
      assert.ok(!seenWords.has(k), `Palabra duplicada entre niveles: ${c.word}`);
      seenWords.add(k);
    }
  }
}

// 25. Ruta de gramática sobre lessons.json + producción activa
const lessons = JSON.parse(fs.readFileSync(path.join(ROOT, "ingles/data/lessons.json"), "utf8"));
const coverage = gm.auditLessonsCoverage(lessons);
for (const lvl of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
  assert.ok(Array.isArray(coverage[lvl]) && coverage[lvl].length >= 3, `Falta matriz en ${lvl}`);
}
const prodOk = gm.checkProduction(gm.MATRIX.B2[2], "Despite the cold weather, we went out.");
assert.equal(prodOk.ok, true);
const prodBad = gm.checkProduction(gm.MATRIX.B2[2], "Although it was cold");
assert.equal(prodBad.ok, false);

// 26. Trampas de hispanohablantes A1-C2
for (const lvl of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
  const t = st.TRAPS_BY_LEVEL[lvl];
  assert.ok(t.falseFriends.length >= 2 && t.calques.length >= 2 && t.sounds.length >= 2, `Trampas incompletas en ${lvl}`);
}

// 27. Estrategia de examen
assert.ok(strat.STRATEGY_LESSONS.length >= 7);
for (const s of strat.STRATEGY_LESSONS) {
  assert.ok(s.partName && s.timeBudget && s.approach.length >= 3 && s.distractors.length >= 2 && s.drill);
}

// 28. Semáforo de preparación
const records = {
  "B2-1": { level: "B2", scope: "full", status: "passed", examConditions: true, listeningContingency: false, skillPcts: { Reading: 75, "Use of English": 72, Listening: 74 } },
  "B2-2": { level: "B2", scope: "full", status: "passed", examConditions: true, listeningContingency: false, skillPcts: { Reading: 80, "Use of English": 75, Listening: 78 } },
};
const pendingHuman = rg.evaluateLevelReadiness("B2", records, { B2: { Writing: false, Speaking: false } });
assert.equal(pendingHuman.color, "amber");
assert.ok(pendingHuman.skillStatus.Writing.label.includes("Sin verificar"));
assert.ok(pendingHuman.skillStatus.Speaking.label.includes("Sin verificar"));

const readyGreen = rg.evaluateLevelReadiness("B2", records, { B2: { Writing: true, Speaking: true } });
assert.equal(readyGreen.color, "green");
assert.equal(readyGreen.statusLabel, "Listo para rendir");

const contingencyNotReady = rg.evaluateLevelReadiness("B2", {
  "B2-1": { ...records["B2-1"], listeningContingency: true },
  "B2-2": records["B2-2"]
}, { B2: { Writing: true, Speaking: true } });
assert.notEqual(contingencyNotReady.color, "green");

console.log("✅ test-fase4 OK (items 23-28 verificados)");
