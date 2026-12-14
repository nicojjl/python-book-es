#!/usr/bin/env node
/**
 * Pruebas unitarias para ingles/js/anki-db.js (Fase 1 · Modelo de datos y almacenamiento):
 * - Crear, leer, actualizar, borrar
 * - Separación contenido vs progreso (reimportar/actualizar sin perder reviewStates ni reviewLogs)
 * - Migración de esquema v1 -> v2 y reapertura sin pérdida de datos
 * - Manejo de cuota llena (QuotaExceededError) y transacciones abortadas/fallidas (rollback atómico)
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const dbMod = require("../js/anki-db.js");

function createMemoryIndexedDB() {
  const databases = new Map();
  let failNextMode = null; // "quota" | "abort" | null

  function cloneVal(v) {
    if (v === null || v === undefined || typeof v !== "object") return v;
    if (v instanceof Uint8Array) return new Uint8Array(v);
    if (Array.isArray(v)) return v.map(cloneVal);
    const out = {};
    for (const k of Object.keys(v)) out[k] = cloneVal(v[k]);
    return out;
  }

  function makeDOMStringList(arr) {
    const list = [...arr];
    list.contains = (name) => list.includes(name);
    return list;
  }

  function keyMatches(row, keyPath, target) {
    if (Array.isArray(keyPath)) {
      const rowKey = keyPath.map((k) => row[k]);
      return Array.isArray(target) && rowKey.length === target.length && rowKey.every((v, i) => v === target[i]);
    }
    return row[keyPath] === target;
  }

  function makeRequest(execFn) {
    const req = {
      result: undefined,
      error: null,
      onsuccess: null,
      onerror: null,
    };
    queueMicrotask(() => {
      try {
        req.result = execFn();
        if (typeof req.onsuccess === "function") req.onsuccess({ target: req });
      } catch (err) {
        req.error = err;
        if (typeof req.onerror === "function") req.onerror({ target: req });
      }
    });
    return req;
  }

  function open(name, version = 1) {
    const req = {
      result: null,
      error: null,
      transaction: null,
      onupgradeneeded: null,
      onsuccess: null,
      onerror: null,
      onblocked: null,
    };

    queueMicrotask(() => {
      let state = databases.get(name);
      const oldVersion = state ? state.version : 0;
      if (state && version < state.version) {
        const err = new Error("VersionError");
        err.name = "VersionError";
        req.error = err;
        if (typeof req.onerror === "function") req.onerror({ target: req });
        return;
      }
      if (!state) {
        state = { version: 0, stores: new Map() };
        databases.set(name, state);
      }

      const storeNamesGetter = () => makeDOMStringList([...state.stores.keys()]);
      const dbHandle = {
        name,
        get version() {
          return state.version;
        },
        get objectStoreNames() {
          return storeNamesGetter();
        },
        createObjectStore(storeName, opts = {}) {
          if (state.stores.has(storeName)) {
            throw new Error(`Store ${storeName} ya existe`);
          }
          const st = {
            name: storeName,
            keyPath: opts.keyPath || "id",
            indexes: new Map(),
            rows: new Map(),
          };
          state.stores.set(storeName, st);
          return makeStoreHandle(st, null, null);
        },
        transaction(storeList, mode = "readonly") {
          const names = Array.isArray(storeList) ? storeList : [storeList];
          for (const sn of names) {
            if (!state.stores.has(sn)) {
              throw new Error(`Store inexistente: ${sn}`);
            }
          }
          const snapshot = new Map();
          if (mode === "readwrite") {
            for (const sn of names) {
              const rows = state.stores.get(sn).rows;
              snapshot.set(sn, new Map([...rows.entries()].map(([k, v]) => [k, cloneVal(v)])));
            }
          }
          let aborted = false;
          let completed = false;
          let pending = 0;

          const tx = {
            mode,
            error: null,
            oncomplete: null,
            onabort: null,
            onerror: null,
            objectStore(sn) {
              if (!names.includes(sn)) throw new Error(`Store ${sn} fuera de transacción`);
              return makeStoreHandle(state.stores.get(sn), tx, () => {
                pending += 1;
                return (failed) => {
                  pending -= 1;
                  if (failed || aborted) return;
                  if (pending === 0 && !completed) {
                    setTimeout(() => {
                      if (!aborted && !completed && pending === 0) {
                        completed = true;
                        if (typeof tx.oncomplete === "function") tx.oncomplete();
                      }
                    }, 0);
                  }
                };
              });
            },
            abort() {
              if (aborted || completed) return;
              aborted = true;
              if (mode === "readwrite") {
                for (const [sn, prevRows] of snapshot.entries()) {
                  state.stores.get(sn).rows = prevRows;
                }
              }
              if (!tx.error) {
                const e = new Error("Transacción abortada");
                e.name = "AbortError";
                tx.error = e;
              }
              queueMicrotask(() => {
                if (typeof tx.onabort === "function") tx.onabort();
              });
            },
            isAborted: () => aborted,
          };

          setTimeout(() => {
            if (!aborted && !completed && pending === 0) {
              completed = true;
              if (typeof tx.oncomplete === "function") tx.oncomplete();
            }
          }, 0);

          return tx;
        },
        close() {},
      };

      function makeStoreHandle(st, tx, trackPending) {
        return {
          get indexNames() {
            return makeDOMStringList([...st.indexes.keys()]);
          },
          createIndex(idxName, keyPath, opts = {}) {
            st.indexes.set(idxName, { name: idxName, keyPath, unique: Boolean(opts.unique) });
            return { name: idxName, keyPath };
          },
          index(idxName) {
            const idx = st.indexes.get(idxName);
            if (!idx) throw new Error(`Índice inexistente: ${idxName}`);
            return {
              getAll(key) {
                const done = trackPending ? trackPending() : () => {};
                return makeRequest(() => {
                  const out = [];
                  for (const row of st.rows.values()) {
                    if (key === undefined || keyMatches(row, idx.keyPath, key)) {
                      out.push(cloneVal(row));
                    }
                  }
                  done(false);
                  return out;
                });
              },
            };
          },
          get(key) {
            const done = trackPending ? trackPending() : () => {};
            return makeRequest(() => {
              const res = st.rows.has(key) ? cloneVal(st.rows.get(key)) : undefined;
              done(false);
              return res;
            });
          },
          getAll() {
            const done = trackPending ? trackPending() : () => {};
            return makeRequest(() => {
              const res = [...st.rows.values()].map(cloneVal);
              done(false);
              return res;
            });
          },
          put(val) {
            const done = trackPending ? trackPending() : () => {};
            return makeRequest(() => {
              if (tx && tx.isAborted()) {
                const e = new Error("TransactionInactiveError");
                e.name = "TransactionInactiveError";
                done(true);
                throw e;
              }
              if (failNextMode === "quota") {
                failNextMode = null;
                const e = new Error("QuotaExceededError: almacenamiento lleno");
                e.name = "QuotaExceededError";
                if (tx) tx.error = e;
                done(true);
                throw e;
              }
              if (failNextMode === "abort") {
                failNextMode = null;
                const e = new Error("AbortError simulado");
                e.name = "AbortError";
                if (tx) tx.error = e;
                done(true);
                throw e;
              }
              const key = val[st.keyPath];
              st.rows.set(key, cloneVal(val));
              done(false);
              return key;
            });
          },
          delete(key) {
            const done = trackPending ? trackPending() : () => {};
            return makeRequest(() => {
              st.rows.delete(key);
              done(false);
              return undefined;
            });
          },
        };
      }

      if (version > oldVersion) {
        state.version = version;
        const upgradeTx = {
          objectStore(sn) {
            return makeStoreHandle(state.stores.get(sn), null, null);
          },
        };
        req.result = dbHandle;
        req.transaction = upgradeTx;
        if (typeof req.onupgradeneeded === "function") {
          req.onupgradeneeded({ oldVersion, newVersion: version, target: req });
        }
      } else {
        req.result = dbHandle;
      }

      if (typeof req.onsuccess === "function") {
        req.onsuccess({ target: req });
      }
    });

    return req;
  }

  return {
    open,
    setFailNext(mode) {
      failNextMode = mode;
    },
    getRawState(name) {
      return databases.get(name);
    },
  };
}

async function run() {
  console.log("=== TESTS ANKI-DB (FASE 1 · INDEXEDDB Y MODELO DE DATOS) ===");
  const idb = createMemoryIndexedDB();
  const DB_NAME = "test_readbook_anki";
  const T0 = 1765670400000;

  // 1. Identificadores estables
  const deckId = dbMod.makeDeckId("a1-piloto");
  const noteId1 = dbMod.makeNoteId(deckId, "guid-hello");
  const noteId2 = dbMod.makeNoteId(deckId, "guid-book");
  const cardId1 = dbMod.makeCardId(noteId1, 0);
  const cardId2 = dbMod.makeCardId(noteId2, 0);
  const mediaId1 = dbMod.makeMediaId(deckId, "hello.mp3");
  assert.equal(deckId, "deck:a1-piloto");
  assert.equal(noteId1, "note:a1-piloto:guid-hello");
  assert.equal(cardId1, "card:a1-piloto:guid-hello:0");
  assert.equal(mediaId1, "media:a1-piloto:hello.mp3");
  console.log("  ✅ Identificadores estables deterministas para mazo, nota, tarjeta y medio");

  // 2. Migración v1 -> v2 y reapertura sin pérdida de datos
  const dbV1 = await dbMod.openDatabase({ dbName: DB_NAME, version: 1, indexedDB: idb });
  assert.equal(dbV1.version, 1);
  assert.equal(dbV1.db.objectStoreNames.contains("meta"), false);

  await dbV1.upsertDeckContent(
    {
      deck: { id: deckId, title: "Inglés A1 Piloto", level: "A1", source: "builtin", version: 1 },
      notes: [
        { guid: "guid-hello", modelType: "basic", fields: { front: "hello", back: "hola" }, mediaRefs: [mediaId1] },
        { guid: "guid-book", modelType: "basic", fields: { front: "book", back: "libro" } },
      ],
      cards: [
        { id: cardId1, noteId: noteId1, ord: 0, kind: "basic", front: "hello", back: "hola", audioRef: mediaId1 },
        { id: cardId2, noteId: noteId2, ord: 0, kind: "basic", front: "book", back: "libro" },
      ],
      media: [
        { id: mediaId1, filename: "hello.mp3", mimeType: "audio/mpeg", blob: new Uint8Array([1, 2, 3, 4]) },
      ],
    },
    T0
  );

  // Guardar progreso e historial en v1
  await dbV1.saveReviewTransition(
    {
      reviewState: {
        cardId: cardId1,
        deckId,
        state: "review",
        due: T0 + 3 * 86400000,
        stability: 4.5,
        difficulty: 5.1,
        reps: 2,
        lapses: 0,
        lastReview: T0,
      },
      reviewLog: {
        cardId: cardId1,
        deckId,
        rating: 3,
        state: "review",
        due: T0 + 3 * 86400000,
        stability: 4.5,
        difficulty: 5.1,
        reviewedAt: T0,
      },
    },
    T0
  );
  dbV1.close();

  // Reabrir en v2 (migración automática)
  const dbV2 = await dbMod.openDatabase({ dbName: DB_NAME, version: 2, indexedDB: idb });
  assert.equal(dbV2.version, 2);
  assert.equal(dbV2.db.objectStoreNames.contains("meta"), true);
  await dbV2.setMeta("dailyNewLimit", 20);
  assert.equal(await dbV2.getMeta("dailyNewLimit"), 20);

  const deckAfterMig = await dbV2.getDeck(deckId);
  const stateAfterMig = await dbV2.getReviewState(cardId1);
  const logsAfterMig = await dbV2.getReviewLogsByCard(cardId1);
  const mediaAfterMig = await dbV2.getMedia(mediaId1);
  assert.equal(deckAfterMig.title, "Inglés A1 Piloto");
  assert.equal(stateAfterMig.state, "review");
  assert.equal(stateAfterMig.stability, 4.5);
  assert.equal(logsAfterMig.length, 1);
  assert.equal(mediaAfterMig.blob.length, 4);
  console.log("  ✅ Migración v1 → v2 y reapertura conservan mazos, medios, estados e historial");

  // 3. Actualizar mazo sin borrar progreso ni historial
  const noteId3 = dbMod.makeNoteId(deckId, "guid-water");
  const cardId3 = dbMod.makeCardId(noteId3, 0);
  const updateRes = await dbV2.upsertDeckContent(
    {
      deck: { id: deckId, title: "Inglés A1 Piloto (v2)", level: "A1", source: "builtin", version: 2 },
      notes: [
        { guid: "guid-hello", modelType: "basic", fields: { front: "hello!", back: "hola (saludo)" }, mediaRefs: [mediaId1] },
        { guid: "guid-water", modelType: "basic", fields: { front: "water", back: "agua" } },
      ],
      cards: [
        { id: cardId1, noteId: noteId1, ord: 0, kind: "basic", front: "hello!", back: "hola (saludo)", audioRef: mediaId1 },
        { id: cardId3, noteId: noteId3, ord: 0, kind: "basic", front: "water", back: "agua" },
      ],
      media: [
        { id: mediaId1, filename: "hello.mp3", mimeType: "audio/mpeg", blob: new Uint8Array([1, 2, 3, 4]) },
      ],
      replaceContent: true,
    },
    T0 + 5000
  );
  assert.equal(updateRes.preservedProgressCount, 1);
  const updatedCards = await dbV2.getCardsByDeck(deckId);
  assert.equal(updatedCards.length, 2);
  assert.equal(updatedCards.some((c) => c.id === cardId2), false); // card2 eliminada
  assert.equal((await dbV2.getReviewState(cardId1)).stability, 4.5); // progreso intacto
  assert.equal((await dbV2.getReviewLogsByCard(cardId1)).length, 1); // historial intacto
  assert.equal((await dbV2.getReviewState(cardId3)).state, "new"); // tarjeta nueva inicializada
  console.log("  ✅ Actualizar mazo modifica tarjetas y preserva progreso e historial existente");

  // 4. Manejo de cuota llena (QuotaExceededError) sin corromper datos previos
  idb.setFailNext("quota");
  await assert.rejects(
    () =>
      dbV2.upsertDeckContent({
        deck: { id: "deck:huge", title: "Mazo enorme" },
        notes: [{ guid: "g1", fields: { front: "x", back: "y" } }],
        cards: [{ id: "card:huge:g1:0", noteId: "note:huge:g1", ord: 0, front: "x", back: "y" }],
      }),
    (err) => err.code === "QUOTA_EXCEEDED"
  );
  assert.equal(await dbV2.getDeck("deck:huge"), undefined);
  assert.equal((await dbV2.getDeck(deckId)).title, "Inglés A1 Piloto (v2)");
  console.log("  ✅ Cuota llena devuelve QUOTA_EXCEEDED y no corrompe el estado previo");

  // 5. Manejo de transacción abortada / fallida (rollback atómico)
  idb.setFailNext("abort");
  await assert.rejects(
    () =>
      dbV2.saveReviewTransition({
        reviewState: { cardId: cardId1, deckId, state: "relearning", due: T0 + 60000, stability: 0.2, reps: 3, lapses: 1 },
        reviewLog: { cardId: cardId1, deckId, rating: 1, state: "relearning", reviewedAt: T0 + 10000 },
      }),
    (err) => err.code === "TX_FAILED"
  );
  assert.equal((await dbV2.getReviewState(cardId1)).stability, 4.5);
  assert.equal((await dbV2.getReviewLogsByCard(cardId1)).length, 1);
  console.log("  ✅ Transacción fallida revierte cambios atómicamente (TX_FAILED)");

  // 6. Borrado de mazo (limpieza completa)
  await dbV2.deleteDeck(deckId);
  assert.equal(await dbV2.getDeck(deckId), undefined);
  assert.equal((await dbV2.getNotesByDeck(deckId)).length, 0);
  assert.equal((await dbV2.getCardsByDeck(deckId)).length, 0);
  assert.equal((await dbV2.getMediaByDeck(deckId)).length, 0);
  assert.equal((await dbV2.getReviewStatesByDeck(deckId)).length, 0);
  assert.equal((await dbV2.getReviewLogsByDeck(deckId)).length, 0);
  dbV2.close();
  console.log("  ✅ Borrado de mazo elimina contenido, medios, estados e historial");

  console.log("✅ test-anki-db OK (todas las pruebas pasaron).");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
