#!/usr/bin/env node
/**
 * Verifica que data/manifest.js y data/exercises/<modId>.js estén actualizados y consistentes.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { buildAll } from "./build-manifest.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(ROOT, "data/manifest.js");
assert.ok(fs.existsSync(manifestPath), "Falta data/manifest.js (ejecuta npm run build:manifest)");

const sb = { window: {} };
sb.window = sb;
vm.runInNewContext(fs.readFileSync(manifestPath, "utf8"), sb);
const committed = JSON.parse(JSON.stringify(sb.BOOK_MANIFEST));
assert.ok(committed && Array.isArray(committed.chapters), "BOOK_MANIFEST inválido");

const fresh = buildAll({ write: false });
const freshManifest = JSON.parse(JSON.stringify(fresh.manifestObj));

// (a) Mismos capítulos, orden, headings y conteos
assert.deepEqual(committed.chapters, freshManifest.chapters, "data/manifest.js (chapters) está desactualizado; ejecuta npm run build:manifest");
assert.deepEqual(committed.modules, freshManifest.modules, "data/manifest.js (modules) está desactualizado; ejecuta npm run build:manifest");
assert.deepEqual(committed.exerciseIds, freshManifest.exerciseIds, "data/manifest.js (exerciseIds) está desactualizado");

// (b) Cero IDs duplicados
assert.equal(new Set(committed.chapters.map((c) => c.id)).size, committed.chapters.length, "IDs de capítulo duplicados");
assert.equal(new Set(committed.exerciseIds).size, committed.exerciseIds.length, "IDs de ejercicio duplicados");

// (c) Todos los archivos referenciados existen y coinciden
for (const m of committed.modules) {
  for (const f of m.files) {
    assert.ok(fs.existsSync(path.join(ROOT, f)), `Archivo de módulo faltante: ${f}`);
  }
  if (m.exerciseFile) {
    const fp = path.join(ROOT, m.exerciseFile);
    assert.ok(fs.existsSync(fp), `Archivo de ejercicios faltante: ${m.exerciseFile}`);
    const actual = fs.readFileSync(fp, "utf8");
    assert.equal(actual, fresh.generatedExFiles.get(m.exerciseFile), `${m.exerciseFile} está desactualizado`);
  }
}

// (d) Total ejercicios == 376
const sumEx = committed.modules.reduce((acc, m) => acc + m.exerciseCount, 0);
assert.equal(sumEx, 376, `Suma de ejercicios esperada 376, obtenida ${sumEx}`);
assert.equal(committed.totalExercises, 376);


// (e) Widgets referenciados existen y no hay widgets muertos
const usedWidgets = new Set();
const widgetFiles = committed.widgetFiles || {};
for (const ch of committed.chapters) {
  for (const wk of ch.widgets || []) {
    usedWidgets.add(wk);
    assert.ok(widgetFiles[wk], `Lección '${ch.id}' referencia widget '${wk}' sin entrada en widgetFiles`);
    assert.ok(fs.existsSync(path.join(ROOT, widgetFiles[wk])), `Archivo de widget faltante: ${widgetFiles[wk]}`);
  }
}
for (const wk of Object.keys(widgetFiles)) {
  assert.ok(usedWidgets.has(wk), `Widget '${wk}' (${widgetFiles[wk]}) no se usa en ninguna lección (código muerto)`);
}

console.log(`✅ test:manifest OK (${committed.totalChapters} capítulos, ${committed.totalExercises} ejercicios, ${fresh.generatedExFiles.size} archivos partidos verificados).`);
