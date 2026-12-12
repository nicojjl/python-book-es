import { test, expect } from "@playwright/test";

test("El piloto M1 se abre sin red desde la caché del sitio", async ({ page, context }) => {
  await page.goto("/");
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await expect.poll(() => page.evaluate(async () => Boolean(await caches.match(
    new URL("data/certamenes/m1.js", location.href).href,
  )))).toBe(true);
  await context.setOffline(true);
  await page.goto("/#certamen-m1");
  await expect(page.getByRole("heading", { name: "Certamen 1 · Variables y fundamentos" })).toBeVisible();
  await page.getByText("Preparación del certamen", { exact: true }).click();
  await expect(page.getByRole("heading", { name: "Cuestionario de práctica" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Rendir certamen" })).toBeDisabled();
});
