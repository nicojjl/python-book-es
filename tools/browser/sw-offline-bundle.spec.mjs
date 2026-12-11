import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "allow" });

async function openApp(page) {
  await page.goto("/");
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await expect(page.getByRole("button", { name: "Descargar para uso sin conexión" })).toHaveCount(0);
}

async function cached(page, url) {
  return page.evaluate(async (url) => Boolean(await caches.match(new URL(url, location.href).href)), url);
}

test("La primera visita queda por debajo de 1,5 MB y la ruta de Inglés prepara el uso offline", async ({ page, context }) => {
  const englishRequests = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname.startsWith("/ingles/")) englishRequests.push(request.url());
  });
  await openApp(page);
  await expect(page.locator("#chapter-article h1")).toHaveText("LibroInteractivo");
  const initial = await page.evaluate(async () => {
    const requests = (await Promise.all((await caches.keys()).map(async (name) =>
      (await caches.open(name)).keys()))).flat();
    const sizes = await Promise.all(requests.map(async (request) =>
      (await (await caches.match(request)).arrayBuffer()).byteLength));
    return { bytes: sizes.reduce((a, b) => a + b, 0), urls: requests.map(({ url }) => url) };
  });
  expect(englishRequests).toEqual([]);
  expect(initial.urls.filter((url) => new URL(url).pathname.startsWith("/ingles/"))).toEqual([]);
  expect(initial.bytes).toBeLessThan(1_500_000);
  console.log(`Primera visita: ${initial.urls.length} entradas, ${initial.bytes} bytes en Cache Storage.`);

  await page.evaluate(() => { location.hash = "#ingles-listening-a1-u1-l1"; });
  await expect(page.locator("#chapter-article [data-listening-player]")).toBeVisible();
  const heading = page.locator("#chapter-article h1");
  await expect(heading).toBeVisible();
  const lessonTitle = (await heading.textContent()).trim();
  expect(lessonTitle).not.toBe("LibroInteractivo");
  await expect.poll(() => cached(page, "/ingles/listening/a1/u1-l1.html")).toBe(true);
  await expect.poll(() => cached(page, "/ingles/c2/evaluacion-b.html")).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator("#chapter-article h1")).toHaveText(lessonTitle);
  await expect(page.getByRole("button", { name: /Reproducir/ })).toBeVisible();
  await page.goto("/ingles/listening/a1/u1-l1.html");
  await expect(page.getByRole("heading", { name: lessonTitle })).toBeVisible();
});

test("El paquete del Service Worker permite abrir una lección de Inglés nunca visitada", async ({ page, context }) => {
  await openApp(page);
  expect(await cached(page, "/ingles/diagnostico.html")).toBe(false);
  await page.evaluate(() => new Promise((resolve, reject) => {
    const worker = navigator.serviceWorker;
    const subscription = new AbortController();
    const timer = setTimeout(() => {
      subscription.abort();
      reject(new Error("El Service Worker no terminó de preparar el paquete"));
    }, 60_000);
    worker.addEventListener("message", ({ data }) => {
      if (data?.type !== "OFFLINE_PROGRESS" || !data.finished) return;
      clearTimeout(timer);
      subscription.abort();
      resolve();
    }, { signal: subscription.signal });
    worker.controller.postMessage({ type: "CACHE_OFFLINE_BUNDLE" });
  }));
  await context.setOffline(true);
  await page.goto("/#ingles-diagnostico");
  await expect(page.locator("#chapter-article h1")).toContainText("Diagnóstico inicial");
  await page.locator("#search-toggle").click();
  await page.locator("#search-input").fill("diagnostico inicial adaptativo");
  await expect(page.locator('#search-results a[href="#ingles-diagnostico"]')).toBeVisible();
});

test("Speaking consulta el diccionario local sin conexión en la SPA y standalone", async ({ page, context }) => {
  await openApp(page);
  await page.evaluate(() => { location.hash = "#ingles-speaking-a1-u1-l1"; });
  await expect(page.locator("#chapter-article .sp-word").nth(1)).toBeVisible();
  for (const file of ["data/speaking-dictionary.json", "data/speaking-lexicon.json", "speaking/a1/u1-l1.html"]) {
    await expect.poll(() => cached(page, `/ingles/${file}`)).toBe(true);
  }
  await context.setOffline(true);
  await page.locator(".sp-word").nth(1).focus();
  await expect(page.locator(".sp-word-popover")).toContainText("Traducción: mi; mis");
  await page.goto("/ingles/speaking/a1/u1-l1.html");
  await page.locator(".sp-word").nth(1).focus();
  await expect(page.locator(".sp-word-popover")).toContainText("Traducción: mi; mis");
});
