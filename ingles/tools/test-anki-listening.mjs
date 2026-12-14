#!/usr/bin/env node
/**
 * Pruebas unitarias e integración para el modo Listening "escucha y escribe" (Fase 6):
 * - Normalización (mayúsculas, puntuación, espacios, apóstrofos)
 * - Contracciones y lista de respuestas válidas
 * - Diff palabra por palabra (faltante, extra y vacía)
 * - Sugerencia de calificación editable y privacidad de texto/nombre de archivo
 * - Manejo de audio que no carga + botón Reintentar
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ankiDB = require("../js/anki-db.js");
const ankiListening = require("../js/anki-listening.js");
const ankiUI = require("../js/anki-ui.js");
const fs = require("node:fs");

// Reusar createMemoryIndexedDB desde test-anki-ui.mjs
const uiTestSrc = fs.readFileSync(new URL("./test-anki-ui.mjs", import.meta.url), "utf8");
const idbStart = uiTestSrc.indexOf("function createMemoryIndexedDB()");
const idbEnd = uiTestSrc.indexOf("function createMockDocument");
const createMemoryIndexedDB = new Function(`${uiTestSrc.slice(idbStart, idbEnd)}; return createMemoryIndexedDB;`)();

console.log("=== TESTS ANKI-LISTENING (FASE 6) ===");

// 1. Normalización: mayúsculas, puntuación, espacios, apóstrofos tipográficos
{
  const res = ankiListening.compareAnswer(
    "  HELLO,   world!!  it’s   ME... ",
    ["Hello world! It's me."]
  );
  assert.equal(res.exactMatch, true);
  assert.equal(res.missingCount, 0);
  assert.equal(res.extraCount, 0);
  assert.equal(res.suggestion.rating, 3);
  console.log("  ✅ Normalización de mayúsculas, puntuación, espacios y apóstrofos tipográficos");
}

// 2. Contracciones y lista de respuestas válidas
{
  const accepted = ["I'm ready.", "I am ready."];
  const r1 = ankiListening.compareAnswer("i am ready", accepted);
  const r2 = ankiListening.compareAnswer("I’m ready!", accepted);
  assert.equal(r1.exactMatch, true);
  assert.equal(r2.exactMatch, true);
  assert.equal(r1.suggestion.rating, 3);
  console.log("  ✅ Contracciones y lista de respuestas válidas");
}

// 3. Palabra faltante, palabra extra y respuesta vacía
{
  const missing = ankiListening.compareAnswer("the train leaves eight", ["The train leaves at eight."]);
  assert.equal(missing.exactMatch, false);
  assert.equal(missing.missingCount, 1);
  assert.equal(missing.extraCount, 0);
  assert.ok(missing.diff.some((d) => d.status === "missing" && d.text === "at"));
  assert.equal(missing.suggestion.rating, 2); // Difícil por diferencia menor

  const extra = ankiListening.compareAnswer("the fast train leaves at eight", ["The train leaves at eight."]);
  assert.equal(extra.exactMatch, false);
  assert.equal(extra.missingCount, 0);
  assert.equal(extra.extraCount, 1);
  assert.ok(extra.diff.some((d) => d.status === "extra" && d.text === "fast"));

  const empty = ankiListening.compareAnswer("   ", ["The train leaves at eight."]);
  assert.equal(empty.exactMatch, false);
  assert.equal(empty.actualCount, 0);
  assert.equal(empty.suggestion.rating, 1); // Otra vez
  console.log("  ✅ Comparador detecta palabra faltante, extra y respuesta vacía");
}

// 4. Flujo UI: oculta texto/nombre de archivo antes de responder, velocidad lenta, audio roto y cambio de calificación
{
  const fakeIDB = createMemoryIndexedDB();
  const rootEl = { children: [], replaceChildren(...n) { this.children = n; } };
  const liveEl = { textContent: "" };
  const createdNodes = [];
  function makeNode(tag) {
    const node = {
      tagName: tag.toUpperCase(),
      children: [],
      attributes: {},
      listeners: {},
      style: {},
      className: "",
      textContent: "",
      value: "",
      disabled: false,
      playbackRate: 1,
      currentTime: 0,
      setAttribute(k, v) { this.attributes[k] = String(v); },
      getAttribute(k) { return this.attributes[k] || ""; },
      appendChild(c) { this.children.push(c); return c; },
      replaceChildren(...c) { this.children = c; },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      play() { return Promise.resolve(); },
    };
    createdNodes.push(node);
    return node;
  }
  const doc = {
    documentElement: { dataset: {} },
    getElementById(id) {
      if (id === "anki-app") return rootEl;
      if (id === "anki-live") return liveEl;
      return null;
    },
    createElement: makeNode,
    createTextNode(t) { return { nodeType: 3, textContent: String(t) }; },
    addEventListener() {},
    removeEventListener() {},
  };

  function collectText(node) {
    if (!node) return "";
    if (node.nodeType === 3) return node.textContent || "";
    let out = node.textContent || "";
    for (const ch of node.children || []) out += " " + collectText(ch);
    return out;
  }

  const db = await ankiDB.openDatabase({ dbName: "test_listening_ui", indexedDB: fakeIDB });
  const deckId = "deck:listen-test";
  const noteId = ankiDB.makeNoteId(deckId, "l-01");
  await db.upsertDeckContent({
    deck: { id: deckId, title: "Listening A1", level: "A1", source: "builtin" },
    notes: [
      {
        id: noteId,
        guid: "l-01",
        modelType: "listening",
        fields: {
          target: "Good morning",
          acceptedAnswers: ["Good morning", "Good morning!"],
          translation: "Buenos días",
        },
      },
    ],
    cards: [
      {
        id: ankiDB.makeCardId(noteId, 0),
        noteId,
        ord: 0,
        kind: "listening",
        front: "Good morning",
        back: "Good morning",
        audioRef: "audio/good_morning_secret.mp3",
      },
    ],
    media: [],
  }, 1000);
  db.close();

  const app = await ankiUI.mount({
    document: doc,
    window: null,
    indexedDB: fakeIDB,
    dbName: "test_listening_ui",
  });

  app.startStudy(deckId);
  await new Promise((r) => setTimeout(r, 0));
  const renderedBefore = collectText({ children: rootEl.children });
  assert.ok(!renderedBefore.toLowerCase().includes("good morning"), "No debe revelar el texto antes de responder");
  assert.ok(!renderedBefore.includes("good_morning_secret.mp3"), "No debe mostrar el nombre del archivo de audio");

  // Velocidad lenta
  app.toggleSlowRate();
  assert.equal(app.state.listening.slowRate, true);
  assert.equal(app.state.activeAudioEl.playbackRate, 0.75);

  // Simular audio que no carga (disparar evento error en <audio>)
  const errorListeners = app.state.activeAudioEl.listeners.error || [];
  assert.ok(errorListeners.length > 0);
  errorListeners[0]();
  assert.equal(app.state.listening.audioError, true);
  const renderedOnError = collectText({ children: rootEl.children });
  assert.ok(renderedOnError.includes("No se pudo cargar el audio"), "Debe mostrar aviso de error de audio");
  assert.ok(!renderedOnError.toLowerCase().includes("good morning"), "Tampoco debe revelar el texto si falla el audio");

  // Responder y verificar diff + sugerencia + libertad para cambiar calificación
  app.submitListeningAnswer("good morning");
  assert.equal(app.state.revealed, true);
  assert.equal(app.state.listening.result.suggestion.rating, 3);

  // Usuario decide calificar 4 (Fácil) en vez de la sugerida (3 Bien)
  await app.submitRating(4);
  assert.equal(app.state.sessionStats.ratings[4], 1);
  app.destroy();
  console.log("  ✅ Flujo UI: privacidad, velocidad lenta, audio con error y cambio libre de calificación");
}


// 5. Dictado con speechSynthesis: fin normal, elapsedTime exagerado, evento tardío, controles, atajos y salida
{
  const fakeIDB = createMemoryIndexedDB();
  function makeNode(tag) {
    const node = {
      tagName: tag.toUpperCase(),
      id: "",
      children: [],
      attributes: {},
      dataset: {},
      listeners: {},
      style: {},
      className: "",
      textContent: "",
      value: "",
      disabled: false,
      setAttribute(k, v) {
        this.attributes[k] = String(v);
        if (k === "id") this.id = String(v);
        if (k.startsWith("data-")) {
          const camel = k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
          this.dataset[camel] = String(v);
        }
      },
      getAttribute(k) { return this.attributes[k] || ""; },
      appendChild(c) { this.children.push(c); return c; },
      replaceChildren(...c) { this.children = c; },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      closest() { return null; },
      focus() {},
      querySelector(sel) {
        const match = (n) => {
          if (!n || n.nodeType === 3) return null;
          if (sel.startsWith("#") && n.id === sel.slice(1)) return n;
          if (sel.startsWith(".")) {
            const cls = sel.slice(1);
            if (String(n.className || "").split(/\s+/).includes(cls)) return n;
          }
          for (const ch of n.children || []) {
            const found = match(ch);
            if (found) return found;
          }
          return null;
        };
        for (const ch of this.children || []) {
          const found = match(ch);
          if (found) return found;
        }
        return null;
      },
    };
    return node;
  }

  const rootEl = makeNode("div");
  const liveEl = { textContent: "" };
  const docListeners = {};
  const doc = {
    documentElement: { dataset: {} },
    getElementById(id) {
      if (id === "anki-app") return rootEl;
      if (id === "anki-live") return liveEl;
      return null;
    },
    createElement: makeNode,
    createTextNode(t) { return { nodeType: 3, textContent: String(t) }; },
    addEventListener(ev, fn) { (docListeners[ev] = docListeners[ev] || []).push(fn); },
    removeEventListener(ev, fn) {
      if (docListeners[ev]) docListeners[ev] = docListeners[ev].filter((f) => f !== fn);
    },
  };

  function collectText(node) {
    if (!node) return "";
    if (node.nodeType === 3) return node.textContent || "";
    let out = node.textContent || "";
    for (const ch of node.children || []) out += " " + collectText(ch);
    return out;
  }

  const spokenUtterances = [];
  let cancelCalls = 0;
  const winListeners = {};
  class MockUtterance {
    constructor(text) {
      this.text = text;
      this.lang = "";
      this.rate = 1;
      this.voice = null;
      this.onstart = null;
      this.onboundary = null;
      this.onend = null;
      this.onerror = null;
    }
  }
  const fakeWin = {
    SpeechSynthesisUtterance: MockUtterance,
    speechSynthesis: {
      getVoices() { return [{ lang: "en-GB", localService: true, name: "MockUK" }]; },
      speak(u) { spokenUtterances.push(u); },
      cancel() { cancelCalls += 1; },
    },
    addEventListener(ev, fn) { (winListeners[ev] = winListeners[ev] || []).push(fn); },
    removeEventListener(ev, fn) {
      if (winListeners[ev]) winListeners[ev] = winListeners[ev].filter((f) => f !== fn);
    },
  };

  const db = await ankiDB.openDatabase({ dbName: "test_listening_speech", indexedDB: fakeIDB });
  const deckId = "deck:listen-speech-test";
  const n1 = ankiDB.makeNoteId(deckId, "s-01");
  const n2 = ankiDB.makeNoteId(deckId, "s-02");
  await db.upsertDeckContent({
    deck: { id: deckId, title: "Listening Builtin", level: "A1", source: "builtin" },
    notes: [
      {
        id: n1,
        guid: "s-01",
        modelType: "listening",
        fields: { target: "Good morning", acceptedAnswers: ["Good morning"], speechLang: "en-GB" },
      },
      {
        id: n2,
        guid: "s-02",
        modelType: "listening",
        fields: { target: "See you soon", acceptedAnswers: ["See you soon"], speechLang: "en-GB" },
      },
    ],
    cards: [
      { id: ankiDB.makeCardId(n1, 0), noteId: n1, ord: 0, kind: "listening", front: "Escucha", back: "Good morning", audioRef: "" },
      { id: ankiDB.makeCardId(n2, 0), noteId: n2, ord: 0, kind: "listening", front: "Escucha", back: "See you soon", audioRef: "" },
    ],
    media: [],
  }, 2000);
  db.close();

  const app = await ankiUI.mount({
    document: doc,
    window: fakeWin,
    indexedDB: fakeIDB,
    dbName: "test_listening_speech",
  });

  app.startStudy(deckId);
  await new Promise((r) => setTimeout(r, 0));

  // Respuesta oculta antes de comprobar
  assert.ok(!collectText(rootEl).toLowerCase().includes("good morning"), "Texto debe estar oculto antes de comprobar");

  // Atajo Espacio inicia reproducción sin revelar respuesta
  app.handleKeyDown({ key: " ", code: "Space", target: rootEl, preventDefault() {} });
  assert.equal(spokenUtterances.length, 1);
  assert.equal(app.state.revealed, false);

  // 5a. Fin normal: 0:00 al iniciar, barra avanza y llega a 100 % al terminar
  const u1 = spokenUtterances[0];
  u1.onstart();
  assert.equal(rootEl.querySelector(".anki-dictation-time").textContent, "0:00");
  assert.equal(Number(rootEl.querySelector(".anki-dictation-meter").value), 0);
  assert.equal(rootEl.querySelector(".anki-dictation-player").dataset.playing, "true");

  u1.onboundary({ charIndex: 6, elapsedTime: 1.1 });
  const midPercent = Number(rootEl.querySelector(".anki-dictation-meter").value);
  assert.ok(midPercent > 0 && midPercent < 100, "La barra debe avanzar durante la frase");

  u1.onend({ elapsedTime: 2.2 });
  assert.equal(Number(rootEl.querySelector(".anki-dictation-meter").value), 100);
  assert.equal(rootEl.querySelector(".anki-dictation-time").textContent, "0:02");
  assert.equal(rootEl.querySelector(".anki-dictation-player").dataset.playing, "false");
  assert.equal(app.state.revealed, false);

  // 5b. Frase corta con elapsedTime exagerado (ej. milisegundos o timestamp 2400 / 3500)
  app.playListeningAudio(true);
  const u2 = spokenUtterances[1];
  u2.onstart();
  assert.equal(rootEl.querySelector(".anki-dictation-time").textContent, "0:00");
  u2.onboundary({ charIndex: 6, elapsedTime: 2400 });
  assert.notEqual(rootEl.querySelector(".anki-dictation-time").textContent, "40:00", "No debe mostrar 40:00 por elapsedTime exagerado");
  assert.equal(rootEl.querySelector(".anki-dictation-time").textContent, "0:00");
  assert.ok(Number(rootEl.querySelector(".anki-dictation-meter").value) > 0);
  u2.onend({ elapsedTime: 3500 });
  assert.equal(Number(rootEl.querySelector(".anki-dictation-meter").value), 100);
  assert.notEqual(rootEl.querySelector(".anki-dictation-time").textContent, "58:20");

  // 5c. Repetir + evento tardío de una reproducción cancelada
  app.playListeningAudio(true);
  const u3 = spokenUtterances[2];
  u3.onstart();
  const cancelsBeforeRepeat = cancelCalls;
  rootEl.querySelector("#anki-listen-replay").listeners.click[0]();
  assert.ok(cancelCalls > cancelsBeforeRepeat, "Repetir debe cancelar la reproducción previa");
  const u4 = spokenUtterances[3];
  u4.onstart();
  u4.onboundary({ charIndex: 3, elapsedTime: 0.5 });
  const percentU4 = Number(rootEl.querySelector(".anki-dictation-meter").value);
  // Disparar eventos tardíos de u3 (cancelada)
  u3.onboundary({ charIndex: 11, elapsedTime: 9 });
  u3.onend({ elapsedTime: 9 });
  u3.onerror();
  assert.equal(Number(rootEl.querySelector(".anki-dictation-meter").value), percentU4, "Evento tardío de u3 no debe alterar barra de u4");
  assert.equal(app.state.listening.audioError, false, "Error tardío de u3 no debe marcar audioError");

  // 5d. Cambio de velocidad mientras suena
  const cancelsBeforeRate = cancelCalls;
  app.toggleSlowRate();
  assert.equal(app.state.listening.slowRate, true);
  assert.ok(cancelCalls > cancelsBeforeRate, "Cambiar velocidad mientras suena debe reiniciar");
  const u5 = spokenUtterances[4];
  assert.equal(u5.rate, 0.75);
  u5.onstart();

  // 5e. Error de reproducción no revela la respuesta
  u5.onerror();
  assert.equal(app.state.listening.audioError, true);
  assert.equal(Number(rootEl.querySelector(".anki-dictation-meter").value), 0);
  assert.ok(!collectText(rootEl).toLowerCase().includes("good morning"));

  // 5f. Atajo Enter en el input comprueba la respuesta y la revela recién entonces
  app.retryListeningAudio();
  const u6 = spokenUtterances[5];
  u6.onstart();
  const inputNode = rootEl.querySelector(".anki-listening-input");
  inputNode.value = "good morning";
  inputNode.listeners.input[0]();
  inputNode.listeners.keydown[0]({ key: "Enter", preventDefault() {} });
  assert.equal(app.state.revealed, true);
  assert.ok(collectText(rootEl).toLowerCase().includes("good morning"));

  // 5g. Cambio de tarjeta mientras suena cancela speechSynthesis y resetea barra
  app.playListeningAudio(true);
  const u7 = spokenUtterances[6];
  u7.onstart();
  const cancelsBeforeNext = cancelCalls;
  await app.submitRating(3);
  assert.ok(cancelCalls > cancelsBeforeNext, "Cambiar de tarjeta debe cancelar la voz en curso");
  assert.equal(Number(rootEl.querySelector(".anki-dictation-meter").value), 0);
  assert.equal(rootEl.querySelector(".anki-dictation-time").textContent, "0:00");
  u7.onend({ elapsedTime: 4 });
  assert.equal(Number(rootEl.querySelector(".anki-dictation-meter").value), 0);

  // 5h. Salida de Anki mientras suena (backToDecks y destroy)
  app.playListeningAudio(true);
  const u8 = spokenUtterances[7];
  u8.onstart();
  const cancelsBeforeExit = cancelCalls;
  app.backToDecks();
  assert.ok(cancelCalls > cancelsBeforeExit, "Salir al listado de mazos debe detener la voz");
  u8.onerror();
  assert.equal(app.state.listening.audioError, false);

  app.startStudy(deckId);
  await new Promise((r) => setTimeout(r, 0));
  app.playListeningAudio(true);
  const u9 = spokenUtterances[8];
  u9.onstart();
  const cancelsBeforeDestroy = cancelCalls;
  app.destroy();
  assert.ok(cancelCalls > cancelsBeforeDestroy, "destroy() al salir de Anki debe detener la voz");
  u9.onboundary({ charIndex: 5, elapsedTime: 1 });
  u9.onend({ elapsedTime: 2 });

  console.log("  ✅ Dictado speechSynthesis: fin normal, elapsedTime exagerado, evento tardío, controles, atajos y salida");
}

console.log("\n✅ 5/5 pruebas de listening (Fase 6) pasaron.");
