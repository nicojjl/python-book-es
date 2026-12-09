#!/usr/bin/env node
/**
 * Genera sw.js en la raíz a partir de index.html, data/manifest.js y hashes de stamp-assets.
 * Uso: node tools/build-sw.mjs
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function computeSwPayload({ extraHashSalt = "" } = {}) {
  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const manifestPath = path.join(ROOT, "data/manifest.js");
  const sb = { window: {} };
  sb.window = sb;
  vm.runInNewContext(fs.readFileSync(manifestPath, "utf8"), sb);
  const manifest = JSON.parse(JSON.stringify(sb.BOOK_MANIFEST));

  const shellSet = new Set(["./", "index.html", "assets/python-logo.png", "assets/icon-192.png", "assets/icon-512.png"]);
  const fontsDir = path.join(ROOT, "assets/fonts");
  if (fs.existsSync(fontsDir)) {
    for (const f of fs.readdirSync(fontsDir).sort()) {
      if (f.endsWith(".woff2")) shellSet.add(`assets/fonts/${f}`);
    }
  }

  const inglesDir = path.join(ROOT, "ingles");
  const INGLES_EXTS = new Set([".html", ".css", ".js", ".json"]);
  function walkIngles(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (entry.name.startsWith(".") || entry.name === "tools" || entry.name === "node_modules") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walkIngles(full);
      } else if (entry.isFile() && INGLES_EXTS.has(path.extname(entry.name).toLowerCase())) {
        const rel = path.relative(ROOT, full).split(path.sep).join("/");
        shellSet.add(rel);
      }
    }
  }
  if (fs.existsSync(inglesDir)) {
    walkIngles(inglesDir);
  }

  const linkMatches = [...indexHtml.matchAll(/<link\b[^>]*\bhref="([^"]+)"/gi)].map((m) => m[1]);
  const scriptMatches = [...indexHtml.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/gi)].map((m) => m[1]);

  for (const ref of [...linkMatches, ...scriptMatches]) {
    if (/^(https?:)?\/\/|^data:/i.test(ref)) continue;
    if (ref.split("?")[0] === "sw.js") continue;
    shellSet.add(ref);
  }

  const assetHashes = manifest.assetHashes || {};
  const dataList = Object.keys(assetHashes)
    .sort()
    .map((rel) => `${rel}?v=${assetHashes[rel]}`);

  const shellList = [...shellSet].sort();

  // Renueva la caché también cuando cambia la estrategia del worker.
  const versionDigest = crypto
    .createHash("sha256")
    .update(JSON.stringify({ shellList, dataList, extraHashSalt }))
    .update(renderSwSource({ cacheVersion: "", precacheShell: [], offlineDataAssets: [] }))
    .digest("hex")
    .slice(0, 10);

  return {
    cacheVersion: versionDigest,
    precacheShell: shellList,
    offlineDataAssets: dataList,
  };
}

export function renderSwSource(payload) {
  return `/* Service Worker generado automáticamente por tools/build-sw.mjs. No editar a mano. */
const CACHE_VERSION = ${JSON.stringify(payload.cacheVersion)};
const SHELL_CACHE = "pybook-shell-" + CACHE_VERSION;
const DATA_CACHE = "pybook-data-" + CACHE_VERSION;
const PYODIDE_CACHE = "pybook-pyodide-v0.26.4";

const PRECACHE_SHELL = ${JSON.stringify(payload.precacheShell, null, 2)};

const OFFLINE_DATA_ASSETS = ${JSON.stringify(payload.offlineDataAssets, null, 2)};

async function safeCachePut(cache, req, res) {
  if (!res || (!res.ok && res.type !== "opaque")) return false;
  try {
    await cache.put(req, res);
    return true;
  } catch (err) {
    // Cuota llena o almacenamiento restringido: no romper la aplicación
    return false;
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      for (const url of PRECACHE_SHELL) {
        try {
          const res = await fetch(url, { cache: "no-cache" });
          await safeCachePut(cache, url, res);
        } catch {
          // Ignorar fallo individual para no abortar la instalación
        }
      }
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const keep = new Set([SHELL_CACHE, DATA_CACHE, PYODIDE_CACHE]);
      await Promise.all(
        keys.map((k) => (k.startsWith("pybook-") && !keep.has(k) ? caches.delete(k) : Promise.resolve()))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
    return;
  }
  if (data.type === "CACHE_OFFLINE_BUNDLE") {
    event.waitUntil(
      (async () => {
        const cache = await caches.open(DATA_CACHE);
        const total = OFFLINE_DATA_ASSETS.length;
        let done = 0;
        let failed = 0;
        const notify = async (finished = false) => {
          const clients = await self.clients.matchAll({ includeUncontrolled: true });
          for (const client of clients) {
            client.postMessage({
              type: "OFFLINE_PROGRESS",
              done,
              total,
              failed,
              finished,
            });
          }
        };
        await notify(false);
        for (const url of OFFLINE_DATA_ASSETS) {
          try {
            const existing = await cache.match(url);
            if (!existing) {
              const res = await fetch(url);
              const ok = await safeCachePut(cache, url, res);
              if (!ok) failed++;
            }
          } catch {
            failed++;
          }
          done++;
          if (done % 5 === 0 || done === total) {
            await notify(done === total);
          }
        }
      })()
    );
  }
});

function isPyodideCdn(url) {
  return url.origin === "https://cdn.jsdelivr.net" && url.pathname.startsWith("/pyodide/");
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (!req || req.method !== "GET") return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const pyodideCdn = isPyodideCdn(url);

  // No interceptar otros orígenes no relacionados
  if (!sameOrigin && !pyodideCdn) return;

  // Navegación HTML: red primero, respaldo offline en caché
  if (req.mode === "navigate" && sameOrigin) {
    event.respondWith(
      (async () => {
        try {
          const networkRes = await fetch(req);
          const cache = await caches.open(SHELL_CACHE);
          await safeCachePut(cache, req, networkRes.clone());
          return networkRes;
        } catch {
          const cached = (await caches.match(req)) ||
            (url.search && await caches.match(req, { ignoreSearch: true })) ||
            (await caches.match("index.html")) || (await caches.match("./"));
          return cached || new Response("Sin conexión", { status: 503, statusText: "Offline" });
        }
      })()
    );
    return;
  }

  // Pyodide y sus paquetes: cache-first
  if (pyodideCdn) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(PYODIDE_CACHE);
        const cached = await cache.match(req);
        if (cached) return cached;
        const networkRes = await fetch(req);
        await safeCachePut(cache, req, networkRes.clone());
        return networkRes;
      })()
    );
    return;
  }

  // Módulos de datos e índice de búsqueda: stale-while-revalidate
  if (sameOrigin && url.pathname.includes("/data/") && !url.pathname.endsWith("/data/manifest.js")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(DATA_CACHE);
        const cached = await cache.match(req);
        const networkPromise = fetch(req)
          .then(async (res) => {
            await safeCachePut(cache, req, res.clone());
            return res;
          })
          .catch(() => null);
        if (cached) return cached;
        const net = await networkPromise;
        return net || new Response("", { status: 503, statusText: "Offline" });
      })()
    );
    return;
  }

  // Esqueleto (CSS, JS, manifest.js, assets): cache-first
  event.respondWith(
    (async () => {
      const cached = await caches.match(req);
      if (cached) return cached;
      const networkRes = await fetch(req);
      const cache = await caches.open(SHELL_CACHE);
      await safeCachePut(cache, req, networkRes.clone());
      return networkRes;
    })()
  );
});
`;
}

export function buildSw({ write = true } = {}) {
  const payload = computeSwPayload();
  const source = renderSwSource(payload);
  const outPath = path.join(ROOT, "sw.js");
  if (write) {
    fs.writeFileSync(outPath, source, "utf8");
  }
  return { payload, source, outPath };
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const res = buildSw({ write: true });
  console.log(
    `✅ sw.js generado (v=${res.payload.cacheVersion}, shell=${res.payload.precacheShell.length} archivos, data=${res.payload.offlineDataAssets.length} archivos).`
  );
}
