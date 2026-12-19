import { test, expect } from "@playwright/test";

test("el piloto de listas comprueba índices y conserva la ruta del libro", async ({ page }) => {
  await page.goto("/#m2-leccion-1");
  const activity = page.locator("#m2l1-interaccion");
  const check = activity.getByRole("button", { name: /comprobar/i });
  const feedback = activity.locator("[data-pilot-feedback]");
  await check.click();
  await expect(feedback).toContainText("Elige una opción");
  await activity.getByRole("radio", { name: /te verde/ }).check();
  await check.click();
  await expect(feedback).toContainText("Revisa el índice");
  await activity.getByRole("radio", { name: /medialuna/ }).check();
  await check.click();
  await expect(feedback).toContainText("Correcto");
  await activity.getByRole("link", { name: /volver a la lectura/i }).press("Enter");
  const reading = page.locator("#m2l1-lectura");
  await expect(reading).toHaveAttribute("open", "");
  await expect(reading.locator("summary")).toBeFocused();
  await expect(page).toHaveURL(/#m2-leccion-1$/);
  await page.reload();
  await expect(activity).toBeVisible();
});
