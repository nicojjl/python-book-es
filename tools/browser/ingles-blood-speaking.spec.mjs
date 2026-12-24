import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

test("Speaking usa Blood en el libro y conserva la distancia", async ({ page }) => {
  await page.goto("/#ingles-speaking-a1-u1-l1");
  await expect.poll(() => page.evaluate(() => window.ReadBookSpeakingScore?.bloodReady ?? false)).toBe(true);
  expect(await page.evaluate(() => window.ReadBookSpeakingScore.editDistance("kitten", "sitting"))).toBe(3);
});

test("Speaking mantiene la evaluación si no se puede cargar WebAssembly", async ({ page }) => {
  await page.route("**/speaking-blood.wasm", route => route.abort());
  await page.goto("/#ingles-speaking-a1-u1-l1");
  await expect.poll(() => page.evaluate(() => Boolean(window.ReadBookSpeakingScore?.bloodReady))).toBe(true);
  expect(await page.evaluate(() => window.ReadBookSpeakingScore.bloodReady)).toBe(false);
  expect(await page.evaluate(() => window.ReadBookSpeakingScore.editDistance("kitten", "sitting"))).toBe(3);
});
