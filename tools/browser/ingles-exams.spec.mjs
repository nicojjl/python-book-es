import { expect, test } from "@playwright/test";

test("La carpeta Cambridge abre práctica por destreza dentro del libro", async ({ page }) => {
  await page.goto("/#ingles-certamenes");
  const tracks = page.locator("#nav-children-course-ingles > .nav-group");
  await expect(tracks.last()).toHaveAttribute("data-node-id", "ingles-track-examenes");
  await expect(page.locator("#search-toggle")).toBeHidden();
  await expect(page.locator("#fov-toggle")).toBeVisible();
  const exam = page.frameLocator(".english-exam-frame");
  await page.locator("#theme-toggle").click();
  await page.locator("#theme-menu [data-theme-value='coal']").click();
  await expect(exam.locator("html")).toHaveAttribute("data-theme", "coal");
  await exam.getByRole("button", { name: "Reading", exact: true }).click();
  const card = exam.locator(".exam-levels section").filter({ has: exam.getByRole("heading", { name: "C2 · Proficiency" }) });
  await card.getByRole("button", { name: "Versión A" }).click();
  await expect(exam.getByLabel("Tiempo")).toHaveValue("0");
  await exam.getByRole("button", { name: "Empezar certamen" }).click();
  await expect(exam.getByText("Pregunta 1 de 1")).toBeVisible();
  await expect(exam.getByText("Sin límite")).toBeVisible();
  await exam.getByRole("radio", { name: /always counts as a cost/ }).check();
  await exam.getByRole("button", { name: "Entregar" }).click();
  await exam.getByRole("button", { name: "Guardar práctica revisada" }).click();
  await exam.getByRole("button", { name: "Volver al catálogo" }).click();
  await expect(card).toContainText("1 de 3 versiones completadas");
  await exam.getByRole("button", { name: "Simulacro completo" }).click();
  await expect(card).toContainText("0 de 3 versiones completadas");
  await page.evaluate(() => { location.hash = "mi-progreso"; });
  await expect(page.locator(".english-exam-frame")).toHaveCount(0);
  await expect(page.locator("#search-toggle")).toBeVisible();
});

test("El catálogo ofrece A, B y C en B1–C2", async ({ page }) => {
  await page.setViewportSize({ width: 1472, height: 700 });
  await page.goto("/ingles/examenes/index.html");
  await expect(page.getByRole("heading", { name: /Certámenes de Inglés/ })).toBeVisible();
  for (const level of ["B1", "B2", "C1", "C2"]) {
    const card = page.locator(".exam-levels section").filter({ has: page.getByRole("heading", { name: new RegExp("^" + level) }) });
    await expect(card.getByRole("button")).toHaveText(["Versión A", "Versión B", "Versión C"]);
    await expect(card).toContainText("0 de 3 versiones completadas");
    await expect(card.getByRole("progressbar")).toHaveJSProperty("max", 3);
  }
  const cards = page.locator(".exam-levels section");
  const verticalPositions = await cards.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().top));
  expect(new Set(verticalPositions).size).toBe(1);
  await page.setViewportSize({ width: 390, height: 850 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("Un certamen C2 se reanuda, exige todas las tareas y guarda la revisión", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto("/ingles/examenes/index.html");
  const c2 = page.locator(".exam-levels section").filter({ has: page.getByRole("heading", { name: "C2 · Proficiency" }) });
  await c2.getByRole("button", { name: "Versión A" }).click();
  await page.getByRole("button", { name: "Empezar certamen" }).click();
  await page.getByRole("button", { name: "Entregar" }).click();
  await expect(page.getByRole("status")).toContainText("Completa todas");
  await page.getByRole("radio", { name: /allaying/ }).check();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("textbox").fill("only");
  await page.reload();
  await c2.getByRole("button", { name: /Versión A · Continuar/ }).click();
  await expect(page.getByRole("textbox")).toHaveValue("only");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.getByText("LEGITIMATE", { exact: true })).toBeVisible();
  await page.getByRole("textbox").fill("legitimacy");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.getByText(/Usa de 3 a 8 palabras/)).toBeVisible();
  await page.getByRole("textbox").fill("did it come to light");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("radio", { name: /always counts as a cost/ }).check();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("radio", { name: /remained unequal/ }).check();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("textbox").fill("professional workshops");
  for (let i = 0; i < 5; i++) {
    await page.getByRole("button", { name: "Siguiente" }).click();
    await page.getByRole("textbox").fill("A response to the current task.");
  }
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.getByRole("button", { name: "Entregar" }).click();
  await expect(page.getByText("7 de 7 respuestas objetivas correctas")).toBeVisible();
  await page.getByRole("button", { name: "Confirmar revisión de Writing y Speaking" }).click();
  await expect(page.getByRole("status")).toHaveText("Versión completada.");
  await page.getByRole("button", { name: "Volver al catálogo" }).click();
  await expect(c2).toContainText("1 de 3 versiones completadas");
  await expect(c2.getByRole("progressbar")).toHaveJSProperty("value", 1);
});
