import assert from "node:assert/strict";
import grade from "../js/certamen-grade.js";
const problem = { testsOcultos: [
  { tipo: "normal", inputs: ["1"], expectedOutput: "1" },
  { tipo: "normal", inputs: ["2"], expectedOutput: "2" },
  { tipo: "borde", inputs: ["0"], expectedOutput: "0" },
] };
assert.equal(await grade.gradeProblem(problem, "", async (_, [s]) => ({ ok: s !== "0", rawOutput: s + "\n" })), 35);
await assert.rejects(grade.gradeProblem(problem, "", async () => ({ infraError: true })), /reintentar/);
let attempt = { id: "1", entrega_iniciada: true, estado: "en_curso", codigos: ["a", "b"] };
let runs = 0;
const options = {
  attempt, exam: { moduleId: "m1", problemas: [problem, problem] },
  session: { attempts: () => [attempt], recordGrade(_, puntajes) {
    attempt = { ...attempt, estado: "entregado", puntajes, total: puntajes[0] + puntajes[1] };
    return attempt;
  } },
  run: async (_, [s]) => { runs++; return { ok: true, output: s }; },
};
const results = await Promise.all([grade.submitAttempt(options), grade.submitAttempt(options)]);
assert.equal(results[0].total, 100);
assert.deepEqual(results[0], results[1]);
assert.equal(runs, 6);
assert.equal((await grade.submitAttempt(options)).total, 100);
assert.equal(runs, 6);
const withVerifier = {
  ...problem, verificador: "verificar()",
  testsOcultos: problem.testsOcultos.map((test, i) => ({ ...test, obligatorio: i === 0 })),
};
assert.equal(await grade.gradeProblem(withVerifier, "pass", async (code, [value]) => {
  assert.equal(code, "pass\n\nverificar()");
  return { ok: value !== "1", output: value };
}), 0);
assert.equal(await grade.gradeProblem(withVerifier, "pass", async (_, [value]) => ({ ok: true, output: value })), 50);
console.log("✅ test-certamen-grade OK.");
