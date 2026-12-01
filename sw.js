/* Service Worker generado automáticamente por tools/build-sw.mjs. No editar a mano. */
const CACHE_VERSION = "811105d9f7";
const SHELL_CACHE = "pybook-shell-" + CACHE_VERSION;
const DATA_CACHE = "pybook-data-" + CACHE_VERSION;
const PYODIDE_CACHE = "pybook-pyodide-v0.26.4";

const PRECACHE_SHELL = [
  "./",
  "app.js?v=97995e43",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/python-logo.png",
  "data/manifest.js?v=023cf8cf",
  "index.html",
  "js/algo-sorter-logic.js?v=862e4127",
  "js/backup.js?v=fdd3383d",
  "js/eval.js?v=8c0b393c",
  "js/highlighter.js?v=82c082df",
  "js/hints-logic.js?v=6bbbc890",
  "js/judge.js?v=f5384924",
  "js/loader.js?v=2d69dab4",
  "js/pomodoro.js?v=a7be90ba",
  "js/pyodide.js?v=ba359727",
  "js/storage.js?v=8311978f",
  "js/widgets.js?v=9d25251e",
  "js/widgets_pro.js?v=d1f3df6c",
  "manifest.webmanifest?v=a912f64f",
  "styles.css?v=9bdefb00"
];

const OFFLINE_DATA_ASSETS = [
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
  "data/intro.js?v=d64a4e3e",
  "data/mod0.js?v=8cebf277",
  "data/mod10_part1.js?v=8c79a02b",
  "data/mod10_part2.js?v=2155bb39",
  "data/mod11.js?v=44136b61",
  "data/mod12.js?v=d879bfda",
  "data/mod13.js?v=dbcee44f",
  "data/mod14.js?v=7e37afdf",
  "data/mod15.js?v=f0e94e97",
  "data/mod16.js?v=195ef2b8",
  "data/mod17.js?v=ff557b5b",
  "data/mod18.js?v=d3b714e5",
  "data/mod1_part1.js?v=4c433fb5",
  "data/mod1_part2.js?v=399ab55b",
  "data/mod2_part1.js?v=85d98454",
  "data/mod2_part2.js?v=57f52de2",
  "data/mod3_part1.js?v=f379077b",
  "data/mod3_part2.js?v=22af8418",
  "data/mod4_part1.js?v=5d8e767a",
  "data/mod4_part2.js?v=0ba461c7",
  "data/mod5_part1.js?v=caef46cf",
  "data/mod5_part2.js?v=95f2d5ab",
  "data/mod6_part1.js?v=64240d98",
  "data/mod6_part2.js?v=f20fa8b5",
  "data/mod7_part1.js?v=54e7015c",
  "data/mod7_part2.js?v=62d92281",
  "data/mod8_part1.js?v=9daddda4",
  "data/mod8_part2.js?v=7ec15148",
  "data/mod9_part1.js?v=be0a576a",
  "data/mod9_part2.js?v=79e01efd",
  "data/mod_auto.js?v=47aececd",
  "data/mod_datos.js?v=985680ef",
  "data/mod_db.js?v=d363a889",
  "data/mod_evaluacion.js?v=837e09e1",
  "data/mod_portafolio.js?v=f85628c6",
  "data/mod_web.js?v=617293a5",
  "data/search-index.json?v=6813c44c"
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
