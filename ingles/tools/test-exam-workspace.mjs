#!/usr/bin/env node
/**
 * Pruebas unitarias e integración en DOM mínimo para ingles/js/exam-workspace.js:
 * - grade() (normalización, apóstrofos tipográficos, rango y palabra clave en transform)
 * - Cálculo de resultado (< 75 % vs >= 75 %) en simulacro completo y por destreza
 * - Expiración del temporizador (al renderizar con deadline vencido y por tick del reloj)
 * - Persistencia en localStorage (readbook_exam_practice_v1) y claves separadas por modo
 * - Reanudación y contentRevision (borrador legado vs flujo Parte 5)
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const BANK_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/exam-bank.js"), "utf8");
const PART5_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/exam-reading-part5.js"), "utf8");
const WORKSPACE_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/exam-workspace.js"), "utf8");

function createMockDOM() {
  class MockNode {
    constructor(tag = "div", ns = null) {
      this.tagName = tag.toUpperCase();
      this.namespaceURI = ns;
      this.children = [];
      this.parentNode = null;
      this.listeners = {};
      this.attributes = {};
      this.dataset = {};
      this._textContent = "";
      this._className = "";
      this.id = "";
      this.type = "";
      this.value = "";
      this.disabled = false;
      this.checked = false;
      this.hidden = false;
      this.max = 0;
      this.rows = 0;
      this.tabIndex = 0;
      this.lang = "";
      this.autocomplete = "";
      this.htmlFor = "";
      this.name = "";
      this.style = {
        _props: {},
        getPropertyValue: (k) => this.style._props[k] || "",
        setProperty: (k, v) => { this.style._props[k] = String(v); },
      };
    }
    get className() { return this._className; }
    set className(v) { this._className = String(v || ""); }
    get textContent() {
      if (this.children.length === 0) return this._textContent;
      return this._textContent + this.children.map((c) => (typeof c === "string" ? c : c.textContent)).join("");
    }
    set textContent(v) {
      this._textContent = String(v ?? "");
      this.children = [];
    }
    get lastChild() {
      return this.children[this.children.length - 1] || null;
    }
    get options() {
      return this.children.filter((c) => c instanceof MockNode && c.tagName === "OPTION");
    }
    append(...nodes) {
      for (const node of nodes) {
        if (typeof node === "string") {
          const txt = new MockNode("#text");
          txt._textContent = node;
          txt.parentNode = this;
          this.children.push(txt);
        } else if (node) {
          node.parentNode = this;
          this.children.push(node);
        }
      }
      if (this.tagName === "SELECT" && !this.value && this.options.length > 0) {
        this.value = this.options[0].value || this.options[0].textContent;
      }
    }
    replaceChildren(...nodes) {
      this.children = [];
      this._textContent = "";
      this.append(...nodes);
    }
    setAttribute(k, v) {
      this.attributes[k] = String(v);
      if (k === "class") this._className = String(v);
      if (k === "id") this.id = String(v);
    }
    getAttribute(k) {
      if (k === "class") return this._className;
      return this.attributes[k] ?? null;
    }
    addEventListener(ev, fn) {
      (this.listeners[ev] = this.listeners[ev] || []).push(fn);
    }
    dispatch(ev, eventObj = {}) {
      for (const fn of this.listeners[ev] || []) {
        fn({ preventDefault() {}, target: this, ...eventObj });
      }
    }
    click() {
      if (this.disabled) return;
      if (this.tagName === "INPUT" && this.type === "radio") {
        this.checked = true;
        this.dispatch("change");
      }
      this.dispatch("click");
    }
    focus() {}
    matches(sel) {
      if (sel.startsWith("#")) return this.id === sel.slice(1);
      if (sel.startsWith(".")) {
        const cls = sel.slice(1);
        return this._className.split(/\s+/).includes(cls);
      }
      if (sel === "[data-exam-notice]") return "examNotice" in this.dataset;
      return this.tagName === sel.toUpperCase();
    }
    querySelectorAll(sel) {
      const parts = sel.trim().split(/\s+/);
      const findMatches = (root, selector) => {
        const out = [];
        const walk = (node) => {
          for (const child of node.children) {
            if (child instanceof MockNode) {
              if (child.matches(selector)) out.push(child);
              walk(child);
            }
          }
        };
        walk(root);
        return out;
      };
      let current = [this];
      for (const part of parts) {
        const next = [];
        for (const node of current) next.push(...findMatches(node, part));
        current = next;
      }
      return current;
    }
    querySelector(sel) {
      return this.querySelectorAll(sel)[0] || null;
    }
  }

  const rootEl = new MockNode("html");
  const bodyEl = new MockNode("body");
  const appEl = new MockNode("div");
  appEl.id = "exam-app";
  const themeEl = new MockNode("select");
  themeEl.id = "exam-theme";
  for (const v of ["paper", "light", "coal", "ayu"]) {
    const opt = new MockNode("option");
    opt.value = v;
    opt.textContent = v;
    themeEl.append(opt);
  }
  themeEl.value = "paper";
  bodyEl.append(themeEl, appEl);
  rootEl.append(bodyEl);

  const document = {
    documentElement: rootEl,
    body: bodyEl,
    createElement: (tag) => new MockNode(tag),
    createElementNS: (ns, tag) => new MockNode(tag, ns),
    querySelector: (sel) => {
      if (sel === "#exam-app") return appEl;
      if (sel === "#exam-theme") return themeEl;
      return rootEl.querySelector(sel);
    },
    querySelectorAll: (sel) => rootEl.querySelectorAll(sel),
  };

  return { document, appEl, themeEl };
}

function mountWorkspace({ storageStore = {}, initialTime = 1_700_000_000_000 } = {}) {
  const { document, appEl } = createMockDOM();
  let now = initialTime;
  let nextTimerId = 1;
  const intervals = new Map();

  class MockDate extends Date {
    constructor(...args) {
      super(...(args.length ? args : [now]));
    }
    static now() {
      return now;
    }
  }

  const localStorage = {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(storageStore, k) ? storageStore[k] : null),
    setItem: (k, v) => { storageStore[k] = String(v); },
    removeItem: (k) => { delete storageStore[k]; },
  };

  const sandbox = {
    document,
    location: { search: "" },
    URLSearchParams,
    localStorage,
    Date: MockDate,
    setInterval: (fn, ms) => {
      const id = nextTimerId++;
      intervals.set(id, { fn, ms });
      return id;
    },
    clearInterval: (id) => {
      intervals.delete(id);
    },
    ReadBookVoices: { cancelAll() {}, speakText: () => ({}) },
    ReadBookSpeechRec: { isSupported: () => false },
    Map,
    Set,
    Array,
    Object,
    JSON,
    Number,
    String,
    Math,
    MutationObserver: class { observe() {} disconnect() {} },
    ResizeObserver: class { observe() {} disconnect() {} },
    addEventListener() {},
  };
  sandbox.window = sandbox;

  vm.runInNewContext(BANK_CODE, sandbox, { filename: "ingles/js/exam-bank.js" });
  vm.runInNewContext(PART5_CODE, sandbox, { filename: "ingles/js/exam-reading-part5.js" });
  vm.runInNewContext(WORKSPACE_CODE, sandbox, { filename: "ingles/js/exam-workspace.js" });

  const findButtons = (text) =>
    appEl.querySelectorAll("button").filter((b) =>
      typeof text === "string" ? b.textContent === text : text.test(b.textContent)
    );
  const clickButton = (text) => {
    const btn = findButtons(text)[0];
    assert.ok(btn, `Botón no encontrado: ${text}`);
    btn.click();
    return btn;
  };
  const setInput = (val) => {
    const input = appEl.querySelector("input") || appEl.querySelector("textarea");
    assert.ok(input, "No se encontró input/textarea");
    input.value = val;
    input.dispatch("input");
  };
  const selectLevel = (level) => {
    const sel = appEl.querySelector("select");
    assert.ok(sel, "No se encontró selector de nivel");
    sel.value = level;
    sel.dispatch("change");
  };
  const setDuration = (minutes) => {
    const sel = appEl.querySelector("#exam-duration");
    assert.ok(sel, "No se encontró selector de tiempo");
    sel.value = String(minutes);
    sel.dispatch("change");
  };
  const selectModeAndLevel = (modeName, level) => {
    clickButton(new RegExp(`^${modeName}`));
    selectLevel(level);
  };

  return {
    appEl,
    sandbox,
    storageStore,
    getRecords: () => JSON.parse(storageStore.readbook_exam_practice_v1 || "{}"),
    setNow: (t) => { now = t; },
    getNow: () => now,
    tickIntervals: () => {
      for (const { fn } of intervals.values()) fn();
    },
    activeIntervalCount: () => intervals.size,
    findButtons,
    clickButton,
    setInput,
    selectLevel,
    setDuration,
    selectModeAndLevel,
  };
}

function answerB2Complete(ctx, { correctObjectiveCount = 12, useCurlyApostrophe = false, badTransform = null } = {}) {
  const spec = ctx.sandbox.ReadBookExamBank.B2[0];
  const paper = ctx.sandbox.ReadBookPartFive.B2[0];
  let objIndex = 0;

  const chooseRadio = (targetText) => {
    const radios = ctx.appEl.querySelectorAll("input").filter((r) => r.type === "radio");
    const target = radios.find((r) => r.value === targetText) || radios[0];
    target.click();
  };

  // 0: Grammar (MC)
  const gCorrect = spec.grammar[1][spec.grammar[2]];
  const gWrong = spec.grammar[1].find((o) => o !== gCorrect);
  chooseRadio(objIndex++ < correctObjectiveCount ? gCorrect : gWrong);
  ctx.clickButton("Siguiente");

  // 1: Cloze
  const cAns = spec.cloze[1].split("|")[0];
  ctx.setInput(objIndex++ < correctObjectiveCount ? `  ${cAns.toUpperCase()}  ` : "wronggap");
  ctx.clickButton("Siguiente");

  // 2: Formation
  ctx.setInput(objIndex++ < correctObjectiveCount ? spec.formation[2] : "wrongword");
  ctx.clickButton("Siguiente");

  // 3: Transform
  let tAns = spec.transform[3][0];
  if (useCurlyApostrophe) tAns = tAns.replace(/'/g, "’");
  if (badTransform !== null) {
    tAns = badTransform;
    objIndex++;
  } else if (objIndex++ >= correctObjectiveCount) {
    tAns = "wrong transform answer";
  }
  ctx.setInput(tAns);
  ctx.clickButton("Siguiente");

  // 4..9: Part 5 (6 questions on one screen)
  const fieldsets = ctx.appEl.querySelectorAll("fieldset");
  assert.equal(fieldsets.length, 6, "B2 Part 5 debe mostrar 6 preguntas");
  paper.questions.forEach(([, opts, rightIdx], qIdx) => {
    const radios = fieldsets[qIdx].querySelectorAll("input").filter((r) => r.type === "radio");
    const wantCorrect = objIndex++ < correctObjectiveCount;
    const chosenIdx = wantCorrect ? rightIdx : (rightIdx + 1) % opts.length;
    radios[chosenIdx].click();
  });
  ctx.clickButton("Siguiente");

  // 10: Listening MC
  const lCorrect = spec.listen[2][spec.listen[3]];
  const lWrong = spec.listen[2].find((o) => o !== lCorrect);
  chooseRadio(objIndex++ < correctObjectiveCount ? lCorrect : lWrong);
  ctx.clickButton("Siguiente");

  // 11: Listening detail
  const lDetail = spec.listen[5][0];
  ctx.setInput(objIndex++ < correctObjectiveCount ? lDetail : "wrongdetail");
  ctx.clickButton("Siguiente");

  // Writing + Speaking
  const openCount = spec.write.length + spec.speak.length;
  for (let i = 0; i < openCount; i++) {
    ctx.setInput("Sample open response for task " + (i + 1));
    if (i < openCount - 1) ctx.clickButton("Siguiente");
  }
}

console.log("=== TEST DE EXAM-WORKSPACE.JS ===");

// 1. grade() + umbral < 75% vs >= 75% + confirmación
{
  // 1a. 8 de 12 (66.7% < 75%) -> bloquea completitud y ofrece Nuevo intento
  const ctx = mountWorkspace();
  ctx.selectModeAndLevel("Simulacro completo", "B2");
  ctx.clickButton("Iniciar Versión A");
  ctx.clickButton("Empezar certamen");
  answerB2Complete(ctx, { correctObjectiveCount: 8 });
  ctx.clickButton("Entregar");
  assert.ok(ctx.appEl.textContent.includes("8 de 12 respuestas objetivas correctas"));
  assert.ok(ctx.appEl.textContent.includes("al menos el 75 %"));
  assert.equal(ctx.findButtons("Confirmar revisión de Writing y Speaking").length, 0);
  assert.equal(ctx.findButtons("Nuevo intento").length, 1);
  console.log("  ✅ Umbral < 75% (8/12) bloquea aprobación y ofrece Nuevo intento");

  // 1b. Transformación fuera de rango o sin palabra clave falla aunque sea similar
  const ctxRange = mountWorkspace();
  ctxRange.selectModeAndLevel("Simulacro completo", "B2");
  ctxRange.clickButton("Iniciar Versión A");
  ctxRange.clickButton("Empezar certamen");
  // Pone 1 sola palabra (fuera de rango 2-5)
  answerB2Complete(ctxRange, { correctObjectiveCount: 12, badTransform: "advice" });
  ctxRange.clickButton("Entregar");
  assert.ok(
    ctxRange.appEl.textContent.includes("11 de 12 respuestas objetivas correctas"),
    "Transformación fuera de rango debe fallar"
  );
  console.log("  ✅ grade() rechaza transformación fuera de rango de palabras / sin palabra clave");

  // 1c. Exactamente 9 de 12 (75%) -> permite confirmar y pasa a passed
  const ctxPass = mountWorkspace();
  ctxPass.selectModeAndLevel("Simulacro completo", "B2");
  ctxPass.clickButton("Iniciar Versión A");
  ctxPass.clickButton("Empezar certamen");
  answerB2Complete(ctxPass, { correctObjectiveCount: 9 });
  ctxPass.clickButton("Entregar");
  assert.ok(ctxPass.appEl.textContent.includes("9 de 12 respuestas objetivas correctas"));
  ctxPass.clickButton("Confirmar revisión de Writing y Speaking");
  assert.ok(ctxPass.appEl.textContent.includes("Versión completada."));
  assert.equal(ctxPass.getRecords()["B2-A"].status, "passed");
  console.log("  ✅ Umbral >= 75% (9/12) permite confirmar y guarda estado passed");
}

// 2. Normalización en grade() (mayúsculas, espacios, apóstrofos tipográficos)
{
  const ctx = mountWorkspace();
  ctx.selectModeAndLevel("Simulacro completo", "B2");
  ctx.clickButton("Iniciar Versión A");
  ctx.clickButton("Empezar certamen");
  answerB2Complete(ctx, { correctObjectiveCount: 12, useCurlyApostrophe: true });
  ctx.clickButton("Entregar");
  assert.ok(ctx.appEl.textContent.includes("12 de 12 respuestas objetivas correctas"));
  console.log("  ✅ grade() normaliza espacios, mayúsculas y apóstrofos tipográficos");
}

// 3. Modo por destreza aislado del simulacro completo
{
  const store = {};
  const ctx = mountWorkspace({ storageStore: store });
  ctx.selectModeAndLevel("Reading", "B2");
  ctx.clickButton("Iniciar Versión A");
  ctx.clickButton("Empezar certamen");
  const paper = ctx.sandbox.ReadBookPartFive.B2[0];
  const fieldsets = ctx.appEl.querySelectorAll("fieldset");
  assert.equal(fieldsets.length, 6);
  paper.questions.forEach(([, , rightIdx], qIdx) => {
    const radios = fieldsets[qIdx].querySelectorAll("input").filter((r) => r.type === "radio");
    radios[rightIdx].click();
  });
  ctx.clickButton("Entregar");
  assert.ok(ctx.appEl.textContent.includes("6 de 6 respuestas objetivas correctas"));
  ctx.clickButton("Guardar práctica revisada");
  const records = ctx.getRecords();
  assert.equal(records["B2-A-Reading"].status, "passed");
  assert.equal(records["B2-A"], undefined, "El modo Reading no debe marcar como completado el simulacro completo");
  console.log("  ✅ Modo por destreza usa clave separada (B2-A-Reading) y no contamina B2-A");
}

// 4. Expiración del temporizador (tick del reloj y deadline vencido al abrir)
{
  const store = {};
  const t0 = 1_700_000_000_000;
  const ctx = mountWorkspace({ storageStore: store, initialTime: t0 });
  ctx.selectModeAndLevel("Simulacro completo", "B1");
  ctx.clickButton("Iniciar Versión A");
  ctx.setDuration(10);
  ctx.clickButton("Empezar certamen");
  assert.equal(ctx.activeIntervalCount(), 1, "Debe iniciar intervalo de reloj");
  assert.equal(ctx.getRecords()["B1-A"].deadline, t0 + 10 * 60000);

  // Avanza el reloj hasta exactamente el deadline y dispara tick()
  ctx.setNow(t0 + 10 * 60000);
  ctx.tickIntervals();
  assert.equal(ctx.getRecords()["B1-A"].status, "expired");
  assert.ok(ctx.appEl.textContent.includes("Se acabó el tiempo."));
  assert.equal(ctx.findButtons("Nuevo intento").length, 1);
  console.log("  ✅ Temporizador expira al llegar a 0 en tick() y guarda status=expired");

  // Deadline vencido antes de reabrir en nueva sesión
  const store2 = {
    readbook_exam_practice_v1: JSON.stringify({
      "B1-B": { status: "active", deadline: t0 - 1000, index: 0, plays: 0, answers: [], contentRevision: 1 },
    }),
  };
  const ctx2 = mountWorkspace({ storageStore: store2, initialTime: t0 });
  ctx2.selectModeAndLevel("Simulacro completo", "B1");
  ctx2.clickButton("Continuar Versión B");
  assert.equal(ctx2.getRecords()["B1-B"].status, "expired");
  assert.ok(ctx2.appEl.textContent.includes("Se acabó el tiempo."));
  console.log("  ✅ Reanudar intento con deadline vencido expira inmediatamente");
}

// 5. Persistencia entre sesiones y contentRevision (borrador legado vs Parte 5)
{
  const store = {};
  const ctx1 = mountWorkspace({ storageStore: store });
  ctx1.selectModeAndLevel("Simulacro completo", "C2");
  ctx1.clickButton("Iniciar Versión A");
  ctx1.clickButton("Empezar certamen");
  ctx1.clickButton("Siguiente"); // index = 1 (Cloze)
  ctx1.setInput("only");

  // Simula recarga de página con el mismo localStorage
  const ctx2 = mountWorkspace({ storageStore: store });
  ctx2.selectModeAndLevel("Simulacro completo", "C2");
  assert.ok(ctx2.appEl.textContent.includes("En curso"));
  ctx2.clickButton("Continuar Versión A");
  assert.ok(ctx2.appEl.textContent.includes("Pregunta 2 de 17"));
  assert.equal(ctx2.appEl.querySelector("input").value, "only");
  console.log("  ✅ Persistencia conserva índice y respuestas tras recarga simulada");

  // Borrador legado sin contentRevision === 1 usa spec.read (12 items en C2)
  const legacyStore = {
    readbook_exam_practice_v1: JSON.stringify({
      "C2-A": { status: "active", deadline: null, index: 4, plays: 0, answers: [] },
    }),
  };
  const ctxLegacy = mountWorkspace({ storageStore: legacyStore });
  ctxLegacy.selectModeAndLevel("Simulacro completo", "C2");
  ctxLegacy.clickButton("Continuar Versión A");
  assert.ok(ctxLegacy.appEl.textContent.includes("Pregunta 5 de 12"));
  console.log("  ✅ Reanudación sin contentRevision=1 mantiene flujo legado de 12 preguntas (spec.read)");
}

console.log("✅ test-exam-workspace OK (todas las pruebas pasaron).");
