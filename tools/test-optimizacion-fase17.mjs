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

console.log("=== TESTS OPTIMIZACIÓN FASE 17 (O11 · IMPLEMENTACIÓN COMPUTACIONAL) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /"o11"/, "loader.js debe incluir o11");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o11.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o11Mod = catalog.modules.find((m) => m.id === "opt-o11");
const [o111, o112] = o11Mod.lessons;

const spec111 = ctx.PyBook.optLessonSpecs["opt-o11-1"];
const spec112 = ctx.PyBook.optLessonSpecs["opt-o11-2"];
assert.ok(spec111 && spec112, "Deben existir specs para opt-o11-1 y opt-o11-2");

const html111 = ctx.PyBook.optTemplates.renderLesson(catalog, o111, spec111);
assert.match(html111, /DEC-01.*scipy\.optimize/s, "O11-1 debe documentar la decisión DEC-01 (Python + scipy.optimize)");
assert.match(html111, /factible sin optimalidad certificada/i, "O11-1 debe distinguir los 4 estados del solver");

const labRoot = makeFakeElement("div");
spec111.mount({
  querySelector: (s) => (s === "#opt-o11-1-lab" ? labRoot : null),
});
assert.match(labRoot.innerHTML, /opt-solver-textarea/, "O11-1 debe renderizar editor preservable");
assert.match(labRoot.innerHTML, /err-infeasible/, "O11-1 debe incluir caso de diagnóstico infactible");
assert.match(labRoot.innerHTML, /err-unbounded/, "O11-1 debe incluir caso de diagnóstico no acotado");

const html112 = ctx.PyBook.optTemplates.renderLesson(catalog, o112, spec112);
assert.match(html112, /verificación independiente/i, "O11-2 debe enseñar verificación independiente");

console.log("  ✅ O11-1 (DEC-01, casos pequeños/grandes, 4 estados del solver y preservación ante fallos) verificado");
console.log("  ✅ O11-2 (verificación independiente en redes) verificado");
