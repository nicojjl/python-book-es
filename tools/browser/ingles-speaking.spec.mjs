import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

test("Speaking repeat/read-aloud evalúa palabras verde/amarillo/rojo y puntuación con SpeechRecognition falso", async ({ page }) => {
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
          const finalRes = { isFinal: true, length: 1, 0: { transcript: "Hello my nane Sam", confidence: 0.9 } };
          this._emit("result", { resultIndex: 0, results: [finalRes] });
          this._emit("end", {});
        }, 120));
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

  const redBtn = summary.locator(".sp-retry-red-btn");
  await expect(redBtn).toBeVisible();
  await redBtn.click();
  await expect(words).toHaveCount(1);
  await expect(words.nth(0)).toHaveText("is");
  await expect(words.nth(0)).toHaveAttribute("data-state", "pending");

  await page.goto("/index.html#portada");
  await expect(card).toHaveCount(0);
});
