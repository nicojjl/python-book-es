import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "allow" });

async function checkNoHorizontalOverflow(page, label) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, `Desbordamiento horizontal en ${label}`).toBeLessThanOrEqual(1);
}

async function auditWcag(page, label) {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((n) => n.target) })), label).toEqual([]);
}

test("Fase 5: flujo completo a 360px, con teclado, WCAG 2.2 AA y sin conexión", async ({ page, context }) => {
  await page.setViewportSize({ width: 360, height: 740 });

  // 1. Visitar raíz para registrar Service Worker y preparar caché de Inglés
  await page.goto("/");
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);

  const routes = [
    "/ingles/examenes/index.html",
    "/ingles/writing/index.html",
    "/ingles/speaking/simulacro.html",
    "/ingles/practica/index.html"
  ];

  // 2. Auditar cada pantalla en 360px + WCAG 2.2 AA + navegación por teclado
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("h1").first()).toBeVisible();
    await checkNoHorizontalOverflow(page, route);
    await auditWcag(page, route);

    // Navegación por teclado: Tab avanza el foco a un elemento interactivo visible
    await page.keyboard.press("Tab");
    const focusedTag = await page.evaluate(() => document.activeElement?.tagName || "");
    expect(["A", "BUTTON", "SELECT", "INPUT", "TEXTAREA"]).toContain(focusedTag);
  }

  // 3. Flujo con teclado en /ingles/practica/index.html (cambio de pestañas con Enter)
  await page.goto("/ingles/practica/index.html");
  const pilotTab = page.getByRole("tab", { name: /Piloto real/i });
  await pilotTab.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: /Piloto real/i })).toBeVisible();

  // 4. Modo sin conexión (offline) tras caché de las rutas visitadas
  await context.setOffline(true);
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("h1").first()).toBeVisible();
    await checkNoHorizontalOverflow(page, `${route} (offline)`);
  }
});
