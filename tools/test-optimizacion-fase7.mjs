import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

function makeFakeElement(tag = "div") {
  const listeners = new Map();
  const children = [];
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
    dispatchEvent: (ev) => {
      for (const fn of listeners.get(ev.type) || []) fn(ev);
    },
    click: () => {
      for (const fn of listeners.get("click") || []) fn({ target: el, preventDefault() {} });
    },
    appendChild: (c) => {
      children.push(c);
      return c;
    },
    querySelector: () => null,
    querySelectorAll: () => [],
  };
  return el;
}

function makeSandbox() {
  const storage = new Map();
  const windowObj = {
    BOOK_MANIFEST: { modules: [], chapters: [], assetHashes: {} },
    matchMedia: () => ({ matches: false }),
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k),
    },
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
      progress: {
        getOptCompletedSet: () => new Set(),
      },
    },
  };
  windowObj.window = windowObj;
  windowObj.document = {
    documentElement: makeFakeElement("html"),
    createElement: (tag) => makeFakeElement(tag),
  };
  return vm.createContext(windowObj);
}

console.log("=== TESTS OPTIMIZACIÓN FASE 7 (O1 · FORMULACIÓN Y FACTIBILIDAD) ===");

const loaderCode = fs.readFileSync("js/loader.js", "utf8");
assert.match(loaderCode, /optimizacion-o1-2-3\.js/, "loader.js debe cargar optimizacion-o1-2-3.js");

const ctx = makeSandbox();
vm.runInContext(fs.readFileSync("js/widgets/stepper.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-templates.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("js/optimizacion-o1-2-3.js", "utf8"), ctx);

const catalog = JSON.parse(fs.readFileSync("optimizacion/data/catalog.json", "utf8"));
const o1Mod = catalog.modules.find((m) => m.id === "opt-o1");
const o12 = o1Mod.lessons.find((l) => l.id === "opt-o1-2");
const o13 = o1Mod.lessons.find((l) => l.id === "opt-o1-3");

const spec12 = ctx.PyBook.optLessonSpecs["opt-o1-2"];
const spec13 = ctx.PyBook.optLessonSpecs["opt-o1-3"];
assert.ok(spec12 && spec13, "Deben existir specs para opt-o1-2 y opt-o1-3");

const html12 = ctx.PyBook.optTemplates.renderLesson(catalog, o12, spec12);
assert.match(html12, /CSP/, "O1-2 debe explicar CSP");
assert.match(html12, /COP/, "O1-2 debe explicar COP");
assert.match(html12, /I_t = I_\{t-1\} \+ x_t - d_t/, "O1-2 debe incluir balance de inventario multiperíodo");
assert.match(html12, /opt-o1-2-anim/, "O1-2 debe montar animación stepper");
assert.match(html12, /opt-o1-2-ejercicios/, "O1-2 debe montar ejercicios autónomos");

const html13 = ctx.PyBook.optTemplates.renderLesson(catalog, o13, spec13);
assert.match(html13, /Óptimo local/, "O1-3 debe contrastar óptimo local");
assert.match(html13, /Óptimo global/, "O1-3 debe contrastar óptimo global");
assert.match(html13, /Enunciado incompleto|audita/i, "O1-3 debe enseñar auditoría de enunciados");
assert.match(html13, /opt-o1-3-anim/, "O1-3 debe montar animación stepper");
assert.match(html13, /opt-o1-3-ejercicios/, "O1-3 debe montar ejercicios autónomos");

// Verify interactive exercise logic in O1-2 (Ex3) and O1-3 (Ex3) using miniature DOM
function testInteractiveO12Ex3() {
  const inputs = {
    "[data-ex3-x1]": { value: "35" },
    "[data-ex3-x2]": { value: "15" },
    "[data-ex3-x3]": { value: "25" },
  };
  const fb = makeFakeElement("p");
  const btn = makeFakeElement("button");
  const root = {
    innerHTML: "",
    querySelector(sel) {
      if (sel === "[data-fb-ex3]") return fb;
      if (sel === "[data-check-ex3]") return btn;
      if (inputs[sel]) return inputs[sel];
      return makeFakeElement("div");
    },
    querySelectorAll: () => [],
  };
  spec12.mount({
    querySelector: (s) => (s === "#opt-o1-2-ejercicios" ? root : null),
  });
  btn.click();
  assert.equal(fb.dataset.state, "ok", "O1-2 Ej3 debe validar (35,15,25) como óptimo Z*=3525");
  assert.match(fb.textContent, /3525/, "O1-2 Ej3 debe reportar Z*=3525");

  inputs["[data-ex3-x2]"].value = "5";
  btn.click();
  assert.equal(fb.dataset.state, "err", "O1-2 Ej3 debe detectar infactibilidad si I_2 < 5");
}

function testInteractiveO13Ex3() {
  const selects = {
    "[data-ex3-vars]": { value: "ok" },
    "[data-ex3-bal]": { value: "ok" },
    "[data-ex3-cap]": { value: "ok" },
    "[data-ex3-obj]": { value: "ok" },
  };
  const fb = makeFakeElement("p");
  const btn = makeFakeElement("button");
  const root = {
    innerHTML: "",
    querySelector(sel) {
      if (sel === "[data-fb-ex3]") return fb;
      if (sel === "[data-check-ex3]") return btn;
      if (selects[sel]) return selects[sel];
      return makeFakeElement("div");
    },
    querySelectorAll: () => [],
  };
  spec13.mount({
    querySelector: (s) => (s === "#opt-o1-3-ejercicios" ? root : null),
  });
  btn.click();
  assert.equal(fb.dataset.state, "ok", "O1-3 Ej3 debe validar la formulación completa del encargo nuevo");
  assert.match(fb.textContent, /Formulación íntegra validada/, "O1-3 Ej3 debe confirmar formulación lista");

  selects["[data-ex3-bal]"].value = "bad";
  btn.click();
  assert.equal(fb.dataset.state, "err", "O1-3 Ej3 debe señalar balance incorrecto");
}

testInteractiveO12Ex3();
testInteractiveO13Ex3();

console.log("  ✅ O1-2 (conjuntos/índices, CSP vs COP, balance multiperíodo) verificado");
console.log("  ✅ O1-3 (factibilidad, óptimo local/global, auditoría y encargo integrador) verificado");
