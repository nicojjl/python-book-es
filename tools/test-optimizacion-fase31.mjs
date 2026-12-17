import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { controls } = JSON.parse(readFileSync(new URL("../optimizacion/data/controles.json", import.meta.url)));
for (const control of controls) {
  const forms = Object.entries(control.versions);
  const types = [];
  for (const [code, questions] of forms) {
    const schema = control.tablaEspecificaciones.filter((row) => row.forma === code);
    assert.equal(schema.length, questions.length, control.code);
    assert.ok(schema.some((row) => row.nivelCognitivo === "Entender"), control.code);
    assert.ok(schema.some((row) => row.nivelCognitivo === "Crear" && row.tipo === "formulacion"), control.code);
    assert.ok(schema.filter((row) => row.dificultad === "Avanzada").length / schema.length >= 0.35, control.code);
    const byType = new Map();
    for (const [index, q] of questions.entries()) {
      const { tipo } = q.desarrollo;
      byType.set(tipo, (byType.get(tipo) || 0) + q.puntaje);
      assert.deepEqual([schema[index].pregunta, schema[index].objetivo, schema[index].tipo, schema[index].puntaje],
        [q.id, q.habilidad, tipo, q.puntaje]);
      assert.match(schema[index].nivelCognitivo, /^(Entender|Aplicar|Analizar|Evaluar|Crear)$/);
      if (tipo === "numerica") {
        assert.ok(Number.isFinite(q.desarrollo.respuesta) && q.desarrollo.tolerancia > 0 && q.verificacion.casos.length);
      }
      if (tipo === "formulacion") {
        assert.equal(q.desarrollo.criterios.length, 3, q.id);
        assert.ok(q.desarrollo.extension && q.desarrollo.referenciaExtension, q.id);
      }
    }
    assert.ok(byType.get("numerica") > 0 && byType.get("formulacion") > 0, control.code);
    assert.ok(byType.get("seleccion") <= 50, control.code);
    types.push(questions.map((q) => [q.habilidad, q.dificultad, q.puntaje, q.desarrollo.tipo]));
  }
  assert.deepEqual(types[0], types[1], control.code);
  const numeric = forms.map(([, group]) => group.find((q) => q.desarrollo.tipo === "numerica"));
  assert.notDeepEqual(numeric[0].verificacion.casos[0].parametros, numeric[1].verificacion.casos[0].parametros, control.code);
}
console.log("Los 7 controles tienen desarrollo equivalente A/B y un máximo de 50 puntos de selección.");
