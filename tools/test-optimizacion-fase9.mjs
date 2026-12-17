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

console.log("=== TESTS OPTIMIZACIÓN FASE 9 (O3 · MÉTODO SIMPLEX) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /"o3"/, "loader.js debe cargar optimizacion-o3.js");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o3.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o3Mod = catalog.modules.find((m) => m.id === "opt-o3");
const [o31, o32] = o3Mod.lessons;

const spec31 = ctx.PyBook.optLessonSpecs["opt-o3-1"];
const spec32 = ctx.PyBook.optLessonSpecs["opt-o3-2"];
assert.ok(spec31 && spec32, "Deben existir specs para opt-o3-1 y opt-o3-2");

const html31 = ctx.PyBook.optTemplates.renderLesson(catalog, o31, spec31);
assert.match(html31, /opt-layout-simplex/, "O3-1 debe usar layout simplex");
assert.match(html31, /exceso/i, "O3-1 debe incluir holguras y excesos");
assert.match(html31, /\(8, 0\).*\(6, 4\)/, "O3-1 debe vincular pivotes con vértices de O2");

const tabRoot = makeFakeElement("div");
let tableau;
tabRoot.replaceChildren = (stage) => { tableau = stage; };
spec31.mount({
  querySelector: (s) => (s === "#opt-o3-1-tableau" ? tabRoot : null),
});
assert.match(tableau.innerHTML, /opt-simplex-table/, "O3-1 debe montar tabla Simplex interactiva");
assert.match(tableau.innerHTML, /opt-pivot-cell/, "O3-1 debe resaltar el pivote");

const html32 = ctx.PyBook.optTemplates.renderLesson(catalog, o32, spec32);
assert.match(html32, /opt-layout-simplex/, "O3-2 debe usar layout simplex");
assert.match(html32, /800\/3/, "O3-2 debe incluir problema nuevo de 3 variables con Z* = 800/3");
assert.match(html32, /Criterios de parada/i, "O3-2 debe incluir criterios de parada");
assert.match(html32, /Extensión.*Fase I/i, "O3-2 debe identificar Fase I como extensión");

console.log("  ✅ O3-1 (forma estándar, holguras/excesos, tabla interactiva y vínculo con vértices de O2) verificado");
console.log("  ✅ O3-2 (problema nuevo 3 variables, criterios de parada e inicialización/Fase I como extensión) verificado");
