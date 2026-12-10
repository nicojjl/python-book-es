import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

test("Busca sin tildes ni mayúsculas y abre el resultado con el teclado", async ({ page }) => {
  await page.goto("/index.html");
  await page.getByRole("button", { name: "Buscar", exact: true }).click();
  const input = page.locator("#search-input");
  await input.fill("DIAGNOSTICO INICIAL ADAPTATIVO");
  const result = page.locator('#search-results a[href="#ingles-diagnostico"]');
  await expect(result).toBeVisible();
  await expect(result.locator("mark").first()).toHaveText("Diagnóstico inicial adaptativo");
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(page).toHaveURL(/#ingles-diagnostico$/);
});

test("Agrupa pulsaciones y descarta respuestas de consultas obsoletas", async ({ page }) => {
  await page.addInitScript(() => {
    const NativeWorker = window.Worker;
    window.searchMessages = [];
    window.Worker = class extends EventTarget {
      constructor(url, options) {
        super();
        if (!String(url).includes("search.worker.mjs")) return new NativeWorker(url, options);
      }
      postMessage(message) {
        window.searchMessages.push(message);
        if (message.type === "load") this.reply({ type: "ready" });
        if (message.type === "query") {
          window.replySearch = (id, query) => this.reply({
            type: "results", id, query, total: 1,
            matches: [{ id: "portada", title: query, snippet: query }],
          });
        }
      }
      reply(data) { this.dispatchEvent(new MessageEvent("message", { data })); }
      terminate() {}
    };
  });
  await page.goto("/index.html");
  await page.getByRole("button", { name: "Buscar", exact: true }).click();
  const now = new Date("2025-01-01T00:00:00Z");
  await page.clock.install({ time: now });
  await page.clock.pauseAt(new Date(now.getTime() + 1000));
  const input = page.locator("#search-input");
  const queries = () => page.evaluate(() => window.searchMessages.filter(({ type }) => type === "query"));
  await input.fill("p");
  await page.clock.runFor(60);
  await input.fill("py");
  await page.clock.runFor(60);
  await input.fill("python");
  await page.clock.runFor(119);
  expect(await queries()).toHaveLength(0);
  await page.clock.runFor(1);
  const [first] = await queries();
  expect(first.query).toBe("python");

  await input.fill("ingles");
  await page.clock.runFor(120);
  const [, second] = await queries();
  expect(second.query).toBe("ingles");
  await page.evaluate(({ id }) => window.replySearch(id, "ingles"), second);
  await expect(page.locator("#search-results")).toContainText("ingles");
  await page.evaluate(({ id }) => window.replySearch(id, "python"), first);
  await expect(page.locator("#search-results")).not.toContainText("python");

  await input.press("Escape");
  await expect(page.locator("#search-toggle")).toHaveAttribute("aria-expanded", "false");
  const last = await page.evaluate(() => window.searchMessages.at(-1));
  expect(last.type).toBe("cancel");
});
