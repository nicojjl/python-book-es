import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

const group = (page, id) => page.locator(`[data-node-id="${id}"]`);

test("El catálogo separa Texto, Listening, Speaking, Certámenes y Anki", async ({ page }) => {
  await page.route("**/ingles/data/listening.json", (route) => route.fulfill({ json: { levels: [] } }));
  await page.goto("/index.html");
  const english = group(page, "course-ingles");
  await english.getByRole("button", { name: "Inglés", exact: true }).click();
  const tracks = english.locator(":scope > ul > .nav-group");
  await expect(tracks).toHaveCount(5);
  expect(await tracks.evaluateAll(items => items.map(item => item.dataset.nodeId))).toEqual([
    "ingles-track-texto",
    "ingles-track-listening",
    "ingles-track-speaking",
    "ingles-track-examenes",
    "ingles-track-anki",
  ]);
  const listening = group(page, "ingles-track-listening");
  await listening.getByRole("button", { name: "Inglés · Listening (A1–C2)", exact: true }).click();
  await expect(listening.getByText("Las lecciones de Listening estarán disponibles próximamente.")).toBeVisible();

  const speaking = group(page, "ingles-track-speaking");
  await speaking.getByRole("button", { name: "Inglés · Speaking (A1–C2)", exact: true }).click();
  await speaking.getByRole("button", { name: "Nivel A1 · Acceso", exact: true }).click();
  await speaking.getByRole("button", { name: "A1 · Unidad 1 · Situaciones cotidianas", exact: true }).click();
  await speaking.getByRole("link", { name: "L1 · Nuevo vecino" }).click();
  await expect(page).toHaveURL(/#ingles-speaking-a1-u1-l1$/);
  await expect(page.locator("#chapter-article")).toContainText("Nuevo vecino en el edificio");
  await expect(page.locator("#mark-complete-btn")).toBeVisible();

  await page.locator("#search-toggle").click();
  await page.locator("#search-input").fill("Diagnóstico inicial adaptativo");
  await page.locator('#search-results [href="#ingles-diagnostico"]').click();
  await expect(page).toHaveURL(/#ingles-diagnostico$/);
  const texto = group(page, "ingles-track-texto");
  await expect(texto.locator('a[href="#ingles-diagnostico"]')).toHaveAttribute("aria-current", "page");
  await expect(texto.locator('a[href="#ingles-diagnostico"]')).toBeVisible();
});

test("Un enlace directo de Listening expande su ruta y muestra la lección", async ({ page }) => {
  const id = "ingles-listening-a1-u1-l1";
  await page.route("**/ingles/data/listening.json", (route) => route.fulfill({
    json: { levels: [{
      id: "a1", code: "A1", title: "Nivel A1",
      units: [{
        id: "a1-u1", title: "Saludos",
        lessons: [{
          id, lessonId: "listening-a1-u1-l1", title: "Saludos en audio",
          shortTitle: "Saludos en audio", file: "ingles/listening/a1/u1-l1.html",
        }],
      }],
    }] },
  }));
  await page.route("**/ingles/listening/a1/u1-l1.html", (route) => route.fulfill({
    contentType: "text/html",
    body: '<article class="lesson-article"><h1>Saludos en audio</h1></article>',
  }));
  await page.goto(`/index.html#${id}`);
  await expect(page.locator("#chapter-article h1")).toHaveText("Saludos en audio");
  const listening = group(page, "ingles-track-listening");
  const link = listening.getByRole("link", { name: "Saludos en audio" });
  await expect(link).toHaveAttribute("aria-current", "page");
  await expect(link).toBeVisible();
  await expect(group(page, "ingles-track-texto")).not.toHaveClass(/is-expanded/);
});
