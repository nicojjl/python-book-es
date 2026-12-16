import { test, expect } from "@playwright/test";

test("Estima la lectura visible de las 29 clases", async ({ page, request }, testInfo) => {
  const catalog = await (await request.get("/optimizacion/data/catalog.json")).json();
  const counts = {};
  await page.goto("/#opt-o0-1");
  for (const { id, code, title } of catalog.modules.flatMap(({ lessons }) => lessons)) {
    await page.evaluate((lessonId) => { location.hash = lessonId; }, id);
    await expect(page.locator("#chapter-article h1")).toHaveText(title);
    counts[code] = await page.locator(".opt-sections-flow").evaluate((element) =>
      element.innerText.trim().split(/\s+/).length);
  }
  await testInfo.attach("lectura-optimizacion.json", { body: JSON.stringify(counts, null, 2), contentType: "application/json" });
  console.log("LECTURA OPT " + JSON.stringify(counts));
});
