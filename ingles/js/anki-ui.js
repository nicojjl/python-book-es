/**
 * Interfaz de estudio para Anki · Tarjetas de repaso (A1–C2).
 * Fase 3: Lista de mazos (nuevas, en aprendizaje, por repasar), sesión de estudio,
 * atajos de teclado (Espacio / 1-4 sin dispararse al escribir), deshacer y resumen.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(
      require("./anki-db.js"),
      require("./anki-scheduler.js"),
      null,
      require("./anki-sanitizer.js"),
      require("./anki-listening.js")
    );
  } else {
    const ReadBook = (root.ReadBook = root.ReadBook || {});
    ReadBook.ankiUI = factory(ReadBook.ankiDB, ReadBook.ankiScheduler, ReadBook.storage, ReadBook.ankiSanitizer, ReadBook.ankiListening);
    if (root.document && root.document.readyState === "loading") {
      root.document.addEventListener("DOMContentLoaded", () => {
        if (root.document.getElementById("anki-theme")) {
          ReadBook.ankiUI.mount({
            document: root.document,
            window: root,
            indexedDB: root.indexedDB,
            storage: ReadBook.storage,
          });
        }
      });
    } else if (root.document && root.document.getElementById("anki-theme")) {
      ReadBook.ankiUI.mount({
        document: root.document,
        window: root,
        indexedDB: root.indexedDB,
        storage: ReadBook.storage,
      });
    }
  }
})(typeof self !== "undefined" ? self : this, function (ankiDB, ankiScheduler, defaultStorage, ankiSanitizer, ankiListening) {
  "use strict";

  const DEMO_DECK_ID = "deck:demo-a1-10";
  const BUILTIN_DECK_URLS = Object.freeze([
    "../data/anki-a1-vocab.json",
    "../data/anki-a1-listening.json",
    "../data/anki-a2-vocab.json",
    "../data/anki-a2-listening.json",
    "../data/anki-b1-vocab.json",
    "../data/anki-b1-listening.json",
    "../data/anki-b2-vocab.json",
    "../data/anki-b2-listening.json",
    "../data/anki-c1-vocab.json",
    "../data/anki-c1-listening.json",
    "../data/anki-c2-vocab.json",
    "../data/anki-c2-listening.json",
  ]);

  function buildPayloadFromDeckJson(raw) {
    if (!raw || !raw.deckId || !Array.isArray(raw.cards)) return null;
    const deckId = ankiDB.makeDeckId(raw.deckId);
    const deck = {
      id: deckId,
      title: String(raw.title || deckId),
      description: String(raw.description || ""),
      level: String(raw.level || "A1"),
      source: "builtin",
      author: String(raw.author || "LibroInteractivo"),
      license: String(raw.license || "CC BY 4.0"),
      version: Number(raw.version || 1),
    };

    const notes = [];
    const cards = [];
    for (const item of raw.cards) {
      if (!item || !item.guid) continue;
      const noteId = ankiDB.makeNoteId(deckId, item.guid);
      if (raw.modelType === "listening") {
        notes.push({
          guid: item.guid,
          modelType: "listening",
          fields: {
            target: item.target,
            acceptedAnswers: Array.isArray(item.acceptedAnswers) ? item.acceptedAnswers : [item.target],
            translationEs: item.translationEs || "",
            audioRef: item.audioRef || "",
            speechLang: raw.audioMode === "browser" ? raw.speechLang : "",
            level: item.level || deck.level,
          },
        });
        cards.push({
          id: ankiDB.makeCardId(noteId, 0),
          noteId,
          ord: 0,
          kind: "listening",
          front: "Escucha y escribe lo que oyes",
          back: item.target,
          audioRef: item.audioRef || "",
        });
      } else {
        notes.push({
          guid: item.guid,
          modelType: "basic",
          fields: {
            front: item.word,
            back: item.register ? `${item.meaningEs} [${item.register}]` : item.meaningEs,
            example: [
              item.example || "",
              item.collocation ? `Colocaciones: ${item.collocation}` : "",
            ].filter(Boolean).join(" · "),
            collocation: item.collocation || "",
            exampleSentence: item.example || "",
            ipa: item.ipa || "",
            register: item.register || "",
            level: item.level || deck.level,
          },
        });
        cards.push({
          id: ankiDB.makeCardId(noteId, 0),
          noteId,
          ord: 0,
          kind: "basic",
          front: item.word,
          back: item.meaningEs,
        });
      }
    }
    return { deck, notes, cards, media: [], replaceContent: true };
  }
  const DEMO_CARDS_DATA = Object.freeze([
    { guid: "a1-01", front: "morning", back: "mañana (parte del día)", example: "Good morning! How are you today?" },
    { guid: "a1-02", front: "water", back: "agua", example: "I drink a glass of water every morning." },
    { guid: "a1-03", front: "house", back: "casa", example: "My house is near the park." },
    { guid: "a1-04", front: "friend", back: "amigo / amiga", example: "She is my best friend at school." },
    { guid: "a1-05", front: "book", back: "libro", example: "I read a short book before sleep." },
    { guid: "a1-06", front: "train", back: "tren", example: "The train arrives at eight o'clock." },
    { guid: "a1-07", front: "breakfast", back: "desayuno", example: "We have breakfast together at seven." },
    { guid: "a1-08", front: "window", back: "ventana", example: "Please open the window for fresh air." },
    { guid: "a1-09", front: "always", back: "siempre", example: "He always arrives early to class." },
    { guid: "a1-10", front: "thank you", back: "gracias", example: "Thank you for your help today." },
  ]);

  function buildDemoDeckPayload() {
    const deck = {
      id: DEMO_DECK_ID,
      title: "Piloto A1 · Vocabulario base (10 tarjetas)",
      description: "Mazo de prueba inicial con palabras frecuentes de nivel A1 y ejemplos en contexto.",
      level: "A1",
      source: "builtin",
      author: "LibroInteractivo",
      license: "CC BY 4.0",
      version: 1,
    };
    const notes = DEMO_CARDS_DATA.map((item) => ({
      guid: item.guid,
      modelType: "basic",
      fields: { front: item.front, back: item.back, example: item.example },
    }));
    const cards = DEMO_CARDS_DATA.map((item) => {
      const noteId = ankiDB.makeNoteId(DEMO_DECK_ID, item.guid);
      return {
        id: ankiDB.makeCardId(noteId, 0),
        noteId,
        ord: 0,
        kind: "basic",
        front: item.front,
        back: item.back,
      };
    });
    return { deck, notes, cards, media: [], replaceContent: true };
  }

  function isEditableTarget(target) {
    if (!target) return false;
    const tag = target.tagName ? String(target.tagName).toUpperCase() : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (target.isContentEditable) return true;
    if (typeof target.getAttribute === "function" && target.getAttribute("contenteditable") === "true") {
      return true;
    }
    if (typeof target.closest === "function" && target.closest("[contenteditable='true']")) {
      return true;
    }
    return false;
  }

  function createEl(doc, tag, attrs = {}, children = []) {
    const node = doc.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "className") node.className = String(v);
      else if (k === "textContent") node.textContent = String(v);
      else if (k === "disabled") node.disabled = Boolean(v);
      else if (k === "value") node.value = String(v);
      else node.setAttribute(k, String(v));
    }
    for (const ch of children || []) {
      if (ch === null || ch === undefined) continue;
      if (typeof ch === "string") node.appendChild(doc.createTextNode(ch));
      else node.appendChild(ch);
    }
    return node;
  }


  const SAFE_HTML_TAGS = new Set([
    "B", "STRONG", "I", "EM", "U", "SUB", "SUP", "BR", "P", "DIV", "SPAN",
    "UL", "OL", "LI", "CODE", "PRE", "BLOCKQUOTE", "IMG", "HR",
  ]);
  const SAFE_CLASSES = new Set(["anki-cloze-blank", "anki-cloze-answer", "anki-hint"]);

  function appendSafeNodes(doc, srcNode, targetNode, mediaUrlMap) {
    if (!srcNode || !srcNode.childNodes) return;
    for (const child of Array.from(srcNode.childNodes)) {
      if (child.nodeType === 3) {
        targetNode.appendChild(doc.createTextNode(child.textContent || ""));
      } else if (child.nodeType === 1) {
        const tag = String(child.tagName || "").toUpperCase();
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "IFRAME" || tag === "OBJECT" || tag === "EMBED" || tag === "SVG") {
          continue;
        }
        if (!SAFE_HTML_TAGS.has(tag)) {
          appendSafeNodes(doc, child, targetNode, mediaUrlMap);
          continue;
        }
        const cleanEl = doc.createElement(tag.toLowerCase());
        const rawClass = typeof child.getAttribute === "function" ? child.getAttribute("class") : "";
        if (rawClass) {
          const allowedCls = rawClass.split(/\s+/).filter((c) => SAFE_CLASSES.has(c));
          if (allowedCls.length) cleanEl.className = allowedCls.join(" ");
        }
        if (tag === "IMG") {
          const mediaId = typeof child.getAttribute === "function" ? child.getAttribute("data-anki-media") : "";
          const resolvedUrl = mediaId && mediaUrlMap ? mediaUrlMap.get(mediaId) : "";
          if (!resolvedUrl) continue;
          cleanEl.setAttribute("src", resolvedUrl);
          const alt = (typeof child.getAttribute === "function" && child.getAttribute("alt")) || "Imagen de tarjeta";
          cleanEl.setAttribute("alt", alt);
          targetNode.appendChild(cleanEl);
          continue;
        }
        appendSafeNodes(doc, child, cleanEl, mediaUrlMap);
        targetNode.appendChild(cleanEl);
      }
    }
  }

  function renderSafeRichContent(doc, win, html, mediaUrlMap, className) {
    const container = doc.createElement("div");
    container.className = className
      ? `anki-card-content anki-card-sandbox ${className}`
      : "anki-card-content anki-card-sandbox";
    const text =
      ankiSanitizer && typeof ankiSanitizer.sanitizeHtml === "function"
        ? ankiSanitizer.sanitizeHtml(String(html || ""))
        : String(html || "");
    if (!text) return container;
    if (!/[<>]/.test(text)) {
      container.textContent = text;
      return container;
    }
    const ParserCtor = (win && win.DOMParser) || (typeof DOMParser !== "undefined" ? DOMParser : null);
    if (ParserCtor) {
      try {
        const parsed = new ParserCtor().parseFromString(text, "text/html");
        if (parsed && parsed.body) {
          appendSafeNodes(doc, parsed.body, container, mediaUrlMap);
          return container;
        }
      } catch {
        // Fallback a texto plano abajo
      }
    }
    container.textContent = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return container;
  }

  function applyTheme(doc, themeVal, storage) {
    const valid = ["paper", "light", "coal", "ayu"].includes(themeVal) ? themeVal : "paper";
    if (doc && doc.documentElement) {
      doc.documentElement.dataset.theme = valid;
    }
    const sel = doc && doc.getElementById("anki-theme");
    if (sel) sel.value = valid;
    if (storage && typeof storage.setTheme === "function") {
      storage.setTheme(valid);
    }
    return valid;
  }

  async function mount({
    document: doc,
    window: win = typeof window !== "undefined" ? window : null,
    indexedDB: idbImpl = typeof indexedDB !== "undefined" ? indexedDB : null,
    storage = defaultStorage,
    nowFn = () => Date.now(),
    dbName = ankiDB.DB_NAME,
    workerFactory = null,
    parseApkgFn = null,
    assetBase = "",
    signal,
    standalone = true,
  } = {}) {
    const assetUrl = (relative) => assetBase ? new URL(relative, assetBase).href : relative;
    const rootEl = doc.getElementById("anki-app");
    if (!rootEl) throw new Error("Falta #anki-app en el documento");
    const liveEl = doc.getElementById("anki-live");
    const el = (tag, attrs = {}, children = []) => createEl(doc, tag, attrs, children);

    const scheduler = ankiScheduler.createScheduler();

    const state = {
      db: null,
      view: "decks", // "decks" | "study" | "summary"
      decks: [],
      deckDetails: new Map(), // deckId -> { deck, cards, notesMap, statesMap, counts }
      limits: { ...ankiScheduler.DEFAULT_LIMITS },
      dailyTracker: null,
      activeDeckId: null,
      currentPick: null,
      revealed: false,
      undoStack: [],
      sessionStats: { reviewed: 0, ratings: { 1: 0, 2: 0, 3: 0, 4: 0 } },
      errorMsg: "",
      infoMsg: "",
      busy: false,
      importProgress: null,
      pendingImport: null,
      mediaUrls: new Map(),
      activeCardMediaUrls: new Map(),
      listening: {
        input: "",
        result: null,
        slowRate: false,
        audioError: false,
      },
      activeAudioEl: null,
      storageStats: null,
      confirmDeleteDeckId: null,
    };

    function announce(msg) {
      if (liveEl) liveEl.textContent = String(msg || "");
    }

    if (standalone) {
      const themeSelect = doc.getElementById("anki-theme");
      const initialTheme = storage?.getTheme?.() || doc.documentElement?.dataset.theme || "paper";
      applyTheme(doc, initialTheme, null);
      themeSelect?.addEventListener("change", () => applyTheme(doc, themeSelect.value, storage));
      win?.addEventListener?.("storage", (ev) => {
        if (ev.key === "pybook_theme" && ev.newValue) applyTheme(doc, ev.newValue, null);
      });
    }

    async function loadPersistentState() {
      const now = nowFn();
      const savedLimits = await state.db.getMeta("limits", null);
      state.limits = ankiScheduler.normalizeLimits(savedLimits || ankiScheduler.DEFAULT_LIMITS);
      const dayKey = ankiScheduler.getDayKey(now, { resetHour: state.limits.resetHour });
      const savedTracker = await state.db.getMeta(`dailyTracker:${dayKey}`, null);
      state.dailyTracker = ankiScheduler.normalizeDailyTracker(savedTracker, now, {
        resetHour: state.limits.resetHour,
      });

      let decks = await state.db.listDecks();
      if (typeof fetch === "function") {
        const byId = new Map((decks || []).map((d) => [d.id, d]));
        for (const url of BUILTIN_DECK_URLS) {
          if (signal?.aborted) return;
          try {
            const resp = await fetch(assetUrl(url), { signal });
            if (!resp || !resp.ok) continue;
            const raw = await resp.json();
            const payload = buildPayloadFromDeckJson(raw);
            if (!payload) continue;
            const prev = byId.get(payload.deck.id);
            if (!prev || Number(payload.deck.version || 1) > Number(prev.version || 0)) {
              await state.db.upsertDeckContent(payload, now);
            }
          } catch {
            // Sin red o en pruebas sin archivos estáticos: continúa sin bloquear
          }
        }
        decks = await state.db.listDecks();
      }
      const initialized = await state.db.getMeta("anki:initialized", false);
      if ((!decks || decks.length === 0) && !initialized) {
        await state.db.upsertDeckContent(buildDemoDeckPayload(), now);
        await state.db.setMeta("anki:initialized", true);
        decks = await state.db.listDecks();
      } else if (decks && decks.length > 0 && !initialized) {
        await state.db.setMeta("anki:initialized", true);
      }
      state.decks = decks;
      state.deckDetails.clear();

      for (const deck of decks) {
        const [cards, notes, reviewStates] = await Promise.all([
          state.db.getCardsByDeck(deck.id),
          state.db.getNotesByDeck(deck.id),
          state.db.getReviewStatesByDeck(deck.id),
        ]);
        const notesMap = new Map(notes.map((n) => [n.id, n]));
        const statesMap = new Map(reviewStates.map((s) => [s.cardId, s]));
        const counts = ankiScheduler.getDeckCounts(
          cards,
          statesMap,
          state.dailyTracker,
          state.limits,
          now
        );
        state.deckDetails.set(deck.id, { deck, cards, notesMap, statesMap, counts });
      }
      if (typeof state.db.getStorageStats === "function") {
        state.storageStats = await state.db.getStorageStats();
      }
    }

    function refreshDeckCounts(deckId) {
      const now = nowFn();
      const detail = state.deckDetails.get(deckId);
      if (!detail) return;
      detail.counts = ankiScheduler.getDeckCounts(
        detail.cards,
        detail.statesMap,
        state.dailyTracker,
        state.limits,
        now
      );
    }

    async function saveLimits(newPerDay, reviewPerDay) {
      state.limits = ankiScheduler.normalizeLimits({
        ...state.limits,
        newPerDay,
        reviewPerDay,
      });
      await state.db.setMeta("limits", state.limits);
      for (const deckId of state.deckDetails.keys()) {
        refreshDeckCounts(deckId);
      }
      announce("Límites diarios actualizados.");
      render();
    }

    function cacheDeckInServiceWorker(deckId) {
      if (typeof navigator === "undefined" || !navigator.serviceWorker || !navigator.serviceWorker.controller) {
        return;
      }
      const detail = state.deckDetails.get(deckId);
      if (!detail) return;
      const urls = [];
      if (deckId === "deck:a1-vocab-100") urls.push("ingles/data/anki-a1-vocab.json");
      if (deckId === "deck:a1-listening-40") urls.push("ingles/data/anki-a1-listening.json");
      if (deckId === "deck:a2-vocab-100") urls.push("ingles/data/anki-a2-vocab.json");
      if (deckId === "deck:a2-listening-40") urls.push("ingles/data/anki-a2-listening.json");
      if (deckId === "deck:b1-vocab-100") urls.push("ingles/data/anki-b1-vocab.json");
      if (deckId === "deck:b1-listening-40") urls.push("ingles/data/anki-b1-listening.json");
      if (deckId === "deck:b2-vocab-100") urls.push("ingles/data/anki-b2-vocab.json");
      if (deckId === "deck:b2-listening-40") urls.push("ingles/data/anki-b2-listening.json");
      if (deckId === "deck:c1-vocab-100") urls.push("ingles/data/anki-c1-vocab.json");
      if (deckId === "deck:c1-listening-40") urls.push("ingles/data/anki-c1-listening.json");
      if (deckId === "deck:c2-vocab-100") urls.push("ingles/data/anki-c2-vocab.json");
      if (deckId === "deck:c2-listening-40") urls.push("ingles/data/anki-c2-listening.json");
      for (const card of detail.cards) {
        if (card.audioRef && !String(card.audioRef).startsWith("media:")) {
          const clean = String(card.audioRef).replace(/^\.\.\//, "ingles/");
          if (clean.startsWith("ingles/")) urls.push(clean);
        }
      }
      if (urls.length > 0) {
        try {
          navigator.serviceWorker.controller.postMessage({ type: "CACHE_ANKI_DECK", urls: [...new Set(urls)] });
        } catch {
          // Ignora errores de mensajería SW
        }
      }
    }

    function startStudy(deckId) {
      const now = nowFn();
      const detail = state.deckDetails.get(deckId);
      if (!detail) return;
      state.confirmDeleteDeckId = null;
      cacheDeckInServiceWorker(deckId);
      state.activeDeckId = deckId;
      state.sessionStats = { reviewed: 0, ratings: { 1: 0, 2: 0, 3: 0, 4: 0 } };
      state.undoStack = [];
      state.revealed = false;
      state.errorMsg = "";
      resetListeningState();
      state.dailyTracker = ankiScheduler.normalizeDailyTracker(state.dailyTracker, now, {
        resetHour: state.limits.resetHour,
      });
      refreshDeckCounts(deckId);
      state.currentPick = ankiScheduler.pickNextCard(
        detail.cards,
        detail.statesMap,
        state.dailyTracker,
        state.limits,
        now
      );
      state.view = state.currentPick ? "study" : "summary";
      if (state.currentPick) {
        Promise.resolve(loadCardMediaUrls(state.currentPick.card)).then(() => render());
      } else {
        render();
      }
    }


    let listeningUtterance = null;
    let listeningTimer = null;

    function clearListeningTimer() {
      if (listeningTimer) {
        clearInterval(listeningTimer);
        listeningTimer = null;
      }
    }

    function stopListeningSpeech() {
      clearListeningTimer();
      if (!listeningUtterance) return;
      listeningUtterance = null;
      win?.speechSynthesis?.cancel?.();
    }

    function stopActiveAudioEl() {
      if (state.activeAudioEl && typeof state.activeAudioEl.pause === "function") {
        try { state.activeAudioEl.pause(); } catch {}
      }
    }

    win?.addEventListener?.("pagehide", stopListeningSpeech);

    function resetListeningState() {
      stopListeningSpeech();
      stopActiveAudioEl();
      state.listening = {
        input: "",
        result: null,
        slowRate: state.listening ? Boolean(state.listening.slowRate) : false,
        audioError: false,
        playback: { percent: 0, seconds: 0, active: false },
      };
      state.activeAudioEl = null;
    }

    function getListeningAudioSrc(card) {
      if (!card) return "";
      if (card.audioRef && state.activeCardMediaUrls.has(card.audioRef)) {
        return state.activeCardMediaUrls.get(card.audioRef);
      }
      if (card.audioRef && !String(card.audioRef).startsWith("media:")) {
        const raw = String(card.audioRef).trim();
        if (raw && !raw.includes("..") && !/^(?:https?:|javascript:|data:)/i.test(raw)) {
          return raw;
        }
      }
      return "";
    }

    function getAcceptedListeningAnswers(card, note) {
      const list = [];
      if (note && note.fields) {
        if (Array.isArray(note.fields.acceptedAnswers)) list.push(...note.fields.acceptedAnswers);
        else if (typeof note.fields.acceptedAnswers === "string" && note.fields.acceptedAnswers.trim()) {
          list.push(...note.fields.acceptedAnswers.split("|").map((s) => s.trim()).filter(Boolean));
        }
        if (note.fields.target) list.push(note.fields.target);
        if (note.fields.answer) list.push(note.fields.answer);
      }
      if (card && card.back) list.push(card.back);
      return [...new Set(list.map((s) => String(s || "").trim()).filter(Boolean))];
    }

    function listeningTime(seconds) {
      const safe = Math.max(0, Math.floor(Number(seconds) || 0));
      return Math.floor(safe / 60) + ":" + String(safe % 60).padStart(2, "0");
    }

    function updateListeningPlayback(playback) {
      state.listening.playback = playback;
      const meter = rootEl.querySelector?.(".anki-dictation-meter");
      const time = rootEl.querySelector?.(".anki-dictation-time");
      const player = rootEl.querySelector?.(".anki-dictation-player");
      if (meter) meter.value = playback.percent;
      const nextTime = listeningTime(playback.seconds);
      if (time && time.textContent !== nextTime) time.textContent = nextTime;
      if (player) player.dataset.playing = String(playback.active);
    }

    function playListeningAudio(restart = false) {
      const card = state.currentPick?.card;
      const detail = state.deckDetails.get(state.activeDeckId);
      const fields = detail?.notesMap.get(card?.noteId)?.fields;
      if (detail?.deck.source === "builtin" && fields?.speechLang && !state.activeAudioEl) {
        const synth = win?.speechSynthesis;
        if (!synth || !win.SpeechSynthesisUtterance) return;
        if (listeningUtterance && !restart) return;
        stopListeningSpeech();
        const utterance = new win.SpeechSynthesisUtterance(fields.target);
        const englishVoices = (synth.getVoices?.() || []).filter(voice => /^en(?:[-_]|$)/i.test(voice.lang));
        const lang = fields.speechLang.toLowerCase();
        const voice = englishVoices.find(item => item.localService && item.lang.toLowerCase() === lang)
          || englishVoices.find(item => item.lang.toLowerCase() === lang)
          || englishVoices.find(item => item.localService)
          || englishVoices[0];
        utterance.lang = voice?.lang || fields.speechLang;
        if (voice) utterance.voice = voice;
        utterance.rate = state.listening.slowRate ? 0.75 : 1;
        listeningUtterance = utterance;
        if (state.listening.audioError) {
          state.listening.audioError = false;
          render();
        }
        let startedAtMs = 0;
        let hasBoundary = false;
        let lastPercent = 0;
        const rate = Math.max(0.5, Number(utterance.rate) || 1);
        const charLen = Math.max(1, String(utterance.text || "").length);
        const estDuration = Math.max(1.2, (charLen / 12) / rate);
        const estimatePercent = (elapsedSec) => {
          const linear = (elapsedSec / estDuration) * 100;
          if (linear <= 85) return linear;
          const overtime = Math.max(0, elapsedSec - estDuration * 0.85);
          return Math.min(95, 85 + 10 * (1 - Math.exp(-overtime / Math.max(1.5, estDuration * 0.25))));
        };
        const resolveSpeechSeconds = (eventElapsed) => {
          const raw = Number(eventElapsed);
          const realSeconds = startedAtMs ? Math.max(0, (nowFn() - startedAtMs) / 1000) : 0;
          const maxPlausible = Math.max(8, Math.ceil((charLen / 4) / rate));
          if (Number.isFinite(raw) && raw >= 0 && raw <= maxPlausible && (realSeconds < 0.25 || Math.abs(raw - realSeconds) <= 2)) {
            return raw;
          }
          return Math.min(realSeconds, maxPlausible);
        };
        utterance.onstart = () => {
          if (listeningUtterance !== utterance) return;
          startedAtMs = nowFn();
          hasBoundary = false;
          lastPercent = 0;
          clearListeningTimer();
          listeningTimer = setInterval(() => {
            if (listeningUtterance !== utterance) {
              clearListeningTimer();
              return;
            }
            const elapsedSec = Math.max(0, (nowFn() - startedAtMs) / 1000);
            if (!hasBoundary) {
              lastPercent = Math.max(lastPercent, estimatePercent(elapsedSec));
            }
            updateListeningPlayback({ percent: lastPercent, seconds: elapsedSec, active: true });
          }, 200);
          updateListeningPlayback({ percent: 0, seconds: 0, active: true });
        };
        utterance.onboundary = (event) => {
          if (listeningUtterance !== utterance) return;
          if (!startedAtMs) startedAtMs = nowFn();
          hasBoundary = true;
          const boundaryPercent = Math.min(98, (event?.charIndex || 0) / charLen * 100);
          lastPercent = Math.max(lastPercent, boundaryPercent);
          updateListeningPlayback({ percent: lastPercent, seconds: resolveSpeechSeconds(event?.elapsedTime), active: true });
        };
        const finish = (error, eventElapsed) => {
          if (listeningUtterance !== utterance) return;
          clearListeningTimer();
          listeningUtterance = null;
          const seconds = error ? 0 : resolveSpeechSeconds(eventElapsed);
          updateListeningPlayback({ percent: error ? 0 : 100, seconds, active: false });
          if (error) {
            state.listening.audioError = true;
            render();
          }
        };
        utterance.onend = (event) => finish(false, event?.elapsedTime);
        utterance.onerror = () => finish(true);
        try { synth.speak(utterance); } catch { finish(true); }
        return;
      }
      const audio = state.activeAudioEl;
      if (!audio) {
        state.listening.audioError = true;
        render();
        return;
      }
      try {
        state.listening.audioError = false;
        audio.playbackRate = state.listening.slowRate ? 0.75 : 1;
        if (restart && typeof audio.currentTime === "number") {
          audio.currentTime = 0;
        }
        if (typeof audio.play === "function") {
          const p = audio.play();
          if (p && typeof p.catch === "function") {
            p.catch(() => {
              state.listening.audioError = true;
              render();
            });
          }
        }
      } catch {
        state.listening.audioError = true;
        render();
      }
    }

    function toggleSlowRate() {
      const restartSpeech = Boolean(listeningUtterance);
      state.listening.slowRate = !state.listening.slowRate;
      if (state.activeAudioEl) {
        state.activeAudioEl.playbackRate = state.listening.slowRate ? 0.75 : 1;
      }
      if (restartSpeech) playListeningAudio(true);
      announce(state.listening.slowRate ? "Velocidad lenta activada (0.75x)." : "Velocidad normal (1x).");
      render();
    }

    function retryListeningAudio() {
      state.listening.audioError = false;
      render();
      playListeningAudio(true);
    }

    function submitListeningAnswer(inputOverride) {
      if (state.view !== "study" || !state.currentPick) return;
      const { card } = state.currentPick;
      if (card.kind !== "listening") return;
      if (typeof inputOverride === "string") {
        state.listening.input = inputOverride;
      }
      const detail = state.deckDetails.get(state.activeDeckId);
      const note = detail ? detail.notesMap.get(card.noteId) : null;
      const accepted = getAcceptedListeningAnswers(card, note);
      state.listening.result = ankiListening.compareAnswer(state.listening.input, accepted);
      state.revealed = true;
      announce(
        state.listening.result.exactMatch
          ? "Respuesta correcta."
          : "Revisa las diferencias y elige una calificación."
      );
      render();
    }

    function motionAllowed() {
      return !win.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        && !doc.documentElement?.hasAttribute?.("data-motion-off")
        && !win.frameElement?.ownerDocument?.documentElement?.hasAttribute?.("data-motion-off");
    }

    function bindCardSwipe(stage, reveal) {
      let gesture;
      stage.addEventListener("pointerdown", (event) => {
        if (!event.isPrimary || event.button !== 0 || event.target.closest("button, input, textarea, a, audio, select, label, [contenteditable]")) return;
        gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
      });
      stage.addEventListener("pointermove", (event) => {
        if (gesture?.id !== event.pointerId) return;
        const dx = event.clientX - gesture.x;
        const dy = event.clientY - gesture.y;
        if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) gesture = undefined;
        else if (dx < -12 && motionAllowed()) {
          stage.setPointerCapture?.(event.pointerId);
          stage.style.translate = Math.max(dx * .42, -64) + "px 0";
        }
      });
      const finish = (event) => {
        if (gesture?.id !== event.pointerId) return;
        const dx = gesture.x - event.clientX;
        const dy = Math.abs(gesture.y - event.clientY);
        gesture = undefined;
        stage.style.removeProperty("translate");
        if (event.type === "pointerup" && dx >= 62 && dx > dy * 1.5) reveal();
      };
      stage.addEventListener("pointerup", finish);
      stage.addEventListener("pointercancel", finish);
      stage.addEventListener("lostpointercapture", finish);
    }

    function animateCardIn() {
      if (!motionAllowed()) return;
      doc.getElementById("anki-app")?.querySelector?.(".anki-card-stage")?.animate?.(
        [{ opacity: .78, translate: "15px 0" }, { opacity: 1, translate: "0 0" }],
        { duration: 220, easing: "ease-out" }
      );
    }

    function revealAnswer() {
      if (state.view !== "study" || !state.currentPick || state.revealed) return;
      state.revealed = true;
      announce("Respuesta mostrada.");
      render();
      animateCardIn();
    }

    async function submitRating(rating) {
      if (state.view !== "study" || !state.currentPick || !state.revealed || state.busy) return;
      state.busy = true;
      state.errorMsg = "";
      try {
        const now = nowFn();
        const detail = state.deckDetails.get(state.activeDeckId);
        const { card, reviewState } = state.currentPick;
        const seq = state.sessionStats.reviewed + 1;
        const res = scheduler.rateCard(reviewState, rating, now, seq);

        await state.db.saveReviewTransition(
          { reviewState: res.nextState, reviewLog: res.reviewLog },
          now
        );

        detail.statesMap.set(card.id, res.nextState);
        state.dailyTracker = ankiScheduler.recordDailyUsage(
          state.dailyTracker,
          res.countedAs,
          now,
          { resetHour: state.limits.resetHour }
        );
        await state.db.setMeta(`dailyTracker:${state.dailyTracker.dayKey}`, state.dailyTracker);

        state.undoStack = ankiScheduler.pushUndoEntry(state.undoStack, {
          cardId: card.id,
          deckId: state.activeDeckId,
          prevState: res.prevState,
          reviewLogId: res.reviewLog.id,
          countedAs: res.countedAs,
          rating: Number(rating),
          dayKey: state.dailyTracker.dayKey,
        });

        state.sessionStats.reviewed += 1;
        state.sessionStats.ratings[Number(rating)] =
          (state.sessionStats.ratings[Number(rating)] || 0) + 1;

        refreshDeckCounts(state.activeDeckId);
        state.revealed = false;
        resetListeningState();
        state.currentPick = ankiScheduler.pickNextCard(
          detail.cards,
          detail.statesMap,
          state.dailyTracker,
          state.limits,
          now
        );
        state.view = state.currentPick ? "study" : "summary";
        if (state.currentPick) await loadCardMediaUrls(state.currentPick.card);
        else revokeActiveMediaUrls();
        announce(state.currentPick ? "Tarjeta calificada." : "Sesión completada.");
      } catch (err) {
        state.errorMsg = err && err.message ? err.message : "No se pudo guardar el repaso.";
      } finally {
        state.busy = false;
        render();
        if (!state.errorMsg && state.view === "study") animateCardIn();
      }
    }

    async function undoLast() {
      if (state.undoStack.length === 0 || state.busy) return;
      state.busy = true;
      state.errorMsg = "";
      try {
        const now = nowFn();
        const undone = ankiScheduler.undoLastReview(
          state.undoStack,
          state.dailyTracker,
          now,
          { resetHour: state.limits.resetHour }
        );
        if (!undone) return;

        await state.db.undoReviewTransition(
          { restoredState: undone.restoredState, removedLogId: undone.removedLogId },
          now
        );

        const detail = state.deckDetails.get(undone.entry.deckId);
        if (detail) {
          detail.statesMap.set(undone.entry.cardId, undone.restoredState);
        }
        state.undoStack = undone.nextStack;
        state.dailyTracker = undone.nextDailyTracker;
        await state.db.setMeta(`dailyTracker:${state.dailyTracker.dayKey}`, state.dailyTracker);

        if (state.sessionStats.reviewed > 0) state.sessionStats.reviewed -= 1;
        const rKey = undone.entry.rating;
        if (state.sessionStats.ratings[rKey] > 0) state.sessionStats.ratings[rKey] -= 1;

        refreshDeckCounts(state.activeDeckId);
        const restoredCard = detail ? detail.cards.find((c) => c.id === undone.entry.cardId) : null;
        if (restoredCard) {
          state.currentPick = {
            card: restoredCard,
            reviewState: undone.restoredState,
            bucket: undone.restoredState.state === "new" ? "new" : "review",
          };
          state.revealed = false;
          await loadCardMediaUrls(restoredCard);
          resetListeningState();
          state.view = "study";
        }
        announce("Última respuesta deshecha.");
      } catch (err) {
        state.errorMsg = err && err.message ? err.message : "No se pudo deshacer.";
      } finally {
        state.busy = false;
        render();
      }
    }

    function backToDecks() {
      revokeActiveMediaUrls();
      resetListeningState();
      state.view = "decks";
      state.activeDeckId = null;
      state.currentPick = null;
      state.revealed = false;
      state.errorMsg = "";
      for (const deckId of state.deckDetails.keys()) {
        refreshDeckCounts(deckId);
      }
      render();
    }


    function revokeActiveMediaUrls() {
      stopListeningSpeech();
      const urlApi = (win && win.URL) || (typeof URL !== "undefined" ? URL : null);
      if (urlApi && typeof urlApi.revokeObjectURL === "function") {
        for (const u of state.activeCardMediaUrls.values()) {
          try { urlApi.revokeObjectURL(u); } catch {}
        }
      }
      state.activeCardMediaUrls.clear();
    }

    async function loadCardMediaUrls(card) {
      revokeActiveMediaUrls();
      if (!card || !state.db) return;
      const urlApi = (win && win.URL) || (typeof URL !== "undefined" ? URL : null);
      if (!urlApi || typeof urlApi.createObjectURL !== "function") return;
      const ids = [];
      if (card.audioRef) ids.push(card.audioRef);
      if (Array.isArray(card.imageRefs)) ids.push(...card.imageRefs);
      for (const mediaId of [...new Set(ids)]) {
        try {
          const rec = await state.db.getMedia(mediaId);
          if (rec && rec.blob && typeof Blob !== "undefined" && rec.blob instanceof Blob) {
            state.activeCardMediaUrls.set(mediaId, urlApi.createObjectURL(rec.blob));
          }
        } catch {
          // Ignorar medio faltante
        }
      }
    }

    function runApkgWorker(buffer, fileName) {
      if (typeof parseApkgFn === "function") {
        return parseApkgFn(buffer, {
          fileName,
          onProgress: (prog) => {
            state.importProgress = prog;
            render();
          },
        });
      }
      const WorkerCtor =
        typeof workerFactory === "function"
          ? workerFactory
          : win && typeof win.Worker === "function"
            ? (url) => new win.Worker(url)
            : typeof Worker === "function"
              ? (url) => new Worker(url)
              : null;
      if (!WorkerCtor) {
        return Promise.reject(new Error("Web Worker no disponible en este navegador."));
      }
      return new Promise((resolve, reject) => {
        const worker = WorkerCtor(assetUrl("../js/anki-worker.js"));
        worker.addEventListener("message", (ev) => {
          const msg = ev && ev.data ? ev.data : {};
          if (msg.type === "progress") {
            state.importProgress = {
              stage: msg.stage,
              percent: msg.percent,
              message: msg.message,
            };
            render();
          } else if (msg.type === "result") {
            if (typeof worker.terminate === "function") worker.terminate();
            resolve(msg.result);
          } else if (msg.type === "error") {
            if (typeof worker.terminate === "function") worker.terminate();
            reject(new Error(msg.message || "Error al importar .apkg."));
          }
        });
        worker.addEventListener("error", (err) => {
          if (typeof worker.terminate === "function") worker.terminate();
          reject(new Error((err && err.message) || "Error inesperado en el Web Worker."));
        });
        const transfer = buffer instanceof ArrayBuffer ? [buffer] : [];
        worker.postMessage({ type: "parse_apkg", buffer, fileName }, transfer);
      });
    }

    async function startApkgImport(file) {
      if (!file || state.busy) return;
      state.busy = true;
      state.errorMsg = "";
      state.infoMsg = "";
      state.pendingImport = null;
      state.importProgress = { stage: "read", percent: 5, message: `Leyendo ${file.name || "archivo.apkg"}...` };
      render();

      try {
        const buffer = typeof file.arrayBuffer === "function"
          ? await file.arrayBuffer()
          : file.buffer || file;
        const parsed = await runApkgWorker(buffer, file.name || "mazo.apkg");
        state.pendingImport = parsed;
        state.importProgress = null;
        announce(`Vista previa lista para ${parsed.preview.deckTitle}.`);
      } catch (err) {
        state.importProgress = null;
        state.pendingImport = null;
        state.errorMsg = err && err.message ? err.message : "No se pudo leer el archivo .apkg.";
        announce(state.errorMsg);
      } finally {
        state.busy = false;
        render();
      }
    }

    async function confirmApkgImport() {
      if (!state.pendingImport || state.busy) return;
      state.busy = true;
      state.errorMsg = "";
      try {
        const pending = state.pendingImport;
        const res = await state.db.upsertDeckContent(
          {
            deck: pending.deck,
            notes: pending.notes,
            cards: pending.cards,
            media: pending.media,
            replaceContent: true,
          },
          nowFn()
        );
        await loadPersistentState();
        state.pendingImport = null;
        state.infoMsg =
          res.preservedProgressCount > 0
            ? `Mazo "${res.deck.title}" actualizado (${res.cardsCount} tarjetas, ${res.preservedProgressCount} con progreso conservado).`
            : `Mazo "${res.deck.title}" importado (${res.cardsCount} tarjetas).`;
        announce(state.infoMsg);
      } catch (err) {
        state.errorMsg = err && err.message ? err.message : "Error al guardar el mazo importado.";
        announce(state.errorMsg);
      } finally {
        state.busy = false;
        render();
      }
    }

    function cancelApkgImport() {
      state.pendingImport = null;
      state.importProgress = null;
      state.errorMsg = "";
      announce("Importación cancelada.");
      render();
    }

    function formatBytes(bytes) {
      const n = Number(bytes || 0);
      if (!Number.isFinite(n) || n <= 0) return "0 B";
      if (n < 1024) return `${n} B`;
      if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
      return `${(n / (1024 * 1024)).toFixed(2)} MB`;
    }

    async function exportFullBackup() {
      if (state.busy || typeof state.db.exportBackup !== "function") return;
      state.busy = true;
      state.errorMsg = "";
      render();
      try {
        const backup = await state.db.exportBackup();
        const json = JSON.stringify(backup);
        if (typeof doc.createElement === "function" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
          const blob = new Blob([json], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = doc.createElement("a");
          a.href = url;
          a.download = `anki-respaldo-${new Date(nowFn()).toISOString().slice(0, 10)}.json`;
          doc.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
        state.infoMsg = `Respaldo exportado (${backup.counts.decks} mazos, ${backup.counts.cards} tarjetas, ${backup.counts.media} medios).`;
        announce(state.infoMsg);
        return backup;
      } catch (err) {
        state.errorMsg = err && err.message ? err.message : "No se pudo exportar el respaldo.";
        announce(state.errorMsg);
        return null;
      } finally {
        state.busy = false;
        render();
      }
    }

    async function importFullBackupText(text) {
      if (state.busy || typeof state.db.importBackup !== "function") return null;
      state.busy = true;
      state.errorMsg = "";
      state.infoMsg = "";
      render();
      try {
        const res = await state.db.importBackup(text, { mode: "replace" });
        await loadPersistentState();
        state.infoMsg = `Respaldo restaurado (${res.decks} mazos, ${res.cards} tarjetas, ${res.media} medios).`;
        announce(state.infoMsg);
        return res;
      } catch (err) {
        state.errorMsg = err && err.message ? err.message : "No se pudo restaurar el respaldo.";
        announce(state.errorMsg);
        return null;
      } finally {
        state.busy = false;
        render();
      }
    }

    async function importFullBackupFile(file) {
      if (!file) return;
      try {
        const text = typeof file.text === "function" ? await file.text() : await new Response(file).text();
        await importFullBackupText(text);
      } catch (err) {
        state.errorMsg = err && err.message ? err.message : "Error al leer el archivo de respaldo.";
        announce(state.errorMsg);
        render();
      }
    }

    async function confirmDeleteDeck(deckId) {
      if (state.busy) return;
      state.busy = true;
      state.errorMsg = "";
      try {
        await state.db.deleteDeck(deckId, { keepProgress: false });
        state.confirmDeleteDeckId = null;
        await loadPersistentState();
        state.infoMsg = "Mazo borrado junto con sus medios y progreso.";
        announce(state.infoMsg);
      } catch (err) {
        state.errorMsg = err && err.message ? err.message : "No se pudo borrar el mazo.";
        announce(state.errorMsg);
      } finally {
        state.busy = false;
        render();
      }
    }

    function renderDecksView() {
      const fileInput = el("input", {
        id: "anki-apkg-input",
        type: "file",
        accept: ".apkg,.zip",
        className: "anki-file-input",
        disabled: state.busy,
      });
      fileInput.addEventListener("change", () => {
        const file = fileInput.files && fileInput.files[0];
        if (file) startApkgImport(file);
        fileInput.value = "";
      });
      const importBtn = el("label", {
        for: "anki-apkg-input",
        className: "anki-btn anki-btn-primary",
        role: "button",
        tabindex: "0",
        textContent: "Importar .apkg",
      });
      importBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fileInput.click();
        }
      });

      const header = el("div", { className: "anki-header" }, [
        el("div", {}, [
          el("h1", { className: "anki-title", textContent: "Anki · Tarjetas de repaso" }),
          el("p", {
            className: "anki-subtitle",
            textContent: "Repaso espaciado local con FSRS. Tus avances permanecen en este navegador.",
          }),
        ]),
        el("div", { className: "anki-import-bar" }, [
          fileInput,
          importBtn,
          (() => {
            const expBtn = el("button", {
              type: "button",
              className: "anki-btn",
              "data-action": "export-backup",
              disabled: state.busy,
              textContent: "Exportar respaldo",
            });
            expBtn.addEventListener("click", exportFullBackup);
            return expBtn;
          })(),
          (() => {
            const bkpInput = el("input", {
              id: "anki-backup-input",
              type: "file",
              accept: ".json,application/json",
              className: "anki-file-input",
              disabled: state.busy,
            });
            bkpInput.addEventListener("change", () => {
              const f = bkpInput.files && bkpInput.files[0];
              if (f) importFullBackupFile(f);
              bkpInput.value = "";
            });
            const bkpLbl = el("label", {
              for: "anki-backup-input",
              className: "anki-btn",
              role: "button",
              tabindex: "0",
              textContent: "Restaurar respaldo",
            });
            bkpLbl.addEventListener("keydown", (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                bkpInput.click();
              }
            });
            return el("span", { className: "anki-backup-wrap" }, [bkpInput, bkpLbl]);
          })(),
        ]),
      ]);

      const newLimitInput = el("input", {
        id: "anki-limit-new",
        type: "number",
        min: "0",
        max: "500",
        className: "anki-input",
        value: String(state.limits.newPerDay),
      });
      const reviewLimitInput = el("input", {
        id: "anki-limit-review",
        type: "number",
        min: "0",
        max: "2000",
        className: "anki-input",
        value: String(state.limits.reviewPerDay),
      });
      const saveLimitsBtn = el("button", {
        type: "button",
        className: "anki-btn",
        textContent: "Aplicar límites",
      });
      saveLimitsBtn.addEventListener("click", () => {
        saveLimits(Number(newLimitInput.value), Number(reviewLimitInput.value));
      });

      const limitsBar = el("section", { className: "anki-limits-bar", "aria-label": "Límites diarios" }, [
        el("label", { className: "anki-field", for: "anki-limit-new", textContent: "Nuevas / día" }, [
          newLimitInput,
        ]),
        el("label", { className: "anki-field", for: "anki-limit-review", textContent: "Repasos / día" }, [
          reviewLimitInput,
        ]),
        saveLimitsBtn,
      ]);

      const list = el("ul", { className: "anki-deck-list" });
      for (const deck of state.decks) {
        const detail = state.deckDetails.get(deck.id);
        const counts = detail.counts;
        const studyBtn = el("button", {
          type: "button",
          className: counts.totalAvailable > 0 ? "anki-btn anki-btn-primary" : "anki-btn",
          "data-study-deck": deck.id,
          textContent: counts.totalAvailable > 0 ? "Estudiar" : "Al día (ver resumen)",
        });
        studyBtn.addEventListener("click", () => startStudy(deck.id));

        const deckBytes = state.storageStats && state.storageStats.perDeckBytes
          ? (state.storageStats.perDeckBytes[deck.id] || 0)
          : 0;
        const delBtn = el("button", {
          type: "button",
          className: "anki-btn anki-btn-danger",
          "data-delete-deck": deck.id,
          "aria-expanded": state.confirmDeleteDeckId === deck.id ? "true" : "false",
          textContent: "Borrar",
        });
        delBtn.addEventListener("click", () => {
          state.confirmDeleteDeckId = state.confirmDeleteDeckId === deck.id ? null : deck.id;
          render();
        });

        const cardChildren = [
          el("div", { className: "anki-deck-info" }, [
            el("div", { className: "anki-deck-title-row" }, [
              el("h2", { className: "anki-deck-title", textContent: deck.title }),
              el("span", { className: "anki-level-pill", textContent: deck.level }),
              el("span", { className: "anki-count-pill", textContent: formatBytes(deckBytes) }),
            ]),
            el("p", {
              className: "anki-deck-desc",
              textContent: deck.description || `${detail.cards.length} tarjetas`,
            }),
            el("div", { className: "anki-counts" }, [
              el("span", { className: "anki-count-pill anki-count-new" }, [
                "Nuevas: ",
                el("strong", { textContent: String(counts.newAvailable) }),
              ]),
              el("span", { className: "anki-count-pill anki-count-learn" }, [
                "En aprendizaje: ",
                el("strong", { textContent: String(counts.learningDue) }),
              ]),
              el("span", { className: "anki-count-pill anki-count-review" }, [
                "Por repasar: ",
                el("strong", { textContent: String(counts.reviewAvailable) }),
              ]),
            ]),
          ]),
          el("div", { className: "anki-deck-actions" }, [studyBtn, delBtn]),
        ];

        if (state.confirmDeleteDeckId === deck.id) {
          const confirmBtn = el("button", {
            type: "button",
            className: "anki-btn anki-btn-danger",
            "data-confirm-delete": deck.id,
            textContent: "Confirmar borrado",
          });
          confirmBtn.addEventListener("click", () => confirmDeleteDeck(deck.id));
          const cancelDelBtn = el("button", {
            type: "button",
            className: "anki-btn",
            "data-cancel-delete": deck.id,
            textContent: "Cancelar",
          });
          cancelDelBtn.addEventListener("click", () => {
            state.confirmDeleteDeckId = null;
            render();
          });
          cardChildren.push(
            el("div", { className: "anki-delete-confirm", role: "alertdialog", "aria-label": `Confirmar borrado de ${deck.title}` }, [
              el("p", { textContent: `¿Borrar "${deck.title}", sus medios y todo su progreso?` }),
              el("div", { className: "anki-delete-confirm-actions" }, [confirmBtn, cancelDelBtn]),
            ])
          );
        }

        const li = el("li", { className: "anki-deck-card", "data-deck-id": deck.id }, cardChildren);
        list.appendChild(li);
      }

      const blocks = [header];
      if (state.storageStats) {
        const s = state.storageStats;
        const browserPart = s.browserEstimate && s.browserEstimate.supported && s.browserEstimate.quota
          ? ` · Navegador: ${formatBytes(s.browserEstimate.usage)} / ${formatBytes(s.browserEstimate.quota)}`
          : "";
        blocks.push(
          el("div", {
            className: "anki-storage-bar",
            "data-storage-summary": "true",
            textContent: `Espacio usado en Anki: ${formatBytes(s.totalBytes)} (${formatBytes(s.mediaBytes)} en medios · ${s.deckCount} mazos · ${s.cardCount} tarjetas)${browserPart}`,
          })
        );
      }
      if (state.infoMsg) {
        blocks.push(el("div", { className: "anki-callout", role: "status", textContent: state.infoMsg }));
      }
      if (state.importProgress) {
        const pct = Math.max(0, Math.min(100, Number(state.importProgress.percent) || 0));
        blocks.push(
          el("section", { className: "anki-progress-wrap", "aria-label": "Progreso de importación" }, [
            el("p", { className: "anki-progress-text", textContent: state.importProgress.message || "Procesando..." }),
            el("div", { className: "anki-progress-bar", role: "progressbar", "aria-valuenow": String(pct), "aria-valuemin": "0", "aria-valuemax": "100" }, [
              el("div", { className: "anki-progress-fill", style: `width: ${pct}%` }),
            ]),
          ])
        );
      }
      if (state.pendingImport) {
        const p = state.pendingImport.preview;
        const confirmBtn = el("button", {
          type: "button",
          id: "anki-confirm-import",
          className: "anki-btn anki-btn-primary",
          disabled: state.busy || p.cardsCount === 0,
          textContent: "Confirmar importación",
        });
        confirmBtn.addEventListener("click", confirmApkgImport);
        const cancelBtn = el("button", {
          type: "button",
          id: "anki-cancel-import",
          className: "anki-btn",
          disabled: state.busy,
          textContent: "Cancelar",
        });
        cancelBtn.addEventListener("click", cancelApkgImport);

        const previewChildren = [
          el("h2", { className: "anki-deck-title", textContent: `Vista previa: ${p.deckTitle}` }),
          el("div", { className: "anki-preview-meta" }, [
            el("span", { className: "anki-count-pill", textContent: `Formato: ${p.format} · Medios: ${p.mediaFormat}` }),
            el("span", { className: "anki-count-pill", textContent: `Notas: ${p.notesCount}` }),
            el("span", { className: "anki-count-pill", textContent: `Tarjetas: ${p.cardsCount}` }),
            el("span", { className: "anki-count-pill", textContent: `Archivos: ${p.mediaCount}` }),
          ]),
        ];

        if (p.skippedCount > 0) {
          const reasonItems = (p.skippedReasons || []).map((r) =>
            el("li", { textContent: `${r.count} nota(s): ${r.reason}` })
          );
          previewChildren.push(
            el("div", { className: "anki-preview-warn" }, [
              el("strong", { textContent: `Se omitieron ${p.skippedCount} nota(s) no compatibles:` }),
              el("ul", {}, reasonItems),
            ])
          );
        }

        if (p.missingMedia && p.missingMedia.length > 0) {
          previewChildren.push(
            el("div", { className: "anki-preview-warn" }, [
              el("strong", { textContent: `Faltan ${p.missingMedia.length} archivo(s) de medios en el .apkg:` }),
              el("p", { className: "anki-subtitle", textContent: p.missingMedia.slice(0, 5).join(", ") }),
            ])
          );
        }

        if (p.sampleCards && p.sampleCards.length > 0) {
          const sampleLis = p.sampleCards.map((s) =>
            el("li", { className: "anki-preview-sample" }, [
              el("strong", { textContent: `[${s.kind}] ` }),
              s.front || "(sin anverso)",
              " → ",
              s.back || "(sin reverso)",
            ])
          );
          previewChildren.push(el("ul", { className: "anki-preview-samples" }, sampleLis));
        }

        previewChildren.push(el("div", { className: "anki-session-meta" }, [confirmBtn, cancelBtn]));
        blocks.push(el("section", { className: "anki-preview-card", "aria-label": "Vista previa de importación" }, previewChildren));
      }
      blocks.push(limitsBar, list);
      return blocks;
    }

    function renderStudyView() {
      const detail = state.deckDetails.get(state.activeDeckId);
      const { card, reviewState } = state.currentPick;
      const note = detail.notesMap.get(card.noteId);
      const fields = note?.fields || {};
      const example = fields.exampleSentence || fields.example || "";
      const collocation = fields.collocation;
      const total = detail.cards.length;
      const reviewed = Math.min(state.sessionStats.reviewed, total);
      const deckTitle = detail.deck.title.replace(/\s*\(\d+ tarjetas\)$/, "");
      const counts = detail.counts;
      const now = nowFn();

      const backBtn = el("button", {
        type: "button",
        className: "anki-btn",
        id: "anki-back-decks",
        textContent: "← Volver a Mazos",
      });
      backBtn.addEventListener("click", backToDecks);

      const undoBtn = el("button", {
        type: "button",
        className: "anki-btn",
        id: "anki-undo-btn",
        disabled: state.undoStack.length === 0 || state.busy,
        textContent: "Deshacer",
      });
      undoBtn.addEventListener("click", undoLast);

      const topBar = el("div", { className: "anki-session-bar" }, [
        el("div", { className: "anki-session-meta" }, [
          backBtn,
          el("strong", { textContent: deckTitle }),
          el("span", { className: "anki-card-meta", textContent: total + " tarjetas" }),
        ]),
        el("div", { className: "anki-session-meta" }, [
          el("span", { className: "anki-count-pill anki-count-new" }, [
            "Nuevas: ",
            el("strong", { textContent: String(counts.newAvailable) }),
          ]),
          el("span", { className: "anki-count-pill anki-count-learn" }, [
            "Aprendizaje: ",
            el("strong", { textContent: String(counts.learningDue) }),
          ]),
          el("span", { className: "anki-count-pill anki-count-review" }, [
            "Repasar: ",
            el("strong", { textContent: String(counts.reviewAvailable) }),
          ]),
          undoBtn,
        ]),
      ]);

      const isListening = card.kind === "listening";
      const meta = el("div", { className: "anki-face-meta" }, [
        el("span", {
          className: "anki-card-meta",
          textContent: ["Tarjeta " + Math.min(reviewed + 1, total) + " de " + total,
            (fields.level || detail.deck.level) && "Nivel " + (fields.level || detail.deck.level),
            isListening ? "Listening" : "Vocabulario"].filter(Boolean).join(" · "),
        }),
      ]);
      const stageChildren = [meta];

      if (isListening) {
        meta.appendChild(el("span", { className: "anki-card-meta anki-dictation-pill", textContent: "Dictado" }));
        const audioSrc = getListeningAudioSrc(card);
        const browserSpeech = detail.deck.source === "builtin" && Boolean(fields.speechLang);
        const speechSupported = Boolean(win?.speechSynthesis && win.SpeechSynthesisUtterance);
        const canPlay = Boolean(audioSrc) || (browserSpeech && speechSupported);
        let audioEl = null;
        if (audioSrc) {
          const existingAudio = state.activeAudioEl;
          if (existingAudio && existingAudio.getAttribute?.("src") === audioSrc) {
            audioEl = existingAudio;
          } else {
            stopActiveAudioEl();
            audioEl = el("audio", {
              preload: "none",
              src: audioSrc,
              "aria-label": "Audio de escucha",
            });
            audioEl.addEventListener("error", () => {
              state.listening.audioError = true;
              render();
            });
            const syncAudio = () => updateListeningPlayback({
              percent: Number.isFinite(audioEl.duration) && audioEl.duration > 0 ? audioEl.currentTime / audioEl.duration * 100 : 0,
              seconds: audioEl.currentTime,
              active: !audioEl.paused && !audioEl.ended,
            });
            for (const event of ["timeupdate", "play", "pause", "ended"]) audioEl.addEventListener(event, syncAudio);
            state.activeAudioEl = audioEl;
          }
          audioEl.playbackRate = state.listening.slowRate ? 0.75 : 1;
        } else {
          state.activeAudioEl = null;
          if (!canPlay) state.listening.audioError = true;
        }

        const playBtn = el("button", {
          type: "button",
          id: "anki-listen-play",
          className: "anki-btn anki-btn-primary",
          disabled: !canPlay,
          textContent: "Reproducir",
        });
        playBtn.addEventListener("click", () => playListeningAudio(false));

        const replayBtn = el("button", {
          type: "button",
          id: "anki-listen-replay",
          className: "anki-btn",
          disabled: !canPlay,
          textContent: "Repetir",
        });
        replayBtn.addEventListener("click", () => playListeningAudio(true));

        const slowBtn = el("button", {
          type: "button",
          id: "anki-listen-slow",
          disabled: !canPlay,
          className: "anki-btn",
          "aria-pressed": state.listening.slowRate ? "true" : "false",
          textContent: state.listening.slowRate ? "Velocidad lenta (0.75×) ✓" : "Velocidad lenta (0.75×)",
        });
        slowBtn.addEventListener("click", toggleSlowRate);

        const playback = state.listening.playback || { percent: 0, seconds: 0, active: false };
        const waveformPlay = el("button", {
          type: "button",
          className: "anki-dictation-play",
          "aria-label": "Escuchar desde la barra",
          disabled: !canPlay,
        });
        waveformPlay.addEventListener("click", () => playListeningAudio(false));
        const player = el("div", { className: "anki-dictation-player", "data-playing": String(playback.active) }, [
          waveformPlay,
          el("progress", { className: "anki-dictation-meter", max: "100", value: String(playback.percent), "aria-label": "Progreso de reproducción" }),
          el("span", { className: "anki-dictation-time", textContent: listeningTime(playback.seconds) }),
        ]);
        stageChildren.push(
          el("p", { className: "anki-subtitle anki-dictation-instruction", textContent: "Escucha el audio y escribe exactamente lo que oyes:" }),
          el("div", { className: "anki-dictation-panel" }, [
            el("div", { className: "anki-listening-controls" }, [playBtn, replayBtn, slowBtn]),
            player,
          ])
        );
        if (audioEl) stageChildren.push(audioEl);

        if (state.listening.audioError) {
          const retryBtn = el("button", {
            type: "button",
            id: "anki-listen-retry",
            className: "anki-btn",
            textContent: "Reintentar",
          });
          retryBtn.addEventListener("click", retryListeningAudio);
          stageChildren.push(
            el("div", { className: "anki-audio-error", role: "alert" }, [
              el("span", { textContent: browserSpeech
                ? (speechSupported ? "No se pudo reproducir la voz en inglés. Revisa las voces del navegador." : "Este navegador no ofrece síntesis de voz.")
                : "No se pudo cargar el audio de esta tarjeta." }),
              ...(!browserSpeech || speechSupported ? [retryBtn] : []),
            ])
          );
        }

        if (!state.revealed) {
          const inputEl = el("input", {
            type: "text",
            id: "anki-listening-input",
            className: "anki-listening-input",
            value: state.listening.input,
            placeholder: "Escribe lo que escuchas...",
            autocomplete: "off",
            spellcheck: "false",
            "aria-label": "Respuesta de escucha",
          });
          inputEl.addEventListener("input", () => {
            state.listening.input = inputEl.value;
          });
          inputEl.addEventListener("keydown", (e) => {
            if (e && e.key === "Enter") {
              if (typeof e.preventDefault === "function") e.preventDefault();
              submitListeningAnswer(inputEl.value);
            }
          });
          const checkBtn = el("button", {
            type: "button",
            id: "anki-listen-check",
            className: "anki-btn anki-btn-primary",
            textContent: "Comprobar",
          });
          checkBtn.addEventListener("click", () => submitListeningAnswer(inputEl.value));
          stageChildren.push(
            el("div", { className: "anki-listening-form" }, [inputEl, checkBtn]),
            el("p", { className: "anki-kbd-hint anki-dictation-hints" }, [
              "Atajos: ", el("kbd", { className: "anki-kbd", textContent: "Espacio" }), " para reproducir · ",
              el("kbd", { className: "anki-kbd", textContent: "Enter" }), " para comprobar.",
            ])
          );
        }
      } else {
        const frontNode = renderSafeRichContent(doc, win, card.front, state.activeCardMediaUrls, "anki-card-front");
        stageChildren.push(el("div", { className: "anki-card-prompt" }, [
          frontNode,
          ...(fields.ipa ? [el("p", { className: "anki-ipa", textContent: fields.ipa })] : []),
        ]));
        if (!card.audioRef && win.speechSynthesis && win.SpeechSynthesisUtterance && frontNode.textContent.trim()) {
          const listen = el("button", { type: "button", className: "anki-btn anki-pronounce", textContent: "Escuchar" });
          listen.addEventListener("click", () => {
            const utterance = new win.SpeechSynthesisUtterance(frontNode.textContent.trim());
            utterance.lang = "en";
            win.speechSynthesis.cancel();
            win.speechSynthesis.speak(utterance);
          });
          meta.appendChild(listen);
        }
        if (card.audioRef && state.activeCardMediaUrls.has(card.audioRef)) {
          const audioEl = el("audio", {
            controls: "controls",
            preload: "none",
            src: state.activeCardMediaUrls.get(card.audioRef),
            "aria-label": "Audio de tarjeta",
          });
          stageChildren.push(el("div", { className: "anki-card-media" }, [audioEl]));
        }
      }

      if (!state.revealed) {
        if (!isListening) {
          const revealBtn = el("button", {
            type: "button",
            className: "anki-btn anki-btn-primary",
            id: "anki-reveal-btn",
            textContent: "Mostrar respuesta",
          });
          revealBtn.addEventListener("click", revealAnswer);
          stageChildren.push(
            el("div", { className: "anki-reveal-row" }, [revealBtn]),
            el("p", { className: "anki-kbd-hint" }, [
              "Atajo: pulsa ",
              el("span", { className: "anki-kbd", textContent: "Espacio" }),
              " para mostrar la respuesta.",
            ])
          );
        }
      } else {
        const previews = scheduler.previewRatings(reviewState, now);
        const suggestedNum =
          isListening && state.listening.result && state.listening.result.suggestion
            ? state.listening.result.suggestion.rating
            : null;
        const grid = el("div", { className: "anki-ratings-grid" });
        for (const p of previews) {
          const isSuggested = suggestedNum === p.rating;
          const btnChildren = [
            el("span", { className: "anki-rate-label", textContent: `${p.rating}. ${p.label}` }),
            el("span", { className: "anki-rate-interval", textContent: p.intervalLabel }),
          ];
          if (isSuggested) {
            btnChildren.push(el("span", { className: "anki-suggest-badge", textContent: "Sugerida" }));
          }
          const rBtn = el(
            "button",
            {
              type: "button",
              className: `anki-rate-btn anki-rate-${p.key}${isSuggested ? " anki-rate-suggested" : ""}`,
              "data-rate": String(p.rating),
              disabled: state.busy,
            },
            btnChildren
          );
          rBtn.addEventListener("click", () => submitRating(p.rating));
          grid.appendChild(rBtn);
        }

        const answerNodes = [el("hr", { className: "anki-card-divider" })];
        if (isListening && state.listening.result) {
          const diffEls = state.listening.result.diff.map((tok) => {
            if (tok.status === "equal") {
              return el("span", { className: "anki-diff-token anki-diff-equal", textContent: tok.text });
            }
            if (tok.status === "missing") {
              return el("del", {
                className: "anki-diff-token anki-diff-missing",
                "aria-label": `Faltó: ${tok.text}`,
                textContent: `− ${tok.text}`,
              });
            }
            return el("ins", {
              className: "anki-diff-token anki-diff-extra",
              "aria-label": `Sobra: ${tok.text}`,
              textContent: `+ ${tok.text}`,
            });
          });
          if (diffEls.length > 0) {
            answerNodes.push(el("div", { className: "anki-diff-box", "aria-label": "Diferencias palabra por palabra" }, diffEls));
          }
          answerNodes.push(
            el("p", {
              className: "anki-card-back",
              textContent: state.listening.result.matchedTarget || card.back,
            })
          );
          if (note && note.fields && note.fields.translation) {
            answerNodes.push(el("p", { className: "anki-card-example", textContent: note.fields.translation }));
          }
        } else {
          answerNodes.push(el("div", { className: "anki-meaning" }, [
            renderSafeRichContent(doc, win, card.back, state.activeCardMediaUrls, "anki-card-back"),
            el("span", { className: "anki-meaning-label", textContent: fields.exampleSentence ? "Significado" : "Respuesta" }),
          ]));
        }

        if (example) {
          answerNodes.push(el("p", { className: "anki-card-example", textContent: example }));
        }
        if (collocation && !example.includes("Colocaciones:")) {
          answerNodes.push(el("p", { className: "anki-card-collocations", textContent: "Colocaciones: " + collocation }));
        }
        stageChildren.push(
          el("div", { className: "anki-card-answer" }, answerNodes),
          grid,
          el("p", { className: "anki-kbd-hint" }, [
            "Atajos: ",
            el("span", { className: "anki-kbd", textContent: "1" }),
            "–",
            el("span", { className: "anki-kbd", textContent: "4" }),
            " para calificar.",
          ])
        );
      }

      const stage = el("section", { className: isListening ? "anki-card-stage anki-dictation" : "anki-card-stage", "aria-label": "Tarjeta en estudio" }, stageChildren);
      if (!isListening && !state.revealed) bindCardSwipe(stage, revealAnswer);
      const progress = el("div", { className: "anki-study-progress" }, [
        el("progress", { max: String(total), value: String(reviewed), "aria-label": "Tarjetas repasadas" }),
        el("span", { textContent: reviewed + " / " + total + " tarjetas" }),
      ]);
      return [el("div", { className: "anki-study" }, [
        topBar, progress, el("div", { className: "anki-card-stack" }, [stage]),
      ])];
    }

    function renderSummaryView() {
      const detail = state.deckDetails.get(state.activeDeckId);
      const counts = detail ? detail.counts : { newRemainingToday: 0, reviewRemainingToday: 0 };
      const backBtn = el("button", {
        type: "button",
        className: "anki-btn anki-btn-primary",
        id: "anki-summary-back",
        textContent: "Volver a mazos",
      });
      backBtn.addEventListener("click", backToDecks);

      const undoBtn = el("button", {
        type: "button",
        className: "anki-btn",
        id: "anki-undo-btn",
        disabled: state.undoStack.length === 0 || state.busy,
        textContent: "Deshacer última respuesta",
      });
      undoBtn.addEventListener("click", undoLast);

      const card = el("section", { className: "anki-summary-card", "aria-label": "Resumen de la sesión" }, [
        el("h2", {
          className: "anki-title",
          textContent: `Sesión al día · ${detail ? detail.deck.title : ""}`,
        }),
        el("p", {
          className: "anki-subtitle",
          textContent:
            state.sessionStats.reviewed > 0
              ? `Completaste ${state.sessionStats.reviewed} repaso(s) en esta sesión.`
              : "No quedan tarjetas pendientes dentro de tu límite diario.",
        }),
        el("div", { className: "anki-summary-grid" }, [
          el("div", { className: "anki-stat-box" }, [
            el("strong", { textContent: String(state.sessionStats.ratings[1] || 0) }),
            "Otra vez",
          ]),
          el("div", { className: "anki-stat-box" }, [
            el("strong", { textContent: String(state.sessionStats.ratings[2] || 0) }),
            "Difícil",
          ]),
          el("div", { className: "anki-stat-box" }, [
            el("strong", { textContent: String(state.sessionStats.ratings[3] || 0) }),
            "Bien",
          ]),
          el("div", { className: "anki-stat-box" }, [
            el("strong", { textContent: String(state.sessionStats.ratings[4] || 0) }),
            "Fácil",
          ]),
        ]),
        el("p", {
          className: "anki-subtitle",
          textContent: `Cupo restante hoy: ${counts.newRemainingToday} nuevas · ${counts.reviewRemainingToday} repasos.`,
        }),
        el("div", { className: "anki-session-meta" }, [backBtn, undoBtn]),
      ]);

      return [card];
    }

    function render() {
      if (signal?.aborted) return;
      const children = [];
      if (state.errorMsg) {
        children.push(el("div", { className: "anki-alert", role: "alert", textContent: state.errorMsg }));
      }
      if (state.view === "study" && state.currentPick) {
        children.push(...renderStudyView());
      } else if (state.view === "summary") {
        children.push(...renderSummaryView());
      } else {
        children.push(...renderDecksView());
      }
      rootEl.replaceChildren(...children);
    }

    function handleKeyDown(e) {
      if (!e || isEditableTarget(e.target)) return;
      if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "z") {
        if (state.undoStack.length > 0 && (state.view === "study" || state.view === "summary")) {
          if (typeof e.preventDefault === "function") e.preventDefault();
          undoLast();
        }
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (state.view !== "study" || !state.currentPick) return;

      if ((e.code === "Space" || e.key === " ") && !state.revealed) {
        if (e.target?.closest?.("button, a, select, summary")) return;
        if (typeof e.preventDefault === "function") e.preventDefault();
        if (state.currentPick.card.kind === "listening") {
          if (!rootEl.querySelector?.("#anki-listen-play")?.disabled) playListeningAudio();
        } else revealAnswer();
        return;
      }
      if (state.revealed && ["1", "2", "3", "4"].includes(String(e.key))) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        submitRating(Number(e.key));
      }
    }

    state.db = await ankiDB.openDatabase({ dbName, indexedDB: idbImpl });
    try {
      if (!signal?.aborted) await loadPersistentState();
    } catch (error) {
      state.db.close();
      throw error;
    }
    if (!signal?.aborted) {
      doc.addEventListener("keydown", handleKeyDown);
      render();
    }

    return {
      state,
      render,
      startStudy,
      revealAnswer,
      submitRating,
      undoLast,
      backToDecks,
      saveLimits,
      startApkgImport,
      confirmApkgImport,
      exportFullBackup,
      importFullBackupText,
      confirmDeleteDeck,
      cancelApkgImport,
      submitListeningAnswer,
      toggleSlowRate,
      retryListeningAudio,
      playListeningAudio,
      handleKeyDown,
      destroy() {
        stopListeningSpeech();
        stopActiveAudioEl();
        revokeActiveMediaUrls();
        win?.removeEventListener?.("pagehide", stopListeningSpeech);
        doc.removeEventListener("keydown", handleKeyDown);
        if (state.db) state.db.close();
      },
    };
  }

  return {
    DEMO_DECK_ID,
    DEMO_CARDS_DATA,
    buildDemoDeckPayload,
    isEditableTarget,
    mount,
  };
});
