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
        await visit(control.id, control.title);
        await expect(page.locator(`[data-opt-control="${control.code}"]`)).toBeVisible();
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

test("Un control que termina de cargar tarde no tapa la clase abierta", async ({ page }) => {
  await page.addInitScript(() => {
    const fetchOriginal = window.fetch.bind(window);
    window.fetch = (resource, ...options) => {
      if (typeof resource !== "string" || !resource.endsWith("/controles.json")) return fetchOriginal(resource, ...options);
      const response = fetchOriginal(resource, ...options);
      return new Promise((resolve) => { window.releaseControl = () => resolve(response); });
    };
  });
  await page.goto("/#opt-c1");
  await expect.poll(() => page.evaluate(() => typeof window.releaseControl)).toBe("function");
  await page.evaluate(() => { location.hash = "opt-o3-1"; });
  const heading = page.locator("#chapter-article h1");
  await expect(heading).toContainText("O3-1");
  await page.evaluate(async () => {
    window.releaseControl();
    await window.PyBook._ctx.optControlsPromise;
  });
  await expect(heading).toContainText("O3-1");
});

test("El diagnóstico enruta a un ejercicio y reserva nivelación semanal", async ({ page }) => {
  await page.goto("/#opt-o0-diagnostico");
  const form = page.locator("#opt-o0-diag-form");
  for (const id of ["sistemas", "inecuaciones", "rectas", "matrices", "sumatorias", "codigo", "estructuras"]) {
    const value = id === "sistemas" ? "swap" : id === "estructuras" ? "bad" : "ok";
    await form.locator(`input[name="diag-${id}"][value="${value}"]`).check();
  }
  await form.getByRole("button", { name: "Ver recomendación de repaso" }).click();
  await expect(page.locator("#opt-o0-diag-result")).toContainText("Reserva 12 minutos extra");
  await page.getByRole("button", { name: "Repaso de Estructuras de datos · 6 min" }).press("Enter");
  await expect(page.locator("#micro-estructuras")).toBeFocused();
  await page.locator("#micro-estructuras").getByText("Ver solución").click();
  await expect(page.locator("#micro-estructuras details p")).toContainText("Seis");
  await page.goto("/#optimizacion-bienvenida");
  await expect(page.getByRole("heading", { name: "Semana 1 · Plan de nivelación" })).toBeVisible();
  await expect(page.getByText("Reserva 12 minutos extra según tu diagnóstico de entrada.")).toBeVisible();
});

test("Una respuesta correcta con tres pistas conserva la penalización Leitner", async ({ page }) => {
  await page.goto("/#opt-o0-prep");
  const card = page.locator('[data-opt-ex-card="O0-EXT-01"]');
  await card.locator("xpath=..").getByText("O0-EXT-01 · Intermedia · 6 min").click();
  for (let count = 0; count < 3; count++) await card.getByRole("button", { name: /Mostrar pista/ }).click();
  await expect(card.locator("[data-hints-box] li")).toHaveCount(3);
  await card.getByRole("radio", { name: /Resultado 3$/ }).check();
  await card.getByRole("button", { name: "Entregar respuesta" }).click();
  await expect(card.locator("[data-feedback-box]")).toContainText("Respuesta asistida");
  const review = await page.evaluate(() => JSON.parse(localStorage.getItem("pybook_opt_review_v1")));
  expect(review.bank["O0-EXT-01"].level).toBe(3);
  expect(review.leitner.boxes["O0-1"].box).toBe(1);
});
