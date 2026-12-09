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

// 1. Validar que todo lo listado en PRECACHE_SHELL y OFFLINE_DATA_ASSETS existe en disco y no incluye sw.js
for (const ref of payload.precacheShell) {
  const clean = ref.split("?")[0];
  assert.notEqual(clean, "sw.js", "PRECACHE_SHELL nunca debe incluir sw.js");
  const target = clean === "./" ? "index.html" : clean;
  assert.ok(fs.existsSync(path.join(ROOT, target)), `Archivo faltante en PRECACHE_SHELL: ${target}`);
}

for (const ref of payload.offlineDataAssets) {
  const clean = ref.split("?")[0];
  assert.ok(fs.existsSync(path.join(ROOT, clean)), `Archivo faltante en OFFLINE_DATA_ASSETS: ${clean}`);
}

// 2. Verificar que CACHE_VERSION cambia si cambia un asset
const mutated = computeSwPayload({ extraHashSalt: "asset-changed" });
assert.notEqual(payload.cacheVersion, mutated.cacheVersion, "CACHE_VERSION debe cambiar al cambiar un asset");

// 3. Simular eventos fetch sobre sw.js: no intercepta POST ni orígenes no relacionados
const listeners = {};
const scope = "https://nicojjl.github.io/python-book-es/";
const cacheKey = (req) => new URL(typeof req === "string" ? req : req.url, scope).href;
const shell = new Map();
const cache = {
  async match(req, { ignoreSearch = false } = {}) {
    const key = cacheKey(req);
    if (!ignoreSearch) return shell.get(key);
    return [...shell].find(([url]) => url.split("?")[0] === key.split("?")[0])?.[1];
  },
  async put(req, res) {
    shell.set(cacheKey(req), res);
  },
};
let online = true;
const swSandbox = {
  self: null,
  caches: {
    open: async () => cache,
    match: cache.match,
    keys: async () => [],
    delete: async () => true,
  },
  URL,
  Response,
  async fetch(req) {
    if (!online) throw new TypeError("Sin conexión");
    return new Response(new URL(req.url).pathname);
  },
};
swSandbox.self = {
  location: { origin: "https://nicojjl.github.io" },
  addEventListener(type, fn) {
    listeners[type] = fn;
  },
  clients: { claim: async () => {}, matchAll: async () => [] },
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

// 4. Las navegaciones conservan su URL y priorizan el precaché de la página.
function navigate(relativeUrl) {
  let result;
  listeners.fetch({
    request: { method: "GET", mode: "navigate", url: new URL(relativeUrl, scope).href },
    respondWith(value) {
      result = value;
    },
  });
  assert.ok(result, "La navegación debe ser interceptada");
  return result;
}

await cache.put("index.html", new Response("LibroInteractivo"));
const precachedLesson = "ingles/a1/u2-l1.html";
assert.ok(payload.precacheShell.includes(precachedLesson));
await cache.put(precachedLesson, new Response("Lección precacheada"));

const visitedPages = ["ingles/index.html", "lecciones/m1-leccion-1.html"];
for (const page of visitedPages) {
  const expected = new URL(page, scope).pathname;
  assert.equal(await (await navigate(page)).text(), expected);
  assert.equal(await (await cache.match(page)).clone().text(), expected, "Se guarda bajo la URL visitada");
  assert.equal(await (await cache.match("index.html")).clone().text(), "LibroInteractivo", "La portada no se sobrescribe");
}

online = false;
assert.equal(await (await navigate(precachedLesson + "?v=prueba")).text(), "Lección precacheada");
assert.equal(await (await navigate(visitedPages[0])).text(), new URL(visitedPages[0], scope).pathname);
assert.equal(await (await navigate("./")).text(), "LibroInteractivo");

console.log(
  `✅ test:sw OK (shell=${payload.precacheShell.length}, data=${payload.offlineDataAssets.length}, fetch y navegación offline verificados).`
);
