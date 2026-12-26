import { expect, test } from "@playwright/test";

test("La bienvenida organiza los cursos y los pasos sin listar módulos", async ({ page }) => {
  await page.setViewportSize({ width: 1472, height: 850 });
  await page.goto("/#portada");
  const welcome = page.locator(".welcome-page");
  await expect(welcome.getByRole("heading", { name: "LibroInteractivo" })).toBeVisible();
  await expect(welcome.getByRole("link", { name: /Aprende a programar/ })).toHaveAttribute("href", "#m0-leccion-1");
  await expect(welcome.getByRole("link", { name: /Practica inglés/ })).toHaveAttribute("href", "#ingles-diagnostico");
  await expect(welcome.getByRole("link", { name: /Aprende a optimizar/ })).toHaveAttribute("href", "#optimizacion-bienvenida");
  await expect(welcome.locator(".welcome-course")).toHaveCount(3);
  await expect(welcome.locator(".welcome-steps li")).toHaveCount(3);
  await expect(page.locator(".chapter-actions")).toBeHidden();
  await expect(page.locator(".chapter-pager")).toBeHidden();
  await expect(welcome.getByRole("heading", { name: /Ruta del curso|Módulos de Python/ })).toHaveCount(0);
  const positions = () => welcome.locator(".welcome-course").evaluateAll(cards => cards.map(card => card.getBoundingClientRect().top));
  expect(new Set(await positions()).size).toBe(1);
  await page.setViewportSize({ width: 390, height: 850 });
  await expect.poll(async () => new Set(await positions()).size).toBe(3);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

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


test("la portada muestra el progreso conjunto y herramientas con etiquetas breves", async ({ page }) => {
  const englishRequests = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname.startsWith("/ingles/")) englishRequests.push(request.url());
  });
  await page.addInitScript(() => {
    localStorage.setItem("readbook_completed_v1", JSON.stringify(["a1-u1-l1", "no-publicada"]));
    localStorage.setItem("readbook_listening_completed_v1", JSON.stringify(["listening-a1-u1-l1"]));
  });
  await page.goto("./index.html");
  await expect(page.locator("#ingles-progress-summary")).toHaveText("Inglés: 2/343");
  await expect(page.locator("#ingles-progress-percent")).toHaveCount(0);
  await expect(page.locator("#ingles-progress-bar")).toHaveAttribute("style", /\bwidth:\s*1%/);
  await expect(page.locator(".sidebar-course-stats")).not.toContainText("Speaking:");
  const tools = page.locator(".sidebar-tools-content");
  await expect(tools.locator(".tool-tile")).toHaveCount(8);
  await expect(tools.getByRole("link", { name: "Glosario" })).toBeVisible();
  await expect(tools.getByRole("button", { name: "Exportar respaldo JSON" })).toBeVisible();
  await expect(page.locator("#offline-download-btn")).toHaveCount(0);
  expect(englishRequests).toEqual([]);
});
