#!/usr/bin/env node
/**
 * Pruebas unitarias del generador de lexicón de Speaking (tools/build-speaking-lexicon.mjs)
 * y su registro offline en sw.js.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildLexicon, splitSyllablesWithStress, buildSpanishRespelling } from "../../tools/build-speaking-lexicon.mjs";
import { collectMissingByLevel } from "../../tools/speaking-dictionary-words.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function main() {
  const lexiconPath = path.join(ROOT, "ingles/data/speaking-lexicon.json");
  assert.ok(fs.existsSync(lexiconPath), "Debe existir ingles/data/speaking-lexicon.json");

  const diskData = JSON.parse(fs.readFileSync(lexiconPath, "utf8"));
  const builtData = buildLexicon(ROOT);
  assert.deepEqual(diskData, builtData, "speaking-lexicon.json debe coincidir con buildLexicon()");
  assert.ok(diskData.totalWords >= 1500, `Se esperaban >= 1500 palabras, hay ${diskData.totalWords}`);

  // Palabras de speaking.json (vocab)
  assert.equal(diskData.words.hello?.es, "hola");
  assert.equal(diskData.words.hello?.pos, "interj.");
  assert.equal(diskData.words.hello?.ipa, "/həˈloʊ/");
  assert.ok(diskData.words.hello?.respelling.includes("jelóu"));

  assert.equal(diskData.words.name?.es, "nombre");
  assert.equal(diskData.words.name?.syllables, "NAME");
  assert.equal(diskData.words.tomorrow?.syllables, "to-MOR-row");

  // Palabras de lessons.json (glosas)
  assert.ok(diskData.words.library?.es.includes("biblioteca"));
  assert.ok(diskData.words.library?.note.includes("bookshop"));

  // No inventa traducciones para palabras fuera del glosario
  assert.equal(diskData.words.is, undefined, "No debe inventar traducción para 'is'");

  // Helpers fonéticos
  assert.equal(splitSyllablesWithStress("think"), "THINK");
  assert.ok(buildSpanishRespelling("think").includes("lengua entre los dientes"));

  // Registro en sw.js
  const swText = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const dictionaryPath = path.join(ROOT, "ingles/data/speaking-dictionary.json");
  const dictionary = JSON.parse(fs.readFileSync(dictionaryPath, "utf8"));
  assert.equal(dictionary.words.my, "mi; mis");
  assert.match(dictionary.words.students, /^Forma de «student»: estudiante/);
  assert.equal(dictionary.words.hello, undefined);
  assert.ok(fs.statSync(dictionaryPath).size < 90_000, "El diccionario debe ser compacto");
  const missingByLevel = Object.values(collectMissingByLevel());
  const missing = new Set(missingByLevel.flat());
  assert.ok(Object.keys(dictionary.words).every((word) => missing.has(word)));
  for (const words of missingByLevel) {
    assert.ok(words.filter((word) => Object.hasOwn(dictionary.words, word)).length / words.length >= 0.9);
  }
  assert.ok(swText.includes('"ingles/data/speaking-dictionary.json"'));
  assert.ok(
    swText.includes('"ingles/data/speaking-lexicon.json"'),
    "sw.js debe incluir ingles/data/speaking-lexicon.json"
  );

  console.log(`✅ test-speaking-lexicon OK (${diskData.totalWords} palabras + sw.js verificado).`);
}

main();
