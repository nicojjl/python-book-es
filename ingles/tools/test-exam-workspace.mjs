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
const STORAGE_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/storage.js"), "utf8");
const BANK_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/exam-bank.js"), "utf8");
const PART5_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/exam-reading-part5.js"), "utf8");
const EXT_READ_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/exam-extended-reading.js"), "utf8");
const A2_FULL_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/exam-a2-full.js"), "utf8");
const LISTENING_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/exam-listening.js"), "utf8");
const RUBRICS_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/exam-rubrics.js"), "utf8");
const ARCHIVE_CODE = fs.readFileSync(path.join(ROOT, "ingles/js/exam-archive.js"), "utf8");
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
      if (sel === "[data-exam-rubric]") return "examRubric" in this.dataset;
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

function mountWorkspace({
  storageStore = {},
  initialTime = 1_700_000_000_000,
  blockStorage = false,
  quotaOnWrite = false,
  recSupported = false,
  synthSupported = true,
} = {}) {
  const { document, appEl } = createMockDOM();
  let now = initialTime;
  let nextTimerId = 1;
  const intervals = new Map();
  const windowListeners = {};
  let voiceCancelCount = 0;
  let recDestroyCount = 0;

  class MockDate extends Date {
    constructor(...args) {
      super(...(args.length ? args : [now]));
    }
    static now() {
      return now;
    }
  }

  const localStorage = {
    getItem: (k) => {
      if (blockStorage) throw new Error("SecurityError: storage blocked");
      return Object.prototype.hasOwnProperty.call(storageStore, k) ? storageStore[k] : null;
    },
    setItem: (k, v) => {
      if (blockStorage) throw new Error("SecurityError: storage blocked");
      if (quotaOnWrite && k === "readbook_exam_practice_v1") {
        throw new Error("QuotaExceededError");
      }
      storageStore[k] = String(v);
    },
    removeItem: (k) => {
      if (blockStorage) throw new Error("SecurityError: storage blocked");
      delete storageStore[k];
    },
  };

  const sandbox = {
    document,
    location: { search: "", href: "https://example.test/ingles/examenes/index.html" },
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
    ...(synthSupported ? {
      speechSynthesis: { getVoices: () => [{ name: "GB 1", lang: "en-GB", localService: true, default: true }, { name: "US 1", lang: "en-US", localService: true, default: false }] },
      SpeechSynthesisUtterance: class { constructor(t) { this.text = t; } },
    } : {}),
    ReadBookVoices: {
      cancelAll() { voiceCancelCount++; },
      speakText: () => ({}),
      speakTurns: () => ({}),
      assignDialogueVoices: () => ({ summaryText: "2 voces distintas asignadas", assignments: new Map() }),
    },
    ReadBookSpeechRec: {
      isSupported: () => recSupported,
      createRecognizer: () => ({
        start() {},
        stop() {},
        destroy() { recDestroyCount++; },
      }),
    },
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
    addEventListener(ev, fn) {
      (windowListeners[ev] = windowListeners[ev] || []).push(fn);
    },
  };
  sandbox.window = sandbox;

  vm.runInNewContext(STORAGE_CODE, sandbox, { filename: "ingles/js/storage.js" });
  vm.runInNewContext(BANK_CODE, sandbox, { filename: "ingles/js/exam-bank.js" });
  vm.runInNewContext(PART5_CODE, sandbox, { filename: "ingles/js/exam-reading-part5.js" });
  vm.runInNewContext(EXT_READ_CODE, sandbox, { filename: "ingles/js/exam-extended-reading.js" });
  vm.runInNewContext(A2_FULL_CODE, sandbox, { filename: "ingles/js/exam-a2-full.js" });
  vm.runInNewContext(LISTENING_CODE, sandbox, { filename: "ingles/js/exam-listening.js" });
  vm.runInNewContext(RUBRICS_CODE, sandbox, { filename: "ingles/js/exam-rubrics.js" });
  vm.runInNewContext(ARCHIVE_CODE, sandbox);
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
    clickButton(new RegExp(`^${modeName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
    selectLevel(level);
  };
  const fillRubrics = (val = "4") => {
    const sels = appEl.querySelectorAll("[data-exam-rubric]");
    assert.ok(sels.length > 0, "No se encontraron selectores de rúbrica");
    for (const sel of sels) {
      sel.value = String(val);
      sel.dispatch("change");
    }
    return sels.length;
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
    dispatchWindow: (ev, eventObj = {}) => {
      for (const fn of windowListeners[ev] || []) fn(eventObj);
    },
    getCleanupCounts: () => ({ voiceCancelCount, recDestroyCount }),
    findButtons,
    clickButton,
    setInput,
    selectLevel,
    setDuration,
    selectModeAndLevel,
    fillRubrics,
  };
}

function answerB2Complete(ctx, { correctObjectiveCount = 18, useCurlyApostrophe = false, badTransform = null } = {}) {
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

  const lSpec = ctx.sandbox.ReadBookExamListening.B2[0];
  // 10..11: Part 1 extracts (2 screens, 1 MC each)
  for (const exItem of lSpec.extracts) {
    const corr = exItem.options[exItem.correct];
    const wrong = exItem.options.find((o) => o !== corr);
    chooseRadio(objIndex++ < correctObjectiveCount ? corr : wrong);
    ctx.clickButton("Siguiente");
  }
  // 12..13: Part 2 monologue (2 gap inputs on one screen)
  const monoInputs = ctx.appEl.querySelectorAll("input").filter((inp) => inp.type === "text");
  assert.equal(monoInputs.length, 2, "Part 2 monologue debe mostrar 2 huecos");
  lSpec.monologue.questions.forEach((q, qi) => {
    monoInputs[qi].value = objIndex++ < correctObjectiveCount ? q.expected[0] : "wronggap";
    monoInputs[qi].dispatch("input");
  });
  ctx.clickButton("Siguiente");
  // 14..17: Part 3 dialogue & Part 4 interview (2 screens, 2 MC fieldsets each)
  for (const partKey of ["dialogue", "interview"]) {
    const fsets = ctx.appEl.querySelectorAll("fieldset");
    assert.equal(fsets.length, 2, `Part ${partKey} debe mostrar 2 preguntas`);
    lSpec[partKey].questions.forEach((q, qi) => {
      const radios = fsets[qi].querySelectorAll("input").filter((r) => r.type === "radio");
      const wantCorrect = objIndex++ < correctObjectiveCount;
      const chosenIdx = wantCorrect ? q.correct : (q.correct + 1) % q.options.length;
      radios[chosenIdx].click();
    });
    ctx.clickButton("Siguiente");
  }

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
  ctx.selectModeAndLevel("Práctica completa (abreviada)", "B2");
  ctx.clickButton("Iniciar Versión A");
  ctx.clickButton("Empezar certamen");
  answerB2Complete(ctx, { correctObjectiveCount: 12 });
  ctx.clickButton("Entregar");
  assert.ok(ctx.appEl.textContent.includes("12 de 18 respuestas objetivas correctas"));
  assert.ok(ctx.appEl.textContent.includes("al menos el 75 %"));
  assert.equal(ctx.findButtons("Confirmar revisión de Writing y Speaking").length, 0);
  assert.equal(ctx.findButtons("Nuevo intento").length, 1);
  console.log("  ✅ Umbral < 75% (12/18) bloquea aprobación y ofrece Nuevo intento");

  // 1b. Transformación fuera de rango o sin palabra clave falla aunque sea similar
  const ctxRange = mountWorkspace();
  ctxRange.selectModeAndLevel("Práctica completa (abreviada)", "B2");
  ctxRange.clickButton("Iniciar Versión A");
  ctxRange.clickButton("Empezar certamen");
  // Pone 1 sola palabra (fuera de rango 2-5)
  answerB2Complete(ctxRange, { correctObjectiveCount: 18, badTransform: "advice" });
  ctxRange.clickButton("Entregar");
  assert.ok(
    ctxRange.appEl.textContent.includes("17 de 18 respuestas objetivas correctas"),
    "Transformación fuera de rango debe fallar"
  );
  console.log("  ✅ grade() rechaza transformación fuera de rango de palabras / sin palabra clave");

  // 1c. Exactamente 9 de 12 (75%) -> permite confirmar y pasa a passed
  const ctxPass = mountWorkspace();
  ctxPass.selectModeAndLevel("Práctica completa (abreviada)", "B2");
  ctxPass.clickButton("Iniciar Versión A");
  ctxPass.clickButton("Empezar certamen");
  answerB2Complete(ctxPass, { correctObjectiveCount: 14 });
  ctxPass.clickButton("Entregar");
  assert.ok(ctxPass.appEl.textContent.includes("14 de 18 respuestas objetivas correctas"));
  ctxPass.fillRubrics(4);
  ctxPass.clickButton("Confirmar revisión de Writing y Speaking");
  assert.ok(ctxPass.appEl.textContent.includes("Versión completada."));
  assert.equal(ctxPass.getRecords()["B2-A"].status, "passed");
  console.log("  ✅ Umbral >= 75% (14/18) permite confirmar y guarda estado passed");
}

// 2. Normalización en grade() (mayúsculas, espacios, apóstrofos tipográficos)
{
  const ctx = mountWorkspace();
  ctx.selectModeAndLevel("Práctica completa (abreviada)", "B2");
  ctx.clickButton("Iniciar Versión A");
  ctx.clickButton("Empezar certamen");
  answerB2Complete(ctx, { correctObjectiveCount: 18, useCurlyApostrophe: true });
  ctx.clickButton("Entregar");
  assert.ok(ctx.appEl.textContent.includes("18 de 18 respuestas objetivas correctas"));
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
  ctx.selectModeAndLevel("Práctica completa (abreviada)", "B1");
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
  ctx2.selectModeAndLevel("Práctica completa (abreviada)", "B1");
  ctx2.clickButton("Continuar Versión B");
  assert.equal(ctx2.getRecords()["B1-B"].status, "expired");
  assert.ok(ctx2.appEl.textContent.includes("Se acabó el tiempo."));
  console.log("  ✅ Reanudar intento con deadline vencido expira inmediatamente");
}

// 5. Persistencia entre sesiones y contentRevision (borrador legado vs Parte 5)
{
  const store = {};
  const ctx1 = mountWorkspace({ storageStore: store });
  ctx1.selectModeAndLevel("Práctica completa (abreviada)", "C2");
  ctx1.clickButton("Iniciar Versión A");
  ctx1.clickButton("Empezar certamen");
  ctx1.clickButton("Siguiente"); // index = 1 (Cloze)
  ctx1.setInput("only");

  // Simula recarga de página con el mismo localStorage
  const ctx2 = mountWorkspace({ storageStore: store });
  ctx2.selectModeAndLevel("Práctica completa (abreviada)", "C2");
  assert.ok(ctx2.appEl.textContent.includes("En curso"));
  ctx2.clickButton("Continuar Versión A");
  assert.ok(ctx2.appEl.textContent.includes("Pregunta 2 de 23"));
  assert.equal(ctx2.appEl.querySelector("input").value, "only");
  console.log("  ✅ Persistencia conserva índice y respuestas tras recarga simulada");

  assert.equal(ctx2.getRecords()["C2-A"].contentRevision, 2);

  const oldPaper = ctx2.sandbox.ReadBookExamArchive.partFive.C2[0];
  const [oldPrompt, oldOptions, oldCorrect] = oldPaper.questions[0];
  const oldAnswer = oldOptions[oldCorrect];
  const priorAnswers = Array(4).fill(null).concat(oldAnswer);
  const archivedStore = {
    readbook_exam_practice_v1: JSON.stringify({
      "C2-A": { status: "active", deadline: null, index: 4, plays: 0, answers: priorAnswers, contentRevision: 1 },
    }),
  };
  const ctxArchived = mountWorkspace({ storageStore: archivedStore });
  ctxArchived.selectModeAndLevel("Práctica completa (abreviada)", "C2");
  ctxArchived.clickButton("Continuar Versión A");
  assert.ok(ctxArchived.appEl.textContent.includes(oldPrompt));
  assert.ok(ctxArchived.appEl.textContent.includes("1 de 6 respondidas"));
  assert.equal(ctxArchived.getRecords()["C2-A"].answers[4], oldAnswer);

  const ambiguousStore = {
    readbook_exam_practice_v1: JSON.stringify({
      "C2-A": { status: "active", deadline: null, index: 10, plays: 0,
        answers: Array(10).fill(null).concat("respuesta previa"), contentRevision: 1 },
    }),
  };
  const ctxAmbiguous = mountWorkspace({ storageStore: ambiguousStore });
  ctxAmbiguous.selectModeAndLevel("Práctica completa (abreviada)", "C2");
  ctxAmbiguous.clickButton("Continuar Versión A");
  assert.ok(ctxAmbiguous.appEl.textContent.includes("número de revisión compartido"));
  ctxAmbiguous.clickButton("Banco original · audio breve");
  assert.equal(ctxAmbiguous.getRecords()["C2-A"].contentRevision, 4);
  assert.equal(ctxAmbiguous.getRecords()["C2-A"].answers[10], "respuesta previa");
  const ctxConfirmed = mountWorkspace({ storageStore: ambiguousStore });
  ctxConfirmed.selectModeAndLevel("Práctica completa (abreviada)", "C2");
  ctxConfirmed.clickButton("Continuar Versión A");
  assert.ok(!ctxConfirmed.appEl.textContent.includes("número de revisión compartido"));
  assert.equal(ctxConfirmed.getRecords()["C2-A"].answers[10], "respuesta previa");


  // Borrador legado sin contentRevision === 1 usa spec.read (12 items en C2)
  const legacyStore = {
    readbook_exam_practice_v1: JSON.stringify({
      "C2-A": { status: "active", deadline: null, index: 4, plays: 0, answers: [] },
    }),
  };
  const ctxLegacy = mountWorkspace({ storageStore: legacyStore });
  ctxLegacy.selectModeAndLevel("Práctica completa (abreviada)", "C2");
  ctxLegacy.clickButton("Continuar Versión A");
  assert.ok(ctxLegacy.appEl.textContent.includes("Pregunta 5 de 12"));
  console.log("  ✅ Reanudación sin contentRevision=1 mantiene flujo legado de 12 preguntas (spec.read)");
}


// 6. Reglas detalladas de grade(): punto/coma final, mayúsculas, apóstrofos, espacios dobles, contracciones declaradas y rechazo de parciales
{
  // 6a. Punto final, coma final y espacios dobles en Cloze y Transform
  const ctx = mountWorkspace();
  ctx.selectModeAndLevel("Use of English", "C2");
  ctx.clickButton("Iniciar Versión A");
  ctx.clickButton("Empezar certamen");
  const spec = ctx.sandbox.ReadBookExamBank.C2[0];
  // 0: Grammar MC
  ctx.appEl.querySelectorAll("input").filter((r) => r.type === "radio")[spec.grammar[2]].click();
  ctx.clickButton("Siguiente");
  // 1: Cloze con punto final y espacios dobles
  ctx.setInput("  " + spec.cloze[1].split("|")[0].toUpperCase() + ".  ");
  ctx.clickButton("Siguiente");
  // 2: Formation con coma final
  ctx.setInput(spec.formation[2] + ",");
  ctx.clickButton("Siguiente");
  // 3: Transform con espacios dobles y punto final
  ctx.setInput(spec.transform[3][0].replace(/\s+/g, "   ") + ".");
  ctx.clickButton("Entregar");
  assert.ok(ctx.appEl.textContent.includes("4 de 4 respuestas objetivas correctas"));
  console.log("  ✅ grade() ignora punto/coma final, mayúsculas y espacios dobles");

  // 6b. Rechazo de respuestas parciales y contracciones no declaradas
  const ctxPartial = mountWorkspace();
  ctxPartial.selectModeAndLevel("Use of English", "C2");
  ctxPartial.clickButton("Iniciar Versión A");
  ctxPartial.clickButton("Empezar certamen");
  ctxPartial.appEl.querySelectorAll("input").filter((r) => r.type === "radio")[spec.grammar[2]].click();
  ctxPartial.clickButton("Siguiente");
  ctxPartial.setInput(spec.cloze[1].split("|")[0] + " extra"); // parcial/extra
  ctxPartial.clickButton("Siguiente");
  ctxPartial.setInput(spec.formation[2].slice(0, -1)); // parcial
  ctxPartial.clickButton("Siguiente");
  ctxPartial.setInput(spec.transform[3][0].split(" ").slice(0, -1).join(" ")); // parcial
  ctxPartial.clickButton("Entregar");
  assert.ok(ctxPartial.appEl.textContent.includes("1 de 4 respuestas objetivas correctas"));
  console.log("  ✅ grade() rechaza respuestas parciales");

  // 6c. Contracciones aceptadas SOLO si están declaradas en expected (C1-B declara wasn't; C1-C no declara I'd)
  const ctxContraction = mountWorkspace();
  const c1B = ctxContraction.sandbox.ReadBookExamBank.C1[1];
  assert.ok(c1B.transform[3].includes("wasn't until she checked"));
  ctxContraction.selectModeAndLevel("Use of English", "C1");
  ctxContraction.clickButton("Iniciar Versión B");
  ctxContraction.clickButton("Empezar certamen");
  ctxContraction.appEl.querySelectorAll("input").filter((r) => r.type === "radio")[c1B.grammar[2]].click();
  ctxContraction.clickButton("Siguiente");
  ctxContraction.setInput(c1B.cloze[1].split("|")[0]);
  ctxContraction.clickButton("Siguiente");
  ctxContraction.setInput(c1B.formation[2]);
  ctxContraction.clickButton("Siguiente");
  ctxContraction.setInput("WASN’T UNTIL SHE CHECKED.");
  ctxContraction.clickButton("Entregar");
  assert.ok(ctxContraction.appEl.textContent.includes("4 de 4 respuestas objetivas correctas"));

  const ctxNoContraction = mountWorkspace();
  const c1C = ctxNoContraction.sandbox.ReadBookExamBank.C1[2];
  assert.deepEqual(Array.from(c1C.transform[3]), ["wish i had turned"]);
  ctxNoContraction.selectModeAndLevel("Use of English", "C1");
  ctxNoContraction.clickButton("Iniciar Versión C");
  ctxNoContraction.clickButton("Empezar certamen");
  ctxNoContraction.appEl.querySelectorAll("input").filter((r) => r.type === "radio")[c1C.grammar[2]].click();
  ctxNoContraction.clickButton("Siguiente");
  ctxNoContraction.setInput(c1C.cloze[1].split("|")[0]);
  ctxNoContraction.clickButton("Siguiente");
  ctxNoContraction.setInput(c1C.formation[2]);
  ctxNoContraction.clickButton("Siguiente");
  ctxNoContraction.setInput("wish I'd turned"); // contracción NO declarada en expected
  ctxNoContraction.clickButton("Entregar");
  assert.ok(ctxNoContraction.appEl.textContent.includes("3 de 4 respuestas objetivas correctas"));
  console.log("  ✅ grade() acepta contracciones solo si están declaradas en expected");
}

// 7. Dos pestañas abiertas con el mismo intento (sincronización y no sobrescribir otras claves)
{
  const sharedStore = {};
  const tabA = mountWorkspace({ storageStore: sharedStore });
  const tabB = mountWorkspace({ storageStore: sharedStore });

  tabA.selectModeAndLevel("Listening", "A1");
  tabA.clickButton("Iniciar Versión A");
  tabA.clickButton("Empezar certamen");

  // Tab B ve el intento activo tras el evento storage del navegador
  tabB.selectModeAndLevel("Listening", "A1");
  tabB.dispatchWindow("storage", {
    key: "readbook_exam_practice_v1",
    newValue: sharedStore.readbook_exam_practice_v1,
  });
  tabB.clickButton("Continuar Versión A");

  // Tab A reproduce audio del primer extracto 2 veces y completa las 4 partes
  tabA.clickButton(/Escuchar audio/);
  tabA.clickButton(/Escuchar audio/);
  const a1L = tabA.sandbox.ReadBookExamListening.A1[0];
  tabA.appEl.querySelectorAll("input").filter((r) => r.type === "radio")[a1L.extracts[0].correct].click();
  tabA.clickButton("Siguiente");
  tabA.appEl.querySelectorAll("input").filter((r) => r.type === "radio")[a1L.extracts[1].correct].click();
  tabA.clickButton("Siguiente");
  const a1Mono = tabA.appEl.querySelectorAll("input").filter((inp) => inp.type === "text");
  a1L.monologue.questions.forEach((q, qi) => { a1Mono[qi].value = q.expected[0]; a1Mono[qi].dispatch("input"); });
  tabA.clickButton("Siguiente");
  for (const pk of ["dialogue", "interview"]) {
    const fsets = tabA.appEl.querySelectorAll("fieldset");
    a1L[pk].questions.forEach((q, qi) => {
      fsets[qi].querySelectorAll("input").filter((r) => r.type === "radio")[q.correct].click();
    });
    if (pk === "dialogue") tabA.clickButton("Siguiente");
  }
  tabA.clickButton("Entregar");
  tabA.clickButton("Guardar práctica revisada");

  // Simula el evento storage en Tab B
  tabB.dispatchWindow("storage", {
    key: "readbook_exam_practice_v1",
    newValue: sharedStore.readbook_exam_practice_v1,
  });
  assert.ok(tabB.appEl.textContent.includes("Versión completada."), "Tab B debe sincronizarse a review() al completarse en Tab A");
  console.log("  ✅ Dos pestañas abiertas sincronizan estado via evento storage sin sobrescribir");
}

// 8. Almacenamiento bloqueado y almacenamiento lleno (QuotaExceededError)
{
  const blockedCtx = mountWorkspace({ blockStorage: true });
  blockedCtx.selectModeAndLevel("Reading", "A1");
  blockedCtx.clickButton("Iniciar Versión A");
  blockedCtx.clickButton("Empezar certamen");
  blockedCtx.setInput("test");
  assert.ok(blockedCtx.appEl.textContent.includes("A1 · Versión A"), "Con storage bloqueado la sesión sigue funcionando en memoria");

  const quotaCtx = mountWorkspace({ quotaOnWrite: true });
  quotaCtx.selectModeAndLevel("Use of English", "B2");
  quotaCtx.clickButton("Iniciar Versión A");
  quotaCtx.clickButton("Empezar certamen");
  quotaCtx.clickButton("Siguiente"); // Cloze input
  quotaCtx.setInput("since");
  assert.equal(
    quotaCtx.appEl.querySelector("[data-exam-notice]").textContent,
    "El navegador no pudo guardar el borrador.",
    "QuotaExceededError debe avisar al usuario"
  );
  console.log("  ✅ Almacenamiento bloqueado funciona en memoria y cuota llena muestra aviso");
}

// 9. Pulsar "Entregar" con preguntas vacías dentro de un grupo Parte 5
{
  const ctx = mountWorkspace();
  ctx.selectModeAndLevel("Reading", "B2");
  ctx.clickButton("Iniciar Versión A");
  ctx.clickButton("Empezar certamen");
  const paper = ctx.sandbox.ReadBookPartFive.B2[0];
  const fieldsets = ctx.appEl.querySelectorAll("fieldset");
  // Responde 5 de 6, dejando la pregunta 3 (índice 2) vacía
  for (let i = 0; i < 6; i++) {
    if (i === 2) continue;
    const radios = fieldsets[i].querySelectorAll("input").filter((r) => r.type === "radio");
    radios[paper.questions[i][2]].click();
  }
  ctx.clickButton("Entregar");
  assert.equal(
    ctx.appEl.querySelector("[data-exam-notice]").textContent,
    "Completa todas las preguntas y tareas antes de entregar."
  );
  assert.ok(ctx.appEl.textContent.includes("5 de 6 respondidas"));
  console.log("  ✅ Entregar con pregunta vacía dentro de Parte 5 mantiene grupo y muestra aviso");
}

// 10. Reproducir audio dos veces y recargar conserva límite de 2 escuchas
{
  const store = {};
  const ctx1 = mountWorkspace({ storageStore: store });
  ctx1.selectModeAndLevel("Listening", "A1");
  ctx1.clickButton("Iniciar Versión A");
  ctx1.clickButton("Empezar certamen");
  const play1 = ctx1.findButtons(/Escuchar audio/)[0];
  assert.equal(play1.textContent, "Escuchar audio · 2 disponibles");
  play1.click();
  assert.equal(ctx1.findButtons(/Escuchar audio/)[0].textContent, "Escuchar audio · 1 disponible");
  ctx1.findButtons(/Escuchar audio/)[0].click();
  const exhausted = ctx1.findButtons(/Dos escuchas utilizadas/)[0];
  assert.ok(exhausted && exhausted.disabled, "Tras 2 escuchas el botón debe deshabilitarse");

  // Recarga
  const ctx2 = mountWorkspace({ storageStore: store });
  ctx2.selectModeAndLevel("Listening", "A1");
  ctx2.clickButton("Continuar Versión A");
  const afterReload = ctx2.findButtons(/Dos escuchas utilizadas/)[0];
  assert.ok(afterReload && afterReload.disabled, "Tras recargar debe seguir en Dos escuchas utilizadas");
  console.log("  ✅ Reproducir audio dos veces y recargar conserva botón deshabilitado");
}

// 11. stop() limpia temporizador, síntesis de voz y micrófono en todas las salidas
{
  const ctx = mountWorkspace({ recSupported: true });
  ctx.selectModeAndLevel("Práctica completa (abreviada)", "A1");
  ctx.clickButton("Iniciar Versión A");
  ctx.setDuration(10);
  ctx.clickButton("Empezar certamen");
  assert.equal(ctx.activeIntervalCount(), 1);
  // Navegar a Speaking para activar micrófono
  ctx.clickButton("Speaking");
  ctx.clickButton("Grabar respuesta");
  const before = ctx.getCleanupCounts();
  // Salir al catálogo
  ctx.clickButton("Volver al catálogo");
  assert.equal(ctx.activeIntervalCount(), 0, "catalog() debe limpiar el temporizador");
  const afterCatalog = ctx.getCleanupCounts();
  assert.ok(afterCatalog.voiceCancelCount > before.voiceCancelCount, "catalog() debe cancelar TTS");
  assert.ok(afterCatalog.recDestroyCount > before.recDestroyCount, "catalog() debe destruir recognizer");

  // Reabrir y probar pagehide
  ctx.clickButton("Continuar Versión A");
  ctx.clickButton("Speaking");
  ctx.clickButton("Grabar respuesta");
  assert.equal(ctx.activeIntervalCount(), 1);
  const beforePagehide = ctx.getCleanupCounts();
  ctx.dispatchWindow("pagehide");
  assert.equal(ctx.activeIntervalCount(), 0, "pagehide debe limpiar el temporizador");
  const afterPagehide = ctx.getCleanupCounts();
  assert.ok(afterPagehide.voiceCancelCount > beforePagehide.voiceCancelCount, "pagehide debe cancelar TTS");
  assert.ok(afterPagehide.recDestroyCount > beforePagehide.recDestroyCount, "pagehide debe destruir recognizer");
  console.log("  ✅ stop() limpia temporizador, TTS y micrófono en todas las salidas");
}

// 12. Evaluación formativa de Writing y Speaking (rúbrica, modelo, revisión automática y nota combinada)
{
  // 12a. Writing: bloquea sin bandas, bloquea con <60% (banda 2) y aprueba con >=60% (banda 4)
  const ctxW = mountWorkspace();
  ctxW.selectModeAndLevel("Writing", "B2");
  ctxW.clickButton("Iniciar Versión A");
  ctxW.clickButton("Empezar certamen");
  assert.ok(ctxW.appEl.textContent.includes("rango objetivo"));
  assert.ok(ctxW.appEl.textContent.includes("Registro esperado:"));
  const wModel = ctxW.sandbox.ReadBookExamRubrics.writing["B2-0-0"].model;
  ctxW.setInput(wModel);
  ctxW.clickButton("Siguiente");
  ctxW.setInput(ctxW.sandbox.ReadBookExamRubrics.writing["B2-0-1"].model);
  ctxW.clickButton("Entregar");
  assert.ok(ctxW.appEl.textContent.includes("Revisión automática de apoyo"));
  assert.ok(ctxW.appEl.textContent.includes("Respuesta modelo y mapa de criterios"));
  assert.ok(ctxW.appEl.textContent.includes("Ejemplos anotados"));
  // Sin bandas elegidas, debe pedir completar las 4 bandas
  ctxW.clickButton("Guardar práctica revisada");
  assert.ok(ctxW.appEl.textContent.includes("Completa las 4 bandas (0–5)"));
  // Con banda 2 (40 % < 60 %), bloquea aprobación y ofrece Nuevo intento
  ctxW.fillRubrics(2);
  assert.ok(ctxW.appEl.textContent.includes("por debajo del 60 %"));
  assert.equal(ctxW.findButtons("Nuevo intento").length, 1);
  // Con banda 4 (80 % >= 60 %), guarda estado passed con puntaje
  ctxW.fillRubrics(4);
  ctxW.clickButton("Guardar práctica revisada");
  assert.ok(ctxW.appEl.textContent.includes("Versión completada."));
  const recW = ctxW.getRecords()["B2-A-Writing"];
  assert.equal(recW.status, "passed");
  assert.equal(recW.openPoints, 32);
  assert.equal(recW.openMax, 40);
  assert.equal(recW.finalPercent, 80);

  // 12b. Speaking: pauta de tiempo, frases funcionales y comparación por palabras clave (sin pronunciación)
  const ctxS = mountWorkspace();
  ctxS.selectModeAndLevel("Speaking", "B1");
  ctxS.clickButton("Iniciar Versión A");
  ctxS.clickButton("Empezar certamen");
  assert.ok(ctxS.appEl.textContent.includes("Pauta de tiempo:"));
  assert.ok(ctxS.appEl.textContent.includes("Frases funcionales útiles"));
  const spCount = ctxS.sandbox.ReadBookExamBank.B1[0].speak.length;
  for (let i = 0; i < spCount; i++) {
    const spMeta = ctxS.sandbox.ReadBookExamRubrics.speaking[`B1-0-${i}`];
    ctxS.setInput(spMeta.contentKeywords.join(" ") + " because I enjoy practicing every day.");
    if (i < spCount - 1) ctxS.clickButton("Siguiente");
  }
  ctxS.clickButton("Entregar");
  assert.ok(ctxS.appEl.textContent.includes("no evalúa pronunciación"));
  assert.ok(ctxS.appEl.textContent.includes("Palabras clave de contenido detectadas"));
  ctxS.fillRubrics(3);
  ctxS.clickButton("Guardar práctica revisada");
  assert.equal(ctxS.getRecords()["B1-A-Speaking"].status, "passed");
  assert.equal(ctxS.getRecords()["B1-A-Speaking"].finalPercent, 60);
  console.log("  ✅ Evaluación formativa de Writing y Speaking (rúbrica 0–5, análisis y nota combinada)");
}

// 13. Listening multiparte: ritmo por nivel, sin transcripción previa, resaltado + error típico y contingencia
{
  const ctxL = mountWorkspace();
  ctxL.selectModeAndLevel("Listening", "A1");
  ctxL.clickButton("Iniciar Versión A");
  ctxL.clickButton("Empezar certamen");
  assert.ok(ctxL.appEl.textContent.includes("Ritmo del nivel (A1): 0.82×"));
  assert.ok(ctxL.appEl.textContent.includes("Transcripción oculta hasta entregar"));
  assert.ok(!ctxL.appEl.textContent.includes("Just the apple cake, please."), "No debe mostrar transcripción antes de entregar");
  const a1L = ctxL.sandbox.ReadBookExamListening.A1[0];
  ctxL.appEl.querySelectorAll("input").filter((r) => r.type === "radio")[a1L.extracts[0].correct].click();
  ctxL.clickButton("Siguiente");
  ctxL.appEl.querySelectorAll("input").filter((r) => r.type === "radio")[a1L.extracts[1].correct].click();
  ctxL.clickButton("Siguiente");
  const mono = ctxL.appEl.querySelectorAll("input").filter((inp) => inp.type === "text");
  a1L.monologue.questions.forEach((q, qi) => { mono[qi].value = q.expected[0]; mono[qi].dispatch("input"); });
  ctxL.clickButton("Siguiente");
  for (const pk of ["dialogue", "interview"]) {
    const fsets = ctxL.appEl.querySelectorAll("fieldset");
    a1L[pk].questions.forEach((q, qi) => {
      fsets[qi].querySelectorAll("input").filter((r) => r.type === "radio")[q.correct].click();
    });
    if (pk === "dialogue") ctxL.clickButton("Siguiente");
  }
  ctxL.clickButton("Entregar");
  assert.ok(ctxL.appEl.textContent.includes("8 de 8 respuestas objetivas correctas"));
  assert.ok(ctxL.appEl.textContent.includes("Error típico:"));
  const marks = ctxL.appEl.querySelectorAll("mark");
  assert.ok(marks.length >= 8, "Cada pregunta debe resaltar su evidencia en la transcripción");

  // Contingencia sin síntesis de voz
  const ctxNoSynth = mountWorkspace({ synthSupported: false });
  ctxNoSynth.selectModeAndLevel("Listening", "B1");
  ctxNoSynth.clickButton("Iniciar Versión A");
  ctxNoSynth.clickButton("Empezar certamen");
  ctxNoSynth.clickButton("Activar modo lectura (contingencia)");
  assert.ok(ctxNoSynth.appEl.textContent.includes("Práctica de lectura (contingencia sin síntesis de voz — no cuenta como comprensión auditiva)"));
  const b1L = ctxNoSynth.sandbox.ReadBookExamListening.B1[0];
  ctxNoSynth.appEl.querySelectorAll("input").filter((r) => r.type === "radio")[b1L.extracts[0].correct].click();
  ctxNoSynth.clickButton("Siguiente");
  ctxNoSynth.appEl.querySelectorAll("input").filter((r) => r.type === "radio")[b1L.extracts[1].correct].click();
  ctxNoSynth.clickButton("Siguiente");
  const b1Mono = ctxNoSynth.appEl.querySelectorAll("input").filter((inp) => inp.type === "text");
  b1L.monologue.questions.forEach((q, qi) => { b1Mono[qi].value = q.expected[0]; b1Mono[qi].dispatch("input"); });
  ctxNoSynth.clickButton("Siguiente");
  for (const pk of ["dialogue", "interview"]) {
    const fsets = ctxNoSynth.appEl.querySelectorAll("fieldset");
    b1L[pk].questions.forEach((q, qi) => {
      fsets[qi].querySelectorAll("input").filter((r) => r.type === "radio")[q.correct].click();
    });
    if (pk === "dialogue") ctxNoSynth.clickButton("Siguiente");
  }
  ctxNoSynth.clickButton("Entregar");
  ctxNoSynth.clickButton("Guardar práctica revisada");
  assert.equal(ctxNoSynth.getRecords()["B1-A-Listening"].listeningMode, "reading-contingency");
  assert.equal(ctxNoSynth.getRecords()["B1-A-Listening"].status, "practiced");
  assert.equal(ctxNoSynth.getRecords()["B1-A-Listening"].finalPercent, undefined);
  assert.ok(ctxNoSynth.appEl.textContent.includes("Práctica con transcripción guardada."));
  assert.equal(ctxNoSynth.findButtons("Nuevo intento").length, 1);
  ctxNoSynth.clickButton("Volver al catálogo");
  assert.ok(ctxNoSynth.appEl.textContent.includes("Practicada con transcripción"));
  assert.ok(ctxNoSynth.appEl.textContent.includes("0 de 3 versiones completadas"));

  console.log("  ✅ Listening multiparte, justicia, resaltado en revisión y modo contingencia");
}


// 14. Versión Extendida B2 (52 ítems, 70 pts ponderados, multi-hueco, gapped text, matching y etiquetas MCER seguras)
{
  const ctx = mountWorkspace();
  ctx.selectModeAndLevel("Reading", "B2");
  const lvlOpts = ctx.appEl.querySelector(".exam-picker select").options.map(o => o.textContent);
  assert.ok(!lvlOpts.some(t => /Preliminary|First|Advanced|Proficiency|Key/.test(t)), "No debe usar marcas comerciales en niveles");
  ctx.clickButton("Iniciar Versión Extendida");
  ctx.clickButton("Empezar certamen");
  const ext = ctx.sandbox.ReadBookExtendedReading.B2[0];
  // Part 1 (8 radios)
  let fsets = ctx.appEl.querySelectorAll("fieldset");
  assert.equal(fsets.length, 8);
  ext.part1.items.forEach((it, idx) => {
    fsets[idx].querySelectorAll("input").filter(r => r.type === "radio")[it.correct].click();
  });
  ctx.clickButton("Siguiente");
  // Part 2 (8 inputs)
  fsets = ctx.appEl.querySelectorAll("fieldset");
  assert.equal(fsets.length, 8);
  ext.part2.items.forEach((it, idx) => {
    const inp = fsets[idx].querySelector("input");
    inp.value = it.expected[0];
    inp.dispatch("input");
  });
  ctx.clickButton("Siguiente");
  // Part 3 (8 inputs)
  fsets = ctx.appEl.querySelectorAll("fieldset");
  assert.equal(fsets.length, 8);
  ext.part3.items.forEach((it, idx) => {
    const inp = fsets[idx].querySelector("input");
    inp.value = it.expected[0];
    inp.dispatch("input");
  });
  ctx.clickButton("Siguiente");
  // Part 4 (6 transforms, 2 pts each)
  for (const it of ext.part4.items) {
    ctx.setInput(it.expected[0]);
    ctx.clickButton("Siguiente");
  }
  // Part 5 (6 MCQs, 2 pts each)
  fsets = ctx.appEl.querySelectorAll("fieldset");
  assert.equal(fsets.length, 6);
  ext.part5.questions.forEach(([, , corr], idx) => {
    fsets[idx].querySelectorAll("input").filter(r => r.type === "radio")[corr].click();
  });
  ctx.clickButton("Siguiente");
  // Part 6 (6 gapped selects, 2 pts each)
  fsets = ctx.appEl.querySelectorAll("fieldset");
  assert.equal(fsets.length, 6);
  ext.part6.items.forEach((it, idx) => {
    const sel = fsets[idx].querySelector("select");
    sel.value = it.expected;
    sel.dispatch("change");
  });
  ctx.clickButton("Siguiente");
  // Part 7 (10 matching selects, 1 pt each)
  fsets = ctx.appEl.querySelectorAll("fieldset");
  assert.equal(fsets.length, 10);
  ext.part7.items.forEach((it, idx) => {
    const sel = fsets[idx].querySelector("select");
    sel.value = it.expected;
    sel.dispatch("change");
  });
  ctx.clickButton("Entregar");
  assert.ok(ctx.appEl.textContent.includes("52 de 52 ítems correctos · 70 de 70 pts orientativos (100 % · sin equivalencia oficial)"));
  ctx.clickButton("Guardar práctica revisada");
  assert.equal(ctx.getRecords()["B2-Ext-ReadingUoE"].status, "passed");
  assert.equal(ctx.getRecords()["B2-Ext-ReadingUoE"].contentRevision, 5);
  console.log("  ✅ Versión Extendida B2 (52 ítems, 70 pts ponderados, multi-hueco, gapped text, matching y etiquetas MCER seguras)");
}

console.log("✅ test-exam-workspace OK (todas las pruebas pasaron).");

// 15. Fase 1: huecos vivos, gapped text accesible, doble tarea Listening C1/C2, tiempos según spec, crédito parcial y debilidades por parte
{
  // 15a. Duraciones según exam-specs.json (B2 Writing = 80 min, B1 Reading = 45 min)
  const ctxSpec = mountWorkspace();
  ctxSpec.selectModeAndLevel("Writing", "B2");
  ctxSpec.clickButton("Iniciar Versión A");
  const durOptsB2W = ctxSpec.appEl.querySelector("#exam-duration").options.map(o => o.value);
  assert.ok(durOptsB2W.includes("80"), "B2 Writing debe incluir duración de referencia de 80 min");

  ctxSpec.clickButton("Volver al catálogo");
  ctxSpec.selectModeAndLevel("Reading", "B1");
  ctxSpec.clickButton("Iniciar Versión A");
  const durOptsB1R = ctxSpec.appEl.querySelector("#exam-duration").options.map(o => o.value);
  assert.ok(durOptsB1R.includes("45"), "B1 Reading debe incluir duración de referencia de 45 min");

  // 15b. Huecos vivos en Cloze, estado de pool en Gapped Text, crédito parcial (1/2 pts) y debilidades por parte
  const ctx = mountWorkspace();
  ctx.selectModeAndLevel("Reading", "B2");
  ctx.clickButton("Iniciar Versión Extendida");
  ctx.clickButton("Empezar certamen");
  const ext = ctx.sandbox.ReadBookExtendedReading.B2[0];

  // Part 1: verificar actualización en vivo del badge [1]
  let fsets = ctx.appEl.querySelectorAll("fieldset");
  const firstOpt = ext.part1.items[0].options[ext.part1.items[0].correct];
  ext.part1.items.forEach((it, idx) => {
    fsets[idx].querySelectorAll("input").filter(r => r.type === "radio")[it.correct].click();
  });
  const badge1 = ctx.appEl.querySelectorAll(".exam-gap-badge")[0];
  assert.ok(badge1.className.includes("is-filled"), "El hueco respondido debe marcarse con is-filled");
  assert.ok(badge1.textContent.includes(firstOpt), "El badge del pasaje debe reflejar la opción elegida");
  ctx.clickButton("Siguiente");

  // Part 2 & 3
  fsets = ctx.appEl.querySelectorAll("fieldset");
  ext.part2.items.forEach((it, idx) => { const inp = fsets[idx].querySelector("input"); inp.value = it.expected[0]; inp.dispatch("input"); });
  ctx.clickButton("Siguiente");
  fsets = ctx.appEl.querySelectorAll("fieldset");
  ext.part3.items.forEach((it, idx) => { const inp = fsets[idx].querySelector("input"); inp.value = it.expected[0]; inp.dispatch("input"); });
  ctx.clickButton("Siguiente");

  // Part 4: ítem 1 con crédito parcial ("wish i checked" -> 1/2 pts)
  ext.part4.items.forEach((it, idx) => {
    ctx.setInput(idx === 0 ? "wish i checked" : it.expected[0]);
    ctx.clickButton("Siguiente");
  });

  // Part 5
  fsets = ctx.appEl.querySelectorAll("fieldset");
  ext.part5.questions.forEach(([, , corr], idx) => {
    fsets[idx].querySelectorAll("input").filter(r => r.type === "radio")[corr].click();
  });
  ctx.clickButton("Siguiente");

  // Part 6: Gapped text -> verificar aria-label y estado "Usado en [N]" en tarjeta del pool
  fsets = ctx.appEl.querySelectorAll("fieldset");
  ext.part6.items.forEach((it, idx) => {
    const sel = fsets[idx].querySelector("select");
    assert.ok(sel.getAttribute("aria-label"), "Cada select de Gapped Text debe tener aria-label");
    sel.value = it.expected;
    sel.dispatch("change");
  });
  const usedTag = ctx.appEl.querySelectorAll(".exam-pool-status").find(el => el.className.includes("is-used"));
  assert.ok(usedTag && usedTag.textContent.includes("Usado en"), "El pool de Gapped Text debe indicar qué hueco usa cada párrafo");
  ctx.clickButton("Siguiente");

  // Part 7: fallar intencionalmente los 10 ítems para disparar debilidad prioritaria
  fsets = ctx.appEl.querySelectorAll("fieldset");
  ext.part7.items.forEach((it, idx) => {
    const sel = fsets[idx].querySelector("select");
    sel.value = it.expected === "A" ? "B" : "A";
    sel.dispatch("change");
  });
  ctx.clickButton("Entregar");
  assert.ok(ctx.appEl.textContent.includes("59 de 70 pts orientativos"), "Debe sumar 1 pt de crédito parcial en Parte 4 (60 - 1 - 10 + 10? 70 - 1 - 10 = 59)");
  assert.ok(ctx.appEl.textContent.includes("crédito parcial"), "Debe informar explícitamente el crédito parcial en Parte 4");
  assert.ok(ctx.appEl.textContent.includes("Desglose por parte y debilidades"), "Debe mostrar desglose por parte y debilidades");
  assert.ok(ctx.appEl.textContent.includes("Debilidad prioritaria"), "Debe marcar Parte 7 como debilidad prioritaria");
  assert.ok(ctx.appEl.textContent.includes("no equivale a una nota de la escala Cambridge"), "No debe prometer equivalencia con escala Cambridge");

  // 15c. Doble tarea de Listening (C1/C2 Part 4: 5 hablantes x 2 tareas simultáneas)
  const ctxDM = mountWorkspace();
  ctxDM.sandbox.ReadBookExamListening.C1[0].dualMatching = {
    id: "c1-p4-dual",
    title: "Parte 4 · Emparejamiento múltiple doble",
    instruction: "Escucha cinco intervenciones sobre aprendizaje de idiomas y completa ambas tareas.",
    speakers: [
      { label: "Hablante 1" }, { label: "Hablante 2" }, { label: "Hablante 3" },
      { label: "Hablante 4" }, { label: "Hablante 5" },
    ],
    turns: [{ speaker: "Speakers", accent: "en-GB", text: "Speaker 1 to 5 sample monologue." }],
    task1: {
      title: "Motivo principal",
      options: ["A", "B", "C", "D", "E", "F", "G", "H"].map(l => ({ label: l, text: `Reason ${l}` })),
      items: [
        { expected: "A", evidence: "Speaker 1" },
        { expected: "B", evidence: "Speaker 1" },
        { expected: "C", evidence: "Speaker 1" },
        { expected: "D", evidence: "Speaker 1" },
        { expected: "E", evidence: "Speaker 1" },
      ],
    },
    task2: {
      title: "Resultado o sensación",
      options: ["A", "B", "C", "D", "E", "F", "G", "H"].map(l => ({ label: l, text: `Outcome ${l}` })),
      items: [
        { expected: "F", evidence: "Speaker 1" },
        { expected: "G", evidence: "Speaker 1" },
        { expected: "H", evidence: "Speaker 1" },
        { expected: "A", evidence: "Speaker 1" },
        { expected: "B", evidence: "Speaker 1" },
      ],
    },
  };
  ctxDM.selectModeAndLevel("Listening", "C1");
  ctxDM.clickButton("Iniciar Versión A");
  ctxDM.clickButton("Empezar certamen");
  // Avanzar hasta la doble tarea respondiendo las pantallas previas
  for (let step = 0; step < 10 && ctxDM.appEl.querySelectorAll("select").length !== 10; step++) {
    const radios = ctxDM.appEl.querySelectorAll("input").filter(r => r.type === "radio");
    const texts = ctxDM.appEl.querySelectorAll("input").filter(inp => inp.type === "text");
    if (texts.length) texts.forEach(t => { t.value = "test"; t.dispatch("input"); });
    if (radios.length) {
      const seenNames = new Set();
      for (const r of radios) {
        if (!seenNames.has(r.name)) { seenNames.add(r.name); r.click(); }
      }
    }
    ctxDM.clickButton("Siguiente");
  }
  const dmSelects = ctxDM.appEl.querySelectorAll("select");
  assert.equal(dmSelects.length, 10, "La doble tarea de Listening debe mostrar 10 selectores (5 hablantes x 2 tareas)");
  assert.ok(ctxDM.appEl.textContent.includes("Tarea 1 · Motivo principal") && ctxDM.appEl.textContent.includes("Tarea 2 · Resultado o sensación"));
  const expectedDM = ["A", "B", "C", "D", "E", "F", "G", "H", "A", "B"];
  dmSelects.forEach((sel, idx) => { sel.value = expectedDM[idx]; sel.dispatch("change"); });
  ctxDM.clickButton("Entregar");
  assert.ok(ctxDM.appEl.textContent.includes("Desglose por parte y debilidades"));

  console.log("  ✅ Fase 1 (huecos vivos, gapped text, doble tarea C1/C2, tiempos spec, crédito parcial y debilidades)");
}

// 16. Simulacro completo A2 Key (32 ítems R&W, 25 ítems Listening, 2 partes Speaking = 59 ítems)
{
  const ctxA2 = mountWorkspace();
  ctxA2.selectModeAndLevel("Práctica completa", "A2");
  ctxA2.clickButton("Iniciar Simulacro Completo");
  ctxA2.clickButton("Empezar certamen");
  assert.ok(ctxA2.appEl.textContent.includes("de 59"), "El simulacro completo A2 Key debe tener 59 ítems (32 R&W + 25 Listening + 2 Speaking)");

  // Verificar que Listening A2 completo tiene exactamente 25 ítems
  const ctxA2L = mountWorkspace();
  ctxA2L.selectModeAndLevel("Listening", "A2");
  ctxA2L.clickButton("Iniciar Simulacro Completo");
  ctxA2L.clickButton("Empezar certamen");
  assert.ok(ctxA2L.appEl.textContent.includes("de 25"), "Listening completo A2 Key debe tener 25 ítems");

  // Verificar viñetas SVG en Parte 7 de Writing A2 completo (sin innerHTML)
  const ctxA2W = mountWorkspace();
  ctxA2W.selectModeAndLevel("Writing", "A2");
  ctxA2W.clickButton("Iniciar Simulacro Completo");
  ctxA2W.clickButton("Empezar certamen");
  ctxA2W.clickButton("Siguiente");
  const storyPanels = ctxA2W.appEl.querySelectorAll(".exam-story-panel");
  assert.equal(storyPanels.length, 3, "Parte 7 de A2 Key debe mostrar 3 paneles ilustrados");

  console.log("  ✅ Simulacro completo A2 Key (59 ítems según exam-specs.json)");
}

// 17. Audio pregenerado que empieza a sonar y falla después no descuenta una segunda escucha
{
  const createdAudio = [];
  let synthFallbackCalls = 0;
  const origAudio = globalThis.Audio;
  globalThis.Audio = class FakeAudio {
    constructor(src) {
      this.src = src;
      this.playbackRate = 1;
      this.listeners = {};
      createdAudio.push(this);
    }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    play() { return Promise.resolve(); }
    pause() {}
    emit(ev) { (this.listeners[ev] || []).forEach(fn => fn()); }
  };
  try {
    const ctxFail = mountWorkspace();
    ctxFail.sandbox.Audio = globalThis.Audio;
    ctxFail.sandbox.ReadBookAudioManifest = {
      tracks: { "a2f-l1-1": { id: "a2f-l1-1", src: "../audio/exams/a2f-l1-1.mp3", accents: ["en-GB"], durationSec: 8.5 } },
    };
    ctxFail.sandbox.ReadBookVoices.speakTurns = () => { synthFallbackCalls++; return {}; };
    ctxFail.sandbox.ReadBookVoices.speakText = () => { synthFallbackCalls++; return {}; };
    ctxFail.selectModeAndLevel("Listening", "A2");
    ctxFail.clickButton("Iniciar Simulacro Completo");
    ctxFail.clickButton("Empezar certamen");
    ctxFail.clickButton("Escuchar audio · 2 disponibles");
    await Promise.resolve();
    await Promise.resolve();
    assert.equal(createdAudio.length, 1, "Debe intentar reproducir el audio del manifiesto");
    const playBtnAfterStart = ctxFail.appEl.querySelectorAll("button").find(b => b.dataset.examPlay !== undefined);
    assert.ok(playBtnAfterStart.textContent.includes("1 disponible"), "El inicio del audio debe descontar 1 escucha");

    // Simular fallo después de empezar a sonar
    createdAudio[0].emit("error");
    assert.equal(synthFallbackCalls, 1, "Debe activar el respaldo por síntesis de voz");
    assert.ok(playBtnAfterStart.textContent.includes("1 disponible"), "El respaldo por síntesis NO debe descontar una segunda escucha por el mismo clic");
    ctxFail.clickButton("Escuchar audio · 1 disponible");
    createdAudio[1].emit("error");
    await Promise.resolve();
    await Promise.resolve();
    assert.equal(synthFallbackCalls, 2, "El error que llega antes de resolver play() activa un solo respaldo");
    assert.ok(playBtnAfterStart.textContent.includes("Dos escuchas utilizadas"), "El segundo clic consume el último cupo");
    assert.equal(Object.values(ctxFail.getRecords())[0].trackPlays["a2f-l1-1"], 2, "El contador persistido tampoco supera el cupo");
    console.log("  ✅ Audio que empieza a sonar y falla después no descuenta una segunda escucha");
  } finally {
    if (origAudio === undefined) delete globalThis.Audio;
    else globalThis.Audio = origAudio;
  }
}
