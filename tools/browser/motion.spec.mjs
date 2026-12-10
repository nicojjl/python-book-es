import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block", reducedMotion: "no-preference" });

test("los controles responden y los paneles animan solo composición", async ({ page }) => {
  await page.goto("/index.html");
  const preferences = page.getByRole("button", { name: "Animaciones", exact: true });
  await expect(preferences).toHaveAttribute("aria-pressed", "true");

  for (const [button, panel] of [
    ["theme-toggle", "theme-menu"],
    ["search-toggle", "search-bar"],
    ["fov-toggle", "fov-menu"],
    ["pomodoro-toggle", "pomodoro-menu"],
  ]) {
    const control = page.locator(`#${button}`);
    const dialog = page.locator(`#${panel}`);
    await control.click();
    await expect(control).toHaveAttribute("aria-expanded", "true");
    await expect(dialog).toHaveCSS("animation-name", "ui-panel-in");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  }

  const github = page.getByRole("link", { name: "Repositorio en GitHub" });
  await expect(github).toHaveAttribute("href", "https://github.com/nicojjl/python-book-es");
  await expect(github).toHaveCSS("transition-property", "none");
});

for (const width of [390, 1280]) {
  test(`el índice se desplaza y mantiene su estado accesible a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/index.html");
    const toggle = page.locator("#sidebar-toggle");
    const sidebar = page.locator("#sidebar");
    await expect(sidebar).toHaveCSS("transition-property", "transform, visibility");
    await expect(toggle).toHaveAttribute("aria-expanded", width === 390 ? "false" : "true");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", width === 390 ? "true" : "false");
    if (width === 390) {
      await expect(sidebar).toBeVisible();
      await expect(page.locator("#sidebar-close")).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(toggle).toBeFocused();
    }
    await expect(sidebar).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  });
}

test("la preferencia persiste y el movimiento reducido del sistema prevalece", async ({ page }) => {
  await page.goto("/index.html");
  const button = page.getByRole("button", { name: "Animaciones", exact: true });
  const sidebar = page.locator("#sidebar");
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "false");
  await expect(sidebar).toHaveCSS("transition-property", "none");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await page.reload();
  await expect(button).toHaveAttribute("aria-pressed", "false");
  await page.locator("#theme-toggle").click();
  await expect(page.locator("#theme-menu")).toHaveCSS("animation-name", "none");
  await page.keyboard.press("Escape");
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(button).toHaveAttribute("aria-pressed", "false");
  await expect(button).toHaveAttribute("aria-disabled", "true");
  await expect(sidebar).toHaveCSS("transition-property", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(button).toHaveAttribute("aria-pressed", "true");
});

test("el botón responde al presionar incluso con CPU ralentizada", async ({ page }) => {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.goto("/index.html");
  const button = page.locator("#theme-toggle");
  await button.hover();
  await page.mouse.down();
  await expect(button).toHaveCSS("scale", "0.9");
  await page.mouse.up();
  await expect(button).toHaveCSS("scale", "none");
  await expect(page.locator("#theme-menu")).toBeVisible();
});
