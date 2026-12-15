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

console.log("=== TESTS OPTIMIZACIÓN FASE 18 (O12 · INTEGRACIÓN Y TRANSFERENCIA) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /"o12"/, "loader.js debe incluir o12");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o12.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o12Mod = catalog.modules.find((m) => m.id === "opt-o12");
const [o121, o122] = o12Mod.lessons;

const spec121 = ctx.PyBook.optLessonSpecs["opt-o12-1"];
const spec122 = ctx.PyBook.optLessonSpecs["opt-o12-2"];
assert.ok(spec121 && spec122, "Deben existir specs para opt-o12-1 y opt-o12-2");

const html121 = ctx.PyBook.optTemplates.renderLesson(catalog, o121, spec121);
assert.match(html121, /Política A.*Política B/s, "O12-1 debe comparar dos políticas plausibles");
assert.match(html121, /información irrelevante/i, "O12-1 debe incluir manejo de información irrelevante");

const vizRoot = makeFakeElement("div");
spec121.mount({
  querySelector: (s) => (s === "#opt-o12-1-viz" ? vizRoot : null),
});
assert.match(vizRoot.innerHTML, /data-sens-d/, "O12-1 debe permitir variar demanda D");
assert.match(vizRoot.innerHTML, /data-sens-c/, "O12-1 debe permitir variar capacidad");

const html122 = ctx.PyBook.optTemplates.renderLesson(catalog, o122, spec122);
assert.match(html122, /revisión técnica/i, "O12-2 debe incluir guía de defensa en revisión técnica");
assert.match(html122, /Límites de la conclusión/i, "O12-2 debe incluir límites de la conclusión");

const guideRoot = makeFakeElement("div");
spec122.mount({
  querySelector: (s) => (s === "#opt-o12-2-guide" ? guideRoot : null),
});
assert.match(guideRoot.innerHTML, /data-def-item/, "O12-2 debe renderizar checklist de los 4 pilares");

console.log("  ✅ O12-1 (ruido, supuestos, 2 políticas plausibles, sensibilidad a demanda/capacidad) verificado");
console.log("  ✅ O12-2 (guía de defensa técnica: dominio, restricciones, método y límites) verificado");
