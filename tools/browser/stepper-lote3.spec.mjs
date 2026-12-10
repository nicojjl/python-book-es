import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

const lessons = {
  "m10-leccion-1": ["m10-aaa"],
  "m10-leccion-3": ["m10-caso-limite"],
  "m11-leccion-1": ["m11-enumerate-zip"],
  "m11-leccion-2": ["m11-comprension", "m11-conjuntos"],
  "m12-leccion-1": ["m12-despacho-dict", "m12-funcion-como-valor"],
  "m13-proyecto-minibanco": ["m13-minibanco-deposito"],
  "m14-leccion-2": ["m14-with-recurso"],
  "m14-leccion-3": ["m14-excepcion-timeline"],
};

test("las diez animaciones usan los controles compartidos a 375 px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [lesson, ids] of Object.entries(lessons)) {
    await page.goto("/index.html#" + lesson);
    for (const id of ids) {
      const stepper = page.locator('[data-anim="' + id + '"]');
      await expect(stepper).toHaveAttribute("role", "region");
      const speed = stepper.getByLabel("Velocidad");
      await expect(speed).toHaveValue("1");
      await expect(speed.locator("option")).toHaveText(["0.5×", "1×", "2×"]);
      await expect(stepper.getByRole("button", { name: "Reproducir" })).toBeDisabled();
      await expect(stepper.locator(":scope > .stepper-status")).toHaveText(/Paso 1 de (?:[6-9]|1[0-2])\./);
      expect(await stepper.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
    }
  }
});

test("el depósito conserva el saldo al validar y el gestor cierra en las dos rutas", async ({ page }) => {
  await page.goto("/index.html#m13-proyecto-minibanco");
  const bank = page.getByRole("region", { name: "Sigue un depósito en Mini Banco" });
  await bank.getByRole("button", { name: "Paso 6", exact: true }).click();
  await expect(bank.getByText(/saldo anterior: 10.000/)).toBeVisible();
  await expect(bank.getByRole("button", { name: "Siguiente" })).toBeDisabled();
  await bank.getByRole("button", { name: "Queda intacto y se lanza ValueError" }).click();
  await bank.getByRole("button", { name: "Siguiente" }).click();
  await expect(bank.getByText("_saldo = 10.000 + 5.000 = 15.000 CLP")).toBeVisible();

  await page.goto("/index.html#m14-leccion-2");
  const resource = page.getByRole("region", { name: "with libera el recurso en ambas salidas" });
  await resource.getByRole("button", { name: "Paso 5", exact: true }).click();
  await resource.getByRole("button", { name: "En ambos casos", exact: true }).click();
  await resource.getByRole("button", { name: "Paso 5", exact: true }).click();
  await expect(resource.getByText("archivo.closed → True", { exact: true })).toHaveCount(2);
});
