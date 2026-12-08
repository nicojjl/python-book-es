import fs from "node:fs";
import { expect, test } from "@playwright/test";

const catalog = JSON.parse(fs.readFileSync(new URL("../../ingles/data/lessons.json", import.meta.url), "utf8"));

for (const level of catalog.levels.slice(0, 2)) {
  const lessons = level.units.flatMap((unit) => unit.lessons);

  test(level.code + " ofrece lectura limpia en lecciones y repasos", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const article = page.locator("#chapter-article");

    for (const lesson of [lessons[0], lessons.find(({ kind }) => kind === "review")]) {
      await page.goto("/index.html#" + lesson.id);
      await expect(page.locator("body")).toHaveAttribute("data-lesson-id", lesson.lessonId);
      const stage = article.locator('section[aria-labelledby="stage-3"]');
      const toggle = stage.getByRole("toolbar").locator("#toggle-clean-reading-btn");
      const gloss = stage.locator(".microtext-body .gloss-btn").first();
      const popover = page.locator("#gloss-popover");
      await expect(toggle).toHaveAttribute("aria-pressed", "false");
      const underline = await gloss.evaluate((element) => getComputedStyle(element).borderBottomColor);
      await gloss.click();
      await expect(popover).toBeVisible();

      await toggle.click();
      await expect(toggle).toHaveAttribute("aria-pressed", "true");
      await expect(gloss).toBeVisible();
      await expect(gloss).toHaveCSS("border-bottom-color", "rgba(0, 0, 0, 0)");
      await expect(popover).toBeHidden();

      await toggle.click();
      await expect(toggle).toHaveAttribute("aria-pressed", "false");
      await expect(gloss).toHaveCSS("border-bottom-color", underline);
      await gloss.click();
      await expect(popover).toBeVisible();
    }

    for (const exam of lessons.filter(({ kind }) => kind === "exam")) {
      await page.goto("/index.html#" + exam.id);
      await expect(page.locator("body")).toHaveAttribute("data-lesson-id", exam.lessonId);
      await expect(article.locator("#toggle-clean-reading-btn")).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}
