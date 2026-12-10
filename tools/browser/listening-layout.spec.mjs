import { expect, test } from "@playwright/test";

test("las herramientas laterales se pliegan y se recuperan con el teclado", async ({ page }) => {
  await page.goto("./index.html");
  const toggle = page.getByText("Herramientas del curso", { exact: true });
  const progress = page.getByRole("link", { name: "Mi progreso" });
  await expect(progress).toBeVisible();
  await toggle.focus();
  await toggle.press("Enter");
  await expect(progress).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.press("Space");
  await expect(progress).toBeVisible();
});

for (const width of [390, 1280]) {
  test(`Listening C2 mantiene los controles y oculta la transcripcion a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("./index.html#ingles-listening-c2-u1-l1");
    await expect(page.getByRole("heading", { name: /Mesa redonda period/ })).toBeVisible();
    await expect(page.locator(".listening-timeline progress")).toBeVisible();
    const transcript = page.locator("[data-listening-transcript]");
    await expect(transcript).toBeHidden();
    await page.getByRole("button", { name: /Revisar resumen/ }).click();
    await expect(transcript).toBeVisible();
    await expect(transcript.locator("ol")).toBeHidden();
    await transcript.locator("summary").click();
    await expect(transcript.locator("ol")).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    expect(overflow).toBe(false);
  });
}
