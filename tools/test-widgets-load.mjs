#!/usr/bin/env node
/**
 * Prueba de regresión: carga js/widgets/core.js y cada js/widgets/mod*.js en node:vm
 * verificando que ninguno lanza al cargarse y que registra su clave esperada del manifiesto.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const manifestSb = { window: {} };
manifestSb.window = manifestSb;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data/manifest.js"), "utf8"), manifestSb, {
  filename: "data/manifest.js",
});
const widgetFiles = manifestSb.BOOK_MANIFEST?.widgetFiles || {};
const keys = Object.keys(widgetFiles).sort((a, b) => Number(a.slice(3)) - Number(b.slice(3)));
assert.ok(keys.length > 0, "manifest.widgetFiles no debe estar vacío");

function makeDummyEl() {
  return {
    innerHTML: "",
    textContent: "",
    value: "",
    style: {},
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    setAttribute() {},
    removeAttribute() {},
    getAttribute() { return null; },
    addEventListener() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    appendChild() {},
    focus() {},
    closest() { return null; },
  };
}

console.log("=== TESTS DE CARGA DE WIDGETS (js/widgets/*.js) ===");

for (const key of keys) {
  const rel = widgetFiles[key];
  const fullPath = path.join(ROOT, rel);
  assert.ok(fs.existsSync(fullPath), `Falta archivo de widget: ${rel}`);

  const ctx = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    document: {
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => makeDummyEl(),
      addEventListener() {},
    },
    addEventListener() {},
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;

  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/widgets/core.js"), "utf8"), ctx, {
    filename: "js/widgets/core.js",
  });
  vm.runInNewContext(fs.readFileSync(fullPath, "utf8"), ctx, { filename: rel });

  assert.ok(ctx.PyBook && ctx.PyBook.widgets, `${rel}: PyBook.widgets no disponible`);
  assert.ok(
    ctx.PyBook.widgets.has(key),
    `${rel}: debe llamar a PyBook.widgets.register("${key}", fn)`
  );
}

console.log(`  ✅ ${keys.length}/${keys.length} módulos de widgets cargados y registrados correctamente.`);
console.log("\n✅ test:widgets-load OK.");
