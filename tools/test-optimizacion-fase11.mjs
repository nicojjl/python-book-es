import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

function makeFakeElement(tag = "div") {
  const listeners = new Map();
  const dataset = {};
  const attrs = new Map();
  const classSet = new Set();
  const el = {
    tagName: tag.toUpperCase(),
    id: "",
    innerHTML: "",
    textContent: "",
    value: "",
    checked: false,
    disabled: false,
    dataset,
    style: {},
    classList: {
      add: (...c) => c.forEach((x) => classSet.add(x)),
      remove: (...c) => c.forEach((x) => classSet.delete(x)),
      toggle: (c, f) => (f ? classSet.add(c) : classSet.delete(c)),
      contains: (c) => classSet.has(c),
    },
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => attrs.get(k) ?? null,
    addEventListener: (ev, fn) => {
      if (!listeners.has(ev)) listeners.set(ev, []);
      listeners.get(ev).push(fn);
    },
    click: () => {
      for (const fn of listeners.get("click") || []) fn({ target: el, preventDefault() {} });
    },
    appendChild: (c) => c,
    querySelector: () => null,
    querySelectorAll: () => [],
  };
  return el;
}

function makeSandbox() {
  const windowObj = {
    BOOK_MANIFEST: { modules: [], chapters: [], assetHashes: {} },
    matchMedia: () => ({ matches: false }),
    PyBook: {
      _ctx: {
        html: (strings, ...vals) =>
          strings.reduce((acc, s, i) => acc + s + (i < vals.length ? String(vals[i] ?? "") : ""), ""),
        raw: (s) => s,
      },
      setSafeHtml(el, markup) {
        el.innerHTML = String(markup ?? "");
      },
      widgets: { register: () => {} },
      progress: { getOptCompletedSet: () => new Set() },
    },
  };
  windowObj.window = windowObj;
  windowObj.document = {
    documentElement: makeFakeElement("html"),
    createElement: (tag) => makeFakeElement(tag),
  };
  return vm.createContext(windowObj);
}

console.log("=== TESTS OPTIMIZACIÓN FASE 11 (O5 · RELAJACIÓN, COTAS Y BRANCH & BOUND) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /optimizacion-o5\.js/, "loader.js debe cargar optimizacion-o5.js");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o5.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o5Mod = catalog.modules.find((m) => m.id === "opt-o5");
const [o51, o52] = o5Mod.lessons;

const spec51 = ctx.PyBook.optLessonSpecs["opt-o5-1"];
const spec52 = ctx.PyBook.optLessonSpecs["opt-o5-2"];
assert.ok(spec51 && spec52, "Deben existir specs para opt-o5-1 y opt-o5-2");

const html51 = ctx.PyBook.optTemplates.renderLesson(catalog, o51, spec51);
assert.match(html51, /opt-o5-1-tree/, "O5-1 debe montar árbol interactivo");
assert.match(html51, /\(3, 3\).*39/, "O5-1 debe incluir primera solución entera subóptima (3,3) con Z=39");
assert.match(html51, /\(5, 0\).*40/, "O5-1 debe incluir incumbente óptimo (5,0) con Z*=40");

const treeRoot = makeFakeElement("div");
spec51.mount({
  querySelector: (s) => (s === "#opt-o5-1-tree" ? treeRoot : null),
});
assert.match(treeRoot.innerHTML, /opt-bnb-tree/, "O5-1 debe renderizar árbol B&B");
assert.match(treeRoot.innerHTML, /41\.25/, "O5-1 debe mostrar cota raíz 41.25");

const html52 = ctx.PyBook.optTemplates.renderLesson(catalog, o52, spec52);
assert.match(html52, /poda por cota/i, "O5-2 debe justificar poda por cota");

console.log("  ✅ O5-1 (relajación, árbol B&B interactivo, primera solución subóptima y cambio de incumbente) verificado");
console.log("  ✅ O5-2 (justificación matemática de poda y optimalidad global) verificado");
