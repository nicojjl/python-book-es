import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

test("reiniciar exige tres acciones independientes y se puede cancelar", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("pybook_progress", JSON.stringify(["portada"]));
    localStorage.setItem("pybook_exercise_drafts", JSON.stringify({ ejercicio: "print(42)" }));
    localStorage.setItem("readbook_completed_v1", JSON.stringify(["a1-u1-l1"]));
    localStorage.setItem("readbook_listening_completed_v1", JSON.stringify(["a1-u1-l1"]));
    localStorage.setItem("readbook_speaking_completed_v1", JSON.stringify(["a1-u1-l1"]));
    localStorage.setItem("readbook_theme_v1", JSON.stringify("paper"));
  });
  await page.goto("/index.html");
  const reset = page.locator("#reset-progress-btn");
  const status = page.locator("#reset-progress-status");
  const progress = page.locator("#progress-summary");
  await expect(progress).toHaveText("Python: 1 / 165 (1%)");
  const english = page.locator("#ingles-progress-summary");
  await expect(english).toHaveText(/^Inglés: [1-9]/);
  await reset.dblclick();
  await expect(reset).toHaveAttribute("data-confirming", "1");
  await expect(reset).toHaveCSS("background-color", "rgb(130, 31, 37)");
  await expect(status).toContainText("¿Estás seguro?");
  await expect(progress).toHaveText("Python: 1 / 165 (1%)");

  await reset.press("Escape");
  await expect(reset).toHaveAccessibleName("Reiniciar progreso");
  await reset.press("Enter");
  await reset.press("Enter");
  await expect(reset).toHaveAttribute("data-confirming", "2");
  await expect(status).toContainText("¿Seguro de nuevo?");
  await expect(progress).toHaveText("Python: 1 / 165 (1%)");
  await reset.press("Enter");
  await expect(progress).toHaveText("Python: 0 / 165 (0%)");
  await expect(reset).toHaveAccessibleName("Reiniciar progreso");
  await expect(english).toHaveText(/^Inglés: 0\//);
  const englishData = await page.evaluate(() => Object.fromEntries(
    ["completed", "listening_completed", "speaking_completed", "theme"]
      .map((key) => [key, JSON.parse(localStorage.getItem(`readbook_${key}_v1`))])
  ));
  expect(englishData).toEqual({ completed: null, listening_completed: null, speaking_completed: null, theme: "paper" });
  expect(await page.evaluate(() => localStorage.getItem("pybook_exercise_drafts"))).toBeNull();
});

test("los ticks, círculos y barras son verdes en los cuatro temas", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("pybook_progress", JSON.stringify(["m1-leccion-1"]));
    localStorage.setItem("readbook_completed_v1", JSON.stringify(["a1-u1-l1"]));
  });
  await page.goto("/index.html#m1-leccion-1");
  const chapter = page.locator('[data-chapter-status="m1-leccion-1"] svg');
  const module = page.locator('[data-module-status="mod-1"] svg circle').last();
  for (const theme of ["paper", "light", "coal", "ayu"]) {
    const green = theme === "light" ? "rgb(21, 128, 61)" : "rgb(134, 239, 172)";
    await page.evaluate((name) => window.PyBook.theme.applyTheme(name), theme);
    await expect(chapter).toHaveCSS("color", green);
    await expect(module).toHaveCSS("stroke", green);
    await expect(page.locator("#progress-bar")).toHaveCSS("background-color", green);
    await expect(page.locator("#ingles-progress-bar")).toHaveCSS("background-color", green);
  }
  await page.goto("/index.html#ingles-a1-u1-l1");
  const englishTick = page.locator('[data-chapter-row="ingles-a1-u1-l1"] .nav-status-icon');
  await expect(englishTick).toHaveText("✓");
  await expect(englishTick).toHaveCSS("color", "rgb(134, 239, 172)");
});
