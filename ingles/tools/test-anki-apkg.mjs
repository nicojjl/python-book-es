#!/usr/bin/env node
/**
 * Pruebas unitarias e integración para el importador .apkg (Fase 4).
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const fflate = require("../js/vendor/fflate.umd.js");
const initSqlJs = require("../js/vendor/sql-wasm.js");
const ankiDB = require("../js/anki-db.js");
const ankiApkg = require("../js/anki-apkg.js");
const ankiUI = require("../js/anki-ui.js");

function createMemoryIndexedDB() {
  const databases = new Map();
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
      const req = { result: null, error: null, transaction: null, onupgradeneeded: null, onsuccess: null, onerror: null, onblocked: null };
      queueMicrotask(() => {
        let state = databases.get(name);
        const oldVersion = state ? state.version : 0;
        if (!state) {
          state = { version: 0, stores: new Map() };
          databases.set(name, state);
        }
        const dbHandle = {
          name,
          get version() { return state.version; },
          get objectStoreNames() { return makeDOMStringList([...state.stores.keys()]); },
          createObjectStore(storeName, opts = {}) {
            const st = { name: storeName, keyPath: opts.keyPath || "id", indexes: new Map(), rows: new Map() };
            state.stores.set(storeName, st);
            return makeStoreHandle(st, null, null);
          },
          transaction(storeList, mode = "readonly") {
            const names = Array.isArray(storeList) ? storeList : [storeList];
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
                return makeStoreHandle(state.stores.get(sn), tx, () => {
                  pending += 1;
                  return () => {
                    pending -= 1;
                    if (pending === 0 && !completed && !aborted) {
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
              abort() { aborted = true; },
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
            get indexNames() { return makeDOMStringList([...st.indexes.keys()]); },
            createIndex(idxName, keyPath, opts = {}) {
              st.indexes.set(idxName, { name: idxName, keyPath, unique: Boolean(opts.unique) });
              return { name: idxName, keyPath };
            },
            index(idxName) {
              const idx = st.indexes.get(idxName);
              return {
                getAll(key) {
                  const done = trackPending ? trackPending() : () => {};
                  return makeRequest(() => {
                    const out = [];
                    for (const row of st.rows.values()) {
                      if (key === undefined || keyMatches(row, idx.keyPath, key)) out.push(cloneVal(row));
                    }
                    done();
                    return out;
                  });
                },
              };
            },
            get(key) {
              const done = trackPending ? trackPending() : () => {};
              return makeRequest(() => {
                const r = st.rows.has(key) ? cloneVal(st.rows.get(key)) : undefined;
                done();
                return r;
              });
            },
            getAll() {
              const done = trackPending ? trackPending() : () => {};
              return makeRequest(() => {
                const r = [...st.rows.values()].map(cloneVal);
                done();
                return r;
              });
            },
            put(val) {
              const done = trackPending ? trackPending() : () => {};
              return makeRequest(() => {
                const key = val[st.keyPath];
                st.rows.set(key, cloneVal(val));
                done();
                return key;
              });
            },
            delete(key) {
              const done = trackPending ? trackPending() : () => {};
              return makeRequest(() => {
                st.rows.delete(key);
                done();
                return undefined;
              });
            },
          };
        }
        if (version > oldVersion) {
          state.version = version;
          req.result = dbHandle;
          req.transaction = { objectStore: (sn) => makeStoreHandle(state.stores.get(sn), null, null) };
          if (typeof req.onupgradeneeded === "function") req.onupgradeneeded({ oldVersion, newVersion: version, target: req });
        } else {
          req.result = dbHandle;
        }
        if (typeof req.onsuccess === "function") req.onsuccess({ target: req });
      });
      return req;
    },
  };
}

function encodeVarint(num) {
  const out = [];
  let n = num >>> 0;
  while (n >= 0x80) {
    out.push((n & 0x7f) | 0x80);
    n >>>= 7;
  }
  out.push(n);
  return out;
}

function encodeProtobufMedia(names) {
  const chunks = [];
  const enc = new TextEncoder();
  for (const name of names) {
    const nameBytes = enc.encode(name);
    const entry = [
      (1 << 3) | 2,
      ...encodeVarint(nameBytes.length),
      ...nameBytes,
      (2 << 3) | 0,
      ...encodeVarint(123),
    ];
    chunks.push((1 << 3) | 2, ...encodeVarint(entry.length), ...entry);
  }
  return new Uint8Array(chunks);
}

// Simulador simple de zstd (usa prefijo mágico + raw payload para probar integración sin compresor nativo)
function fakeZstdWrap(bytes) {
  const out = new Uint8Array(4 + bytes.length);
  out.set([0x28, 0xb5, 0x2f, 0xfd], 0);
  out.set(bytes, 4);
  return out;
}
function fakeZstdDecompress(bytes) {
  if (ankiApkg.isZstdBuffer(bytes)) {
    return bytes.subarray(4);
  }
  return bytes;
}

const SQL = await initSqlJs();

async function buildLegacyAnki21Apkg({ empty = false, missingMedia = false, includeUnsupported = false } = {}) {
  const db = new SQL.Database();
  db.run(`
    CREATE TABLE col (id INTEGER PRIMARY KEY, decks TEXT, models TEXT);
    CREATE TABLE notes (id INTEGER PRIMARY KEY, guid TEXT, mid INTEGER, mod INTEGER, usn INTEGER, tags TEXT, flds TEXT, sfld TEXT, csum INTEGER, flags INTEGER, data TEXT);
    CREATE TABLE cards (id INTEGER PRIMARY KEY, nid INTEGER, did INTEGER, ord INTEGER, mod INTEGER, usn INTEGER, type INTEGER, queue INTEGER, due INTEGER, ivl INTEGER, factor INTEGER, reps INTEGER, lapses INTEGER, left INTEGER, odue INTEGER, odid INTEGER, flags INTEGER, data TEXT);
  `);

  const decks = {
    "1": { id: 1, name: "Default" },
    "1700": { id: 1700, name: "Inglés A1 · Viajes" },
  };
  const models = {
    "10": {
      id: 10,
      name: "Básico",
      type: 0,
      flds: [{ name: "Front", ord: 0 }, { name: "Back", ord: 1 }],
      tmpls: [{ name: "Card 1", ord: 0, qfmt: "{{Front}}", afmt: "{{FrontSide}}<hr id=answer>{{Back}}" }],
    },
    "11": {
      id: 11,
      name: "Básico invertido",
      type: 0,
      flds: [{ name: "Front", ord: 0 }, { name: "Back", ord: 1 }],
      tmpls: [
        { name: "Card 1", ord: 0, qfmt: "{{Front}}", afmt: "{{FrontSide}}<hr>{{Back}}" },
        { name: "Card 2", ord: 1, qfmt: "{{Back}}", afmt: "{{FrontSide}}<hr>{{Front}}" },
      ],
    },
    "12": {
      id: 12,
      name: "Cloze",
      type: 1,
      flds: [{ name: "Text", ord: 0 }, { name: "Extra", ord: 1 }],
      tmpls: [{ name: "Cloze", ord: 0, qfmt: "{{cloze:Text}}", afmt: "{{cloze:Text}}<br>{{Extra}}" }],
    },
    "13": {
      id: 13,
      name: "Image Occlusion Enhanced",
      type: 0,
      flds: [{ name: "io-image", ord: 0 }, { name: "Header", ord: 1 }],
      tmpls: [{ name: "IO", ord: 0, qfmt: "{{io-image}}", afmt: "{{Header}}" }],
    },
    "14": {
      id: 14,
      name: "Custom JS Card",
      type: 0,
      flds: [{ name: "Front", ord: 0 }, { name: "Back", ord: 1 }],
      tmpls: [{ name: "JS", ord: 0, qfmt: "<script>alert(1)</script>{{Front}}", afmt: "{{Back}}" }],
    },
  };

  db.run("INSERT INTO col (id, decks, models) VALUES (1, ?, ?)", [JSON.stringify(decks), JSON.stringify(models)]);

  if (!empty) {
    // Nota básica con audio e imagen
    db.run("INSERT INTO notes VALUES (1, 'guid-basic-1', 10, 0, 0, 'a1', ?, 'airport', 0, 0, '')", [
      `airport [sound:airport.mp3] <img src="airport.png">\x1faeropuerto`,
    ]);
    // Nota invertida (2 tarjetas)
    db.run("INSERT INTO notes VALUES (2, 'guid-rev-1', 11, 0, 0, 'a1', ?, 'ticket', 0, 0, '')", [
      "ticket\x1fboleto",
    ]);
    // Nota cloze (2 clozes)
    db.run("INSERT INTO notes VALUES (3, 'guid-cloze-1', 12, 0, 0, 'a1', ?, 'cloze', 0, 0, '')", [
      "The {{c1::train}} leaves at {{c2::eight::hora}}.\x1fTransporte",
    ]);

    // Programación original que debe ignorarse (reps=12, due=99999)
    db.run("INSERT INTO cards VALUES (101, 1, 1700, 0, 0, 0, 2, 2, 99999, 30, 2500, 12, 1, 0, 0, 0, 0, '')");
    db.run("INSERT INTO cards VALUES (102, 2, 1700, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, '')");
    db.run("INSERT INTO cards VALUES (103, 2, 1700, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, '')");
    db.run("INSERT INTO cards VALUES (104, 3, 1700, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, '')");
    db.run("INSERT INTO cards VALUES (105, 3, 1700, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, '')");

    if (includeUnsupported) {
      db.run("INSERT INTO notes VALUES (4, 'guid-io-1', 13, 0, 0, '', 'img.png\x1fhdr', 'io', 0, 0, '')");
      db.run("INSERT INTO notes VALUES (5, 'guid-js-1', 14, 0, 0, '', 'hello\x1fhola', 'js', 0, 0, '')");
      db.run("INSERT INTO cards VALUES (106, 4, 1700, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, '')");
      db.run("INSERT INTO cards VALUES (107, 5, 1700, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, '')");
    }
  }

  const sqliteBytes = db.export();
  db.close();

  const mediaMap = missingMedia ? { "0": "airport.mp3" } : { "0": "airport.mp3", "1": "airport.png" };
  const files = {
    "collection.anki21": sqliteBytes,
    "media": new TextEncoder().encode(JSON.stringify(mediaMap)),
    "0": new Uint8Array([0x49, 0x44, 0x33, 0x03]), // fake mp3 bytes
  };
  if (!missingMedia) {
    files["1"] = new Uint8Array([0x89, 0x50, 0x4e, 0x47]); // fake png bytes
  }
  return fflate.zipSync(files);
}

async function buildModernAnki21bApkg() {
  // Decoy anki2
  const decoyDb = new SQL.Database();
  decoyDb.run(`
    CREATE TABLE col (id INTEGER PRIMARY KEY, decks TEXT, models TEXT);
    CREATE TABLE notes (id INTEGER PRIMARY KEY, guid TEXT, mid INTEGER, tags TEXT, flds TEXT);
    CREATE TABLE cards (id INTEGER PRIMARY KEY, nid INTEGER, did INTEGER, ord INTEGER);
  `);
  decoyDb.run("INSERT INTO col VALUES (1, '{\"1\":{\"id\":1,\"name\":\"Decoy\"}}', '{\"1\":{\"id\":1,\"name\":\"Basic\",\"type\":0,\"flds\":[{\"name\":\"Front\",\"ord\":0},{\"name\":\"Back\",\"ord\":1}],\"tmpls\":[{\"name\":\"Card 1\",\"ord\":0,\"qfmt\":\"{{Front}}\",\"afmt\":\"{{Back}}\"}]}}')");
  decoyDb.run("INSERT INTO notes VALUES (1, 'decoy', 1, '', 'Update Anki\x1fPlease update')");
  decoyDb.run("INSERT INTO cards VALUES (1, 1, 1, 0)");
  const decoyBytes = decoyDb.export();
  decoyDb.close();

  // Modern anki21b schema (notetypes, fields, templates, decks)
  const modDb = new SQL.Database();
  modDb.run(`
    CREATE TABLE decks (id INTEGER PRIMARY KEY, name TEXT);
    CREATE TABLE notetypes (id INTEGER PRIMARY KEY, name TEXT, config BLOB);
    CREATE TABLE fields (ntid INTEGER, ord INTEGER, name TEXT);
    CREATE TABLE templates (ntid INTEGER, ord INTEGER, name TEXT, qfmt TEXT, afmt TEXT);
    CREATE TABLE notes (id INTEGER PRIMARY KEY, guid TEXT, mid INTEGER, tags TEXT, flds TEXT);
    CREATE TABLE cards (id INTEGER PRIMARY KEY, nid INTEGER, did INTEGER, ord INTEGER);
  `);
  modDb.run("INSERT INTO decks VALUES (2001, 'Vocabulario Moderno B1')");
  modDb.run("INSERT INTO notetypes VALUES (50, 'Basic', ?)", [new Uint8Array([0x08, 0x00])]);
  modDb.run("INSERT INTO fields VALUES (50, 0, 'Front'), (50, 1, 'Back')");
  modDb.run("INSERT INTO templates VALUES (50, 0, 'Card 1', '{{Front}}', '{{FrontSide}}<hr>{{Back}}')");
  modDb.run("INSERT INTO notes VALUES (10, 'mod-guid-1', 50, 'b1', 'resilient [sound:resilient.mp3]\x1fresiliente')");
  modDb.run("INSERT INTO cards VALUES (500, 10, 2001, 0)");
  const modBytes = modDb.export();
  modDb.close();

  const protoMedia = encodeProtobufMedia(["resilient.mp3"]);
  return fflate.zipSync({
    "collection.anki2": decoyBytes,
    "collection.anki21b": fakeZstdWrap(modBytes),
    "media": fakeZstdWrap(protoMedia),
    "0": fakeZstdWrap(new Uint8Array([0x49, 0x44, 0x33, 0x04])),
  });
}

console.log("=== TESTS UNITARIOS: anki-apkg.js (Fase 4) ===");

// 1. Moderno anki21b (zstd) + Protobuf media tiene prioridad sobre anki2 señuelo
{
  const zipBytes = await buildModernAnki21bApkg();
  const parsed = await ankiApkg.parseApkg(zipBytes, {
    fileName: "moderno.apkg",
    sqlJs: () => Promise.resolve(SQL),
    zstdDecompress: fakeZstdDecompress,
  });
  assert.equal(parsed.preview.format, "collection.anki21b");
  assert.equal(parsed.preview.mediaFormat, "Protobuf");
  assert.equal(parsed.deck.title, "Vocabulario Moderno B1");
  assert.equal(parsed.cards.length, 1);
  assert.equal(parsed.cards[0].front, "resilient");
  assert.ok(parsed.cards[0].audioRef, "Debe detectar audioRef desde [sound:...]");
  assert.equal(parsed.media.length, 1);
  assert.equal(parsed.media[0].filename, "resilient.mp3");
  console.log("  ✅ Prioridad anki21b (zstd) > anki2 señuelo y decodificación Protobuf");
}

// 2. Legacy anki21 + JSON media + Básico, Invertido y Cloze + reporte de omitidas
{
  const zipBytes = await buildLegacyAnki21Apkg({ includeUnsupported: true });
  const parsed = await ankiApkg.parseApkg(zipBytes, {
    fileName: "viajes.apkg",
    sqlJs: () => Promise.resolve(SQL),
  });
  assert.equal(parsed.preview.format, "collection.anki21");
  assert.equal(parsed.preview.mediaFormat, "JSON");
  assert.equal(parsed.notes.length, 3);
  assert.equal(parsed.cards.length, 5); // 1 basic + 2 reversed + 2 cloze
  assert.equal(parsed.media.length, 2);
  assert.equal(parsed.preview.skippedCount, 2);
  assert.ok(
    parsed.preview.skippedReasons.some((r) => /oclusión de imagen/i.test(r.reason)),
    "Debe explicar omisión por oclusión de imagen"
  );
  assert.ok(
    parsed.preview.skippedReasons.some((r) => /javascript/i.test(r.reason)),
    "Debe explicar omisión por JavaScript"
  );
  const clozeCards = parsed.cards.filter((c) => c.kind === "cloze");
  assert.equal(clozeCards.length, 2);
  assert.ok(clozeCards[0].front.includes("[...]"));
  assert.ok(clozeCards[1].front.includes("[hora]"));
  console.log("  ✅ Legacy anki21 + JSON media + Básico/Invertido/Cloze y conteo de omitidas");
}

// 3. Reimportación preserva progreso e ignora programación original del .apkg
{
  const fakeIDB = createMemoryIndexedDB();
  const db = await ankiDB.openDatabase({ dbName: "test_apkg_reimport", indexedDB: fakeIDB });
  const zip1 = await buildLegacyAnki21Apkg();
  const parsed1 = await ankiApkg.parseApkg(zip1, {
    fileName: "viajes.apkg",
    sqlJs: () => Promise.resolve(SQL),
  });
  await db.upsertDeckContent(parsed1, 1000);

  const states1 = await db.getReviewStatesByDeck(parsed1.deck.id);
  assert.equal(states1.length, 5);
  assert.ok(states1.every((s) => s.state === "new" && s.reps === 0), "Debe ignorar programación original del .apkg");

  // Simular progreso en la primera tarjeta
  const targetCard = parsed1.cards[0];
  await db.saveReviewTransition({
    reviewState: { cardId: targetCard.id, deckId: parsed1.deck.id, state: "review", reps: 3, due: 999999 },
    reviewLog: { cardId: targetCard.id, deckId: parsed1.deck.id, rating: 3, state: "new", reviewedAt: 2000 },
  }, 2000);

  // Reimportar el mismo mazo
  const parsed2 = await ankiApkg.parseApkg(zip1, {
    fileName: "viajes.apkg",
    sqlJs: () => Promise.resolve(SQL),
  });
  const res2 = await db.upsertDeckContent(parsed2, 3000);
  assert.equal(res2.preservedProgressCount, 5);
  const preserved = await db.getReviewState(targetCard.id);
  assert.equal(preserved.state, "review");
  assert.equal(preserved.reps, 3);
  const logs = await db.getReviewLogsByCard(targetCard.id);
  assert.equal(logs.length, 1);
  db.close();
  console.log("  ✅ Reimportación sin duplicar y conservando progreso e ignorando programación .apkg");
}

// 4. ZIP corrupto, medio faltante y mazo vacío
{
  await assert.rejects(
    () => ankiApkg.parseApkg(new Uint8Array([1, 2, 3, 4]), { sqlJs: () => Promise.resolve(SQL) }),
    (err) => err.code === "CORRUPT_ZIP"
  );

  const emptyZip = await buildLegacyAnki21Apkg({ empty: true });
  await assert.rejects(
    () => ankiApkg.parseApkg(emptyZip, { sqlJs: () => Promise.resolve(SQL) }),
    (err) => err.code === "EMPTY_DECK"
  );

  const missingMediaZip = await buildLegacyAnki21Apkg({ missingMedia: true });
  const parsedMissing = await ankiApkg.parseApkg(missingMediaZip, {
    sqlJs: () => Promise.resolve(SQL),
  });
  assert.deepEqual(parsedMissing.preview.missingMedia, ["airport.png"]);
  console.log("  ✅ Manejo de ZIP corrupto, mazo vacío y medio faltante");
}

// 5. Flujo UI: vista previa antes de guardar y confirmación atómica
{
  const fakeIDB = createMemoryIndexedDB();
  const rootEl = { children: [], replaceChildren(...n) { this.children = n; } };
  const liveEl = { textContent: "" };
  function makeNode(tag) {
    return {
      tagName: tag.toUpperCase(),
      children: [],
      attributes: {},
      listeners: {},
      style: {},
      className: "",
      textContent: "",
      setAttribute(k, v) { this.attributes[k] = String(v); },
      getAttribute(k) { return this.attributes[k] || ""; },
      appendChild(c) { this.children.push(c); return c; },
      replaceChildren(...c) { this.children = c; },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
    };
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

  const zipBytes = await buildLegacyAnki21Apkg();
  const app = await ankiUI.mount({
    document: doc,
    window: null,
    indexedDB: fakeIDB,
    dbName: "test_apkg_ui",
    parseApkgFn: (buf, opts) => ankiApkg.parseApkg(buf, { ...opts, sqlJs: () => Promise.resolve(SQL) }),
  });

  const beforeDecks = app.state.decks.length;
  await app.startApkgImport({ name: "viajes.apkg", async arrayBuffer() { return zipBytes.buffer; } });
  assert.ok(app.state.pendingImport, "Debe mostrar vista previa antes de guardar");
  assert.equal(app.state.decks.length, beforeDecks, "No debe guardar en IndexedDB antes de confirmar");

  await app.confirmApkgImport();
  assert.equal(app.state.pendingImport, null);
  assert.equal(app.state.decks.length, beforeDecks + 1, "Debe guardar atómicamente al confirmar");
  app.destroy();
  console.log("  ✅ Flujo UI: vista previa previa al guardado y confirmación atómica");
}

console.log("\n✅ 5/5 pruebas de importación .apkg pasaron.");
