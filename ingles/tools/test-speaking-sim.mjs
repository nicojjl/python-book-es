import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const sim = require(path.join(ROOT, "ingles/js/speaking-sim.js"));

assert.ok(sim.PRONUNCIATION_NOTICE.includes("NO evalúa pronunciación"), "Debe aclarar que no evalúa pronunciación");
assert.ok(sim.PRONUNCIATION_NOTICE.includes("otra persona"), "Debe recomendar practicar con una persona");

for (const lvl of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
  const s = sim.SCRIPTS[lvl];
  assert.ok(s && Array.isArray(s.parts) && s.parts.length >= 2, `Faltan partes de Speaking para ${lvl}`);
  for (const p of s.parts) {
    assert.ok(p.seconds > 0, `Tiempo inválido en ${p.id}`);
    assert.ok(Array.isArray(p.visualNodes) && p.visualNodes.length >= 2, `Falta lámina en ${p.id}`);
    assert.ok(p.turns.some((t) => t.role === "Examinador"), `Falta examinador en ${p.id}`);
    assert.ok(p.turns.some((t) => t.role === "Tu turno"), `Falta turno del estudiante en ${p.id}`);
  }
}

assert.equal(sim.formatSeconds(125), "02:05");
assert.equal(sim.formatSeconds(0), "00:00");
console.log("✅ test-speaking-sim OK (A1-C2 verificados)");
