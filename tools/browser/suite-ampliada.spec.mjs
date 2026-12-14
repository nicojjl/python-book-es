import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Suite ampliada T11 + T12", () => {
  test("escritorio: 4 temas, teclado Escape+Tab/Ctrl+M, bucle infinito y export/import", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/#m1-leccion-1");
    await expect(page.locator("#chapter-article h1")).toBeVisible();

    for (const theme of ["paper", "light", "coal", "ayu"]) {
      await page.evaluate((t) => window.PyBook?.theme?.applyTheme?.(t), theme);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    }

    const exercise = page.locator('[data-exercise-id="ej-m1-1-1"]');
    const editor = exercise.locator(".code-editor");
    await editor.focus();
    await page.keyboard.press("Control+m");
    await page.keyboard.press("Control+m");
    await page.keyboard.press("Escape");
    await page.keyboard.press("Tab");
    const activeIsEditor = await editor.evaluate((el) => document.activeElement === el);
    expect(activeIsEditor).toBe(false);

    // Bucle infinito cancelado
    const pg = page.locator('.code-playground').first();
    const pgEd = pg.locator(".code-editor");
    await pgEd.fill("while True:\n    pass");
    await pg.getByRole("button", { name: "Ejecutar" }).click();
    await expect(pg.locator(".code-output")).toContainText(/cancel|tiempo|bucle/i, { timeout: 25_000 });

    // Exportar / importar progreso
    const snap = await page.evaluate(() => window.PyBookEval?.exportProgressSnapshot?.());
    expect(snap).toBeTruthy();
    const okImport = await page.evaluate((s) => window.PyBookEval?.importProgressSnapshot?.(s), snap);
    expect(okImport?.ok).toBe(true);
  });

  test("móvil 375x667: objetivos táctiles >=44px, barra de símbolos y atributos de teclado", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/#m1-leccion-1");
    const exercise = page.locator('[data-exercise-id="ej-m1-1-1"]');
    const editor = exercise.locator(".code-editor");
    await expect(editor).toHaveAttribute("autocapitalize", "off");
    await expect(editor).toHaveAttribute("autocorrect", "off");
    await expect(editor).toHaveAttribute("spellcheck", "false");

    const symBar = exercise.locator(".code-symbol-bar");
    await expect(symBar).toBeVisible();
    const firstSym = symBar.locator(".code-symbol-btn").first();
    const box = await firstSym.boundingBox();
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);

    const runBox = await exercise.getByRole("button", { name: "Ejecutar" }).boundingBox();
    expect(runBox.height).toBeGreaterThanOrEqual(44);
  });

  test("offline tras primera carga y accesibilidad en rutas representativas", async ({ page, context }) => {
    await page.goto("/#portada");
    await page.waitForTimeout(1000);
    await context.setOffline(true);
    await page.goto("/#m0-diagnostico");
    await expect(page.locator("#chapter-article h1")).toBeVisible();
    await context.setOffline(false);

    for (const url of ["/#portada", "/#m1-leccion-1", "/ingles/index.html"]) {
      await page.goto(url);
      await expect(page.locator("h1")).toHaveCount(1);
      if (url === "/#m1-leccion-1") {
        await expect(page.locator(".exercise-mount").first().getByRole("button", { name: /Comprobar/ })).toBeVisible();
      }
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })), url)
        .toEqual([]);
    }
  });
});
