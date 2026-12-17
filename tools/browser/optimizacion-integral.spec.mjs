import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "allow" });

const SCREENSHOT_DIR = "test-results/optimizacion";

test("Recorrido integral de Optimización: URL directa, clase, teclado, práctica, control, resultados, proyecto y certamen", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  // 1. Entrada por URL directa y animación con teclado
  await page.goto("/index.html#opt-o1-1", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#chapter-article h1")).toContainText("O1-1 · Del encargo al modelo");

  await observar(page, "opt-o1-1-anim");
  const stepper = page.locator("#opt-o1-1-anim");
  await stepper.focus();
  await stepper.press("ArrowRight");
  await expect(stepper.locator(":scope > .stepper-status")).toContainText("Paso 2 de 4");
  await stepper.getByRole("button", { name: "Reiniciar" }).click();
  await expect(stepper.locator(":scope > .stepper-status")).toContainText("Paso 1 de 4");
  await page.screenshot({ path: `${SCREENSHOT_DIR}/o1-1-desktop.png`, fullPage: false });

  // 2. Completar la clase y verificar progreso en barra lateral
  const completeBtn = page.locator("#mark-complete-btn");
  await completeBtn.click();
  await expect(completeBtn).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#opt-progress-summary")).toContainText("1/29");

  // 3. Resolver una práctica por módulo (#opt-o4-prep)
  await page.goto("/index.html#opt-o4-prep", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#chapter-article h1")).toContainText("O4");
  const firstCard = page.locator("[data-opt-ex-card]").first();
  await expect(firstCard).toBeVisible();
  await expect(firstCard.locator("[data-solution-box]")).toBeHidden();
  const hintBtn = firstCard.locator("[data-hint-btn]");
  if (await hintBtn.count()) {
    await hintBtn.click();
    await expect(firstCard.locator("[data-hints-box]")).toBeVisible();
  }
  const firstOption = firstCard.locator('input[type="radio"]').first();
  if (await firstOption.count()) {
    await firstOption.check();
  } else {
    const textarea = firstCard.locator("textarea");
    if (await textarea.count()) {
      await textarea.fill("x >= 0 entero, verificamos factibilidad en la relajación lineal y ramificamos sobre la variable fraccionaria.");
    }
  }
  await firstCard.locator("[data-submit-btn]").click();
  await expect(firstCard.locator("[data-solution-box]")).toBeVisible();
  await page.screenshot({ path: `${SCREENSHOT_DIR}/o4-prep.png`, fullPage: false });

  // 4. Resolver y calificar un control (#opt-c1) y consultar resultados (#opt-resultado-c1)
  await page.goto("/index.html#opt-c1", { waitUntil: "domcontentloaded" });
  await expect(page.locator("[data-opt-control='C1']")).toBeVisible();
  await page.getByRole("button", { name: "Práctica de alternativas" }).click();
  const questions = page.locator("[data-ctrl-q]");
  await expect(questions.first()).toBeVisible();
  for (const question of await questions.all()) {
    await question.getByRole("radio").first().check();
  }
  await page.locator("#opt-ctrl-grade-btn").click();
  await expect(page.locator("#opt-ctrl-summary")).toBeVisible();
  await page.screenshot({ path: `${SCREENSHOT_DIR}/c1-control.png`, fullPage: false });

  await page.goto("/index.html#opt-resultado-c1", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#chapter-article")).toContainText("C1");

  // 5. Abrir un proyecto laboral (#opt-p1), revisar archivos descargables, guía desplegable y escenario nuevo
  await page.goto("/index.html#opt-p1", { waitUntil: "domcontentloaded" });
  await expect(page.locator("[data-opt-project='P1']")).toBeVisible();
  await expect(page.locator('a[href*="p1-andescircuits.csv"]')).toBeVisible();
  await expect(page.locator('a[href*="p1-andescircuits.json"]')).toBeVisible();
  const guideDetails = page.locator("[data-opt-project='P1'] details").first();
  await guideDetails.locator("summary").click();
  await expect(guideDetails).toHaveAttribute("open", "");
  await page.locator("input[name=\"proj-scen-P1\"]").first().check();
  await page.locator("#opt-proj-check-btn").click();
  await expect(page.locator("#opt-proj-scen-fb")).toBeVisible();
  await page.screenshot({ path: `${SCREENSHOT_DIR}/p1-proyecto.png`, fullPage: false });

  // 6. Guardar borrador, reanudar, entregar y revisar el certamen final integrador (#opt-certamen-final)
  await page.goto("/index.html#opt-certamen-final", { waitUntil: "domcontentloaded" });
  await expect(page.locator("[data-opt-certamen-final]")).toBeVisible();
  await page.locator("#opt-cf-start-btn").click();
  const cfTextareas = page.locator("[data-opt-certamen-final] textarea");
  const cfCount = await cfTextareas.count();
  if (cfCount > 0) {
    await cfTextareas.first().fill("Modelo LP: max Z = 12*x1 + 18*x2 sujeto a x1 + 2*x2 <= 40, x1 >= 0, x2 >= 0. Precio sombra positivo indica capacidad saturada.");
  }
  await page.locator("#opt-cf-save-btn").click();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#opt-cf-timer")).toBeVisible();
  await page.locator("#opt-cf-submit-btn").click();
  await expect(page.locator("[data-opt-certamen-final]")).toContainText("Resultado");
  await page.screenshot({ path: `${SCREENSHOT_DIR}/certamen-final.png`, fullPage: false });

  expect(errors).toEqual([]);
});

test("Móvil, zoom, 4 temas, respaldo, reinicio y caché de Service Worker en Optimización", async ({ page, context }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("/index.html#opt-o1-1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => navigator.serviceWorker?.controller !== null);

  // Temas: paper, light, coal, ayu
  for (const theme of ["paper", "light", "coal", "ayu"]) {
    await page.locator("#theme-toggle").click();
    await page.locator(`.theme-option[data-theme-value="${theme}"]`).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
  }

  // Zoom 200% simulado sin desborde
  await page.evaluate(() => {
    document.documentElement.style.zoom = "2";
  });
  await expect(page.locator("#chapter-article h1")).toBeVisible();
  await page.evaluate(() => {
    document.documentElement.style.zoom = "1";
  });

  // Móvil (360x800) sin desborde horizontal
  await page.setViewportSize({ width: 360, height: 800 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/o1-1-mobile.png`, fullPage: false });

  // Progreso + respaldo JSON + reinicio preservando tema
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.locator("#mark-complete-btn").click();
  await expect(page.locator("#opt-progress-summary")).toContainText("1/29");

  const downloadPromise = page.waitForEvent("download");
  await page.locator("#export-progress-btn").click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toContain(".json");

  await page.locator("#reset-progress-btn").focus();
  await page.locator("#reset-progress-btn").press("Enter");
  await page.locator("#reset-progress-btn").press("Enter");
  await page.locator("#reset-progress-btn").press("Enter");
  await expect(page.locator("#opt-progress-summary")).toContainText("0/29");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "ayu");

  // Service Worker caché y carga sin conexión
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect.poll(async () => {
    return page.evaluate(async () => Boolean(
      (await caches.match(new URL("/index.html", location.href).href)) &&
      (await caches.match(new URL("/js/optimizacion-o1-1.js", location.href).href)) &&
      (await caches.match(new URL("/optimizacion/data/catalog.json", location.href).href))
    ));
  }).toBe(true);

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#chapter-article h1")).toContainText("O1-1 · Del encargo al modelo");

  expect(errors).toEqual([]);
});

test("Optimización muestra matrices, sistemas y fórmulas dinámicas con MathML", async ({ page }) => {
  await page.goto("/#opt-o0-1");
  await expect(page.locator(".opt-question-heading")).toContainText("Pregunta inicial");
  await expect(page.locator(".opt-formula-block math mtable").first()).toBeVisible();
  await expect(page.locator(".opt-system math mtr")).toHaveCount(2);
  await observar(page, "opt-o0-1-anim");
  const animation = page.locator("#opt-o0-1-anim");
  await expect(animation.locator(".stepper-panel math mtr")).toHaveCount(2);
  await animation.getByRole("button", { name: /Siguiente/ }).click();
  await expect(animation.locator(".stepper-panel math mtr")).toHaveCount(2);
  await page.locator("#o01-x2-input").fill("3");
  await page.getByRole("button", { name: /Comprobar pivoteo/ }).click();
  await expect(page.locator("#o01-fb")).toContainText("Correcto");

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#opt-o0-2");
  await expect(page.locator(".opt-question-prompt math").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("Cada clase de Optimización incluye una introducción desarrollada y un cierre", async ({ page, request }) => {
  const catalog = await (await request.get("/optimizacion/data/catalog.json")).json();
  await page.goto("/#opt-o0-2");
  const notation = page.locator(".opt-notation-list");
  await expect(notation.locator("dt")).toHaveText(["Recta", "Inecuación", "Sumatoria", "Python"]);
  await expect(notation.locator("math munderover")).toHaveCount(1);
  await expect(notation.locator("code")).toHaveText("sum(c[i] * x[i] for i in range(n))");
  await expect(page.locator(".opt-block-practica code").first()).toContainText("all(");

  for (const { id, title, ejercicioComprobacion, sequence } of catalog.modules.flatMap(({ lessons }) => lessons)) {
    await page.evaluate((id) => { location.hash = id; }, id);
    await expect(page.locator("#chapter-article h1")).toHaveText(title);
    const introduction = page.getByRole("region", { name: "Introducción" });
    await expect(introduction).toBeVisible();
    await expect(page.locator(`[data-opt-activity="${ejercicioComprobacion}"]`)).toBeVisible();
    if (sequence) {
      await expect(page.getByRole("heading", { name: "Caso resuelto paso a paso" })).toBeVisible();
      await expect(page.locator('[data-opt-section="ejemploIncompleto"] details[open]')).toHaveCount(0);
      await expect(page.getByRole("heading", { name: "Problema nuevo sin pistas" })).toBeVisible();
      await expect(page.locator('[data-opt-section="problemaTransferencia"] details[open]')).toHaveCount(0);
    }
    await expect(introduction.locator(".opt-intro-reading h3").first()).toBeVisible();
    await expect(introduction.locator(".opt-intro-map dd")).toHaveCount(3);
    const paragraphs = await introduction.locator("p").allInnerTexts();
    expect(paragraphs.join(" ").trim().split(/\s+/).length, id).toBeGreaterThanOrEqual(600);
    const summary = page.locator(".opt-block-resumen");
    await expect(summary.getByRole("heading", { name: "Resumen y cierre" })).toBeVisible();
    await expect(summary.locator(".opt-summary-list li").first()).toBeVisible();
    await expect(summary.locator(".opt-cierre-note")).toBeVisible();
  }
});

test("Preparaciones, controles y certamen componen las fórmulas al mostrar las soluciones", async ({ page }) => {
  await page.goto("/#opt-o1-prep");
  await expect(page.locator("[data-opt-ex-card] math").first()).toBeVisible();

  await page.goto("/#opt-c1");
  const firstQuestion = page.locator("[data-ctrl-q]").first();
  await expect(firstQuestion.locator(".opt-prep-statement math").first()).toBeVisible();
  await page.locator("#opt-ctrl-grade-btn").click();
  await expect(firstQuestion.locator("[data-ctrl-q-sol] math").first()).toBeVisible();

  await page.goto("/#opt-certamen-final");
  await page.locator("#opt-cf-start-btn").click();
  await expect(page.locator(".opt-prep-statement math").first()).toBeVisible();
  const answer = page.locator("[data-cf-why]").first();
  await answer.fill("x_1 <= 40");
  await expect(answer).toHaveValue("x_1 <= 40");
  await page.locator("#opt-cf-submit-btn").click();
  await expect(page.locator("math mfrac").first()).toBeVisible();

  await page.goto("/#opt-o0-2");
  await expect(page.locator(".opt-notation-list code")).toHaveText("sum(c[i] * x[i] for i in range(n))");
});

test("Reproducir avanza y permite volver a ver la animación con movimiento reducido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#opt-o0-1");
  await observar(page, "opt-o0-1-anim");
  const animation = page.locator("#opt-o0-1-anim");
  await expect(page.getByRole("region", { name: "Introducción" })).toBeVisible();
  await animation.getByLabel("Velocidad").selectOption("2");
  await animation.getByRole("button", { name: /Reproducir/ }).click();
  await expect(animation.locator(".stepper-status")).toContainText("Paso 3 de 3");
  await animation.getByRole("button", { name: /Reproducir/ }).click();
  await expect(animation.locator(".stepper-status")).toContainText("Paso 1 de 3");
  await expect(animation.locator(".stepper-status")).toContainText("Paso 3 de 3");
});

test("Continuar marca la clase y el modelo de inventario conserva sus restricciones", async ({ page }) => {
  await page.goto("/#opt-o0-1");
  await page.getByRole("link", { name: /Marcar completada y continuar/ }).click();
  await expect(page).toHaveURL(/#opt-o0-2$/);
  await expect(page.locator("#opt-progress-summary")).toContainText("1/29");

  await page.goto("/#opt-o1-2");
  const intro = page.getByRole("region", { name: "Introducción" });
  await expect(intro).toBeVisible();
  expect((await intro.innerText()).trim().split(/\s+/).length).toBeGreaterThanOrEqual(600);
  await expect(page.locator(".opt-model-equations dt").filter({ hasText: "Sujeto a" })).toBeVisible();
  await expect(page.locator(".opt-model-equations math")).toHaveCount(7);
  await page.locator("[data-ex2-bal]").selectOption("ok");
  await page.locator("[data-ex2-res]").selectOption("ok");
  await page.locator("[data-check-ex2]").click();
  await expect(page.locator("[data-fb-ex2]")).toHaveAttribute("data-state", "ok");
});

test("Optimización conserva el orden por intento y califica por ID de opción", async ({ page, request }) => {
  const data = await (await request.get("/optimizacion/data/controles.json")).json();
  const questions = data.controls.find((ctrl) => ctrl.code === "C1").versions.A;
  await page.goto("/#opt-c1");

  await page.getByRole("button", { name: "Práctica de alternativas" }).click();
  const firstQuestion = page.locator('[data-ctrl-q="C1-A-1"]');
  const choices = firstQuestion.locator('.opt-prep-option input');
  await expect(choices).toHaveCount(4);
  await expect(firstQuestion.locator(".opt-prep-option strong")).toHaveText(["A)", "B)", "C)", "D)"]);
  const order = await choices.evaluateAll((inputs) => inputs.map((input) => input.value));
  const getSeed = () => page.evaluate(() => JSON.parse(localStorage.getItem("pybook_opt_option_attempts_v1"))["control:C1:A:alternativas"]);
  const seed = await getSeed();

  await page.reload();
  await page.getByRole("button", { name: "Práctica de alternativas" }).click();
  await expect(choices).toHaveCount(4);
  expect(await choices.evaluateAll((inputs) => inputs.map((input) => input.value))).toEqual(order);
  expect(await getSeed()).toBe(seed);
  for (const question of questions) {
    const correct = question.opciones.find((option) => option.credito === 1);
    await page.locator(`[data-ctrl-q="${question.id}"] input[value="${correct.id}"]`).check();
  }
  await page.locator("#opt-ctrl-grade-btn").click();
  await expect(page.locator("#opt-ctrl-summary")).toContainText("100/100");
  const result = await page.evaluate(() => JSON.parse(localStorage.getItem("pybook_opt_controls_v1")).C1);
  expect(result.seed).toBe(seed);
  expect(result.answers[0].optionOrder).toEqual(order);
  await page.getByText("Indicadores locales de la práctica").click();
  await expect(page.locator("[data-opt-metrics] tbody tr").first()).toContainText("100%");

  await page.getByRole("button", { name: "Nuevo intento" }).click();
  expect(await getSeed()).not.toBe(seed);
  await expect(page.locator('[data-ctrl-q] input:checked')).toHaveCount(0);

  const bank = await (await request.get("/optimizacion/data/ejercicios-bank.json")).json();
  const exercise = bank.exercises.find((q) => q.moduleCode === "O0" && q.rolPrep === "deteccion_errores");
  await page.goto("/#opt-o0-prep");
  const card = page.locator(`[data-opt-ex-card="${exercise.id}"]`);
  const mistake = exercise.opciones.find((choice) => choice.errorId);
  await card.locator(`input[value="${mistake.id}"]`).check();
  await card.getByRole("button", { name: "Entregar respuesta" }).click();
  await expect(card.getByRole("link", { name: /Repasar O0-/ })).toBeVisible();
  await expect(card.getByRole("link", { name: /Practicar O0-/ })).toBeVisible();
  const option = card.locator(`.opt-prep-option:has(input[value="${exercise.respuesta}"])`);
  const letter = (await option.locator("strong").innerText()).replace(")", "");
  await option.locator("input").check();
  await card.getByRole("button", { name: "Entregar respuesta" }).click();
  await expect(card.locator("[data-feedback-box]")).toContainText("Respuesta correcta");
  await expect(card.locator("[data-solution-box]")).toContainText(`respuesta: ${letter}`);
});

test("Piloto O2 y O3 ofrece práctica gradual y mide densidad de lectura", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/#opt-o2-1");
  const measured = [];
  for (const code of ["o2-1", "o2-2", "o2-3", "o3-1", "o3-2"]) {
    await page.evaluate((code) => { location.hash = "opt-" + code; }, code);
    await expect(page.locator("#chapter-article h1")).toContainText(code.toUpperCase());
    const shell = page.locator(".opt-sections-flow");
    await expect(shell.getByRole("heading", { name: "Mapa de prerrequisitos" })).toBeVisible();
    await expect(shell.getByRole("heading", { name: "Pregunta inicial" })).toBeVisible();
    await expect(shell.getByRole("heading", { name: "Ejemplo resuelto" })).toBeVisible();
    await expect(shell.getByRole("heading", { name: "Completa el paso" })).toBeVisible();
    await expect(shell.locator('[data-opt-section="practicaGuiada"] .opt-hint-details')).toHaveCount(1);
    await expect(shell.getByRole("heading", { name: "Error común" })).toBeVisible();
    await expect(shell.locator(".opt-summary-list li")).toHaveCount(5);
    const ticket = shell.locator('[data-opt-section="ticketSalida"]');
    await expect(ticket.locator("li")).toHaveCount(3);
    await expect(ticket.locator("details[open]")).toHaveCount(0);
    const stats = await shell.evaluate((element) => {
      const words = element.innerText.trim().split(/\s+/).length;
      const headings = [...element.querySelectorAll("section > h2, section > header > h2")]
        .map((heading) => heading.getBoundingClientRect().top)
        .sort((a, b) => a - b);
      const density = Math.max(...headings.map((first) =>
        headings.filter((top) => top >= first && top < first + 800).length));
      return { words, readingMinutes: Math.round(words / 170 * 10) / 10, maxHeadingsPerScreen: density };
    });
    measured.push({ code, ...stats });
    await ticket.getByText("Ver respuesta").first().click();
    await expect(ticket.locator("details[open]")).toHaveCount(1);
  }
  await testInfo.attach("piloto-lectura.json", { body: JSON.stringify(measured, null, 2), contentType: "application/json" });
  console.log("PILOTO OPT " + JSON.stringify(measured));
});

test("El repaso previo al control guarda Leitner por habilidad", async ({ page }) => {
  await page.goto("/#opt-prep-c3");
  const review = page.locator("[data-opt-review]");
  await expect(review.getByRole("heading")).toHaveText("Repaso espaciado por habilidad");
  await review.getByRole("textbox", { name: "Respuesta numérica" }).fill("-1");
  await review.getByRole("button", { name: "Comprobar" }).click();
  await expect(review.locator("[data-opt-review-feedback]")).toContainText("Resultado para revisar");
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("pybook_opt_review_v1")));
  expect(Object.values(saved.leitner.boxes)).toMatchObject([{ box: 1, misses: 1 }]);
  await review.getByRole("button", { name: "Continuar el repaso" }).click();
  await expect(review.getByRole("textbox", { name: "Respuesta numérica" })).toBeFocused();
});

test("El control de desarrollo combina formulación, tolerancia y alternativas", async ({ page }) => {
  await page.goto("/#opt-c1");
  const written = page.locator('[data-ctrl-q="C1-A-1"]');
  const numeric = page.locator('[data-ctrl-q="C1-A-2"]');
  await written.getByRole("textbox", { name: "Formulación escrita" }).fill("Maximizar utilidad, con recursos y cantidades no negativas.");
  await written.getByText("Comparar mi formulación con la pauta").click();
  await written.getByRole("checkbox").first().check();
  const numericCase = await page.evaluate(() => {
    const seed = JSON.parse(localStorage.getItem("pybook_opt_option_attempts_v1"))["control:C1:A:desarrollo"];
    return window.PyBook.optVariants.generators.slack(seed);
  });
  await numeric.getByRole("textbox", { name: "Respuesta numérica" }).fill(String(numericCase.answer) + ",0000001");
  await page.locator("#opt-ctrl-grade-btn").click();
  await expect(written.locator("[data-ctrl-q-fb]")).toContainText("10/30 pts");
  await expect(numeric.locator("[data-ctrl-q-fb]")).toContainText("25/25 pts");
  await expect(page.locator("#opt-ctrl-summary")).toContainText("35/100");
  await page.getByRole("button", { name: "Nuevo intento" }).click();
  await expect(numeric.locator(".opt-prep-statement")).not.toHaveText(numericCase.prompt);
});

test("La justificación del simulacro se revisa con una pauta local", async ({ page }) => {
  await page.goto("/#opt-certamen-final");
  await page.locator("#opt-cf-start-btn").click();
  const first = page.locator("[data-cf-prob]").first();
  await first.locator("[data-cf-why]").fill("Uso variables binarias para el encendido y flujos continuos de potencia.");
  await page.locator("#opt-cf-submit-btn").click();
  await expect(first.getByText("Afirmaciones presentes en mi justificación")).toBeVisible();
  await first.getByRole("checkbox").first().check();
  await expect(first.getByText(/Estimación por palabras clave/)).toHaveCount(0);
  await page.reload();
  await expect(first.getByRole("checkbox").first()).toBeChecked();
});

test("El simulacro guarda los apartados, entrega al vencer y registra el puntaje propio", async ({ page }) => {
  await page.goto("/#opt-certamen-final");
  await page.locator("#opt-cf-start-btn").click();
  const first = page.locator("[data-cf-prob]").first();
  await expect(first.getByRole("radio")).toHaveCount(0);
  await first.locator("[data-cf-part]").first().fill("Defino flujos x y binarias y para encender los generadores.");
  await first.locator("[data-cf-why]").fill("El costo de arranque depende del estado y no del flujo producido.");

  await page.evaluate(() => {
    const key = "pybook_opt_certamen_v1";
    const saved = JSON.parse(localStorage.getItem(key));
    saved["opt-certamen-final"][0].fin_absoluto = Date.now() - 1000;
    localStorage.setItem(key, JSON.stringify(saved));
  });
  await page.reload();
  await expect(first.locator("[data-cf-part]").first()).toHaveValue("Defino flujos x y binarias y para encender los generadores.");
  const scoring = first.locator("[data-cf-calibration]").first();
  await scoring.locator("summary").click();
  await expect(scoring.locator("[data-cf-criterion]").first()).toBeDisabled();
  await scoring.locator("[data-cf-compare]").check();
  await scoring.locator("[data-cf-criterion]").first().check();
  await expect(page.locator("[data-cf-report]")).toContainText("7/100 pts autoevaluados");
  await scoring.locator("[data-cf-criterion]").last().check();
  await expect(page.locator("[data-cf-report]")).toContainText("15/100 pts autoevaluados");
  await expect(page.locator("[data-cf-report] a")).toBeVisible();
  await page.reload();
  await scoring.locator("summary").click();
  await expect(scoring.locator("[data-cf-criterion]").last()).toBeChecked();

  await page.getByRole("button", { name: "Práctica rápida" }).click();
  await page.locator("#opt-cf-start-btn").click();
  await expect(first.getByRole("radio").first()).toBeVisible();
});


async function observar(page, id) {
  const card = page.locator(`[data-opt-prediction="${id}"]`);
  const observation = card.getByRole("region", { name: "Observación" });
  await expect(observation).toBeHidden();
  await card.getByRole("textbox", { name: "Mi predicción" }).fill("El siguiente paso conserva las restricciones.");
  await card.getByRole("button", { name: "Observar" }).press("Enter");
  await expect(observation).toBeFocused();
  await expect(card.getByRole("textbox", { name: "Mi explicación" })).toBeVisible();
}

test("El glosario se abre desde una clase y distingue Python de MathML", async ({ page }) => {
  await page.goto("/#opt-o5-1");
  await page.getByRole("link", { name: "Glosario de Optimización" }).click();
  await expect(page.getByRole("heading", { name: "Glosario de Optimización" })).toBeVisible();
  await expect(page.getByText("Incumbent", { exact: true })).toBeVisible();
  await expect(page.locator("article").locator("math msub").first()).toBeVisible();
  await expect(page.locator("code[data-opt-python]").first()).toHaveText("x_1");
  await expect(page.locator("code[data-opt-python] math")).toHaveCount(0);
  await page.getByRole("link", { name: "Ver en O10-1" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("O10-1");
});


test("El esquema de semiplano se lee completo y el widget se alinea a ambos anchos", async ({ page }) => {
  await page.goto("/#opt-o0-2");
  const intro = page.getByRole("region", { name: "Introducción" });
  const diagram = intro.getByRole("img", { name: /Región factible triangular/ });
  await expect.poll(() => diagram.evaluate((image) => image.naturalWidth)).toBe(270);
  const gate = page.locator('[data-opt-prediction="opt-o0-2-anim"]');
  await gate.getByRole("textbox", { name: "Mi predicción" }).fill("El origen es factible.");
  await gate.getByRole("button", { name: "Observar" }).click();
  const mount = gate.locator("#opt-o0-2-anim");
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 850 });
    await expect(mount).toBeVisible();
    const [gateBox, mountBox, introBox] = await Promise.all([
      gate.boundingBox(), mount.boundingBox(), intro.boundingBox(),
    ]);
    expect(Math.abs(gateBox.width - mountBox.width)).toBeLessThan(2);
    expect(introBox.x + introBox.width).toBeLessThanOrEqual(width);
    await expect(diagram).toBeVisible();
  }
});
