import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block", reducedMotion: "reduce", viewport: { width: 390, height: 850 } });

test("Certamen de módulo: requisitos, doble confirmación, reanudación y entrega", async ({ page }) => {
  await page.addInitScript(() => {
    let manifest;
    Object.defineProperty(window, "BOOK_MANIFEST", {
      get: () => manifest,
      set(value) { manifest = value; value.certamenModules = ["m1"]; },
    });
  });
  const problem = {
    titulo: "Caso de prueba", enunciado_html_seguro: "<p>Escribe un valor.</p>",
    codigoInicial: "", solucionReferencia: "print(input())", entradaEjemplo: ["0"],
    testsOcultos: Array.from({ length: 5 }, (_, i) => ({
      tipo: i ? "normal" : "borde", inputs: [String(i)], expectedOutput: String(i),
    })),
  };
  await page.route("**/data/certamenes/m1.js", route => route.fulfill({
    contentType: "application/javascript",
    body: "export default " + JSON.stringify({
      moduleId: "m1", titulo: "Certamen de prueba", duracion: 1, problemas: [problem, problem],
    }),
  }));
  await page.goto("/#certamen-m1");
  const start = page.getByRole("button", { name: "Rendir certamen" });
  await expect(start).toBeDisabled();
  await page.evaluate(() => {
    const chapters = window.BOOK_MANIFEST.chapters.filter(ch => ch.moduleId === "mod-1");
    localStorage.setItem("pybook_progress", JSON.stringify(chapters.map(ch => ch.id)));
    localStorage.setItem("pybook_solved_exercises", JSON.stringify(chapters.flatMap(ch => ch.exerciseIds)));
  });
  await page.reload();
  await start.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Solo tienes 3 oportunidades");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await start.click();
  await dialog.getByRole("button", { name: "Continuar" }).click();
  await expect(dialog).toContainText("Última confirmación");
  await dialog.getByRole("button", { name: "Empezar certamen" }).click();
  await expect(page.getByRole("timer")).toBeVisible();
  await expect(page.locator(".certamen-intro")).toHaveCount(0);
  const editor = page.getByLabel("Python", { exact: true });
  await editor.fill("print(input())");
  await page.getByRole("button", { name: "Problema 2" }).click();
  await editor.fill("print(input())  # segundo");
  await page.getByRole("button", { name: "Problema 1" }).click();
  await expect(editor).toHaveValue("print(input())");
  await page.reload();
  await expect(editor).toHaveValue("print(input())");
  await page.evaluate(() => {
    window.PyBook.ensurePyodide = async () => ({ ok: true });
    window.PyBook.runPythonCode = async (code, inputs) => ({ ok: Boolean(code), output: inputs[0] });
  });
  await page.getByRole("button", { name: "Ejecutar", exact: true }).click();
  await expect(page.getByRole("log")).toHaveText(/^0\s+Tiempo: \d+ ms$/);
  await page.getByRole("button", { name: "Entregar", exact: true }).click();
  await dialog.getByRole("button", { name: "Entregar certamen" }).click();
  await expect(page.getByRole("heading", { name: "Resultado del certamen" })).toBeVisible();
  await expect(page.getByText("Aprobado · 100/100")).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
