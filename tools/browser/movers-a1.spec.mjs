import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 850 } });

test("Movers A1: dos escuchas, 25 respuestas y revisión después de entregar", async ({ page }) => {
  await page.addInitScript(() => {
    const synthesis = new EventTarget();
    Object.assign(synthesis, {
      getVoices: () => [],
      cancel() {},
      speak(utterance) { setTimeout(() => utterance.onend?.(), 0); },
    });
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: synthesis });
    window.SpeechSynthesisUtterance = class {};
  });
  await page.goto("/#ingles-listening-a1-simulacro-movers");
  const quiz = page.locator("[data-movers-listening]");
  await expect(quiz.locator("fieldset")).toHaveCount(25);
  await page.locator('[data-movers-jump="3"]').click();
  await expect(quiz.locator('[data-movers-part="3"] h2')).toBeFocused();
  const play = quiz.locator('[data-control="play"]').first();
  await play.click();
  await expect(play).toContainText("1 disponible");
  await play.click();
  await expect(play).toBeDisabled();
  await expect(play).toHaveText("Dos escuchas utilizadas");
  const review = page.getByRole("button", { name: "Revisar transcripción" });
  await expect(review).toBeDisabled();
  for (const field of await quiz.locator("fieldset").all()) {
    const answer = (await field.getAttribute("data-answer")).split("|")[0];
    const text = field.locator('input[type="text"]');
    if (await text.count()) await text.fill(answer);
    else await field.locator(`input[value="${answer}"]`).check();
  }
  await expect(quiz.locator("[data-movers-answered]")).toHaveText("25 de 25 respondidas");
  await page.getByRole("button", { name: "Corregir mis respuestas" }).click();
  await expect(quiz.locator("[data-listening-result]")).toContainText("25/25");
  await review.click();
  await expect(page.locator("#movers-review")).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("Movers A1: cuatro tareas abiertas y progreso revisado en Speaking", async ({ page }) => {
  await page.goto("/#ingles-speaking-a1-simulacro-movers");
  const exam = page.locator("[data-movers-speaking]");
  const parts = exam.locator("[data-movers-speaking-part]");
  await expect(parts).toHaveCount(4);
  await exam.locator('[data-movers-jump="2"]').click();
  await expect(parts.nth(1).locator("h2")).toBeFocused();
  const save = exam.getByRole("button", { name: "Guardar práctica revisada" });
  await save.click();
  const status = exam.locator("[data-movers-finish-status]");
  await expect(status).toContainText("Revisa las cuatro partes");
  for (const part of await parts.all()) {
    await part.getByRole("textbox").fill("This is my answer.");
    await part.getByText("Revisar mi respuesta", { exact: true }).click();
    await part.getByRole("checkbox", { name: "Revisé esta parte" }).check();
  }
  await save.click();
  await expect(status).toHaveText("Práctica revisada.");
  await page.reload();
  await expect(status).toHaveText("Práctica revisada.");
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
