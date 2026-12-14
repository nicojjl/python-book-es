#!/usr/bin/env node
/**
 * Pruebas de seguridad, saneamiento HTML/CSS y límites anti-ZIP bomb (Fase 5).
 * Cubre: script incrustado, onerror, iframe, URL externa, ruta ../ y ZIP bomba.
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const fflate = require("../js/vendor/fflate.umd.js");
const initSqlJs = require("../js/vendor/sql-wasm.js");
const ankiSanitizer = require("../js/anki-sanitizer.js");
const ankiApkg = require("../js/anki-apkg.js");

const SQL = await initSqlJs();

async function buildMaliciousApkg({ frontHtml, backHtml, extraFiles = {} }) {
  const db = new SQL.Database();
  db.run(`
    CREATE TABLE col (id INTEGER PRIMARY KEY, decks TEXT, models TEXT);
    CREATE TABLE notes (id INTEGER PRIMARY KEY, guid TEXT, mid INTEGER, tags TEXT, flds TEXT);
    CREATE TABLE cards (id INTEGER PRIMARY KEY, nid INTEGER, did INTEGER, ord INTEGER);
  `);
  const decks = { "1": { id: 1, name: "Mazo No Confiable" } };
  const models = {
    "1": {
      id: 1,
      name: "Básico",
      type: 0,
      flds: [{ name: "Front", ord: 0 }, { name: "Back", ord: 1 }],
      tmpls: [{ name: "Card 1", ord: 0, qfmt: "{{Front}}", afmt: "{{FrontSide}}<hr>{{Back}}" }],
    },
  };
  db.run("INSERT INTO col VALUES (1, ?, ?)", [JSON.stringify(decks), JSON.stringify(models)]);
  db.run("INSERT INTO notes VALUES (1, 'sec-guid-1', 1, 'sec', ?)", [`${frontHtml}\x1f${backHtml}`]);
  db.run("INSERT INTO cards VALUES (1, 1, 1, 0)");
  const sqliteBytes = db.export();
  db.close();

  return fflate.zipSync({
    "collection.anki21": sqliteBytes,
    "media": new TextEncoder().encode(JSON.stringify({ "0": "ok.png" })),
    "0": new Uint8Array([0x89, 0x50, 0x4e, 0x47]),
    ...extraFiles,
  });
}

console.log("=== TESTS DE SEGURIDAD ANKI (FASE 5) ===");

// 1. Script incrustado, iframe, svg y eventos onerror en HTML y .apkg
{
  const evilFront =
    'Hola <script>alert("xss")</script>' +
    '<iframe src="https://evil.example/frame"></iframe>' +
    '<svg onload="alert(1)"><circle /></svg>' +
    '<img src="x" onerror="alert(2)">' +
    '<img src="ok.png" onerror="alert(3)">' +
    '<b onclick="alert(4)">seguro</b>';
  const evilBack =
    '<a href="javascript:alert(5)">enlace</a>' +
    '<div style="color: red; background-image: url(https://evil.example/bg.png)">texto</div>';

  const zipBytes = await buildMaliciousApkg({ frontHtml: evilFront, backHtml: evilBack });
  const parsed = await ankiApkg.parseApkg(zipBytes, {
    fileName: "evil.apkg",
    sqlJs: () => Promise.resolve(SQL),
  });

  const card = parsed.cards[0];
  assert.ok(!/<\s*script/i.test(card.front), "No debe quedar <script>");
  assert.ok(!/<\s*iframe/i.test(card.front), "No debe quedar <iframe>");
  assert.ok(!/<\s*svg/i.test(card.front), "No debe quedar <svg>");
  assert.ok(!/onerror|onclick|onload/i.test(card.front), "No deben quedar eventos on*");
  assert.ok(card.front.includes("<b>seguro</b>"), "Debe conservar texto y formato seguro");
  assert.ok(card.front.includes("data-anki-media="), "Debe conservar imagen local válida sin onerror");
  assert.ok(!/javascript:/i.test(card.back), "No debe quedar javascript:");
  assert.ok(!/https?:\/\//i.test(card.back), "No deben quedar URLs remotas");
  assert.ok(!/url\(/i.test(card.back), "No debe quedar CSS url()");
  assert.ok(card.back.includes("color: red"), "Debe conservar propiedades CSS seguras");
  console.log("  ✅ Bloqueo de <script>, <iframe>, <svg>, onerror/onclick y saneamiento CSS en .apkg");
}

// 2. URL externa y ruta ../ bloqueadas
{
  assert.equal(ankiSanitizer.sanitizeMediaFilename("../../etc/passwd"), null);
  assert.equal(ankiSanitizer.sanitizeMediaFilename("..\\..\\secret.mp3"), null);
  assert.equal(ankiSanitizer.sanitizeMediaFilename("%2e%2e/secret.png"), null);
  assert.equal(ankiSanitizer.sanitizeMediaFilename("https://evil.com/a.mp3"), null);
  assert.equal(ankiSanitizer.sanitizeMediaFilename("javascript:alert(1)"), null);
  assert.equal(ankiSanitizer.sanitizeMediaFilename("audio/word.mp3"), "audio/word.mp3");

  const traversalFront =
    'Texto [sound:../../etc/passwd] ' +
    '<img src="../secret.png"> ' +
    '<img src="https://tracker.example/pixel.png">';
  const zipBytes = await buildMaliciousApkg({ frontHtml: traversalFront, backHtml: "ok" });
  const parsed = await ankiApkg.parseApkg(zipBytes, {
    fileName: "traversal.apkg",
    sqlJs: () => Promise.resolve(SQL),
  });
  const card = parsed.cards[0];
  assert.equal(card.audioRef, null, "No debe aceptar audio con ruta ../");
  assert.equal(card.imageRefs.length, 0, "No debe aceptar imágenes con ../ o URL externa");
  assert.ok(!/https?:\/\/|\.\.\//i.test(card.front), "No debe quedar ruta ../ ni URL externa en HTML");
  console.log("  ✅ Bloqueo de rutas ../, %2e%2e y URLs remotas en medios y tarjetas");
}

// 3. CSS malicioso en hojas de estilo
{
  const dirtyCss = `
    @import url("https://evil.com/x.css");
    body { display: none; }
    .card { color: navy; background: url(https://evil.com/bg.png); font-weight: bold; }
  `;
  const cleanCss = ankiSanitizer.sanitizeCssSheet(dirtyCss);
  assert.ok(!cleanCss.includes("@import"), "Debe eliminar @import");
  assert.ok(!cleanCss.includes("body"), "Debe bloquear selectores globales como body");
  assert.ok(!cleanCss.includes("https://"), "Debe bloquear URLs remotas en CSS");
  assert.ok(cleanCss.includes("color: navy") && cleanCss.includes("font-weight: bold"));
  console.log("  ✅ Saneamiento de hojas CSS (bloqueo de @import, body y url())");
}

// 4. ZIP bomba, exceso de archivos, tamaño comprimido y tamaño por medio
{
  // 4a. ZIP bomba (archivo altamente comprimible que excede maxUncompressedBytes)
  const zeros = new Uint8Array(200 * 1024); // 200 KB de ceros (se comprime a ~300 bytes)
  const bombZip = fflate.zipSync({ "0": zeros });
  await assert.rejects(
    () =>
      ankiApkg.parseApkg(bombZip, {
        sqlJs: () => Promise.resolve(SQL),
        limits: { maxUncompressedBytes: 50 * 1024 },
      }),
    (err) => err.code === "ZIP_BOMB"
  );

  // 4b. Límite de tamaño comprimido
  const normalZip = await buildMaliciousApkg({ frontHtml: "hola", backHtml: "hello" });
  await assert.rejects(
    () =>
      ankiApkg.parseApkg(normalZip, {
        sqlJs: () => Promise.resolve(SQL),
        limits: { maxCompressedBytes: 100 },
      }),
    (err) => err.code === "ZIP_TOO_LARGE"
  );

  // 4c. Límite de número de archivos
  const manyFiles = {};
  for (let i = 0; i < 15; i += 1) manyFiles[`f${i}.txt`] = new Uint8Array([1, 2, 3]);
  const manyZip = await buildMaliciousApkg({ frontHtml: "a", backHtml: "b", extraFiles: manyFiles });
  await assert.rejects(
    () =>
      ankiApkg.parseApkg(manyZip, {
        sqlJs: () => Promise.resolve(SQL),
        limits: { maxEntries: 10 },
      }),
    (err) => err.code === "TOO_MANY_FILES"
  );

  // 4d. Límite por archivo de medio
  const bigMediaZip = await buildMaliciousApkg({
    frontHtml: "a",
    backHtml: "b",
    extraFiles: { "1": new Uint8Array(8192) },
  });
  await assert.rejects(
    () =>
      ankiApkg.parseApkg(bigMediaZip, {
        sqlJs: () => Promise.resolve(SQL),
        limits: { maxMediaBytes: 2048 },
      }),
    (err) => err.code === "MEDIA_TOO_LARGE"
  );

  console.log("  ✅ Límites anti-ZIP bomb: comprimido, descomprimido, cantidad de archivos y tamaño por medio");
}

console.log("\n✅ 4/4 suites de seguridad Anki (Fase 5) pasaron.");
