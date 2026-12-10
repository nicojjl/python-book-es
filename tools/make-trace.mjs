import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";

const [chapter, sourceId, script, id, title = id, base = "http://localhost:8000/"] = process.argv.slice(2);
assert(chapter && sourceId && script && id, "Uso: node tools/make-trace.mjs <capítulo> <ejercicio o playground> <script.py> <id> [título] [URL local]");
const url = new URL("index.html", base);
assert(["localhost", "127.0.0.1", "[::1]"].includes(url.hostname), "Usa un servidor local");
url.hash = chapter;
const code = fs.readFileSync(script, "utf8").trimEnd();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ serviceWorkers: "block" });
  await page.goto(url.href);
  await page.locator('[data-exercise-id=' + JSON.stringify(sourceId) + '], [data-filename=' + JSON.stringify(sourceId) + ']').first().waitFor();
  const result = await page.evaluate(async (source) => {
    const trace = await window.PyBook.runDebugTrace(source);
    const run = await window.PyBook.runPythonCode(source);
    return { trace, run };
  }, code);
  const { trace, run } = result;
  assert(trace.ok && run.ok && !trace.truncated, "La ejecución o la traza falló");
  const codeLines = code.split(/\r?\n/);
  const traced = trace.steps.filter((step) => step.line > 0 && step.line <= codeLines.length);
  assert(traced.length >= 1 && traced.length <= 12, "El ejemplo necesita entre 1 y 12 pasos trazados");
  assert.equal(traced.at(-1).stdout.trimEnd(), run.rawOutput.trimEnd(), "La salida trazada difiere de Ejecutar");
  const steps = traced.map((step) => ({
    line: step.line,
    vars: Object.fromEntries(Object.entries(step.locals).slice(0, 8)),
    out: step.stdout,
    say: step.event === "return" ? "Termina la ejecución." : "Se ejecuta la línea " + step.line + ".",
  }));
  console.log(JSON.stringify({ id, title, kind: "trace", source: sourceId, code: codeLines, steps }, null, 2));
} finally {
  await browser.close();
}
