import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const evalMod = require("../js/eval.js");

function makeMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(k, String(v)); },
    clear() { map.clear(); },
    dump() { return Object.fromEntries(map.entries()); },
  };
}

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS UNITARIOS: LEITNER Y EXPORTAR/IMPORTAR PROGRESO ===");

test("Leitner inicia todas las tarjetas en caja 1", () => {
  const st = evalMod.createLeitnerState(["q1", "q2", "q3"]);
  assert.equal(st.boxes.q1.box, 1);
  assert.equal(st.boxes.q2.box, 1);
});

test("Acierto sube de caja 1 -> 2 -> 3 (tope 3) y fallo reinicia a caja 1", () => {
  let st = evalMod.createLeitnerState(["q1", "q2"]);
  st = evalMod.recordLeitnerAnswer(st, "q1", true);
  assert.equal(st.boxes.q1.box, 2);
  st = evalMod.recordLeitnerAnswer(st, "q1", true);
  assert.equal(st.boxes.q1.box, 3);
  st = evalMod.recordLeitnerAnswer(st, "q1", true);
  assert.equal(st.boxes.q1.box, 3);
  st = evalMod.recordLeitnerAnswer(st, "q1", false);
  assert.equal(st.boxes.q1.box, 1);
  assert.equal(st.boxes.q1.misses, 1);
});

test("pickNextLeitnerBatch prioriza caja 1 sobre cajas 2 y 3 de forma determinista", () => {
  let st = evalMod.createLeitnerState(["q1", "q2", "q3"]);
  st = evalMod.recordLeitnerAnswer(st, "q1", true); // box 2
  st = evalMod.recordLeitnerAnswer(st, "q3", true);
  st = evalMod.recordLeitnerAnswer(st, "q3", true); // box 3
  const batch = evalMod.pickNextLeitnerBatch(st, 3);
  assert.deepEqual(batch, ["q2", "q1", "q3"]);
});

test("Ciclo completo exportar → limpiar → importar preserva progreso y cajas Leitner", () => {
  let leitner = evalMod.createLeitnerState(["ej:ej-m1-p1", "quiz:m1-leccion-1"]);
  leitner = evalMod.recordLeitnerAnswer(leitner, "ej:ej-m1-p1", true);
  leitner = evalMod.recordLeitnerAnswer(leitner, "quiz:m1-leccion-1", false);

  const st = makeMemoryStorage({
    [evalMod.PROGRESS_KEYS.completed]: JSON.stringify(["m1-leccion-1"]),
    [evalMod.PROGRESS_KEYS.solved]: JSON.stringify(["ej-m1-p1"]),
    [evalMod.PROGRESS_KEYS.hints]: JSON.stringify({ "ej-m1-p1": 1 }),
    [evalMod.PROGRESS_KEYS.leitner]: JSON.stringify(leitner),
  });
  const before = st.dump();
  const exported = evalMod.exportProgressSnapshot(st);

  st.clear();
  assert.deepEqual(st.dump(), {});

  const res = evalMod.importProgressSnapshot(exported, st);
  assert.equal(res.ok, true);
  assert.deepEqual(st.dump(), before);

  const restoredLeitner = JSON.parse(st.getItem(evalMod.PROGRESS_KEYS.leitner));
  assert.deepEqual(evalMod.pickNextLeitnerBatch(restoredLeitner, 2), ["quiz:m1-leccion-1", "ej:ej-m1-p1"]);
});

test("Importar JSON corrupto o esquema inválido se rechaza sin romper progreso actual", () => {
  const st = makeMemoryStorage({
    [evalMod.PROGRESS_KEYS.completed]: JSON.stringify(["m1-leccion-1"]),
    [evalMod.PROGRESS_KEYS.solved]: JSON.stringify(["ej-m1-p1"]),
  });
  const before = st.dump();

  const r1 = evalMod.importProgressSnapshot("{json roto", st);
  assert.equal(r1.ok, false);
  assert.deepEqual(st.dump(), before);

  const r2 = evalMod.importProgressSnapshot(JSON.stringify({ schema: "otro", version: 99 }), st);
  assert.equal(r2.ok, false);
  assert.deepEqual(st.dump(), before);

  const r3 = evalMod.importProgressSnapshot(JSON.stringify({ schema: "pybook_progress_export_v1", version: 1, completed: "no_array", solved: [] }), st);
  assert.equal(r3.ok, false);
  assert.deepEqual(st.dump(), before);
});

test("Importar rechaza leitner.boxes null o array sin modificar progreso actual", () => {
  const st = makeMemoryStorage({
    [evalMod.PROGRESS_KEYS.completed]: JSON.stringify(["m1-leccion-1"]),
    [evalMod.PROGRESS_KEYS.solved]: JSON.stringify(["ej-m1-p1"]),
  });
  const before = st.dump();

  const payloadNull = JSON.stringify({
    schema: "pybook_progress_export_v1",
    version: 1,
    completed: [],
    solved: [],
    hints: {},
    leitner: { version: 1, boxes: null },
  });
  assert.equal(evalMod.importProgressSnapshot(payloadNull, st).ok, false);
  assert.deepEqual(st.dump(), before);

  const payloadArr = JSON.stringify({
    schema: "pybook_progress_export_v1",
    version: 1,
    completed: [],
    solved: [],
    hints: {},
    leitner: { version: 1, boxes: [] },
  });
  assert.equal(evalMod.importProgressSnapshot(payloadArr, st).ok, false);
  assert.deepEqual(st.dump(), before);
});

console.log(`\n✅ ${passed}/${passed} pruebas unitarias de Leitner y progreso pasaron.`);

test("Importar rechaza archivos > 2 MB, claves __proto__/constructor/prototype y tipos inválidos", () => {
  const st = makeMemoryStorage({
    [evalMod.PROGRESS_KEYS.completed]: JSON.stringify(["m1-leccion-1"]),
  });
  const before = st.dump();

  const huge = "x".repeat(2 * 1024 * 1024 + 1);
  assert.equal(evalMod.importProgressSnapshot(huge, st).ok, false);

  const protoJson = '{"schema":"pybook_progress_export_v1","version":1,"completed":[],"solved":[],"hints":{"__proto__":{"polluted":1}},"leitner":{"version":1,"boxes":{}}}';
  assert.equal(evalMod.importProgressSnapshot(protoJson, st).ok, false);

  const ctorJson = JSON.stringify({
    schema: "pybook_progress_export_v1",
    version: 1,
    completed: [],
    solved: [],
    hints: {},
    leitner: { version: 1, boxes: { constructor: { box: 1 } } },
  });
  assert.equal(evalMod.importProgressSnapshot(ctorJson, st).ok, false);

  const badTypes = JSON.stringify({
    schema: "pybook_progress_export_v1",
    version: 1,
    completed: [123],
    solved: [],
    hints: {},
    leitner: { version: 1, boxes: {} },
  });
  assert.equal(evalMod.importProgressSnapshot(badTypes, st).ok, false);
  assert.deepEqual(st.dump(), before);
});
