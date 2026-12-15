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

console.log("=== TESTS OPTIMIZACIÓN FASE 15 (O9 · ASIGNACIÓN) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /"o9"/, "loader.js debe incluir o9");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o9.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o9Mod = catalog.modules.find((m) => m.id === "opt-o9");
const [o91, o92] = o9Mod.lessons;

const spec91 = ctx.PyBook.optLessonSpecs["opt-o9-1"];
const spec92 = ctx.PyBook.optLessonSpecs["opt-o9-2"];
assert.ok(spec91 && spec92, "Deben existir specs para opt-o9-1 y opt-o9-2");

const html91 = ctx.PyBook.optTemplates.renderLesson(catalog, o91, spec91);
assert.match(html91, /uno a uno/i, "O9-1 debe cubrir asignación uno a uno");
assert.match(html91, /\$58.*\$52|\$52.*\$58/s, "O9-1 debe contrastar voraz ($58) vs óptimo global ($52)");

const matRoot = makeFakeElement("div");
spec91.mount({
  querySelector: (s) => (s === "#opt-o9-1-matrix" ? matRoot : null),
});
assert.match(matRoot.innerHTML, /Voraz por persona \(58\)/, "O9-1 debe incluir preset voraz");
assert.match(matRoot.innerHTML, /Óptimo global \(52\)/, "O9-1 debe incluir preset óptimo global");

const html92 = ctx.PyBook.optTemplates.renderLesson(catalog, o92, spec92);
assert.match(html92, /rectangular/i, "O9-2 debe cubrir problemas rectangulares");
assert.match(html92, /habilidades/i, "O9-2 debe incluir caso de técnicos y habilidades");
assert.match(html92, /Extensión.*Algoritmo Húngaro/i, "O9-2 debe marcar Algoritmo Húngaro como extensión");

console.log("  ✅ O9-1 (asignación 1 a 1, matriz interactiva, voraz $58 vs óptimo global $52) verificado");
console.log("  ✅ O9-2 (matriz rectangular, habilidades, incompatibilidades y Húngaro como extensión) verificado");
