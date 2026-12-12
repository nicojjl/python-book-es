import assert from "node:assert/strict";
import { parseCertamen, readCertamenCatalog } from "./validate-certamenes.mjs";

const problem = {
  titulo: "Fixture",
  enunciado_html_seguro: "<p>Lee un valor.</p>",
  imagenSvg: '<svg viewBox="0 0 20 20"><title>Ejemplo</title><circle cx="5" cy="5" r="3"/></svg>',
  codigoInicial: "",
  solucionReferencia: "print(input())",
  testsOcultos: ["0", "1", "2", "3", "4"].map((value, index) => ({
    tipo: index ? "normal" : "borde", inputs: [value], expectedOutput: value,
  })),
};
const fixture = { moduleId: "m1", titulo: "Fixture", duracion: 90, problemas: [problem, problem] };
const source = (data) => "export default " + JSON.stringify(data) + ";";
const withProblem = (changes) => source({ ...fixture, problemas: [{ ...problem, ...changes }, problem] });

assert.deepEqual(parseCertamen(source(fixture), "m1"), fixture);
assert.throws(() => parseCertamen(source(fixture), "m0"), /Módulo/);
assert.throws(() => parseCertamen(source({ ...fixture, duracion: 60 }), "m1"), /90 minutos/);
assert.throws(() => parseCertamen(source(fixture) + " alert(1)", "m1"), /export default/);
assert.throws(() => parseCertamen(withProblem({ enunciado_html_seguro: "<p onclick=\"alert(1)\">Texto</p>" }), "m1"), /HTML/);
assert.throws(() => parseCertamen(withProblem({ enunciado_html_seguro: "<p><strong>Texto</p>" }), "m1"), /HTML/);
assert.throws(() => parseCertamen(withProblem({ imagenSvg: '<svg><path fill="url(https://example.test/a)"/></svg>' }), "m1"), /SVG/);
assert.throws(() => parseCertamen(withProblem({ testsOcultos: problem.testsOcultos.slice(1) }), "m1"), /cinco casos/);
assert.throws(() => parseCertamen(withProblem({ testsOcultos: problem.testsOcultos.map(t => ({ ...t, tipo: "normal" })) }), "m1"), /de borde/);
assert.throws(() => parseCertamen(withProblem({ testsOcultos: [problem.testsOcultos[0], ...problem.testsOcultos] }), "m1"), /duplicadas/);
const catalog = new Map(readCertamenCatalog().map(exam => [exam.moduleId, exam]));
const contracts = [
  ["mdb", 0, [/separadas por \|:/, /id\|monto/, /facultad\|autorizado\|pagado/]],
  ["mdatos", 1, [/La línea y el lote son texto sin \|\./, /línea\|revisadas\|fallidas/]],
];
for (const [id, index, patterns] of contracts) {
  const exam = catalog.get(id);
  assert.ok(exam.revision >= 3, `${id}: falta la revisión 3`);
  const html = exam.problemas[index].enunciado_html_seguro;
  const contract = /<h3>Contrato<\/h3><ol>(.*?)<\/ol>/.exec(html);
  assert.ok(contract, `${id}: falta el contrato`);
  const rules = [...contract[1].matchAll(/<li>(.*?)<\/li>/g)].map(match => match[1]);
  if (exam.revision === 3) assert.equal(rules.length, 3, `${id}: reglas partidas`);
  for (const pattern of patterns) {
    assert.ok(rules.some(rule => pattern.test(rule)), `${id}: una regla debe contener ${pattern}`);
  }
}
console.log("✅ test-validate-certamenes OK.");
