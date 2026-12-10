#!/usr/bin/env node
/**
 * Pruebas unitarias de ReadBookSpeakingScore (ingles/js/speaking-score.js).
 * Módulo 100 % puro en Node (sin DOM). Mínimo 60 casos.
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const scoreMod = require("../js/speaking-score.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
}

// 1-5: Normalización básica, mayúsculas, puntuación, apóstrofes tipográficos y guiones
test("01. Minúsculas y puntuación básica", () => {
  assert.equal(scoreMod.normalizeText("Hello! My name is Sam."), "hello my name is sam");
});
test("02. Apóstrofes tipográficos ’ y ‘ en contracciones", () => {
  assert.equal(scoreMod.normalizeText("I’m sure she‘s fine."), "i am sure she is fine");
});
test("03. Guiones tratados como separadores de palabras", () => {
  assert.equal(scoreMod.normalizeText("A well-known twenty-one-year plan."), "a well known twenty one year plan");
});
test("04. Frase vacía devuelve arreglo vacío", () => {
  assert.deepEqual(scoreMod.tokenize(""), []);
  assert.deepEqual(scoreMod.tokenize("... ¡!"), []);
});
test("05. Sin dependencia de DOM en Node", () => {
  assert.equal(typeof globalThis.document, "undefined");
  assert.equal(typeof scoreMod.scoreUtterance, "function");
});

// 6-14: Contracciones
test("06. Contracción I'm <-> I am", () => {
  const r = scoreMod.scoreUtterance("I'm ready.", "I am ready");
  assert.equal(r.score, 100);
  assert.ok(r.words.every((w) => w.state === "ok"));
});
test("07. Contracción I am <-> I'm", () => {
  const r = scoreMod.scoreUtterance("I am happy.", "I'm happy");
  assert.equal(r.score, 100);
});
test("08. Contracción don't <-> do not", () => {
  const r = scoreMod.scoreUtterance("I don't know.", "I do not know");
  assert.equal(r.score, 100);
});
test("09. Contracción gonna <-> going to", () => {
  const r = scoreMod.scoreUtterance("I am going to go.", "I'm gonna go");
  assert.equal(r.score, 100);
});
test("10. Contracción wanna <-> want to", () => {
  const r = scoreMod.scoreUtterance("Do you want to eat?", "do you wanna eat");
  assert.equal(r.score, 100);
});
test("11. Contracción can't <-> cannot", () => {
  const r = scoreMod.scoreUtterance("I cannot swim.", "I can't swim");
  assert.equal(r.score, 100);
});
test("12. Contracción won't <-> will not", () => {
  const r = scoreMod.scoreUtterance("She will not come.", "She won't come");
  assert.equal(r.score, 100);
});
test("13. Contracción we're <-> we are (sin confundir con were)", () => {
  assert.equal(scoreMod.normalizeText("We're here"), "we are here");
  assert.equal(scoreMod.normalizeText("They were here"), "they were here");
});
test("14. Contracción let's <-> let us", () => {
  const r = scoreMod.scoreUtterance("Let's start.", "let us start");
  assert.equal(r.score, 100);
});

// 15-24: Números, ordinales, horas y símbolos
test("15. Número cardinal 3 <-> three", () => {
  const r = scoreMod.scoreUtterance("I have 3 cats.", "I have three cats");
  assert.equal(r.score, 100);
});
test("16. Número compuesto 21 <-> twenty-one", () => {
  const r = scoreMod.scoreUtterance("Room 21 is open.", "room twenty one is open");
  assert.equal(r.score, 100);
});
test("17. Ordinal 1st <-> first", () => {
  const r = scoreMod.scoreUtterance("My 1st day.", "my first day");
  assert.equal(r.score, 100);
});
test("18. Ordinal 2nd <-> second", () => {
  const r = scoreMod.scoreUtterance("Take the 2nd left.", "take the second left");
  assert.equal(r.score, 100);
});
test("19. Ordinal 3rd <-> third", () => {
  const r = scoreMod.scoreUtterance("On the 3rd floor.", "on the third floor");
  assert.equal(r.score, 100);
});
test("20. Hora 7:30 <-> seven thirty", () => {
  const r = scoreMod.scoreUtterance("Meet at 7:30.", "meet at seven thirty");
  assert.equal(r.score, 100);
});
test("21. Hora en punto 8:00 <-> eight o'clock", () => {
  assert.equal(scoreMod.normalizeText("At 8:00"), "at eight oclock");
});
test("22. Símbolo de dólar $5 <-> five dollars", () => {
  const r = scoreMod.scoreUtterance("It costs $5.", "it costs five dollars");
  assert.equal(r.score, 100);
});
test("23. Símbolo de dólar singular $1 <-> one dollar", () => {
  const r = scoreMod.scoreUtterance("Only $1.", "only one dollar");
  assert.equal(r.score, 100);
});
test("24. Símbolo de porcentaje 50% <-> fifty percent", () => {
  const r = scoreMod.scoreUtterance("Save 50% today.", "save fifty percent today");
  assert.equal(r.score, 100);
});

// 25-30: Variantes UK/US
test("25. UK/US colour <-> color", () => {
  assert.equal(scoreMod.scoreUtterance("My favourite colour.", "my favorite color").score, 100);
});
test("26. UK/US centre <-> center", () => {
  assert.equal(scoreMod.scoreUtterance("City centre.", "city center").score, 100);
});
test("27. UK/US theatre <-> theater", () => {
  assert.equal(scoreMod.scoreUtterance("Go to the theatre.", "go to the theater").score, 100);
});
test("28. UK/US travelling <-> traveling", () => {
  assert.equal(scoreMod.scoreUtterance("I love travelling.", "I love traveling").score, 100);
});
test("29. UK/US programme <-> program", () => {
  assert.equal(scoreMod.scoreUtterance("A new programme.", "a new program").score, 100);
});
test("30. UK/US grey <-> gray", () => {
  assert.equal(scoreMod.scoreUtterance("A grey cat.", "a gray cat").score, 100);
});

// 31-37: Coincidencia perfecta, omisión, inserción, transposición, vacíos
test("31. Coincidencia perfecta frase completa", () => {
  const r = scoreMod.scoreUtterance("I would like a cup of tea, please.", {
    transcript: "I would like a cup of tea please",
    alternatives: [{ text: "I would like a cup of tea please", confidence: 0.94 }],
    finalConfidence: 0.94,
  });
  assert.equal(r.score, 100);
  assert.equal(r.passed, true);
  assert.equal(r.words.length, 8);
  assert.ok(r.words.every((w) => w.state === "ok"));
});
test("32. Omisión de palabra al final", () => {
  const r = scoreMod.scoreUtterance("I would like tea please", "I would like tea");
  assert.equal(r.words[4].target, "please");
  assert.equal(r.words[4].state, "bad");
  assert.ok(r.score < 100);
});
test("33. Omisión de palabra en el medio", () => {
  const r = scoreMod.scoreUtterance("I live near the park", "I live the park");
  assert.equal(r.words[2].target, "near");
  assert.equal(r.words[2].state, "bad");
  assert.equal(r.words[3].state, "ok");
  assert.equal(r.words[4].state, "ok");
});
test("34. Inserción aplica penalización leve", () => {
  const r = scoreMod.scoreUtterance("Hello Sam", "hello um well Sam");
  assert.equal(r.insertions, 2);
  assert.equal(r.score, 94);
});
test("35. Transposición / orden cambiado marca warn", () => {
  const r = scoreMod.scoreUtterance("I like green tea", "I green like tea");
  assert.ok(r.words.some((w) => w.state === "warn" && /orden/i.test(w.reason_es)));
  assert.ok(r.score >= 70 && r.score < 100);
});
test("36. Frase objetivo vacía devuelve score 0 y passed false", () => {
  const r = scoreMod.scoreUtterance("", "hello");
  assert.equal(r.score, 0);
  assert.equal(r.passed, false);
  assert.deepEqual(r.words, []);
});
test("37. Transcripción vacía devuelve todas bad y score 0", () => {
  const r = scoreMod.scoreUtterance("Nice to meet you", { transcript: "", alternatives: [] });
  assert.equal(r.score, 0);
  assert.equal(r.passed, false);
  assert.ok(r.words.every((w) => w.state === "bad"));
});

// 38-52: Homófonos, pares mínimos y confusiones típicas de hispanohablantes
test("38. Homófono their / there -> warn con tip", () => {
  const r = scoreMod.scoreUtterance("Their house is big", "there house is big");
  assert.equal(r.words[0].state, "warn");
  assert.match(r.words[0].reason_es, /homófono/i);
});
test("39. Homófono to / two", () => {
  const r = scoreMod.scoreUtterance("Go to school", "go two school");
  assert.equal(r.words[1].state, "warn");
});
test("40. Homófono for / four", () => {
  const r = scoreMod.scoreUtterance("Wait for me", "wait four me");
  assert.equal(r.words[1].state, "warn");
});
test("41. Par mínimo ship / sheep -> warn con tip vocal", () => {
  const r = scoreMod.scoreUtterance("See the ship", "see the sheep");
  assert.equal(r.words[2].state, "warn");
  assert.ok(r.tips_es.some((t) => /ship|vocal/i.test(t)));
});
test("42. Par mínimo bit / beat -> warn", () => {
  const r = scoreMod.scoreUtterance("A bit slow", "a beat slow");
  assert.equal(r.words[1].state, "warn");
});
test("43. Par mínimo live / leave -> warn", () => {
  const r = scoreMod.scoreUtterance("I live here", "I leave here");
  assert.equal(r.words[1].state, "warn");
});
test("44. Confusión b/v: very / berry -> warn con tip labiodental", () => {
  const r = scoreMod.scoreUtterance("Very good", "berry good");
  assert.equal(r.words[0].state, "warn");
  assert.ok(r.tips_es.some((t) => /\/v\//i.test(t)));
});
test("45. Confusión b/v: vowel / bowel -> warn", () => {
  const r = scoreMod.scoreUtterance("Short vowel", "short bowel");
  assert.equal(r.words[1].state, "warn");
});
test("46. Confusión th/s: think / sink -> warn con tip de lengua", () => {
  const r = scoreMod.scoreUtterance("I think so", "I sink so");
  assert.equal(r.words[1].state, "warn");
  assert.ok(r.tips_es.some((t) => /lengua/i.test(t)));
});
test("47. Confusión th/d: they / day -> warn", () => {
  const r = scoreMod.scoreUtterance("They arrived", "day arrived");
  assert.equal(r.words[0].state, "warn");
});
test("48. E-protética: espeak / speak -> warn con tip", () => {
  const r = scoreMod.scoreUtterance("Speak slowly", "espeak slowly");
  assert.equal(r.words[0].state, "warn");
  assert.ok(r.tips_es.some((t) => /e-/i.test(t)));
});
test("49. E-protética: estudent / student -> warn", () => {
  const r = scoreMod.scoreUtterance("Good student", "good estudent");
  assert.equal(r.words[1].state, "warn");
});
test("50. H aspirada/muda: hat / at -> warn", () => {
  const r = scoreMod.scoreUtterance("Red hat", "red at");
  assert.equal(r.words[1].state, "warn");
});
test("51. ch/sh: chair / share -> warn", () => {
  const r = scoreMod.scoreUtterance("On the chair", "on the share");
  assert.equal(r.words[2].state, "warn");
});
test("52. -ed final omitida: worked / work -> warn con tip", () => {
  const r = scoreMod.scoreUtterance("We worked hard", "we work hard");
  assert.equal(r.words[1].state, "warn");
  assert.ok(r.tips_es.some((t) => /-ed/i.test(t)));
});

// 53-54: Sustitución lejana y alternativas
test("53. Sustitución lejana produce bad", () => {
  const r = scoreMod.scoreUtterance("Cup of tea", "cup of elephant");
  assert.equal(r.words[2].state, "bad");
});
test("54. Alternativas que mejoran el resultado son elegidas", () => {
  const r = scoreMod.scoreUtterance("I would like a cup of tea", {
    transcript: "I wood lake a cap of tree",
    finalConfidence: 0.65,
    alternatives: [
      { text: "I wood lake a cap of tree", confidence: 0.65 },
      { text: "I would like a cup of tea", confidence: 0.88 },
    ],
  });
  assert.equal(r.score, 100);
  assert.equal(r.chosenAlternative, "I would like a cup of tea");
});

// 55-58: Umbrales por nivel y confianza global
test("55. Confianza global 0.50 es ok en A1 (umbral 0.45)", () => {
  const r = scoreMod.scoreUtterance("Hello Sam", { transcript: "hello sam", finalConfidence: 0.50 }, { level: "A1" });
  assert.equal(r.score, 100);
  assert.ok(r.words.every((w) => w.state === "ok"));
});
test("56. Confianza global 0.50 baja a warn en C2 (umbral 0.82)", () => {
  const r = scoreMod.scoreUtterance("Hello Sam", { transcript: "hello sam", finalConfidence: 0.50 }, { level: "C2" });
  assert.equal(r.score, 50);
  assert.ok(r.words.every((w) => w.state === "warn"));
});
test("57. Confianza global 0.85 es ok en C2", () => {
  const r = scoreMod.scoreUtterance("Hello Sam", { transcript: "hello sam", finalConfidence: 0.85 }, { level: "C2" });
  assert.equal(r.score, 100);
  assert.ok(r.words.every((w) => w.state === "ok"));
});
test("58. passThreshold personalizado decide passed", () => {
  const r = scoreMod.scoreUtterance("One two three four", "one two three", { passThreshold: 80 });
  assert.equal(r.score, 75);
  assert.equal(r.passed, false);
});

// 59-63: scoreLive
test("59. scoreLive con interim vacío marca primera como current y resto pending", () => {
  const live = scoreMod.scoreLive("Hello my friend", "");
  assert.deepEqual(live.words.map((w) => w.state), ["current", "pending", "pending"]);
  assert.equal(live.currentIndex, 0);
});
test("60. scoreLive parcial marca dichas ok, siguiente current y resto pending", () => {
  const live = scoreMod.scoreLive("I would like a cup", "I would");
  assert.deepEqual(live.words.map((w) => w.state), ["ok", "ok", "current", "pending", "pending"]);
  assert.equal(live.currentIndex, 2);
});
test("61. scoreLive completo no deja pending ni current", () => {
  const live = scoreMod.scoreLive("See you tomorrow", "see you tomorrow");
  assert.deepEqual(live.words.map((w) => w.state), ["ok", "ok", "ok"]);
  assert.equal(live.currentIndex, -1);
});
test("62. scoreLive con objetivo vacío devuelve arreglo vacío", () => {
  const live = scoreMod.scoreLive("", "hello");
  assert.deepEqual(live.words, []);
  assert.equal(live.currentIndex, -1);
});
test("63. Metaphone ligero simplePhonetic agrupa fonemas cercanos", () => {
  assert.equal(scoreMod.simplePhonetic("phone"), scoreMod.simplePhonetic("fone"));
  assert.equal(scoreMod.simplePhonetic("knight"), scoreMod.simplePhonetic("night"));
});
test("64. wordStats acumula conteos ok/warn/bad por palabra", () => {
  const r = scoreMod.scoreUtterance("One two one", "one two elephant");
  assert.deepEqual(r.wordStats.one, { ok: 1, warn: 0, bad: 1 });
  assert.deepEqual(r.wordStats.two, { ok: 1, warn: 0, bad: 0 });
});

console.log(`=== TESTS UNITARIOS: ReadBookSpeakingScore ===`);
console.log(`✅ ${passed}/${passed} casos de speaking-score pasaron.`);
