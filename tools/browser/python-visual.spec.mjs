import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

test("resumen_python.py se puede trazar con resaltado real", async ({ page }) => {
  await page.goto("/index.html#m0-leccion-1");
  const playground = page.locator('[data-filename="resumen_python.py"]');
  await playground.getByRole("button", { name: /Paso a paso/ }).click();
  const next = playground.getByRole("button", { name: "Siguiente paso" });
  await expect(next).toBeVisible({ timeout: 30_000 });
  await next.click();
  await expect(playground.locator(".debug-code-line.is-active")).toBeVisible();
  await expect(playground.locator(".debug-code-line .tok-builtin").first()).toHaveText("print");
  await next.click();
  await expect(playground.locator(".debug-console-line")).toContainText("Áreas donde brilla Python:");
  await expect(playground.locator(".debug-empty[role=alert]")).toHaveCount(0);
});

test("la actividad de orden distingue cada requisito y admite secuencias equivalentes", async ({ page }) => {
  await page.goto("/index.html#m0-leccion-2");
  const sorter = page.locator("#m0-algo-sorter");
  const check = sorter.getByRole("button", { name: /Comprobar orden/ });
  await check.click();
  await expect(sorter.locator('[data-step-id="4"]')).toHaveClass(/is-bad/);
  await expect(sorter.locator('[data-step-id="4"] .algo-step-result')).toContainText("colocar la bolsita");
  await expect(sorter.locator('[data-step-id="3"]')).toHaveClass(/is-ok/);
  await expect(sorter.locator("#m0-algo-status")).toContainText("4 de 5");
  for (const [id, label] of [[4, "Bajar"], [2, "Subir"], [2, "Subir"], [3, "Subir"], [3, "Subir"]]) {
    await sorter.locator(`[data-step-id="${id}"]`).getByRole("button", { name: new RegExp(label) }).click();
  }
  await expect(sorter.locator(".algo-step-row.is-bad")).toHaveCount(0);
  await check.click();
  await expect(sorter.locator(".algo-step-row.is-ok")).toHaveCount(5);
  await expect(sorter.locator("#m0-algo-status")).toContainText("respeta todas las dependencias");
});

test("la pregunta se ve dentro de la tarjeta en móvil", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto("/index.html#m0-leccion-1");
  const card = page.locator("fieldset.quiz-question").first();
  await expect(card.locator("legend")).toBeVisible();
  const positions = await card.evaluate((field) => {
    const box = field.getBoundingClientRect();
    const heading = field.querySelector("legend").getBoundingClientRect();
    const answer = field.querySelector(".quiz-option").getBoundingClientRect();
    return { inset: heading.top - box.top, gap: answer.top - heading.bottom };
  });
  expect(positions.inset).toBeGreaterThan(6);
  expect(positions.gap).toBeGreaterThan(0);
});
