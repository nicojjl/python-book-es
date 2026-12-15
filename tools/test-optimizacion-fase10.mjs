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

console.log("=== TESTS OPTIMIZACIÓN FASE 10 (O4 · PROGRAMACIÓN LINEAL ENTERA Y BINARIA) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /optimizacion-o4\.js/, "loader.js debe cargar optimizacion-o4.js");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o4.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o4Mod = catalog.modules.find((m) => m.id === "opt-o4");
const [o41, o42, o43] = o4Mod.lessons;

const spec41 = ctx.PyBook.optLessonSpecs["opt-o4-1"];
const spec42 = ctx.PyBook.optLessonSpecs["opt-o4-2"];
const spec43 = ctx.PyBook.optLessonSpecs["opt-o4-3"];
assert.ok(spec41 && spec42 && spec43, "Deben existir specs para opt-o4-1, opt-o4-2 y opt-o4-3");

const html41 = ctx.PyBook.optTemplates.renderLesson(catalog, o41, spec41);
assert.match(html41, /Compra de equipos|racks/i, "O4-1 debe usar problema de compra de equipos");
assert.match(html41, /Redondear/i, "O4-1 debe mostrar fallo del redondeo");

const graphRoot = makeFakeElement("div");
spec41.mount({
  querySelector: (s) => (s === "#opt-o4-1-graph" ? graphRoot : null),
});
assert.match(graphRoot.innerHTML, /<svg[^>]*opt-lp-svg/, "O4-1 debe renderizar retícula de puntos enteros");
assert.match(graphRoot.innerHTML, /\(2\.17, 1\.67\)/, "O4-1 debe mostrar óptimo continuo");
assert.match(graphRoot.innerHTML, /\(1, 2\)/, "O4-1 debe mostrar óptimo entero real (1, 2)");

const html42 = ctx.PyBook.optTemplates.renderLesson(catalog, o42, spec42);
assert.match(html42, /Selección/i, "O4-2 debe cubrir selección");
assert.match(html42, /Exclusión/i, "O4-2 debe cubrir exclusión");
assert.match(html42, /Implicación/i, "O4-2 debe cubrir implicación");
assert.match(html42, /Activación/i, "O4-2 debe cubrir activación y capacidad");

const html43 = ctx.PyBook.optTemplates.renderLesson(catalog, o43, spec43);
assert.match(html43, /turnos/i, "O4-3 debe cubrir asignación de turnos");
assert.match(html43, /constante/i, "O4-3 debe pedir explicar constantes y binarias");

console.log("  ✅ O4-1 (continuas vs enteras vs binarias, retícula entera y fallo de redondeo) verificado");
console.log("  ✅ O4-2 (selección, exclusión, implicación, activación/Big-M en apertura de instalaciones) verificado");
console.log("  ✅ O4-3 (asignación de turnos y explicación de binarias/constantes) verificado");
