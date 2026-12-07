import fs from "node:fs";
import { expect, test } from "@playwright/test";

const manifest = JSON.parse(fs.readFileSync(new URL("../../ingles/data/lessons.json", import.meta.url), "utf8"));
const lessons = manifest.levels.find((level) => level.code === "B1").units.flatMap((unit) => unit.lessons);
const exams = lessons.filter(({ kind }) => kind === "exam");

test("B1 abre las 40 lecciones y las dos versiones de la evaluación", async ({ page }) => {
  expect(lessons.filter(({ kind }) => kind !== "exam")).toHaveLength(39);
  expect(exams.map(({ lessonId }) => lessonId)).toEqual(["b1-evaluacion-a", "b1-evaluacion-b"]);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  const article = page.locator("#chapter-article");
  for (const lesson of lessons) {
    await test.step(lesson.shortTitle, async () => {
      await page.goto("/#" + lesson.id);
      await expect(page.locator("body")).toHaveAttribute("data-lesson-id", lesson.lessonId);
      await expect(article.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(article.locator(".quiz-question")).toHaveCount(lesson.questions ?? 5);
      if (lesson.kind === "exam") {
        await expect(article.locator(".microtext-body")).toHaveCount(3);
        await expect(article.locator(".gloss-btn")).toHaveCount(0);
        await expect(article.locator("#exam-timer-display")).toHaveText("30:00");
      } else {
        await expect(article.locator(".microtext-body").first()).toBeVisible();
      }
    });
  }
  expect(errors).toEqual([]);
});

for (const exam of exams) {
  test(exam.shortTitle + " exige la evidencia y aprueba con 15/20", async ({ page }) => {
    await page.goto("/#" + exam.id);
    const article = page.locator("#chapter-article");
    const timer = article.locator("#exam-timer-display");
    await expect(timer).toHaveText("30:00");
    await article.locator("#exam-timer-start").click();
    await expect(timer).toHaveText(/^29:/);
    await article.locator("#exam-timer-reset").click();
    await expect(timer).toHaveText("30:00");
    await expect(article.locator("#exam-timer-status")).toHaveText("Listo (30 min)");

    const questions = article.locator(".quiz-question");
    await expect(questions).toHaveCount(20);
    const questionsWithEvidence = article.locator(".quiz-question[data-evidence]");
    expect(await questionsWithEvidence.count()).toBeGreaterThan(0);
    const fields = await Promise.all((await questions.all()).map(async (field) => ({
      field,
      answer: await field.getAttribute("data-answer"),
      evidence: await field.getAttribute("data-evidence"),
    })));

    for (const [index, { field, answer }] of fields.entries()) {
      const value = index < 15 ? answer : "abc".split("").find((letter) => letter !== answer);
      await field.locator('input[value="' + value + '"]').check();
    }
    const submit = article.locator("#check-quiz-btn");
    const result = article.locator("#quiz-summary");
    await submit.click();
    await expect(result).toContainText("Selecciona la evidencia");

    for (const { field, evidence } of fields) {
      if (evidence) await field.locator(".quiz-evidence-select").selectOption(evidence);
    }
    const firstEvidence = fields.find(({ evidence }) => evidence);
    const wrongEvidence = firstEvidence.evidence === "Párrafo 1" ? "Párrafo 2" : "Párrafo 1";
    await firstEvidence.field.locator(".quiz-evidence-select").selectOption(wrongEvidence);
    await submit.click();
    await expect(result).toContainText("14/20");
    await expect(result).toContainText("No alcanzado el 75%");
    await expect(article.locator("#exam-pass-box")).toBeHidden();
    await expect(article.locator("#exam-retry-box a")).toHaveAttribute("href", "#" + exam.parallelId);

    await firstEvidence.field.locator(".quiz-evidence-select").selectOption(firstEvidence.evidence);
    await submit.click();
    await expect(result).toContainText("15/20");
    await expect(result).toContainText("Aprobado (>= 75%)");
    await expect(article.locator("#exam-pass-box")).toBeVisible();
    await expect(article.locator("#exam-retry-box")).toBeHidden();
  });
}
