/**
 * Smoke test de navegador (fuera de npm test).
 * Requiere Playwright en un directorio temporal o vía npx:
 *   python3 -m http.server 8123 &
 *   npx -y playwright test ... (o: NODE_PATH=/tmp/pw/node_modules node tools/smoke-browser.mjs)
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const BASE_URL = process.env.SMOKE_URL || "http://127.0.0.1:8123/index.html";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const sb = { window: {} };
sb.window = sb;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data/manifest.js"), "utf8"), sb);
const chapters = sb.BOOK_MANIFEST?.chapters || [];

async function main() {
  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch {
    try {
      const req = createRequire(import.meta.url);
      ({ chromium } = req("playwright"));
    } catch {
    console.error("Playwright no está instalado. Instálalo en un directorio temporal:");
    console.error("  npm install --prefix /tmp/pw playwright && NODE_PATH=/tmp/pw/node_modules node tools/smoke-browser.mjs");
    process.exit(2);
    }
  }

  const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(err.message));

  await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

  let emptyWidgets = [];
  let missingH1 = [];

  for (const ch of chapters) {
    await page.evaluate((id) => {
      window.location.hash = `#${id}`;
    }, ch.id);
    await page.waitForTimeout(120);

    const check = await page.evaluate(() => {
      const h1 = document.querySelector("#chapter-article h1");
      const vizCards = [...document.querySelectorAll("#chapter-article .viz-card[id]")];
      const empties = vizCards
        .filter((el) => el.textContent.trim().length === 0)
        .map((el) => el.id);
      return { hasH1: Boolean(h1 && h1.textContent.trim()), empties };
    });

    if (!check.hasH1) missingH1.push(ch.id);
    for (const wid of check.empties) emptyWidgets.push(`${ch.id}#${wid}`);
  }

  await browser.close();

  console.log(`Capítulos recorridos: ${chapters.length}`);
  console.log(`console.error: ${consoleErrors.length}`);
  console.log(`Sin <h1>: ${missingH1.length}`);
  console.log(`.viz-card vacíos: ${emptyWidgets.length}`);

  if (consoleErrors.length || missingH1.length || emptyWidgets.length) {
    console.error({ consoleErrors: consoleErrors.slice(0, 10), missingH1, emptyWidgets });
    process.exit(1);
  }
  console.log("✅ smoke-browser OK.");
}

main();
