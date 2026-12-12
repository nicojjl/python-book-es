import assert from "node:assert/strict";
import fs from "node:fs";
import { readCertamenCatalog } from "./validate-certamenes.mjs";

const catalog = new Map(readCertamenCatalog().map(exam => [exam.moduleId, exam]));
const changed = new Set();

function edit(id, index) {
  const exam = catalog.get(id);
  if (!changed.has(exam)) {
    const revision = ["m11", "mdatos"].includes(id) ? 3 : 2;
    const previous = exam.revision === revision + 1 ? exam.revisiones[revision] : exam.problemas;
    assert.ok([revision, revision + 1].includes(exam.revision), `${id}: revisión inesperada`);
    exam.revisiones[revision] = previous;
    exam.problemas = structuredClone(previous);
    exam.revision = revision + 1;
    changed.add(exam);
  }
  return exam.problemas[index - 1];
}

function edge(id, index, inputs, expectedOutput) {
  edit(id, index).testsOcultos.push({ tipo: "borde", inputs, expectedOutput });
}

function contract(id, index, before, after) {
  const problem = edit(id, index);
  assert.ok(problem.enunciado_html_seguro.includes(before), id);
  problem.enunciado_html_seguro = problem.enunciado_html_seguro.replace(before, after);
}

edge("m1", 1, ["49", "1", "48", "5", "100", "10"],
  "A: 1 | cajas=0 | sueltas=1\nB: 48 | cajas=9 | sueltas=3\nCOSTO: 910");
contract("m1", 2, "el valor entero de las últimas dos cifras del folio",
  "cada una de las dos últimas cifras del folio, interpretadas como dígitos separados");
const checksum = edit("m1", 2);
const exampleBefore = checksum.testsOcultos[0].expectedOutput;
checksum.solucionReferencia = checksum.solucionReferencia.replace("int(folio[-2:])", "int(folio[-2]) + int(folio[-1])");
for (const test of checksum.testsOcultos) {
  const [, , folio, gramos, cajas] = test.inputs;
  const digit = (Number(gramos) + Number(cajas) + Number(folio.at(-2)) + Number(folio.at(-1))) % 10;
  test.expectedOutput = test.expectedOutput.replace(/^(ID: .*-)\d/m, `$1${digit}`);
}
checksum.enunciado_html_seguro = checksum.enunciado_html_seguro.replace(exampleBefore, checksum.testsOcultos[0].expectedOutput);

// M2 ya presenta subrangos simples. La inversión se resuelve con reverse(), enseñado allí.
const cinema = edit("m2", 2);
cinema.solucionReferencia = cinema.solucionReferencia.replace(
  "print(('VISTA: ' + ' '.join(rotada[-2:][::-1])).rstrip())",
  "vista = rotada[max(0, len(rotada) - 2):]\nvista.reverse()\nprint(('VISTA: ' + ' '.join(vista)).rstrip())"
);
edge("m4", 2, ["4", ""], "SALDO: 4 BAJO\nACEPTADAS: 0 DEVUELTAS: 0 RECHAZOS: 0");
edge("m7", 1, ["1", "15 C"], "95\nTOTAL: 95");
edge("m11", 2, ["2", "p Ana 10", "q Leo 10", "2", "p 30", "q 5"],
  "Ana 10 30\nLeo 10 5\nHUERFANOS 0");
edge("m14", 2, ["2", '"   ",5', "R,8"], "R:8\nFORMATO 1 RANGO 0");
edge("m17", 1, ["2", "x.AB-1@1.0 bad-AB-1@1.0 @AB-1@1.0", "UX-8@2.0"], "UX-8 2.0 1");
edge("mweb", 2, ["1", "X 9", "2", "GET /stock/X?cantidad=%D9%A1", "GET /stock/X?cantidad=9"], "400\n200 9 SI");

contract("m13", 1, "Si ambos fallan, informa CUPO; si solo falla presupuesto, informa COSTO.",
  "Si el cupo no alcanza, informa CUPO. Si el cupo alcanza pero falta presupuesto, informa COSTO.");
edge("m13", 1, ["3 30", "2", "FRIO 2", "LOCAL 3"], "CUPO\nOK 6\n0 24 1");
contract("m15", 1, "Las opciones pueden repetirse: gana el último valor válido.",
  "Si repites una opción con valor, gana la última aparición. Un valor inválido produce USO aunque la misma opción aparezca después con un valor válido.");
edge("m15", 1, ["2", "verificar --version 999 --version 5", "verificar --version 3 --version 5"], "USO\nOK prueba 5");
contract("mdatos", 1, "desempata por día ascendente",
  "desempata por orden lexicográfico del identificador del día (por ejemplo, d10 antes de d2)");
edge("mdatos", 1, ["4", "A d2 3", "A d10 0", "B d2 0", "B d10 3"], "2 2 2 0\nd10");

for (const exam of changed) {
  fs.writeFileSync(new URL(`../data/certamenes/${exam.moduleId}.js`, import.meta.url),
    `export default ${JSON.stringify(exam, null, 2)};\n`);
}
