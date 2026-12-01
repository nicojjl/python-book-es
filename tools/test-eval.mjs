import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const evalMod = require("../js/eval.js");

function makeMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(k, String(v)); },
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

test("Exportar e importar progreso válido preserva todo el estado", () => {
  const st1 = makeMemoryStorage({
    [evalMod.PROGRESS_KEYS.completed]: JSON.stringify(["m1-leccion-1"]),
    [evalMod.PROGRESS_KEYS.solved]: JSON.stringify(["ej-1-1"]),
    [evalMod.PROGRESS_KEYS.hints]: JSON.stringify({ "ej-1-1": 2 }),
    [evalMod.PROGRESS_KEYS.leitner]: JSON.stringify({ version: 1, boxes: { q1: { box: 2, hits: 1, misses: 0 } } }),
  });
  const exported = evalMod.exportProgressSnapshot(st1);
  const st2 = makeMemoryStorage();
  const res = evalMod.importProgressSnapshot(exported, st2);
  assert.equal(res.ok, true);
  assert.deepEqual(st2.dump(), st1.dump());
});

test("Importar JSON corrupto o esquema inválido se rechaza sin romper progreso actual", () => {
  const st = makeMemoryStorage({
    [evalMod.PROGRESS_KEYS.completed]: JSON.stringify(["m1-leccion-1"]),
    [evalMod.PROGRESS_KEYS.solved]: JSON.stringify(["ej-1-1"]),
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

console.log(`\n✅ ${passed}/${passed} pruebas unitarias de Leitner y progreso pasaron.`);
