#!/usr/bin/env node
/**
 * Pruebas unitarias de ReadBookEval (js/eval.js) y ReadBook.storage (js/storage.js).
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const evalMod = require("../js/eval.js");
const storageMod = require("../js/storage.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS UNITARIOS: ReadBook.storage + ReadBookEval ===");

test("ReadBook.storage usa únicamente claves readbook_* sin claves de Python", () => {
  const keys = Object.values(storageMod.KEYS).map((k) => k.key);
  assert.deepEqual(keys.sort(), [
    "readbook_completed_v1",
    "readbook_diagnostic_v1",
    "readbook_fov_v1",
    "readbook_leitner_v1",
    "readbook_listening_completed_v1",
    "readbook_theme_v1",
  ]);
  assert.ok(keys.every((k) => k.startsWith("readbook_")));
});

test("addLeitnerCard y recordLeitnerAnswer asignan intervalos 1d / 3d / 7d y conservan metadata", () => {
  const t0 = 1_700_000_000_000;
  let st = evalMod.addLeitnerCard({ version: 1, boxes: {} }, "en:welcome", { es: "bienvenido", colloc: "welcome to" }, t0);
  assert.equal(st.boxes["en:welcome"].box, 1);
  assert.equal(st.boxes["en:welcome"].dueAt, t0 + 1 * evalMod.DAY_MS);

  st = evalMod.recordLeitnerAnswer(st, "en:welcome", true, t0);
  assert.equal(st.boxes["en:welcome"].box, 2);
  assert.equal(st.boxes["en:welcome"].dueAt, t0 + 3 * evalMod.DAY_MS);
  assert.equal(st.boxes["en:welcome"].es, "bienvenido");

  st = evalMod.recordLeitnerAnswer(st, "en:welcome", true, t0);
  assert.equal(st.boxes["en:welcome"].box, 3);
  assert.equal(st.boxes["en:welcome"].dueAt, t0 + 7 * evalMod.DAY_MS);

  st = evalMod.recordLeitnerAnswer(st, "en:welcome", false, t0);
  assert.equal(st.boxes["en:welcome"].box, 1);
  assert.equal(st.boxes["en:welcome"].misses, 1);
  assert.equal(st.boxes["en:welcome"].dueAt, t0 + 1 * evalMod.DAY_MS);
});

test("recordLeitnerLookup incrementa lookups sin crear tarjetas nuevas ni degradar caja", () => {
  const t0 = 1_700_000_000_000;
  let st = evalMod.addLeitnerCard({ version: 1, boxes: {} }, "en:floor", { es: "piso" }, t0);
  st = evalMod.recordLeitnerAnswer(st, "en:floor", true, t0); // Caja 2
  st = evalMod.recordLeitnerLookup(st, "en:floor");
  assert.equal(st.boxes["en:floor"].box, 2);
  assert.equal(st.boxes["en:floor"].lookups, 1);
  assert.equal(st.boxes["en:floor"].misses, 0);

  // Palabra NO guardada no debe crearse silenciosamente
  st = evalMod.recordLeitnerLookup(st, "en:hotel");
  assert.equal("en:hotel" in st.boxes, false);
});

test("pickNextLeitnerBatch prioriza box -> dueAt más antiguo -> lookups descendente", () => {
  const now = 1_700_500_000_000;
  const st = {
    version: 1,
    boxes: {
      "en:future": { box: 1, dueAt: now + 10000, lookups: 5 },
      "en:b1_new": { box: 1, dueAt: now - 1000, lookups: 10 },
      "en:b1_old": { box: 1, dueAt: now - 5000, lookups: 0 },
      "en:b1_tie_hi": { box: 1, dueAt: now - 2000, lookups: 4 },
      "en:b1_tie_lo": { box: 1, dueAt: now - 2000, lookups: 1 },
      "en:b2_old": { box: 2, dueAt: now - 9000, lookups: 9 },
    },
  };
  const batch = evalMod.pickNextLeitnerBatch(st, { limit: 10, now, includeNotDue: false, prefix: "en:" });
  assert.deepEqual(batch, ["en:b1_old", "en:b1_tie_hi", "en:b1_tie_lo", "en:b1_new", "en:b2_old"]);
});

test("Ciclo completo exportar → limpiar → importar con ReadBook.storage y rechazo de payloads inválidos", () => {
  const adapter = storageMod.createEvalAdapter();
  const t0 = 1_700_000_000_000;
  let st = evalMod.addLeitnerCard({ version: 1, boxes: {} }, "en:library", { es: "biblioteca" }, t0);
  st = evalMod.recordLeitnerLookup(st, "en:library");
  storageMod.set(storageMod.KEYS.COMPLETED.key, ["a1-u1-l1"]);
  storageMod.set(storageMod.KEYS.LEITNER.key, st);

  const snap = evalMod.exportProgressSnapshot(adapter);
  assert.match(snap, /"readbook_progress_export_v1"/);

  storageMod.clearGroups(["progress"]);
  assert.deepEqual(storageMod.get(storageMod.KEYS.COMPLETED.key, []), []);
  assert.deepEqual(storageMod.get(storageMod.KEYS.LEITNER.key, { version: 1, boxes: {} }), { version: 1, boxes: {} });

  const res = evalMod.importProgressSnapshot(snap, adapter);
  assert.equal(res.ok, true);
  assert.deepEqual(storageMod.get(storageMod.KEYS.COMPLETED.key, []), ["a1-u1-l1"]);
  assert.equal(storageMod.get(storageMod.KEYS.LEITNER.key, {}).boxes["en:library"].lookups, 1);

  // Rechazo de leitner null o boxes array sin romper estado actual
  assert.equal(
    evalMod.importProgressSnapshot(
      JSON.stringify({ schema: "readbook_progress_export_v1", version: 1, completed: [], leitner: { version: 1, boxes: null } }),
      adapter
    ).ok,
    false
  );
  assert.equal(
    evalMod.importProgressSnapshot(
      JSON.stringify({ schema: "readbook_progress_export_v1", version: 1, completed: [], leitner: { version: 1, boxes: [] } }),
      adapter
    ).ok,
    false
  );
  assert.deepEqual(storageMod.get(storageMod.KEYS.COMPLETED.key, []), ["a1-u1-l1"]);
});

test("El respaldo de inglés restaura el diagnóstico y conserva compatibilidad con archivos anteriores", () => {
  const adapter = storageMod.createEvalAdapter();
  const key = evalMod.PROGRESS_KEYS.diagnostic;
  assert.equal(key, storageMod.KEYS.DIAGNOSTIC.key);
  storageMod.remove(key);
  const legacy = evalMod.exportProgressSnapshot(adapter);
  assert.equal(Object.hasOwn(JSON.parse(legacy), "diagnostic"), false);

  const diagnostic = { schemaVersion: 1, recommendedLevel: "C2", targetHash: "#ingles-c2-u1-l1" };
  storageMod.set(key, diagnostic);
  const snapshot = evalMod.exportProgressSnapshot(adapter);
  assert.deepEqual(JSON.parse(snapshot).diagnostic, diagnostic);
  storageMod.remove(key);
  assert.equal(evalMod.importProgressSnapshot(snapshot, adapter).ok, true);
  assert.deepEqual(storageMod.get(key), diagnostic);

  assert.equal(evalMod.importProgressSnapshot(legacy, adapter).ok, true);
  assert.deepEqual(storageMod.get(key), diagnostic);

  const invalid = { ...JSON.parse(snapshot), completed: [], diagnostic: [] };
  const completedBefore = storageMod.get(evalMod.PROGRESS_KEYS.completed);
  assert.equal(evalMod.importProgressSnapshot(JSON.stringify(invalid), adapter).ok, false);
  assert.deepEqual(storageMod.get(evalMod.PROGRESS_KEYS.completed), completedBefore);
  assert.deepEqual(storageMod.get(key), diagnostic);
});


test("El respaldo de inglés restaura Listening y admite respaldos anteriores", () => {
  const adapter = storageMod.createEvalAdapter();
  const key = evalMod.PROGRESS_KEYS.listeningCompleted;
  assert.equal(key, storageMod.KEYS.LISTENING_COMPLETED.key);
  storageMod.remove(key);
  const legacy = evalMod.exportProgressSnapshot(adapter);
  assert.equal(Object.hasOwn(JSON.parse(legacy), "listeningCompleted"), false);
  const completed = ["listening-a1-u1-l1"];
  storageMod.set(key, completed);
  const snapshot = evalMod.exportProgressSnapshot(adapter);
  assert.deepEqual(JSON.parse(snapshot).listeningCompleted, completed);
  storageMod.clearGroups("progress");
  assert.equal(storageMod.get(key), null);
  assert.equal(evalMod.importProgressSnapshot(snapshot, adapter).ok, true);
  assert.equal(evalMod.importProgressSnapshot(legacy, adapter).ok, true);
  assert.deepEqual(storageMod.get(key), completed);
  const invalid = { ...JSON.parse(snapshot), listeningCompleted: [42] };
  assert.equal(evalMod.importProgressSnapshot(JSON.stringify(invalid), adapter).ok, false);
  assert.deepEqual(storageMod.get(key), completed);
});
console.log(`\n✅ ${passed}/${passed} pruebas unitarias de ReadBook pasaron.`);
