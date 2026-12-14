import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MIN_SCORE = 0.9;

function mainSolution(exercise) {
  const files = exercise.solutionFiles;
  if (!files) return exercise.solution;
  return files[exercise.mainFile || Object.keys(files).at(-1)];
}

export function auditMutations({ exercises, chapters, solTestTasks, astTasks, engine, matchTestOutput, applyTestVars, mutationSource }) {
  const byExercise = new Map();
  for (const task of solTestTasks) {
    if (!byExercise.has(task.exId)) byExercise.set(task.exId, []);
    byExercise.get(task.exId).push(task);
  }
  const astByExercise = new Map(astTasks.map(task => [task.exId, task]));
  const originals = Object.entries(exercises).filter(([id, exercise]) =>
    byExercise.has(id) && typeof mainSolution(exercise) === "string");
  const generated = engine(originals.map(([id, exercise]) => ({
    id, kind: "mutation-source", code: mainSolution(exercise)
  })), mutationSource);
  const tasks = [];
  const mutations = new Map();
  const originalsById = new Map(originals);

  for (const item of generated) {
    assert.ok(Array.isArray(item.candidates), `No se pudieron generar mutantes de ${item.id}`);
    const tests = byExercise.get(item.id);
    const example = tests.find(({ test }) => !test.hidden);
    const expected = example?.test.expectedOutput
      ?? (example?.test.expectedLines || example?.test.expectedNumericLines)?.join("\n");
    const candidates = item.candidates.slice();
    if (typeof expected === "string") candidates.push({
      label: "salida fija",
      code: `print(${JSON.stringify(expected)}, end="")`,
    });
    if (!candidates.length) candidates.push({ label: "sin implementación", code: "pass" });
    const original = mainSolution(originalsById.get(item.id));
    for (const candidate of candidates) {
      if (candidate.code.trim() === original.trim()) continue;
      const id = `${item.id}:${candidate.label}`;
      mutations.set(id, { exercise: item.id, label: candidate.label, killed: false });
      const ast = astByExercise.get(item.id);
      if (ast) tasks.push({ ...ast, id: `${id}:ast`, code: candidate.code, mutation: id });
      for (const task of tests) {
        const testCode = applyTestVars(candidate.code, task.test.vars)
          + (task.test.appendCode ? `\n\n${String(task.test.appendCode).trim()}\n` : "");
        tasks.push({ ...task, id: `${id}:${task.testIdx}`, code: testCode, mutation: id, lineBudget: 100_000 });
      }
    }
  }

  const results = engine(tasks);
  assert.equal(results.length, tasks.length);
  for (const [index, result] of results.entries()) {
    const task = tasks[index];
    assert.equal(result.id, task.id);
    if (task.kind === "ast") assert.ok(Array.isArray(result.report), `Analizador no disponible para ${task.id}`);
    assert.ok(!result.runnerFailed, `Fallo de infraestructura en ${task.id}: ${result.error}`);
    const mutation = mutations.get(task.mutation);
    if (result.error === "TimeoutError: Límite de pasos del análisis de mutación") {
      mutation.budgetExceeded = true;
      continue;
    }
    const passed = task.kind === "ast"
      ? result.report.every(rule => rule.ok)
      : result.ok && matchTestOutput(result.output || "", task.test);
    if (!passed) mutation.killed = true;
  }

  const totals = new Map();
  const exerciseModules = new Map(chapters.flatMap(chapter =>
    [...chapter.html.matchAll(/data-exercise-id="([^"]+)"/g)].map(([, id]) => [id, chapter.moduleId])));
  let undecided = 0;
  for (const { exercise, label, killed, budgetExceeded } of mutations.values()) {
    const module = exerciseModules.get(exercise);
    assert.ok(module, `No se encontró el módulo de ${exercise}`);
    if (!killed && budgetExceeded) {
      undecided++;
      console.log(`Inconcluso por límite local: ${module} · ${exercise} · ${label}`);
      continue;
    }
    const stats = totals.get(module) || { total: 0, killed: 0 };
    stats.total++;
    if (killed) stats.killed++;
    else console.log(`Sobrevive: ${module} · ${exercise} · ${label}`);
    totals.set(module, stats);
  }
  let killed = 0;
  for (const [module, stats] of [...totals.entries()].sort()) {
    killed += stats.killed;
    console.log(`${module}: ${stats.killed}/${stats.total}`);
  }
  const evaluated = mutations.size - undecided;
  assert.ok(evaluated > 0, "No se evaluaron mutantes concluyentes");
  console.log(`Mutación: ${killed}/${evaluated} (${(100 * killed / evaluated).toFixed(1)} %) · ${originals.length} ejercicios con solución y casos · ${undecided} pruebas inconclusas`);
  return killed / evaluated >= MIN_SCORE && undecided <= mutations.size * .05;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = spawnSync(process.execPath, [fileURLToPath(new URL("./validate.mjs", import.meta.url)), "--mutation"], { stdio: "inherit" });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
}
