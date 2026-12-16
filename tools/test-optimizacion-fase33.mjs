import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const sandbox = { window: {} };
vm.runInNewContext(readFileSync(new URL("../js/optimizacion-metricas.js", import.meta.url), "utf8"), sandbox);
const { summarize } = sandbox.window.PyBook.optMetrics;
const questions = [{ id: "P1", puntaje: 25 }, { id: "P2", puntaje: 25 }];
assert.equal(summarize([], questions)[0].difficulty, null);
assert.equal(summarize([{ scores: [25, 0] }], questions)[0].discrimination, null);
const samples = Array.from({ length: 10 }, (_, i) => ({ scores: i < 5 ? [25, 0] : [0, 25] }));
const flagged = summarize(samples, questions)[0];
assert.equal(flagged.n, 10);
assert.equal(flagged.difficulty, 0.5);
assert.equal(flagged.discrimination, -1);
assert.equal(flagged.review, true);
console.log("Dificultad, discriminación corregida y tamaño mínimo de muestra verificados.");
