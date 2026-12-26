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

  const shellSet = new Set(["./", "index.html", "js/seo-redirect.js", "data/glossary.json", "assets/python-logo.png", "assets/icon-192.png", "assets/icon-512.png", "assets/icon-512-maskable.png"]);
  const fontsDir = path.join(ROOT, "assets/fonts");
  shellSet.add("assets/sidebar-icons.svg");
  if (fs.existsSync(fontsDir)) {
    for (const f of fs.readdirSync(fontsDir).sort()) {
      if (f.endsWith(".woff2")) shellSet.add(`assets/fonts/${f}`);
    }
  }

  const englishSet = new Set();
  const inglesDir = path.join(ROOT, "ingles");
  const INGLES_EXTS = new Set([".html", ".css", ".js", ".mjs", ".json", ".woff2", ".wasm", ".mp3", ".ogg", ".wav", ".svg"]);
  function walkIngles(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (entry.name.startsWith(".") || entry.name === "tools" || entry.name === "node_modules" || entry.name === "audio") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walkIngles(full);
      } else if (entry.isFile() && INGLES_EXTS.has(path.extname(entry.name).toLowerCase())) {
        const rel = path.relative(ROOT, full).split(path.sep).join("/");
        englishSet.add(rel);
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
    if (ref.startsWith("ingles/")) englishSet.add(ref);
    else shellSet.add(ref);
  }

  const mathAssets = fs.readdirSync(path.join(ROOT, "js"))
    .filter((file) => /^optimizacion-.*\.js$/.test(file))
    .sort()
    .map((file) => `js/${file}`);

  shellSet.add("blood/optimizacion/kernels.mjs");
  shellSet.add("assets/optimizacion-blood.wasm");
  shellSet.add("optimizacion/semiplano.svg");
  shellSet.add("optimizacion/data/encargos.json");
  shellSet.add("optimizacion/data/caso-telematico.json");
  shellSet.add("js/tel335-route.js");
  shellSet.add("tel335/data/catalog.json");
  mathAssets.push("optimizacion/semiplano.svg", "optimizacion/data/encargos.json", "optimizacion/data/caso-telematico.json", "js/tel335-route.js", "tel335/data/catalog.json");

  const assetHashes = manifest.assetHashes || {};
  for (const id of manifest.certamenModules || []) {
    const file = `data/certamenes/${id}.js`;
    shellSet.add(file);
  }
  const dataList = Object.keys(assetHashes)
    .sort()
    .map((rel) => `${rel}?v=${assetHashes[rel]}`);

  const shellList = [...shellSet].sort();
  const englishList = [...englishSet].sort();

  // Renueva la caché si cambia el Service Worker o el worker Python cargado sin ?v.
  const versionDigest = crypto
    .createHash("sha256")
    .update(JSON.stringify({ shellList, englishList, dataList, extraHashSalt }))
    .update(indexHtml)
    .update(JSON.stringify(mathAssets.map((asset) => fs.readFileSync(path.join(ROOT, asset), "utf8").replace(/\r\n/g, "\n"))))
    .update(fs.readFileSync(path.join(ROOT, "assets/sidebar-icons.svg"), "utf8").replace(/\r\n/g, "\n"))
    .update(fs.readFileSync(path.join(ROOT, "blood/optimizacion/kernels.mjs"), "utf8").replace(/\r\n/g, "\n"))
    .update(fs.readFileSync(path.join(ROOT, "assets/optimizacion-blood.wasm")))
    .update(JSON.stringify((manifest.certamenModules || []).map(id =>
      fs.readFileSync(path.join(ROOT, "data/certamenes", `${id}.js`), "utf8"))))
    .update(fs.readFileSync(path.join(ROOT, "js/pyodide.worker.js")))
    .update(fs.readFileSync(path.join(ROOT, "ingles/js/speaking-engine.js")))
    .update(fs.readFileSync(path.join(ROOT, "ingles/js/speaking-score.js"), "utf8").replace(/\r\n/g, "\n"))
    .update(fs.readFileSync(path.join(ROOT, "ingles/js/speaking-blood.mjs"), "utf8").replace(/\r\n/g, "\n"))
    .update(fs.readFileSync(path.join(ROOT, "ingles/assets/speaking-blood.wasm")))
    .update(fs.readFileSync(path.join(ROOT, "ingles/data/speaking-dictionary.json")))
    .update(fs.readFileSync(path.join(ROOT, "ingles/css/speaking.css")))
    .update(fs.readFileSync(path.join(ROOT, "ingles/css/anki.css")))
    .update(fs.readFileSync(path.join(ROOT, "ingles/js/anki-ui.js")))
    .update(fs.readFileSync(path.join(ROOT, "ingles/js/anki-scheduler.js"), "utf8").replace(/\r\n/g, "\n"))
    .update(fs.readFileSync(path.join(ROOT, "ingles/js/anki-blood.mjs"), "utf8").replace(/\r\n/g, "\n"))
    .update(fs.readFileSync(path.join(ROOT, "ingles/assets/anki-blood.wasm")))
    .update(JSON.stringify(["lectura.css", "lectura-inline.css", "reading-closing.css", "listening.css"].map(file =>
      fs.readFileSync(path.join(ROOT, "ingles/css", file), "utf8"))))
    .update(renderSwSource({ cacheVersion: "", precacheShell: [], offlineEnglishAssets: [], offlineDataAssets: [] }))
    .digest("hex")
    .slice(0, 10);

  return {
    cacheVersion: versionDigest,
    precacheShell: shellList,
    offlineEnglishAssets: englishList,
    offlineDataAssets: dataList,
  };
}

export function renderSwSource(payload) {
  return `/* Service Worker generado automáticamente por tools/build-sw.mjs. No editar a mano. */
const CACHE_VERSION = ${JSON.stringify(payload.cacheVersion)};
const SHELL_CACHE = "pybook-shell-" + CACHE_VERSION;
const DATA_CACHE = "pybook-data-" + CACHE_VERSION;
const ENGLISH_CACHE = "pybook-ingles";
const ENGLISH_AUDIO_CACHE = "pybook-ingles-audio";
const PYODIDE_CACHE = "pybook-pyodide-v0.26.4";

const CRITICAL_SHELL = new Set(["index.html", "app.js", "data/manifest.js", "styles.css"]);
const SHELL_PENDING = new URL(".sw-shell-pending", self.registration.scope).href;
const PRECACHE_SHELL = ${JSON.stringify(payload.precacheShell, null, 2)};

const OFFLINE_ENGLISH_ASSETS = ${JSON.stringify(payload.offlineEnglishAssets, null, 2)};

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

async function forEachAsset(urls, visit) {
  let next = 0;
  const download = async () => {
    while (next < urls.length) await visit(urls[next++]);
  };
  await Promise.all(Array.from({ length: Math.min(6, urls.length) }, download));
}

async function precacheShell(cache, urls) {
  const failed = [];
  await forEachAsset(urls, async (url) => {
    if (await cache.match(url)) return;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await fetch(url, { cache: "no-cache" });
        if (await safeCachePut(cache, url, response)) return;
      } catch {
        // Fallos de red y escrituras fallidas comparten el mismo presupuesto de reintentos.
      }
      if (attempt === 1) await new Promise((resolve) => setTimeout(resolve, 250));
    }
    failed.push(url);
  });
  return failed.sort();
}

async function readShellPending(cache) {
  const entry = await cache.match(SHELL_PENDING);
  return entry ? entry.json() : [];
}

async function writeShellPending(cache, failed) {
  if (failed.length) {
    await cache.put(SHELL_PENDING, new Response(JSON.stringify(failed), {
      headers: { "Content-Type": "application/json" },
    }));
  } else {
    await cache.delete(SHELL_PENDING);
  }
}

async function reportShellStatus(failed, { critical = false, client } = {}) {
  const clients = client ? [client] : await self.clients.matchAll({ includeUncontrolled: true });
  for (const target of clients) target.postMessage({ type: "SHELL_CACHE_STATUS", failed, critical });
}

async function retryPendingShell(cache, pending) {
  if (!pending.length) return [];
  const failed = await precacheShell(cache, pending);
  if (failed.length) console.warn("[SW] Recursos del shell pendientes:", failed);
  await writeShellPending(cache, failed);
  return failed;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const failed = await precacheShell(cache, PRECACHE_SHELL);
    if (!failed.length) return;
    console.warn("[SW] Recursos del shell que no se pudieron guardar:", failed);
    const critical = failed.filter((url) => CRITICAL_SHELL.has(url.split("?")[0]));
    if (critical.length) {
      await caches.delete(SHELL_CACHE);
      await reportShellStatus(failed, { critical: true });
      throw new Error("Precache crítico fallido: " + critical.join(", "));
    }
    await writeShellPending(cache, failed);
  })());
});

function isEnglishUrl(url) {
  return url.href.startsWith(new URL("ingles/", self.registration.scope).href);
}

function isEnglishAudioUrl(url) {
  return url.href.startsWith(new URL("ingles/audio/", self.registration.scope).href);
}

async function preserveEnglishCache(cacheNames) {
  for (const name of cacheNames) {
    if (!name.startsWith("pybook-shell-") && !name.startsWith("pybook-data-")) continue;
    const previous = await caches.open(name);
    for (const request of await previous.keys()) {
      if (!isEnglishUrl(new URL(request.url))) continue;
      const english = await caches.open(ENGLISH_CACHE);
      if (!(await english.match(request))) {
        await safeCachePut(english, request, await previous.match(request));
      }
    }
  }
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const keep = new Set([SHELL_CACHE, DATA_CACHE, ENGLISH_CACHE, ENGLISH_AUDIO_CACHE, PYODIDE_CACHE]);
      await preserveEnglishCache(keys.filter((key) => !keep.has(key)));
      await Promise.all(
        keys.map((k) => (k.startsWith("pybook-") && !keep.has(k) ? caches.delete(k) : Promise.resolve()))
      );
      const shell = await caches.open(SHELL_CACHE);
      const failed = await retryPendingShell(shell, await readShellPending(shell));
      await self.clients.claim();
      await reportShellStatus(failed);
    })()
  );
});

async function cacheAssets(cacheName, urls, onAsset = () => {}) {
  const cache = await caches.open(cacheName);
  let failed = 0;
  await forEachAsset(urls, async (url) => {
    let ok = false;
    try {
      ok = Boolean(await cache.match(url)) || await safeCachePut(cache, url, await fetch(url));
    } catch {
      // Los recursos faltantes se pueden reintentar en la siguiente descarga.
    }
    if (!ok) failed++;
    onAsset(ok);
  });
  return failed;
}

let englishDownload;
function cacheEnglishBundle() {
  if (!englishDownload) {
    englishDownload = cacheAssets(ENGLISH_CACHE, OFFLINE_ENGLISH_ASSETS)
      .finally(() => { englishDownload = null; });
  }
  return englishDownload;
}

async function cacheOfflineBundle() {
  const shell = await caches.open(SHELL_CACHE);
  const pending = await readShellPending(shell);
  const total = pending.length + OFFLINE_DATA_ASSETS.length + OFFLINE_ENGLISH_ASSETS.length;
  const clients = await self.clients.matchAll({ includeUncontrolled: true });
  let done = 0;
  let failed = 0;
  const notify = (finished) => {
    for (const client of clients) client.postMessage({ type: "OFFLINE_PROGRESS", done, total, failed, finished });
  };
  notify(false);
  if (pending.length) {
    const stillPending = await retryPendingShell(shell, pending);
    failed += stillPending.length;
    done += pending.length;
    await reportShellStatus(stillPending);
  }
  await cacheAssets(DATA_CACHE, OFFLINE_DATA_ASSETS, (ok) => {
    done++;
    if (!ok) failed++;
    if (done % 5 === 0 || done === pending.length + OFFLINE_DATA_ASSETS.length) notify(false);
  });
  failed += await cacheEnglishBundle();
  done = total;
  notify(true);
}

self.addEventListener("message", (event) => {
  switch (event.data?.type) {
    case "SKIP_WAITING":
      self.skipWaiting();
      break;
    case "GET_SHELL_CACHE_STATUS":
      event.waitUntil((async () => {
        const shell = await caches.open(SHELL_CACHE);
        await reportShellStatus(await readShellPending(shell), { client: event.source });
      })());
      break;
    case "CACHE_ENGLISH_BUNDLE":
      event.waitUntil(cacheEnglishBundle());
      break;
    case "CACHE_OFFLINE_BUNDLE":
      event.waitUntil(cacheOfflineBundle());
      break;
    case "CACHE_ANKI_DECK":
      event.waitUntil((async () => {
        const rawUrls = Array.isArray(event.data?.urls) ? event.data.urls : [];
        const safeUrls = [];
        for (const u of rawUrls) {
          try {
            const parsed = new URL(String(u), self.registration.scope);
            if (parsed.origin === self.location.origin && isEnglishUrl(parsed)) {
              safeUrls.push(parsed.href);
            }
          } catch {
            // Ignora URLs inválidas
          }
        }
        if (safeUrls.length > 0) {
          await cacheAssets(ENGLISH_CACHE, safeUrls);
        }
      })());
      break;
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

  const english = sameOrigin && isEnglishUrl(url);
  if (english && (req.mode === "navigate" || url.pathname.endsWith(".html"))) {
    event.waitUntil(cacheEnglishBundle());
  }

  // Navegación HTML: red primero, respaldo offline en caché
  if (req.mode === "navigate" && sameOrigin) {
    event.respondWith(
      (async () => {
        try {
          const networkRes = await fetch(req);
          const cache = await caches.open(english ? ENGLISH_CACHE : SHELL_CACHE);
          await safeCachePut(cache, req, networkRes.clone());
          return networkRes;
        } catch {
          const cached = (await caches.match(req)) ||
            (url.search && await caches.match(req, { ignoreSearch: true })) ||
            (english && url.pathname.endsWith("/") && await caches.match(new URL(url.pathname + "index.html", url).href)) ||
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
        try {
          const networkRes = await fetch(req);
          await safeCachePut(cache, req, networkRes.clone());
          return networkRes;
        } catch {
          return new Response("", { status: 503, statusText: "Offline" });
        }
      })()
    );
    return;
  }

  if (isEnglishAudioUrl(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(ENGLISH_AUDIO_CACHE);
      const cached = await cache.match(req);
      if (cached) return cached;
      try {
        const response = await fetch(req);
        if (response.ok) await safeCachePut(cache, req, response.clone());
        return response;
      } catch {
        return new Response("Audio no disponible sin conexión", { status: 503 });
      }
    })());
    return;
  }

  if (english) {
    event.respondWith((async () => {
      const cache = await caches.open(ENGLISH_CACHE);
      try {
        const response = await fetch(req);
        await safeCachePut(cache, req, response.clone());
        if (response.ok) return response;
        return (await cache.match(req)) || response;
      } catch {
        return (await cache.match(req)) || new Response("Sin conexión", { status: 503 });
      }
    })());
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
      try {
        const networkRes = await fetch(req);
        const cache = await caches.open(SHELL_CACHE);
        await safeCachePut(cache, req, networkRes.clone());
        return networkRes;
      } catch {
        return new Response("", { status: 503, statusText: "Offline" });
      }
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
    `✅ sw.js generado (v=${res.payload.cacheVersion}, shell=${res.payload.precacheShell.length} archivos, inglés opcional=${res.payload.offlineEnglishAssets.length} archivos, data=${res.payload.offlineDataAssets.length} archivos).`
  );
}
