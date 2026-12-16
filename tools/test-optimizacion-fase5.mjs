#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

console.log("=== TESTS OPTIMIZACIÓN FASE 5 (MOTOR DE ANIMACIONES) ===");

function makeNode(tag = "div") {
  const classes = new Set();
  const attrs = new Map();
  const listeners = new Map();
  const children = [];
  let textVal = "";
  const node = {
    tagName: tag.toUpperCase(),
    type: "",
    value: "",
    disabled: false,
    open: false,
    isConnected: true,
    parentElement: null,
    style: {},
    dataset: {},
    options: [],
    set className(v) { classes.clear(); String(v).split(/\s+/).filter(Boolean).forEach((c) => classes.add(c)); },
    get className() { return [...classes].join(" "); },
    classList: {
      add: (...cs) => cs.forEach((c) => classes.add(c)),
      remove: (...cs) => cs.forEach((c) => classes.delete(c)),
      contains: (c) => classes.has(c),
    },
    get children() { return children; },
    get textContent() {
      if (children.length) return children.map((c) => c.textContent).join("");
      return textVal;
    },
    set textContent(v) {
      children.length = 0;
      textVal = String(v);
    },
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
    removeAttribute: (k) => attrs.delete(k),
    addEventListener: (ev, fn) => {
      if (!listeners.has(ev)) listeners.set(ev, []);
      listeners.get(ev).push(fn);
    },
    dispatchEvent: (ev) => {
      for (const fn of listeners.get(ev.type) || []) fn(ev);
    },
    click() {
      if (!this.disabled) this.dispatchEvent({ type: "click", preventDefault() {}, stopPropagation() {} });
    },
    append(...items) {
      for (const it of items) {
        if (typeof it === "string") {
          const t = makeNode("#text");
          t.textContent = it;
          children.push(t);
        } else if (it) {
          it.parentElement = node;
          children.push(it);
        }
      }
      if (node.tagName === "SELECT") {
        node.options = children;
      }
    },
    replaceChildren(...items) {
      children.length = 0;
      textVal = "";
      node.append(...items);
    },
    closest: () => null,
    querySelector: (sel) => {
      const cls = sel.startsWith(".") ? sel.slice(1) : null;
      const walk = (arr) => {
        for (const c of arr) {
          if (cls && c.classList?.contains(cls)) return c;
          const found = walk(c.children || []);
          if (found) return found;
        }
        return null;
      };
      return walk(children);
    },
    matches: () => false,
    focus() {},
  };
  return node;
}

class FakeMutationObserver {
  observe() {}
  disconnect() {}
}

let reducedMotionFlag = false;
const sandbox = {
  window: null,
  console,
  MutationObserver: FakeMutationObserver,
  Option: function Option(text, value) {
    const o = makeNode("option");
    o.textContent = text;
    o.value = String(value);
    return o;
  },
  document: {
    readyState: "complete",
    documentElement: {
      hasAttribute: () => false,
    },
    createElement: (tag) => makeNode(tag),
    querySelectorAll: () => [],
  },
  matchMedia: () => ({
    get matches() { return reducedMotionFlag; },
    addEventListener() {},
    removeEventListener() {},
  }),
  setInterval,
  clearInterval,
};
sandbox.window = sandbox;
sandbox.PyBook = { widgets: { register() {} }, _ctx: {} };

for (const file of ["js/app/html.js", "js/highlighter.js", "js/widgets/stepper.js", "js/optimizacion-templates.js", "js/optimizacion-o1-1.js"]) {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), sandbox, { filename: file });
}
sandbox.PyBook._ctx = { html: sandbox.PyBook.html, raw: sandbox.PyBook.raw };

assert.equal(typeof sandbox.PyBook.mountStepper, "function", "stepper.js debe exponer PyBook.mountStepper");
assert.equal(typeof sandbox.PyBook.optTemplates.mountOptStepper, "function");

const root = makeNode("div");
const animSrc = fs.readFileSync(path.join(ROOT, "js/optimizacion-o1-1.js"), "utf8");
assert.ok(animSrc.includes('kind: "compare"'));
assert.ok(animSrc.includes("Decisión matemática"));
assert.ok(animSrc.includes("Por qué cambia el estado"));
assert.ok(animSrc.includes("textAlternative:"));

// Montar usando el spec de O1-1
const fakeArticle = {
  querySelector: (sel) => (sel === "#opt-o1-1-anim" ? root : null),
};
await sandbox.PyBook.optLessonSpecs["opt-o1-1"].mount(fakeArticle);

const fullText = () => root.textContent;
assert.ok(fullText().includes("Optimización · Animación didáctica"));
assert.ok(fullText().includes("Anterior"));
assert.ok(fullText().includes("Siguiente"));
assert.ok(fullText().includes("Reproducir"));
assert.ok(fullText().includes("Reiniciar"));
assert.ok(fullText().includes("0.5×") && fullText().includes("1×") && fullText().includes("2×"));
assert.ok(fullText().includes("Paso 1 de 4"));
assert.ok(fullText().includes("Explicación textual equivalente"));
assert.ok(fullText().includes("Decisión matemática"));
assert.ok(fullText().includes("Por qué cambia el estado"));

// Navegación por teclado (ArrowRight -> Paso 2, ArrowLeft -> Paso 1)
root.dispatchEvent({ type: "keydown", key: "ArrowRight", target: root, preventDefault() {}, stopPropagation() {} });
assert.ok(fullText().includes("Paso 2 de 4"));
root.dispatchEvent({ type: "keydown", key: "ArrowLeft", target: root, preventDefault() {}, stopPropagation() {} });
assert.ok(fullText().includes("Paso 1 de 4"));

// Optimización permite el avance explícito de estados discretos con movimiento reducido.
reducedMotionFlag = true;
const rootRM = makeNode("div");
await sandbox.PyBook.optTemplates.mountOptStepper(rootRM, {
  id: "test-rm",
  title: "Test RM",
  kind: "compare",
  steps: [
    { say: "Paso 1.", items: [{ label: "Decisión", detail: "D1" }], textAlternative: "Alt 1" },
    { say: "Paso 2.", items: [{ label: "Decisión", detail: "D2" }], textAlternative: "Alt 2" },
  ],
});
const playBtn = rootRM.querySelector(".stepper-play");
assert.equal(playBtn.disabled, false, "El avance explícito debe estar disponible con movimiento reducido");
assert.equal(playBtn.textContent, "Reproducir", "La reproducción debe esperar una acción del usuario");

console.log("  ✅ Motor stepper adaptado: controles coherentes, teclado, velocidad, reduced-motion y explicación textual verificados");
