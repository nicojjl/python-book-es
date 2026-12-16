import { test, expect } from "@playwright/test";

test("HiGHS resuelve PL y MILP reales y funciona con los paquetes cacheados", async ({ page, context, request }) => {
  const lockResponse = await request.get("/vendor/pyodide/pyodide-lock.json");
  test.skip(!lockResponse.ok(), "Instala Pyodide con npm run setup:offline -- --scipy.");
  const lock = await lockResponse.json();
  const scipy = lock.packages.scipy.file_name;
  const packageResponse = await request.head(`/vendor/pyodide/${scipy}`);
  test.skip(!packageResponse.ok(), "La distribución local debe incluir SciPy.");
  test.setTimeout(90000);

  await page.goto("/#opt-o11-1");
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  const panel = page.locator("[data-opt-highs]");
  const status = panel.getByRole("status");
  const preset = panel.getByLabel("Modelo de ejemplo");
  const solve = panel.getByRole("button", { name: "Resolver" });

  await panel.getByLabel("Tu solución manual, opcional").fill("[6, 4]");
  await panel.getByLabel("Tu solución manual, opcional").press("Enter");
  await expect(status).toContainText("Óptimo certificado", { timeout: 60000 });
  await expect(status).toContainText("Valor -560");
  await expect(status).toContainText("Holguras [0, 0]");
  await expect(status).toContainText("Diferencia con el óptimo 0");

  for (const [example, value] of [
    ["MILP con óptimo entero", "Valor -11"],
    ["PL infactible", "Infactible"],
    ["PL no acotado", "No acotado"],
  ]) {
    await preset.selectOption(example);
    await solve.click();
    await expect(status).toContainText(value);
  }

  await expect.poll(() => page.evaluate(async (file) => Boolean(await caches.match(
    new URL(`/vendor/pyodide/${file}`, location.origin))), scipy)).toBe(true);
  await context.setOffline(true);
  try {
    await page.reload();
    await expect(solve).toBeVisible();
    await solve.click();
    await expect(status).toContainText("Valor -560", { timeout: 30000 });
  } finally {
    await context.setOffline(false);
  }
});
