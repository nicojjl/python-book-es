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
    await play.click();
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

