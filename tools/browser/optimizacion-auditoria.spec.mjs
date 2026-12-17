import { test, expect } from "@playwright/test";

test("Rutas semanales de diagnóstico, clases, práctica, controles y proyectos", async ({ page, request }) => {
  test.setTimeout(180_000);
  const response = await request.get("/optimizacion/data/catalog.json");
  expect(response.ok()).toBeTruthy();
  const catalog = await response.json();
  const lessons = catalog.modules.flatMap((unit) => unit.lessons);
  await page.goto("/#opt-o0-diagnostico");

  async function visit(id, title) {
    await page.goto(`/#${id}`, { waitUntil: "domcontentloaded" });
    const heading = page.locator("#chapter-article h1");
    if (typeof title === "string") await expect(heading).toHaveText(title);
    else await expect(heading).toContainText(title);
  }

  await expect(page.locator("#chapter-article h1")).toContainText(/Diagnóstico/i);
  for (let week = 1; week <= catalog.course.weeks; week++) {
    await test.step(`Semana ${week}`, async () => {
      for (const lesson of lessons.filter((entry) => entry.weeks.includes(week))) {
        await visit(lesson.id, lesson.title);
        await expect(page.getByRole("region", { name: "Introducción" })).toBeVisible();
        await visit(lesson.practiceRoute, /Preparación|Banco/i);
      }
      for (const control of catalog.controls.filter((entry) => entry.week === week)) {
        await visit(`opt-prep-${control.code.toLowerCase()}`, /Preparación/i);
        await visit(control.id, new RegExp(control.code));
      }
      for (const project of catalog.projects.filter((entry) => entry.week === week)) {
        await visit(project.id, new RegExp(project.code));
      }
    });
  }
  await visit("opt-certamen-final", /Certamen final/i);
});

test("La observación del semiplano coincide con los datos de la animación", async ({ page }) => {
  await page.goto("/#opt-o0-2");
  const activity = page.locator('[data-opt-prediction="opt-o0-2-anim"]');
  await activity.getByRole("textbox", { name: "Mi predicción" }).fill("El origen queda del lado factible.");
  await activity.getByRole("button", { name: "Observar" }).click();
  await activity.getByText("Leer la observación sin animación").click();
  await expect(activity.locator("[data-opt-observation] > details > p")).toContainText("frontera incluida");
  await expect(activity.locator("[data-opt-observation] > details > p")).toContainText(/12\s*>\s*10/);
  await activity.locator("#opt-o0-2-anim").getByRole("button", { name: /Siguiente/ }).click();
  await activity.locator("#opt-o0-2-anim").getByRole("button", { name: /Siguiente/ }).click();
  await expect(activity.locator("#opt-o0-2-anim .stepper-panel").filter({ hasText: "Estado geométrico" })).toContainText(/12\s*>\s*10/);
});
