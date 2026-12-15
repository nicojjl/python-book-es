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

console.log("=== TESTS OPTIMIZACIÓN FASE 16 (O10 · VENDEDOR VIAJERO) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /"o10"/, "loader.js debe incluir o10");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o10.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o10Mod = catalog.modules.find((m) => m.id === "opt-o10");
const [o101, o102] = o10Mod.lessons;

const spec101 = ctx.PyBook.optLessonSpecs["opt-o10-1"];
const spec102 = ctx.PyBook.optLessonSpecs["opt-o10-2"];
assert.ok(spec101 && spec102, "Deben existir specs para opt-o10-1 y opt-o10-2");

const html101 = ctx.PyBook.optTemplates.renderLesson(catalog, o101, spec101);
assert.match(html101, /subciclos/i, "O10-1 debe explicar subciclos");
assert.match(html101, /Z\* = 2 \+ 3 \+ 2 \+ 4 = 11/, "O10-1 debe calcular tour óptimo Z*=11");

const vizRoot = makeFakeElement("div");
spec101.mount({
  querySelector: (s) => (s === "#opt-o10-1-viz" ? vizRoot : null),
});
assert.match(vizRoot.innerHTML, /2 subciclos/, "O10-1 debe visualizar los 2 subciclos con grado cumplido");
assert.match(vizRoot.innerHTML, /Tour óptimo certificado/, "O10-1 debe incluir tour óptimo");

const html102 = ctx.PyBook.optTemplates.renderLesson(catalog, o102, spec102);
assert.match(html102, /DFJ/, "O10-2 debe enseñar formulación DFJ");
assert.match(html102, /ruta válida.*optimalidad|demostrar.*óptima/is, "O10-2 debe distinguir ruta válida de optimalidad");

console.log("  ✅ O10-1 (recorrido cerrado, restricciones de grado, 2 subciclos separados vs tour único) verificado");
console.log("  ✅ O10-2 (eliminación de subciclos DFJ/MTZ y ruta válida vs optimalidad) verificado");
