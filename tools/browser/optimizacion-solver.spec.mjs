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

test("El mini-lab aplica AST y distingue el caso visible de los adicionales", async ({ page, request }) => {
  const runtime = await request.head("/vendor/pyodide/pyodide.js");
  test.skip(!runtime.ok(), "Instala el runtime con npm run setup:offline.");
  const labs = await (await request.get("/optimizacion/data/mini-labs.json")).json();

  await page.goto("/#opt-o2-1");
  const lab = page.locator("[data-opt-mini-lab]");
  await lab.getByRole("button", { name: "Empezar práctica" }).click();
  const editor = lab.getByRole("textbox", { name: "Código del mini-lab" });
  const check = lab.getByRole("button", { name: "Comprobar código" });
  const status = lab.getByRole("status");

  await editor.fill("import sys\ndef resolver(vertices, A, b, c):\n    return 28");
  await check.click();
  await expect(status).toContainText("argumentos recibidos", { timeout: 15000 });
  await editor.fill("def resolver(vertices, A, b, c):\n    return 28");
  await check.click();
  await expect(status).toHaveText("Caso visible: correcto. Casos adicionales: 0/2.");
  await editor.fill(labs["O2-1"].solution);
  await check.click();
  await expect(status).toHaveText("Caso visible: correcto. Casos adicionales: 2/2.");
});
