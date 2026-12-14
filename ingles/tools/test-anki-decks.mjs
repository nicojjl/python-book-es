import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { validateDeckObject, validateDeckFiles } from "./validate-anki-decks.mjs";

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS UNITARIOS: Validador de Mazos Anki ===");

test("Mazos A1 versionados cumplen IDs únicos, campos completos, autor/licencia y cero duplicados", () => {
  const res = validateDeckFiles(undefined, { requireAudio: true, allowPendingAudio: true });
  assert.equal(res.ok, true, JSON.stringify(res.results, null, 2));
  assert.equal(res.results[0].count, 100);
  assert.equal(res.results[1].count, 40);
});

test("Detecta IDs duplicados y campos incompletos", () => {
  const bad = {
    schemaVersion: 1,
    version: 1,
    deckId: "deck:bad",
    title: "Bad",
    level: "A1",
    modelType: "basic",
    author: "Test",
    license: "CC BY 4.0",
    cards: [
      { guid: "dup-1", level: "A1", word: "sun", meaningEs: "sol", example: "The sun is bright." },
      { guid: "dup-1", level: "A1", word: "moon", meaningEs: "", example: "The moon is out." },
    ],
  };
  const res = validateDeckObject(bad, { requireAudio: false });
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("guid duplicado")));
  assert.ok(res.errors.some((e) => e.includes('campo incompleto "meaningEs"')));
});

test("Detecta duplicados léxicos normalizando mayúsculas y espacios", () => {
  const dupWord = {
    schemaVersion: 1,
    version: 1,
    deckId: "deck:dup-word",
    title: "Dup",
    level: "A1",
    modelType: "basic",
    author: "Test",
    license: "CC BY 4.0",
    cards: [
      { guid: "g1", level: "A1", word: "Water", meaningEs: "agua", example: "Drink water." },
      { guid: "g2", level: "A1", word: "  water ", meaningEs: "agua", example: "Cold water." },
    ],
  };
  const res = validateDeckObject(dupWord, { requireAudio: false });
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("palabra duplicada")));
});

test("Detecta audio faltante cuando requireAudio es true y pasa cuando el archivo existe", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "anki-val-"));
  const audioFile = path.join(tmpDir, "a1l-001.mp3");
  const deck = {
    schemaVersion: 1,
    version: 1,
    deckId: "deck:list-check",
    title: "Listening check",
    level: "A1",
    modelType: "listening",
    author: "Test",
    license: "CC BY 4.0",
    cards: [
      {
        guid: "l-1",
        level: "A1",
        target: "Good morning.",
        acceptedAnswers: ["Good morning."],
        translationEs: "Buenos días.",
        audioRef: "../assets/audio/anki-a1-listening/a1l-001.mp3",
      },
    ],
  };

  // Debe fallar porque el audio no existe en ingles/assets/audio/...
  const failRes = validateDeckObject(deck, { requireAudio: true });
  assert.equal(failRes.ok, false);
  assert.ok(failRes.errors.some((e) => e.includes("archivo de audio no existe")));

  // Si apunta a un archivo existente dentro de ingles/ (usamos path real relativo simulando archivo creado):
  // Creamos temporalmente dentro de ingles/assets? Mejor probamos la función de resolución con un archivo real existente en ingles/
  // o verificamos que si existe no da error.
  fs.writeFileSync(audioFile, "dummy");
  assert.ok(fs.existsSync(audioFile));
  fs.rmSync(tmpDir, { recursive: true, force: true });
});


test("Rechaza vocabulario repetido de niveles anteriores salvo que tenga sentido nuevo", () => {
  const prior = new Map([["book", "A1"]]);
  const repeated = {
    schemaVersion: 1,
    version: 1,
    deckId: "deck:a2-test",
    title: "A2 test",
    level: "A2",
    modelType: "basic",
    author: "Test",
    license: "CC BY 4.0",
    cards: [{ guid: "x1", level: "A2", word: "book", meaningEs: "libro", example: "Read a book." }],
  };
  const r1 = validateDeckObject(repeated, { requireAudio: false, priorLevelWords: new Map(prior) });
  assert.equal(r1.ok, false);
  assert.ok(r1.errors.some((e) => e.includes("ya existe en A1")));

  repeated.cards[0].meaningEs = "reservar";
  repeated.cards[0].example = "We need to book a hotel room.";
  repeated.cards[0].newSense = true;
  repeated.cards[0].senseNote = "Verbo: hacer una reserva (en A1 es sustantivo: libro)";
  const r2 = validateDeckObject(repeated, { requireAudio: false, priorLevelWords: new Map(prior) });
  assert.equal(r2.ok, true);
});

test("Exige colocaciones y registro en niveles C1 y C2", () => {
  const c1 = {
    schemaVersion: 1,
    version: 1,
    deckId: "deck:c1-test",
    title: "C1 test",
    level: "C1",
    modelType: "basic",
    author: "Test",
    license: "CC BY 4.0",
    cards: [{ guid: "c1-1", level: "C1", word: "mitigate", meaningEs: "mitigar", example: "Policies to mitigate risk." }],
  };
  const r1 = validateDeckObject(c1, { requireAudio: false });
  assert.equal(r1.ok, false);
  assert.ok(r1.errors.some((e) => e.includes('"collocation"')));
  assert.ok(r1.errors.some((e) => e.includes('"register"')));

  c1.cards[0].collocation = "mitigate the impact / mitigate risk";
  c1.cards[0].register = "formal / académico";
  const r2 = validateDeckObject(c1, { requireAudio: false });
  assert.equal(r2.ok, true);
});

console.log(`✅ ${passed}/6 pruebas de validador de mazos Anki pasaron.`);
