/**
 * Modelo de datos y almacenamiento IndexedDB para Anki · Tarjetas de repaso (A1–C2).
 * Separa estrictamente el contenido del mazo (decks, notes, cards, media) del progreso
 * (reviewStates, reviewLogs) para actualizar mazos sin perder avances.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    const ReadBook = (root.ReadBook = root.ReadBook || {});
    ReadBook.ankiDB = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const DB_NAME = "readbook_anki_v1";
  const BACKUP_VERSION = 1;
  const MAX_BACKUP_BYTES = 150 * 1024 * 1024;

  function hasForbiddenKeys(val) {
    if (!val || typeof val !== "object") return false;
    if (Array.isArray(val)) return val.some(hasForbiddenKeys);
    for (const k of Object.keys(val)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype") return true;
      if (hasForbiddenKeys(val[k])) return true;
    }
    return false;
  }

  async function blobToBase64(blob) {
    if (!blob) return "";
    const buf = typeof blob.arrayBuffer === "function"
      ? await blob.arrayBuffer()
      : await new Response(blob).arrayBuffer();
    const bytes = new Uint8Array(buf);
    if (typeof Buffer !== "undefined") {
      return Buffer.from(bytes).toString("base64");
    }
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToBlob(b64, mimeType = "application/octet-stream") {
    const clean = String(b64 || "");
    let bytes;
    if (typeof Buffer !== "undefined") {
      bytes = new Uint8Array(Buffer.from(clean, "base64"));
    } else {
      const bin = atob(clean);
      bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    }
    return new Blob([bytes], { type: mimeType || "application/octet-stream" });
  }


  const SCHEMA_VERSION = 2;

  const STORES = Object.freeze({
    DECKS: "decks",
    NOTES: "notes",
    CARDS: "cards",
    MEDIA: "media",
    REVIEW_STATES: "reviewStates",
    REVIEW_LOGS: "reviewLogs",
    META: "meta",
  });

  const CARD_STATES = Object.freeze(["new", "learning", "review", "relearning"]);
  const MODEL_TYPES = Object.freeze(["basic", "basic_reversed", "cloze", "listening"]);

  class AnkiStorageError extends Error {
    constructor(code, message, cause = null) {
      super(message);
      this.name = "AnkiStorageError";
      this.code = code;
      if (cause) this.cause = cause;
    }
  }

  function normalizeDbError(err) {
    if (err instanceof AnkiStorageError) return err;
    const name = err && err.name ? String(err.name) : "";
    const msg = err && err.message ? String(err.message) : String(err || "Error de almacenamiento");
    const codeNum = err && typeof err.code === "number" ? err.code : 0;

    if (
      name === "QuotaExceededError" ||
      name === "NS_ERROR_DOM_QUOTA_REACHED" ||
      codeNum === 22 ||
      /quota/i.test(msg)
    ) {
      return new AnkiStorageError(
        "QUOTA_EXCEEDED",
        "Espacio de almacenamiento lleno en el navegador. Exporta un respaldo o elimina mazos que no uses.",
        err
      );
    }
    if (name === "ConstraintError") {
      return new AnkiStorageError(
        "CONSTRAINT_ERROR",
        "Conflicto de identificador único al guardar en IndexedDB.",
        err
      );
    }
    if (name === "AbortError" || name === "TransactionInactiveError" || name === "InvalidStateError") {
      return new AnkiStorageError(
        "TX_FAILED",
        "La transacción de almacenamiento se interrumpió antes de completarse.",
        err
      );
    }
    if (name === "VersionError") {
      return new AnkiStorageError(
        "VERSION_ERROR",
        "La base de datos local tiene una versión incompatible.",
        err
      );
    }
    return new AnkiStorageError("DB_ERROR", msg, err);
  }

  function sanitizeIdPart(value, fallback = "item") {
    const clean = String(value == null ? "" : value)
      .trim()
      .replace(/[^a-zA-Z0-9._:-]+/g, "_")
      .replace(/^_+|_+$/g, "");
    return clean || fallback;
  }

  function makeDeckId(slugOrId) {
    const raw = String(slugOrId == null ? "" : slugOrId).trim();
    if (raw.startsWith("deck:")) return raw;
    return `deck:${sanitizeIdPart(raw, "custom")}`;
  }

  function makeNoteId(deckId, guid) {
    const d = makeDeckId(deckId);
    const g = sanitizeIdPart(guid, "note");
    return `note:${d.slice(5)}:${g}`;
  }

  function makeCardId(noteId, ord = 0) {
    const n = String(noteId || "").startsWith("note:") ? String(noteId).slice(5) : sanitizeIdPart(noteId, "note");
    const o = Number.isFinite(Number(ord)) ? Math.max(0, Math.floor(Number(ord))) : 0;
    return `card:${n}:${o}`;
  }

  function makeMediaId(deckId, filename) {
    const d = makeDeckId(deckId).slice(5);
    const f = sanitizeIdPart(filename, "media");
    return `media:${d}:${f}`;
  }

  function makeReviewLogId(cardId, reviewedAt, seq = 0) {
    const c = sanitizeIdPart(cardId, "card");
    const ts = Number.isFinite(Number(reviewedAt)) ? Math.floor(Number(reviewedAt)) : Date.now();
    const s = Number.isFinite(Number(seq)) ? Math.max(0, Math.floor(Number(seq))) : 0;
    return `log:${c}:${ts}:${s}`;
  }

  function createDeckRecord(input, now = Date.now()) {
    if (!input || !input.id && !input.slug && !input.title) {
      throw new AnkiStorageError("INVALID_RECORD", "El mazo requiere un id o título.");
    }
    const id = makeDeckId(input.id || input.slug || input.title);
    return {
      id,
      title: String(input.title || id).trim(),
      description: String(input.description || "").trim(),
      level: String(input.level || "custom").trim(),
      source: input.source === "builtin" || input.source === "apkg" ? input.source : "custom",
      author: String(input.author || "").trim(),
      license: String(input.license || "").trim(),
      version: Number.isFinite(Number(input.version)) ? Number(input.version) : 1,
      apkgDeckId: input.apkgDeckId != null ? String(input.apkgDeckId) : null,
      cardCount: Number.isFinite(Number(input.cardCount)) ? Math.max(0, Math.floor(Number(input.cardCount))) : 0,
      createdAt: Number.isFinite(Number(input.createdAt)) ? Number(input.createdAt) : now,
      updatedAt: Number.isFinite(Number(input.updatedAt)) ? Number(input.updatedAt) : now,
    };
  }

  function createNoteRecord(input, now = Date.now()) {
    if (!input || !input.deckId) {
      throw new AnkiStorageError("INVALID_RECORD", "La nota requiere deckId.");
    }
    const deckId = makeDeckId(input.deckId);
    const guid = String(input.guid || input.id || "").trim();
    if (!guid) {
      throw new AnkiStorageError("INVALID_RECORD", "La nota requiere guid o id estable.");
    }
    const id = input.id && String(input.id).startsWith("note:") ? String(input.id) : makeNoteId(deckId, guid);
    const modelType = MODEL_TYPES.includes(input.modelType) ? input.modelType : "basic";
    return {
      id,
      deckId,
      guid,
      modelType,
      fields: input.fields && typeof input.fields === "object" ? { ...input.fields } : {},
      tags: Array.isArray(input.tags) ? input.tags.map((t) => String(t).trim()).filter(Boolean) : [],
      mediaRefs: Array.isArray(input.mediaRefs) ? [...new Set(input.mediaRefs.map(String))] : [],
      createdAt: Number.isFinite(Number(input.createdAt)) ? Number(input.createdAt) : now,
      updatedAt: Number.isFinite(Number(input.updatedAt)) ? Number(input.updatedAt) : now,
    };
  }

  function createCardRecord(input, now = Date.now()) {
    if (!input || !input.deckId || !input.noteId) {
      throw new AnkiStorageError("INVALID_RECORD", "La tarjeta requiere deckId y noteId.");
    }
    const deckId = makeDeckId(input.deckId);
    const ord = Number.isFinite(Number(input.ord)) ? Math.max(0, Math.floor(Number(input.ord))) : 0;
    const id = input.id && String(input.id).startsWith("card:") ? String(input.id) : makeCardId(input.noteId, ord);
    const kind = ["basic", "reversed", "cloze", "listening"].includes(input.kind) ? input.kind : "basic";
    return {
      id,
      deckId,
      noteId: String(input.noteId),
      ord,
      kind,
      front: String(input.front || ""),
      back: String(input.back || ""),
      audioRef: input.audioRef ? String(input.audioRef) : null,
      imageRefs: Array.isArray(input.imageRefs) ? [...new Set(input.imageRefs.map(String))] : [],
      createdAt: Number.isFinite(Number(input.createdAt)) ? Number(input.createdAt) : now,
      updatedAt: Number.isFinite(Number(input.updatedAt)) ? Number(input.updatedAt) : now,
    };
  }

  function createMediaRecord(input, now = Date.now()) {
    if (!input || !input.deckId || !input.filename) {
      throw new AnkiStorageError("INVALID_RECORD", "El medio requiere deckId y filename.");
    }
    const deckId = makeDeckId(input.deckId);
    const filename = String(input.filename).trim();
    const id = input.id && String(input.id).startsWith("media:") ? String(input.id) : makeMediaId(deckId, filename);
    const blob = input.blob !== undefined ? input.blob : null;
    const inferredSize =
      blob && typeof blob.size === "number"
        ? blob.size
        : blob && typeof blob.byteLength === "number"
          ? blob.byteLength
          : 0;
    return {
      id,
      deckId,
      filename,
      mimeType: String(input.mimeType || "application/octet-stream"),
      size: Number.isFinite(Number(input.size)) ? Math.max(0, Number(input.size)) : inferredSize,
      blob,
      createdAt: Number.isFinite(Number(input.createdAt)) ? Number(input.createdAt) : now,
    };
  }

  function createReviewStateRecord(input, now = Date.now()) {
    if (!input || !input.cardId || !input.deckId) {
      throw new AnkiStorageError("INVALID_RECORD", "El estado de repaso requiere cardId y deckId.");
    }
    const state = CARD_STATES.includes(input.state) ? input.state : "new";
    return {
      cardId: String(input.cardId),
      deckId: makeDeckId(input.deckId),
      state,
      due: Number.isFinite(Number(input.due)) ? Number(input.due) : now,
      stability: Number.isFinite(Number(input.stability)) ? Number(input.stability) : 0,
      difficulty: Number.isFinite(Number(input.difficulty)) ? Number(input.difficulty) : 0,
      elapsedDays: Number.isFinite(Number(input.elapsedDays)) ? Number(input.elapsedDays) : 0,
      scheduledDays: Number.isFinite(Number(input.scheduledDays)) ? Number(input.scheduledDays) : 0,
      learningSteps: Number.isFinite(Number(input.learningSteps)) ? Math.max(0, Math.floor(Number(input.learningSteps))) : 0,
      reps: Number.isFinite(Number(input.reps)) ? Math.max(0, Math.floor(Number(input.reps))) : 0,
      lapses: Number.isFinite(Number(input.lapses)) ? Math.max(0, Math.floor(Number(input.lapses))) : 0,
      lastReview: input.lastReview != null && Number.isFinite(Number(input.lastReview)) ? Number(input.lastReview) : null,
      updatedAt: Number.isFinite(Number(input.updatedAt)) ? Number(input.updatedAt) : now,
    };
  }

  function createReviewLogRecord(input, now = Date.now()) {
    if (!input || !input.cardId || !input.deckId) {
      throw new AnkiStorageError("INVALID_RECORD", "El historial requiere cardId y deckId.");
    }
    const reviewedAt = Number.isFinite(Number(input.reviewedAt)) ? Number(input.reviewedAt) : now;
    const ratingNum = Number(input.rating);
    const rating = [1, 2, 3, 4].includes(ratingNum) ? ratingNum : 3;
    const id = input.id ? String(input.id) : makeReviewLogId(input.cardId, reviewedAt, input.seq || 0);
    return {
      id,
      cardId: String(input.cardId),
      deckId: makeDeckId(input.deckId),
      rating,
      state: CARD_STATES.includes(input.state) ? input.state : "new",
      due: Number.isFinite(Number(input.due)) ? Number(input.due) : reviewedAt,
      stability: Number.isFinite(Number(input.stability)) ? Number(input.stability) : 0,
      difficulty: Number.isFinite(Number(input.difficulty)) ? Number(input.difficulty) : 0,
      elapsedDays: Number.isFinite(Number(input.elapsedDays)) ? Number(input.elapsedDays) : 0,
      scheduledDays: Number.isFinite(Number(input.scheduledDays)) ? Number(input.scheduledDays) : 0,
      reviewedAt,
    };
  }

  /**
   * Migraciones incrementales de esquema IndexedDB.
   * v1: stores base (decks, notes, cards, media, reviewStates, reviewLogs).
   * v2: agrega store meta y el índice compuesto by_deck_due en reviewStates sin borrar datos.
   */
  const MIGRATIONS = Object.freeze({
    1(db) {
      if (!db.objectStoreNames.contains(STORES.DECKS)) {
        const decks = db.createObjectStore(STORES.DECKS, { keyPath: "id" });
        decks.createIndex("by_source", "source", { unique: false });
        decks.createIndex("by_level", "level", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.NOTES)) {
        const notes = db.createObjectStore(STORES.NOTES, { keyPath: "id" });
        notes.createIndex("by_deckId", "deckId", { unique: false });
        notes.createIndex("by_deck_guid", ["deckId", "guid"], { unique: true });
      }
      if (!db.objectStoreNames.contains(STORES.CARDS)) {
        const cards = db.createObjectStore(STORES.CARDS, { keyPath: "id" });
        cards.createIndex("by_deckId", "deckId", { unique: false });
        cards.createIndex("by_noteId", "noteId", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.MEDIA)) {
        const media = db.createObjectStore(STORES.MEDIA, { keyPath: "id" });
        media.createIndex("by_deckId", "deckId", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.REVIEW_STATES)) {
        const states = db.createObjectStore(STORES.REVIEW_STATES, { keyPath: "cardId" });
        states.createIndex("by_deckId", "deckId", { unique: false });
        states.createIndex("by_due", "due", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.REVIEW_LOGS)) {
        const logs = db.createObjectStore(STORES.REVIEW_LOGS, { keyPath: "id" });
        logs.createIndex("by_cardId", "cardId", { unique: false });
        logs.createIndex("by_deckId", "deckId", { unique: false });
        logs.createIndex("by_reviewedAt", "reviewedAt", { unique: false });
      }
    },
    2(db, tx) {
      if (!db.objectStoreNames.contains(STORES.META)) {
        db.createObjectStore(STORES.META, { keyPath: "key" });
      }
      if (db.objectStoreNames.contains(STORES.REVIEW_STATES) && tx) {
        const states = tx.objectStore(STORES.REVIEW_STATES);
        if (states && !states.indexNames.contains("by_deck_due")) {
          states.createIndex("by_deck_due", ["deckId", "due"], { unique: false });
        }
      }
    },
  });

  function runMigrations(db, tx, oldVersion, newVersion) {
    const start = Math.max(0, Number(oldVersion) || 0);
    const target = Math.max(start, Number(newVersion) || SCHEMA_VERSION);
    for (let v = start + 1; v <= target; v += 1) {
      if (typeof MIGRATIONS[v] === "function") {
        MIGRATIONS[v](db, tx);
      }
    }
  }

  function reqToPromise(req) {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(normalizeDbError(req.error));
    });
  }

  function openDatabase({
    dbName = DB_NAME,
    version = SCHEMA_VERSION,
    indexedDB: idbImpl = typeof globalThis !== "undefined" ? globalThis.indexedDB : null,
  } = {}) {
    if (!idbImpl || typeof idbImpl.open !== "function") {
      return Promise.reject(
        new AnkiStorageError("UNAVAILABLE", "IndexedDB no está disponible en este entorno.")
      );
    }

    return new Promise((resolve, reject) => {
      let settled = false;
      let req;
      try {
        req = idbImpl.open(dbName, version);
      } catch (err) {
        reject(normalizeDbError(err));
        return;
      }

      req.onupgradeneeded = (event) => {
        try {
          const db = req.result;
          const tx = req.transaction;
          const oldV = event && typeof event.oldVersion === "number" ? event.oldVersion : 0;
          runMigrations(db, tx, oldV, version);
        } catch (err) {
          if (!settled) {
            settled = true;
            reject(normalizeDbError(err));
          }
        }
      };

      req.onblocked = () => {
        if (!settled) {
          settled = true;
          reject(
            new AnkiStorageError(
              "DB_BLOCKED",
              "Otra pestaña mantiene abierta una versión anterior de la base de datos."
            )
          );
        }
      };

      req.onerror = () => {
        if (!settled) {
          settled = true;
          reject(normalizeDbError(req.error));
        }
      };

      req.onsuccess = () => {
        if (settled) return;
        settled = true;
        const db = req.result;

        function runTx(storeNames, mode, work) {
          return new Promise((res, rej) => {
            let tx;
            let resultValue;
            let workDone = false;
            try {
              tx = db.transaction(storeNames, mode);
            } catch (err) {
              rej(normalizeDbError(err));
              return;
            }

            tx.oncomplete = () => {
              if (workDone) res(resultValue);
              else res(undefined);
            };
            tx.onabort = () => rej(normalizeDbError(tx.error || new Error("Transacción abortada")));
            tx.onerror = () => rej(normalizeDbError(tx.error || new Error("Error en transacción")));

            try {
              Promise.resolve(work(tx))
                .then((val) => {
                  resultValue = val;
                  workDone = true;
                })
                .catch((err) => {
                  try {
                    if (typeof tx.abort === "function") tx.abort();
                  } catch {
                    // Ignorar si la transacción ya cerró
                  }
                  rej(normalizeDbError(err));
                });
            } catch (err) {
              try {
                if (typeof tx.abort === "function") tx.abort();
              } catch {
                // Ignorar si la transacción ya cerró
              }
              rej(normalizeDbError(err));
            }
          });
        }

        async function getAllByIndex(store, indexName, key) {
          if (store.index && typeof store.index === "function") {
            return reqToPromise(store.index(indexName).getAll(key));
          }
          const all = await reqToPromise(store.getAll());
          return (all || []).filter((row) => row && row[indexName.replace(/^by_/, "")] === key);
        }

        const api = {
          db,
          version: db.version,

          close() {
            if (typeof db.close === "function") db.close();
          },

          async getDeck(deckId) {
            const id = makeDeckId(deckId);
            return runTx([STORES.DECKS], "readonly", (tx) =>
              reqToPromise(tx.objectStore(STORES.DECKS).get(id))
            );
          },

          async listDecks() {
            return runTx([STORES.DECKS], "readonly", (tx) =>
              reqToPromise(tx.objectStore(STORES.DECKS).getAll())
            );
          },

          async getNotesByDeck(deckId) {
            const id = makeDeckId(deckId);
            return runTx([STORES.NOTES], "readonly", (tx) =>
              getAllByIndex(tx.objectStore(STORES.NOTES), "by_deckId", id)
            );
          },

          async getCardsByDeck(deckId) {
            const id = makeDeckId(deckId);
            return runTx([STORES.CARDS], "readonly", (tx) =>
              getAllByIndex(tx.objectStore(STORES.CARDS), "by_deckId", id)
            );
          },

          async getMediaByDeck(deckId) {
            const id = makeDeckId(deckId);
            return runTx([STORES.MEDIA], "readonly", (tx) =>
              getAllByIndex(tx.objectStore(STORES.MEDIA), "by_deckId", id)
            );
          },

          async getMedia(mediaId) {
            return runTx([STORES.MEDIA], "readonly", (tx) =>
              reqToPromise(tx.objectStore(STORES.MEDIA).get(String(mediaId)))
            );
          },

          async getReviewState(cardId) {
            return runTx([STORES.REVIEW_STATES], "readonly", (tx) =>
              reqToPromise(tx.objectStore(STORES.REVIEW_STATES).get(String(cardId)))
            );
          },

          async getReviewStatesByDeck(deckId) {
            const id = makeDeckId(deckId);
            return runTx([STORES.REVIEW_STATES], "readonly", (tx) =>
              getAllByIndex(tx.objectStore(STORES.REVIEW_STATES), "by_deckId", id)
            );
          },

          async saveReviewState(stateInput, now = Date.now()) {
            const record = createReviewStateRecord(stateInput, now);
            return runTx([STORES.REVIEW_STATES], "readwrite", async (tx) => {
              await reqToPromise(tx.objectStore(STORES.REVIEW_STATES).put(record));
              return record;
            });
          },

          async appendReviewLog(logInput, now = Date.now()) {
            const record = createReviewLogRecord(logInput, now);
            return runTx([STORES.REVIEW_LOGS], "readwrite", async (tx) => {
              await reqToPromise(tx.objectStore(STORES.REVIEW_LOGS).put(record));
              return record;
            });
          },

          async getReviewLogsByCard(cardId) {
            return runTx([STORES.REVIEW_LOGS], "readonly", (tx) =>
              getAllByIndex(tx.objectStore(STORES.REVIEW_LOGS), "by_cardId", String(cardId))
            );
          },

          async getReviewLogsByDeck(deckId) {
            const id = makeDeckId(deckId);
            return runTx([STORES.REVIEW_LOGS], "readonly", (tx) =>
              getAllByIndex(tx.objectStore(STORES.REVIEW_LOGS), "by_deckId", id)
            );
          },

          async undoReviewTransition({ restoredState, removedLogId }, now = Date.now()) {
            const stateRecord = createReviewStateRecord(restoredState, now);
            return runTx([STORES.REVIEW_STATES, STORES.REVIEW_LOGS], "readwrite", async (tx) => {
              await reqToPromise(tx.objectStore(STORES.REVIEW_STATES).put(stateRecord));
              if (removedLogId) {
                await reqToPromise(tx.objectStore(STORES.REVIEW_LOGS).delete(String(removedLogId)));
              }
              return { restoredState: stateRecord, removedLogId: removedLogId || null };
            });
          },

          async saveReviewTransition({ reviewState, reviewLog }, now = Date.now()) {
            const stateRecord = createReviewStateRecord(reviewState, now);
            const logRecord = reviewLog ? createReviewLogRecord(reviewLog, now) : null;
            return runTx([STORES.REVIEW_STATES, STORES.REVIEW_LOGS], "readwrite", async (tx) => {
              await reqToPromise(tx.objectStore(STORES.REVIEW_STATES).put(stateRecord));
              if (logRecord) {
                await reqToPromise(tx.objectStore(STORES.REVIEW_LOGS).put(logRecord));
              }
              return { reviewState: stateRecord, reviewLog: logRecord };
            });
          },

          /**
           * Inserta o actualiza el contenido de un mazo sin tocar los estados de repaso
           * ni el historial de las tarjetas existentes.
           */
          async upsertDeckContent(
            { deck, notes = [], cards = [], media = [], replaceContent = true },
            now = Date.now()
          ) {
            const deckRecord = createDeckRecord(
              { ...deck, cardCount: cards.length },
              now
            );
            const deckId = deckRecord.id;
            const noteRecords = notes.map((n) => createNoteRecord({ ...n, deckId }, now));
            const cardRecords = cards.map((c) => createCardRecord({ ...c, deckId }, now));
            const mediaRecords = media.map((m) => createMediaRecord({ ...m, deckId }, now));

            const noteIds = new Set(noteRecords.map((n) => n.id));
            const cardIds = new Set(cardRecords.map((c) => c.id));
            const mediaIds = new Set(mediaRecords.map((m) => m.id));

            return runTx(
              [STORES.DECKS, STORES.NOTES, STORES.CARDS, STORES.MEDIA, STORES.REVIEW_STATES],
              "readwrite",
              async (tx) => {
                const decksStore = tx.objectStore(STORES.DECKS);
                const notesStore = tx.objectStore(STORES.NOTES);
                const cardsStore = tx.objectStore(STORES.CARDS);
                const mediaStore = tx.objectStore(STORES.MEDIA);
                const statesStore = tx.objectStore(STORES.REVIEW_STATES);

                const existingDeck = await reqToPromise(decksStore.get(deckId));
                if (existingDeck) {
                  deckRecord.createdAt = existingDeck.createdAt || deckRecord.createdAt;
                }
                await reqToPromise(decksStore.put(deckRecord));

                if (replaceContent) {
                  const prevNotes = await getAllByIndex(notesStore, "by_deckId", deckId);
                  for (const n of prevNotes) {
                    if (!noteIds.has(n.id)) await reqToPromise(notesStore.delete(n.id));
                  }
                  const prevCards = await getAllByIndex(cardsStore, "by_deckId", deckId);
                  for (const c of prevCards) {
                    if (!cardIds.has(c.id)) await reqToPromise(cardsStore.delete(c.id));
                  }
                  const prevMedia = await getAllByIndex(mediaStore, "by_deckId", deckId);
                  for (const m of prevMedia) {
                    if (!mediaIds.has(m.id)) await reqToPromise(mediaStore.delete(m.id));
                  }
                }

                for (const n of noteRecords) await reqToPromise(notesStore.put(n));
                for (const m of mediaRecords) await reqToPromise(mediaStore.put(m));

                const existingStates = await getAllByIndex(statesStore, "by_deckId", deckId);
                const stateMap = new Map(existingStates.map((s) => [s.cardId, s]));

                let preservedProgressCount = 0;
                for (const c of cardRecords) {
                  await reqToPromise(cardsStore.put(c));
                  if (stateMap.has(c.id)) {
                    preservedProgressCount += 1;
                  } else {
                    const initialState = createReviewStateRecord(
                      { cardId: c.id, deckId, state: "new", due: now },
                      now
                    );
                    await reqToPromise(statesStore.put(initialState));
                  }
                }

                return {
                  deck: deckRecord,
                  notesCount: noteRecords.length,
                  cardsCount: cardRecords.length,
                  mediaCount: mediaRecords.length,
                  preservedProgressCount,
                };
              }
            );
          },

          async deleteDeck(deckId, { keepProgress = false } = {}) {
            const id = makeDeckId(deckId);
            const stores = keepProgress
              ? [STORES.DECKS, STORES.NOTES, STORES.CARDS, STORES.MEDIA]
              : [STORES.DECKS, STORES.NOTES, STORES.CARDS, STORES.MEDIA, STORES.REVIEW_STATES, STORES.REVIEW_LOGS];

            return runTx(stores, "readwrite", async (tx) => {
              await reqToPromise(tx.objectStore(STORES.DECKS).delete(id));
              for (const storeName of stores.slice(1)) {
                const st = tx.objectStore(storeName);
                const rows = await getAllByIndex(st, "by_deckId", id);
                const keyField = storeName === STORES.REVIEW_STATES ? "cardId" : "id";
                for (const r of rows) {
                  await reqToPromise(st.delete(r[keyField]));
                }
              }
              return { deletedDeckId: id, keptProgress: Boolean(keepProgress) };
            });
          },

          async getMeta(key, fallback = null) {
            if (!db.objectStoreNames.contains(STORES.META)) return fallback;
            const row = await runTx([STORES.META], "readonly", (tx) =>
              reqToPromise(tx.objectStore(STORES.META).get(String(key)))
            );
            return row ? row.value : fallback;
          },

          async setMeta(key, value) {
            if (!db.objectStoreNames.contains(STORES.META)) {
              throw new AnkiStorageError("STORE_MISSING", "El almacén meta requiere versión de esquema >= 2.");
            }
            const row = { key: String(key), value, updatedAt: Date.now() };
            return runTx([STORES.META], "readwrite", async (tx) => {
              await reqToPromise(tx.objectStore(STORES.META).put(row));
              return row;
            });
          },

          async getStorageStats() {
            const storeNames = [STORES.DECKS, STORES.NOTES, STORES.CARDS, STORES.MEDIA, STORES.REVIEW_STATES, STORES.REVIEW_LOGS];
            const [decks, notes, cards, media, reviewStates, reviewLogs] = await runTx(storeNames, "readonly", (tx) =>
              Promise.all(storeNames.map((s) => reqToPromise(tx.objectStore(s).getAll())))
            );
            const perDeckBytes = new Map();
            const addBytes = (deckId, bytes) => {
              if (!deckId) return;
              perDeckBytes.set(deckId, (perDeckBytes.get(deckId) || 0) + bytes);
            };
            let mediaBytes = 0;
            for (const m of media) {
              const sz = Number(m.byteLength || (m.blob && m.blob.size) || 0);
              mediaBytes += sz;
              addBytes(m.deckId, sz);
            }
            let textBytes = 0;
            for (const row of [...decks, ...notes, ...cards, ...reviewStates, ...reviewLogs]) {
              const sz = JSON.stringify(row).length;
              textBytes += sz;
              if (row.deckId) addBytes(row.deckId, sz);
            }
            const browserEst = await api.estimateStorage();
            return {
              totalBytes: mediaBytes + textBytes,
              mediaBytes,
              textBytes,
              deckCount: decks.length,
              cardCount: cards.length,
              mediaCount: media.length,
              logCount: reviewLogs.length,
              perDeckBytes: Object.fromEntries(perDeckBytes.entries()),
              browserEstimate: browserEst,
            };
          },

          async clearAllData() {
            const allStores = [STORES.DECKS, STORES.NOTES, STORES.CARDS, STORES.MEDIA, STORES.REVIEW_STATES, STORES.REVIEW_LOGS];
            if (db.objectStoreNames.contains(STORES.META)) allStores.push(STORES.META);
            return runTx(allStores, "readwrite", async (tx) => {
              for (const s of allStores) {
                await reqToPromise(tx.objectStore(s).clear());
              }
              return { cleared: true };
            });
          },

          async exportBackup() {
            const hasMeta = db.objectStoreNames.contains(STORES.META);
            const readStores = [STORES.DECKS, STORES.NOTES, STORES.CARDS, STORES.MEDIA, STORES.REVIEW_STATES, STORES.REVIEW_LOGS];
            if (hasMeta) readStores.push(STORES.META);
            const results = await runTx(readStores, "readonly", (tx) =>
              Promise.all(readStores.map((s) => reqToPromise(tx.objectStore(s).getAll())))
            );
            const [decks, notes, cards, mediaRows, reviewStates, reviewLogs, metaRows = []] = results;
            const media = [];
            for (const m of mediaRows) {
              const base64 = await blobToBase64(m.blob);
              media.push({
                id: m.id,
                deckId: m.deckId,
                filename: m.filename,
                mimeType: m.mimeType || (m.blob && m.blob.type) || "application/octet-stream",
                byteLength: Number(m.byteLength || (m.blob && m.blob.size) || 0),
                sha256: m.sha256 || null,
                createdAt: m.createdAt || Date.now(),
                base64,
              });
            }
            return {
              app: "LibroInteractivo-Anki",
              schemaVersion: BACKUP_VERSION,
              dbSchemaVersion: SCHEMA_VERSION,
              exportedAt: new Date().toISOString(),
              counts: {
                decks: decks.length,
                notes: notes.length,
                cards: cards.length,
                media: media.length,
                reviewStates: reviewStates.length,
                reviewLogs: reviewLogs.length,
              },
              data: {
                decks,
                notes,
                cards,
                media,
                reviewStates,
                reviewLogs,
                meta: metaRows,
              },
            };
          },

          async importBackup(rawInput, options = {}) {
            const mode = options.mode === "merge" ? "merge" : "replace";
            let parsed = rawInput;
            if (typeof rawInput === "string") {
              if (rawInput.length > MAX_BACKUP_BYTES) {
                throw new AnkiStorageError("BACKUP_TOO_LARGE", "El respaldo supera el límite permitido de 150 MB.");
              }
              try {
                parsed = JSON.parse(rawInput);
              } catch (err) {
                throw new AnkiStorageError("INVALID_BACKUP", "El archivo de respaldo no es JSON válido.", err);
              }
            }
            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
              throw new AnkiStorageError("INVALID_BACKUP", "Estructura de respaldo inválida.");
            }
            if (hasForbiddenKeys(parsed)) {
              throw new AnkiStorageError("INVALID_BACKUP", "El respaldo contiene claves no permitidas.");
            }
            if (parsed.app !== "LibroInteractivo-Anki") {
              throw new AnkiStorageError("INVALID_BACKUP", "El archivo no corresponde a un respaldo de Anki de LibroInteractivo.");
            }
            if (parsed.schemaVersion !== BACKUP_VERSION) {
              throw new AnkiStorageError(
                "UNSUPPORTED_BACKUP_VERSION",
                `Versión de respaldo no soportada: ${String(parsed.schemaVersion)}.`
              );
            }
            const d = parsed.data;
            if (!d || typeof d !== "object") {
              throw new AnkiStorageError("INVALID_BACKUP", "Falta la sección data en el respaldo.");
            }
            for (const arrKey of ["decks", "notes", "cards", "media", "reviewStates", "reviewLogs"]) {
              if (!Array.isArray(d[arrKey])) {
                throw new AnkiStorageError("INVALID_BACKUP", `Falta o es inválido el arreglo ${arrKey}.`);
              }
            }

            const preparedMedia = d.media.map((m) => {
              if (!m || !m.id || !m.deckId || !m.filename) {
                throw new AnkiStorageError("INVALID_BACKUP", "Registro de medio incompleto en el respaldo.");
              }
              const blob = base64ToBlob(m.base64, m.mimeType);
              return createMediaRecord({
                id: m.id,
                deckId: m.deckId,
                filename: m.filename,
                mimeType: m.mimeType || blob.type,
                byteLength: blob.size,
                sha256: m.sha256 || null,
                blob,
                createdAt: m.createdAt || Date.now(),
              });
            });

            const allStores = [STORES.DECKS, STORES.NOTES, STORES.CARDS, STORES.MEDIA, STORES.REVIEW_STATES, STORES.REVIEW_LOGS];
            const hasMeta = db.objectStoreNames.contains(STORES.META);
            if (hasMeta) allStores.push(STORES.META);

            return runTx(allStores, "readwrite", async (tx) => {
              if (mode === "replace") {
                for (const s of allStores) {
                  await reqToPromise(tx.objectStore(s).clear());
                }
              }
              for (const deck of d.decks) await reqToPromise(tx.objectStore(STORES.DECKS).put(createDeckRecord(deck)));
              for (const note of d.notes) await reqToPromise(tx.objectStore(STORES.NOTES).put(createNoteRecord(note)));
              for (const card of d.cards) await reqToPromise(tx.objectStore(STORES.CARDS).put(createCardRecord(card)));
              for (const med of preparedMedia) await reqToPromise(tx.objectStore(STORES.MEDIA).put(med));
              for (const st of d.reviewStates) await reqToPromise(tx.objectStore(STORES.REVIEW_STATES).put(createReviewStateRecord(st)));
              for (const lg of d.reviewLogs) await reqToPromise(tx.objectStore(STORES.REVIEW_LOGS).put(createReviewLogRecord(lg)));
              if (hasMeta && Array.isArray(d.meta)) {
                for (const m of d.meta) {
                  if (m && typeof m.key === "string") {
                    await reqToPromise(tx.objectStore(STORES.META).put({ key: m.key, value: m.value, updatedAt: m.updatedAt || Date.now() }));
                  }
                }
              }
              return {
                restored: true,
                decks: d.decks.length,
                notes: d.notes.length,
                cards: d.cards.length,
                media: preparedMedia.length,
                reviewStates: d.reviewStates.length,
                reviewLogs: d.reviewLogs.length,
              };
            });
          },

          async estimateStorage() {
            if (typeof navigator !== "undefined" && navigator.storage && typeof navigator.storage.estimate === "function") {
              try {
                const est = await navigator.storage.estimate();
                return { usage: est.usage || 0, quota: est.quota || 0, supported: true };
              } catch {
                return { usage: 0, quota: 0, supported: false };
              }
            }
            return { usage: 0, quota: 0, supported: false };
          },
        };

        resolve(api);
      };
    });
  }

  return {
    DB_NAME,
    SCHEMA_VERSION,
    BACKUP_VERSION,
    STORES,
    CARD_STATES,
    MODEL_TYPES,
    AnkiStorageError,
    normalizeDbError,
    makeDeckId,
    makeNoteId,
    makeCardId,
    makeMediaId,
    makeReviewLogId,
    createDeckRecord,
    createNoteRecord,
    createCardRecord,
    createMediaRecord,
    createReviewStateRecord,
    createReviewLogRecord,
    MIGRATIONS,
    runMigrations,
    openDatabase,
  };
});
