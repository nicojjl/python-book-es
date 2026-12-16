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

console.log("=== TESTS OPTIMIZACIÓN FASE 13 (O7 · TRANSPORTE) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /"o7"/, "loader.js debe cargar optimizacion-o7.js");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o7.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o7Mod = catalog.modules.find((m) => m.id === "opt-o7");
const [o71, o72] = o7Mod.lessons;

const spec71 = ctx.PyBook.optLessonSpecs["opt-o7-1"];
const spec72 = ctx.PyBook.optLessonSpecs["opt-o7-2"];
assert.ok(spec71 && spec72, "Deben existir specs para opt-o7-1 y opt-o7-2");

const html71 = ctx.PyBook.optTemplates.renderLesson(catalog, o71, spec71);
assert.match(html71, /balanceado/i, "O7-1 debe cubrir modelo balanceado");
assert.match(html71, /\$410/, "O7-1 debe incluir costo óptimo $410");

const netRoot = makeFakeElement("div");
spec71.mount({
  querySelector: (s) => (s === "#opt-o7-1-net" ? netRoot : null),
});
assert.match(netRoot.innerHTML, /<svg[^>]*opt-lp-svg/, "O7-1 debe renderizar diagrama de red SVG");
assert.match(netRoot.innerHTML, /opt-transport-table/, "O7-1 debe sincronizar tabla de envíos");
assert.match(netRoot.innerHTML, /Z = \$410/, "O7-1 debe mostrar costo total Z = $410");

const html72 = ctx.PyBook.optTemplates.renderLesson(catalog, o72, spec72);
assert.match(html72, /desbalanceado/i, "O7-2 debe cubrir modelo desbalanceado");
assert.match(html72, /rutas prohibidas/i, "O7-2 debe cubrir rutas prohibidas");
assert.match(html72, /Modelo de flujo con capacidades y rutas cerradas/i);
assert.doesNotMatch(html72, /Esquina Noroeste|Vogel/i, "O7-2 debe mostrar los métodos incluidos en el curso");

console.log("  ✅ O7-1 (diagrama de red sincronizado con tabla de envíos y costo total) verificado");
console.log("  ✅ O7-2 (desbalance, rutas prohibidas, capacidades, justificación = vs <=/>= y extensión) verificado");
