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
      null
    );
  } else {
    const ReadBook = (root.ReadBook = root.ReadBook || {});
    ReadBook.ankiUI = factory(ReadBook.ankiDB, ReadBook.ankiScheduler, ReadBook.storage);
    if (root.document && root.document.readyState === "loading") {
      root.document.addEventListener("DOMContentLoaded", () => {
        if (root.document.getElementById("anki-app")) {
          ReadBook.ankiUI.mount({
            document: root.document,
            window: root,
            indexedDB: root.indexedDB,
            storage: ReadBook.storage,
          });
        }
      });
    } else if (root.document && root.document.getElementById("anki-app")) {
      ReadBook.ankiUI.mount({
        document: root.document,
        window: root,
        indexedDB: root.indexedDB,
        storage: ReadBook.storage,
      });
    }
  }
})(typeof self !== "undefined" ? self : this, function (ankiDB, ankiScheduler, defaultStorage) {
  "use strict";

  const DEMO_DECK_ID = "deck:demo-a1-10";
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
  } = {}) {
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
      busy: false,
    };

    function announce(msg) {
      if (liveEl) liveEl.textContent = String(msg || "");
    }

    // Tema compartido con Python y el resto de Inglés
    const initialTheme =
      storage && typeof storage.getTheme === "function"
        ? storage.getTheme()
        : (doc.documentElement && doc.documentElement.dataset && doc.documentElement.dataset.theme) || "paper";
    applyTheme(doc, initialTheme, null);

    const themeSelect = doc.getElementById("anki-theme");
    if (themeSelect) {
      themeSelect.addEventListener("change", () => {
        applyTheme(doc, themeSelect.value, storage);
      });
    }
    if (win && typeof win.addEventListener === "function") {
      win.addEventListener("storage", (ev) => {
        if (ev && ev.key === "pybook_theme" && ev.newValue) {
          applyTheme(doc, ev.newValue, null);
        }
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
      if (!decks || decks.length === 0) {
        await state.db.upsertDeckContent(buildDemoDeckPayload(), now);
        decks = await state.db.listDecks();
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

    function startStudy(deckId) {
      const now = nowFn();
      const detail = state.deckDetails.get(deckId);
      if (!detail) return;
      state.activeDeckId = deckId;
      state.sessionStats = { reviewed: 0, ratings: { 1: 0, 2: 0, 3: 0, 4: 0 } };
      state.undoStack = [];
      state.revealed = false;
      state.errorMsg = "";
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
      render();
    }

    function revealAnswer() {
      if (state.view !== "study" || !state.currentPick || state.revealed) return;
      state.revealed = true;
      announce("Respuesta mostrada.");
      render();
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
        state.currentPick = ankiScheduler.pickNextCard(
          detail.cards,
          detail.statesMap,
          state.dailyTracker,
          state.limits,
          now
        );
        state.view = state.currentPick ? "study" : "summary";
        announce(state.currentPick ? "Tarjeta calificada." : "Sesión completada.");
      } catch (err) {
        state.errorMsg = err && err.message ? err.message : "No se pudo guardar el repaso.";
      } finally {
        state.busy = false;
        render();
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

    function renderDecksView() {
      const header = el("div", { className: "anki-header" }, [
        el("div", {}, [
          el("h1", { className: "anki-title", textContent: "Anki · Tarjetas de repaso" }),
          el("p", {
            className: "anki-subtitle",
            textContent: "Repaso espaciado local con FSRS. Tus avances permanecen en este navegador.",
          }),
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

        const li = el("li", { className: "anki-deck-card", "data-deck-id": deck.id }, [
          el("div", { className: "anki-deck-info" }, [
            el("div", { className: "anki-deck-title-row" }, [
              el("h2", { className: "anki-deck-title", textContent: deck.title }),
              el("span", { className: "anki-level-pill", textContent: deck.level }),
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
          studyBtn,
        ]);
        list.appendChild(li);
      }

      return [header, limitsBar, list];
    }

    function renderStudyView() {
      const detail = state.deckDetails.get(state.activeDeckId);
      const { card, reviewState } = state.currentPick;
      const note = detail.notesMap.get(card.noteId);
      const example = note && note.fields && note.fields.example ? note.fields.example : "";
      const counts = detail.counts;
      const now = nowFn();

      const backBtn = el("button", {
        type: "button",
        className: "anki-btn",
        id: "anki-back-decks",
        textContent: "← Mazos",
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
          el("strong", { textContent: detail.deck.title }),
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

      const stageChildren = [
        el("div", {}, [
          el("p", { className: "anki-card-front", textContent: card.front }),
        ]),
      ];

      if (!state.revealed) {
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
      } else {
        const previews = scheduler.previewRatings(reviewState, now);
        const grid = el("div", { className: "anki-ratings-grid" });
        for (const p of previews) {
          const rBtn = el(
            "button",
            {
              type: "button",
              className: `anki-rate-btn anki-rate-${p.key}`,
              "data-rate": String(p.rating),
              disabled: state.busy,
            },
            [
              el("span", { className: "anki-rate-label", textContent: `${p.rating}. ${p.label}` }),
              el("span", { className: "anki-rate-interval", textContent: p.intervalLabel }),
            ]
          );
          rBtn.addEventListener("click", () => submitRating(p.rating));
          grid.appendChild(rBtn);
        }

        const answerNodes = [
          el("hr", { className: "anki-card-divider" }),
          el("p", { className: "anki-card-back", textContent: card.back }),
        ];
        if (example) {
          answerNodes.push(el("p", { className: "anki-card-example", textContent: example }));
        }
        stageChildren.push(
          el("div", {}, answerNodes),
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

      const stage = el("section", { className: "anki-card-stage", "aria-label": "Tarjeta en estudio" }, stageChildren);
      return [topBar, stage];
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
        if (typeof e.preventDefault === "function") e.preventDefault();
        revealAnswer();
        return;
      }
      if (state.revealed && ["1", "2", "3", "4"].includes(String(e.key))) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        submitRating(Number(e.key));
      }
    }

    doc.addEventListener("keydown", handleKeyDown);

    state.db = await ankiDB.openDatabase({ dbName, indexedDB: idbImpl });
    await loadPersistentState();
    render();

    return {
      state,
      render,
      startStudy,
      revealAnswer,
      submitRating,
      undoLast,
      backToDecks,
      saveLimits,
      handleKeyDown,
      destroy() {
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
