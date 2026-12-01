/* Service Worker generado automáticamente por tools/build-sw.mjs. No editar a mano. */
const CACHE_VERSION = "bf71f0272a";
const SHELL_CACHE = "pybook-shell-" + CACHE_VERSION;
const DATA_CACHE = "pybook-data-" + CACHE_VERSION;
const PYODIDE_CACHE = "pybook-pyodide-v0.26.4";

const PRECACHE_SHELL = [
  "./",
  "app.js?v=3c9f5e00",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/python-logo.png",
  "data/manifest.js?v=2e2b6677",
  "index.html",
  "js/algo-sorter-logic.js?v=862e4127",
  "js/backup.js?v=b9fd9455",
  "js/eval.js?v=8c0b393c",
  "js/highlighter.js?v=0e0af63f",
  "js/hints-logic.js?v=6bbbc890",
  "js/judge.js?v=6de7463c",
  "js/loader.js?v=908e553b",
  "js/pyodide.js?v=22876ba9",
  "js/storage.js?v=8311978f",
  "js/widgets/core.js?v=8c2687a8",
  "manifest.webmanifest?v=a912f64f",
  "styles.css?v=a165af95"
];

const OFFLINE_DATA_ASSETS = [
  "css/pomodoro.css?v=bf646e05",
  "data/exercises/mauto.js?v=9dd92397",
  "data/exercises/mdatos.js?v=e5b040e0",
  "data/exercises/mdb.js?v=69d3d61e",
  "data/exercises/mexam.js?v=ad4f876f",
  "data/exercises/mod-0.js?v=f12d6aef",
  "data/exercises/mod-1.js?v=1413e33c",
  "data/exercises/mod-10.js?v=29028011",
  "data/exercises/mod-11.js?v=e6e48b49",
  "data/exercises/mod-12.js?v=87ff9a40",
  "data/exercises/mod-13.js?v=714d1804",
  "data/exercises/mod-14.js?v=ff9599b8",
  "data/exercises/mod-15.js?v=ea4fc5f5",
  "data/exercises/mod-16.js?v=46910296",
  "data/exercises/mod-17.js?v=8dd5ddfb",
  "data/exercises/mod-18.js?v=e838cbbf",
  "data/exercises/mod-2.js?v=d01f947e",
  "data/exercises/mod-3.js?v=1dcf9307",
  "data/exercises/mod-4.js?v=2ed81c9f",
  "data/exercises/mod-5.js?v=03d0b925",
  "data/exercises/mod-6.js?v=cac4784b",
  "data/exercises/mod-7.js?v=a45a9289",
  "data/exercises/mod-8.js?v=3afeb099",
  "data/exercises/mod-9.js?v=0ee23783",
  "data/exercises/mportafolio.js?v=d9c81a2e",
  "data/exercises/mweb.js?v=a14a3aaf",
  "data/intro.js?v=e4f09022",
  "data/mod0.js?v=15d1f325",
  "data/mod10_part1.js?v=f1d46675",
  "data/mod10_part2.js?v=c0f029b8",
  "data/mod11.js?v=b8a50171",
  "data/mod12.js?v=4ce7d139",
  "data/mod13.js?v=2c5b66ba",
  "data/mod14.js?v=d6fd60ce",
  "data/mod15.js?v=65e571c6",
  "data/mod16.js?v=cd636556",
  "data/mod17.js?v=91ab44ff",
  "data/mod18.js?v=adeca171",
  "data/mod1_part1.js?v=626489a8",
  "data/mod1_part2.js?v=a7879a99",
  "data/mod2_part1.js?v=0cbeaae8",
  "data/mod2_part2.js?v=eefcfd02",
  "data/mod3_part1.js?v=f863f6e1",
  "data/mod3_part2.js?v=53fd6b88",
  "data/mod4_part1.js?v=d3da5998",
  "data/mod4_part2.js?v=b3c6f5c0",
  "data/mod5_part1.js?v=c28fea43",
  "data/mod5_part2.js?v=7aa39b30",
  "data/mod6_part1.js?v=337b8bc1",
  "data/mod6_part2.js?v=a6d5ae52",
  "data/mod7_part1.js?v=84f31342",
  "data/mod7_part2.js?v=34f19d2d",
  "data/mod8_part1.js?v=5d100a0a",
  "data/mod8_part2.js?v=50edc5ad",
  "data/mod9_part1.js?v=21f5274e",
  "data/mod9_part2.js?v=5b67f3b5",
  "data/mod_auto.js?v=388ab762",
  "data/mod_datos.js?v=8c60b410",
  "data/mod_db.js?v=398612f4",
  "data/mod_evaluacion.js?v=8e1b6f7f",
  "data/mod_portafolio.js?v=d63e279c",
  "data/mod_web.js?v=2d711937",
  "data/search-index.json?v=026c8c43",
  "js/pomodoro/logic.js?v=e36e9af0",
  "js/pomodoro/ui.js?v=f34fa9bb",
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
          await safeCachePut(cache, "index.html", networkRes.clone());
          return networkRes;
        } catch {
          const cached = (await caches.match("index.html")) || (await caches.match("./"));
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
