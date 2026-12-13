import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const englishKeys = ["readbook_completed_v1", "readbook_leitner_v1", "readbook_diagnostic_v1"];

async function assess(container, correctCount = Infinity) {
  const fields = await container.locator(".quiz-question").all();
  for (const [index, question] of fields.entries()) {
    const correct = await question.getAttribute("data-answer");
    const inputs = question.locator('input[type="radio"]');
    const input = index < correctCount
      ? inputs.and(question.locator('[value="' + correct + '"]'))
      : inputs.and(question.locator(':not([value="' + correct + '"])')).first();
    await input.check();
    const evidence = await question.getAttribute("data-evidence");
    if (evidence) await question.locator(".quiz-evidence-select").selectOption(evidence);
  }
}

for (const [width, height, level, diagnosticCorrect] of [
  [1280, 900, "c1", 2],
  [1280, 900, "c2", 4],
  [390, 844, "c1", 2],
  [390, 844, "c2", 4],
]) {
  test("Recorrido " + level.toUpperCase() + " a " + width + " px con examen y respaldo", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width, height },
      isMobile: width === 390,
      hasTouch: width === 390,
      acceptDownloads: true,
    });
    const page = await context.newPage();
    try {
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      page.on("console", message => {
        if (message.type() === "error") errors.push(message.text());
      });
      const article = page.locator("#chapter-article");

      const visit = async (id, lessonId) => {
        await page.goto("/index.html#" + id);
        if (lessonId) await expect(page.locator("body")).toHaveAttribute("data-lesson-id", lessonId);
        await expect(article.getByRole("heading", { level: 1 })).toBeVisible();
      };
      const verifyWidth = async () => {
        const layout = await page.evaluate(() => ({
          viewport: innerWidth,
          document: document.documentElement.scrollWidth,
          body: document.body.scrollWidth,
        }));
        expect(layout.viewport).toBe(width);
        expect(Math.max(layout.document, layout.body)).toBeLessThanOrEqual(width);
      };

      await visit("m0-leccion-1");
      await page.locator("#mark-complete-btn").click();
      await visit("ingles-diagnostico", "diagnostico");
      await verifyWidth();
      for (const [stage, correct] of [["a2b1", 4], ["b2", 4], ["c1", diagnosticCorrect]]) {
        if (stage === "c1") await article.locator("#diag-go-c1-btn").click();
        const form = article.locator('form[data-stage-form="' + stage + '"]');
        await expect(form).toBeVisible();
        await assess(form, correct);
        await form.locator('[type="submit"]').click();
      }

      const recommendation = article.locator("#diag-start-link");
      await expect(recommendation).toHaveAttribute("href", "#ingles-" + level + "-u1-l1");
      await recommendation.click();
      await expect(page.locator("body")).toHaveAttribute("data-lesson-id", level + "-u1-l1");
      await verifyWidth();
      await expect(article.locator('.quiz-question[data-skill="main"]')).toHaveCount(1);
      await expect(article.locator('.quiz-question[data-evidence]')).toHaveCount(1);

      const word = article.locator('.gloss-btn[data-kind="trap"]').first();
      const key = "en:" + await word.getAttribute("data-term");
      await word.click();
      const glossary = page.locator("#gloss-popover");
      await expect(glossary.locator(".gloss-pop-hint-en")).toBeVisible();
      await expect(glossary.locator(".gloss-pop-es")).toBeHidden();
      await glossary.locator("#gloss-reveal-es-btn").click();
      await expect(glossary.locator(".gloss-pop-es")).toBeVisible();
      await glossary.locator("#gloss-save-btn").click();
      await expect(glossary.locator("#gloss-save-btn")).toContainText("En Leitner");
      await glossary.locator("#gloss-close-btn").click();

      await visit("ingles-c2-u3-l1", "c2-u3-l1");
      await verifyWidth();
      const stanza = article.locator(".poem-stanza[data-para]").first();
      await expect(stanza).not.toContainText("Paragraph");
      expect(await stanza.evaluate(node => getComputedStyle(node, "::before").display)).not.toBe("none");
      const toggle = article.locator("#toggle-clean-reading-btn");
      await toggle.click();
      await expect(toggle).toHaveAttribute("aria-pressed", "true");
      expect(await stanza.evaluate(node => getComputedStyle(node, "::before").display)).toBe("none");
      await expect(article.locator('.quiz-evidence-select option[value="Párrafo 2"]')).toHaveCount(1);
      await verifyWidth();

      const examId = level + "-evaluacion-a";
      await visit("ingles-" + examId, examId);
      await verifyWidth();
      const exam = article.locator(".quiz-box");
      await expect(exam.locator(".quiz-question")).toHaveCount(20);
      await assess(exam);
      await article.locator("#check-quiz-btn").click();
      await expect(article.locator("#quiz-summary")).toContainText("20/20 respuestas correctas");
      const pass = article.locator("#exam-pass-box");
      await expect(pass).toBeVisible();
      await pass.getByRole("link").click();
      await expect(page.locator("body")).toHaveAttribute("data-lesson-id", level === "c1" ? "c2-u1-l1" : "diagnostico");
      await verifyWidth();

      if (width === 390) await page.locator("#sidebar-toggle").click();
      const downloadEvent = page.waitForEvent("download");
      await page.locator("#export-progress-btn").click();
      const downloaded = await downloadEvent;
      const json = readFileSync(await downloaded.path(), "utf8");
      const snapshot = JSON.parse(json);
      expect(snapshot.schema).toBe("pybook_progress_export_v1");
      expect(snapshot.completed).toContain("m0-leccion-1");
      expect(snapshot.readbook.diagnostic.targetHash).toBe("#ingles-" + level + "-u1-l1");
      expect(snapshot.readbook.completed).toEqual(expect.arrayContaining(["diagnostico", examId]));
      expect(snapshot.readbook.leitner.boxes[key]).toBeTruthy();

      await page.evaluate(keys => {
        for (const key of keys) localStorage.removeItem(key);
        window.PyBook.storage.set(window.PyBook.storage.KEYS.PROGRESS.key, []);
      }, englishKeys);
      page.on("dialog", dialog => dialog.accept());
      const loaded = page.waitForEvent("load");
      await page.locator("#import-progress-file").setInputFiles({
        name: downloaded.suggestedFilename(),
        mimeType: "application/json",
        buffer: Buffer.from(json),
      });
      await loaded;
      await expect.poll(() => page.evaluate(keys =>
        keys.map(key => JSON.parse(localStorage.getItem(key))), englishKeys)).toEqual([
        snapshot.readbook.completed,
        snapshot.readbook.leitner,
        snapshot.readbook.diagnostic,
      ]);
      await expect.poll(() => page.evaluate(() => window.PyBook.getCompletedSet().has("m0-leccion-1"))).toBe(true);
      expect(errors).toEqual([]);
    } finally {
      await context.close();
    }
  });
}
