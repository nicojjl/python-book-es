#!/usr/bin/env node
/**
 * Prueba de integración simulada de js/judge.js en DOM mínimo (Node VM):
 * Ejecuta clic real en "Paso a paso", "Ejecutar" y "Comprobar" sobre un Problem Set
 * para atrapar ReferenceError (como editorsByFile / test.hidden / userCode) antes del push.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { loadAllBookData } from "./load-book.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { exercises } = loadAllBookData(ROOT);

console.log("=== TEST DE INTEGRACIÓN DOM DE js/judge.js E HIGIENE .gitignore ===");

// 1. Verificar .gitignore bloquea *.zip
const gitignore = fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8");
assert.ok(gitignore.includes("*.zip"), ".gitignore debe ignorar *.zip para evitar binarios en Git");
console.log("  ✅ .gitignore bloquea *.zip");

// 2. DOM mínimo capaz de ejecutar enhanceExerciseJudges y sus clicks
class MiniClassList {
  constructor(str = "") {
    this.set = new Set(String(str).split(/\s+/).filter(Boolean));
  }
  add(...cls) { cls.forEach((c) => this.set.add(c)); }
  remove(...cls) { cls.forEach((c) => this.set.delete(c)); }
  toggle(c, force) {
    if (force === undefined) this.set.has(c) ? this.set.delete(c) : this.set.add(c);
    else force ? this.set.add(c) : this.set.delete(c);
  }
  contains(c) { return this.set.has(c); }
}

class MiniEl {
  constructor(tag = "div", cls = "", attrs = {}) {
    this.tagName = tag.toUpperCase();
    this.classList = new MiniClassList(cls);
    this.dataset = { ...attrs };
    this.attributes = { ...attrs };
    this.listeners = {};
    this._innerHTML = "";
    this.textContent = "";
    this.value = "";
    this.disabled = false;
    this.style = {};
    this._childrenBySelector = {};
  }
  set innerHTML(v) { this._innerHTML = String(v); }
  get innerHTML() { return this._innerHTML; }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  async click() {
    for (const fn of this.listeners.click || []) {
      await fn({ preventDefault() {}, target: this });
    }
  }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] ?? null; }
  removeAttribute(k) { delete this.attributes[k]; }
  closest() { return null; }
  querySelector(sel) { return this._childrenBySelector[sel] || null; }
  querySelectorAll(sel) {
    const v = this._childrenBySelector[sel];
    return Array.isArray(v) ? v : v ? [v] : [];
  }
}

const ex = exercises["ej-pset-m9"];
assert.ok(ex, "Debe existir ej-pset-m9");

const mount = new MiniEl("div", "exercise-mount", { exerciseId: ex.id });
const ta = new MiniEl("textarea", "code-editor", { file: ex.filename });
ta.value = ex.solution;
const outputEl = new MiniEl("pre", "code-output hidden");
const debugPanel = new MiniEl("div", "debug-panel hidden");
const reportEl = new MiniEl("div", "judge-report hidden");
const solvedBadge = new MiniEl("span", "exercise-solved-badge hidden");
const errorAlertEl = new MiniEl("div", "judge-error-alert sr-only");
const copyBtn = new MiniEl("button", "code-btn copy-btn");
const resetBtn = new MiniEl("button", "code-btn reset-btn");
const debugBtn = new MiniEl("button", "code-btn debug-btn");
const runBtn = new MiniEl("button", "code-btn run-btn");
const checkBtn = new MiniEl("button", "code-btn check-btn");
const hintBtn = new MiniEl("button", "code-btn hint-btn");
const hintsList = new MiniEl("ol", "hints-list hidden");
const hintsStatus = new MiniEl("span", "hints-status");
const unlockBtn = new MiniEl("button", "code-btn unlock-solution-btn hidden");
const solGateMsg = new MiniEl("p", "solution-gate-msg");
const solDetails = new MiniEl("details", "exercise-solution hidden");
const loadSolBtn = new MiniEl("button", "code-btn load-solution-btn");

mount._childrenBySelector = {
  ".code-editor": [ta],
  ".code-output": outputEl,
  ".debug-panel": debugPanel,
  ".judge-report": reportEl,
  ".exercise-solved-badge": solvedBadge,
  ".judge-error-alert": errorAlertEl,
  ".copy-btn": copyBtn,
  ".reset-btn": resetBtn,
  ".debug-btn": debugBtn,
  ".run-btn": runBtn,
  ".check-btn": checkBtn,
  ".hint-btn": hintBtn,
  ".hints-list": hintsList,
  ".hints-status": hintsStatus,
  ".unlock-solution-btn": unlockBtn,
  ".solution-gate-msg": solGateMsg,
  ".exercise-solution": solDetails,
  ".load-solution-btn": loadSolBtn,
  ".code-tab-btn": [],
};

let debugCalledWith = null;
let styleCalledWith = null;
let debugPanelRendered = false;

const storageMem = new Map();
let mockPyOut = "0 0\n";
let mockPythonOk = true;
const sandbox = {
  console,
  setTimeout,
  clearTimeout,
  CustomEvent: class CustomEvent { constructor(t, o) { this.type = t; this.detail = o?.detail; } },
  window: null,
  document: {
    querySelectorAll(sel) {
      return sel.includes("exercise-mount") ? [mount] : [];
    },
  },
  BOOK_EXERCISES: { [ex.id]: ex },
  PyBook: {
    escapeHtml: (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
    highlightPython: (s) => String(s || ""),
    setupHighlightedEditor: () => ({ sync() {} }),
    storage: {
      KEYS: {
        SOLVED_EXERCISES: { key: "pybook_solved_exercises" },
        EXERCISE_DRAFTS: { key: "pybook_exercise_drafts" },
        USED_SOLUTION: { key: "pybook_used_solution_v1" },
        HINTS_USED: { key: "pybook_hints_used_v1" },
        FAILED_ATTEMPTS: { key: "pybook_attempts_v1" },
      },
      get: (k, fb) => (storageMem.has(k) ? storageMem.get(k) : fb),
      set: (k, v) => storageMem.set(k, v),
      remove: (k) => storageMem.delete(k),
    },
    runPythonCode: async () => ({ ok: mockPythonOk, rawOutput: mockPyOut, output: mockPyOut }),
    runWithInlineInput: async () => ({ ok: true, rawOutput: "OK\n", output: "OK\n" }),
    runAstCheck: async (_code, checks) => checks.map((c) => ({ ok: true, message: c.message || "OK" })),
    runDebugTrace: async (code) => {
      debugCalledWith = code;
      return { steps: [{ event: "line", line: 1, func: "<module>", locals: {}, stdout: "" }], truncated: false };
    },
    renderDebugPanel: (_el, _code, res) => {
      debugPanelRendered = Array.isArray(res.steps) && res.steps.length > 0;
    },
    runStyleCheck: async (code) => {
      styleCalledWith = code;
      return { report: { score: 100, issues: [] } };
    },
  },
};
sandbox.window = sandbox;
sandbox.window.dispatchEvent = () => {};
sandbox.navigator = { clipboard: { writeText: async () => {} } };

const markupSandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/highlighter.js"), "utf8"), markupSandbox);
sandbox.PyBook.html = markupSandbox.window.PyBook.html;

// Cargar hints-logic.js y judge.js en el sandbox
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/hints-logic.js"), "utf8"), sandbox, { filename: "js/hints-logic.js" });
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/judge.js"), "utf8"), sandbox, { filename: "js/judge.js" });

ex.hints = [{ level: 1, text: "Usa <code>with</code> <img src=x>" }];
sandbox.PyBook.enhanceExerciseJudges();
await hintBtn.click();
assert.match(String(hintsList.innerHTML), /Usa <code>with<\/code> &lt;img/);
assert.doesNotMatch(String(hintsList.innerHTML), /\[object Object\]|<img/);
assert.ok(mount.innerHTML.includes("pset-badge"), "Debe renderizar .pset-badge");
assert.ok(mount.innerHTML.includes("design-guide-box"), "Debe renderizar .design-guide-box");

// Test click en "Paso a paso"
await debugBtn.click();
assert.ok(debugCalledWith && debugCalledWith.includes("calcular_tarifa_estacionamiento"), "Paso a paso debe trazar el código actual sin ReferenceError");
assert.ok(debugPanelRendered, "renderDebugPanel debe ejecutarse tras Paso a paso");
assert.ok(!debugPanel.innerHTML.includes("Error al trazar"), "No debe haber Error al trazar");
console.log("  ✅ Clic en '🔍 Paso a paso' ejecutado sin errores");

// Test click en "Comprobar"
await checkBtn.click();
assert.ok(!reportEl.innerHTML.includes("Error al evaluar"), `No debe haber Error al evaluar: ${reportEl.innerHTML}`);
assert.ok(styleCalledWith && styleCalledWith.includes("calcular_tarifa_estacionamiento"), "Comprobar debe invocar runStyleCheck(mainCode)");
assert.ok(reportEl.innerHTML.includes("Estilo y diseño (PEP 8"), "Comprobar debe renderizar sección 3 PEP 8");
assert.ok(reportEl.innerHTML.includes("judge-hidden-tag"), "Comprobar debe etiquetar casos ocultos");
console.log("  ✅ Clic en '✓ Comprobar' ejecutado sin errores (tests + AST + PEP 8 + casos ocultos)");


// Test D7: diff por línea, pista contextual, categoría en ocultos y primer fallo primero
mockPyOut = "wrong output\n"; ex.tests[0].hidden = false;
delete ex.tests[0].expectedLines; delete ex.tests[0].expectedNumericLines; ex.tests[0].expectedOutput = "WRONG OUTPUT";
await checkBtn.click();
assert.ok(reportEl.innerHTML.includes("judge-diff"), "D7: debe mostrar diff por línea");
assert.ok(reportEl.innerHTML.includes("mayúscula o minúscula"), "D7: debe mostrar pista contextual de mayúsculas");
assert.ok(reportEl.innerHTML.includes("judge-more-fails"), "D7: debe mostrar primero el primer fallo y colapsar los demás");
assert.ok(reportEl.innerHTML.includes("Categoría: falla un caso"), "D7: caso oculto debe mostrar categoría");
console.log("  ✅ D7 verificado (diff por línea, pista contextual, categoría oculta y primer fallo primero)");

ex.tests[0].vars = { dato: "<visible>" };
ex.tests[0].args = ["argumento-visible"];
ex.tests[0].appendCode = "print('llamada-visible')";
const hidden = ex.tests.find(test => test.hidden);
hidden.vars = { secreto: "dato-interno" };
hidden.args = ["argumento-interno"];
hidden.appendCode = "print('llamada-interna')";
mockPythonOk = false;
for (const [message, hint] of [
  ["SyntaxError: invalid syntax", /sintaxis y la sangría/],
  ["ValueError: dato", /se detuvo mientras se ejecutaba/],
  ["Se agotó el tiempo.", /trabajo que hace tu algoritmo/],
]) {
  mockPyOut = message;
  await checkBtn.click();
  assert.match(reportEl.innerHTML, hint);
  assert.match(reportEl.innerHTML, /&lt;visible&gt;/);
  assert.match(reportEl.innerHTML, /argumento-visible/);
  assert.match(reportEl.innerHTML, /llamada-visible/);
  assert.doesNotMatch(reportEl.innerHTML, /dato-interno|argumento-interno|llamada-interna/);
}
console.log("\n✅ test:judge-dom OK.");
