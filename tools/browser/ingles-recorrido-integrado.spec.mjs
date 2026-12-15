import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

async function gradeStage(article, stage, correctCount) {
  const form = article.locator(`form[data-stage-form="${stage}"]`);
  await expect(form).toBeVisible();
  const questions = await form.locator(".quiz-question").all();
  for (const [index, question] of questions.entries()) {
    const correct = await question.getAttribute("data-answer");
    const option = index < correctCount
      ? question.locator(`input[value="${correct}"]`)
      : question.locator(`input[type="radio"]:not([value="${correct}"])`).first();
    await option.check();
  }
  await form.locator('[type="submit"]').click();
}

test("Recorrido integrado: diagnóstico → plan semanal → práctica, Writing y Speaking", async ({ page }) => {
  // 1. Diagnóstico adaptativo -> recomienda A2
  await page.goto("/index.html#ingles-diagnostico");
  await expect(page.locator("body")).toHaveAttribute("data-lesson-id", "diagnostico");
  const article = page.locator("#chapter-article");
  await gradeStage(article, "a2b1", 2);
  await expect(article.locator("#diag-start-link")).toHaveText(/Inglés A2/);

  // 2. Plan semanal en /ingles/index.html usando diagnóstico guardado
  await page.goto("/ingles/index.html");
  const planner = page.locator("#study-goal-root");
  await expect(planner).toBeVisible();
  await planner.locator("#planner-target-level").selectOption("B1");
  await planner.locator("#planner-minutes-day").fill("30");
  await planner.getByRole("button", { name: /Guardar meta y generar plan/ }).click();

  await expect(planner).toContainText("Nivel actual estimado: A2");
  await expect(planner).toContainText("Meta: B1 · 30 min/día");
  const dayCards = planner.locator(".planner-week-grid .learning-report-card");
  expect(await dayCards.count()).toBeGreaterThanOrEqual(1);
  await expect(planner.locator(".planner-task-item")).toHaveCount(14);

  const firstCheckbox = planner.locator('.planner-task-item input[type="checkbox"]').first();
  await firstCheckbox.check();
  await expect(firstCheckbox).toBeChecked();
  await page.reload();
  await expect(planner.locator('.planner-task-item input[type="checkbox"]').first()).toBeChecked();

  // 3. Centro de práctica: Banco de errores, Gramática y Piloto
  await page.goto("/ingles/practica/index.html");
  await expect(page.locator("#pr-app h1")).toContainText("Centro de Estrategia, Gramática y Errores");
  await page.getByRole("button", { name: "Generar error de ejemplo para practicar" }).click();
  await expect(page.locator("#pr-app")).toContainText("Despite the heavy rain");

  await page.getByRole("tab", { name: /Ruta de gramática/ }).click();
  await page.locator("#pr-app select").selectOption("B2");
  const grammarInput = page.locator('#pr-app input[type="text"]').nth(2);
  await grammarInput.fill("Despite the cold weather, we went out.");
  await page.getByRole("button", { name: "Comprobar producción activa" }).nth(2).click();
  await expect(page.locator("#pr-app")).toContainText("¡Bien! Incluye la estructura clave");

  // 4. Navegar a Writing desde Práctica
  await page.locator('header a[href="../writing/index.html"]').click();
  await expect(page).toHaveURL(/\/ingles\/writing\/index\.html$/);
  await expect(page.locator("#wc-app h1")).toContainText("Curso de Writing");
  await page.locator("#wc-level-select").selectOption("B1");
  await page.getByRole("tab", { name: /3\. Borrador v1/ }).click();
  const draftBox = page.locator("#wc-app textarea.wc-textarea");
  await draftBox.fill("Hi Sam, thanks for your email about the weekend plan in the park.");
  await expect(page.locator("#wc-app .wc-counter")).toContainText("13 palabras");
  await page.getByRole("tab", { name: /4\. Rúbrica 0–5/ }).click();
  await expect(page.locator("#wc-app")).toContainText("Puntaje orientativo actual:");

  // 5. Navegar a Speaking simulado desde Writing
  await page.locator('header a[href="../speaking/simulacro.html"]').click();
  await expect(page).toHaveURL(/\/ingles\/speaking\/simulacro\.html$/);
  await expect(page.locator("#sp-app h1")).toBeVisible();
  await expect(page.locator("#sp-app")).toContainText("el reconocimiento de voz del navegador NO evalúa pronunciación");
});
