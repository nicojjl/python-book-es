import { gzipSync } from "node:zlib";
import { expect, test } from "@playwright/test";

const markup = "<img onerror>";
test.use({ serviceWorkers: "block" });

test("La consulta y el resaltado del buscador presentan HTML como texto", async ({ page }) => {
  const title = `Ejemplo ${markup} literal`;
  const gzip = gzipSync(JSON.stringify([["portada", title, title, []]])).toString("base64");
  await page.route("**/data/search-index.json*", (route) => route.fulfill({ json: { version: 1, gzip } }));
  await page.goto("/index.html");
  await page.locator("#search-toggle").click();
  const search = page.locator("#search-input");
  const results = page.locator("#search-results");
  await search.fill(markup);
  await expect(results.locator(".search-result-title mark")).toHaveText(markup);
  await expect(results.locator("img, [onerror]")).toHaveCount(0);
  await search.fill(markup + " ausente");
  await expect(results).toContainText(markup + " ausente");
  await expect(results.locator("img, [onerror]")).toHaveCount(0);
});

test("El respaldo importado presenta identificadores y contadores de Leitner como texto", async ({ page }) => {
  await page.goto("/index.html");
  page.on("dialog", (dialog) => dialog.accept());
  const reload = page.waitForEvent("load");
  const backup = {
    schema: "pybook_progress_export_v1", version: 1, completed: [], solved: [], hints: {},
    leitner: { version: 1, boxes: { [markup]: { box: 1, hits: markup, misses: 0, dueAt: 0 } } },
  };
  await page.locator("#import-progress-file").setInputFiles({
    name: "respaldo.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup)),
  });
  await reload;
  await page.locator("#leitner-review-btn").click();
  const modal = page.locator("#leitner-modal");
  await expect(modal.locator(".leitner-item-link")).toHaveText(markup);
  await expect(modal.locator(".leitner-item-meta")).toContainText(markup);
  await expect(modal.locator("img, [onerror]")).toHaveCount(0);
});

test("Los nombres y el contenido del VFS se presentan como texto", async ({ page }) => {
  const name = `${markup}.txt`;
  await page.addInitScript(({ name, markup }) => {
    localStorage.setItem("pybook_vfs_v1", JSON.stringify({ [name]: markup }));
  }, { name, markup });
  await page.goto("/index.html#m9-leccion-2");
  const vfs = page.locator("#m9-mode-vfs");
  const file = vfs.getByRole("button", { name, exact: true });
  await file.click();
  await expect(file).toHaveAttribute("data-vfs-name", name);
  await expect(vfs.locator(".vfs-preview")).toHaveText(markup);
  await expect(vfs.locator("img, [onerror]")).toHaveCount(0);
});
