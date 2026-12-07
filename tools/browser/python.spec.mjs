import { expect, test } from "@playwright/test";

test("ejecuta Python, corrige un ejercicio y conserva el progreso", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  const article = page.locator("#chapter-article");
  const playground = article.locator('.code-playground[data-filename="saludo_doble.py"]');
  const exercise = article.locator('[data-exercise-id="ej-m1-1-1"]');
  const editor = exercise.locator(".code-editor");
  const badge = exercise.getByText("Resuelto ✓", { exact: true });
  const markComplete = page.locator("#mark-complete-btn");
  const solution = [
    'print("Farmacia del Barrio")',
    'print("Turno confirmado para:", "María y Matías")',
  ].join("\n");

  await test.step("Abrir la lección y ejecutar el ejemplo", async () => {
    await page.goto("/#m1-leccion-1");
    await expect(article.getByRole("heading", { level: 1 })).toContainText("saludo.py");
    await playground.getByRole("button", { name: "Ejecutar" }).click();
    await expect(playground.locator(".code-output")).toContainText(
      "Paso 3: programa finalizado.",
      { timeout: 40_000 },
    );
  });

  await test.step("Comprobar el rechazo y la aprobación en el juez", async () => {
    const check = exercise.getByRole("button", { name: "Comprobar" });
    await expect(badge).toBeHidden();
    await editor.fill('print("Respuesta incorrecta")');
    await check.click();
    await expect(exercise.locator(".judge-summary.is-fail")).toBeVisible();
    await expect(badge).toBeHidden();

    await editor.fill(solution);
    await check.click();
    await expect(exercise.locator(".judge-summary.is-ok")).toBeVisible();
    await expect(badge).toBeVisible();
  });

  await test.step("Recargar y verificar el progreso guardado", async () => {
    await expect(markComplete).toHaveAttribute("aria-pressed", "false");
    await markComplete.click();
    await expect(markComplete).toHaveAttribute("aria-pressed", "true");

    await page.reload();
    await expect(markComplete).toHaveAttribute("aria-pressed", "true");
    await expect(badge).toBeVisible();
    expect(errors).toEqual([]);
  });
});
