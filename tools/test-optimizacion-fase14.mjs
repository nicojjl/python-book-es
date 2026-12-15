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

console.log("=== TESTS OPTIMIZACIÓN FASE 14 (O8 · TRANSBORDO) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /"o8"/, "loader.js debe incluir o8");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o8.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o8Mod = catalog.modules.find((m) => m.id === "opt-o8");
const [o81, o82] = o8Mod.lessons;

const spec81 = ctx.PyBook.optLessonSpecs["opt-o8-1"];
const spec82 = ctx.PyBook.optLessonSpecs["opt-o8-2"];
assert.ok(spec81 && spec82, "Deben existir specs para opt-o8-1 y opt-o8-2");

const html81 = ctx.PyBook.optTemplates.renderLesson(catalog, o81, spec81);
assert.match(html81, /transbordo/i, "O8-1 debe explicar nodos de transbordo");
assert.match(html81, /\$415/, "O8-1 debe calcular costo consolidado $415");

const netRoot = makeFakeElement("div");
spec81.mount({
  querySelector: (s) => (s === "#opt-o8-1-net" ? netRoot : null),
});
assert.match(netRoot.innerHTML, /Balance del nodo seleccionado: H1/, "O8-1 debe mostrar balance del nodo seleccionado");
assert.match(netRoot.innerHTML, /70 - 70 = 0/, "O8-1 debe mostrar balance neto 70 - 70 = 0 en H1");

const html82 = ctx.PyBook.optTemplates.renderLesson(catalog, o82, spec82);
assert.match(html82, /tráfico agregado/i, "O8-2 debe cubrir caso telemático con tráfico agregado");

console.log("  ✅ O8-1 (transbordo, visualización de flujo entrante/saliente/balance por nodo) verificado");
console.log("  ✅ O8-2 (caso telemático con tráfico agregado) verificado");
