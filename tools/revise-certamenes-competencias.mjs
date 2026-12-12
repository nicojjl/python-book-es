import assert from "node:assert/strict";
import fs from "node:fs";
import { readCertamenCatalog } from "./validate-certamenes.mjs";
import { automation, git, synchronization, testing } from "./certamen-competencias.mjs";

const catalog = new Map(readCertamenCatalog().map(exam => [exam.moduleId, exam]));
const html = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

for (const [id, prior, index, spec] of [
  ["m10", 2, 1, testing],
  ["m15", 3, 1, git],
  ["m18", 2, 0, synchronization],
  ["mauto", 2, 0, automation],
]) {
  const exam = catalog.get(id);
  assert.ok([prior, prior + 1].includes(exam.revision), `${id}: revisión inesperada`);
  const previous = exam.revision === prior ? exam.problemas : exam.revisiones[prior];
  exam.revisiones[prior] = previous;
  exam.revision = prior + 1;
  exam.problemas = structuredClone(previous);
  const [inputs, output] = spec.casos[0];
  exam.problemas[index] = {
    titulo: spec.titulo,
    enunciado_html_seguro: "<h3>Contrato</h3><ol>" + spec.reglas.map(rule => "<li>" + html(rule) + "</li>").join("") +
      "</ol><p><strong>Entrada</strong></p><pre>" + html(inputs.join("\n")) +
      "</pre><p><strong>Salida</strong></p><pre>" + html(output) + "</pre>",
    entradaEjemplo: inputs,
    codigoInicial: "# Escribe tu solución aquí.\n",
    solucionReferencia: spec.solucionReferencia,
    ...(spec.verificador ? { verificador: spec.verificador } : {}),
    testsOcultos: spec.casos.map(([inputs, expectedOutput], i) => ({
      tipo: i < 3 ? "normal" : "borde", inputs, expectedOutput,
      ...(id === "m10" && i === 0 ? { obligatorio: true } : {}),
    })),
  };
  fs.writeFileSync(new URL(`../data/certamenes/${id}.js`, import.meta.url),
    `export default ${JSON.stringify(exam, null, 2)};\n`);
}

// Keep archived attempts available offline within the initial cache budget.
// Keep configuration fields and individual cases on separate lines.
for (const exam of readCertamenCatalog()) {
  const { revisiones, ...active } = exam;
  const archive = Object.entries(revisiones).map(([number, problems]) => {
    const entries = problems.map(({ testsOcultos, ...problem }) => {
      const metadata = Object.entries(problem).map(([key, value]) =>
        JSON.stringify(key) + ":" + JSON.stringify(value));
      return "{\n" + metadata.join(",\n") + ',\n"testsOcultos":[\n' +
        testsOcultos.map(test => JSON.stringify(test)).join(",\n") + "\n]}";
    });
    return JSON.stringify(number) + ":[\n" + entries.join(",\n") + "\n]";
  });
  const source = JSON.stringify(active, null, 1).replace(
    /("(?:inputs|entradaEjemplo|variables)": \[)\n([\s\S]*?)\n\s*\]/g,
    (_, opener, values) => opener + values.split("\n").map(value => value.trim()).join("") + "]"
  ).replace(
    /\{\n[ \t]+"tipo":[\s\S]*?\n[ \t]+\}/g,
    test => JSON.stringify(JSON.parse(test))
  ).replace(/^ +/gm, "").slice(0, -2) + ',\n"revisiones": {\n' + archive.join(",\n") + "\n}\n}";
  assert.deepEqual(JSON.parse(source), exam);
  fs.writeFileSync(new URL(`../data/certamenes/${exam.moduleId}.js`, import.meta.url), `export default ${source};\n`);
}

for (const [id, prior, index, inputs, expectedOutput] of [
  ["m3", 2, 0, ["100 100 -100 -100 99", "2"], "1: 2 200 0\n2: 2 -200 0\n3: 1 99 0\nCAMBIOS: 399"],
  ["m5", 2, 0, ["b c a", "z,0 z,-5 b,7 b,-7 c,-1"], "a: 0\nb: 0\nc: -1\nAJENOS: 2"],
  ["m6", 2, 0, ["6", "5", "3", "1", "7", "2", "0"], "ACEPTADAS: 6\nRECHAZOS: 3\nCOBRO: 13"],
  ["m8", 2, 0, ["5 4", "PRESTA A 2", "PRESTA B 1", "PRESTA A 3", "PRESTA B 4", "DEVUELVE A", "DEVUELVE B", "FIN"], "3 4 1 6"],
  ["m9", 2, 0, ["6", "B,0", "A,4", "B,3", "A,-7", "B,7", " C ,8"], "A,4\nB,7\nC,8\n2"],
  ["m12", 2, 0, ["8 4 9", "7", "4", "1", "4", "-2", "1", "4", "-1"], "UMBRAL 1 4\nRECHAZO 3 5\nUMBRAL 5 4\nFIN 3"],
  ["m16", 2, 0, ["7 8 0", "0 1", "0 2", "1 3", "1 4", "2 3", "2 4", "3 6", "4 6", "0 6"], "3 4"],
  ["mdb", 3, 0, ["4", "1|B|30", "2|A|20", "3|B|20", "4|C|10", "4", "1|20", "1|12", "2|2", "X|900"], "A|20|2\nB|50|32\nC|10|0"],
  ["mportafolio", 2, 0, ['{"stock":{"A":3,"B":2},"presupuesto":3}', "4",
    '{"id":"r","producto":"A","unidades":1,"costo":1}', '{"id":"s","producto":"B","unidades":2,"costo":2}',
    '{"id":"r","producto":"B","unidades":1,"costo":3}', '{"id":"t","producto":"A","unidades":1,"costo":0}'],
    'r OK\ns STOCK\nt OK\n{"saldo": 0, "stock": {"A": 2, "B": 1}, "aceptados": ["r", "t"]}'],
]) {
  const exam = catalog.get(id);
  assert.ok([prior, prior + 1].includes(exam.revision), `${id}: revisión inesperada`);
  const previous = exam.revision === prior ? exam.problemas : exam.revisiones[prior];
  exam.revisiones[prior] = previous;
  exam.revision = prior + 1;
  exam.problemas = structuredClone(previous);
  const problem = exam.problemas[index];
  problem.testsOcultos.push({ tipo: "borde", inputs, expectedOutput });
  if (id === "m9") {
    problem.verificador = `from pathlib import Path

for _archivo in ("lecturas.txt", "limpio.txt"):
    if not Path(_archivo).is_file():
        raise AssertionError("Falta generar " + _archivo)
`;
  }
  fs.writeFileSync(new URL(`../data/certamenes/${id}.js`, import.meta.url),
    `export default ${JSON.stringify(exam, null, 2)};\n`);
}
