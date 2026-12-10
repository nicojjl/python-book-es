import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

const examples = [
  ["m5-leccion-4", "m5-alias-copia", "Las listas que ven a, b y c", "M2 = [10]"],
  ["m7-leccion-2", "m7-llamada-pila", "No, falta calcular el argumento", "Resultado de f(g(2)): 6"],
  ["m9-leccion-3", "m9-archivo-try", "Sí, después de except", "También corre en la ruta exitosa"],
];

for (const [lesson, id, answer, result] of examples) {
  test(id + " conserva sus controles y su resultado a 375 px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/index.html#" + lesson);
    const stepper = page.locator('[data-anim="' + id + '"]');
    const speed = stepper.getByLabel("Velocidad");
    await expect(speed).toHaveValue("1");
    await speed.selectOption({ label: "2×" });
    await expect(stepper.getByRole("button", { name: "Reproducir" })).toBeDisabled();
    const steps = stepper.getByRole("button", { name: /^Paso \d+$/ });
    await steps.last().click();
    await expect(stepper.getByRole("button", { name: "Siguiente" })).toBeDisabled();
    await stepper.getByRole("button", { name: answer, exact: true }).click();
    await steps.last().click();
    await expect(stepper.getByText(result, { exact: false })).toBeVisible();
    expect(await stepper.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
  });
}
