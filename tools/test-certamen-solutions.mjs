import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PYTHON_BIN } from "./python-bin.mjs";
import { readCertamenCatalog } from "./validate-certamenes.mjs";
import grade from "../js/certamen-grade.js";

const selected = process.argv.slice(2);
const catalog = readCertamenCatalog().filter(exam => !selected.length || selected.includes(exam.moduleId));
assert.ok(!selected.length || catalog.length === new Set(selected).size, "Algún certamen seleccionado no existe");
const cases = catalog.flatMap(exam =>
  [exam.problemas, ...Object.values(exam.revisiones || {})].flat().flatMap(problem => problem.testsOcultos.map((test, index) => ({
    ...grade.execution(problem, problem.solucionReferencia, test.inputs),
    expected: test.expectedOutput, label: `${exam.moduleId} · ${problem.titulo} · caso ${index + 1}`,
  }))));
for (const test of cases) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "pybook-certamen-"));
  try {
    const result = spawnSync(PYTHON_BIN, ["-X", "utf8", "-c", test.code], {
      cwd, input: test.inputs.join("\n") + "\n", encoding: "utf8", timeout: 5000, windowsHide: true,
    });
    assert.equal(result.status, 0, `${test.label}: ${result.error || result.stderr}`);
    assert.equal(result.stdout.replace(/\r\n/g, "\n").trim(), test.expected.trim(), test.label);
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
}
console.log(`✅ soluciones de certámenes: ${cases.length} casos ejecutados en Python.`);
