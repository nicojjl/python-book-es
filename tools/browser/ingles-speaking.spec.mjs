import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

test("Speaking repeat/read-aloud evalúa palabras verde/amarillo/rojo, ficha accesible y evaluación al detener", async ({ page }) => {
  await page.addInitScript(() => {
    if (navigator.mediaDevices) {
      navigator.mediaDevices.getUserMedia = async () => ({
        getTracks: () => [{ stop() {} }],
      });
    } else {
      Object.defineProperty(navigator, "mediaDevices", {
        value: {
          getUserMedia: async () => ({
            getTracks: () => [{ stop() {} }],
          }),
        },
        configurable: true,
      });
    }

    class FakeBrowserSpeechRecognition {
      constructor() {
        this.lang = "en-US";
        this.continuous = false;
        this.interimResults = false;
        this.maxAlternatives = 1;
        this._listeners = new Map();
        this._timers = [];
      }
      addEventListener(type, fn) {
        if (!this._listeners.has(type)) this._listeners.set(type, new Set());
        this._listeners.get(type).add(fn);
      }
      removeEventListener(type, fn) {
        this._listeners.get(type)?.delete(fn);
      }
      _emit(type, evt = {}) {
        for (const fn of Array.from(this._listeners.get(type) || [])) {
          fn(evt);
        }
      }
      _clearTimers() {
        while (this._timers.length) clearTimeout(this._timers.pop());
      }
      start() {
        this._clearTimers();
        this._emit("start", {});
        this._timers.push(setTimeout(() => {
          const interimRes = { isFinal: false, length: 1, 0: { transcript: "Hello my", confidence: 0.85 } };
          this._emit("result", { resultIndex: 0, results: [interimRes] });
        }, 40));
        this._timers.push(setTimeout(() => {
          const first = { isFinal: true, length: 1, 0: { transcript: "Hello my", confidence: 0.9 } };
          const second = { isFinal: true, length: 1, 0: { transcript: "nane Sam", confidence: 0.9 } };
          this._emit("result", { resultIndex: 0, results: [first] });
          this._emit("result", { resultIndex: 1, results: [first, second] });
        }, 400));
      }
      stop() {
        this._clearTimers();
        this._emit("end", {});
      }
      abort() {
        this._clearTimers();
        this._emit("end", {});
      }
    }
    const synth = new EventTarget();
    Object.assign(synth, {
      paused: false,
      voices: [
        { name: "US Voice", lang: "en-US", localService: true, default: true },
        { name: "GB Voice", lang: "en-GB", localService: true, default: false },
      ],
      calls: [],
      cancels: 0,
      getVoices() { return this.voices; },
      speak(utt) {
        this.calls.push(utt);
        if (typeof utt.onend === "function") {
          setTimeout(() => utt.onend(), 25);
        }
      },
      cancel() { this.cancels += 1; },
      pause() { this.paused = true; },
      resume() { this.paused = false; },
    });
    Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true });
    window.SpeechSynthesisUtterance = class {
      constructor(t) { this.text = t; }
    };

    window.SpeechRecognition = FakeBrowserSpeechRecognition;
    window.webkitSpeechRecognition = FakeBrowserSpeechRecognition;
  });

  await page.goto("/index.html#ingles-speaking-a1-u1-l1");
  const card = page.locator("#chapter-article .speaking-card");
  await expect(card).toBeVisible();

  const wordsWrap = card.locator('.sp-words[lang="en"]');
  await expect(wordsWrap).toBeVisible();
  const words = wordsWrap.locator(".sp-word");
  await expect(words).toHaveCount(5);
  for (let i = 0; i < 5; i++) {
    await expect(words.nth(i)).toHaveAttribute("data-state", "pending");
  }

  await expect(card.locator(".sp-legend")).toBeVisible();
  await words.first().hover();
  await expect(card.getByRole("dialog")).toContainText("Sin evaluar");
  await page.keyboard.press("Escape");

  const transBtn = card.locator(".sp-translation-toggle");
  const transBox = card.locator(".sp-translation");
  await expect(transBox).toBeHidden();
  await transBtn.click();
  await expect(transBox).toBeVisible();
  await transBtn.click();
  await expect(transBox).toBeHidden();

  const micBtn = card.locator(".sp-mic-btn");
  const micBox = await micBtn.boundingBox();
  expect(micBox.height).toBeGreaterThanOrEqual(48);

  await micBtn.click();

  const summary = card.locator(".sp-summary");
  await expect(words.nth(0)).toHaveAttribute("data-state", "spoken");
  await expect(words.last()).toHaveAttribute("data-state", "pending");
  await expect(card.locator(".speaking-input-row textarea")).toHaveValue("Hello my nane Sam");
  await expect(summary).toBeHidden();
  await expect(wordsWrap.locator('[data-state="bad"], [data-state="warn"]')).toHaveCount(0);
  await micBtn.click();
  await expect(summary).toBeVisible();

  await expect(words.nth(0)).toHaveAttribute("data-state", "ok");
  await expect(words.nth(0)).toHaveClass(/is-ok/);
  await expect(words.nth(1)).toHaveAttribute("data-state", "ok");
  await expect(words.nth(1)).toHaveClass(/is-ok/);
  await expect(words.nth(2)).toHaveAttribute("data-state", "warn");
  await expect(words.nth(2)).toHaveClass(/is-warn/);
  await expect(words.nth(2)).toHaveAttribute("aria-label", "name: mejorable");
  await expect(words.nth(3)).toHaveAttribute("data-state", "bad");
  await expect(words.nth(3)).toHaveClass(/is-bad/);
  await expect(words.nth(3)).toHaveAttribute("aria-label", "is: no se entendió");
  await expect(words.nth(4)).toHaveAttribute("data-state", "ok");
  await expect(words.nth(4)).toHaveClass(/is-ok/);

  await expect(summary.locator(".speaking-feedback")).toContainText("70/100");
  await expect(summary.locator(".speaking-feedback")).toContainText("3 de 5 palabras bien");
  await expect(summary.locator(".sp-retry-btn")).toBeVisible();
  await expect(summary.locator(".sp-listen-model-btn")).toBeVisible();
  await expect(summary.locator(".sp-summary-next-btn")).toBeVisible();

  // Popover accesible en palabra roja sin traducción en glosario ("is") al enfocar con teclado
  const pop = card.locator('.sp-word-popover[role="dialog"]');
  await words.nth(3).focus();
  await expect(pop).toBeVisible();
  await expect(pop).toHaveAttribute("aria-modal", "false");
  await expect(pop).toContainText("Traducción: es; está");
  await expect(pop).toContainText("Lo que entendió el navegador: (no se escuchó)");
  await expect(pop.locator("svg.sp-pop-diagram-svg")).toBeVisible();

  // Cierra con Esc
  await page.keyboard.press("Escape");
  await expect(pop).toBeHidden();

  // Popover en palabra amarilla ("name") con traducción, IPA, diagrama SVG, audio por acentos y práctica x3
  await words.nth(2).click();
  await expect(pop).toBeVisible();
  const popBox = await pop.boundingBox();
  const vp = page.viewportSize();
  expect(popBox.x).toBeGreaterThanOrEqual(0);
  expect(popBox.y).toBeGreaterThanOrEqual(0);
  expect(popBox.x + popBox.width).toBeLessThanOrEqual(vp.width);
  await expect(pop).toContainText("nombre");
  await expect(pop).toContainText("/neɪm/");
  await expect(pop).toContainText("Cómo suena:");
  await expect(pop).toContainText("Lo que entendió el navegador: «nane»");
  await expect(pop.locator("svg.sp-pop-diagram-svg .sp-diag-node")).toHaveCount(3);

  await expect(pop.getByRole("button", { name: "Escuchar modelo" })).toBeVisible();
  const wordSpeed = pop.getByRole("group", { name: "Velocidad", exact: true });
  await expect(wordSpeed.getByRole("button")).toHaveText(["0,6×", "0,8×", "1×"]);
  await wordSpeed.getByRole("button", { name: "0,8×" }).click();
  await pop.getByRole("slider", { name: "Volumen" }).fill("85");
  await expect(pop.locator("output")).toHaveText("85 %");
  await pop.getByRole("button", { name: "Escuchar modelo" }).click();
  await expect.poll(() => page.evaluate(() => {
    const utterance = speechSynthesis.calls.at(-1);
    return [utterance?.text.toLowerCase(), utterance?.rate, utterance?.volume];
  })).toEqual(["name", 0.8, 0.85]);
  await page.keyboard.press("Escape");
  await words.nth(1).hover();
  await expect(pop).toContainText("✓ Bien");
  await page.keyboard.press("Escape");
  await words.nth(2).click();

  await expect(pop.locator(".sp-pop-drill-btn")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(words).toHaveCount(5);

  const mainPanel = card.getByRole("group", { name: "Audio del modelo" });
  await expect(mainPanel).toBeVisible();
  await expect(card.locator(".sp-say-compare-btn, .sp-say-guide, .sp-hint-btn")).toHaveCount(0);
  await mainPanel.getByRole("slider", { name: "Volumen" }).fill("40");
  await expect(mainPanel.locator("output")).toHaveText("40 %");
  const speed = mainPanel.getByRole("group", { name: "Velocidad", exact: true });
  await expect(speed.getByRole("button")).toHaveText(["0,6×", "0,8×", "1×"]);
  await expect(mainPanel.getByRole("slider", { name: "Volumen" })).toBeVisible();
  await speed.getByRole("button", { name: "0,6×" }).click();
  await expect(speed.getByRole("button", { name: "0,6×" })).toHaveAttribute("aria-pressed", "true");
  await mainPanel.getByRole("button", { name: "Escuchar modelo" }).click();
  await expect.poll(() => page.evaluate(() => {
    const utterance = speechSynthesis.calls.at(-1);
    return [utterance?.rate, utterance?.volume];
  })).toEqual([0.6, 0.4]);
  await expect(card.locator(".speaking-vocab-list")).toHaveCount(0);

  // Re-evaluar y probar "Solo palabras rojas"
  await micBtn.click();
  await expect(card.locator(".speaking-input-row textarea")).toHaveValue("Hello my nane Sam");
  await micBtn.click();
  await expect(summary).toBeVisible();
  const redBtn = summary.locator(".sp-retry-red-btn");
  await expect(redBtn).toBeVisible();
  await redBtn.click();
  await expect(words).toHaveCount(1);
  await expect(words.nth(0)).toHaveText("is");
  await expect(words.nth(0)).toHaveAttribute("data-state", "pending");

  const cancelsBeforeNav = await page.evaluate(() => speechSynthesis.cancels);
  await page.evaluate(() => { location.hash = "#portada"; });
  await expect(card).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => speechSynthesis.cancels)).toBeGreaterThan(cancelsBeforeNav);
  await expect(card).toHaveCount(0);

  await page.goto("/index.html#ingles-speaking-c2-u1-l1");
  await expect.poll(() => words.count()).toBeGreaterThan(20);
  await words.first().hover();
  await expect(pop).toContainText("Traducción: cuándo; cuando");
  await page.keyboard.press("Escape");
  await micBtn.click();
  await expect(words.nth(1)).toHaveAttribute("data-state", "spoken");
  await expect(words.nth(10)).toHaveAttribute("data-state", "pending");
  await expect(words.last()).toHaveAttribute("data-state", "pending");
  await expect(summary).toBeHidden();
  await micBtn.click();
  await expect(words.last()).toHaveAttribute("data-state", "bad");
});

test("Flujo de práctica: 8 tipos, transcripción, lógica adaptativa, Leitner y teclado", async ({ page }) => {
  await page.addInitScript(() => {
    class FakeSpeechRec {
      constructor() {
        this._listeners = new Map();
      }
      addEventListener(t, fn) {
        if (!this._listeners.has(t)) this._listeners.set(t, new Set());
        this._listeners.get(t).add(fn);
      }
      removeEventListener(t, fn) { this._listeners.get(t)?.delete(fn); }
      _emit(t, e = {}) { for (const fn of this._listeners.get(t) || []) fn(e); }
      start() {
        this._emit("start", {});
        setTimeout(() => {
          this._emit("result", { resultIndex: 0, results: [{ isFinal: true, length: 1, 0: { transcript: "Hello my name is Sam", confidence: 0.95 } }] });
          this._emit("end", {});
        }, 40);
      }
      stop() { this._emit("end", {}); }
      abort() { this._emit("end", {}); }
    }
    const synth = new EventTarget();
    Object.assign(synth, {
      paused: false,
      voices: [{ name: "US Voice", lang: "en-US", localService: true, default: true }],
      calls: [],
      cancels: 0,
      getVoices() { return this.voices; },
      speak(utt) {
        this.calls.push(utt);
        if (typeof utt.onend === "function") setTimeout(() => utt.onend(), 20);
      },
      cancel() { this.cancels += 1; },
      pause() {},
      resume() {},
    });
    Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true });
    window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
    window.SpeechRecognition = FakeSpeechRec;
    window.webkitSpeechRecognition = FakeSpeechRec;
  });

  await page.goto("/ingles/speaking/a1/u1-l1.html");
  const card = page.locator(".speaking-card");
  await expect(card).toBeVisible();
  await expect(card.locator(".sp-ex-counter")).toContainText("Ejercicio 1 de 8");
  await expect(card.locator(".sp-session-progress")).toBeVisible();

  await expect(card.locator(".sp-gamif-bar, .sp-sentence-progress, .speaking-type-badge, .speaking-prompt-es")).toHaveCount(0);
  await expect(card.locator(".speaking-progress-row")).not.toContainText(/Intentos|Mejor/);
  const controls = card.locator(".speaking-controls");
  await page.locator("body").press("m");
  await expect(controls.getByRole("slider")).toHaveValue("0");
  await page.locator("body").press("m");
  await expect(controls.getByRole("slider")).toHaveValue("100");
  const callsBeforeR = await page.evaluate(() => speechSynthesis.calls.length);
  await page.locator("body").press("r");
  await expect.poll(() => page.evaluate(() => speechSynthesis.calls.length)).toBeGreaterThan(callsBeforeR);

  // Fallar ejercicio 1 para activar lógica adaptativa y Leitner
  const textIn = card.locator(".speaking-input-row textarea");
  const longResponse = "This is a long response that can be read in full below the recording controls.\nThis is the second line.";
  await textIn.fill(longResponse);
  await expect(card.locator(".sp-response-preview")).toHaveText(longResponse);
  await textIn.fill("wrong words only");
  await expect(card.locator(".sp-response-preview")).toBeHidden();
  await card.locator(".sp-eval-btn").click();
  await expect(card.locator(".sp-ex-counter")).toContainText("Ejercicio 1 de 9");

  // Enter avanza al ejercicio 2
  await card.locator(".sp-ex-counter").click();
  await page.keyboard.press("Enter");
  await expect(card.locator(".sp-ex-counter")).toContainText("Ejercicio 2 de 9");

  // Ejercicio 2 (read-aloud): pasar con Space (mic) o texto
  await textIn.fill("Nice to meet you");
  await card.locator(".sp-eval-btn").click();

  // Ejercicio 3 (minimal-pair)
  await card.locator(".sp-summary-next-btn").click();
  await expect(card.locator(".sp-minimal-pair-box")).toBeVisible();
  await card.locator(".sp-mp-choice-btn").first().click();
  await expect(card.locator(".sp-mp-feedback")).toContainText("Correcto");
  await textIn.fill("I live near the park");
  await card.locator(".sp-eval-btn").click();

  // Ejercicio 4 (answer)
  await card.locator(".sp-summary-next-btn").click();
  await textIn.fill("I am from Chile");
  await card.locator(".sp-eval-btn").click();

  // Ejercicio 5 (translate-say con variante "|")
  await card.locator(".sp-summary-next-btn").click();
  await textIn.fill("Catch you tomorrow");
  await card.locator(".sp-eval-btn").click();
  await expect(card.locator(".speaking-feedback")).toContainText("100/100");

  // Ejercicio 6 (shadowing)
  await card.locator(".sp-summary-next-btn").click();
  await expect(card.locator(".sp-shadowing-box")).toBeVisible();
  await textIn.fill("Good morning how are you today");
  await card.locator(".sp-eval-btn").click();

  // Ejercicio 7 (describe por palabras clave)
  await card.locator(".sp-summary-next-btn").click();
  await textIn.fill("I usually have coffee and study in the morning");
  await card.locator(".sp-eval-btn").click();
  await expect(card.locator(".sp-summary-stats")).toContainText("Palabras clave detectadas: 3/3");

  // Ejercicio 8 (roleplay)
  await card.locator(".sp-summary-next-btn").click();
  await expect(card.locator(".sp-roleplay-box")).toBeVisible();
  await textIn.fill("I am fine thank you nice to meet you");
  await card.locator(".sp-eval-btn").click();

  // Ejercicio 9 (repaso adaptativo del ejercicio 1 fallado)
  await card.locator(".sp-summary-next-btn").click();
  await expect(card.locator(".sp-adaptive-badge")).toBeVisible();
  await textIn.fill("Hello my name is Sam");
  await card.locator(".sp-eval-btn").click();

  await expect(card.locator(".sp-summary-next-btn")).toBeHidden();
  await expect(card.locator(".sp-session-summary")).toHaveCount(0);

  const stored = await page.evaluate(() => ({
    completed: JSON.parse(localStorage.getItem("readbook_speaking_completed_v1") || "[]"),
    leitner: JSON.parse(localStorage.getItem("readbook_leitner_v1") || "{}"),
  }));
  expect(stored.completed).toContain("speaking-a1-u1-l1");
  expect(Object.keys(stored.leitner.boxes || {}).some((k) => k.startsWith("sp:"))).toBe(true);
});

test("Fallback sin SpeechRecognition (con MediaRecorder y SpeechSynthesis): grabación local, autoevaluación manual y solo escucha", async ({ page }) => {
  await page.addInitScript(() => {
    delete window.SpeechRecognition;
    delete window.webkitSpeechRecognition;

    const synth = {
      calls: [],
      cancels: 0,
      getVoices() {
        return [{ lang: "en-US", name: "US English" }];
      },
      speak(utt) {
        this.calls.push({ text: utt.text });
        setTimeout(() => {
          if (typeof utt.onend === "function") utt.onend();
        }, 10);
      },
      cancel() {
        this.cancels += 1;
      },
      addEventListener() {},
      removeEventListener() {},
    };
    Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true });
    window.SpeechSynthesisUtterance = function (text) {
      this.text = text;
    };

    const audioPlays = [];
    window.__testAudioPlays = audioPlays;
    window.Audio = function (src) {
      this.src = src;
      this.pause = () => {};
      this.play = () => {
        audioPlays.push(src);
        setTimeout(() => {
          if (typeof this.onended === "function") this.onended();
        }, 10);
        return Promise.resolve();
      };
    };

    const fakeTrack = { stopCalled: false, stop() { this.stopCalled = true; } };
    window.__fakeTrack = fakeTrack;
    Object.defineProperty(navigator, "mediaDevices", {
      value: { getUserMedia: async () => ({ getTracks: () => [fakeTrack] }) },
      configurable: true,
    });
    window.MediaRecorder = function () {
      this.state = "inactive";
      this.mimeType = "audio/webm";
      this.start = () => {
        this.state = "recording";
      };
      this.stop = () => {
        this.state = "inactive";
        if (typeof this.ondataavailable === "function") {
          this.ondataavailable({ data: new Blob(["ok"], { type: "audio/webm" }) });
        }
        if (typeof this.onstop === "function") this.onstop();
      };
    };
  });

  await page.goto("/ingles/speaking/a1/u1-l1.html");

  const fallbackPanel = page.locator(".sp-fallback-panel");
  await expect(fallbackPanel).toBeVisible();
  await expect(fallbackPanel.locator(".sp-fallback-msg")).toContainText("Chrome");
  await expect(fallbackPanel.locator(".sp-fallback-msg")).toContainText("Edge");

  // 1. Graba y compara en memoria
  await expect(page.locator(".sp-record-compare-box")).toBeVisible();
  await page.locator(".sp-rec-cmp-btn").click();
  await expect(page.locator(".sp-rec-cmp-btn")).toHaveAttribute("data-rec-state", "recording");
  await page.locator(".sp-rec-cmp-btn").click();
  await expect(page.locator(".sp-ab-mine-btn")).toBeEnabled();
  await page.locator(".sp-ab-mine-btn").click();
  await expect.poll(() => page.evaluate(() => window.__testAudioPlays.length)).toBeGreaterThan(0);
  await expect.poll(() => page.evaluate(() => window.__fakeTrack.stopCalled)).toBe(true);

  // 2. Autoevaluación manual por palabra -> SPEAKING_STATS marcada como "autoevaluada"
  await page.locator('[data-fallback-mode="self-eval"]').click();
  await expect(page.locator(".sp-self-eval-box")).toBeVisible();
  const firstWord = page.locator(".sp-words .sp-word").first();
  await firstWord.click();
  await expect(firstWord).toHaveAttribute("data-state", "ok");
  await firstWord.click();
  await expect(firstWord).toHaveAttribute("data-state", "warn");
  await page.locator(".sp-save-self-eval-btn").click();
  await expect(page.locator(".sp-self-eval-status")).toContainText("autoevaluada");

  const savedStats = await page.evaluate(() => {
    const raw = JSON.parse(localStorage.getItem("readbook_speaking_stats_v1") || "{}");
    return raw["speaking-a1-u1-l1"];
  });
  expect(savedStats.attempts).toBe(0);
  expect(savedStats.bestScore).toBe(0);
  expect(savedStats.selfEvaluated.status).toBe("autoevaluada");
  expect(savedStats.selfEvaluated.attempts).toBe(1);

  // 3. Modo solo escucha y repetición libre
  await page.locator('[data-fallback-mode="listen-free"]').click();
  await expect(page.locator(".sp-listen-free-box")).toBeVisible();
  await expect(page.locator(".sp-summary")).toBeHidden();
});

test("Fallback sin SpeechRecognition, sin MediaRecorder y sin SpeechSynthesis muestra la transcripción", async ({ page }) => {
  await page.addInitScript(() => {
    delete window.SpeechRecognition;
    delete window.webkitSpeechRecognition;
    delete window.MediaRecorder;
    Object.defineProperty(window, "speechSynthesis", { value: undefined, configurable: true });
    window.SpeechSynthesisUtterance = undefined;
  });

  await page.goto("/ingles/speaking/a1/u1-l1.html");
  await expect(page.locator(".sp-fallback-panel")).toBeVisible();
  await expect(page.locator(".sp-fallback-msg")).toContainText("Chrome");
  await expect(page.locator(".sp-fallback-msg")).toContainText("síntesis de voz no está disponible");
  await expect(page.locator('[data-fallback-mode="record-compare"]')).toBeDisabled();
  await expect(page.locator(".sp-self-eval-box")).toBeVisible();
  await expect(page.locator(".sp-words")).toBeVisible();
  await expect(page.locator(".speaking-vocab-list")).toHaveCount(0);
});

test("Permiso de micrófono denegado activa mensaje amable y modos alternativos", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "mediaDevices", {
      value: {
        getUserMedia: async () => {
          const err = new Error("Permission denied");
          err.name = "NotAllowedError";
          throw err;
        },
      },
      configurable: true,
    });
    class DeniedSpeechRec {
      start() {
        setTimeout(() => {
          if (typeof this.onerror === "function") this.onerror({ error: "not-allowed" });
        }, 10);
      }
      stop() {}
      abort() {}
    }
    window.SpeechRecognition = DeniedSpeechRec;
    window.webkitSpeechRecognition = DeniedSpeechRec;
  });

  await page.goto("/ingles/speaking/a1/u1-l1.html");
  await page.locator(".sp-mic-btn").click();
  await expect(page.locator(".sp-fallback-panel")).toBeVisible();
  await expect(page.locator(".sp-fallback-msg")).toContainText("denegado");
  await expect(page.locator(".sp-fallback-msg")).toContainText("Chrome");
});

test("Con SpeechRecognition pero sin SpeechSynthesis muestra la transcripción sin bloquear el micrófono", async ({ page }) => {
  await page.addInitScript(() => {
    class OkSpeechRec {
      start() {}
      stop() {}
      abort() {}
    }
    window.SpeechRecognition = OkSpeechRec;
    window.webkitSpeechRecognition = OkSpeechRec;
    Object.defineProperty(window, "speechSynthesis", { value: undefined, configurable: true });
    window.SpeechSynthesisUtterance = undefined;
  });

  await page.goto("/ingles/speaking/a1/u1-l1.html");
  await expect(page.locator(".sp-fallback-panel")).toBeVisible();
  await expect(page.locator(".sp-fallback-msg")).toContainText("síntesis de voz no está disponible");
  await expect(page.locator(".sp-mic-btn")).toBeEnabled();
  await expect(page.locator(".sp-words")).toBeVisible();
  await expect(page.locator(".speaking-vocab-list")).toHaveCount(0);
});

test("Integración SPA: carga diferida, navegación anterior/siguiente, ruta desconocida, buscador y Mi progreso", async ({ page }) => {
  await page.goto("/#portada");
  await expect(page.locator("#speaking-progress-summary")).toHaveCount(0);
  await expect(page.locator("#ingles-progress-summary")).toHaveText("Inglés: 0/341");

  const loadedBefore = await page.evaluate(() =>
    Array.from(document.scripts).some((s) => s.src.includes("speaking-engine.js"))
  );
  expect(loadedBefore).toBe(false);

  // Mi progreso muestra el resumen de Speaking
  await page.goto("/#mi-progreso");
  await expect(page.locator(".comp-english-section")).toContainText("Inglés · Speaking");
  await expect(page.locator(".comp-english-section")).toContainText("0% (0/61)");

  // Buscador encuentra Speaking y navega a la lección
  await page.locator("#search-toggle").click();
  await page.locator("#search-input").fill("Nuevo vecino en el edificio");
  const spResult = page.locator('.search-result-item[href="#ingles-speaking-a1-u1-l1"]');
  await expect(spResult).toBeVisible();
  await spResult.click();

  await expect(page).toHaveURL(/#ingles-speaking-a1-u1-l1$/);
  await expect(page.locator(".speaking-lesson")).toBeVisible();

  const loadedAfter = await page.evaluate(() =>
    Array.from(document.scripts).some((s) => s.src.includes("speaking-engine.js"))
  );
  expect(loadedAfter).toBe(true);

  // Navegación siguiente / anterior entre lecciones de Speaking
  await expect(page.locator("#next-chapter")).toBeVisible();
  await page.locator("#next-chapter").click();
  await expect(page).toHaveURL(/#ingles-speaking-a1-u1-l2$/);
  await expect(page.locator("#prev-chapter")).toBeVisible();
  await page.locator("#prev-chapter").click();
  await expect(page).toHaveURL(/#ingles-speaking-a1-u1-l1$/);

  // Ruta desconocida de Speaking muestra 'Lección no encontrada'
  await page.goto("/#ingles-speaking-ruta-inexistente");
  await expect(page.locator("#chapter-article")).toContainText("Lección no encontrada");
});

test("SpeechRecognition falso evalúa los 11 tipos de ejercicio de Speaking de principio a fin", async ({ page }) => {
  const elevenExercises = [
    {
      id: "e1",
      type: "repeat",
      prompt_es: "Saluda con naturalidad.",
      target_en: "Hello, nice to meet you.",
      translation_es: "Hola, mucho gusto.",
      accent: "en-US",
      audio_models: ["en-US", "en-GB"],
      pass_threshold: 0.6,
      vocab: [{ w: "hello", es: "hola", ipa: "/həˈloʊ/", pos: "interj." }],
    },
    {
      id: "e2",
      type: "read-aloud",
      prompt_es: "Lee en voz alta.",
      target_en: "The train leaves at nine.",
      translation_es: "El tren sale a las nueve.",
      accent: "en-GB",
      audio_models: ["en-GB", "en-US"],
      pass_threshold: 60,
      vocab: [{ w: "train", es: "tren", ipa: "/treɪn/", pos: "sust." }],
    },
    {
      id: "e3",
      type: "shadowing",
      prompt_es: "Repite al ritmo del audio.",
      target_en: "Could you speak more slowly?",
      translation_es: "¿Podrías hablar más despacio?",
      accent: "en-US",
      audio_models: ["en-US", "en-AU"],
      slow_rate: 0.8,
      vocab: [{ w: "slowly", es: "despacio", ipa: "/ˈsloʊli/", pos: "adv." }],
    },
    {
      id: "e4",
      type: "minimal-pair",
      prompt_es: "Distingue ship y sheep.",
      target_en: "The big ship is ready.",
      pair: ["ship", "sheep"],
      translation_es: "El barco grande está listo.",
      accent: "en-GB",
      audio_models: ["en-GB", "en-US"],
      vocab: [{ w: "ship", es: "barco", ipa: "/ʃɪp/", pos: "sust." }],
    },
    {
      id: "e5",
      type: "tongue-twister",
      prompt_es: "Trabalenguas rápido.",
      target_en: "She sells seashells safely.",
      translation_es: "Ella vende conchas con cuidado.",
      accent: "en-US",
      audio_models: ["en-US", "en-GB"],
      vocab: [{ w: "safely", es: "con cuidado", ipa: "/ˈseɪfli/", pos: "adv." }],
    },
    {
      id: "e6",
      type: "answer",
      prompt_es: "Responde dónde vives.",
      target_en: "I live near the central station.",
      keywords: ["live", "station"],
      translation_es: "Vivo cerca de la estación central.",
      accent: "en-US",
      audio_models: ["en-US", "en-IE"],
      vocab: [{ w: "station", es: "estación", ipa: "/ˈsteɪʃən/", pos: "sust." }],
    },
    {
      id: "e7",
      type: "describe",
      prompt_es: "Describe tu mañana.",
      target_en: "I drink coffee before work.",
      translation_es: "Tomo café antes del trabajo.",
      accent: "en-AU",
      audio_models: ["en-AU", "en-US"],
      vocab: [{ w: "coffee", es: "café", ipa: "/ˈkɔːfi/", pos: "sust." }],
    },
    {
      id: "e8",
      type: "roleplay",
      prompt_es: "Pide un té en la cafetería.",
      target_en: "I would like green tea please.",
      dialogue: [
        { role: "partner", text: "What can I get you today?", accent: "en-GB" },
        { role: "user", text: "I would like green tea please." },
      ],
      translation_es: "Quisiera té verde por favor.",
      accent: "en-GB",
      audio_models: ["en-GB", "en-US"],
      vocab: [{ w: "tea", es: "té", ipa: "/tiː/", pos: "sust." }],
    },
    {
      id: "e9",
      type: "translate-say",
      prompt_es: "Di en inglés: Necesito un boleto de vuelta.",
      target_en: "I need a return ticket.",
      translation_es: "Necesito un boleto de vuelta.",
      accent: "en-GB",
      audio_models: ["en-GB", "en-US"],
      vocab: [{ w: "ticket", es: "boleto", ipa: "/ˈtɪkɪt/", pos: "sust." }],
    },
    {
      id: "e10",
      type: "number-say",
      prompt_es: "Di el precio: 15 dólares.",
      target_en: "The total is fifteen dollars.",
      translation_es: "El total es quince dólares.",
      accent: "en-US",
      audio_models: ["en-US", "en-CA"],
      vocab: [{ w: "fifteen", es: "quince", ipa: "/ˌfɪfˈtiːn/", pos: "núm." }],
    },
    {
      id: "e11",
      type: "stress-intonation",
      prompt_es: "Marca el énfasis en la pregunta.",
      target_en: "Are you coming tomorrow morning?",
      translation_es: "¿Vienes mañana por la mañana?",
      accent: "en-US",
      audio_models: ["en-US", "en-GB"],
      vocab: [{ w: "tomorrow", es: "mañana", ipa: "/təˈmɔːroʊ/", pos: "adv." }],
    },
  ];

  await page.addInitScript((exercises) => {
    window.__fakeTargets = exercises.map((e) => e.target_en);
    window.__fakeRecIdx = 0;

    if (navigator.mediaDevices) {
      navigator.mediaDevices.getUserMedia = async () => ({
        getTracks: () => [{ stop() {} }],
      });
    } else {
      Object.defineProperty(navigator, "mediaDevices", {
        value: { getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }) },
        configurable: true,
      });
    }

    const synth = new EventTarget();
    Object.assign(synth, {
      voices: [{ name: "US Voice", lang: "en-US", localService: true, default: true }],
      getVoices() { return this.voices; },
      speak(utt) { if (typeof utt.onend === "function") setTimeout(() => utt.onend(), 10); },
      cancel() {},
    });
    Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true });
    window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };

    class ElevenTypeSpeechRec {
      constructor() {
        this._listeners = new Map();
      }
      addEventListener(t, fn) {
        if (!this._listeners.has(t)) this._listeners.set(t, new Set());
        this._listeners.get(t).add(fn);
      }
      removeEventListener(t, fn) { this._listeners.get(t)?.delete(fn); }
      _emit(t, e = {}) { for (const fn of this._listeners.get(t) || []) fn(e); }
      start() {
        this._emit("start", {});
        const idx = Math.min(window.__fakeRecIdx, window.__fakeTargets.length - 1);
        const transcript = window.__fakeTargets[idx] || "hello";
        window.__fakeRecIdx += 1;
        setTimeout(() => {
          this._emit("result", {
            resultIndex: 0,
            results: [{ isFinal: true, length: 1, 0: { transcript, confidence: 0.96 } }],
          });
        }, 30);
      }
      stop() { this._emit("end", {}); }
      abort() { this._emit("end", {}); }
    }
    window.SpeechRecognition = ElevenTypeSpeechRec;
    window.webkitSpeechRecognition = ElevenTypeSpeechRec;
  }, elevenExercises);

  const encoded = JSON.stringify(elevenExercises).replace(/'/g, "&#39;");
  await page.route("**/ingles/speaking/a1/u1-l1.html", async (route) => {
    const resp = await route.fetch();
    let html = await resp.text();
    html = html.replace(/data-exercises=(?:"[^"]*"|'[^']*')/, `data-exercises='${encoded}'`);
    await route.fulfill({ response: resp, body: html });
  });

  await page.goto("/ingles/speaking/a1/u1-l1.html");
  const card = page.locator(".speaking-card");
  await expect(card).toBeVisible();

  for (let i = 0; i < elevenExercises.length; i++) {
    const ex = elevenExercises[i];
    await expect(page.locator(".sp-ex-counter")).toContainText(`Ejercicio ${i + 1} de 11`);
    if (ex.type === "shadowing") {
      await expect(card.locator(".sp-shadowing-box")).toBeVisible();
    } else if (ex.type === "minimal-pair") {
      await expect(card.locator(".sp-minimal-pair-box")).toBeVisible();
    } else if (ex.type === "roleplay") {
      await expect(card.locator(".sp-roleplay-box")).toBeVisible();
    }

    await card.locator(".sp-mic-btn").click();
    await expect(card.locator(".speaking-input-row textarea")).not.toHaveValue("");
    await expect(card.locator(".sp-summary")).toBeHidden();
    await card.locator(".sp-mic-btn").click();
    await expect(card.locator(".sp-summary")).toBeVisible();
    await expect(card.locator(".sp-summary .speaking-feedback")).toContainText("100/100");

    if (i < elevenExercises.length - 1) await card.locator(".sp-summary-next-btn").click();
  }

  await expect(card.locator(".sp-session-summary")).toHaveCount(0);
  await expect(card.locator(".sp-summary-next-btn")).toBeHidden();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("readbook_speaking_completed_v1"))))
    .toContain("speaking-a1-u1-l1");

});

test("Navegar fuera de una lección Speaking cierra micrófono, MediaStream tracks y reconocimiento activo", async ({ page }) => {
  await page.addInitScript(() => {
    window.__micAudit = {
      createdTracks: 0,
      stoppedTracks: 0,
      activeTracks: 0,
      recStarted: 0,
      recClosed: 0,
      mrStarted: 0,
      mrStopped: 0,
      audioCtxClosed: 0,
    };

    Object.defineProperty(navigator, "mediaDevices", {
      value: {
        getUserMedia: async () => {
          window.__micAudit.createdTracks += 1;
          window.__micAudit.activeTracks += 1;
          let stopped = false;
          return {
            getTracks: () => [{
              stop() {
                if (!stopped) {
                  stopped = true;
                  window.__micAudit.stoppedTracks += 1;
                  window.__micAudit.activeTracks -= 1;
                }
              },
            }],
          };
        },
      },
      configurable: true,
    });

    class HangingSpeechRec {
      constructor() {
        this._listeners = new Map();
        this._closed = false;
      }
      addEventListener(t, fn) {
        if (!this._listeners.has(t)) this._listeners.set(t, new Set());
        this._listeners.get(t).add(fn);
      }
      removeEventListener(t, fn) { this._listeners.get(t)?.delete(fn); }
      _emit(t, e = {}) { for (const fn of this._listeners.get(t) || []) fn(e); }
      start() {
        window.__micAudit.recStarted += 1;
        this._emit("start", {});
      }
      stop() {
        if (!this._closed) {
          this._closed = true;
          window.__micAudit.recClosed += 1;
        }
        this._emit("end", {});
      }
      abort() {
        if (!this._closed) {
          this._closed = true;
          window.__micAudit.recClosed += 1;
        }
        this._emit("end", {});
      }
    }
    window.SpeechRecognition = HangingSpeechRec;
    window.webkitSpeechRecognition = HangingSpeechRec;
  });

  // 1. Reconocimiento activo en SPA -> navegar a #portada debe detener tracks y SpeechRecognition
  await page.goto("/#ingles-speaking-a1-u1-l1");
  await expect(page.locator(".speaking-card")).toBeVisible();
  await page.locator(".sp-mic-btn").click();
  await expect.poll(() => page.evaluate(() => window.__micAudit.recStarted)).toBe(1);
  await expect.poll(() => page.evaluate(() => window.__micAudit.activeTracks)).toBe(1);

  await page.evaluate(() => { location.hash = "#portada"; });
  await expect(page.locator(".speaking-card")).toHaveCount(0);

  const spaAudit = await page.evaluate(() => window.__micAudit);
  expect(spaAudit.activeTracks).toBe(0);
  expect(spaAudit.stoppedTracks).toBe(spaAudit.createdTracks);
  expect(spaAudit.recClosed).toBeGreaterThanOrEqual(1);

  // 2. MediaRecorder activo en modo fallback -> navegar fuera debe detener grabación y tracks
  await page.addInitScript(() => {
    delete window.SpeechRecognition;
    delete window.webkitSpeechRecognition;
    window.MediaRecorder = class {
      constructor() {
        this.state = "inactive";
        this.mimeType = "audio/webm";
      }
      start() {
        this.state = "recording";
        window.__micAudit.mrStarted += 1;
      }
      stop() {
        if (this.state !== "inactive") {
          this.state = "inactive";
          window.__micAudit.mrStopped += 1;
          if (typeof this.onstop === "function") this.onstop();
        }
      }
    };
  });

  await page.goto("/ingles/speaking/a1/u1-l1.html");
  await expect(page.locator(".sp-rec-cmp-btn")).toBeVisible();
  await page.locator(".sp-rec-cmp-btn").click();
  await expect.poll(() => page.evaluate(() => window.__micAudit.mrStarted)).toBe(1);
  await expect.poll(() => page.evaluate(() => window.__micAudit.activeTracks)).toBe(1);

  await page.goto("/#portada");
  // Al navegar fuera, pagehide dispara stop() en la página anterior; además verificamos en SPA
  // navegando desde #ingles-speaking-a1-u1-l1 en modo fallback a #portada
  await page.goto("/#ingles-speaking-a1-u1-l1");
  await expect(page.locator(".sp-rec-cmp-btn")).toBeVisible();
  await page.locator(".sp-rec-cmp-btn").click();
  await expect.poll(() => page.evaluate(() => window.__micAudit.mrStarted)).toBe(1);
  await expect.poll(() => page.evaluate(() => window.__micAudit.activeTracks)).toBe(1);

  await page.evaluate(() => { location.hash = "#portada"; });
  await expect(page.locator(".speaking-card")).toHaveCount(0);

  const mrAudit = await page.evaluate(() => window.__micAudit);
  expect(mrAudit.activeTracks).toBe(0);
  expect(mrAudit.stoppedTracks).toBe(mrAudit.createdTracks);
  expect(mrAudit.mrStopped).toBeGreaterThanOrEqual(1);
});


test("Speaking A1–C2 comparte el diseño compacto en móvil", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  for (const level of ["a1", "a2", "b1", "b2", "c1", "c2"]) {
    await page.goto("/ingles/speaking/" + level + "/u1-l1.html");
    const card = page.locator(".speaking-card");
    await expect(card.locator(".sp-session-progress")).toBeVisible();
    await expect(card.locator(".speaking-progress-row")).not.toContainText(/Intentos|Mejor/);
    await expect(page.locator(".speaking-self-check, .speaking-ipa, .speaking-vocab-list")).toHaveCount(0);
    await expect(card.locator(".speaking-input-row textarea")).toBeVisible();
    await expect(card.locator(".sp-sentence-progress, .sp-hint-btn, .sp-say-compare-btn, .sp-gamif-bar, .sp-session-summary")).toHaveCount(0);
    const audio = card.locator(".speaking-controls").getByRole("group", { name: "Audio del modelo" });
    await expect(card.locator(".speaking-target-box").getByRole("group", { name: "Audio del modelo" })).toBeVisible();
    await expect(audio.getByRole("slider", { name: "Volumen" })).toBeVisible();
    await expect(audio.getByRole("group", { name: "Velocidad", exact: true }).getByRole("button")).toHaveText(["0,6×", "0,8×", "1×"]);
    expect(await card.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    const progress = card.locator(".sp-session-progress");
    const width = await progress.evaluate(node => ({ bar: node.clientWidth, row: node.parentElement.querySelector(".speaking-progress-row").clientWidth }));
    expect(width.bar).toBe(width.row);
    await card.locator(".sp-word").first().focus();
    const wordAudio = card.locator(".sp-word-popover").getByRole("group", { name: "Audio del modelo" });
    await expect(wordAudio.getByRole("button", { name: "Escuchar modelo" })).toBeVisible();
    await expect(wordAudio.getByRole("group", { name: "Velocidad", exact: true })).toBeVisible();
    await expect(wordAudio.getByRole("slider", { name: "Volumen" })).toBeVisible();
    expect(await wordAudio.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.keyboard.press("Escape");
    if (level === "a1") {
      for (const [theme, color] of [["paper", "rgb(150, 63, 14)"], ["light", "rgb(9, 105, 218)"], ["coal", "rgb(250, 204, 21)"], ["ayu", "rgb(255, 180, 84)"]]) {
        await page.evaluate(theme => { document.documentElement.dataset.theme = theme; }, theme);
        await expect(progress).toHaveCSS("color", color);
      }
    }
  }
});
