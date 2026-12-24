import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

test("Anki carga el núcleo Blood dentro del libro y conserva prioridades", async ({ page }) => {
  await page.goto("/#ingles-anki");
  await expect.poll(() => page.evaluate(() => window.ReadBook?.ankiScheduler?.bloodReady ?? false)).toBe(true);
  const selected = await page.evaluate(() => {
    const now = 1000;
    const scheduler = window.ReadBook.ankiScheduler;
    const cards = [{ id: "new" }, { id: "review" }, { id: "learning" }];
    const states = new Map([
      ["review", { state: "review", due: 10 }],
      ["learning", { state: "learning", due: 15 }],
    ]);
    return scheduler.pickNextCard(cards, states, null, { newPerDay: 1, reviewPerDay: 1 }, now);
  });
  expect(selected.card.id).toBe("learning");
  expect(selected.bucket).toBe("learning");
});
