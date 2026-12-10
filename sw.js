/* Service Worker generado automáticamente por tools/build-sw.mjs. No editar a mano. */
const CACHE_VERSION = "6a84f23e62";
const SHELL_CACHE = "pybook-shell-" + CACHE_VERSION;
const DATA_CACHE = "pybook-data-" + CACHE_VERSION;
const ENGLISH_CACHE = "pybook-ingles";
const PYODIDE_CACHE = "pybook-pyodide-v0.26.4";

const CRITICAL_SHELL = new Set(["index.html", "app.js", "data/manifest.js", "styles.css"]);
const SHELL_PENDING = new URL(".sw-shell-pending", self.registration.scope).href;
const PRECACHE_SHELL = [
  "./",
  "app.js?v=33347db3",
  "assets/fonts/jetbrains-mono-latin-400-normal.woff2",
  "assets/fonts/jetbrains-mono-latin-500-normal.woff2",
  "assets/fonts/jetbrains-mono-latin-600-normal.woff2",
  "assets/fonts/jetbrains-mono-latin-ext-400-normal.woff2",
  "assets/fonts/jetbrains-mono-latin-ext-500-normal.woff2",
  "assets/fonts/jetbrains-mono-latin-ext-600-normal.woff2",
  "assets/fonts/stix-two-text-latin-400-italic.woff2",
  "assets/fonts/stix-two-text-latin-400-normal.woff2",
  "assets/fonts/stix-two-text-latin-600-normal.woff2",
  "assets/fonts/stix-two-text-latin-700-normal.woff2",
  "assets/fonts/stix-two-text-latin-ext-400-italic.woff2",
  "assets/fonts/stix-two-text-latin-ext-400-normal.woff2",
  "assets/fonts/stix-two-text-latin-ext-600-normal.woff2",
  "assets/fonts/stix-two-text-latin-ext-700-normal.woff2",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/python-logo.png",
  "data/manifest.js?v=f6f27100",
  "index.html",
  "js/algo-sorter-logic.js?v=862e4127",
  "js/backup.js?v=569eeac1",
  "js/eval.js?v=c5f48597",
  "js/highlighter.js?v=0e0af63f",
  "js/hints-logic.js?v=6bbbc890",
  "js/judge.js?v=512cbef0",
  "js/loader.js?v=908e553b",
  "js/pyodide.js?v=f46508a9",
  "js/storage.js?v=e376cff6",
  "js/widgets/core.js?v=5a638e83",
  "manifest.webmanifest?v=ea5c97a9",
  "styles.css?v=72bbb599"
];

const OFFLINE_ENGLISH_ASSETS = [
  "ingles/a1-u1-l2.html",
  "ingles/a1-u1-l3.html",
  "ingles/a1/evaluacion-a.html",
  "ingles/a1/evaluacion-b.html",
  "ingles/a1/repaso-1.html",
  "ingles/a1/repaso-2.html",
  "ingles/a1/u2-l1.html",
  "ingles/a1/u2-l2.html",
  "ingles/a1/u2-l3.html",
  "ingles/a1/u3-l1.html",
  "ingles/a1/u3-l2.html",
  "ingles/a1/u3-l3.html",
  "ingles/a1/u4-l1.html",
  "ingles/a1/u4-l2.html",
  "ingles/a1/u4-l3.html",
  "ingles/a1/u5-l1.html",
  "ingles/a1/u5-l2.html",
  "ingles/a1/u5-l3.html",
  "ingles/a1/u6-l1.html",
  "ingles/a1/u6-l2.html",
  "ingles/a1/u6-l3.html",
  "ingles/a1/u7-l1.html",
  "ingles/a1/u7-l2.html",
  "ingles/a1/u7-l3.html",
  "ingles/a1/u8-l1.html",
  "ingles/a1/u8-l2.html",
  "ingles/a1/u8-l3.html",
  "ingles/a1/u9-l1.html",
  "ingles/a1/u9-l2.html",
  "ingles/a1/u9-l3.html",
  "ingles/a2/evaluacion-a.html",
  "ingles/a2/evaluacion-b.html",
  "ingles/a2/repaso-1.html",
  "ingles/a2/repaso-2.html",
  "ingles/a2/u1-l1.html",
  "ingles/a2/u1-l2.html",
  "ingles/a2/u1-l3.html",
  "ingles/a2/u10-l1.html",
  "ingles/a2/u10-l2.html",
  "ingles/a2/u10-l3.html",
  "ingles/a2/u11-l1.html",
  "ingles/a2/u11-l2.html",
  "ingles/a2/u11-l3.html",
  "ingles/a2/u2-l1.html",
  "ingles/a2/u2-l2.html",
  "ingles/a2/u2-l3.html",
  "ingles/a2/u3-l1.html",
  "ingles/a2/u3-l2.html",
  "ingles/a2/u3-l3.html",
  "ingles/a2/u4-l1.html",
  "ingles/a2/u4-l2.html",
  "ingles/a2/u4-l3.html",
  "ingles/a2/u5-l1.html",
  "ingles/a2/u5-l2.html",
  "ingles/a2/u5-l3.html",
  "ingles/a2/u6-l1.html",
  "ingles/a2/u6-l2.html",
  "ingles/a2/u6-l3.html",
  "ingles/a2/u7-l1.html",
  "ingles/a2/u7-l2.html",
  "ingles/a2/u7-l3.html",
  "ingles/a2/u8-l1.html",
  "ingles/a2/u8-l2.html",
  "ingles/a2/u8-l3.html",
  "ingles/a2/u9-l1.html",
  "ingles/a2/u9-l2.html",
  "ingles/a2/u9-l3.html",
  "ingles/b1/evaluacion-a.html",
  "ingles/b1/evaluacion-b.html",
  "ingles/b1/repaso-1.html",
  "ingles/b1/repaso-2.html",
  "ingles/b1/repaso-3.html",
  "ingles/b1/u1-l1.html",
  "ingles/b1/u1-l2.html",
  "ingles/b1/u1-l3.html",
  "ingles/b1/u1-l4.html",
  "ingles/b1/u2-l1.html",
  "ingles/b1/u2-l2.html",
  "ingles/b1/u2-l3.html",
  "ingles/b1/u2-l4.html",
  "ingles/b1/u3-l1.html",
  "ingles/b1/u3-l2.html",
  "ingles/b1/u3-l3.html",
  "ingles/b1/u3-l4.html",
  "ingles/b1/u4-l1.html",
  "ingles/b1/u4-l2.html",
  "ingles/b1/u4-l3.html",
  "ingles/b1/u4-l4.html",
  "ingles/b1/u5-l1.html",
  "ingles/b1/u5-l2.html",
  "ingles/b1/u5-l3.html",
  "ingles/b1/u5-l4.html",
  "ingles/b1/u6-l1.html",
  "ingles/b1/u6-l2.html",
  "ingles/b1/u6-l3.html",
  "ingles/b1/u6-l4.html",
  "ingles/b1/u7-l1.html",
  "ingles/b1/u7-l2.html",
  "ingles/b1/u7-l3.html",
  "ingles/b1/u7-l4.html",
  "ingles/b1/u8-l1.html",
  "ingles/b1/u8-l2.html",
  "ingles/b1/u8-l3.html",
  "ingles/b1/u8-l4.html",
  "ingles/b1/u9-l1.html",
  "ingles/b1/u9-l2.html",
  "ingles/b1/u9-l3.html",
  "ingles/b1/u9-l4.html",
  "ingles/b2/evaluacion-a.html",
  "ingles/b2/evaluacion-b.html",
  "ingles/b2/repaso-1.html",
  "ingles/b2/repaso-2.html",
  "ingles/b2/repaso-3.html",
  "ingles/b2/u1-l1.html",
  "ingles/b2/u1-l2.html",
  "ingles/b2/u1-l3.html",
  "ingles/b2/u1-l4.html",
  "ingles/b2/u2-l1.html",
  "ingles/b2/u2-l2.html",
  "ingles/b2/u2-l3.html",
  "ingles/b2/u2-l4.html",
  "ingles/b2/u3-l1.html",
  "ingles/b2/u3-l2.html",
  "ingles/b2/u3-l3.html",
  "ingles/b2/u3-l4.html",
  "ingles/b2/u4-l1.html",
  "ingles/b2/u4-l2.html",
  "ingles/b2/u4-l3.html",
  "ingles/b2/u4-l4.html",
  "ingles/b2/u5-l1.html",
  "ingles/b2/u5-l2.html",
  "ingles/b2/u5-l3.html",
  "ingles/b2/u5-l4.html",
  "ingles/b2/u6-l1.html",
  "ingles/b2/u6-l2.html",
  "ingles/b2/u6-l3.html",
  "ingles/b2/u6-l4.html",
  "ingles/b2/u7-l1.html",
  "ingles/b2/u7-l2.html",
  "ingles/b2/u7-l3.html",
  "ingles/b2/u7-l4.html",
  "ingles/b2/u8-l1.html",
  "ingles/b2/u8-l2.html",
  "ingles/b2/u8-l3.html",
  "ingles/b2/u8-l4.html",
  "ingles/b2/u9-l1.html",
  "ingles/b2/u9-l2.html",
  "ingles/b2/u9-l3.html",
  "ingles/b2/u9-l4.html",
  "ingles/c1/evaluacion-a.html",
  "ingles/c1/evaluacion-b.html",
  "ingles/c1/repaso-1.html",
  "ingles/c1/repaso-2.html",
  "ingles/c1/repaso-3.html",
  "ingles/c1/u1-l1.html",
  "ingles/c1/u1-l2.html",
  "ingles/c1/u1-l3.html",
  "ingles/c1/u1-l4.html",
  "ingles/c1/u2-l1.html",
  "ingles/c1/u2-l2.html",
  "ingles/c1/u2-l3.html",
  "ingles/c1/u2-l4.html",
  "ingles/c1/u3-l1.html",
  "ingles/c1/u3-l2.html",
  "ingles/c1/u3-l3.html",
  "ingles/c1/u3-l4.html",
  "ingles/c1/u4-l1.html",
  "ingles/c1/u4-l2.html",
  "ingles/c1/u4-l3.html",
  "ingles/c1/u4-l4.html",
  "ingles/c1/u5-l1.html",
  "ingles/c1/u5-l2.html",
  "ingles/c1/u5-l3.html",
  "ingles/c1/u5-l4.html",
  "ingles/c1/u6-l1.html",
  "ingles/c1/u6-l2.html",
  "ingles/c1/u6-l3.html",
  "ingles/c1/u6-l4.html",
  "ingles/c1/u7-l1.html",
  "ingles/c1/u7-l2.html",
  "ingles/c1/u7-l3.html",
  "ingles/c1/u7-l4.html",
  "ingles/c1/u8-l1.html",
  "ingles/c1/u8-l2.html",
  "ingles/c1/u8-l3.html",
  "ingles/c1/u8-l4.html",
  "ingles/c2/evaluacion-a.html",
  "ingles/c2/evaluacion-b.html",
  "ingles/c2/repaso-1.html",
  "ingles/c2/repaso-2.html",
  "ingles/c2/u1-l1.html",
  "ingles/c2/u1-l2.html",
  "ingles/c2/u1-l3.html",
  "ingles/c2/u2-l1.html",
  "ingles/c2/u2-l2.html",
  "ingles/c2/u2-l3.html",
  "ingles/c2/u3-l1.html",
  "ingles/c2/u3-l2.html",
  "ingles/c2/u3-l3.html",
  "ingles/c2/u4-l1.html",
  "ingles/c2/u4-l2.html",
  "ingles/c2/u4-l3.html",
  "ingles/c2/u5-l1.html",
  "ingles/c2/u5-l2.html",
  "ingles/c2/u5-l3.html",
  "ingles/c2/u6-l1.html",
  "ingles/c2/u6-l2.html",
  "ingles/c2/u6-l3.html",
  "ingles/c2/u7-l1.html",
  "ingles/c2/u7-l2.html",
  "ingles/c2/u7-l3.html",
  "ingles/c2/u8-l1.html",
  "ingles/c2/u8-l2.html",
  "ingles/c2/u8-l3.html",
  "ingles/c2/u9-l1.html",
  "ingles/c2/u9-l2.html",
  "ingles/c2/u9-l3.html",
  "ingles/css/base.css",
  "ingles/css/lectura-inline.css",
  "ingles/css/lectura.css",
  "ingles/css/listening.css",
  "ingles/css/themes.css",
  "ingles/data/cognates.json",
  "ingles/data/lessons.json",
  "ingles/data/listening.json",
  "ingles/diagnostico.html",
  "ingles/index.html",
  "ingles/js/eval.js",
  "ingles/js/lectura-glosas.js",
  "ingles/js/listening-player.js",
  "ingles/js/storage.js",
  "ingles/listening/a1/evaluacion-a.html",
  "ingles/listening/a1/evaluacion-b.html",
  "ingles/listening/a1/repaso-1.html",
  "ingles/listening/a1/u1-l1.html",
  "ingles/listening/a1/u1-l2.html",
  "ingles/listening/a1/u1-l3.html",
  "ingles/listening/a1/u2-l1.html",
  "ingles/listening/a1/u2-l2.html",
  "ingles/listening/a1/u2-l3.html",
  "ingles/listening/a2/evaluacion-a.html",
  "ingles/listening/a2/evaluacion-b.html",
  "ingles/listening/a2/repaso-1.html",
  "ingles/listening/a2/u1-l1.html",
  "ingles/listening/a2/u1-l2.html",
  "ingles/listening/a2/u1-l3.html",
  "ingles/listening/a2/u2-l1.html",
  "ingles/listening/a2/u2-l2.html",
  "ingles/listening/a2/u2-l3.html",
  "ingles/listening/a2/u3-l1.html",
  "ingles/listening/a2/u3-l2.html",
  "ingles/listening/a2/u3-l3.html",
  "ingles/listening/b1/evaluacion-a.html",
  "ingles/listening/b1/evaluacion-b.html",
  "ingles/listening/b1/u1-l1.html",
  "ingles/listening/b1/u1-l2.html",
  "ingles/listening/b1/u1-l3.html",
  "ingles/listening/b1/u2-l1.html",
  "ingles/listening/b1/u2-l2.html",
  "ingles/listening/b1/u2-l3.html",
  "ingles/listening/b1/u3-l1.html",
  "ingles/listening/b1/u3-l2.html",
  "ingles/listening/b2/evaluacion-a.html",
  "ingles/listening/b2/evaluacion-b.html",
  "ingles/listening/b2/u1-l1.html",
  "ingles/listening/b2/u1-l2.html",
  "ingles/listening/b2/u1-l3.html",
  "ingles/listening/b2/u2-l1.html",
  "ingles/listening/b2/u2-l2.html",
  "ingles/listening/b2/u2-l3.html",
  "ingles/listening/b2/u3-l1.html",
  "ingles/listening/b2/u3-l2.html",
  "ingles/listening/c1/evaluacion-a.html",
  "ingles/listening/c1/evaluacion-b.html",
  "ingles/listening/c1/u1-l1.html",
  "ingles/listening/c1/u1-l2.html",
  "ingles/listening/c1/u1-l3.html",
  "ingles/listening/c1/u2-l1.html",
  "ingles/listening/c1/u2-l2.html",
  "ingles/listening/c1/u2-l3.html",
  "ingles/listening/c1/u3-l1.html",
  "ingles/listening/c1/u3-l2.html",
  "ingles/listening/c2/evaluacion-a.html",
  "ingles/listening/c2/evaluacion-b.html",
  "ingles/listening/c2/u1-l1.html",
  "ingles/listening/c2/u1-l2.html",
  "ingles/listening/c2/u1-l3.html",
  "ingles/listening/c2/u2-l1.html",
  "ingles/listening/c2/u2-l2.html",
  "ingles/listening/c2/u2-l3.html",
  "ingles/listening/c2/u3-l1.html",
  "ingles/listening/c2/u3-l2.html"
];

const OFFLINE_DATA_ASSETS = [
  "css/pomodoro.css?v=bf646e05",
  "data/exercises/mauto.js?v=9dd92397",
  "data/exercises/mdatos.js?v=e5b040e0",
  "data/exercises/mdb.js?v=69d3d61e",
  "data/exercises/mexam.js?v=ad4f876f",
  "data/exercises/mod-0.js?v=d5b029ba",
  "data/exercises/mod-1.js?v=8bb000fa",
  "data/exercises/mod-10.js?v=1c462f77",
  "data/exercises/mod-11.js?v=e6e48b49",
  "data/exercises/mod-12.js?v=87ff9a40",
  "data/exercises/mod-13.js?v=714d1804",
  "data/exercises/mod-14.js?v=ff9599b8",
  "data/exercises/mod-15.js?v=ea4fc5f5",
  "data/exercises/mod-16.js?v=46910296",
  "data/exercises/mod-17.js?v=8dd5ddfb",
  "data/exercises/mod-18.js?v=e838cbbf",
  "data/exercises/mod-2.js?v=f0a61ed3",
  "data/exercises/mod-3.js?v=fa3bae39",
  "data/exercises/mod-4.js?v=a27dcf6f",
  "data/exercises/mod-5.js?v=ee2b9448",
  "data/exercises/mod-6.js?v=e5128ae2",
  "data/exercises/mod-7.js?v=3b6dc5ec",
  "data/exercises/mod-8.js?v=7a47d8ae",
  "data/exercises/mod-9.js?v=266dd471",
  "data/exercises/mportafolio.js?v=d9c81a2e",
  "data/exercises/mweb.js?v=a14a3aaf",
  "data/intro.js?v=442e3508",
  "data/mod0.js?v=15d1f325",
  "data/mod10_part1.js?v=5f0d59f2",
  "data/mod10_part2.js?v=d42ca796",
  "data/mod11.js?v=f8636e71",
  "data/mod12.js?v=7a82230c",
  "data/mod13.js?v=b35f18e4",
  "data/mod14.js?v=294d68d7",
  "data/mod15.js?v=a64c8751",
  "data/mod16.js?v=fbddfc18",
  "data/mod17.js?v=5927938f",
  "data/mod18.js?v=a7d7f450",
  "data/mod1_part1.js?v=c42f5b61",
  "data/mod1_part2.js?v=423d7691",
  "data/mod2_part1.js?v=097e5ee8",
  "data/mod2_part2.js?v=7b722095",
  "data/mod3_part1.js?v=089acea7",
  "data/mod3_part2.js?v=f31263ea",
  "data/mod4_part1.js?v=7e060a9a",
  "data/mod4_part2.js?v=d76ee897",
  "data/mod5_part1.js?v=7e510ac4",
  "data/mod5_part2.js?v=780c3ee5",
  "data/mod6_part1.js?v=2833483f",
  "data/mod6_part2.js?v=67df32b3",
  "data/mod7_part1.js?v=5cc28868",
  "data/mod7_part2.js?v=f1bf710c",
  "data/mod8_part1.js?v=099bf861",
  "data/mod8_part2.js?v=42d71962",
  "data/mod9_part1.js?v=7e7b079f",
  "data/mod9_part2.js?v=225d3c9e",
  "data/mod_auto.js?v=f5f768b0",
  "data/mod_datos.js?v=d38b6a63",
  "data/mod_db.js?v=4aa7181b",
  "data/mod_evaluacion.js?v=64707a34",
  "data/mod_portafolio.js?v=2551c09f",
  "data/mod_web.js?v=b193f11d",
  "data/search-index.json?v=8ae7a25b",
  "js/pomodoro/logic.js?v=e36e9af0",
  "js/pomodoro/ui.js?v=f34fa9bb",
  "js/search.worker.mjs?v=ae5904fa",
  "js/widgets/mod0.js?v=5c5d2e74",
  "js/widgets/mod1.js?v=e307c739",
  "js/widgets/mod10.js?v=cec4838b",
  "js/widgets/mod11.js?v=8a46d591",
  "js/widgets/mod12.js?v=3b1fe060",
  "js/widgets/mod13.js?v=3a816912",
  "js/widgets/mod14.js?v=b18e2efd",
  "js/widgets/mod15.js?v=93087acc",
  "js/widgets/mod16.js?v=95f14829",
  "js/widgets/mod17.js?v=020eba72",
  "js/widgets/mod18.js?v=11276639",
  "js/widgets/mod2.js?v=8ea7cdd3",
  "js/widgets/mod3.js?v=6b9fdfe3",
  "js/widgets/mod4.js?v=c510c34b",
  "js/widgets/mod5.js?v=cbbdb95e",
  "js/widgets/mod6.js?v=dd8e64f1",
  "js/widgets/mod7.js?v=f845036c",
  "js/widgets/mod8.js?v=199a028c",
  "js/widgets/mod9.js?v=dedbd862"
];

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
      const keep = new Set([SHELL_CACHE, DATA_CACHE, ENGLISH_CACHE, PYODIDE_CACHE]);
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

  // Navegación HTML: red primero, respaldo offline en caché
  if (req.mode === "navigate" && sameOrigin) {
    if (english) event.waitUntil(cacheEnglishBundle());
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
        const networkRes = await fetch(req);
        await safeCachePut(cache, req, networkRes.clone());
        return networkRes;
      })()
    );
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
      const networkRes = await fetch(req);
      const cache = await caches.open(SHELL_CACHE);
      await safeCachePut(cache, req, networkRes.clone());
      return networkRes;
    })()
  );
});
