import assert from "node:assert/strict";
import { parseCertamen } from "./validate-certamenes.mjs";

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
console.log("✅ test-validate-certamenes OK.");
