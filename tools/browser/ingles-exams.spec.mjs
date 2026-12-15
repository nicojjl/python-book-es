import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

async function auditExam(page, screen) {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })), screen)
    .toEqual([]);
}

async function answerPartFive(scope) {
  const questions = scope.locator(".exam-reading-question");
  await expect(questions).toHaveCount(6);
  const answers = await (scope.page ? scope.page() : scope).evaluate(() => window.ReadBookPartFive.C2[0].questions.map(question => question[2]));
  for (const [i, answer] of answers.entries()) {
    const radios = questions.nth(i).getByRole("radio");
    await expect(radios).toHaveCount(4);
    await radios.nth(answer).check();
  }
  await expect(scope.getByText("6 de 6 respondidas")).toBeVisible();
}

async function answerListening(page, level, { listeningOnly = false } = {}) {
  const listening = await page.evaluate(level => window.ReadBookExamListening[level][0], level);
  for (const extract of listening.extracts) {
    await expect(page.getByRole("radio")).toHaveCount(extract.options.length);
    await page.getByRole("radio").nth(extract.correct).check();
    await page.getByRole("button", { name: "Siguiente" }).click();
  }
  for (const part of [listening.monologue, listening.dialogue, listening.interview]) {
    const fields = page.locator("#exam-app fieldset");
    await expect(fields).toHaveCount(part.questions.length);
    for (const [index, question] of part.questions.entries()) {
      const field = fields.nth(index);
      if (question.type === "mc") await field.getByRole("radio").nth(question.correct).check();
      else await field.getByRole("textbox").fill(question.expected[0]);
    }
    if (!listeningOnly || part !== listening.interview) {
      await page.getByRole("button", { name: "Siguiente" }).click();
    }
  }
  return listening.extracts.length + listening.monologue.questions.length
    + listening.dialogue.questions.length + listening.interview.questions.length;
}

async function finishProduction(page, count, options = {}) {
  for (let i = 0; i < count; i++) {
    if (options.audit && (i === 0 || i === options.writing)) await auditExam(page, i === 0 ? "Writing" : "Speaking");
    await page.getByRole("textbox").fill("A clear response to the current task.");
    if (i < count - 1) await page.getByRole("button", { name: "Siguiente" }).click();
  }
  await page.getByRole("button", { name: "Entregar" }).click();
  const rubric = page.locator("[data-exam-rubric]");
  await expect(rubric).toHaveCount(count * 4);
  for (const select of await rubric.all()) await select.selectOption("4");
}

test("La carpeta Cambridge abre práctica por destreza dentro del libro", async ({ page }) => {
  await page.goto("/#ingles-certamenes");
  const examTrack = page.locator('#nav-children-course-ingles > .nav-group[data-node-id="ingles-track-examenes"]');
  await expect(examTrack).toHaveCount(1);
  await expect(page.locator("#search-toggle")).toBeHidden();
  await expect(page.locator("#fov-toggle")).toBeVisible();
  const exam = page.locator("#chapter-article #exam-app");
  await expect(exam.locator(".exam-mode-card")).toHaveCount(6);
  await page.locator("#theme-toggle").click();
  await page.locator("#theme-menu [data-theme-value='coal']").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "coal");
  await exam.getByRole("button", { name: /^Reading\b/ }).click();
  const card = exam.locator(".exam-picker");
  await card.getByLabel("Nivel").selectOption("C2");
  await card.getByRole("button", { name: "Iniciar Versión A" }).click();
  await expect(exam.getByLabel("Tiempo")).toHaveValue("0");
  await exam.getByRole("button", { name: "Empezar certamen" }).click();
  await expect(exam.getByText("Preguntas 1–6 de 6")).toBeVisible();
  await expect(exam.getByText("Sin límite")).toBeVisible();
  await answerPartFive(exam);
  await exam.getByRole("button", { name: "Entregar" }).click();
  await exam.getByRole("button", { name: "Guardar práctica revisada" }).click();
  await exam.getByRole("button", { name: "Volver al catálogo" }).click();
  await expect(card).toContainText("1 de 3 versiones completadas");
  await exam.getByRole("button", { name: "Práctica completa (abreviada)" }).click();
  await expect(card).toContainText("0 de 3 versiones completadas");
  await page.evaluate(() => { location.hash = "mi-progreso"; });
  await expect(page.locator("#chapter-article #exam-app")).toHaveCount(0);
  await expect(page.locator("#search-toggle")).toBeVisible();
});

test("El catálogo ofrece A, B y C en A1–C2", async ({ page }) => {
  await page.setViewportSize({ width: 1472, height: 700 });
  await page.goto("/ingles/examenes/index.html");
  await expect(page.getByRole("heading", { name: /Certámenes de Inglés/ })).toBeVisible();
  const picker = page.locator(".exam-picker");
  await expect(picker).toHaveCount(0);
  await page.getByRole("button", { name: /^Listening\b/ }).click();
  await expect(picker).toHaveCount(1);
  await expect(picker.locator(".exam-version-card")).toHaveCount(3);
  await expect(picker.getByRole("progressbar")).toHaveJSProperty("max", 3);
  await expect(picker.getByLabel("Nivel").locator("option")).toHaveCount(6);
  for (const level of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
    await picker.getByLabel("Nivel").selectOption(level);
    await expect(picker.locator(".exam-version-card").getByRole("button")).toHaveText(["Iniciar Versión A", "Iniciar Versión B", "Iniciar Versión C"]);
    await expect(picker).toContainText("0 de 3 versiones completadas");
  }
  await picker.getByLabel("Nivel").selectOption("A1");
  await picker.getByRole("button", { name: "Iniciar Versión A" }).click();
  await page.getByRole("button", { name: "Empezar certamen" }).click();
  await expect(page.getByText("Pregunta 1 de 8")).toBeVisible();
  await expect(page.getByRole("button", { name: /Escuchar audio/ })).toBeVisible();
  await page.getByRole("button", { name: "Volver al catálogo" }).click();
  await page.setViewportSize({ width: 390, height: 850 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("La contingencia de Listening guarda la práctica y deja el progreso auditivo en cero", async ({ page }) => {
  await page.route("**/audio-manifest.js*", route => route.fulfill({ contentType: "application/javascript", body: "window.ReadBookAudioManifest = { tracks: {} };" }));
  await page.addInitScript(() => Object.defineProperty(window, "speechSynthesis", { value: undefined }));
  await page.goto("/ingles/examenes/index.html");
  await page.getByRole("button", { name: /^Listening\b/ }).click();
  const picker = page.locator(".exam-picker");
  await picker.getByLabel("Nivel").selectOption("B1");
  await picker.getByRole("button", { name: "Iniciar Versión A" }).click();
  await page.getByRole("button", { name: "Empezar certamen" }).click();
  await page.getByRole("button", { name: "Activar modo lectura (contingencia)" }).click();
  await auditExam(page, "Listening con transcripción de contingencia");
  await answerListening(page, "B1", { listeningOnly: true });
  await page.getByRole("button", { name: "Entregar" }).click();
  await page.getByRole("button", { name: "Guardar práctica revisada" }).click();
  await expect(page.getByRole("status")).toHaveText("Práctica con transcripción guardada.");
  await expect(page.getByRole("button", { name: "Nuevo intento" })).toBeVisible();
  await page.getByRole("button", { name: "Volver al catálogo" }).click();
  await expect(picker).toContainText("Practicada con transcripción");
  await expect(picker.getByRole("progressbar")).toHaveJSProperty("value", 0);
});

test("Parte 5 publica nueve textos y conserva la lectura de borradores anteriores", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("readbook_exam_practice_v1", JSON.stringify({
    "C2-A": { status: "active", deadline: Date.now() + 600000, index: 4, plays: 0, answers: [] },
  })));
  await page.goto("/ingles/examenes/index.html");
  const papers = await page.evaluate(() => window.ReadBookPartFive);
  expect(Object.keys(papers)).toEqual(["B2", "C1", "C2"]);
  for (const versions of Object.values(papers)) {
    expect(versions).toHaveLength(3);
    for (const paper of versions) {
      expect(paper.passage).toHaveLength(4);
      expect(paper.questions).toHaveLength(6);
      for (const [, options, answer] of paper.questions) {
        expect(new Set(options).size).toBe(4);
        expect(options[answer]).toBeTruthy();
      }
    }
  }
  await page.getByRole("button", { name: "Práctica completa (abreviada)" }).click();
  const c2 = page.locator(".exam-picker");
  await c2.getByLabel("Nivel").selectOption("C2");
  await c2.getByRole("button", { name: "Continuar Versión A" }).click();
  await expect(page.getByText("Pregunta 5 de 12")).toBeVisible();
  await expect(page.getByRole("radio", { name: /always counts as a cost/ })).toBeVisible();
});

test("Un certamen C2 se reanuda, exige todas las tareas y guarda la revisión", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto("/ingles/examenes/index.html");
  await expect(page.locator(".exam-mode-card")).toHaveCount(6);
  await auditExam(page, "Catálogo");
  await page.getByRole("button", { name: "Práctica completa (abreviada)" }).click();
  const c2 = page.locator(".exam-picker");
  await c2.getByLabel("Nivel").selectOption("C2");
  await c2.getByRole("button", { name: "Iniciar Versión A" }).click();
  await auditExam(page, "Introducción");
  await page.getByRole("button", { name: "Empezar certamen" }).click();
  await auditExam(page, "Opción múltiple");
  await page.getByRole("button", { name: "Entregar" }).click();
  await expect(page.getByRole("status")).toContainText("Completa todas");
  const spec = await page.evaluate(() => window.ReadBookExamBank.C2[0]);
  await page.getByRole("radio").nth(spec.grammar[2]).check();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await auditExam(page, "Hueco abierto");
  await page.getByRole("textbox").fill("only");
  await page.reload();
  await page.getByRole("button", { name: "Práctica completa (abreviada)" }).click();
  await c2.getByLabel("Nivel").selectOption("C2");
  await c2.getByRole("button", { name: "Continuar Versión A" }).click();
  await expect(page.getByRole("textbox")).toHaveValue("only");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.getByText("LEGITIMATE", { exact: true })).toBeVisible();
  await page.getByRole("textbox").fill("legitimacy");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.getByText(/Usa de 3 a 8 palabras/)).toBeVisible();
  await page.getByRole("textbox").fill("did it come to light");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await answerPartFive(page);
  await auditExam(page, "Lectura, Parte 5");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await auditExam(page, "Listening");
  const listeningCount = await answerListening(page, "C2");
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await finishProduction(page, spec.write.length + spec.speak.length, { audit: true, writing: spec.write.length });
  await auditExam(page, "Resultado y rúbricas");
  const objectiveCount = 10 + listeningCount;
  await expect(page.getByText(new RegExp(`${objectiveCount} de ${objectiveCount} respuestas objetivas correctas`))).toBeVisible();
  await page.getByRole("button", { name: "Confirmar revisión de Writing y Speaking" }).click();
  await expect(page.getByRole("status")).toHaveText("Versión completada.");
  await page.getByRole("button", { name: "Volver al catálogo" }).click();
  await expect(c2).toContainText("1 de 3 versiones completadas");
  await expect(c2.getByRole("progressbar")).toHaveJSProperty("value", 1);
});

test("Completa una versión B1 de principio a fin en simulacro completo y por destreza", async ({ page }) => {
  await page.goto("/ingles/examenes/index.html");
  const spec = await page.evaluate(() => window.ReadBookExamBank.B1[0]);

  // 1. Simulacro completo B1
  await page.getByRole("button", { name: "Práctica completa (abreviada)" }).click();
  const picker = page.locator(".exam-picker");
  await picker.getByLabel("Nivel").selectOption("B1");
  await picker.getByRole("button", { name: "Iniciar Versión A" }).click();
  await page.getByRole("button", { name: "Empezar certamen" }).click();

  await page.getByRole("radio").nth(spec.read[3]).check();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("radio").nth(spec.grammar[2]).check();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("textbox").fill(spec.cloze[1].split("|")[0]);
  await page.getByRole("button", { name: "Siguiente" }).click();
  const listeningCount = await answerListening(page, "B1");
  await finishProduction(page, spec.write.length + spec.speak.length);
  const objectiveCount = 3 + listeningCount;
  await expect(page.getByText(new RegExp(`${objectiveCount} de ${objectiveCount} respuestas objetivas correctas`))).toBeVisible();
  await page.getByRole("button", { name: "Confirmar revisión de Writing y Speaking" }).click();
  await expect(page.getByRole("status")).toHaveText("Versión completada.");
  await page.getByRole("button", { name: "Volver al catálogo" }).click();
  await expect(picker).toContainText("1 de 3 versiones completadas");

  // 2. Modo por destreza (Reading) B1
  await page.getByRole("button", { name: /^Reading\b/ }).click();
  await picker.getByLabel("Nivel").selectOption("B1");
  await expect(picker).toContainText("0 de 3 versiones completadas");
  await picker.getByRole("button", { name: "Iniciar Versión A" }).click();
  await page.getByRole("button", { name: "Empezar certamen" }).click();

  await page.getByRole("radio").nth(spec.read[3]).check();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("radio").nth(spec.grammar[2]).check();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("textbox").fill(spec.cloze[1].split("|")[0]);

  await page.getByRole("button", { name: "Entregar" }).click();
  await expect(page.getByText("3 de 3 respuestas objetivas correctas")).toBeVisible();
  await page.getByRole("button", { name: "Guardar práctica revisada" }).click();
  await expect(page.getByRole("status")).toHaveText("Versión completada.");
  await page.getByRole("button", { name: "Volver al catálogo" }).click();
  await expect(picker).toContainText("1 de 3 versiones completadas");
});

test("Completa una versión B2 de principio a fin en simulacro completo y por destreza", async ({ page }) => {
  await page.goto("/ingles/examenes/index.html");
  const { spec, part5 } = await page.evaluate(() => ({
    spec: window.ReadBookExamBank.B2[0],
    part5: window.ReadBookPartFive.B2[0],
  }));

  // 1. Simulacro completo B2
  await page.getByRole("button", { name: "Práctica completa (abreviada)" }).click();
  const picker = page.locator(".exam-picker");
  await picker.getByLabel("Nivel").selectOption("B2");
  await picker.getByRole("button", { name: "Iniciar Versión A" }).click();
  await page.getByRole("button", { name: "Empezar certamen" }).click();

  await page.getByRole("radio").nth(spec.grammar[2]).check();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("textbox").fill(spec.cloze[1].split("|")[0]);
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("textbox").fill(spec.formation[2]);
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("textbox").fill(spec.transform[3][0]);
  await page.getByRole("button", { name: "Siguiente" }).click();

  const p5Questions = page.locator(".exam-reading-question");
  await expect(p5Questions).toHaveCount(6);
  for (const [i, [, , rightIdx]] of part5.questions.entries()) {
    await p5Questions.nth(i).getByRole("radio").nth(rightIdx).check();
  }
  await expect(page.getByText("6 de 6 respondidas")).toBeVisible();
  await page.getByRole("button", { name: "Siguiente" }).click();

  const listeningCount = await answerListening(page, "B2");
  await finishProduction(page, spec.write.length + spec.speak.length);
  const objectiveCount = 10 + listeningCount;
  await expect(page.getByText(new RegExp(`${objectiveCount} de ${objectiveCount} respuestas objetivas correctas`))).toBeVisible();
  await page.getByRole("button", { name: "Confirmar revisión de Writing y Speaking" }).click();
  await expect(page.getByRole("status")).toHaveText("Versión completada.");
  await page.getByRole("button", { name: "Volver al catálogo" }).click();
  await expect(picker).toContainText("1 de 3 versiones completadas");

  // 2. Modo por destreza (Use of English) B2
  await page.getByRole("button", { name: /^Use of English\b/ }).click();
  await picker.getByLabel("Nivel").selectOption("B2");
  await expect(picker).toContainText("0 de 3 versiones completadas");
  await picker.getByRole("button", { name: "Iniciar Versión A" }).click();
  await page.getByRole("button", { name: "Empezar certamen" }).click();

  await page.getByRole("radio").nth(spec.grammar[2]).check();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("textbox").fill(spec.cloze[1].split("|")[0]);
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("textbox").fill(spec.formation[2]);
  await page.getByRole("button", { name: "Siguiente" }).click();
  await page.getByRole("textbox").fill(spec.transform[3][0]);

  await page.getByRole("button", { name: "Entregar" }).click();
  await expect(page.getByText("4 de 4 respuestas objetivas correctas")).toBeVisible();
  await page.getByRole("button", { name: "Guardar práctica revisada" }).click();
  await expect(page.getByRole("status")).toHaveText("Versión completada.");
  await page.getByRole("button", { name: "Volver al catálogo" }).click();
  await expect(picker).toContainText("1 de 3 versiones completadas");
});

test("Sincroniza dos pestañas abiertas y exige completar Parte 5 antes de entregar", async ({ context, page }) => {
  await page.goto("/ingles/examenes/index.html");
  const part5 = await page.evaluate(() => window.ReadBookPartFive.B2[1]);

  await page.getByRole("button", { name: /^Reading\b/ }).click();
  const picker = page.locator(".exam-picker");
  await picker.getByLabel("Nivel").selectOption("B2");
  await picker.getByRole("button", { name: "Iniciar Versión B" }).click();
  await page.getByRole("button", { name: "Empezar certamen" }).click();

  // Responder 5 de 6 en Parte 5 (dejar pregunta 3 vacía) y pulsar Entregar
  const p5Questions = page.locator(".exam-reading-question");
  for (let i = 0; i < 6; i++) {
    if (i === 2) continue;
    await p5Questions.nth(i).getByRole("radio").nth(part5.questions[i][2]).check();
  }
  await page.getByRole("button", { name: "Entregar" }).click();
  await expect(page.getByRole("status")).toContainText("Completa todas las preguntas y tareas antes de entregar.");

  // Abrir segunda pestaña en el mismo intento
  const page2 = await context.newPage();
  await page2.goto("/ingles/examenes/index.html");
  await page2.getByRole("button", { name: /^Reading\b/ }).click();
  const picker2 = page2.locator(".exam-picker");
  await picker2.getByLabel("Nivel").selectOption("B2");
  await picker2.getByRole("button", { name: "Continuar Versión B" }).click();
  await expect(page2.getByText("5 de 6 respondidas")).toBeVisible();

  // Completar y entregar en la pestaña 1 -> la pestaña 2 sincroniza automáticamente
  await p5Questions.nth(2).getByRole("radio").nth(part5.questions[2][2]).check();
  await page.getByRole("button", { name: "Entregar" }).click();
  await expect(page2.getByRole("heading", { name: /Resultado · B2 · Versión B/ })).toBeVisible();
  await page2.close();
});

test("WCAG 2.2 AA: foco, teclado, temporizador silencioso, radiogroup/fieldset, zoom 200% y forced-colors", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/ingles/examenes/index.html");

  // Seleccionar modo y verificar que el foco pasa al selector de nivel
  await page.getByRole("button", { name: /^Práctica completa \(abreviada\)/ }).click();
  await expect(page.locator(".exam-picker select")).toBeFocused();

  // Entrar a intro y verificar foco en H1, luego volver al catálogo y verificar foco en H1
  const picker = page.locator(".exam-picker");
  await picker.getByLabel("Nivel").selectOption("B2");
  await picker.getByRole("button", { name: "Iniciar Versión A" }).click();
  await expect(page.locator("#exam-app h1")).toBeFocused();

  await page.getByRole("button", { name: "Volver al catálogo" }).click();
  await expect(page.locator("#exam-app h1")).toBeFocused();

  // Iniciar certamen y verificar temporizador silencioso + radiogroup + teclado
  await page.getByRole("button", { name: /^Práctica completa \(abreviada\)/ }).click();
  await picker.getByLabel("Nivel").selectOption("B2");
  await picker.getByRole("button", { name: "Iniciar Versión A" }).click();
  await page.getByRole("button", { name: "Empezar certamen" }).click();
  await expect(page.locator("#exam-app h1")).toBeFocused();

  const clock = page.locator("time.exam-clock");
  await expect(clock).toBeVisible();
  expect(await clock.getAttribute("role")).toBeNull();
  expect(await clock.getAttribute("aria-live")).toBeNull();

  await expect(page.getByRole("radiogroup")).toHaveCount(1);
  const firstRadio = page.getByRole("radio").first();
  await firstRadio.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("radio").nth(1)).toBeChecked();

  // Aviso role="status" al intentar entregar incompleto
  await page.getByRole("button", { name: "Entregar" }).click();
  await expect(page.getByRole("status")).toContainText("Completa todas");

  // Navegar a Parte 5 (fieldset/legend)
  await page.getByRole("button", { name: "Reading" }).click();
  await expect(page.locator("fieldset.exam-reading-question")).toHaveCount(6);

  // Zoom 200% (640x400) sin desbordamiento horizontal
  await page.setViewportSize({ width: 640, height: 400 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);

  // forced-colors y prefers-reduced-motion
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await expect(page.locator(".exam-card").first()).toBeVisible();
});

test("El menú del libro carga dependencias completas, simulacro A2, audio, errores, preparación y telemetría", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("pybook_theme", "coal");
    localStorage.setItem("readbook_exam_practice_v1", JSON.stringify({
      "A1-B-Reading": { status: "active", deadline: 0, index: 1, plays: 0, answers: [0] },
    }));
  });

  const audioRequests = [];
  await page.route("**/ingles/audio/exams/*.mp3", async (route) => {
    audioRequests.push(new URL(route.request().url()).pathname);
    await route.fulfill({ status: 200, contentType: "audio/mpeg", body: Buffer.alloc(16) });
  });

  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "coal");

  // Entrar por el menú lateral del libro: Inglés -> Certámenes por destreza -> Elegir destreza o simulacro
  await page.locator('[data-node-id="course-ingles"] .nav-course-btn').click();
  await page.locator('[data-node-id="ingles-track-examenes"] .nav-module-btn').click();
  await page.locator('a[data-id="ingles-certamenes"]').click();

  const exam = page.locator("#chapter-article #exam-app");
  await expect(exam.locator(".exam-mode-card")).toHaveCount(6);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "coal");

  // Conservar intento guardado y mostrar evaluación de preparación (ReadinessGate)
  await exam.getByRole("button", { name: /^Reading\b/ }).click();
  const picker = exam.locator(".exam-picker");
  await expect(picker.getByRole("button", { name: "Continuar Versión B" })).toBeVisible();
  await expect(picker).toContainText("Semáforo:");

  // Simulacro completo A2 visible y funcional (en Listening para verificar audio del manifiesto)
  await exam.getByRole("button", { name: /^Listening\b/ }).click();
  await picker.getByLabel("Nivel").selectOption("A2");
  await expect(picker.getByRole("button", { name: "Iniciar Simulacro Completo" })).toBeVisible();
  await picker.getByRole("button", { name: "Iniciar Simulacro Completo" }).click();
  await expect(exam.getByRole("heading", { name: /A2 · Simulacro Completo/ })).toBeVisible();
  await exam.getByRole("button", { name: "Empezar certamen" }).click();
  await expect(exam.locator(".exam-voice-status")).toContainText("Audio real pregenerado");
  await exam.evaluate(() => {
    window.__playedAudioSrc = [];
    const OrigAudio = window.Audio;
    window.Audio = function (src) {
      window.__playedAudioSrc.push(src);
      const a = new OrigAudio(src);
      a.play = () => Promise.resolve();
      return a;
    };
  });
  await exam.getByRole("button", { name: /Escuchar audio/ }).click();
  const playedSrc = await exam.evaluate(() => window.__playedAudioSrc);
  expect(playedSrc[0]).toMatch(/^ingles\/audio\/exams\//);

  // Activar telemetría y comprobar banco de errores + telemetría al entregar un Reading A1 con error
  await exam.getByRole("button", { name: "Volver al catálogo" }).click();
  await exam.getByRole("button", { name: /^Reading\b/ }).click();
  await picker.getByLabel("Nivel").selectOption("A1");
  await picker.getByRole("button", { name: "Iniciar Versión A" }).click();
  await exam.getByRole("button", { name: "Empezar certamen" }).click();
  await page.evaluate(() => {
    window.ReadBookErrorBank?.clearErrors?.();
    window.ReadBookPilot?.clearPilotData?.();
    window.ReadBookPilot?.setOptIn?.(true);
  });

  const radios = exam.getByRole("radio");
  const firstCorrect = await page.evaluate(() => window.ReadBookExamBank.A1[0].grammar[2]);
  const wrongIdx = firstCorrect === 0 ? 1 : 0;
  await radios.nth(wrongIdx).check();
  await exam.getByRole("button", { name: "Siguiente" }).click();
  // Responder el resto para poder entregar
  while (true) {
    const radioCount = await exam.getByRole("radio").count();
    if (radioCount > 0) {
      const checked = await exam.locator('input[type="radio"]:checked').count();
      if (checked === 0) await exam.getByRole("radio").first().check();
    } else {
      const box = exam.getByRole("textbox").first();
      if (await box.count()) await box.fill("park");
    }
    const nextBtn = exam.getByRole("button", { name: "Siguiente" });
    if (await nextBtn.isEnabled()) await nextBtn.click();
    else break;
  }
  await exam.getByRole("button", { name: "Entregar" }).click();
  await expect(exam.getByRole("heading", { name: /Resultado · A1 · Versión A/ })).toBeVisible();

  const diagnostics = await page.evaluate(() => ({
    errors: window.ReadBookErrorBank?.getErrors?.() || [],
    pilot: window.ReadBookPilot?.loadState?.()?.records || [],
    optedIn: window.ReadBookPilot?.isOptedIn?.() || false,
    theme: document.documentElement.dataset.theme,
    saved: JSON.parse(localStorage.getItem("readbook_exam_practice_v1") || "{}"),
  }));
  expect(diagnostics.errors.length).toBeGreaterThanOrEqual(1);
  expect(diagnostics.optedIn).toBe(true);
  expect(diagnostics.pilot.length).toBeGreaterThanOrEqual(3);
  expect(diagnostics.theme).toBe("coal");
  expect(diagnostics.saved["A1-B-Reading"]?.status).toBe("active");
});

test("Certámenes: si el archivo empieza a sonar y falla después, el respaldo por síntesis no descuenta otra escucha", async ({ page }) => {
  await page.clock.install();
  await page.addInitScript(() => {
    window.__examSynthCalls = 0;
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        getVoices: () => [{ name: "GB", lang: "en-GB", localService: true, default: true }],
        speak() { window.__examSynthCalls += 1; },
        cancel() {},
      },
    });
    window.SpeechSynthesisUtterance = class {
      constructor(text) { this.text = text; }
    };
    window.Audio = class {
      constructor(src) {
        this.src = src;
        this.playbackRate = 1;
        this._listeners = {};
      }
      addEventListener(ev, fn) { (this._listeners[ev] = this._listeners[ev] || []).push(fn); }
      play() {
        setTimeout(() => {
          (this._listeners.error || []).forEach(fn => fn());
        }, 500);
        return Promise.resolve();
      }
      pause() {}
    };
  });

  await page.goto("/ingles/examenes/index.html");
  await page.getByRole("button", { name: /^Listening\b/ }).click();
  const picker = page.locator(".exam-picker");
  await picker.getByLabel("Nivel").selectOption("A2");
  await picker.getByRole("button", { name: "Iniciar Simulacro Completo" }).click();
  await page.getByRole("button", { name: "Empezar certamen" }).click();

  const playBtn = page.locator("button[data-exam-play]");
  await expect(playBtn).toContainText("2 disponibles");
  await playBtn.click();
  await expect(playBtn).toContainText("1 disponible");

  // Avanzar el reloj controlado para disparar el error tras haber empezado a sonar
  await page.clock.runFor(600);
  expect(await page.evaluate(() => window.__examSynthCalls)).toBe(1);
  await expect(playBtn).toContainText("1 disponible");
});

test("Abre los temarios desde un certamen y permite reintentar un fallo de red", async ({ page }) => {
  await page.addInitScript(() => {
    const fetch = window.fetch.bind(window);
    window.failListeningManifest = true;
    window.fetch = (url, options) => {
      if (window.failListeningManifest && url === "ingles/data/listening.json") {
        return Promise.resolve(new Response(null, { status: 503 }));
      }
      return fetch(url, options);
    };
  });
  await page.goto("/#ingles-certamenes");
  await expect(page.getByRole("heading", { name: /Certámenes de Inglés/ })).toBeVisible();
  const track = (name) => page.locator(`[data-node-id="ingles-track-${name}"]`);
  const toggle = (name) => track(name).locator(":scope > .nav-row > .nav-toggle-caret");
  for (const name of ["texto", "listening", "speaking"]) await toggle(name).click();
  for (const name of ["texto", "speaking"]) {
    await expect(track(name).getByRole("button", { name: /^Nivel A1/ }).first()).toBeVisible();
  }
  await expect(track("listening").getByText("No se pudo cargar el temario", { exact: false })).toBeVisible();
  await page.evaluate(() => { window.failListeningManifest = false; });
  await toggle("listening").click();
  await toggle("listening").click();
  await expect(track("listening").getByRole("button", { name: /^Nivel A1/ }).first()).toBeVisible();
});
