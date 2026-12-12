#!/usr/bin/env node
/**
 * Verifica que data/search-index.json esté actualizado y sin HTML residual.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import { readCertamenCatalog } from "./validate-certamenes.mjs";
import path from "node:path";
import { gunzipSync } from "node:zlib";
import { normalizeSearchText, prepareSearchIndex, searchIndex } from "../js/search.worker.mjs";
import { buildSearchIndex } from "./build-search-index.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = path.join(ROOT, "data/search-index.json");

assert.ok(fs.existsSync(indexPath), "Falta data/search-index.json (ejecuta npm run build:search)");
const serialized = fs.readFileSync(indexPath, "utf8");
assert.ok(Buffer.byteLength(serialized) < 1_400_000, "El índice debe pesar menos de 1,4 MB");
const packed = JSON.parse(serialized);
assert.equal(packed.version, 1);
const rows = JSON.parse(gunzipSync(Buffer.from(packed.gzip, "base64")));
const fresh = buildSearchIndex({ write: false });
assert.ok(JSON.stringify(rows) === JSON.stringify(fresh.index), "data/search-index.json está desactualizado; ejecuta npm run build:search");
const committed = prepareSearchIndex(rows);

let expectedIngles = 0;
for (const file of ["lessons.json", "listening.json", "speaking.json"]) {
  const inglesManifestPath = path.join(ROOT, "ingles/data", file);
  if (!fs.existsSync(inglesManifestPath)) continue;
  const im = JSON.parse(fs.readFileSync(inglesManifestPath, "utf8"));
  if (im.diagnostic && im.diagnostic.id) expectedIngles += 1;
  for (const lvl of Array.isArray(im.levels) ? im.levels : []) {
    for (const unit of Array.isArray(lvl.units) ? lvl.units : []) {
      expectedIngles += (Array.isArray(unit.lessons) ? unit.lessons : []).length;
    }
  }
}
const pyEntries = committed.filter((e) => !/^(ingles|certamen)-/.test(e.id));
const inglesEntries = committed.filter((e) => String(e.id).startsWith("ingles-"));
assert.equal(pyEntries.length, 165, `Se esperaban 165 capítulos de Python en search-index.json, encontrados ${pyEntries.length}`);
assert.deepEqual(committed.filter(e => e.id.startsWith("certamen-")).map(e => e.id),
  readCertamenCatalog().map(exam => `certamen-${exam.moduleId}`));
assert.equal(inglesEntries.length, expectedIngles, `Se esperaban ${expectedIngles} entradas de Inglés en search-index.json, encontradas ${inglesEntries.length}`);
assert.equal(new Set(committed.map(({ id }) => id)).size, committed.length);

for (const entry of committed) {
  assert.ok(entry.id && entry.title, `Entrada inválida en search-index.json: ${JSON.stringify(entry)}`);
  assert.ok(!/\sclass="[^"]+"|data-exercise-id=/.test(entry.text), `HTML residual en ${entry.id}`);
}

// Cada página sigue siendo localizable por su título, aunque coincida con otros cuerpos.
for (const { id, title } of committed) {
  const { matches } = searchIndex(committed, title, committed.length);
  assert.ok(matches.some((match) => match.id === id), `Falta el resultado ${id}`);
}

const sample = prepareSearchIndex([
  ["body", "Cuerpo", "Ejemplo de síntesis.", []],
  ["heading", "Encabezado", "Síntesis Más texto", [[0, 8]]],
  ["title", "La síntesis", "Una síntesis útil.", []],
]);
const ranked = searchIndex(sample, "SINTESIS");
assert.equal(normalizeSearchText("Síntesis"), "sintesis");
assert.deepEqual(ranked.matches.map(({ id }) => id), ["title", "heading", "body"]);
assert.match(ranked.matches[0].snippet, /síntesis/);
assert.equal(searchIndex(sample, "síntesis", 1).total, 3);
assert.equal(searchIndex(sample, "no existe").total, 0);

console.log(`✅ test:search OK (${committed.length} entradas, ${Buffer.byteLength(serialized)} bytes, ranking y tildes verificados).`);
