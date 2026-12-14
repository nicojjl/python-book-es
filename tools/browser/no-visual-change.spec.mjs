import { expect, test } from "@playwright/test";

test.use({
  serviceWorkers: "block",
  reducedMotion: "reduce",
  viewport: { width: 1280, height: 800 },
});

const THEMES = ["paper", "light", "coal", "ayu"];

const PAGES = [
  {
    id: "01-portada",
    url: "/index.html",
    readySelector: ".home-hero, #chapter-title, main h1",
  },
  {
    id: "02-python-editor",
    url: "/index.html#m1-leccion-1",
    readySelector: ".playground-wrap, .code-editor, textarea",
  },
  {
    id: "03-python-widget",
    url: "/index.html#m0-leccion-2",
    readySelector: "#m0-algo-sorter",
  },
  {
    id: "04-python-pregunta",
    url: "/index.html#m0-leccion-1",
    readySelector: "fieldset.quiz-question",
    scrollTo: "fieldset.quiz-question",
  },
  {
    id: "05-ingles-lectura",
    url: "/index.html#ingles-a1-u1-l1",
    readySelector: "#chapter-content, main article, main h1",
  },
  {
    id: "06-ingles-diagnostico",
    url: "/index.html#ingles-diagnostico",
    readySelector: "#chapter-content button, #chapter-content fieldset, main h1",
  },
  {
    id: "07-ingles-listening",
    url: "/ingles/listening/a1/u1-l1.html",
    readySelector: "main, .listening-app, h1",
  },
  {
    id: "08-ingles-speaking",
    url: "/ingles/speaking/a1/u1-l1.html",
    readySelector: "main, .speaking-app, h1",
  },
  {
    id: "09-certamen-catalogo",
    url: "/index.html#ingles-certamenes",
    readySelector: "iframe.english-exam-frame",
    frameSelector: "iframe.english-exam-frame",
  },
  {
    id: "10-certamen-python",
    url: "/index.html#certamen-m1",
    readySelector: "#chapter-content, main h1",
  },
  {
    id: "11-certamen-preparacion",
    url: "/index.html#preparacion-certamen-m1",
    readySelector: "#chapter-article h1",
    heading: "Preparación",
  },
  {
    id: "12-ingles-examenes",
    url: "/ingles/examenes/index.html",
    readySelector: "#exam-app, main h1",
  },
];

for (const pageDef of PAGES) {
  for (const theme of THEMES) {
    test(`${pageDef.id} [${theme}]`, async ({ page }) => {
      await page.addInitScript((t) => {
        try {
          localStorage.setItem("pybook_theme", t);
        } catch {}
        // PRNG determinista para evitar diferencias por mezcla aleatoria de opciones (ej. cuestionarios)
        let seed = 0x12345678;
        Math.random = () => {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          return seed / 0x100000000;
        };
      }, theme);

      await page.goto(pageDef.url, { waitUntil: "domcontentloaded" });
      await expect(page.locator(pageDef.readySelector).first()).toBeVisible({ timeout: 20_000 });
      if (pageDef.heading) {
        await expect(page.locator(pageDef.readySelector)).toContainText(pageDef.heading);
      }
      if (pageDef.frameSelector) {
        await expect(page.frameLocator(pageDef.frameSelector).locator("#exam-app")).toBeVisible({ timeout: 20_000 });
      }

      await page.evaluate(
        ({ t, scrollTo }) => {
          document.documentElement.setAttribute("data-theme", t);
          const sel = document.querySelector("#exam-theme, #theme-select");
          if (sel) {
            sel.value = t;
            sel.dispatchEvent(new Event("change", { bubbles: true }));
          }
          if (scrollTo) {
            const target = document.querySelector(scrollTo);
            if (target) target.scrollIntoView({ block: "center", behavior: "instant" });
          }
        },
        { t: theme, scrollTo: pageDef.scrollTo || null }
      );

      await page.evaluate(() => document.fonts && document.fonts.ready);
      await page.waitForTimeout(150);

      await expect(page).toHaveScreenshot(`${pageDef.id}-${theme}.png`, {
        maxDiffPixelRatio: 0.001,
        animations: "disabled",
      });
    });
  }
}
