#!/usr/bin/env node
/**
 * Pruebas unitarias de js/storage.js con localStorage simulado:
 * - Valor corrupto (no sobrescribe, preserva raw y notifica onError)
 * - Almacenamiento bloqueado (degrada a memoria sin lanzar)
 * - Cuota llena (QuotaExceededError -> degrada a memoria y notifica)
 * - Round-trip de todas las claves del registro KEYS
 * - Compatibilidad exacta de nombres de clave y valores legados
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const storageCode = fs.readFileSync(path.join(ROOT, "js/storage.js"), "utf8");

function loadStorageWithMock(mockLocalStorage) {
  const sb = {
    window: { localStorage: mockLocalStorage },
    PyBook: {},
    JSON,
    Error,
  };
  sb.window.PyBook = sb.PyBook;
  vm.runInNewContext(storageCode, sb, { filename: "js/storage.js" });
  return sb.PyBook.storage;
}

function createMemoryMock(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    _map: map,
    getItem(k) {
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      map.set(k, String(v));
    },
    removeItem(k) {
      map.delete(k);
    },
  };
}

console.log("=== TESTS UNITARIOS: MÓDULO ÚNICO DE ALMACENAMIENTO (js/storage.js) ===");

// 1. Compatibilidad exacta de nombres de clave originales
{
  const EXPECTED_ORIGINAL_KEYS = [
    "pybook_theme",
    "pybook_progress",
    "pybook_solved_exercises",
    "pybook_exercise_drafts",
    "pybook_hints_used_v1",
    "pybook_attempts_v1",
    "pybook_used_solution_v1",
    "pybook_vfs_v1",
    "pybook_m10_tdd_v1",
    "pybook_pomodoro_cfg",
    "pybook_pomodoro_history",
    "pybook_study_calendar",
    "pybook_study_topics",
    "pybook_completed_v1",
    "pybook_solved_v1",
    "pybook_hints_v1",
    "pybook_leitner_v1",
    "pybook_schema_version",
  ];
  const st = loadStorageWithMock(createMemoryMock());
  const actualKeys = Object.values(st.KEYS).map((entry) => entry.key);
  for (const k of EXPECTED_ORIGINAL_KEYS) {
    assert.ok(actualKeys.includes(k), `Falta la clave original '${k}' en PyBook.storage.KEYS`);
  }
  assert.equal(st.get(st.KEYS.SCHEMA_VERSION.key, 0), 1);
  console.log("  ✅ Registro KEYS mantiene intactas todas las claves originales + schemaVersion");
}

// 2. Valor corrupto: devuelve fallback, NO sobrescribe localStorage y notifica onError
{
  const mock = createMemoryMock({
    pybook_progress: "{json-corrupto!!!",
  });
  const st = loadStorageWithMock(mock);
  const events = [];
  st.onError((ev) => events.push(ev));

  const val = st.get("pybook_progress", ["fallback"]);
  assert.deepEqual(val, ["fallback"]);
  assert.equal(mock.getItem("pybook_progress"), "{json-corrupto!!!", "No debe sobrescribir datos corruptos");
  assert.equal(st.getCorruptedRaw("pybook_progress"), "{json-corrupto!!!");
  assert.equal(events.length, 1);
  assert.equal(events[0].type, "corrupt");
  assert.equal(events[0].key, "pybook_progress");
  console.log("  ✅ Valor corrupto devuelve fallback sin sobrescribir y notifica por onError");
}

// 3. Almacenamiento bloqueado (lanza en cada acceso): isAvailable() === false y degrada a memoria
{
  const blocked = {
    getItem() {
      const e = new Error("SecurityError: access denied");
      e.name = "SecurityError";
      throw e;
    },
    setItem() {
      const e = new Error("SecurityError: access denied");
      e.name = "SecurityError";
      throw e;
    },
    removeItem() {
      const e = new Error("SecurityError: access denied");
      e.name = "SecurityError";
      throw e;
    },
  };
  const st = loadStorageWithMock(blocked);
  assert.equal(st.isAvailable(), false);
  const errs = [];
  st.onError((ev) => errs.push(ev));

  assert.equal(st.set("pybook_progress", ["m0-leccion-1"]), false);
  assert.equal(st.has("pybook_progress"), true);
  assert.deepEqual(st.get("pybook_progress", []), ["m0-leccion-1"]);
  st.remove("pybook_progress");
  assert.equal(st.has("pybook_progress"), false);
  assert.ok(errs.some((e) => e.type === "blocked"));
  console.log("  ✅ Almacenamiento bloqueado degrada a memoria sin lanzar excepciones");
}

// 4. Cuota llena (QuotaExceededError en setItem)
{
  const base = createMemoryMock();
  const quotaMock = {
    getItem: (k) => base.getItem(k),
    removeItem: (k) => base.removeItem(k),
    setItem(k, v) {
      if (k === "__pybook_storage_probe__") return base.setItem(k, v);
      const err = new Error("QuotaExceededError");
      err.name = "QuotaExceededError";
      throw err;
    },
  };
  const st = loadStorageWithMock(quotaMock);
  const errs = [];
  st.onError((ev) => errs.push(ev));
  const ok = st.set("pybook_exercise_drafts", { "ej-1": "print(1)" });
  assert.equal(ok, false);
  assert.deepEqual(st.get("pybook_exercise_drafts", {}), { "ej-1": "print(1)" });
  assert.equal(errs.some((e) => e.type === "quota"), true);
  console.log("  ✅ Cuota llena notifica type='quota' y conserva valor en memoria");
}

// 5. Round-trip de cada clave del registro y lectura de datos legados
{
  const legacyData = {
    pybook_theme: "coal",
    pybook_m10_tdd_v1: "1",
    pybook_progress: JSON.stringify(["portada", "m0-leccion-1"]),
    pybook_solved_exercises: JSON.stringify(["ej-m0-1-1"]),
    pybook_pomodoro_cfg: JSON.stringify({ focusMin: 50 }),
  };
  const mock = createMemoryMock(legacyData);
  const st = loadStorageWithMock(mock);
  assert.equal(st.isAvailable(), true);
  assert.equal(st.get("pybook_theme", "paper"), "coal");
  assert.equal(String(st.get("pybook_m10_tdd_v1", "")), "1");
  assert.deepEqual(st.get("pybook_progress", []), ["portada", "m0-leccion-1"]);
  assert.deepEqual(st.get("pybook_solved_exercises", []), ["ej-m0-1-1"]);
  assert.deepEqual(st.get("pybook_pomodoro_cfg", {}), { focusMin: 50 });

  for (const entry of Object.values(st.KEYS)) {
    const sample = entry.key === "pybook_schema_version" ? 1 : { testKey: entry.key, ok: true };
    assert.equal(st.set(entry.key, sample), true);
    assert.equal(st.has(entry.key), true);
    assert.deepEqual(st.get(entry.key, null), sample);
  }

  // Verificar clearGroups(["progress", "drafts", "hints", "vfs"]) conserva theme y pomodoro
  st.set(st.KEYS.THEME.key, "ayu");
  st.set(st.KEYS.POMODORO_CFG.key, { focusMin: 30 });
  st.clearGroups(["progress", "drafts", "hints", "vfs"]);
  assert.equal(st.has(st.KEYS.PROGRESS.key), false);
  assert.equal(st.has(st.KEYS.EXERCISE_DRAFTS.key), false);
  assert.equal(st.has(st.KEYS.HINTS_USED.key), false);
  assert.equal(st.has(st.KEYS.VFS.key), false);
  assert.equal(st.get(st.KEYS.THEME.key, "paper"), "ayu");
  assert.deepEqual(st.get(st.KEYS.POMODORO_CFG.key, {}), { focusMin: 30 });
  console.log("  ✅ Round-trip completo, datos legados y clearGroups verificados");
}

console.log("\n✅ 5/5 pruebas unitarias de js/storage.js pasaron.");
