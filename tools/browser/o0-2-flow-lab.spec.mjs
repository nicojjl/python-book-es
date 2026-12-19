import { test, expect } from "@playwright/test";

test("O0-2 requiere una predicción nueva y comprueba la capacidad", async ({ page }) => {
  await page.goto("/#opt-o0-2");
  const lab = page.getByRole("region", { name: "Laboratorio interactivo de dos flujos" });
  const result = lab.locator("#o02-result");
  const feedback = lab.locator("#o02-pred-fb");
  const check = lab.getByRole("button", { name: /comprobar predicción/i });
  const cases = [
    { label: "Caso: flujo uno 2, flujo dos 3", choice: "Interior", usage: 7, slack: "3" },
    { label: "Caso: flujo uno 3, flujo dos 4", choice: "Frontera", usage: 10, slack: "0" },
    { label: "Caso: flujo uno 4, flujo dos 3", choice: "Exterior", usage: 11, slack: "[-−]1" },
  ];

  for (const { label, choice, usage, slack } of cases) {
    await lab.getByRole("button", { name: label }).click();
    await expect(result).toBeHidden();
    await expect(lab.locator('input[type="radio"]:checked')).toHaveCount(0);
    await check.press("Enter");
    await expect(feedback).toContainText("Elige primero");
    await expect(result).toBeHidden();
    await lab.getByRole("radio", { name: choice, exact: true }).check();
    await check.press("Enter");
    await expect(feedback).toHaveAttribute("data-state", "ok");
    await expect(result).toBeVisible();
    await expect(result).toContainText(new RegExp(`=\\s*${usage}.*Holgura:\\s*${slack}`));
  }

  await lab.locator("#o02-x1").press("ArrowLeft");
  await expect(result).toBeHidden();
  await expect(lab.locator('input[type="radio"]:checked')).toHaveCount(0);
  await lab.getByRole("radio", { name: "Exterior", exact: true }).check();
  await check.press("Enter");
  await expect(feedback).toHaveAttribute("data-state", "err");
  await expect(result).toContainText("interior");
  await lab.locator("details summary").press("Enter");
  await expect(lab.locator("details tbody tr")).toHaveCount(3);
});
