import { expect, test } from "@playwright/test";

test("el PL acotado admite certificado Blood sin cargar el runtime Python", async ({ page }) => {
  const runtimeRequests = [];
  page.on("request", request => {
    if (request.url().includes("pyodide.js")) runtimeRequests.push(request.url());
  });
  await page.goto("/#opt-o11-1");
  const panel = page.locator("[data-opt-highs]");
  await panel.getByLabel("Tu solución manual, opcional").fill("[6,4]");
  await panel.getByRole("button", { name: "Resolver" }).click();
  const result = panel.getByRole("status");
  await expect(result).toContainText("Óptimo certificado");
  await expect(result).toContainText("Motor: Blood");
  await expect(result).toContainText("Valor -560");
  await expect(result).toContainText("Holguras [0, 0]");
  expect(runtimeRequests).toHaveLength(0);
});

test("el modelo entero acotado usa Blood y conserva el óptimo", async ({ page }) => {
  await page.goto("/#opt-o11-1");
  const panel = page.locator("[data-opt-highs]");
  await panel.getByLabel("Modelo de ejemplo").selectOption("MILP con óptimo entero");
  await panel.getByRole("button", { name: "Resolver" }).click();
  const result = panel.getByRole("status");
  await expect(result).toContainText("Óptimo certificado");
  await expect(result).toContainText("Motor: Blood");
  await expect(result).toContainText("Valor -11");
});
