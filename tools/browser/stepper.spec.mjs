import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

test("el ejemplo admite teclado y guarda las predicciones en un respaldo real", async ({ page }) => {
  const requested = [];
  page.on("request", (request) => {
    if (/stepper\.js|data\/anim\//.test(request.url())) requested.push(request.url());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/index.html");
  expect(requested).toEqual([]);
  await page.goto("/index.html#m3-leccion-1");
  const activity = page.getByRole("region", { name: "Suma con for" });
  const status = activity.locator(".stepper-status");
  await expect(status).toContainText("Paso 1 de 10");
  await expect(activity.getByRole("button", { name: "Reproducir" })).toBeDisabled();
  await activity.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(status).toContainText("Paso 3 de 10");
  await expect(activity.getByRole("button", { name: "Siguiente" })).toBeDisabled();
  await activity.getByRole("button", { name: "Paso 10", exact: true }).click();
  await expect(status).toContainText("Paso 3 de 10");
  await activity.getByRole("button", { name: "6", exact: true }).click();
  await expect(activity.getByText(/Revisa el resultado/)).toBeVisible();
  await activity.getByRole("button", { name: "Reiniciar" }).click();
  await activity.getByRole("button", { name: "Paso 3", exact: true }).click();
  await activity.getByRole("button", { name: "2", exact: true }).click();
  await expect(activity.getByText(/Correcto/)).toBeVisible();
  await activity.getByRole("button", { name: "Paso 10", exact: true }).click();
  await expect(activity.locator(".stepper-panel pre")).toHaveText("12");

  for (const theme of ["paper", "light", "coal", "ayu"]) {
    await page.evaluate((value) => window.PyBook.theme.applyTheme(value), theme);
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    const dimensions = await activity.evaluate((element) => ({
      fits: element.scrollWidth <= element.clientWidth,
      button: element.querySelector("button").getBoundingClientRect().height,
    }));
    expect(dimensions.fits).toBe(true);
    expect(dimensions.button).toBeGreaterThanOrEqual(44);
  }
  const exportEvent = page.waitForEvent("download");
  // El control lateral se abre en móvil para usar el mismo respaldo de producción.
  await page.locator("#sidebar-toggle").click();
  await page.locator("#export-progress-btn").click();
  const json = readFileSync(await (await exportEvent).path(), "utf8");
  const expected = { version: 1, byId: { "m3-for-suma": { attempts: 2, correct: 1 } } };
  expect(JSON.parse(json).animations).toEqual(expected);
  expect(await page.evaluate((payload) => {
    const key = window.PyBook.storage.KEYS.ANIMATION_PROGRESS.key;
    window.PyBook.storage.remove(key);
    const result = window.PyBook.backup.createUiController().importProgressFromJson(payload);
    return { result, saved: window.PyBook.storage.get(key, null) };
  }, json)).toEqual({ result: { ok: true }, saved: expected });
});

test("la reproducción se detiene ante una predicción", async ({ page }) => {
  await page.goto("/index.html#m3-leccion-1");
  const activity = page.getByRole("region", { name: "Suma con for" });
  await activity.getByLabel("Velocidad").selectOption("2");
  await page.clock.install();
  await activity.getByRole("button", { name: "Reproducir" }).click();
  await page.clock.runFor(4000);
  await expect(activity.locator(".stepper-status")).toContainText("Paso 3 de 10");
  await expect(activity.getByRole("button", { name: "Reproducir" })).toBeDisabled();
  await activity.getByRole("button", { name: "Saltar" }).click();
  await activity.getByRole("button", { name: "Siguiente" }).click();
  await expect(activity.locator(".stepper-status")).toContainText("Paso 4 de 10");
});
