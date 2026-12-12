import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block", reducedMotion: "reduce", viewport: { width: 390, height: 850 } });

function mockM1Certamen(page) {
  const problem = {
    titulo: "Caso de prueba", enunciado_html_seguro: "<p>Escribe un valor.</p>",
    codigoInicial: "", solucionReferencia: "print(input())", entradaEjemplo: ["0"],
    testsOcultos: Array.from({ length: 5 }, (_, i) => ({
      tipo: i ? "normal" : "borde", inputs: [String(i)], expectedOutput: String(i),
    })),
  };
  return page.route("**/data/certamenes/m1.js", route => route.fulfill({
    contentType: "application/javascript",
    body: "export default " + JSON.stringify({
      moduleId: "m1", titulo: "Certamen de prueba", duracion: 90, problemas: [problem, problem],
    }),
  }));
}

test("Certamen: abrir un intento anterior conserva sus problemas y su borrador", async ({ page }) => {
  await page.goto("/#certamen-m2");
  await expect(page.getByRole("button", { name: "Rendir certamen" })).toBeVisible();
  const editor = page.getByLabel("Python", { exact: true });
  for (const [revision, titulo] of [[undefined, "Pizarras de la feria"], [2, "Programación de una feria vecinal"]]) {
    await page.evaluate(revision => {
      const inicio = Date.now();
      localStorage.setItem("pybook_certamen_v1", JSON.stringify({ m2: [{
        id: "intento-prueba", inicio, fin_absoluto: inicio + 90 * 60_000, revision,
        estado: "en_curso", codigos: ["# Mi borrador", ""], puntajes: null, total: null,
      }] }));
    }, revision);
    await page.reload();
    await expect(page.getByRole("heading", { name: titulo, exact: true })).toBeVisible();
    await expect(editor).toHaveValue("# Mi borrador");
  }
});

test("Certamen: acceso con 0 lecciones, Rendir de todas formas, cancelación, reanudación y aprobación con pendientes", async ({ page }) => {
  await mockM1Certamen(page);
  await page.goto("/#certamen-m1");

  // 0 lecciones completadas: solo lecciones en checklist, sin ejercicios, botón habilitado
  const start = page.getByRole("button", { name: "Rendir certamen" });
  await expect(start).toBeEnabled();
  await expect(page.locator("#chapter-article")).toContainText("0 de 7 lecciones completadas");
  await expect(page.locator(".certamen-checklist li")).toHaveCount(7);
  await expect(page.locator(".certamen-checklist")).not.toContainText("Ejercicio 1");

  // Cancelar en aviso de lecciones pendientes no consume intento y devuelve el foco
  await start.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Te faltan 7 lecciones");
  await expect(dialog.locator(".certamen-dialog-list li")).toHaveCount(7);
  await dialog.getByRole("button", { name: "Volver a estudiar" }).click();
  await expect(dialog).toBeHidden();
  await expect(start).toBeFocused();
  expect(await page.evaluate(() => (JSON.parse(localStorage.getItem("pybook_certamen_v1") || "{}").m1 || []))).toHaveLength(0);

  // Cerrar con Escape tampoco consume intento
  await start.click();
  await expect(dialog).toContainText("Te faltan 7 lecciones");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(start).toBeFocused();
  expect(await page.evaluate(() => (JSON.parse(localStorage.getItem("pybook_certamen_v1") || "{}").m1 || []))).toHaveLength(0);

  // «Rendir de todas formas» -> doble confirmación -> editor -> reanudación -> entrega y aprobación con pendientes
  await start.click();
  await dialog.getByRole("button", { name: "Rendir de todas formas" }).click();
  await expect(dialog).toContainText("Solo tienes 3 oportunidades");
  await dialog.getByRole("button", { name: "Continuar" }).click();
  await expect(dialog).toContainText("Última confirmación");
  await dialog.getByRole("button", { name: "Empezar certamen" }).click();

  await expect(page.getByRole("timer")).toBeVisible();
  const controls = page.locator(".certamen-header");
  await controls.locator("#fov-toggle").click();
  await controls.locator('[data-fov="1.5"]').click();
  await expect(controls.locator("#fov-pill")).toHaveText("1.5×");
  await controls.locator("#theme-toggle").click();
  await expect(controls.locator("#fov-menu")).toBeHidden();
  await controls.locator('[data-theme-value="coal"]').click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "coal");
  await controls.locator("#theme-toggle").click();
  await controls.locator('[data-theme-value="paper"]').click();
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
  await expect(page.locator(".topbar #fov-toggle")).toBeVisible();
  await expect(page.locator(".topbar #theme-toggle")).toBeVisible();
  await expect(page.locator("#mark-complete-btn")).toBeHidden();
  await expect(page.getByText("Puntaje perfecto · 100/100")).toBeVisible();

  // Módulo figura como completado (check) aunque queden lecciones pendientes, y el avance de lecciones sigue separado
  await expect(page.locator('[data-module-status="mod-1"] svg path')).toHaveCount(1);
  await expect(page.locator("#progress-summary")).toHaveText("Python: 0 / 165 (0%)");
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("Certamen: algunas pendientes, todas completadas y tres oportunidades agotadas", async ({ page }) => {
  await mockM1Certamen(page);

  // Algunas lecciones pendientes (3 de 7)
  await page.goto("/#certamen-m1");
  await page.evaluate(() => {
    localStorage.setItem("pybook_progress", JSON.stringify(["m1-leccion-1", "m1-leccion-2", "m1-leccion-3"]));
  });
  await page.reload();
  await expect(page.locator("#chapter-article")).toContainText("3 de 7 lecciones completadas");
  const start = page.getByRole("button", { name: "Rendir certamen" });
  await start.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Te faltan 4 lecciones");
  await expect(dialog.locator(".certamen-dialog-list li")).toHaveCount(4);
  await dialog.getByRole("button", { name: "Volver a estudiar" }).click();

  // Todas las lecciones completadas -> Listo para rendir -> confirmación habitual directa
  await page.evaluate(() => {
    const chapters = window.BOOK_MANIFEST.chapters.filter(ch => ch.moduleId === "mod-1");
    localStorage.setItem("pybook_progress", JSON.stringify(chapters.map(ch => ch.id)));
  });
  await page.reload();
  await expect(page.locator("#chapter-article")).toContainText("Listo para rendir");
  await start.click();
  await expect(dialog).toContainText("Solo tienes 3 oportunidades");
  await dialog.getByRole("button", { name: "Cancelar" }).click();
  expect(await page.evaluate(() => (JSON.parse(localStorage.getItem("pybook_certamen_v1") || "{}").m1 || []))).toHaveLength(0);

  // Tres oportunidades agotadas -> botón deshabilitado
  await page.evaluate(() => {
    const failed = [1, 2, 3].map(n => ({
      id: `a${n}`, inicio: Date.now() - n * 100000, fin_absoluto: Date.now(),
      estado: "entregado", codigos: ["", ""], puntajes: [20, 20], total: 40,
    }));
    localStorage.setItem("pybook_certamen_v1", JSON.stringify({ m1: failed }));
  });
  await page.reload();
  await expect(start).toBeDisabled();
  await expect(page.locator("#chapter-article")).toContainText("Ya usaste las tres oportunidades");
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

test("Preparación del certamen: diseño de lección normal, cuestionario, Python y capturas (M1, M18, mdb)", async ({ page }, testInfo) => {
  const shotDir = testInfo.outputPath();
  const cases = [
    { id: "m1", vp: { width: 1280, height: 800 }, shot: `${shotDir}/prep-m1-desktop.png`, checkInteractive: true },
    { id: "m1", vp: { width: 390, height: 850 }, shot: `${shotDir}/prep-m1-mobile.png`, checkInteractive: false },
    { id: "m18", vp: { width: 1280, height: 800 }, shot: `${shotDir}/prep-m18-desktop.png`, checkInteractive: false },
    { id: "mdb", vp: { width: 390, height: 850 }, shot: `${shotDir}/prep-mdb-mobile.png`, checkInteractive: false },
  ];

  for (const c of cases) {
    await page.setViewportSize(c.vp);
    await page.goto(`/#preparacion-certamen-${c.id}`);
    await expect(page.locator("#chapter-article h1")).toContainText("Preparación");
    await expect(page.locator("#chapter-article .lesson-meta")).toBeVisible();
    await expect(page.locator("#chapter-article .callout.tldr-box")).toBeVisible();

    const h2Texts = await page.locator("#chapter-article h2.prep-section-title").allTextContents();
    expect(h2Texts).toEqual([
      "1. Repaso rápido de verificación",
      "2. Ejercicio breve",
      "3. Repaso frecuente",
      "4. Cuestionario de práctica",
      "5. Ejercicio práctico para el certamen",
    ]);
    await expect(page.locator('#chapter-article .chapter-pager a[href="#certamen-' + c.id + '"]')).toContainText("Ir al certamen del módulo →");
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    if (c.checkInteractive) {
      // Responder pregunta V/F del cuestionario de práctica
      const vfFieldset = page.locator('#chapter-article .prep-quiz fieldset[data-kind="vf"]').first();
      await vfFieldset.locator('input[value="falso"]').check();
      await page.locator('#chapter-article .prep-quiz .quiz-submit-btn').click();
      await expect(vfFieldset).toHaveClass(/is-correct/);
      await expect(page.locator('#chapter-article .prep-quiz .quiz-result')).toContainText("sin intentos consumidos");

      // Ejecutar y comprobar Python en el ejercicio práctico
      await page.evaluate(() => {
        window.PyBook.ensurePyodide = async () => ({ ok: true });
        window.PyBook.runPythonCode = async (code) => ({
          ok: code.includes("47 // 8") && code.includes("47 % 8"),
          output: "5\n7",
          rawOutput: "5\n7"
        });
      });
      const editor = page.locator('#chapter-article .code-playground .code-editor');
      await editor.fill("print(47 // 8)\nprint(47 % 8)");
      await page.locator('#chapter-article .code-playground .prep-check-btn').click();
      await expect(page.locator('#chapter-article .prep-practice-feedback')).toHaveClass(/is-correct/);
      await expect(page.locator('#chapter-article .code-playground .code-output')).toContainText("5\n7");

      // Verificar que no se consumieron intentos de certamen
      const attempts = await page.evaluate(() => (JSON.parse(localStorage.getItem("pybook_certamen_v1") || "{}").m1 || []));
      expect(attempts).toHaveLength(0);
    }

    await page.screenshot({ path: c.shot, fullPage: true });
  }
});
