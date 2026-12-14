import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const specs = JSON.parse(fs.readFileSync(path.join(ROOT, "ingles/data/exam-specs.json"), "utf8"));
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "ingles/js/writing-course-data.js"), "utf8"), sandbox);
const data = sandbox.window.ReadBookWritingCourseData;
const wc = require(path.join(ROOT, "ingles/js/writing-course.js"));

assert.ok(Array.isArray(data.tasks) && data.tasks.length >= 21, "Debe cubrir las 21 tareas A1-C2");
for (const lvl of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
  const byLvl = data.tasks.filter((t) => t.level === lvl);
  assert.ok(byLvl.length >= 1, `Faltan tareas para ${lvl}`);
  for (const t of byLvl) {
    assert.ok(Array.isArray(t.annotatedModel) && t.annotatedModel.length >= 2, `Modelo faltante en ${t.id}`);
    assert.ok(Array.isArray(t.planFields) && t.planFields.length >= 3, `Plan faltante en ${t.id}`);
    assert.ok(Array.isArray(t.wordTarget) && t.wordTarget[0] > 0, `wordTarget inválido en ${t.id}`);
  }
}

// Verificar cobertura de tipos de texto declarados en exam-specs.json
const specTextTypes = new Map([
  ["A1", ["sentence-writing"]],
  ["A2", ["guided-email", "picture-story"]],
  ["B1", ["email", "article", "story"]],
  ["B2", ["essay", "article", "email-letter", "review", "report"]],
  ["C1", ["essay", "letter-email", "proposal", "report", "review"]],
  ["C2", ["discursive-essay", "article", "letter", "report", "review"]]
]);
assert.ok(Object.keys(specs.levels || specs).length >= 6);
for (const [lvl, expectedTypes] of specTextTypes.entries()) {
  const actual = new Set(data.tasks.filter((t) => t.level === lvl).map((t) => t.typeKey));
  for (const tp of expectedTypes) {
    assert.ok(actual.has(tp), `Falta tipo de texto ${tp} en nivel ${lvl}`);
  }
}

assert.equal(wc.countWords("  Hello   world  "), 2);
const diff = wc.diffWords("I like apples today", "I really like green apples");
assert.ok(diff.added >= 2 && diff.removed >= 1, "Debe detectar adiciones y eliminaciones");

const prompt = wc.buildAiPrompt({
  level: "B2",
  typeLabel: "Ensayo (B2)",
  wordTarget: [140, 190],
  prompt: "Should cities fund libraries?",
  userText: "Public libraries remain vital.",
  rubric: { Contenido: { "3": "Cubre puntos", "5": "Cubre todo" } }
});
assert.ok(prompt.includes("orientativa"), "El prompt debe aclarar que la nota es orientativa");
assert.ok(prompt.includes("Public libraries remain vital."));
assert.ok(!/api[_-]?key|bearer\s+[a-z0-9]/i.test(prompt));

console.log(`✅ test-writing-course OK (${data.tasks.length} tareas A1-C2 verificadas)`);
