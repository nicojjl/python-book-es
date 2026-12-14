#!/usr/bin/env node
/**
 * Verifica que sw.js esté sincronizado, que todo el precaché exista en disco,
 * que sw.js no se incluya a sí mismo, que CACHE_VERSION cambie al cambiar un asset,
 * y que fetch no intercepte peticiones no-GET ni de orígenes no relacionados.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { computeSwPayload, renderSwSource } from "./build-sw.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const swPath = path.join(ROOT, "sw.js");

assert.ok(fs.existsSync(swPath), "Falta sw.js en la raíz (ejecuta npm run build:sw)");
const committedSw = fs.readFileSync(swPath, "utf8");
const payload = computeSwPayload();
assert.equal(committedSw, renderSwSource(payload), "sw.js está desactualizado; ejecuta npm run build");

// 1. Validar que los tres grupos existan y que la instalación tenga un presupuesto.
const shellBytes = payload.precacheShell.reduce((total, ref) => {
  const clean = ref.split("?")[0];
  assert.notEqual(clean, "sw.js", "PRECACHE_SHELL nunca debe incluir sw.js");
  assert.ok(!clean.startsWith("ingles/"), "Inglés se descarga bajo demanda");
  return total + fs.statSync(path.join(ROOT, clean === "./" ? "index.html" : clean)).size;
}, 0);
assert.ok(shellBytes < 1_500_000, `El shell pesa ${shellBytes} bytes y excede 1,5 MB`);
for (const ref of [...payload.offlineDataAssets, ...payload.offlineEnglishAssets]) {
  assert.ok(fs.existsSync(path.join(ROOT, ref.split("?")[0])), `Recurso offline faltante: ${ref}`);
}
assert.ok(payload.offlineEnglishAssets.every((ref) => ref.startsWith("ingles/")));
assert.ok(!payload.offlineEnglishAssets.some((ref) => ref.startsWith("ingles/audio/")), "Los MP3 de ingles/audio/ deben cargarse bajo demanda, no en precaché");
assert.ok(!payload.offlineDataAssets.some((ref) => ref.startsWith("ingles/")));

// 2. Verificar que CACHE_VERSION cambia si cambia un asset
const mutated = computeSwPayload({ extraHashSalt: "asset-changed" });
assert.notEqual(payload.cacheVersion, mutated.cacheVersion, "CACHE_VERSION debe cambiar al cambiar un asset");

// 3. Simular eventos fetch sobre sw.js: no intercepta POST ni orígenes no relacionados
const listeners = {};
const scope = "https://nicojjl.github.io/python-book-es/";
const cacheKey = (req) => new URL(typeof req === "string" ? req : req.url, scope).href;
const namedCaches = new Map();
async function openCache(name) {
  if (!namedCaches.has(name)) {
    const entries = new Map();
    namedCaches.set(name, {
      async match(req, { ignoreSearch = false } = {}) {
        const key = cacheKey(req);
        const response = !ignoreSearch ? entries.get(key)
          : [...entries].find(([url]) => url.split("?")[0] === key.split("?")[0])?.[1];
        return response?.clone();
      },
      async put(req, res) { entries.set(cacheKey(req), res.clone()); },
      async keys() { return [...entries.keys()].map((url) => ({ url })); },
      async delete(req) { return entries.delete(cacheKey(req)); },
    });
  }
  return namedCaches.get(name);
}
const fetches = [];
const progress = [];
const warnings = [];
const retries = [];
const failedFetches = new Map();
let concurrent = 0;
let peakConcurrent = 0;
let online = true;
const swSandbox = {
  self: null,
  caches: {
    open: openCache,
    async match(req, opts) {
      for (const cache of namedCaches.values()) {
        const match = await cache.match(req, opts);
        if (match) return match;
      }
    },
    keys: async () => [...namedCaches.keys()],
    delete: async (name) => namedCaches.delete(name),
  },
  URL,
  Response,
  console: { warn: (...args) => warnings.push(args) },
  setTimeout(callback, delay) {
    retries.push(delay);
    queueMicrotask(callback);
  },
  async fetch(req) {
    if (!online) throw new TypeError("Sin conexión");
    const url = cacheKey(req);
    fetches.push(url);
    peakConcurrent = Math.max(peakConcurrent, ++concurrent);
    await Promise.resolve();
    concurrent--;
    const fail = failedFetches.get(url);
    if (fail > 0) {
      failedFetches.set(url, fail - 1);
      return new Response("Recurso no disponible", { status: 503 });
    }
    return new Response(new URL(url).pathname);
  },
};
swSandbox.self = {
  location: { origin: "https://nicojjl.github.io" },
  registration: { scope },
  addEventListener(type, fn) { listeners[type] = fn; },
  clients: {
    claim: async () => {},
    matchAll: async () => [{ postMessage: (message) => progress.push(message) }],
  },
  skipWaiting: () => {},
};

vm.runInNewContext(committedSw, swSandbox, { filename: "sw.js" });
assert.equal(typeof listeners.fetch, "function", "sw.js debe registrar listener fetch");

// (a) POST mismo origen -> no llama respondWith
let responded = false;
listeners.fetch({
  request: { method: "POST", url: "https://nicojjl.github.io/python-book-es/api" },
  respondWith() {
    responded = true;
  },
});
assert.equal(responded, false, "sw.js no debe interceptar peticiones POST");

// (b) GET otro origen no relacionado -> no llama respondWith
responded = false;
listeners.fetch({
  request: { method: "GET", url: "https://example.com/tracker.js" },
  respondWith() {
    responded = true;
  },
});
assert.equal(responded, false, "sw.js no debe interceptar orígenes no relacionados");

// (c) GET mismo origen -> sí llama respondWith
responded = false;
let response;
listeners.fetch({
  request: { method: "GET", url: "https://nicojjl.github.io/python-book-es/styles.css" },
  respondWith(result) {
    responded = true;
    response = result;
  },
});
assert.equal(responded, true, "sw.js debe interceptar GET del mismo origen");
await response;

// 4. Instalación ligera, caché bajo demanda, migración y descarga manual.
function lifecycle(type, data) {
  let pending;
  listeners[type]({ data, waitUntil(promise) { pending = promise; } });
  assert.ok(pending, `${type} debe mantener vivo el Service Worker`);
  return pending;
}

function navigate(relativeUrl) {
  let result;
  const background = [];
  listeners.fetch({
    request: { method: "GET", mode: "navigate", url: cacheKey(relativeUrl) },
    waitUntil(value) { background.push(value); },
    respondWith(value) { result = value; },
  });
  assert.ok(result, "La navegación debe ser interceptada");
  return Promise.all([result, ...background]).then(([response]) => response);
}

const transient = payload.precacheShell.find((url) => url.startsWith("assets/icon-192.png"));
failedFetches.set(cacheKey(transient), 1);
await lifecycle("install");
assert.equal(peakConcurrent, 6);
assert.deepEqual(retries, [250]);
assert.equal(fetches.filter((url) => url === cacheKey(transient)).length, 2);
assert.ok(fetches.length >= payload.precacheShell.length);
assert.ok(!fetches.some((url) => url.startsWith(cacheKey("ingles/"))), "La instalación nunca descarga Inglés");
const shell = await openCache("pybook-shell-" + payload.cacheVersion);
await shell.put("index.html", new Response("LibroInteractivo"));
await shell.put("./", new Response("LibroInteractivo"));

const old = await openCache("pybook-shell-anterior");
const oldLesson = "ingles/a1/u2-l1.html";
await old.put(oldLesson, new Response("Lección de una instalación anterior"));
await lifecycle("activate");
assert.equal(namedCaches.has("pybook-shell-anterior"), false);
const englishCache = await openCache("pybook-ingles");
assert.equal(await (await englishCache.match(oldLesson)).text(), "Lección de una instalación anterior");

const visitedPages = ["ingles/index.html", "lecciones/m1-leccion-1.html"];
for (const page of visitedPages) {
  const expected = new URL(page, scope).pathname;
  assert.equal(await (await navigate(page)).text(), expected);
  const cache = page.startsWith("ingles/") ? englishCache : shell;
  assert.equal(await (await cache.match(page)).text(), expected, "Se guarda bajo la URL visitada");
  assert.equal(await (await shell.match("index.html")).text(), "LibroInteractivo", "La portada no se sobrescribe");
}
for (const ref of payload.offlineEnglishAssets) assert.ok(await englishCache.match(ref), ref);

online = false;
assert.equal(await (await navigate(oldLesson + "?v=prueba")).text(), "Lección de una instalación anterior");
assert.equal(await (await navigate(visitedPages[0])).text(), new URL(visitedPages[0], scope).pathname);
assert.equal(await (await navigate("ingles/")).text(), new URL("ingles/index.html", scope).pathname);
assert.equal(await (await navigate("./")).text(), "LibroInteractivo");

online = true;
namedCaches.delete("pybook-ingles");
await lifecycle("message", { type: "CACHE_ENGLISH_BUNDLE" });
const routeBundle = await openCache("pybook-ingles");
for (const ref of payload.offlineEnglishAssets) assert.ok(await routeBundle.match(ref), ref);
namedCaches.delete("pybook-ingles");
await lifecycle("message", { type: "CACHE_OFFLINE_BUNDLE" });
const all = progress.at(-1);
assert.equal(all.finished, true);
assert.equal(all.failed, 0);
assert.equal(all.done, payload.offlineEnglishAssets.length + payload.offlineDataAssets.length);
assert.equal(all.total, all.done);
online = false;
assert.equal(await (await navigate(oldLesson)).text(), new URL(oldLesson, scope).pathname);

// 5. Los fallos críticos impiden instalar; los opcionales persisten para reparación.
online = true;
const shellName = "pybook-shell-" + payload.cacheVersion;
const pendingKey = ".sw-shell-pending";
const critical = payload.precacheShell.filter((url) => [
  "index.html", "app.js", "data/manifest.js", "styles.css",
].includes(url.split("?")[0]));
assert.equal(critical.length, 4);
for (const url of critical) {
  namedCaches.delete(shellName);
  failedFetches.set(cacheKey(url), 2);
  const before = fetches.length;
  await assert.rejects(lifecycle("install"), /Precache crítico fallido/);
  assert.equal(fetches.slice(before).filter((value) => value === cacheKey(url)).length, 2);
  assert.equal(namedCaches.has(shellName), false, "Se descarta la caché de la instalación rechazada");
  assert.equal(progress.at(-1).type, "SHELL_CACHE_STATUS");
  assert.equal(progress.at(-1).critical, true);
  assert.deepEqual([...progress.at(-1).failed], [url]);
  assert.ok(warnings.at(-1)[1].includes(url));
}

failedFetches.set(cacheKey(transient), 4);
await lifecycle("install");
const partial = await openCache(shellName);
assert.deepEqual(await (await partial.match(pendingKey)).json(), [transient]);
await lifecycle("activate");
assert.deepEqual(await (await partial.match(pendingKey)).json(), [transient]);
assert.equal(progress.at(-1).critical, false);
assert.deepEqual([...progress.at(-1).failed], [transient]);
await lifecycle("message", { type: "GET_SHELL_CACHE_STATUS" });
assert.deepEqual([...progress.at(-1).failed], [transient]);
await lifecycle("activate");
assert.equal(await partial.match(pendingKey), undefined);
assert.ok(await partial.match(transient));
assert.deepEqual([...progress.at(-1).failed], []);

console.log(
  `✅ test:sw OK (shell=${payload.precacheShell.length}, ${shellBytes} bytes, inglés opcional=${payload.offlineEnglishAssets.length}, data=${payload.offlineDataAssets.length}).`
);
