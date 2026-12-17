import { test, expect } from "@playwright/test";

test("La tabla conserva el anuncio del pivote y el foco al avanzar con el teclado", async ({ page }, info) => {
  await page.goto("/#opt-o3-1");
  const activity = page.locator('[data-opt-prediction="opt-o3-1-tableau"]');
  await activity.getByRole("textbox", { name: "Mi predicción" }).fill("El pivote conserva holguras factibles.");
  await activity.getByRole("button", { name: "Observar", exact: true }).press("Enter");
  await expect(activity.getByRole("region", { name: "Observación" })).toBeFocused();
  const mount = activity.locator("#opt-o3-1-tableau");
  const table = mount.getByRole("table");
  const status = mount.getByRole("status");
  const live = await status.elementHandle();
  await expect(table.getByRole("rowheader")).toHaveCount(3);
  await expect(table.getByRole("cell", { name: /pivote/i })).toHaveCount(1);
  await mount.getByRole("button", { name: /Siguiente pivote/ }).press("Enter");
  await expect(status).toContainText("Paso 2");
  expect(await live.evaluate((element) => element.isConnected)).toBe(true);
  await expect(mount.getByRole("button", { name: /Siguiente pivote/ })).toBeFocused();
  await info.attach("tabla-simplex-aria.txt", { body: await mount.ariaSnapshot(), contentType: "text/plain" });
});

test("Matrices, alternativa textual y feedback funcionan en móvil y con movimiento reducido", async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#opt-o0-1");
  await expect(page.locator(".opt-system math mtable")).toBeVisible();
  await info.attach("matrices-aria.txt", { body: await page.locator(".opt-block-notacion").ariaSnapshot(), contentType: "text/plain" });
  await page.evaluate(() => { document.documentElement.style.zoom = "2"; });
  await expect(page.locator(".opt-system math mtable")).toBeVisible();
  const gate = page.locator('[data-opt-prediction="opt-o0-1-anim"]');
  await gate.getByRole("textbox", { name: "Mi predicción" }).fill("El pivote elimina la primera incógnita.");
  await gate.getByRole("button", { name: "Observar", exact: true }).press("Enter");
  await gate.getByText("Leer la observación sin animación").press("Enter");
  await expect(gate.locator("[data-opt-observation] > details > p")).toBeVisible();
  const exercise = page.locator("#opt-o0-1-ej");
  await exercise.getByRole("spinbutton", { name: "Valor de x subíndice dos" }).fill("3");
  await exercise.getByRole("button").press("Enter");
  await expect(exercise.locator("#o01-fb")).toHaveAttribute("aria-live", "polite");
  await expect(exercise.locator("#o01-fb")).toHaveAttribute("data-state", "ok");
});

test("Las desigualdades alineadas conservan el operador completo en MathML", async ({ page }) => {
  await page.goto("/#opt-o0-1");
  const system = page.locator(".opt-system").first();
  await expect(system.locator("math")).toBeVisible();
  await system.evaluate((element) => { element.textContent = "x_1 <= 2\nx_2 >= 3"; });
  const operators = system.locator("math mtr mtd:nth-child(2) mo");
  await expect(operators).toHaveText(["≤", "≥"]);
  await expect(system.locator("math msub")).toHaveCount(2);
});

test("El simulacro conserva el foco de teclado y anuncia solo los hitos del reloj", async ({ page }) => {
  await page.goto("/#opt-certamen-final");
  const mode = page.getByRole("button", { name: "Práctica rápida" });
  const version = page.getByRole("button", { name: "Forma B" });
  await mode.press("Enter");
  await expect(mode).toBeFocused();
  await version.press("Enter");
  await expect(version).toBeFocused();
  await expect(version).toHaveAttribute("aria-pressed", "true");
  await page.locator("#opt-cf-start-btn").press("Enter");
  const timer = page.getByRole("timer", { name: "Tiempo restante" });
  await expect(timer).toBeFocused();
  await expect(timer).toHaveAttribute("aria-live", "off");
  await page.evaluate(() => {
    const remaining = window.PyBook.certamenSession.remaining;
    window.PyBook.certamenSession.remaining = () => 300;
    window.setTimeout(() => { window.PyBook.certamenSession.remaining = remaining; }, 5000);
  });
  await expect(page.getByText("Quedan cinco minutos en el simulacro", { exact: true })).toBeAttached();
  await page.locator("#opt-cf-submit-btn").press("Enter");
  await expect(page.locator("[data-opt-certamen-final] h1")).toBeFocused();
});

test("Los repasos de Optimización muestran sus fórmulas y las derivadas parciales", async ({ page, request }) => {
  const bank = await (await request.get("/optimizacion/data/ejercicios-bank.json")).json();
  await page.goto("/#opt-o0-prep");
  for (const [code, module] of Object.entries(bank.modulesPrep)) {
    await page.evaluate((route) => { location.hash = route; }, `opt-${code.toLowerCase()}-prep`);
    const review = page.locator(`section[aria-labelledby="prep-repaso-${code}"]`);
    await expect(review).toBeVisible();
    await expect(review.getByRole("listitem")).toHaveCount(module.repasoBreve.length);
    for (const [index, paragraph] of module.repasoBreve.entries()) {
      const marked = [...paragraph.matchAll(/⟦([^⟧]+)⟧/g)];
      const item = review.getByRole("listitem").nth(index);
      if (marked.length) await expect(item.locator("math")).not.toHaveCount(0);
      await expect(item).not.toContainText(/[⟦⟧]/);
    }
    if (code === "O0") {
      const gradient = review.getByRole("listitem").filter({ hasText: "El gradiente" });
      await expect(gradient.locator("math")).toHaveCount(1);
      await expect(gradient.locator("math mfrac")).toHaveCount(2);
      await expect(gradient.locator("mfrac msub")).toHaveText(["x1", "x2"]);
    }
  }
});
