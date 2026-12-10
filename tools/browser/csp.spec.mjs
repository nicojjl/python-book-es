import { expect, test } from "@playwright/test";

async function trackCsp(page) {
  const violations = [];
  page.on("console", (message) => {
    if (/content security policy|violates.*(?:script-src|style-src|worker-src)/i.test(message.text())) {
      violations.push(message.text());
    }
  });
  await page.exposeFunction("recordCspViolation", (directive, blockedURI) => {
    violations.push(`${directive}: ${blockedURI}`);
  });
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      window.recordCspViolation(event.violatedDirective, event.blockedURI);
    });
  });
  return violations;
}

test("CSP permite Python, tema, Pomodoro, búsqueda, respaldo y modo offline", async ({ page, context }) => {
  const violations = await trackCsp(page);
  await page.goto("/lecciones/m1-leccion-1.html");
  await expect(page).toHaveURL(/index\.html#m1-leccion-1$/);
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);

  const article = page.locator("#chapter-article");
  const playground = article.locator('.code-playground[data-filename="saludo_doble.py"]');
  await playground.getByRole("button", { name: "Ejecutar" }).click();
  await expect(playground.locator(".code-output")).toContainText("Paso 3: programa finalizado.", { timeout: 40_000 });

  for (const theme of ["light", "coal", "ayu", "paper"]) {
    await page.locator("#theme-toggle").click();
    await page.locator(`[data-theme-value="${theme}"]`).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
  }

  await page.locator("#pomodoro-toggle").click();
  const timer = page.locator("#pomo-start-btn");
  await expect(timer).toBeVisible();
  await timer.click();
  await expect(timer).toHaveAttribute("aria-label", "Pausar");
  await expect(page.locator("#pomo-time-display")).not.toHaveText("25:00");
  await timer.click();
  await expect(timer).toHaveAttribute("aria-label", "Iniciar");
  await page.locator("#pomo-close-btn").click();

  await page.locator("#search-toggle").click();
  await page.locator("#search-input").fill("diagnostico inicial adaptativo");
  await expect(page.locator('#search-results a[href="#ingles-diagnostico"]')).toBeVisible();
  await page.keyboard.press("Escape");

  const complete = page.locator("#mark-complete-btn");
  await complete.click();
  await expect(complete).toHaveAttribute("aria-pressed", "true");
  const downloading = page.waitForEvent("download");
  await page.locator("#export-progress-btn").click();
  const download = await downloading;
  expect(download.suggestedFilename()).toMatch(/\.json$/);
  await complete.click();
  await expect(complete).toHaveAttribute("aria-pressed", "false");
  page.on("dialog", (dialog) => dialog.accept());
  await page.locator("#import-progress-file").setInputFiles(await download.path());
  await expect(complete).toHaveAttribute("aria-pressed", "true");

  await page.locator("#offline-download-btn").click();
  await expect(page.locator("#offline-status")).toHaveText("Disponible sin conexión", { timeout: 40_000 });
  await context.setOffline(true);
  await page.reload();
  await expect(article.getByRole("heading", { level: 1 })).toContainText("saludo.py");
  await expect(complete).toHaveAttribute("aria-pressed", "true");
  await playground.getByRole("button", { name: "Ejecutar" }).click();
  await expect(playground.locator(".code-output")).toContainText("Paso 3: programa finalizado.", { timeout: 20_000 });
  expect(violations).toEqual([]);
});

test("CSP conserva JSON-LD, el 404 y la práctica Leitner de Inglés", async ({ page }) => {
  const violations = await trackCsp(page);
  await page.goto("/404.html");
  await expect(page.getByRole("heading", { name: "Página no encontrada (404)" })).toBeVisible();
  await page.goto("/index.html");
  expect(await page.locator('script[type="application/ld+json"]').evaluate((item) => JSON.parse(item.textContent)["@type"])).toBe("WebSite");

  await page.addInitScript(() => {
    localStorage.setItem("readbook_leitner_v1", JSON.stringify({
      version: 1,
      boxes: { "en:library": { box: 1, dueAt: Date.now() + 86_400_000, es: "biblioteca", lookups: 0 } },
    }));
  });
  await page.goto("/ingles/a1/repaso-1.html");
  await page.locator("[data-practice-leitner]").click();
  await expect(page.locator("#warmup-only-due")).toBeVisible();
  expect(violations).toEqual([]);
});
