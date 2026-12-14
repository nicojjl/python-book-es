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

console.log("\n✅ 4/4 pruebas de listening (Fase 6) pasaron.");
