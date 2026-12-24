import { expect, test } from "@playwright/test";

test("O1-1 Del encargo al modelo: stepper adaptado, 3 ejercicios, cierre y móvil", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/index.html#opt-o1-1", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#chapter-article h1")).toContainText("O1-1 · Del encargo al modelo");

  // Motor de animaciones adaptado (stepper.js)
  await observar(page, "opt-o1-1-anim");
  const stepper = page.locator("#opt-o1-1-anim");
  await expect(stepper).toHaveAttribute("role", "region");
  await expect(stepper.getByRole("button", { name: "Anterior" })).toBeDisabled();
  await expect(stepper.getByRole("button", { name: "Siguiente" })).toBeVisible();
  await expect(stepper.getByRole("button", { name: "Reproducir" })).toBeVisible();
  await expect(stepper.getByRole("button", { name: "Reiniciar" })).toBeVisible();
  await expect(stepper.getByLabel("Velocidad").locator("option")).toHaveText(["0.5×", "1×", "2×"]);
  await expect(stepper.locator(":scope > .stepper-status")).toContainText("Paso 1 de 4");
  await expect(stepper.locator("summary").filter({ hasText: "Explicación textual equivalente" })).toBeVisible();
  await expect(stepper.locator("summary").filter({ hasText: "Versión textual completa" })).toBeVisible();

  // Navegación por teclado y botón Reiniciar
  await stepper.focus();
  await stepper.press("ArrowRight");
  await expect(stepper.locator(":scope > .stepper-status")).toContainText("Paso 2 de 4");
  await stepper.getByRole("button", { name: "Reiniciar" }).click();
  await expect(stepper.locator(":scope > .stepper-status")).toContainText("Paso 1 de 4");

  // Práctica guiada: error de unidades -> correcto
  await page.locator('[data-g-ans="units"]').click();
  await expect(page.locator("#opt-o1-1-prac .opt-feedback")).toContainText("Error de unidades");
  await page.locator('[data-g-ans="ok"]').click();
  await expect(page.locator("#opt-o1-1-prac .opt-feedback")).toContainText("Correcto");

  // Ejercicio 1: error de dominio -> correcto
  await page.locator('input[name="o11-ex1"][value="domain"]').check();
  await page.locator("[data-check-ex1]").click();
  await expect(page.locator("[data-fb-ex1]")).toContainText("Error de dominio");
  await page.locator('input[name="o11-ex1"][value="ok"]').check();
  await page.locator("[data-check-ex1]").click();
  await expect(page.locator("[data-fb-ex1]")).toContainText("Correcto");

  // Ejercicio 2: error de desigualdad -> correcto
  await page.locator("[data-ex2-op1]").selectOption("<=");
  await page.locator("[data-ex2-op2]").selectOption("<=");
  await page.locator("[data-ex2-dom]").selectOption("nonneg");
  await page.locator("[data-check-ex2]").click();
  await expect(page.locator("[data-fb-ex2]")).toContainText("Error de desigualdad");
  await page.locator("[data-ex2-op1]").selectOption(">=");
  await page.locator("[data-check-ex2]").click();
  await expect(page.locator("[data-fb-ex2]")).toContainText("Correcto");

  // Ejercicio 3: plan óptimo (15, 20)
  await page.locator("[data-check-ex3]").click();
  await expect(page.locator("[data-fb-ex3] math").filter({ hasText: "1550" })).toContainText("Z*=1550");

  // Verificar móvil (360px) sin desborde horizontal
  await page.setViewportSize({ width: 360, height: 800 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
  expect(errors).toEqual([]);
});


async function observar(page, id) {
  const card = page.locator(`[data-opt-prediction="${id}"]`);
  const observation = card.getByRole("region", { name: "Observación" });
  await expect(observation).toBeHidden();
  await card.getByRole("textbox", { name: "Mi predicción" }).fill("El siguiente paso conserva las restricciones.");
  await card.getByRole("button", { name: "Observar" }).press("Enter");
  await expect(observation).toBeFocused();
  await expect(card.getByRole("textbox", { name: "Mi explicación" })).toBeVisible();
}
