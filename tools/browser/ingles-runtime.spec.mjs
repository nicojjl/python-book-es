import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const catalog = JSON.parse(readFileSync(new URL("../../ingles/data/lessons.json", import.meta.url), "utf8"));
const listeningCatalog = JSON.parse(readFileSync(new URL("../../ingles/data/listening.json", import.meta.url), "utf8"));
const listeningCount = listeningCatalog.levels.flatMap((level) => level.units.flatMap((unit) => unit.lessons)).length;
const speakingCatalog = JSON.parse(readFileSync(new URL("../../ingles/data/speaking.json", import.meta.url), "utf8"));
const speakingCount = speakingCatalog.levels.flatMap((level) => level.units.flatMap((unit) => unit.lessons)).length;
const lessons = new Map(catalog.levels.flatMap((level) =>
  level.units.flatMap((unit) => unit.lessons.map((lesson) => [lesson.id, lesson])),
));
const englishCount = lessons.size + 1 + listeningCount + speakingCount;
const diagnosticKey = "readbook_diagnostic_v1";
const completedKey = "readbook_completed_v1";
const leitnerKey = "readbook_leitner_v1";

test.describe("Ciclo de vida entre los dos lectores", () => {
  test.use({ serviceWorkers: "block" });

  test("Reintentar vuelve a descargar el script de inglés tras un error de red", async ({ page }) => {
    let attempts = 0;
    await page.route("**/ingles/js/lectura-glosas.js", route => {
      attempts++;
      return attempts === 1 ? route.abort() : route.continue();
    });
    await page.goto("/index.html#ingles-a1-u2-l1");
    const article = page.locator("#chapter-article");
    const error = article.getByRole("alert").filter({ hasText: "No se pudo cargar" });
    await expect(error).toBeVisible();
    await expect(page.locator('script[src="ingles/js/lectura-glosas.js"]')).toHaveCount(0);
    await error.getByRole("button", { name: "Reintentar" }).click();
    await expect(page.locator("body")).toHaveAttribute("data-lesson-id", "a1-u2-l1");
    await expect(error).toHaveCount(0);
    expect(attempts).toBe(2);
  });

  test("Cambiar a Python detiene el temporizador del examen anterior", async ({ page }) => {
    await page.clock.install();
    const article = await visit(page, "ingles-c1-evaluacion-a");
    const display = article.locator("#exam-timer-display");
    const removedTimer = await display.elementHandle();
    await article.locator("#exam-timer-start").click();
    await page.clock.runFor(1100);
    const runningValue = await display.textContent();
    expect(runningValue).toBe("37:59");
    await visit(page, "portada");
    await expect(display).toHaveCount(0);
    const stoppedValue = await removedTimer.textContent();
    await page.clock.runFor(3000);
    expect(await removedTimer.textContent()).toBe(stoppedValue);
  });

  test("Python e inglés standalone comparten el tema en ambas direcciones", async ({ page }) => {
    await page.goto("/index.html#portada");
    await page.locator("#theme-toggle").click();
    await page.locator('[data-theme-value="coal"]').click();
    await page.goto("/ingles/index.html");
    await expect(page.locator("#theme-select")).toHaveValue("coal");
    await page.locator("#theme-select").selectOption("ayu");
    await page.goto("/index.html#portada");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "ayu");
    expect(await page.evaluate(() => ["pybook_theme", "readbook_theme_v1"].map(
      key => JSON.parse(localStorage.getItem(key))
    ))).toEqual(["ayu", "ayu"]);
  });
});

async function visit(page, id) {
  await page.goto("/index.html#" + id);
  if (id.startsWith("ingles-")) {
    const lessonId = id === catalog.diagnostic.id ? catalog.diagnostic.lessonId : lessons.get(id).lessonId;
    await expect(page.locator("body")).toHaveAttribute("data-lesson-id", lessonId);
  }
  return page.locator("#chapter-article");
}

async function gradeDiagnosticStage(article, stage, correctCount) {
  const form = article.locator('form[data-stage-form="' + stage + '"]');
  await expect(form).toBeVisible();
  const questions = await form.locator(".quiz-question").all();
  expect(questions).toHaveLength(4);
  for (const [index, question] of questions.entries()) {
    const correct = await question.getAttribute("data-answer");
    const option = index < correctCount
      ? question.locator('input[value="' + correct + '"]')
      : question.locator('input[type="radio"]:not([value="' + correct + '"])').first();
    await option.check();
  }
  await form.locator('[type="submit"]').click();
}

const routes = [
  ["A1", 1, "Empezar", [["a2b1", 0], ["a1", 1]]],
  ["A1", 4, "Comenzar", [["a2b1", 1], ["a1", 2]]],
  ["A2", 1, "Comenzar", [["a2b1", 2]]],
  ["B1", 1, "Comenzar", [["a2b1", 3], ["b2", 1]]],
  ["B2", 1, "Comenzar", [["a2b1", 4], ["b2", 2]]],
  ["B2", 6, "Comenzar", [["a2b1", 4], ["b2", 3]], "diag-stop-b2-btn"],
  ["C1", 1, "Comenzar", [["a2b1", 4], ["b2", 4], ["c1", 2]], "diag-go-c1-btn"],
  ["C2", 1, "Comenzar", [["a2b1", 4], ["b2", 4], ["c1", 4]], "diag-go-c1-btn"],
];

for (const [level, unit, action, stages, b2Choice] of routes) {
  test("Diagnóstico recomienda y abre " + level + " U" + unit, async ({ page }) => {
    const article = await visit(page, catalog.diagnostic.id);
    for (const [stage, correct] of stages) {
      if (stage === "c1") await article.locator("#" + b2Choice).click();
      await gradeDiagnosticStage(article, stage, correct);
    }
    if (b2Choice === "diag-stop-b2-btn") await article.locator("#" + b2Choice).click();

    const id = "ingles-" + level.toLowerCase() + "-u" + unit + "-l1";
    expect(lessons.has(id)).toBe(true);
    const link = article.locator("#diag-start-link");
    await expect(link).toHaveText(action + " en Inglés " + level + " · Unidad " + unit + " →");
    await expect(link).toHaveAttribute("href", "#" + id);
    const saved = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), diagnosticKey);
    expect(saved.targetHash).toBe("#" + id);
    await link.click();
    await expect(page.locator("body")).toHaveAttribute("data-lesson-id", lessons.get(id).lessonId);
    await expect(article.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#ingles-progress-summary")).toHaveText(`Inglés: 1/${englishCount}`);
  });
}

for (const level of ["b2", "c1", "c2"]) {
  test("Checklist " + level.toUpperCase() + " exige resumen y los tres criterios", async ({ page }) => {
    const article = await visit(page, "ingles-" + level + "-u1-l1");
    const input = article.locator("#summary-input");
    const button = article.locator('[data-reveal-target="summary-model"]');
    const model = article.locator("#summary-model");
    const hint = article.locator("#summary-hint");
    const checks = article.locator(".summary-checklist input");

    await expect(checks).toHaveCount(3);
    await expect(hint).toHaveAttribute("aria-live", "polite");
    await button.click();
    await expect(input).toBeFocused();
    await expect(hint).toContainText("Escribe primero");
    await expect(model).toBeHidden();

    await input.fill("La idea central depende de la evidencia del texto.");
    await button.click();
    await expect(checks.first()).toBeFocused();
    await expect(hint).toContainText("Marca los tres criterios");
    await expect(model).toBeHidden();
    await checks.nth(0).check();
    await checks.nth(1).check();
    await button.click();
    await expect(checks.nth(2)).toBeFocused();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await checks.nth(2).check();
    await button.click();
    await expect(model).toBeVisible();
    await expect(hint).toBeEmpty();
  });
}

for (const [index, level] of catalog.levels.entries()) {
  const next = catalog.levels[index + 1];
  const exams = level.units.flatMap(unit => unit.lessons.filter(lesson => lesson.kind === "exam"));
  for (const exam of exams) {
    test(exam.lessonId + " muestra la ruta correcta al aprobar y conserva el reintento", async ({ page }) => {
      const article = await visit(page, exam.id);
      const questions = article.locator(".quiz-question");
      const pass = article.locator("#exam-pass-box");
      const retry = article.locator("#exam-retry-box");
      const submit = article.locator("#check-quiz-btn");

      await expect(questions).toHaveCount(exam.questions);
      await expect(pass).toBeHidden();
      const fields = await Promise.all((await questions.all()).map(async (question) => ({
        question,
        answer: await question.getAttribute("data-answer"),
        evidence: await question.getAttribute("data-evidence"),
      })));
      for (const { question, answer, evidence } of fields) {
        await question.locator('input[type="radio"]:not([value="' + answer + '"])').first().check();
        if (evidence) await question.locator(".quiz-evidence-select").selectOption(evidence);
      }
      await submit.click();
      await expect(pass).toBeHidden();
      await expect(retry).toBeVisible();
      await expect(retry.locator("a")).toHaveAttribute("href", "#" + exam.parallelId);

      for (const { question, answer } of fields) {
        await question.locator('input[value="' + answer + '"]').check();
      }
      await submit.click();
      await expect(pass).toBeVisible();
      await expect(retry).toBeHidden();
      const href = next ? next.units[0].lessons[0].id : catalog.diagnostic.id;
      const text = next
        ? "Continuar a Nivel " + next.code + " · Unidad 1 →"
        : "Revisar diagnóstico o explorar cualquier unidad →";
      if (!next) await expect(pass).toContainText("Completaste el recorrido de Lectura en Inglés A1–C2.");
      const link = pass.getByRole("link", { name: text });
      await expect(link).toHaveAttribute("href", "#" + href);
      await link.click();
      await expect(page.locator("body")).toHaveAttribute("data-lesson-id", (next ? lessons.get(href) : catalog.diagnostic).lessonId);
    });
  }
}

test("El respaldo del sidebar restaura ambos cursos y los archivos anteriores preservan inglés", async ({ page }) => {
  const article = await visit(page, "portada");
  await expect(article.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#ingles-progress-summary")).toHaveText(`Inglés: 0/${englishCount}`);
  const diagnostic = { recommendedLevel: "B1", targetHash: "#ingles-b1-u1-l1" };
  await page.evaluate(({ diagnostic, diagnosticKey, completedKey, leitnerKey }) => {
    localStorage.setItem(diagnosticKey, JSON.stringify(diagnostic));
    localStorage.setItem(completedKey, JSON.stringify(["diagnostico", "a1-u1-l1", "no-existe"]));
    localStorage.setItem(leitnerKey, JSON.stringify({ version: 1, boxes: { "en:welcome": { box: 1 } } }));
    window.PyBook.storage.set(window.PyBook.storage.KEYS.PROGRESS.key, ["portada"]);
  }, { diagnostic, diagnosticKey, completedKey, leitnerKey });

  const downloaded = page.waitForEvent("download");
  await page.locator("#export-progress-btn").click();
  const snapshot = JSON.parse(readFileSync(await (await downloaded).path(), "utf8"));
  expect(snapshot.schema).toBe("pybook_progress_export_v1");
  expect(snapshot.completed).toEqual(["portada"]);
  expect(snapshot.readbook.diagnostic).toEqual(diagnostic);
  expect(snapshot.readbook.leitner.boxes["en:welcome"].box).toBe(1);

  await page.evaluate(({ diagnosticKey, completedKey, leitnerKey }) => {
    for (const key of [diagnosticKey, completedKey, leitnerKey]) localStorage.removeItem(key);
    window.PyBook.storage.set(window.PyBook.storage.KEYS.PROGRESS.key, []);
  }, { diagnosticKey, completedKey, leitnerKey });
  page.on("dialog", dialog => dialog.accept());
  const loaded = page.waitForEvent("load");
  await page.locator("#import-progress-file").setInputFiles({
    name: "respaldo.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(snapshot)),
  });
  await loaded;
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key)), diagnosticKey)).toEqual(diagnostic);
  await visit(page, "ingles-a1-u1-l1");
  await expect(page.locator("#ingles-progress-summary")).toHaveText(`Inglés: 2/${englishCount}`);
  await expect(page.locator("#progress-summary")).toHaveText("Python: 1 / 165 (1%)");
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key)), leitnerKey)).toEqual(snapshot.readbook.leitner);

  const { readbook, ...legacy } = snapshot;
  const results = await page.evaluate(({ legacy, readbook }) => {
    const controller = window.PyBook.backup.createUiController();
    const invalid = controller.importProgressFromJson(JSON.stringify({
      ...legacy, completed: [], readbook: { ...readbook, diagnostic: [] },
    }));
    const pythonCompleted = window.PyBook.getCompletedSet().has("portada");
    const old = controller.importProgressFromJson(JSON.stringify(legacy));
    return { invalid, old, pythonCompleted };
  }, { legacy, readbook });
  expect(results.invalid.ok).toBe(false);
  expect(results.pythonCompleted).toBe(true);
  expect(results.old.ok).toBe(true);
  await expect(page.locator("#ingles-progress-summary")).toHaveText(`Inglés: 2/${englishCount}`);
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key)), diagnosticKey)).toEqual(diagnostic);
});
