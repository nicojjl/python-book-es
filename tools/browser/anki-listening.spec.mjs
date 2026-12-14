import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

test("Anki reproduce, repite y ralentiza la voz de los seis niveles", async ({ page }) => {
  await page.addInitScript(() => {
    window.ankiSpeechCalls = [];
    let current;
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        getVoices: () => [],
        speak(utterance) {
          current = utterance;
          window.ankiSpeechCalls.push({text: utterance.text, lang: utterance.lang, rate: utterance.rate});
          utterance.onstart?.();
          utterance.onboundary?.({ charIndex: Math.floor(utterance.text.length / 2), elapsedTime: 1 });
        },
        cancel() {
          const utterance = current;
          current = undefined;
          utterance?.onerror?.();
        },
      },
    });
    window.SpeechSynthesisUtterance = class {
      constructor(text) { this.text = text; }
    };
  });
  await page.goto("/ingles/anki/index.html");
  for (const level of ["a1", "a2", "b1", "b2", "c1", "c2"]) {
    await page.locator('[data-study-deck="deck:' + level + '-listening-40"]').click();
    const play = page.getByRole("button", { name: "Reproducir", exact: true });
    await expect(play).toBeEnabled();
    await page.locator(".anki-card-stage").click({ position: { x: 8, y: 8 } });
    await page.keyboard.press("Space");
    await expect(page.locator(".anki-dictation-time")).toHaveText("0:01");
    expect(await page.locator(".anki-dictation-meter").evaluate(el => el.value)).toBeGreaterThan(0);
    await page.getByRole("button", { name: "Repetir", exact: true }).click();
    const slow = page.getByRole("button", { name: /Velocidad lenta/ });
    const wasSlow = (await slow.getAttribute("aria-pressed")) === "true";
    if (wasSlow) await slow.click();
    await slow.click();
    await expect(slow).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Repetir", exact: true }).click();
    const calls = await page.evaluate(() => window.ankiSpeechCalls.splice(0));
    expect(calls[1]).toEqual(calls[0]);
    expect(calls.at(-2).rate).toBe(.75);
    expect(calls.at(-1)).toEqual({ ...calls[0], rate: .75 });
    expect(calls[0].lang).toBe("en-US");
    await expect(page.locator(".anki-card-stage")).not.toContainText(calls[0].text);
    await expect(page.locator(".anki-card-stage audio")).toHaveCount(0);
    await expect(page.getByRole("alert")).toHaveCount(0);
    await page.getByRole("button", { name: /Volver a Mazos/ }).click();
  }
});


test("Anki comparte documento, tema y progreso con LibroInteractivo", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto("/#ingles-anki");
  const app = page.locator("#chapter-article #anki-app");
  const deck = app.locator('[data-study-deck="deck:a1-vocab-100"]');
  await expect(deck).toBeVisible();
  await expect(app.locator("..").locator("iframe")).toHaveCount(0);
  await expect(page.locator("#anki-theme, .anki-top")).toHaveCount(0);
  await expect(page.locator("#mark-complete-btn")).toBeHidden();
  await page.locator("#theme-toggle").click();
  await page.locator("#theme-menu [data-theme-value='coal']").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "coal");
  expect(await app.evaluate(node => node.ownerDocument === document && getComputedStyle(node).overflowY === "visible")).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await deck.click();
  await app.getByRole("button", { name: "Mostrar respuesta", exact: true }).click();
  await app.locator('button[data-rate="3"]').click();
  await expect(app.locator("progress")).toHaveAttribute("value", "1");
  await page.goto("/ingles/anki/index.html");
  await expect(page.locator("#anki-theme")).toHaveValue("coal");
  await expect(page.locator('[data-deck-id="deck:a1-vocab-100"] .anki-count-new')).toContainText("19");
  await page.goto("/#ingles-anki");
  await expect(deck).toBeVisible();
  await page.evaluate(() => { location.hash = "m0-leccion-1"; });
  await expect(app).toHaveCount(0);
});

