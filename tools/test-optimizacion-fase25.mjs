import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const readData = (name) => JSON.parse(readFileSync(new URL(`../optimizacion/data/${name}.json`, import.meta.url)));
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(new URL("../js/optimizacion-options.js", import.meta.url), "utf8"), sandbox);
const { ordered } = sandbox.window.PyBook.optOptions;
const { exercises } = readData("ejercicios-bank");
const { controls } = readData("controles");
const modules = [...new Set(exercises.map((q) => q.moduleCode))];

function audit(label, groups, credit) {
  const questions = groups.flat();
  const points = (q, op) => Math.round((q.puntaje ?? 1) * credit(op));
  const totalPoints = questions.reduce((sum, q) => sum + (q.puntaje ?? 1), 0);
  const correct = (op) => credit(op) === 1;
  const length = (op) => [...op.texto.trim().replace(/\s+/g, " ")].length;
  const sourcePositions = [0, 0, 0, 0];
  let longestCorrect = 0;
  let longestPoints = 0;

  for (const q of questions) {
    assert.equal(q.opciones.length, 4, q.id);
    assert.equal(new Set(q.opciones.map((op) => op.id)).size, 4, q.id);
    assert.equal(new Set(q.opciones.map((op) => op.texto)).size, 4, q.id);
    assert.equal(q.opciones.filter(correct).length, 1, q.id);
    const position = q.opciones.findIndex(correct);
    if (q.respuesta) assert.equal(q.respuesta, q.opciones[position].id, q.id);
    sourcePositions[position]++;
    const maxLength = Math.max(...q.opciones.map(length));
    const tied = q.opciones.filter((op) => length(op) === maxLength);
    if (tied.some(correct)) longestCorrect++;
    // El bot recibe incluso el mejor crédito disponible en cada empate.
    longestPoints += Math.max(...tied.map((op) => points(q, op)));
  }

  assert.ok(Math.max(...sourcePositions) / questions.length <= 0.40, `${label}: sesgo de posición en la fuente`);
  assert.ok(longestCorrect / questions.length <= 0.45, `${label}: demasiadas correctas entre las más largas`);
  assert.ok(longestPoints / totalPoints < 0.40, `${label}: el bot de longitud alcanza ${longestPoints / totalPoints}`);

  const seeds = 512;
  const shownPositions = [0, 0, 0, 0];
  let firstPoints = 0;
  for (let attempt = 0; attempt < seeds; attempt++) {
    for (const [index, group] of groups.entries()) {
      const seed = (Math.imul(attempt + 1, 0x9e3779b9) ^ Math.imul(index + 1, 0x85ebca6b)) >>> 0;
      const options = ordered(group, seed, correct);
      for (const q of group) {
        const display = options.get(q.id);
        shownPositions[display.findIndex(correct)]++;
        firstPoints += points(q, display[0]);
      }
    }
  }
  assert.ok(Math.max(...shownPositions) / (questions.length * seeds) <= 0.40, `${label}: sesgo de posición al renderizar`);
  assert.ok(firstPoints / (totalPoints * seeds) < 0.40, `${label}: el bot A supera el límite con crédito parcial`);
  console.log(`${label} (${questions.length} ítems): A = ${(100 * firstPoints / (totalPoints * seeds)).toFixed(2)}%; más larga = ${(100 * longestPoints / totalPoints).toFixed(2)}%; correcta entre las más largas = ${longestCorrect}/${questions.length}.`);
}

audit("Banco", modules.map((moduleCode) => exercises.filter((q) => q.moduleCode === moduleCode)), (op) => Number(op.esCorrecta));
audit("Controles", controls.flatMap((control) => Object.values(control.versions)), (op) => op.credito);
