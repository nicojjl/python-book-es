import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { PYTHON_BIN } from "./python-bin.mjs";
import { readCertamenCatalog } from "./validate-certamenes.mjs";
import grade from "../js/certamen-grade.js";

const cases = readCertamenCatalog().flatMap(exam =>
  exam.problemas.flatMap(problem => problem.testsOcultos.map((test, index) => ({
    ...grade.execution(problem, problem.solucionReferencia, test.inputs),
    expected: test.expectedOutput, label: `${exam.moduleId} · ${problem.titulo} · caso ${index + 1}`,
  }))));
for (const test of cases) {
  const result = spawnSync(PYTHON_BIN, ["-X", "utf8", "-c", test.code], {
    input: test.inputs.join("\n") + "\n", encoding: "utf8", timeout: 5000, windowsHide: true,
  });
  assert.equal(result.status, 0, `${test.label}: ${result.error || result.stderr}`);
  assert.equal(result.stdout.replace(/\r\n/g, "\n").trim(), test.expected.trim(), test.label);
}
console.log(`✅ soluciones de certámenes: ${cases.length} casos ejecutados en Python.`);
