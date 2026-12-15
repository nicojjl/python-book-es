import { expect, test } from "@playwright/test";

test("O1-1 Del encargo al modelo: animación, 3 ejercicios, cierre y móvil", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/index.html#opt-o1-1", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#chapter-article h1")).toContainText("O1-1 · Del encargo al modelo");

  // Animación paso a paso
  const animNext = page.locator("[data-anim-next]");
  await expect(animNext).toBeVisible();
  await animNext.click();
  await expect(page.locator(".opt-anim-target")).toContainText("x1 >= 0");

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
  await expect(page.locator("[data-fb-ex3]")).toContainText("Z* = 1550");

  // Verificar que en móvil (360px) no hay desborde horizontal del documento
  await page.setViewportSize({ width: 360, height: 800 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
  expect(errors).toEqual([]);
});
