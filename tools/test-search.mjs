#!/usr/bin/env node
/**
 * Verifica que data/search-index.json esté actualizado y sin HTML residual.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { buildSearchIndex } from "./build-search-index.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = path.join(ROOT, "data/search-index.json");

assert.ok(fs.existsSync(indexPath), "Falta data/search-index.json (ejecuta npm run build:search)");
const committed = JSON.parse(fs.readFileSync(indexPath, "utf8"));
const fresh = JSON.parse(JSON.stringify(buildSearchIndex({ write: false }).index));

let expectedIngles = 0;
for (const file of ["lessons.json", "listening.json"]) {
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
const pyEntries = committed.filter((e) => !String(e.id).startsWith("ingles-"));
const inglesEntries = committed.filter((e) => String(e.id).startsWith("ingles-"));
assert.equal(pyEntries.length, 165, `Se esperaban 165 capítulos de Python en search-index.json, encontrados ${pyEntries.length}`);
assert.equal(inglesEntries.length, expectedIngles, `Se esperaban ${expectedIngles} entradas de Inglés en search-index.json, encontradas ${inglesEntries.length}`);
assert.deepEqual(committed, fresh, "data/search-index.json está desactualizado; ejecuta npm run build:search");

for (const entry of committed) {
  assert.ok(entry.id && entry.title, `Entrada inválida en search-index.json: ${JSON.stringify(entry)}`);
  assert.ok(!/\sclass="[^"]+"|data-exercise-id=/.test(entry.text), `HTML residual en ${entry.id}`);
}

console.log(`✅ test:search OK (${committed.length} capítulos indexados y sincronizados).`);
