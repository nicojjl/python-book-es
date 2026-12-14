import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

function mockSpeech() {
  const synth = new EventTarget();
  Object.assign(synth, {
    paused: false,
    voices: [],
    calls: [],
    cancels: 0,
    getVoices() { return this.voices; },
    speak(utterance) { this.calls.push(utterance); },
    cancel() { this.cancels++; },
    pause() { this.paused = true; },
    resume() { this.paused = false; },
  });
  Object.defineProperty(window, "speechSynthesis", { value: synth });
  window.SpeechSynthesisUtterance = class {
    constructor(text) { this.text = text; }
  };
}

test("Listening alterna voces, permite pausar y cancela al salir de la SPA", async ({ page }) => {
  await page.addInitScript(mockSpeech);
  await page.goto("/index.html#ingles-listening-a1-u1-l1");
  const player = page.locator("[data-listening-player]");
  const article = page.locator("#chapter-article");
  const transcript = article.getByText("Hi! Are you new in this building?", { exact: true });
  await expect(player.getByRole("status")).toHaveText(/Turno 1 de 8 · Sam · EE. UU./);
  await expect(transcript).toBeHidden();
  await page.evaluate(() => {
    speechSynthesis.voices = [{ lang: "en-US", localService: true }];
    speechSynthesis.dispatchEvent(new Event("voiceschanged"));
  });
  await expect(player.locator(".listening-voices")).toContainText("EE. UU. (en-US): voz nativa");
  await expect(player.locator(".listening-voices")).toContainText("Reino Unido (en-GB): acento simulado");
  await player.getByRole("button", { name: /Reproducir/ }).click();
  await player.getByRole("button", { name: /Pausar/ }).click();
  await expect(player.getByRole("status")).toContainText("En pausa");
  expect(await page.evaluate(() => speechSynthesis.paused)).toBe(true);
  await player.getByRole("button", { name: /Reproducir/ }).click();
  await page.evaluate(() => speechSynthesis.calls[0].onend());
  await expect(player.getByRole("status")).toHaveText(/Turno 2 de 8 · Clara · Reino Unido/);
  await player.getByLabel("Velocidad").selectOption("0.75");
  await player.getByRole("button", { name: "Repetir turno actual" }).click();
  const latest = await page.evaluate(() => {
    const { text, lang, pitch, rate } = speechSynthesis.calls.at(-1);
    return { text, lang, pitch, rate };
  });
  expect(latest.text).toContain("flat four");
  expect(latest.lang).toBe("en-US");
  // Con una sola voz, el segundo hablante se distingue por el tono de respaldo.
  expect(latest.pitch).toBeCloseTo(1.232, 6);
  expect(latest.rate).toBeCloseTo(0.6375);
  await page.getByRole("button", { name: "¿No entendiste algo? Revisar resumen" }).click();
  await page.getByText("Ver transcripción completa en inglés", { exact: true }).click();
  await expect(transcript).toBeVisible();
  await expect(article.locator('li[aria-current="true"]')).toContainText("Clara");
  await player.getByRole("button", { name: "Reiniciar" }).click();
  await expect(player.getByRole("status")).toContainText("Turno 1 de 8");
  const beforeExit = await page.evaluate(() => speechSynthesis.cancels);
  await page.evaluate(() => { location.hash = "#portada"; });
  await expect(player).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => speechSynthesis.cancels)).toBe(beforeExit + 1);
  const total = await page.evaluate(() => speechSynthesis.calls.length);
  await page.evaluate(() => speechSynthesis.calls.at(-1).onend());
  expect(await page.evaluate(() => speechSynthesis.calls.length)).toBe(total);
});

test("La página independiente funciona y admite turnos JSON", async ({ page }) => {
  await page.addInitScript(mockSpeech);
  await page.goto("/ingles/listening/a1/u1-l1.html");
  const player = page.locator("[data-listening-player]");
  await expect(player.getByRole("button", { name: /Reproducir/ })).toBeEnabled();
  await page.evaluate(() => {
    const nextPlayer = document.createElement("section");
    nextPlayer.dataset.listeningPlayer = "";
    nextPlayer.dataset.turns = JSON.stringify([
      { speaker: "Ana", accent: "en-IE", pitch: 1, rate: 1, text: "Good morning." },
    ]);
    document.querySelector("[data-listening-player]").replaceWith(nextPlayer);
    window.ReadBookListening.mount(nextPlayer);
  });
  await player.getByRole("button", { name: /Reproducir/ }).click();
  expect(await page.evaluate(() => speechSynthesis.calls[0].text)).toBe("Good morning.");
  await page.evaluate(() => speechSynthesis.calls[0].onend());
  await expect(player.getByRole("status")).toContainText("Audio finalizado");
});

test("La transcripción queda disponible sin síntesis de voz", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "speechSynthesis", { value: undefined });
  });
  await page.goto("/ingles/listening/a1/u1-l1.html");
  const player = page.locator("[data-listening-player]");
  await expect(player.getByRole("button", { name: /Reproducir/ })).toBeDisabled();
  await page.getByRole("button", { name: "¿No entendiste algo? Revisar resumen" }).click();
  await page.getByText("Ver transcripción completa en inglés", { exact: true }).click();
  await expect(page.getByText(/Are you new in this building/)).toBeVisible();
});

test("El resumen es opcional y el quiz guarda un respaldo desde la SPA", async ({ page }) => {
  await page.goto("/index.html#ingles-listening-a1-u1-l1");
  const article = page.locator("#chapter-article");
  const summary = article.getByRole("button", { name: "¿No entendiste algo? Revisar resumen" });
  const panel = article.locator("#neighbor-summary");
  await expect(summary).toHaveAttribute("aria-controls", "neighbor-summary");
  await expect(panel).toBeHidden();
  await summary.click();
  await expect(summary).toHaveAttribute("aria-expanded", "true");
  await expect(panel.getByText("Frases clave escuchadas")).toBeVisible();
  const transcript = panel.locator("[data-listening-transcript]");
  await expect(transcript).not.toHaveAttribute("open", "");
  await summary.click();
  await expect(panel).toBeHidden();

  const quiz = article.locator("[data-listening-quiz]");
  const questions = quiz.getByRole("group");
  await expect(questions).toHaveCount(5);
  await expect(questions.nth(0).getByRole("radio")).toHaveCount(4);
  await expect(questions.nth(1).getByRole("radio")).toHaveCount(4);
  await questions.nth(0).getByRole("radio", { name: "Apartamento dos" }).check();
  await quiz.getByRole("button", { name: "Comprobar respuestas" }).click();
  await expect(questions.nth(0)).toContainText("Clara no dice «flat two»");
  await expect(quiz.locator("[data-listening-result]")).toContainText("Preguntas sin responder: 4");
  expect(await page.evaluate(() => localStorage.getItem("readbook_listening_completed_v1"))).toBeNull();

  await questions.nth(0).getByRole("radio", { name: "Apartamento cuatro" }).check();
  await questions.nth(1).getByRole("radio", { name: "En Green Street" }).check();
  await questions.nth(2).getByRole("radio", { name: "Falso" }).check();
  await questions.nth(3).getByRole("radio", { name: "Verdadero" }).check();
  await quiz.getByRole("textbox").fill("  sAm  ");
  await quiz.getByRole("button", { name: "Comprobar respuestas" }).click();
  await expect(quiz.locator("[data-listening-result]")).toHaveText("5/5 respuestas correctas.");
  await expect(quiz.locator("[data-listening-completion]")).toContainText("Lección completada");
  await expect(page.locator("#mark-complete-btn")).toHaveAttribute("aria-pressed", "true");

  const downloaded = page.waitForEvent("download");
  await page.locator("#export-progress-btn").click();
  const stream = await (await downloaded).createReadStream();
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  const backup = Buffer.concat(chunks).toString("utf8");
  expect(JSON.parse(backup).readbook.listeningCompleted).toEqual(["listening-a1-u1-l1"]);
  await page.evaluate(() => window.ReadBook.storage.clearGroups("progress"));
  await page.reload();
  await expect(quiz.locator("[data-listening-completion]")).not.toContainText("Lección completada");

  page.on("dialog", (dialog) => dialog.accept());
  const fileChooser = page.waitForEvent("filechooser");
  await page.locator("#import-progress-btn").click();
  const restored = page.waitForEvent("load");
  await (await fileChooser).setFiles({
    name: "progreso.json",
    mimeType: "application/json",
    buffer: Buffer.from(backup),
  });
  await restored;
  await expect(quiz.locator("[data-listening-completion]")).toContainText("Lección completada");
  await page.reload();
  await expect(quiz.locator("[data-listening-completion]")).toContainText("Lección completada");
});

test("el volumen se aplica al turno actual y las voces muestran banderas", async ({ page }) => {
  await page.addInitScript(mockSpeech);
  await page.goto("/index.html#ingles-listening-a1-u1-l1");
  const player = page.locator("[data-listening-player]");
  const volume = player.getByRole("slider", { name: "Volumen" });
  const mute = player.getByRole("button", { name: "Silenciar audio" });
  await expect(player.locator(".listening-current .listening-flag")).toHaveText("🇺🇸");
  await volume.fill("45");
  await expect(volume).toHaveAttribute("aria-valuetext", "45%");
  await player.getByRole("button", { name: /Reproducir/ }).click();
  const spokenVolume = () => page.evaluate(() => speechSynthesis.calls.at(-1).volume);
  expect(await spokenVolume()).toBe(.45);
  await mute.click();
  await expect(mute).toHaveAttribute("aria-pressed", "true");
  expect(await spokenVolume()).toBe(0);
  await mute.click();
  expect(await spokenVolume()).toBe(.45);
  await page.evaluate(() => speechSynthesis.calls.at(-1).onend());
  await expect(player.locator(".listening-current .listening-flag")).toHaveText("🇬🇧");
  expect(await spokenVolume()).toBe(.45);
});

test("los seis niveles ofrecen el mismo control de volumen", async ({ page }) => {
  for (const [level, lesson] of [
    ["a1", "u1-l1"], ["a2", "u1-l1"], ["b1", "u1-l1"],
    ["b2", "u1-l1"], ["c1", "u1-l1"], ["c2", "u1-l1"],
  ]) {
    await page.goto(`/ingles/listening/${level}/${lesson}.html`);
    await expect(page.getByRole("slider", { name: "Volumen" }).first()).toHaveValue("100");
    await expect(page.locator(".listening-current .listening-flag").first()).not.toBeEmpty();
  }
});

test("Listening: resaltado por boundary, velocidad 0.6x, bucle de turno, solo este turno, fragmentación, dictado y puente a Speaking", async ({ page }) => {
  await page.addInitScript(mockSpeech);
  await page.goto("/index.html#ingles-listening-a1-u1-l1");
  const player = page.locator("[data-listening-player]");
  const article = page.locator("#chapter-article");

  // 1. Velocidad 0.6x + bucle de turno + boundary word highlight
  await player.getByLabel("Velocidad").selectOption("0.6");
  const loopBtn = player.getByRole("button", { name: /Bucle turno/ });
  await loopBtn.click();
  await expect(loopBtn).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "¿No entendiste algo? Revisar resumen" }).click();
  await page.getByText("Ver transcripción completa en inglés", { exact: true }).click();

  await player.getByRole("button", { name: /Reproducir/ }).click();
  const rateUsed = await page.evaluate(() => speechSynthesis.calls.at(-1).rate);
  expect(rateUsed).toBeCloseTo(0.51);

  // Simular evento boundary sobre "building?" (offset 24 en "Hi! Are you new in this building?")
  await page.evaluate(() => {
    const utt = speechSynthesis.calls.at(-1);
    utt.onboundary({ name: "word", charIndex: 24, charLength: 8 });
  });
  await expect(article.locator(".listening-word.is-spoken-word")).toHaveText("building?");

  // Con bucle activo, onend vuelve a reproducir Turno 1 de 8
  await page.evaluate(() => speechSynthesis.calls.at(-1).onend());
  await expect(player.getByRole("status")).toContainText("Turno 1 de 8");

  // Desactivar bucle y probar "Solo este turno" en turno 2
  await loopBtn.click();
  await article.locator('button[data-turn-repeat="1"]').click();
  await expect(player.getByRole("status")).toContainText("Turno 2 de 8");
  await page.evaluate(() => speechSynthesis.calls.at(-1).onend());
  await expect(player.getByRole("status")).toContainText("Audio finalizado");

  // 2. Modo dictado usando speaking-score.js
  const dictation = player.locator("[data-listening-dictation]");
  await dictation.locator("summary").click();
  await dictation.locator("[data-dictation-input]").fill("Yes, I am! My name is Clara. I live in flat four.");
  await dictation.getByRole("button", { name: "Comprobar dictado" }).click();
  await expect(dictation.locator(".listening-dictation-result")).toContainText("Precisión del dictado: 100 %");

  // 3. Puente "Pasar a Speaking"
  const bridge = article.locator(".listening-to-speaking-btn");
  await expect(bridge).toHaveAttribute("href", "#ingles-speaking-a1-u1-l1");
});

test("Listening: fragmenta turnos largos (>160 chars) y pausa/reanuda en Android con cancel + reanudar por turno", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "userAgent", {
      value: "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/120.0.0.0 Mobile Safari/537.36",
      configurable: true,
    });
  });
  await page.addInitScript(mockSpeech);
  await page.goto("/ingles/listening/a1/u1-l1.html");

  const player = page.locator("[data-listening-player]");
  const longText = "First sentence is quite long so we can test Chrome speech chunking properly here. Second sentence continues with enough words to exceed the one hundred sixty character threshold easily.";
  await page.evaluate((txt) => {
    const nextPlayer = document.createElement("section");
    nextPlayer.dataset.listeningPlayer = "";
    nextPlayer.dataset.turns = JSON.stringify([
      { speaker: "Ana", accent: "en-US", pitch: 1, rate: 1, text: txt },
    ]);
    document.querySelector("[data-listening-player]").replaceWith(nextPlayer);
    window.ReadBookListening.mount(nextPlayer);
  }, longText);

  await player.getByRole("button", { name: /Reproducir/ }).click();
  const callsAfterStart = await page.evaluate(() => speechSynthesis.calls.length);
  expect(callsAfterStart).toBe(1);
  expect(await page.evaluate(() => speechSynthesis.calls[0].text.length)).toBeLessThanOrEqual(160);

  // Pausar en Android debe llamar cancel() en vez de quedar colgado en pause()
  const cancelsBeforePause = await page.evaluate(() => speechSynthesis.cancels);
  await player.getByRole("button", { name: /Pausar/ }).click();
  await expect(player.getByRole("status")).toContainText("En pausa");
  expect(await page.evaluate(() => speechSynthesis.cancels)).toBeGreaterThan(cancelsBeforePause);

  // Reanudar en Android re-ejecuta el turno actual
  await player.getByRole("button", { name: /Reproducir/ }).click();
  expect(await page.evaluate(() => speechSynthesis.calls.length)).toBeGreaterThan(callsAfterStart);
  await page.evaluate(() => speechSynthesis.calls.at(-1).onend());
  expect(await page.evaluate(() => speechSynthesis.calls.length)).toBeGreaterThan(callsAfterStart + 1);
  await page.evaluate(() => speechSynthesis.calls.at(-1).onend());
  await expect(player.getByRole("status")).toContainText("Audio finalizado");
});

test("Rutas #ingles-algo-que-no-existe muestran Lección no encontrada en vez de la portada de Python", async ({ page }) => {
  await page.goto("/index.html#ingles-algo-que-no-existe");
  await expect(page.locator("#chapter-article")).toContainText("Lección no encontrada");
  await expect(page.locator("#topbar-title")).toContainText("Lección no encontrada");
});

test("Listening: cambiar volumen en pausa conserva turno y fragmento actual al reanudar", async ({ page }) => {
  await page.addInitScript(mockSpeech);
  await page.goto("/ingles/listening/a1/u1-l1.html");

  const player = page.locator("[data-listening-player]");
  const longText = "First sentence is quite long so we can test Chrome speech chunking properly here. Second sentence continues with enough words to exceed the one hundred sixty character threshold easily.";
  await page.evaluate((txt) => {
    const nextPlayer = document.createElement("section");
    nextPlayer.dataset.listeningPlayer = "";
    nextPlayer.dataset.turns = JSON.stringify([
      { speaker: "Leo", accent: "en-US", pitch: 1, rate: 1, text: "Short intro." },
      { speaker: "Ana", accent: "en-US", pitch: 1, rate: 1, text: txt },
    ]);
    document.querySelector("[data-listening-player]").replaceWith(nextPlayer);
    window.ReadBookListening.mount(nextPlayer);
  }, longText);

  await player.getByRole("button", { name: /Reproducir/ }).click();
  // Avanzar al turno 2 y luego al segundo fragmento del turno 2
  await page.evaluate(() => speechSynthesis.calls.at(-1).onend());
  await expect(player.getByRole("status")).toContainText("Turno 2 de 2");
  await page.evaluate(() => speechSynthesis.calls.at(-1).onend());

  await player.getByRole("button", { name: /Pausar/ }).click();
  await expect(player.getByRole("status")).toContainText("En pausa");

  const volSlider = player.locator('[data-control="volume"]');
  await volSlider.fill("40");
  await volSlider.dispatchEvent("change");

  await player.getByRole("button", { name: /Reproducir/ }).click();
  await expect(player.getByRole("status")).toContainText("Turno 2 de 2");
  const lastCall = await page.evaluate(() => {
    const u = speechSynthesis.calls.at(-1);
    return { text: u.text, volume: u.volume };
  });
  expect(lastCall.volume).toBeCloseTo(0.4);
  expect(lastCall.text).toContain("Second sentence");
});
