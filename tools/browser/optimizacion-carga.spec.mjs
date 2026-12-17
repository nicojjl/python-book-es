import { test, expect } from "@playwright/test";

test("Mide la carga visible de las 29 clases de Optimización", async ({ page, request }, info) => {
  test.setTimeout(180_000);
  const catalog = await (await request.get("/optimizacion/data/catalog.json")).json();
  const curriculum = await (await request.get("/optimizacion/curriculum.json")).json();
  const report = [];
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/#opt-o0-1");
  for (const { id, code, title, teaches } of catalog.modules.flatMap(({ lessons }) => lessons)) {
    await page.evaluate((route) => { location.hash = route; }, id);
    await expect(page.locator("#chapter-article h1")).toHaveText(title);
    // Lesson IDs identify navigation, so the O and number must stay in the same text node.
    await expect(page.locator("#chapter-article h1 math"), code).toHaveCount(0);
    const size = await page.locator(".opt-sections-flow").evaluate((flow) => {
      const headings = [...flow.querySelectorAll("h2,h3,h4")]
        .filter((heading) => heading.getClientRects().length)
        .map((heading) => ({ top: heading.getBoundingClientRect().top, text: heading.innerText }))
        .sort((a, b) => a.top - b.top);
      const windowCounts = headings.map(({ top }) =>
        headings.filter((entry) => entry.top >= top && entry.top < top + 800));
      const densest = windowCounts.reduce((max, group) => group.length > max.length ? group : max, []);
      return { words: flow.innerText.trim().split(/\s+/).length, density: densest.length,
        hotspots: densest.length > 4 ? densest.map(({ text }) => text) : [] };
    });
    expect(size.density, code).toBeLessThanOrEqual(4);
    expect(Math.ceil(size.words / 170), code).toBeLessThanOrEqual(25);
    const unrendered = await page.locator("#chapter-article [data-opt-math]").evaluateAll((nodes) =>
      nodes.filter((node) => !node.querySelector("math") || !node.textContent.trim())
        .map((node) => node.textContent));
    expect(unrendered, `Fórmulas declaradas en ${code}`).toEqual([]);
    const declared = Object.values(curriculum.skillGlossary).filter(({ source }) => source === code).length;
    report.push({ code, ...size, declaredSkills: declared + new Set(teaches).size });
  }
  await info.attach("carga-optimizacion.json", {
    body: JSON.stringify(report, null, 2), contentType: "application/json",
  });
  console.log("CARGA OPT " + JSON.stringify(report));
});
