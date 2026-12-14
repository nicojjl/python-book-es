import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ankiDB = require("../js/anki-db.js");
const ankiScheduler = require("../js/anki-scheduler.js");
const ankiUI = require("../js/anki-ui.js");

function createMemoryIndexedDB() {
  const databases = new Map();
  function cloneVal(v) {
    if (v === null || v === undefined || typeof v !== "object") return v;
    if (v instanceof Uint8Array) return new Uint8Array(v);
    if (typeof Blob !== "undefined" && v instanceof Blob) return v;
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
    const req = { result: undefined, error: null, onsuccess: null, onerror: null };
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
  return {
    open(name, version = 1) {
      const openReq = { result: null, error: null, onupgradeneeded: null, onsuccess: null, onerror: null };
      queueMicrotask(() => {
        let state = databases.get(name);
        const isNew = !state;
        if (!state) {
          state = { version: 0, stores: new Map() };
          databases.set(name, state);
        }
        const db = {
          name,
          version,
          objectStoreNames: makeDOMStringList(state.stores.keys()),
          createObjectStore(storeName, opts = {}) {
            const store = { keyPath: opts.keyPath || "id", indexes: new Map(), rows: new Map() };
            state.stores.set(storeName, store);
            db.objectStoreNames = makeDOMStringList(state.stores.keys());
            return {
              createIndex(idxName, kp) { store.indexes.set(idxName, kp); },
            };
          },
          transaction(storeNames) {
            const names = Array.isArray(storeNames) ? storeNames : [storeNames];
            const tx = {
              oncomplete: null,
              onerror: null,
              onabort: null,
              objectStore(sn) {
                if (!names.includes(sn)) throw new Error(`Store not in tx: ${sn}`);
                const store = state.stores.get(sn);
                return {
                  get(key) { return makeRequest(() => cloneVal(store.rows.get(key))); },
                  getAll() { return makeRequest(() => Array.from(store.rows.values()).map(cloneVal)); },
                  put(val) {
                    return makeRequest(() => {
                      store.rows.set(val[store.keyPath], cloneVal(val));
                      return val[store.keyPath];
                    });
                  },
                  delete(key) { return makeRequest(() => { store.rows.delete(key); return undefined; }); },
                  clear() { return makeRequest(() => { store.rows.clear(); return undefined; }); },
                  index(idxName) {
                    const kp = store.indexes.get(idxName);
                    return {
                      getAll(target) {
                        return makeRequest(() =>
                          Array.from(store.rows.values()).filter((r) => keyMatches(r, kp, target)).map(cloneVal)
                        );
                      },
                      getAllKeys(target) {
                        return makeRequest(() =>
                          Array.from(store.rows.values()).filter((r) => keyMatches(r, kp, target)).map((r) => r[store.keyPath])
                        );
                      },
                    };
                  },
                };
              },
            };
            setTimeout(() => { if (typeof tx.oncomplete === "function") tx.oncomplete(); }, 0);
            return tx;
          },
          close() {},
        };
        openReq.result = db;
        if (isNew || state.version < version) {
          const oldVersion = state.version;
          state.version = version;
          if (typeof openReq.onupgradeneeded === "function") {
            openReq.onupgradeneeded({ target: openReq, oldVersion, newVersion: version });
          }
        }
        if (typeof openReq.onsuccess === "function") openReq.onsuccess({ target: openReq });
      });
      return openReq;
    },
  };
}

function createFakeDom() {
  function makeNode(tag) {
    const node = {
      tagName: tag.toUpperCase(),
      attributes: new Map(),
      children: [],
      listeners: new Map(),
      className: "",
      textContent: "",
      value: "",
      disabled: false,
      style: {},
      setAttribute(k, v) { this.attributes.set(k, String(v)); },
      getAttribute(k) { return this.attributes.get(k) || null; },
      appendChild(c) { this.children.push(c); return c; },
      replaceChildren(...kids) { this.children = kids; },
      addEventListener(ev, fn) {
        if (!this.listeners.has(ev)) this.listeners.set(ev, []);
        this.listeners.get(ev).push(fn);
      },
      click() {
        for (const fn of this.listeners.get("click") || []) fn({ target: this, preventDefault() {} });
      },
      remove() {},
      set innerHTML(v) { if (v === "") this.children = []; },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; },
      querySelectorAll(sel) {
        const matches = [];
        const m = sel.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);
        function walk(n) {
          for (const c of n.children || []) {
            if (m) {
              const val = c.attributes ? c.attributes.get(m[1]) : null;
              if (val !== null && (m[2] === undefined || val === m[2])) matches.push(c);
            }
            walk(c);
          }
        }
        walk(this);
        return matches;
      },
    };
    return node;
  }
  const container = makeNode("main");
  const announcer = makeNode("div");
  const doc = {
    body: makeNode("body"),
    createElement: (tag) => makeNode(tag),
    createTextNode: (t) => ({ nodeType: 3, textContent: String(t) }),
    addEventListener() {},
    removeEventListener() {},
  };
  return { doc, container, announcer };
}

let passed = 0;
async function test(name, fn) {
  await fn();
  passed++;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS ANKI-BACKUP Y GESTIÓN DE ESPACIO (FASE 8) ===");

await test("Exportar → borrar todo → restaurar conserva mazos, medios (Blob), estados, historial y meta", async () => {
  const idb = createMemoryIndexedDB();
  const db = await ankiDB.openDatabase({ indexedDB: idb, name: "test_anki_backup_1" });
  const deckId = ankiDB.makeDeckId("custom-backup");
  const noteId = ankiDB.makeNoteId(deckId, "n1");
  const cardId = ankiDB.makeCardId(noteId, 0);
  const mediaId = ankiDB.makeMediaId(deckId, "clip.mp3");
  const mediaBytes = new Uint8Array([0x49, 0x44, 0x33, 0x03, 0x00, 0x01, 0x02, 0x03]);
  const mediaBlob = new Blob([mediaBytes], { type: "audio/mpeg" });

  await db.upsertDeckContent({
    deck: { id: deckId, title: "Mazo propio con audio", level: "A1", source: "apkg", version: 2 },
    notes: [{ guid: "n1", modelType: "listening", fields: { target: "Hello world", audioRef: mediaId } }],
    cards: [{ id: cardId, noteId, ord: 0, kind: "listening", front: "Escucha", back: "Hello world", audioRef: mediaId }],
    media: [{ id: mediaId, deckId, filename: "clip.mp3", mimeType: "audio/mpeg", byteLength: mediaBytes.length, blob: mediaBlob }],
    replaceContent: true,
  }, 1000);

  await db.saveReviewTransition({
    reviewState: {
      cardId,
      deckId,
      state: "review",
      stability: 3.5,
      difficulty: 4.2,
      elapsedDays: 1,
      scheduledDays: 4,
      reps: 1,
      lapses: 0,
      dueAt: 500000,
      lastReviewAt: 1000,
    },
    reviewLog: {
      id: ankiDB.makeReviewLogId(cardId, 1000, 0),
      cardId,
      deckId,
      rating: 3,
      stateBefore: "new",
      stateAfter: "review",
      reviewedAt: 1000,
    },
  });
  await db.setMeta("limits", { newPerDay: 15, reviewPerDay: 80, resetHour: 4 });

  const statsBefore = await db.getStorageStats();
  assert.ok(statsBefore.mediaBytes >= mediaBytes.length);
  assert.equal(statsBefore.deckCount, 1);

  const backup = await db.exportBackup();
  assert.equal(backup.schemaVersion, 1);
  assert.equal(backup.counts.decks, 1);
  assert.equal(backup.counts.media, 1);
  assert.equal(backup.counts.reviewLogs, 1);

  await db.clearAllData();
  assert.equal((await db.listDecks()).length, 0);
  assert.equal((await db.getMedia(mediaId)) || null, null);

  const restored = await db.importBackup(JSON.stringify(backup));
  assert.equal(restored.restored, true);
  assert.equal(restored.decks, 1);
  assert.equal(restored.media, 1);

  const decksAfter = await db.listDecks();
  assert.equal(decksAfter.length, 1);
  assert.equal(decksAfter[0].title, "Mazo propio con audio");

  const mediaAfter = await db.getMedia(mediaId);
  assert.ok(mediaAfter && mediaAfter.blob);
  const restoredBytes = new Uint8Array(await mediaAfter.blob.arrayBuffer());
  assert.deepEqual(Array.from(restoredBytes), Array.from(mediaBytes));

  const statesAfter = await db.getReviewStatesByDeck(deckId);
  assert.equal(statesAfter.length, 1);
  assert.equal(statesAfter[0].stability, 3.5);
  assert.equal((await db.getMeta("limits")).newPerDay, 15);
  db.close();
});

await test("Rechaza respaldos inválidos, versión no soportada o con claves __proto__", async () => {
  const idb = createMemoryIndexedDB();
  const db = await ankiDB.openDatabase({ indexedDB: idb, name: "test_anki_backup_2" });
  await assert.rejects(
    () => db.importBackup('{"app":"LibroInteractivo-Anki","schemaVersion":99,"data":{"decks":[],"notes":[],"cards":[],"media":[],"reviewStates":[],"reviewLogs":[]}}'),
    (err) => err.code === "UNSUPPORTED_BACKUP_VERSION"
  );
  await assert.rejects(
    () => db.importBackup('{"app":"LibroInteractivo-Anki","schemaVersion":1,"__proto__":{"polluted":true},"data":{"decks":[],"notes":[],"cards":[],"media":[],"reviewStates":[],"reviewLogs":[]}}'),
    (err) => err.code === "INVALID_BACKUP"
  );
  db.close();
});

await test("UI: borrado de mazo con confirmación, visualización de espacio y restauración", async () => {
  const idb = createMemoryIndexedDB();
  const { doc, container, announcer } = createFakeDom();
  doc.getElementById = (id) => {
    if (id === "anki-app") return container;
    if (id === "anki-live") return announcer;
    return null;
  };
  const app = await ankiUI.mount({
    document: doc,
    window: { addEventListener() {}, removeEventListener() {} },
    indexedDB: idb,
    dbName: "test_anki_ui_bkp",
    nowFn: () => Date.UTC(2026, 11, 14, 12, 0, 0),
  });

  assert.ok(app.state.storageStats);
  assert.ok(container.querySelector('[data-storage-summary="true"]'));

  const backupObj = await app.exportFullBackup();
  assert.ok(backupObj && backupObj.counts.decks >= 1);

  const delBtn = container.querySelector('[data-delete-deck="deck:demo-a1-10"]');
  assert.ok(delBtn);
  delBtn.click();

  const confirmBtn = container.querySelector('[data-confirm-delete="deck:demo-a1-10"]');
  assert.ok(confirmBtn, "Debe mostrar confirmación antes de borrar");
  await app.confirmDeleteDeck("deck:demo-a1-10");
  assert.equal(app.state.decks.length, 0);
  assert.equal(container.querySelector('[data-deck-id="deck:demo-a1-10"]'), null);

  await app.importFullBackupText(JSON.stringify(backupObj));
  assert.equal(app.state.decks.length, 1);
  assert.ok(container.querySelector('[data-deck-id="deck:demo-a1-10"]'), "El respaldo debe restaurar el mazo borrado");
});

console.log(`✅ ${passed}/3 pruebas de respaldo y gestión de espacio pasaron.`);
