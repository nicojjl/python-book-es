/* Service Worker generado automáticamente por tools/build-sw.mjs. No editar a mano. */
const CACHE_VERSION = "480abda6c4";
const SHELL_CACHE = "pybook-shell-" + CACHE_VERSION;
const DATA_CACHE = "pybook-data-" + CACHE_VERSION;
const PYODIDE_CACHE = "pybook-pyodide-v0.26.4";

const PRECACHE_SHELL = [
  "./",
  "app.js?v=7ebeb22e",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/python-logo.png",
  "data/manifest.js?v=70fb8cdb",
  "index.html",
  "js/algo-sorter-logic.js?v=862e4127",
  "js/backup.js?v=fdd3383d",
  "js/eval.js?v=8c0b393c",
  "js/highlighter.js?v=82c082df",
  "js/hints-logic.js?v=6bbbc890",
  "js/judge.js?v=db592b36",
  "js/loader.js?v=908e553b",
  "js/pyodide.js?v=ba359727",
  "js/storage.js?v=8311978f",
  "js/widgets/core.js?v=560a8b0b",
  "manifest.webmanifest?v=a912f64f",
  "styles.css?v=6c2122cc"
];

const OFFLINE_DATA_ASSETS = [
  "css/pomodoro.css?v=bf646e05",
  "data/exercises/mauto.js?v=ca9eebd1",
  "data/exercises/mdatos.js?v=5ba027d8",
  "data/exercises/mdb.js?v=df77fdd8",
  "data/exercises/mexam.js?v=beae2124",
  "data/exercises/mod-0.js?v=f12d6aef",
  "data/exercises/mod-1.js?v=1413e33c",
  "data/exercises/mod-10.js?v=29028011",
  "data/exercises/mod-11.js?v=e6e48b49",
  "data/exercises/mod-12.js?v=d5249a9b",
  "data/exercises/mod-13.js?v=46685c84",
  "data/exercises/mod-14.js?v=2bf02832",
  "data/exercises/mod-15.js?v=ea4fc5f5",
  "data/exercises/mod-16.js?v=5a85d081",
  "data/exercises/mod-17.js?v=44f6a4d4",
  "data/exercises/mod-18.js?v=f26976ea",
  "data/exercises/mod-2.js?v=d01f947e",
  "data/exercises/mod-3.js?v=1dcf9307",
  "data/exercises/mod-4.js?v=2ed81c9f",
  "data/exercises/mod-5.js?v=03d0b925",
  "data/exercises/mod-6.js?v=cac4784b",
  "data/exercises/mod-7.js?v=a45a9289",
  "data/exercises/mod-8.js?v=3afeb099",
  "data/exercises/mod-9.js?v=108ccc95",
  "data/exercises/mportafolio.js?v=d3cdb4a9",
  "data/exercises/mweb.js?v=f57152ac",
  "data/intro.js?v=e4f09022",
  "data/mod0.js?v=a112cc7a",
  "data/mod10_part1.js?v=e15a8135",
  "data/mod10_part2.js?v=c5af868b",
  "data/mod11.js?v=ebeebbc5",
  "data/mod12.js?v=863b2be2",
  "data/mod13.js?v=6c291a82",
  "data/mod14.js?v=0ec06128",
  "data/mod15.js?v=63647546",
  "data/mod16.js?v=d9a50bfa",
  "data/mod17.js?v=26a02110",
  "data/mod18.js?v=ab71357a",
  "data/mod1_part1.js?v=84948a52",
  "data/mod1_part2.js?v=3442a270",
  "data/mod2_part1.js?v=d040b55b",
  "data/mod2_part2.js?v=f31d5957",
  "data/mod3_part1.js?v=1d7325b6",
  "data/mod3_part2.js?v=d835abc6",
  "data/mod4_part1.js?v=7115db74",
  "data/mod4_part2.js?v=55e80dea",
  "data/mod5_part1.js?v=df4653ff",
  "data/mod5_part2.js?v=87876836",
  "data/mod6_part1.js?v=3b8a4f8b",
  "data/mod6_part2.js?v=7b2dd262",
  "data/mod7_part1.js?v=bbb73ece",
  "data/mod7_part2.js?v=0e06be31",
  "data/mod8_part1.js?v=155954f7",
  "data/mod8_part2.js?v=7999c447",
  "data/mod9_part1.js?v=d7233943",
  "data/mod9_part2.js?v=a099b13e",
  "data/mod_auto.js?v=f70dbceb",
  "data/mod_datos.js?v=22103c24",
  "data/mod_db.js?v=73a758b0",
  "data/mod_evaluacion.js?v=3690741b",
  "data/mod_portafolio.js?v=c5a1ceb1",
  "data/mod_web.js?v=0b646d88",
  "data/search-index.json?v=6813c44c",
  "js/pomodoro/logic.js?v=e36e9af0",
  "js/pomodoro/ui.js?v=f34fa9bb",
  "js/widgets/mod0.js?v=eb0d7d1a",
  "js/widgets/mod1.js?v=08b12c3c",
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
  "js/widgets/mod4.js?v=7a8a6ffa",
  "js/widgets/mod5.js?v=46f26349",
  "js/widgets/mod6.js?v=84e19fe3",
  "js/widgets/mod7.js?v=a2b416d1",
  "js/widgets/mod8.js?v=199a028c",
  "js/widgets/mod9.js?v=6625d1a7"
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
