import { performance } from "node:perf_hooks";
import fs from "node:fs";
import { createOptimizationKernels } from "../blood/optimizacion/kernels.mjs";

const binary = fs.readFileSync(new URL("../assets/optimizacion-blood.wasm", import.meta.url));
const { instance } = await WebAssembly.instantiate(binary);
const kernels = createOptimizationKernels(instance);
const width = 20, height = 100, iterations = 10000;
const rows = Array.from({ length: height }, (_, i) => Array.from({ length: width }, (_, j) => i - j));
const point = Array.from({ length: width }, (_, j) => j);
const implementations = {
  JavaScript: () => rows.map(row => row.reduce((sum, value, j) => sum + value * point[j], 0)),
  Blood: () => kernels.matrixProducts(rows, point),
};
for (const [name, run] of Object.entries(implementations)) {
  for (let i = 0; i < 1000; i++) run();
  const times = [];
  for (let trial = 0; trial < 5; trial++) {
    const start = performance.now();
    for (let i = 0; i < iterations; i++) run();
    times.push(performance.now() - start);
  }
  times.sort((a, b) => a - b);
  console.log(name, times[2].toFixed(2), "ms (mediana; incluye copia de datos)");
}
console.log("WASM:", binary.byteLength, "bytes");

const { createSpeakingKernel } = await import("../ingles/js/speaking-blood.mjs");
const { default: speaking } = await import("../ingles/js/speaking-score.js");
const speakingBinary = fs.readFileSync(new URL("../ingles/assets/speaking-blood.wasm", import.meta.url));
const { instance: speakingInstance } = await WebAssembly.instantiate(speakingBinary);
const distance = createSpeakingKernel(speakingInstance);
const words = ["although", "thought", "thoughtful", "through", "throughout", "international", "interpretation", "interpreter"];
for (const [name, run] of [["JavaScript Speaking", speaking.editDistance], ["Blood Speaking", distance]]) {
  const batch = () => {
    for (const a of words) for (const b of words) run(a, b);
  };
  for (let i = 0; i < 100; i++) batch();
  const times = [];
  for (let trial = 0; trial < 5; trial++) {
    const start = performance.now();
    for (let i = 0; i < 1000; i++) batch();
    times.push(performance.now() - start);
  }
  times.sort((a, b) => a - b);
  console.log(name, times[2].toFixed(2), "ms (64.000 comparaciones, mediana)");
}
console.log("WASM Speaking:", speakingBinary.length, "bytes");

const { gunzipSync } = await import("node:zlib");
const { normalizeSearchText, prepareSearchIndex } = await import("../js/search.worker.mjs");
const { createSearchKernel } = await import("../blood/buscador/kernels.mjs");
const searchBinary = fs.readFileSync(new URL("../assets/search-blood.wasm", import.meta.url));
const { instance: searchInstance } = await WebAssembly.instantiate(searchBinary);
const packedIndex = JSON.parse(fs.readFileSync(new URL("../data/search-index.json", import.meta.url)));
const index = prepareSearchIndex(JSON.parse(gunzipSync(Buffer.from(packedIndex.gzip, "base64"))));
const prepareStart = performance.now();
const search = createSearchKernel(searchInstance, index);
console.log("Blood buscador preparación:", (performance.now() - prepareStart).toFixed(2), "ms");
const queries = ["python", "lista", "optimización", "the", "gramática", "simplex", "xxxxxxx", "matriz", "error", "transporte", "a", "é", "😀"].map(normalizeSearchText);
const baseline = q => index.map(row => row.titleKey.includes(q) ? 0
  : row.headingKeys.some(heading => heading.includes(q)) ? 1
  : row.bodyKey.includes(q) ? 2 : 3);
for (const [name, run] of [["JavaScript buscador", baseline], ["Blood buscador", search]]) {
  for (let i = 0; i < 50; i++) run(queries[i % queries.length]);
  const times = [];
  for (let trial = 0; trial < 5; trial++) {
    const start = performance.now();
    for (let i = 0; i < 130; i++) run(queries[i % queries.length]);
    times.push((performance.now() - start) / 130);
  }
  times.sort((a, b) => a - b);
  console.log(name, times[2].toFixed(3), "ms por consulta de ranking");
}
console.log("WASM buscador:", searchBinary.length, "bytes");

const { createAnkiKernel } = await import("../ingles/js/anki-blood.mjs");
const { default: scheduler } = await import("../ingles/js/anki-scheduler.js");
const ankiBinary = fs.readFileSync(new URL("../ingles/assets/anki-blood.wasm", import.meta.url));
const { instance: ankiInstance } = await WebAssembly.instantiate(ankiBinary);
const pick = createAnkiKernel(ankiInstance);
const now = Date.UTC(2026, 11, 23, 12);
for (const count of [100, 850]) {
  const cards = Array.from({ length: count }, (_, id) => ({ id: String(id), deckId: "a" }));
  const states = new Map(cards.map((card, i) => [card.id, { state: i % 3 ? "learning" : "review", due: now - (i * 13) % 777 }]));
  for (const [name, kernel] of [["JavaScript Anki", undefined], ["Blood Anki", pick]]) {
    scheduler.setPickKernel(kernel);
    const run = () => scheduler.pickNextCard(cards, states, null, { newPerDay: 100, reviewPerDay: 100 }, now);
    for (let i = 0; i < 100; i++) run();
    const times = [];
    for (let trial = 0; trial < 5; trial++) {
      const start = performance.now();
      for (let i = 0; i < 1000; i++) run();
      times.push(performance.now() - start);
    }
    times.sort((a, b) => a - b);
    console.log(name, count, "tarjetas:", times[2].toFixed(2), "ms por 1000 selecciones");
  }
}
scheduler.setPickKernel(undefined);
