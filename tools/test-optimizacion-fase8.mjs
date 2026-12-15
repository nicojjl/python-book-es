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

console.log("=== TESTS OPTIMIZACIÓN FASE 8 (O2 · PROGRAMACIÓN LINEAL Y MÉTODO GRÁFICO) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /optimizacion-o2\.js/, "loader.js debe cargar optimizacion-o2.js");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o2.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o2Mod = catalog.modules.find((m) => m.id === "opt-o2");
const [o21, o22, o23] = o2Mod.lessons;

const spec21 = ctx.PyBook.optLessonSpecs["opt-o2-1"];
const spec22 = ctx.PyBook.optLessonSpecs["opt-o2-2"];
const spec23 = ctx.PyBook.optLessonSpecs["opt-o2-3"];
assert.ok(spec21 && spec22 && spec23, "Deben existir specs para opt-o2-1, opt-o2-2 y opt-o2-3");

const html21 = ctx.PyBook.optTemplates.renderLesson(catalog, o21, spec21);
assert.match(html21, /opt-layout-grafico/, "O2-1 debe usar layout grafico");
assert.match(html21, /opt-o2-1-graph/, "O2-1 debe incluir montaje del gráfico interactivo");
assert.match(html21, /redundante/i, "O2-1 debe distinguir restricciones redundantes");

const graphRoot = makeFakeElement("div");
spec21.mount({
  querySelector: (s) => (s === "#opt-o2-1-graph" ? graphRoot : null),
});
assert.match(graphRoot.innerHTML, /<svg[^>]*opt-lp-svg/, "O2-1 debe renderizar SVG interactivo");
assert.match(graphRoot.innerHTML, /data-z-slider/, "O2-1 debe incluir slider de recta de nivel Z");
assert.match(graphRoot.innerHTML, /data-add-con-form/, "O2-1 debe permitir agregar restricciones");
assert.match(graphRoot.innerHTML, /\(6, 4\).*Z = 560/, "O2-1 debe calcular óptimo (6, 4) con Z = 560");
assert.match(graphRoot.innerHTML, /holgura = 4/, "O2-1 debe mostrar holgura = 4 en x1 <= 10");

const html22 = ctx.PyBook.optTemplates.renderLesson(catalog, o22, spec22);
assert.match(html22, /Múltiples óptimos/, "O2-2 debe cubrir múltiples óptimos");
assert.match(html22, /Infactible/, "O2-2 debe cubrir infactibilidad");
assert.match(html22, /no acotado/i, "O2-2 debe cubrir objetivo no acotado");

const html23 = ctx.PyBook.optTemplates.renderLesson(catalog, o23, spec23);
assert.match(html23, /no acotada/i, "O2-3 debe cubrir región factible no acotada");
assert.match(html23, /\(3, 3\).*Z\* = 240/, "O2-3 debe mostrar óptimo finito (3, 3) con Z* = 240");

const unbGraphRoot = makeFakeElement("div");
spec23.mount({
  querySelector: (s) => (s === "#opt-o2-3-graph" ? unbGraphRoot : null),
});
assert.match(unbGraphRoot.innerHTML, /<svg[^>]*opt-lp-svg/, "O2-3 debe renderizar gráfico comparativo");
assert.match(unbGraphRoot.innerHTML, /FINITO en \(3, 3\)/, "O2-3 debe confirmar óptimo finito sobre región no acotada");

console.log("  ✅ O2-1 (gráfico interactivo, recta de nivel, agregar restricciones, holguras/redundancia) verificado");
console.log("  ✅ O2-2 (óptimo único, múltiples óptimos, infactibilidad, no acotado) verificado");
console.log("  ✅ O2-3 (región factible no acotada con óptimo finito) verificado");
