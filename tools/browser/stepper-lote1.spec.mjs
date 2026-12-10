import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

test("los doce montajes del Lote 1 están disponibles en móvil", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 850 });
  const lessons = {
    "m0-leccion-2": ["m0-ordenar-algoritmo", "m0-instruccion-imposible"],
    "m1-leccion-2": ["m1-input-print"],
    "m1-leccion-3": ["m1-fstring"],
    "m1-leccion-4": ["m1-str-vs-int"],
    "m2-leccion-1": ["m2-indices"],
    "m2-leccion-3": ["m2-sort-vs-sorted"],
    "m3-leccion-4": ["m2-slices"],
    "m3-leccion-1": ["m3-acumulador"],
    "m3-leccion-3": ["m3-for-range", "m3-bucle-anidado"],
    "m4-leccion-3": ["m4-if-elif-else"],
  };
  for (const [lesson, ids] of Object.entries(lessons)) {
    await page.goto("/index.html#" + lesson);
    for (const id of ids) {
      const activity = page.locator('[data-anim="' + id + '"]');
      await expect(activity).toHaveAttribute("role", "region");
      await expect(activity.getByRole("button", { name: "Reproducir" })).toBeDisabled();
      await expect(activity.locator(":scope > .stepper-status")).toHaveText(/Paso 1 de (?:[6-9]|1[0-2])\./);
      await expect(activity.getByLabel("Velocidad")).toHaveValue("1");
      expect(await activity.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    }
  }
});

test("la receta detecta dependencias y acepta dos órdenes diferentes", async ({ page }) => {
  await page.goto("/index.html#m0-leccion-2");
  const activity = page.locator('[data-anim="m0-ordenar-algoritmo"]');
  const check = activity.getByRole("button", { name: "Comprobar orden" });
  await check.click();
  await expect(activity.getByText(/Falta un paso anterior/).first()).toBeVisible();
  const rows = activity.locator(".stepper-order li");
  async function order(labels) {
    for (let target = 0; target < labels.length; target++) {
      const row = rows.filter({ has: page.getByText(labels[target], { exact: true }) });
      const up = row.getByRole("button", { name: /^Subir/ });
      while (await row.evaluate((el) => Array.from(el.parentElement.children).indexOf(el)) > target) {
        await up.click();
      }
    }
    await check.click();
    await expect(rows.filter({ has: page.getByText("✓ Requisitos en orden", { exact: true }) })).toHaveCount(6);
  }
  await order(["Llenar el hervidor", "Calentar el agua", "Preparar la taza", "Poner café en la taza", "Verter el agua caliente", "Servir el café"]);
  await order(["Preparar la taza", "Poner café en la taza", "Llenar el hervidor", "Calentar el agua", "Verter el agua caliente", "Servir el café"]);
});
