import fs from "node:fs";
import assert from "node:assert/strict";
import { readCertamenCatalog } from "./validate-certamenes.mjs";

const catalog = new Map(readCertamenCatalog().map(exam => [exam.moduleId, exam]));

function revise(id, index, change) {
  const exam = catalog.get(id);
  // Rebuild revision 3 from the same snapshot when the script is run again.
  const previous = exam.revision === 3 ? exam.revisiones[2] : exam.problemas;
  assert.ok(exam.revision === 2 || exam.revision === 3, `${id}: revisión inesperada`);
  exam.revisiones[2] = previous;
  exam.problemas = structuredClone(previous);
  exam.revision = 3;
  change(exam.problemas[index]);
  return exam;
}

function restoreContract(problem, groups) {
  problem.enunciado_html_seguro = problem.enunciado_html_seguro.replace(
    /<h3>Contrato<\/h3><ol>(.*?)<\/ol>/,
    (contract, items) => {
      const fragments = [...items.matchAll(/<li>(.*?)<\/li>/g)].map(match => match[1]);
      assert.equal(groups.flat().length, fragments.length, contract);
      const rules = groups.map(group => group.map(n => fragments[n - 1]).join("|"));
      return `<h3>Contrato</h3><ol>${rules.map(rule => `<li>${rule}</li>`).join("")}</ol>`;
    }
  );
}

const updated = [
  revise("mdb", 0, problem => restoreContract(problem, [[1, 2, 3], [4], [5, 6, 7]])),
  revise("mdatos", 1, problem => restoreContract(problem, [[1, 2], [3], [4, 5, 6]])),
  revise("m11", 1, problem => {
    const normal = problem.testsOcultos.filter(test => test.tipo === "normal");
    const edges = [
      { inputs: ["0", "2", "x 8", "y 4"], expectedOutput: "HUERFANOS 2" },
      {
        inputs: ["1", "p Ana 9", "3", "x 1", "x ANULADO", "y 7"],
        expectedOutput: "Ana 9 0\nHUERFANOS 1",
      },
      {
        inputs: ["4", "p Ana 12", "q Ana 8", "r Leo 10", "s Vera 8", "7",
          "p 5", "q 15", "r 30", "s 3", "x 9", "y 8", "z 7"],
        expectedOutput: "Leo 10 30\nVera 8 3\nHUERFANOS 3",
      },
    ];
    problem.testsOcultos = [...normal, ...edges.map(test => ({ tipo: "borde", ...test }))];
  }),
];

for (const exam of updated) {
  const file = new URL(`../data/certamenes/${exam.moduleId}.js`, import.meta.url);
  fs.writeFileSync(file, `export default ${JSON.stringify(exam, null, 2)};\n`);
}
