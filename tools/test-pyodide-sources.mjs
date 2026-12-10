import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const code = fs.readFileSync(new URL("../js/pyodide.worker.js", import.meta.url), "utf8");
const localScript = "../vendor/pyodide/pyodide.js";
const cdnScript = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";

function load(url, available) {
  const calls = [];
  const context = vm.createContext({
    self: { location: new URL(url), postMessage() {}, addEventListener() {} },
    importScripts(src) {
      calls.push(src);
      if (!available.includes(src)) throw new Error("No disponible: " + src);
    },
    console,
  });
  vm.runInContext(code, context, { filename: "js/pyodide.worker.js" });
  return {
    calls,
    indexURL: vm.runInContext("pyodideIndexURL", context),
    error: vm.runInContext("pyodideImportError?.message ?? null", context),
  };
}

const pages = "https://nicojjl.github.io/python-book-es/js/pyodide.worker.js";
const local = "http://localhost:8000/js/pyodide.worker.js";
const localIndex = "../vendor/pyodide/";
const cdnIndex = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

assert.deepEqual(load(pages, [cdnScript]), { calls: [cdnScript], indexURL: cdnIndex, error: null });
assert.deepEqual(load(local, [localScript]), { calls: [localScript], indexURL: localIndex, error: null });
assert.deepEqual(load(local, [cdnScript]), { calls: [localScript, cdnScript], indexURL: cdnIndex, error: null });
assert.equal(load(local, []).error, "No disponible: " + cdnScript);
assert.deepEqual(load(pages, []).calls, [cdnScript]);
assert.deepEqual(load(pages.replace("/python-book-es/", "/otro/"), [localScript]).calls, [localScript]);

console.log("OK: fuentes de Pyodide");
