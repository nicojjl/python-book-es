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

for (const vp of [{ name: "escritorio", width: 1280, height: 800 }, { name: "móvil 390px", width: 390, height: 850 }]) {
  test(`Índice lateral y rutas de preparación/certamen en M1 y ruta opcional (${vp.name})`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/");

    const openSidebarIfMobile = async () => {
      if (vp.width <= 900) {
        const toggle = page.locator("#sidebar-toggle");
        if ((await toggle.getAttribute("aria-expanded")) !== "true") {
          await toggle.click();
        }
      }
    };
    const closeSidebarIfMobile = async () => {
      if (vp.width <= 900) {
        const toggle = page.locator("#sidebar-toggle");
        if ((await toggle.getAttribute("aria-expanded")) === "true") {
          await page.locator("#sidebar-close").click();
        }
      }
    };

    await openSidebarIfMobile();
    await expect(page.locator("#chapter-nav")).not.toContainText("Preparación y certamen");

    // Verificar orden e indentación en M1
    for (const id of ["course-python", "track-basico", "mod-1"]) {
      const btn = page.locator(`[data-node-id="${id}"] > .nav-row > .nav-module-btn`);
      if ((await btn.getAttribute("aria-expanded")) !== "true") await btn.click();
    }
    const m1Labels = await page.locator('#nav-children-mod-1 > li > .nav-row > .nav-label').allTextContents();
    expect(m1Labels.slice(-2).map(s => s.trim())).toEqual(["Preparación del certamen", "Certamen del Módulo 1"]);

    // Verificar alineación y pictograma discreto en M1
    const prepIcon = page.locator('#nav-children-mod-1 .is-certamen-prep svg.nav-entry-icon');
    await expect(prepIcon).toHaveCount(1);
    const lessonRowBox = await page.locator('#nav-children-mod-1 > li > .nav-row:not(.is-certamen-entry)').first().boundingBox();
    const prepRowBox = await page.locator('#nav-children-mod-1 .is-certamen-prep').boundingBox();
    const certRowBox = await page.locator('#nav-children-mod-1 [data-chapter-row="certamen-m1"]').boundingBox();
    expect(Math.abs(prepRowBox.x - lessonRowBox.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(certRowBox.x - lessonRowBox.x)).toBeLessThanOrEqual(1);

    // Navegación por clic desde M1: Preparación -> Certamen -> Atrás
    await page.locator('#nav-children-mod-1 a[href="#preparacion-certamen-m1"]').click();
    await expect(page).toHaveURL(/#preparacion-certamen-m1$/);
    await expect(page.locator("h1")).toContainText("Preparación");
    await openSidebarIfMobile();
    await expect(page.locator('#chapter-nav a[href="#preparacion-certamen-m1"]')).toHaveAttribute("aria-current", "page");
    await expect(page.locator('#chapter-nav a[href="#certamen-m1"]')).not.toHaveAttribute("aria-current", "page");
    await closeSidebarIfMobile();

    await page.locator('#chapter-article a[href="#certamen-m1"]').first().click();
    await expect(page).toHaveURL(/#certamen-m1$/);
    await expect(page.locator("h1")).toContainText("Certamen 1");
    await expect(page.locator('#chapter-article a[href="#preparacion-certamen-m1"]')).toBeVisible();
    await openSidebarIfMobile();
    await expect(page.locator('#chapter-nav a[href="#certamen-m1"]')).toHaveAttribute("aria-current", "page");
    await expect(page.locator('#chapter-nav a[href="#preparacion-certamen-m1"]')).not.toHaveAttribute("aria-current", "page");

    await page.goBack();
    await expect(page).toHaveURL(/#preparacion-certamen-m1$/);
    await expect(page.locator("h1")).toContainText("Preparación");
    await openSidebarIfMobile();
    await expect(page.locator('#chapter-nav a[href="#preparacion-certamen-m1"]')).toHaveAttribute("aria-current", "page");

    // Enlace directo a ruta opcional (mdb)
    await page.goto("/#preparacion-certamen-mdb");
    await expect(page.locator("h1")).toContainText("Preparación");
    await openSidebarIfMobile();
    const mdbLabels = await page.locator('#nav-children-mdb > li > .nav-row > .nav-label').allTextContents();
    expect(mdbLabels.slice(-2).map(s => s.trim())).toEqual(["Preparación del certamen", "Certamen de Bases de datos"]);
    await expect(page.locator('#chapter-nav a[href="#preparacion-certamen-mdb"]')).toHaveAttribute("aria-current", "page");

    await page.goto("/#certamen-mdb");
    await expect(page.locator("h1")).toContainText("Bases de datos");
    await openSidebarIfMobile();
    await expect(page.locator('#chapter-nav a[href="#certamen-mdb"]')).toHaveAttribute("aria-current", "page");
    await closeSidebarIfMobile();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}
