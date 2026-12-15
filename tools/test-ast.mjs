#!/usr/bin/env node
/**
 * Pruebas unitarias puras para el analizador AST real (AST_ANALYZER_PY en js/pyodide.worker.js),
 * verificando requireNumericAdd y el rechazo de concatenación de strings en ej-m0-1-3 y ej-m1-1-2.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { PYTHON_BIN } from "./python-bin.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workerJs = fs.readFileSync(path.join(ROOT, "js/pyodide.worker.js"), "utf8");
const astMatch = workerJs.match(/const\s+AST_ANALYZER_PY\s*=\s*`([\s\S]*?)`;/);
assert.ok(astMatch, "No se pudo extraer AST_ANALYZER_PY de js/pyodide.worker.js");
const AST_PY = astMatch[1];

const sb = { window: {} };
sb.window = sb;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "tools/fixtures/exercises.js"), "utf8"), sb);
const exercises = sb.BOOK_EXERCISES;

function runAst(code, checks) {
  const py = `${AST_PY}\nimport json\nprint(_analyze(${JSON.stringify(code)}, ${JSON.stringify(JSON.stringify(checks))}))`;
  const proc = spawnSync(PYTHON_BIN, ["-X", "utf8", "-c", py], { encoding: "utf8", env: { ...process.env, PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8" } });
  assert.equal(proc.status, 0, proc.stderr);
  return JSON.parse(proc.stdout);
}

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS UNITARIOS: AST requireNumericAdd ===");

test("requireNumericAdd acepta suma de dos constantes numéricas (1500 + 900)", () => {
  const res = runAst('print("Total:", 1500 + 900)', [{ requireNumericAdd: true, message: "Suma numérica" }]);
  assert.equal(res[0].ok, true);
});

test("requireNumericAdd rechaza concatenación de strings ('Total: ' + '2400')", () => {
  const res = runAst('print("Total a pagar: " + "2400")', [{ requireNumericAdd: true, message: "Suma numérica" }]);
  assert.equal(res[0].ok, false);
});

test("requireNumericAdd rechaza suma de booleanos (True + True)", () => {
  const res = runAst("print(True + True)", [{ requireNumericAdd: true, message: "Suma numérica" }]);
  assert.equal(res[0].ok, false);
});

test("ej-m0-1-3 rechaza print('Total a pagar: ' + '2400') y aprueba solución oficial", () => {
  const ex = exercises["ej-m0-1-3"];
  const cheat = 'print("Verdulería El Puerto")\nprint("Paltas y tomates")\nprint("Total a pagar: " + "2400")';
  const rCheat = runAst(cheat, ex.astChecks);
  assert.equal(rCheat.every((x) => x.ok), false);

  const rSol = runAst(ex.solution, ex.astChecks);
  assert.equal(rSol.every((x) => x.ok), true);
});

test("ej-m1-1-2 rechaza print('Total a pagar: ' + '1500') y aprueba solución oficial", () => {
  const ex = exercises["ej-m1-1-2"];
  const cheat = 'print("=== Almacén La Esquina ===")\nprint("Producto:", "Pan amasado")\nprint("Total a pagar: " + "1500")';
  const rCheat = runAst(cheat, ex.astChecks);
  assert.equal(rCheat.every((x) => x.ok), false);

  const rSol = runAst(ex.solution, ex.astChecks);
  assert.equal(rSol.every((x) => x.ok), true);
});

console.log(`\n✅ ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M1 ej-m1-p1 rechaza print directo hardcodeado y aprueba solución oficial", () => {
  const ex = exercises["ej-m1-p1"];
  assert.equal(runAst('print("Biblioteca abierta hasta las 20:00")', ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true);
});

test("M1 ej-m1-p8 rechaza 12 precalculado y concatenación '1' + '2', y aprueba solución oficial", () => {
  const ex = exercises["ej-m1-p8"];
  assert.equal(runAst("print(12)\nprint(12)\nprint(12)\nprint(12)", ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst('print("1" + "2")\nprint(20 - 8)\nprint(3 * 4)\nprint(25 // 2)', ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true);
});

test("M1 ej-suma-input rechaza 4000/4760 precalculados y aprueba solución oficial", () => {
  const ex = exercises["ej-suma-input"];
  assert.equal(runAst('print("Subtotal: 4000 | Total: 4760")', ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true);
});

test("M1 ej-m1-p10, ej-m1-5-2, ej-m1-p11 y ej-m1-6-2 rechazan salidas hardcodeadas y aprueban soluciones oficiales", () => {
  for (const [id, cheat] of [
    ["ej-m1-p10", 'print("20 °C equivalen a 68.0 °F")'],
    ["ej-m1-5-2", 'print("Precio final: 8500.0")'],
    ["ej-m1-p11", 'print("Total por 3 entradas: 13500")'],
    ["ej-m1-6-2", 'print("Tarifa total del viaje: 2050")']
  ]) {
    const ex = exercises[id];
    assert.equal(runAst(cheat, ex.astChecks).every((x) => x.ok), false, `${id} debería rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debería aprobar solución`);
  }
});

console.log(`\n✅ Total actualizado: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M2 ej-m2-p1 y ej-m2-p11 rechazan print directo hardcodeado y aprueban soluciones oficiales", () => {
  const ex1 = exercises["ej-m2-p1"];
  assert.equal(runAst('estaciones = ["Baquedano", "Salvador", "Tobalaba"]\nprint("Baquedano")\nprint("Salvador")\nprint("Tobalaba")', ex1.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex1.solution, ex1.astChecks).every((x) => x.ok), true);

  const ex11 = exercises["ej-m2-p11"];
  assert.equal(runAst('recorridos = ["501", "506", "516"]\nprint("516")', ex11.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex11.solution, ex11.astChecks).every((x) => x.ok), true);
});

test("M2 ej-m2-p8 rechaza listas ya ordenadas a mano y aprueba solución oficial", () => {
  const ex = exercises["ej-m2-p8"];
  const cheat = 'ciudades = ["Valdivia", "Arica", "Temuco", "Iquique"]\nprint([\'Arica\', \'Iquique\', \'Temuco\', \'Valdivia\'])';
  assert.equal(runAst(cheat, ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true);
});

test("M2 ej-m2-p3 y ej-m2-p9 rechazan números precalculados y ranking escrito a mano", () => {
  const ex3 = exercises["ej-m2-p3"];
  assert.equal(runAst('horarios = ["07:15", "08:00", "08:45", "09:30"]\nprint("Total salidas: 4")', ex3.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex3.solution, ex3.astChecks).every((x) => x.ok), true);

  const ex9 = exercises["ej-m2-p9"];
  assert.equal(runAst('puntajes = [42, 85, 63, 91, 58]\nranking = [91, 85, 63, 58, 42]\nprint(ranking)\nprint("Jugadores: 5")', ex9.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex9.solution, ex9.astChecks).every((x) => x.ok), true);
});

test("M2 ej-m2-p4, ej-m2-p5, ej-m2-p6, ej-m2-p7, ej-m2-p10 y ej-m2-4-2 rechazan trampas y aprueban soluciones", () => {
  for (const [id, cheat] of [
    ["ej-m2-p4", "print(\"['palta', 'tomate', 'cilantro']\")\nprint(\"3\")"],
    ["ej-m2-p5", "compras = ['pan', 'palta', 'jamón']\nprint('Sin stock: queso')\nprint(compras)"],
    ["ej-m2-p6", "pedidos = ['café', 'empanada', 'jugo', 'humita', 'kuchen']\nprint(pedidos)\nprint(5)"],
    ["ej-m2-p7", "bandeja = ['café']\nprint('Entregado: queque')\nprint(bandeja)"],
    ["ej-m2-p10", "panes = ['marraqueta', 'coliza', 'amasado']\nprint(panes)"],
    ["ej-m2-4-2", "turnos = ['mañana', 'tarde', 'noche']\nprint('True')\nprint('False')\nprint('[]')"]
  ]) {
    const ex = exercises[id];
    assert.equal(runAst(cheat, ex.astChecks).every((x) => x.ok), false, `${id} debería rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debería aprobar solución`);
  }
});

console.log(`\n✅ Total actualizado M2: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M3 ej-m3-1-1, ej-m3-1-2, ej-m3-p1 y ej-m3-p2 rechazan salidas hardcodeadas y aprueban soluciones", () => {
  for (const [id, cheat] of [
    ["ej-m3-1-1", 'recorridos = ["501", "506", "602"]\nprint("Recorrido 501 en servicio")\nprint("Recorrido 506 en servicio")\nprint("Recorrido 602 en servicio")'],
    ["ej-m3-1-2", 'precios = [1200, 1800, 950, 2050]\nprint("Total feria: $6000")'],
    ["ej-m3-p1", 'rellenos = ["pino", "queso", "marisco"]\nprint("Empanada de pino")\nprint("Empanada de queso")\nprint("Empanada de marisco")\nprint("Todas recién horneadas.")'],
    ["ej-m3-p2", 'ventas = [1500, 2100, 1200]\nprint("Caja cerrada: $4800")']
  ]) {
    const ex = exercises[id];
    assert.equal(runAst(cheat, ex.astChecks).every((x) => x.ok), false, `${id} debería rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debería aprobar solución`);
  }
});

test("M3 ej-m3-p3 a ej-m3-p9 rechazan números/listas precalculadas y aprueban soluciones", () => {
  for (const [id, cheat] of [
    ["ej-m3-p3", "print(1)\nprint(10)"],
    ["ej-m3-p4", 'dias = [1, 30]\nprint("Primer día: 1")\nprint("Último día: 30")\nprint("Total días: 30")'],
    ["ej-m3-p5", "print(1)\nprint(1000)\nprint(500500)"],
    ["ej-m3-p6", "print(1)\nprint(19)"],
    ["ej-m3-p7", "print(3)\nprint(30)"],
    ["ej-m3-p8", "cubos = [1, 8, 27, 1000]\nprint(1000)"],
    ["ej-m3-p9", 'celsius = [15, 20, 25, 10]\nprint("[59.0, 68.0, 77.0, 50.0]")\nprint("Promedio: 63.5 °F")']
  ]) {
    const ex = exercises[id];
    assert.equal(runAst(cheat, ex.astChecks).every((x) => x.ok), false, `${id} debería rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debería aprobar solución`);
  }
});

test("M3 ej-m3-p10 a ej-m3-p15 y ej-m3-5-2 rechazan listas ya ordenadas o salidas escritas a mano", () => {
  for (const [id, cheat] of [
    ["ej-m3-p10", "dias = ['lunes']\nprint(\"['lunes', 'martes', 'miércoles']\")"],
    ["ej-m3-p11", "mi_canasta = ['palta']\nprint('- queso')\nprint('- huevo')"],
    ["ej-m3-p12", "puntajes = [72, 95, 81, 88, 64]\nprint('Podio:', '[95, 88, 81]')\nprint('Invertida:', '[64, 88, 81, 95, 72]')"],
    ["ej-m3-p13", "menu = ('cazuela',)\nprint('- cazuela')\nprint('- porotos')"],
    ["ej-m3-5-2", "boleta = [('pan', 1200)]\nprint('Pan: $1200')\nprint('Resumen: (7000,)')"],
    ["ej-m3-p14", "notas = [5.5, 6.5, 6.0, 6.0]\nprint('Total: 24.0')\nprint('Promedio: 6.0')"],
    ["ej-m3-p15", "destinos = ['valparaíso']\nprint('Destino: Valparaíso')\nprint('Total destinos: 3')"]
  ]) {
    const ex = exercises[id];
    assert.equal(runAst(cheat, ex.astChecks).every((x) => x.ok), false, `${id} debería rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debería aprobar solución`);
  }
});

test("Proyecto Integrador 1 (ej-m3-p1-1..3) rechaza salidas/totales precalculados y aprueba soluciones", () => {
  for (const [id, cheat] of [
    ["ej-m3-p1-1", 'gastos = [("feria", 4200)]\nprint("[1] Feria: $4200")\nprint("Total gastado: $10900")'],
    ["ej-m3-p1-2", 'gastos = [("feria", 4200)]\nprint("Total: $18000 | Promedio: $3000.0")\nprint("[5400, 4200, 3600]")'],
    ["ej-m3-p1-3", 'montos_base = [3000]\npresupuesto = (15000, 10000)\nprint("Base intacta: 5 registros")\nprint("16500")\nprint("-1500")']
  ]) {
    const ex = exercises[id];
    assert.equal(runAst(cheat, ex.astChecks).every((x) => x.ok), false, `${id} debería rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debería aprobar solución`);
  }
});

console.log(`\n✅ Total actualizado M3 + Proyecto 1: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M4 forbidTrivialIf y requireIfUsesVars rechazan if True:, if 1 == 1:, rama muerta y condicional sin variable", () => {
  const ex = exercises["ej-m4-p4"];
  // Trampa 1: print directo sin condicional
  assert.equal(runAst('nota = 4.0\nprint("Aprobado")', ex.astChecks).every((x) => x.ok), false);
  // Trampa 2: if True:
  assert.equal(runAst('nota = 4.0\nif True:\n    print("Aprobado")', ex.astChecks).every((x) => x.ok), false);
  // Trampa 3: if 1 == 1:
  assert.equal(runAst('nota = 4.0\nif 1 == 1:\n    print("Aprobado")', ex.astChecks).every((x) => x.ok), false);
  // Trampa 4: condicional que no usa la variable nota
  assert.equal(runAst('nota = 4.0\notra = 5\nif otra > 0:\n    print("Aprobado")', ex.astChecks).every((x) => x.ok), false);
  // Trampa 5: rama muerta con pass
  assert.equal(runAst('nota = 4.0\nif nota >= 4.0:\n    pass\nprint("Aprobado")', ex.astChecks).every((x) => x.ok), false);
  // Solución oficial pasa
  assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true);
});

test("M4 todos los ejercicios (ej-m4-1-1..2 y ej-m4-p1..13) rechazan trampas y aprueban soluciones", () => {
  const m4Ids = [
    "ej-m4-1-1", "ej-m4-1-2",
    "ej-m4-p1", "ej-m4-p2", "ej-m4-p3", "ej-m4-p4", "ej-m4-p5",
    "ej-m4-p6", "ej-m4-p7", "ej-m4-p8", "ej-m4-p9", "ej-m4-p10",
    "ej-m4-p11", "ej-m4-p12", "ej-m4-p13"
  ];
  for (const id of m4Ids) {
    const ex = exercises[id];
    assert.equal(runAst('if True:\n    print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar if True:`);
    assert.equal(runAst('if 1 == 1:\n    print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar if 1 == 1:`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M4: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M5 ej-m5-1-1, ej-m5-1-2, ej-m5-p1 a ej-m5-p11 rechazan salidas hardcodeadas y aprueban soluciones", () => {
  for (const [id, cheat] of [
    ["ej-m5-1-1", 'producto = {"nombre": "Palta Hass", "precio": 3800}\nprint("Palta Hass: $3800")'],
    ["ej-m5-1-2", 'precios = {"palta": 3800}\nbuscado = "palta"\nif True:\n    print("Precio: $3800")'],
    ["ej-m5-p1", 'ficha = {"nombre": "Camila"}\nprint("Camila - Descuento: $0")'],
    ["ej-m5-p2", 'stock = {"pan": 15, "queso": 4}\nprint("Pan: 15 | Claves: 2")'],
    ["ej-m5-p3", 'config = {"tema": "oscuro", "idioma": "es"}\nprint("Tema: oscuro | Idioma: es | Base intacta: claro")'],
    ["ej-m5-p4", 'glosario = {"a": "1"}\nif True:\n    print("a: 1")'],
    ["ej-m5-p5", 'sedes = {"A": "Valparaíso"}\nprint(["Valparaíso"])\nprint("Equipos: 1")'],
    ["ej-m5-p6", 'cuentas = {"camila": "ok"}\nprint(["camila"])'],
    ["ej-m5-p7", 'puestos = [{"nombre": "A", "ventas": 20500}]\nprint("Total feria: $20500")'],
    ["ej-m5-p8", 'pasillos = {"frutas": ["palta"]}\nprint("frutas: 1 productos")'],
    ["ej-m5-p9", 'pasajeros = {"camila": {"comuna": "Valparaíso"}}\nprint("Comuna: Valparaíso")'],
    ["ej-m5-p10", 'por_comuna = {"Valparaíso": ["Ana"]}\nprint("Valparaíso: [\'Ana\']")'],
    ["ej-m5-p11", 'tabla = {"Playa Ancha": 24}\nprint("Playa Ancha: 24 pts")']
  ]) {
    const ex = exercises[id];
    assert.equal(runAst(cheat, ex.astChecks).every((x) => x.ok), false, `${id} debería rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debería aprobar solución`);
  }
});

test("M5 ej-m5-p12 rechaza alias/copia superficial y False hardcodeado, y aprueba deepcopy()", () => {
  const ex = exercises["ej-m5-p12"];
  const cheatAlias = 'import copy\noriginal = {"cliente": "Camila", "compras": ["pan"]}\nclon = original\nprint("Mismo objeto: False")\nprint("Misma lista interna: False")\nprint(original["compras"])';
  const cheatShallow = 'import copy\noriginal = {"cliente": "Camila", "compras": ["pan"]}\nclon = original.copy()\nclon["compras"].append("palta")\nprint(f"Mismo objeto: {clon is original}")\nprint(f"Misma lista interna: {clon["compras"] is original["compras"]}")\nprint(f"Original intacto: {original["compras"]}")';
  assert.equal(runAst(cheatAlias, ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(cheatShallow, ex.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true);
});

console.log(`\n✅ Total actualizado M5: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M6 requireInputUsed y forbidInfiniteWhileTrue rechazan trampas específicas con el analizador real", () => {
  const ex1 = exercises["ej-m6-p1"];
  // Trampa 1: print directo sin input()
  assert.equal(runAst('print("Preparando tu empanada de pino.")', ex1.astChecks).every((x) => x.ok), false);
  // Trampa 2: input() desnudo sin usar el valor
  assert.equal(runAst('input("Sabor: ")\nprint("Preparando tu empanada de pino.")', ex1.astChecks).every((x) => x.ok), false);
  // Trampa 3: variable asignada desde input() pero nunca usada
  assert.equal(runAst('sabor = input("Sabor: ")\nprint("Preparando tu empanada de pino.")', ex1.astChecks).every((x) => x.ok), false);
  // Solución oficial pasa
  assert.equal(runAst(ex1.solution, ex1.astChecks).every((x) => x.ok), true);

  // Trampa 4: conversión int() omitida en ej-m6-p2
  const ex2 = exercises["ej-m6-p2"];
  assert.equal(runAst('personas = input("Personas: ")\nif personas > "8":\n    print("Deberán esperar por una mesa grande.")', ex2.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex2.solution, ex2.astChecks).every((x) => x.ok), true);

  // Trampa 5: while True sin break en ej-m6-p5 y ej-m6-p2-2
  const ex5 = exercises["ej-m6-p5"];
  assert.equal(runAst('while True:\n    edad = int(input("Edad: "))\n    if edad < 3:\n        print("Gratis ($0)")\n    elif edad <= 12:\n        print("Entrada: $3000")\n    else:\n        print("Entrada: $5000")', ex5.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex5.solution, ex5.astChecks).every((x) => x.ok), true);
});

test("M6 (ej-m6-p1..10) y Proyecto Integrador 2 (ej-m6-p2-1..3) rechazan trampas y aprueban soluciones", () => {
  const m6Ids = [
    "ej-m6-p1", "ej-m6-p2", "ej-m6-p3", "ej-m6-p4", "ej-m6-p5",
    "ej-m6-p6", "ej-m6-p7", "ej-m6-p8", "ej-m6-p9", "ej-m6-p10",
    "ej-m6-p2-1", "ej-m6-p2-2", "ej-m6-p2-3"
  ];
  for (const id of m6Ids) {
    const ex = exercises[id];
    assert.equal(runAst('print("salida inventada")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar salida hardcodeada`);
    assert.equal(runAst('while True:\n    pass', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar while True sin salida`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M6 + Proyecto 2: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M7 trampas de funciones con el analizador real (print sin return, return fijo, param ignorado, no llamada, default mutable)", () => {
  // 1. Función que imprime en vez de devolver (requireReturn)
  const ex6 = exercises["ej-m7-p6"];
  assert.equal(runAst('def ciudad_pais(ciudad, pais):\n    print(f"{ciudad}, {pais}")', ex6.astChecks).every((x) => x.ok), false);
  // 2. return de un valor fijo constante (forbidConstReturn)
  assert.equal(runAst('def ciudad_pais(ciudad, pais):\n    _ = (ciudad, pais)\n    return "Santiago, Chile"', ex6.astChecks).every((x) => x.ok), false);
  // 3. Parámetros ignorados (requireParamsUsed)
  assert.equal(runAst('def ciudad_pais(ciudad, pais):\n    return ciudad.title()', ex6.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex6.solution, ex6.astChecks).every((x) => x.ok), true);

  // 4. Función definida pero nunca llamada (requireDefCalled)
  const ex2 = exercises["ej-m7-p2"];
  assert.equal(runAst('def libro_favorito(titulo):\n    print(titulo)', ex2.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex2.solution, ex2.astChecks).every((x) => x.ok), true);

  // 5. Valor por defecto mutable def f(x, lista=[]) (forbidMutableDefaults)
  const ex8 = exercises["ej-m7-p8"];
  assert.equal(runAst('def crear_album(artista, titulo, canciones=[]):\n    return {"artista": artista, "titulo": titulo, "canciones": canciones}', ex8.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex8.solution, ex8.astChecks).every((x) => x.ok), true);
});

test("M7 todos los ejercicios (ej-m7-p1..17 y ej-m7-7-2) rechazan trampas y aprueban soluciones", () => {
  const m7Ids = [
    "ej-m7-p1", "ej-m7-p2", "ej-m7-p3", "ej-m7-p4", "ej-m7-p5",
    "ej-m7-p6", "ej-m7-p7", "ej-m7-p8", "ej-m7-p9", "ej-m7-p10",
    "ej-m7-p11", "ej-m7-p12", "ej-m7-p13", "ej-m7-p14", "ej-m7-p15",
    "ej-m7-p16", "ej-m7-p17", "ej-m7-7-2"
  ];
  for (const id of m7Ids) {
    const ex = exercises[id];
    const sol = ex.solutionFiles ? ex.solutionFiles[ex.mainFile || "main.py"] : ex.solution;
    assert.equal(runAst('print("trampa sin def")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar salida sin def`);
    assert.equal(runAst(sol, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M7: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M8 trampas de POO con el analizador real (sin class, sin super, default mutable, print en vez de return)", () => {
  // 1. Salida escrita a mano sin class
  const ex1 = exercises["ej-m8-p1"];
  assert.equal(runAst('print("La Picada sirve cocina chilena.")', ex1.astChecks).every((x) => x.ok), false);
  // 2. Clase con return constante hardcodeado
  assert.equal(runAst('class Restaurante:\n    def __init__(self, n, c):\n        self.n = n\n    def describir(self):\n        return "fijo"\n    def abrir(self):\n        return "abierto"', ex1.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex1.solution, ex1.astChecks).every((x) => x.ok), true);

  // 3. Subclase sin super() o con default mutable en ej-m8-p6
  const ex6 = exercises["ej-m8-p6"];
  assert.equal(runAst('class Restaurante:\n    pass\nclass Heladeria(Restaurante):\n    def __init__(self, nombre, sabores=[]):\n        self.nombre = nombre\n        self.sabores = sabores', ex6.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex6.solution, ex6.astChecks).every((x) => x.ok), true);

  // 4. Composición omitida en ej-m8-p8
  const ex8 = exercises["ej-m8-p8"];
  assert.equal(runAst('class Privilegios:\n    pass\nclass Admin:\n    def __init__(self, nombre):\n        self.nombre = nombre', ex8.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex8.solution, ex8.astChecks).every((x) => x.ok), true);
});

test("M8 todos los ejercicios (ej-m8-p1..15 y ej-m8-6-1..2) rechazan trampas y aprueban soluciones", () => {
  const m8Ids = [
    "ej-m8-p1", "ej-m8-p2", "ej-m8-p3", "ej-m8-p4", "ej-m8-p5",
    "ej-m8-p6", "ej-m8-p7", "ej-m8-p8", "ej-m8-p9", "ej-m8-p10",
    "ej-m8-p11", "ej-m8-p12", "ej-m8-p13", "ej-m8-p14", "ej-m8-p15",
    "ej-m8-6-1", "ej-m8-6-2"
  ];
  for (const id of m8Ids) {
    const ex = exercises[id];
    const sol = ex.solutionFiles ? ex.solutionFiles[ex.mainFile || "main.py"] : ex.solution;
    assert.equal(runAst('print("salida inventada")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(sol, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M8: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M10 trampas de testing con el analizador real (pass vacío, assertTrue(True), caso repetido, sin llamar función)", () => {
  const ex = exercises["ej-m10-1-3"];
  // 1. Prueba vacía con pass
  assert.equal(runAst('import unittest\nfrom descuentos import aplicar_descuento\nclass T(unittest.TestCase):\n    def test_a(self):\n        pass\n    def test_b(self):\n        pass', ex.astChecks).every((x) => x.ok), false);
  // 2. assertTrue(True) trivial
  assert.equal(runAst('import unittest\nfrom descuentos import aplicar_descuento\nclass T(unittest.TestCase):\n    def test_a(self):\n        self.assertTrue(True)\n    def test_b(self):\n        self.assertEqual(aplicar_descuento(100, 10), 90)', ex.astChecks).every((x) => x.ok), false);
  // 3. Único caso repetido idénticamente
  assert.equal(runAst('import unittest\nfrom descuentos import aplicar_descuento\nclass T(unittest.TestCase):\n    def test_a(self):\n        self.assertEqual(aplicar_descuento(1000, 10), 900)\n    def test_b(self):\n        self.assertEqual(aplicar_descuento(1000, 10), 900)', ex.astChecks).every((x) => x.ok), false);
  // 4. Prueba que no llama a la función objetivo
  assert.equal(runAst('import unittest\nfrom descuentos import aplicar_descuento\nclass T(unittest.TestCase):\n    def test_a(self):\n        x = 900\n        self.assertEqual(x, 900)\n    def test_b(self):\n        y = 500\n        self.assertEqual(y, 500)', ex.astChecks).every((x) => x.ok), false);
  // Solución oficial pasa
  assert.equal(runAst(ex.solutionFiles[ex.mainFile], ex.astChecks).every((x) => x.ok), true);
});

test("M10 todos los ejercicios (ej-m10-p1..3 y ej-m10-*) rechazan trampas y aprueban soluciones", () => {
  const m10Ids = [
    "ej-m10-p1", "ej-m10-p2", "ej-m10-1-3",
    "ej-m10-p3", "ej-m10-2-2", "ej-m10-2-3",
    "ej-m10-3-1", "ej-m10-3-2", "ej-m10-3-3"
  ];
  for (const id of m10Ids) {
    const ex = exercises[id];
    const sol = ex.solutionFiles[ex.mainFile];
    assert.equal(runAst('print("OK")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar print OK`);
    assert.equal(runAst(sol, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M10: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M12 trampas de funciones avanzadas con el analizador real (sin lambda, sin nonlocal, sin decorador, sin yield)", () => {
  // 1. Sin lambda en ej-e12-2
  const ex2 = exercises["ej-e12-2"];
  assert.equal(runAst('def ordenar_por_precio(p, d=False):\n    return p', ex2.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex2.solution, ex2.astChecks).every((x) => x.ok), true);

  // 2. Sin nonlocal en ej-e12-4
  const ex4 = exercises["ej-e12-4"];
  assert.equal(runAst('def crear_contador(inicio=0, paso=1):\n    return lambda: 1', ex4.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex4.solution, ex4.astChecks).every((x) => x.ok), true);

  // 3. Sin decorador en ej-e12-5
  const ex5 = exercises["ej-e12-5"];
  assert.equal(runAst('def en_mayusculas(fn):\n    return fn\ndef saludar(n):\n    return n.upper()', ex5.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex5.solution, ex5.astChecks).every((x) => x.ok), true);

  // 4. Sin yield (devolviendo lista) en ej-e12-8 y ej-m12-p4-3
  const ex8 = exercises["ej-e12-8"];
  assert.equal(runAst('def cuenta_regresiva(n):\n    return list(range(n, -1, -1))', ex8.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex8.solution, ex8.astChecks).every((x) => x.ok), true);
});

test("M12 (ej-e12-1..11) y Proyecto Integrador 4 (ej-m12-p4-1..3) rechazan trampas y aprueban soluciones", () => {
  const m12Ids = [
    "ej-e12-1", "ej-e12-2", "ej-e12-3", "ej-e12-4", "ej-e12-5",
    "ej-e12-6", "ej-e12-7", "ej-e12-8", "ej-e12-9", "ej-e12-10", "ej-e12-11",
    "ej-m12-p4-1", "ej-m12-p4-2", "ej-m12-p4-3"
  ];
  for (const id of m12Ids) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M12 + Proyecto 4: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M11 forma larga vs forma pythónica con el analizador real (enumerate/zip, comprensiones, set, any/all, *, match, :=)", () => {
  // 1. Forma larga con range(len(...)) rechazada en ej-e11-1
  const ex1 = exercises["ej-e11-1"];
  assert.equal(runAst('def formatear_podio(corredores, tiempos):\n    res = []\n    for i in range(len(corredores)):\n        res.append(f"{i+1}. {corredores[i]} - {tiempos[i]} min")\n    return res', ex1.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex1.solution, ex1.astChecks).every((x) => x.ok), true);

  // 2. Bucle for + append() rechazado en ej-e11-3 (exige ListComp)
  const ex3 = exercises["ej-e11-3"];
  assert.equal(runAst('def precios_con_descuento(precios, minimo):\n    out = []\n    for p in precios:\n        if p >= minimo:\n            out.append(int(p * 0.9))\n    return out', ex3.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex3.solution, ex3.astChecks).every((x) => x.ok), true);

  // 3. Bucle for construyendo dict rechazado en ej-e11-4 (exige DictComp)
  const ex4 = exercises["ej-e11-4"];
  assert.equal(runAst('def invertir_catalogo(catalogo):\n    inv = {}\n    for k, v in catalogo.items():\n        inv[v] = k\n    return inv', ex4.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex4.solution, ex4.astChecks).every((x) => x.ok), true);

  // 4. Bucle manual sin set rechazado en ej-e11-5 (exige set)
  const ex5 = exercises["ej-e11-5"];
  assert.equal(runAst('def comparar_clubes(norte, sur):\n    c = [x for x in norte if x in sur]\n    e = [x for x in norte if x not in sur]\n    return sorted(c), sorted(e)', ex5.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex5.solution, ex5.astChecks).every((x) => x.ok), true);

  // 5. Banderas manuales sin any/all/genexp rechazadas en ej-e11-6
  const ex6 = exercises["ej-e11-6"];
  assert.equal(runAst('def validar_estacion(lecturas):\n    if not lecturas:\n        return False\n    alerta = False\n    for t in lecturas:\n        if t < -10 or t > 50:\n            return False\n        if t >= 30:\n            alerta = True\n    return alerta', ex6.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex6.solution, ex6.astChecks).every((x) => x.ok), true);

  // 6. Rebanadas manuales sin * rechazadas en ej-e11-7 (exige Starred)
  const ex7 = exercises["ej-e11-7"];
  assert.equal(runAst('def resumir_lote(registro):\n    c, m, e = registro[0], registro[1:-1], registro[-1]\n    return {"cabecera": c, "promedio": 0.0, "estado": e}', ex7.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex7.solution, ex7.astChecks).every((x) => x.ok), true);

  // 7. Cadena if/elif rechazada en ej-e11-8 (exige match/case)
  const ex8 = exercises["ej-e11-8"];
  assert.equal(runAst('def despachar_terminal(cmd):\n    if cmd == ("salir",):\n        return "Cierre de turno"\n    return "Comando inválido"', ex8.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex8.solution, ex8.astChecks).every((x) => x.ok), true);

  // 8. match sin morsa := rechazado en ej-m11-4-2 (exige match + walrus)
  const ex9 = exercises["ej-m11-4-2"];
  assert.equal(runAst('def procesar_movimiento(evento):\n    match evento:\n        case {"tipo": "aviso", "texto": str(t)}:\n            return f"AVISO:{t.strip()}"\n        case _:\n            return "IGNORADO"', ex9.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex9.solution, ex9.astChecks).every((x) => x.ok), true);
});

test("M11 todos los ejercicios (ej-e11-1..8 y ej-m11-4-2) rechazan trampas y aprueban soluciones", () => {
  const m11Ids = [
    "ej-e11-1", "ej-e11-2", "ej-e11-3", "ej-e11-4",
    "ej-e11-5", "ej-e11-6", "ej-e11-7", "ej-e11-8", "ej-m11-4-2"
  ];
  for (const id of m11Ids) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M11: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M9 trampas de archivos, excepciones y JSON con el analizador real (sin with, sin try/except, sin except específico, sin json)", () => {
  // 1. Lectura sin with open en ej-m9-p1
  const ex1 = exercises["ej-m9-p1"];
  assert.equal(runAst('def contar_lineas_utiles(ruta):\n    f = open(ruta)\n    t = f.read()\n    f.close()\n    return 1, t', ex1.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex1.solution, ex1.astChecks).every((x) => x.ok), true);

  // 2. Suma sin try/except/else en ej-m9-p6
  const ex6 = exercises["ej-m9-p6"];
  assert.equal(runAst('def sumar_seguro(a, b):\n    if a.isdigit() and b.isdigit():\n        return int(a) + int(b)\n    return "ERROR_VALOR"', ex6.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex6.solution, ex6.astChecks).every((x) => x.ok), true);

  // 3. except: desnudo sin FileNotFoundError en ej-m9-p9
  const ex9 = exercises["ej-m9-p9"];
  assert.equal(runAst('def leer_silencioso(rutas):\n    res = []\n    for r in rutas:\n        try:\n            with open(r) as f:\n                res.append(f.read().strip())\n        except:\n            pass\n    return res', ex9.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex9.solution, ex9.astChecks).every((x) => x.ok), true);

  // 4. Sin import json en ej-m9-p11 y ej-m9-p3-1
  const ex11 = exercises["ej-m9-p11"];
  assert.equal(runAst('def guardar_numero(numero, ruta):\n    with open(ruta, "w") as f:\n        f.write(str(numero))\ndef leer_numero(ruta):\n    with open(ruta) as f:\n        return int(f.read())', ex11.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex11.solution, ex11.astChecks).every((x) => x.ok), true);

  // 5. Proyecto 3 Etapa 2 sin clase BitacoraViaje rechazada
  const p3e2 = exercises["ej-m9-p3-2"];
  assert.equal(runAst('import json\ndef cargar_gastos(r):\n    return []\ndef guardar_gastos(r, g):\n    pass', p3e2.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(p3e2.solution, p3e2.astChecks).every((x) => x.ok), true);
});

test("M9 (ej-m9-p1..13) y Proyecto Integrador 3 (ej-m9-p3-1..3) rechazan trampas y aprueban soluciones", () => {
  const m9Ids = [
    "ej-m9-p1", "ej-m9-p2", "ej-m9-p3", "ej-m9-p4", "ej-m9-p5",
    "ej-m9-p6", "ej-m9-p7", "ej-m9-p8", "ej-m9-p9", "ej-m9-p10",
    "ej-m9-p11", "ej-m9-p12", "ej-m9-p13",
    "ej-m9-p3-1", "ej-m9-p3-2", "ej-m9-p3-3"
  ];
  for (const id of m9Ids) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M9 + Proyecto 3: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M13 trampas de POO avanzada con el analizador real (__eq__ constante, __lt__ sin params, property sin setter, sin super, dataclass manual, sin __slots__)", () => {
  // 1. __eq__ que siempre devuelve True y __lt__ sin usar parámetros en ej-m13-1-2
  const ex12 = exercises["ej-m13-1-2"];
  assert.equal(runAst('class Boleta:\n    def __init__(self, f, t):\n        self.f = f\n    def __repr__(self):\n        return "B"\n    def __str__(self):\n        return "B"\n    def __eq__(self, otro):\n        return True\n    def __lt__(self, otro):\n        return False', ex12.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex12.solution, ex12.astChecks).every((x) => x.ok), true);

  // 2. @property sin validación/raise en ej-e13-3
  const ex3 = exercises["ej-e13-3"];
  assert.equal(runAst('class Temperatura:\n    def __init__(self, c):\n        self._c = c\n    @property\n    def celsius(self):\n        return self._c', ex3.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex3.solution, ex3.astChecks).every((x) => x.ok), true);

  // 3. Herencia declarada sin super() en ej-m13-4-2
  const ex42 = exercises["ej-m13-4-2"];
  assert.equal(runAst('class AuditoriaMixin:\n    def registrar_evento(self, m):\n        pass\nclass CajaBase:\n    def depositar(self, m):\n        pass\nclass CajaAuditada(AuditoriaMixin, CajaBase):\n    def depositar(self, m):\n        self.saldo = m', ex42.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex42.solution, ex42.astChecks).every((x) => x.ok), true);

  // 4. dataclass simulado a mano sin @dataclass en ej-e13-7
  const ex7 = exercises["ej-e13-7"];
  assert.equal(runAst('class ProductoFeria:\n    def __init__(self, n, p, c=1):\n        self.n, self.p, self.c = n, p, c\n    def subtotal(self):\n        return self.p * self.c\nclass InventarioFeria:\n    def __init__(self, productos=None):\n        self.productos = productos or []\n    def total(self):\n        return sum(p.subtotal() for p in self.productos)', ex7.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex7.solution, ex7.astChecks).every((x) => x.ok), true);

  // 5. __slots__ ignorado en ej-m13-6-2
  const ex62 = exercises["ej-m13-6-2"];
  assert.equal(runAst('from dataclasses import dataclass\nclass RegistroCompacto:\n    def __init__(self, codigo, valor):\n        self.codigo = codigo\n        self.valor = valor\n@dataclass(frozen=True)\nclass Comprobante:\n    folio: int\n    monto: int\n    def __post_init__(self):\n        if self.monto <= 0:\n            raise ValueError("x")', ex62.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex62.solution, ex62.astChecks).every((x) => x.ok), true);

  // 6. Método que imprime en vez de devolver en ej-e13-5
  const ex5 = exercises["ej-e13-5"];
  assert.equal(runAst('class Perro:\n    def hablar(self):\n        print("Guau")\nclass Gato:\n    def hablar(self):\n        print("Miau")\ndef coro(animales):\n    for a in animales:\n        a.hablar()', ex5.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex5.solution, ex5.astChecks).every((x) => x.ok), true);
});

test("M13 (ej-e13-1..7, ej-m13-*) y Mini Banco v1 (ej-m13-mb-1..3) rechazan trampas y aprueban soluciones", () => {
  const m13Ids = [
    "ej-e13-1", "ej-m13-1-2", "ej-e13-2", "ej-m13-2-2",
    "ej-e13-3", "ej-e13-4", "ej-e13-5", "ej-m13-4-2",
    "ej-e13-6", "ej-m13-5-2", "ej-e13-7", "ej-m13-6-2",
    "ej-m13-mb-1", "ej-m13-mb-2", "ej-m13-mb-3"
  ];
  for (const id of m13Ids) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M13 + Mini Banco v1: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M14 trampas de excepciones, contextos, logging, CSV, JSON y datetime con el analizador real", () => {
  // 1. except: desnudo / except Exception: pass rechazado en ej-m14-1-2
  const ex12 = exercises["ej-m14-1-2"];
  assert.equal(runAst('def procesar_lote_pagos(entradas):\n    v = []\n    for x in entradas:\n        try:\n            v.append(int(x))\n        except Exception:\n            pass\n    return v, 0', ex12.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex12.solution, ex12.astChecks).every((x) => x.ok), true);

  // 2. Archivo CSV abierto sin with rechazado en ej-e14-6
  const ex6 = exercises["ej-e14-6"];
  assert.equal(runAst('import csv\ndef guardar_ventas_csv(r, v):\n    f = open(r, "w")\n    f.close()\ndef total_ventas_csv(r):\n    try:\n        f = open(r)\n        return 0\n    except FileNotFoundError:\n        return 0', ex6.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex6.solution, ex6.astChecks).every((x) => x.ok), true);

  // 3. print() en vez de logging rechazado en ej-e14-5
  const ex5 = exercises["ej-e14-5"];
  assert.equal(runAst('def auditar_montos(montos):\n    out = []\n    for m in montos:\n        print(f"INFO:OK:{m}")\n        out.append(f"INFO:OK:{m}")\n    return out', ex5.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex5.solution, ex5.astChecks).every((x) => x.ok), true);

  // 4. JSON construido como string a mano sin import json/raise rechazado en ej-m14-6-2
  const ex62 = exercises["ej-m14-6-2"];
  assert.equal(runAst('def serializar_evento(obj):\n    return str(obj)\ndef exportar_evento_json(evento):\n    return "{\"tipo\": \"pago\"}"', ex62.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex62.solution, ex62.astChecks).every((x) => x.ok), true);

  // 5. Fecha escrita como literal sin datetime rechazada en ej-e14-7
  const ex7 = exercises["ej-e14-7"];
  assert.equal(runAst('def dias_y_vencimiento(a, b, p):\n    return (33, "2026-11-27")', ex7.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex7.solution, ex7.astChecks).every((x) => x.ok), true);

  // 6. @contextmanager sin finally rechazado en ej-e14-3
  const ex3 = exercises["ej-e14-3"];
  assert.equal(runAst('from contextlib import contextmanager\n@contextmanager\ndef sesion_auditoria(registro, nombre):\n    registro.append(f"INICIO:{nombre}")\n    yield nombre.upper()\n    registro.append(f"FIN:{nombre}")', ex3.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex3.solution, ex3.astChecks).every((x) => x.ok), true);
});

test("M14 (ej-e14-1..7, ej-m14-*) y Mini Banco v2 (ej-m14-mb-1..3) rechazan trampas y aprueban soluciones", () => {
  const m14Ids = [
    "ej-m14-1-1", "ej-m14-1-2", "ej-e14-1", "ej-e14-2",
    "ej-e14-3", "ej-e14-4", "ej-e14-5", "ej-m14-4-2",
    "ej-e14-6", "ej-m14-5-2", "ej-e14-7", "ej-m14-6-2",
    "ej-m14-mb-1", "ej-m14-mb-2", "ej-m14-mb-3"
  ];
  for (const id of m14Ids) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M14 + Mini Banco v2: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M15 trampas de herramientas profesionales con el analizador real (sin tomllib, sin sys.settrace, sin typing/inspect, prueba vacía/assert True, sin fnmatch)", () => {
  // 1. TOML escrito/parseado a mano sin tomllib rechazado en ej-m15-2-1
  const ex21 = exercises["ej-m15-2-1"];
  assert.equal(runAst('def leer_metadatos_pyproject(toml_texto):\n    return {"name": "feria", "version": "1.2.0", "dev": []}', ex21.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex21.solution, ex21.astChecks).every((x) => x.ok), true);

  // 2. Depuración con print en vez de sys.settrace rechazada en ej-e15-4
  const ex4 = exercises["ej-e15-4"];
  assert.equal(runAst('def contar_llamadas(fn, argumentos):\n    res = [fn(a) for a in argumentos]\n    print(len(res))\n    return res, len(res)', ex4.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex4.solution, ex4.astChecks).every((x) => x.ok), true);

  // 3. Prueba vacía con pass o assert True rechazada en ej-e15-7 y ej-m15-mb-3
  const ex7 = exercises["ej-e15-7"];
  assert.equal(runAst('from descuentos import aplicar_descuento\ndef test_a():\n    pass\ndef test_b():\n    assert True\ndef test_c():\n    aplicar_descuento(100, 10)', ex7.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex7.solutionFiles[ex7.mainFile], ex7.astChecks).every((x) => x.ok), true);

  const mb3 = exercises["ej-m15-mb-3"];
  assert.equal(runAst('def crear_banco(): return None\ndef test_a():\n    assert True\ndef test_b():\n    assert True\ndef test_c():\n    assert True', mb3.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(mb3.solutionFiles[mb3.mainFile], mb3.astChecks).every((x) => x.ok), true);

  // 4. .gitignore sin fnmatch rechazado en ej-e15-11
  const ex11 = exercises["ej-e15-11"];
  assert.equal(runAst('def filtrar_gitignore(rutas, patrones):\n    return rutas, []', ex11.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex11.solution, ex11.astChecks).every((x) => x.ok), true);
});

test("M15 (ej-e15-1..12, ej-m15-2-*) y Mini Banco v3 (ej-m15-mb-1..3) rechazan trampas y aprueban soluciones", () => {
  const m15Ids = [
    "ej-e15-1", "ej-e15-2", "ej-m15-2-1", "ej-m15-2-2",
    "ej-e15-3", "ej-e15-4", "ej-e15-5", "ej-e15-6",
    "ej-e15-7", "ej-e15-8", "ej-e15-9", "ej-e15-10", "ej-e15-11", "ej-e15-12",
    "ej-m15-mb-1", "ej-m15-mb-2", "ej-m15-mb-3"
  ];
  for (const id of m15Ids) {
    const ex = exercises[id];
    const sol = ex.solution || ex.solutionFiles[ex.mainFile];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(sol, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M15 + Mini Banco v3: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M16 anti-trampa específico: sorted/bisect/deque/lru_cache rechazados", () => {
  // 1. sorted() / .sort() rechazados en Insertion Sort y Merge Sort
  const ex8 = exercises["ej-e16-8"];
  assert.equal(runAst('def ordenar_insercion(lista):\n    for _ in [1]:\n        while False: pass\n    return sorted(lista)', ex8.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex8.solution, ex8.astChecks).every((x) => x.ok), true);

  const ex9 = exercises["ej-e16-9"];
  assert.equal(runAst('def merge_sort(lista):\n    if False: merge_sort([])\n    return sorted(lista)', ex9.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex9.solution, ex9.astChecks).every((x) => x.ok), true);

  // 2. bisect rechazado en búsqueda binaria (ej-e16-7 y ej-m16-mb-1)
  const ex7 = exercises["ej-e16-7"];
  assert.equal(runAst('import bisect\ndef busqueda_binaria(lista, objetivo):\n    while False: pass\n    return bisect.bisect_left(lista, objetivo)', ex7.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex7.solution, ex7.astChecks).every((x) => x.ok), true);

  const mb1 = exercises["ej-m16-mb-1"];
  assert.equal(runAst('from bisect import bisect_left\nclass IndiceCuentas: pass\ndef buscar_movimiento_binario(c, t):\n    if False: raise ValueError()\n    return bisect_left(c, t)', mb1.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(mb1.solution, mb1.astChecks).every((x) => x.ok), true);

  // 3. collections.deque rechazado en colas manuales (ej-e16-4 y ej-m16-mb-2)
  const ex4 = exercises["ej-e16-4"];
  assert.equal(runAst('from collections import deque\nclass NodoCola: pass\nclass ColaAtencion:\n    def __init__(self): self.q = deque()\n    def desencolar(self): raise IndexError()', ex4.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex4.solution, ex4.astChecks).every((x) => x.ok), true);

  const mb2 = exercises["ej-m16-mb-2"];
  assert.equal(runAst('import heapq\nfrom collections import deque\nclass ColaTransferencias:\n    def __init__(self): self.q = deque()\ndef top_k_transferencias(t, k): return []', mb2.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(mb2.solution, mb2.astChecks).every((x) => x.ok), true);

  // 4. functools / lru_cache rechazados en DP manual (ej-e16-20 y ej-m16-7-2)
  const ex20 = exercises["ej-e16-20"];
  assert.equal(runAst('from functools import lru_cache\n@lru_cache(maxsize=None)\ndef formas_escalera(n):\n    if n < 0: raise ValueError()\n    return 1 if n <= 1 else formas_escalera(n-1) + formas_escalera(n-2)', ex20.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex20.solution, ex20.astChecks).every((x) => x.ok), true);

  const ex72 = exercises["ej-m16-7-2"];
  assert.equal(runAst('from functools import cache\n@cache\ndef cambio_minimo(monedas, monto):\n    for m in monedas: pass\n    return 0', ex72.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex72.solution, ex72.astChecks).every((x) => x.ok), true);
});

test("M16 (ej-e16-1..20, ej-m16-3-2, ej-m16-7-2) y Mini Banco v4 (ej-m16-mb-1..3) rechazan trampas y aprueban soluciones", () => {
  const m16Ids = [
    "ej-e16-1", "ej-e16-2", "ej-e16-3", "ej-e16-4", "ej-e16-5",
    "ej-e16-6", "ej-m16-3-2", "ej-e16-7", "ej-e16-8", "ej-e16-9", "ej-e16-10",
    "ej-e16-11", "ej-e16-12", "ej-e16-13", "ej-e16-14", "ej-e16-15", "ej-e16-16",
    "ej-e16-20", "ej-m16-7-2", "ej-e16-17", "ej-e16-18", "ej-e16-19",
    "ej-m16-mb-1", "ej-m16-mb-2", "ej-m16-mb-3"
  ];
  for (const id of m16Ids) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M16 + Mini Banco v4: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M17 anti-trampa específico: sin re, sin unicodedata, sin groupdict y sin función en re.sub rechazados", () => {
  // 1. str.split / in sin re rechazados en ej-e17-3 y ej-e17-4
  const ex3 = exercises["ej-e17-3"];
  assert.equal(runAst('def extraer_correos(texto):\n    return [w for w in texto.split() if "@" in w]', ex3.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex3.solution, ex3.astChecks).every((x) => x.ok), true);

  const ex4 = exercises["ej-e17-4"];
  assert.equal(runAst('def es_telefono_valido(texto):\n    return texto.startswith("+56")', ex4.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex4.solution, ex4.astChecks).every((x) => x.ok), true);

  // 2. Normalización omitida rechazada en ej-e17-2 y ej-m17-1-2
  const ex2 = exercises["ej-e17-2"];
  assert.equal(runAst('def normalizar_sin_tildes(texto):\n    return texto.lower().replace("á", "a")', ex2.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex2.solution, ex2.astChecks).every((x) => x.ok), true);

  // 3. Sin groupdict (grupos sin nombre) rechazado en ej-e17-7 y ej-m17-mb-1
  const ex7 = exercises["ej-e17-7"];
  assert.equal(runAst('import re\ndef parsear_log(linea):\n    m = re.fullmatch(r"(.+) (.+) (.+)", linea)\n    return {"fecha": m.group(1)} if m else None', ex7.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex7.solution, ex7.astChecks).every((x) => x.ok), true);

  // 4. re.sub con cadena fija en vez de función rechazado en ej-m17-4-4
  const ex44 = exercises["ej-m17-4-4"];
  assert.equal(runAst('import re\ndef aplicar_reajuste(texto, porcentaje):\n    return re.sub(r"\\$\\d+", "$999", texto)', ex44.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex44.solution, ex44.astChecks).every((x) => x.ok), true);
});

test("M17 (ej-e17-1..8, ej-m17-*) y Mini Banco v5 (ej-m17-mb-1..3) rechazan trampas y aprueban soluciones", () => {
  const m17Ids = [
    "ej-e17-2", "ej-m17-1-2", "ej-e17-1", "ej-m17-2-2",
    "ej-e17-3", "ej-e17-4", "ej-m17-3-3",
    "ej-e17-5", "ej-e17-6", "ej-e17-7", "ej-m17-4-4",
    "ej-e17-8", "ej-m17-5-2",
    "ej-m17-mb-1", "ej-m17-mb-2", "ej-m17-mb-3"
  ];
  for (const id of m17Ids) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M17 + Mini Banco v5: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("M18 anti-trampa específico: time.sleep en asyncio, sin gather, sin Lock y sin wait_for/TimeoutError rechazados", () => {
  // 1. time.sleep en vez de asyncio.sleep rechazado en ej-e18-3 y ej-m18-4-2
  const ex3 = exercises["ej-e18-3"];
  assert.equal(runAst('import asyncio, time\nasync def consultar_sucursales(s):\n    time.sleep(0)\n    return await asyncio.gather()', ex3.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex3.solution, ex3.astChecks).every((x) => x.ok), true);

  // 2. Serie con await en vez de gather rechazado en ej-e18-3
  assert.equal(runAst('import asyncio\nasync def consultar_sucursales(s):\n    res = []\n    for x in s:\n        await asyncio.sleep(0)\n        res.append(f"OK:{x}")\n    return res', ex3.astChecks).every((x) => x.ok), false);

  // 3. Lock ausente en ejercicio de condición de carrera (ej-e18-1 y ej-m18-mb-1)
  const ex1 = exercises["ej-e18-1"];
  assert.equal(runAst('class CuentaProtegida:\n    def __init__(self, s=0): self._s = s\n    def depositar(self, m):\n        if m <= 0: raise ValueError()\n        self._s += m', ex1.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex1.solution, ex1.astChecks).every((x) => x.ok), true);

  const mb1 = exercises["ej-m18-mb-1"];
  assert.equal(runAst('def simular_carrera_y_lock(s, a): return (s, s + sum(a))', mb1.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(mb1.solution, mb1.astChecks).every((x) => x.ok), true);

  // 4. Sin wait_for o sin capturar TimeoutError rechazado en ej-e18-6
  const ex6 = exercises["ej-e18-6"];
  assert.equal(runAst('import asyncio\nasync def ejecutar_con_timeout(coro, l, r="TIMEOUT"): return await coro', ex6.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex6.solution, ex6.astChecks).every((x) => x.ok), true);
});

test("M18 (ej-e18-1..8, ej-m18-*) y Mini Banco v6 (ej-m18-mb-1..3) rechazan trampas y aprueban soluciones", () => {
  const m18Ids = [
    "ej-m18-1-1", "ej-m18-1-2", "ej-e18-1", "ej-m18-2-2",
    "ej-e18-2", "ej-m18-3-2", "ej-e18-3", "ej-m18-4-2",
    "ej-e18-4", "ej-e18-5", "ej-e18-6", "ej-e18-7", "ej-e18-8",
    "ej-m18-mb-1", "ej-m18-mb-2", "ej-m18-mb-3"
  ];
  for (const id of m18Ids) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado M18 + Mini Banco v6: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("MDB anti-trampa específico: sin sqlite3, orden en Python con sorted(), sin commit/with rechazados", () => {
  // 1. sorted() en Python cuando se exige ORDER BY en SQL (ej-mdb-2-1, ej-mdb-2-2, ej-mdb-4-2)
  const ex21 = exercises["ej-mdb-2-1"];
  assert.equal(runAst('def top_disponibles(con, p, l):\n    return sorted(con.execute("SELECT * FROM productos").fetchall())', ex21.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex21.solution, ex21.astChecks).every((x) => x.ok), true);

  // 2. Transacción sin with con: en ej-mdb-5-1 y ej-mdb-mb-3
  const ex51 = exercises["ej-mdb-5-1"];
  assert.equal(runAst('import sqlite3\ndef registrar_venta_atomica(con, p, c):\n    if c <= 0: raise ValueError()\n    try: return True\n    except sqlite3.IntegrityError: return False', ex51.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex51.solution, ex51.astChecks).every((x) => x.ok), true);

  const mb3 = exercises["ej-mdb-mb-3"];
  assert.equal(runAst('import sqlite3\nclass BancoSQLite:\n    def transferir(self, o, d, m):\n        if m <= 0: raise ValueError()', mb3.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(mb3.solution, mb3.astChecks).every((x) => x.ok), true);
});

test("MDB (ej-mdb-1..5) y Mini Banco v7 (ej-mdb-mb-1..3) rechazan trampas y aprueban soluciones", () => {
  const mdbIds = [
    "ej-mdb-1-1", "ej-mdb-1-2",
    "ej-mdb-2-1", "ej-mdb-2-2", "ej-mdb-2-3",
    "ej-mdb-3-1", "ej-mdb-3-2", "ej-mdb-3-3",
    "ej-mdb-4-1", "ej-mdb-4-2",
    "ej-mdb-5-1", "ej-mdb-5-2", "ej-mdb-5-3",
    "ej-mdb-mb-1", "ej-mdb-mb-2", "ej-mdb-mb-3"
  ];
  for (const id of mdbIds) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado MDB + Mini Banco v7: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("MAUTO anti-trampa específico: parseo manual con split(), sin sorted(), sin shutil/argparse rechazados", () => {
  // 1. split() en vez de argparse (ej-mauto-2-1)
  const ex21 = exercises["ej-mauto-2-1"];
  assert.equal(runAst('import argparse\ndef construir_parser():\n    return "a,b".split(",")', ex21.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex21.solution, ex21.astChecks).every((x) => x.ok), true);

  // 2. Sin sorted() en recorridos de archivos (ej-mauto-3-1, ej-mauto-3-2)
  const ex31 = exercises["ej-mauto-3-1"];
  assert.equal(runAst('from pathlib import Path\ndef listar_por_extension(c, e):\n    return [p.name for p in Path(c).rglob("*")]', ex31.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex31.solution, ex31.astChecks).every((x) => x.ok), true);

  // 3. Sin add_subparsers en Mini Banco v8 (ej-mauto-mb-1)
  const mb1 = exercises["ej-mauto-mb-1"];
  assert.equal(runAst('import argparse\ndef crear_parser_minibanco():\n    return argparse.ArgumentParser()', mb1.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(mb1.solution, mb1.astChecks).every((x) => x.ok), true);
});

test("MAUTO (ej-mauto-1..5) y Mini Banco v8 (ej-mauto-mb-1..3) rechazan trampas y aprueban soluciones", () => {
  const mautoIds = [
    "ej-mauto-1-1", "ej-mauto-1-2",
    "ej-mauto-2-1", "ej-mauto-2-2", "ej-mauto-2-3",
    "ej-mauto-3-1", "ej-mauto-3-2", "ej-mauto-3-3",
    "ej-mauto-4-1", "ej-mauto-4-2",
    "ej-mauto-5-1", "ej-mauto-5-2", "ej-mauto-5-3",
    "ej-mauto-mb-1", "ej-mauto-mb-2", "ej-mauto-mb-3"
  ];
  for (const id of mautoIds) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado MAUTO + Mini Banco v8: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("MWEB anti-trampa específico: URL/JSON concatenado, eval/exec, ruta fija sin split() rechazados", () => {
  // 1. Concatenar URL sin urlencode (ej-mweb-1-1)
  const ex11 = exercises["ej-mweb-1-1"];
  assert.equal(runAst('def construir_url_busqueda(b, t, c):\n    return b + "?q=" + t + "&cat=" + c', ex11.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex11.solution, ex11.astChecks).every((x) => x.ok), true);

  // 2. JSON armado a mano sin json.dumps (ej-mweb-2-1)
  const ex21 = exercises["ej-mweb-2-1"];
  assert.equal(runAst('def respuesta_json(e, d):\n    return {"estado": e, "cuerpo": "{}"}', ex21.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex21.solution, ex21.astChecks).every((x) => x.ok), true);

  // 3. Enrutamiento fijo sin split() (ej-mweb-4-1)
  const ex41 = exercises["ej-mweb-4-1"];
  assert.equal(runAst('def enrutar(m, r):\n    return ("listar", None) if r == "/productos" else (None, None)', ex41.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex41.solution, ex41.astChecks).every((x) => x.ok), true);

  // 4. Uso de eval/exec prohibido (ej-mweb-5-2 y ej-mweb-mb-3)
  const ex52 = exercises["ej-mweb-5-2"];
  assert.equal(runAst('import json, re\ndef procesar_entrada_segura(i, c):\n    return (200, eval(c))', ex52.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex52.solution, ex52.astChecks).every((x) => x.ok), true);
});

test("MWEB (ej-mweb-1..5) y Mini Banco v9 (ej-mweb-mb-1..3) rechazan trampas y aprueban soluciones", () => {
  const mwebIds = [
    "ej-mweb-1-1", "ej-mweb-1-2",
    "ej-mweb-2-1", "ej-mweb-2-2", "ej-mweb-2-3",
    "ej-mweb-3-1", "ej-mweb-3-2", "ej-mweb-3-3",
    "ej-mweb-4-1", "ej-mweb-4-2", "ej-mweb-4-3",
    "ej-mweb-5-1", "ej-mweb-5-2",
    "ej-mweb-mb-1", "ej-mweb-mb-2", "ej-mweb-mb-3"
  ];
  for (const id of mwebIds) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado MWEB + Mini Banco v9: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("MDATOS anti-trampa específico: split en vez de csv, float en vez de Decimal, groupby sin sorted, media sin statistics rechazados", () => {
  // 1. split() en vez de csv (ej-mdatos-1-1)
  const ex11 = exercises["ej-mdatos-1-1"];
  assert.equal(runAst('import csv, decimal, io\ndef sumar_ventas_csv(t):\n    return sum(float(l.split(",")[1]) for l in t.splitlines())', ex11.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex11.solution, ex11.astChecks).every((x) => x.ok), true);

  // 2. Sin statistics en resumir_serie (ej-mdatos-3-1)
  const ex31 = exercises["ej-mdatos-3-1"];
  assert.equal(runAst('def resumir_serie(v):\n    return {"media": sum(v)/len(v)}', ex31.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex31.solution, ex31.astChecks).every((x) => x.ok), true);

  // 3. groupby sin sorted() (ej-mdatos-4-1)
  const ex41 = exercises["ej-mdatos-4-1"];
  assert.equal(runAst('import itertools, operator\ndef sumar_por_categoria(f):\n    return [(k, list(g)) for k, g in itertools.groupby(f, key=operator.itemgetter(0))]', ex41.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(ex41.solution, ex41.astChecks).every((x) => x.ok), true);

  // 4. Sin DictReader/DictWriter/sorted en Mini Banco v10 (ej-mdatos-mb-3)
  const mb3 = exercises["ej-mdatos-mb-3"];
  assert.equal(runAst('import csv, decimal, statistics\ndef generar_reporte_minibanco(t, o):\n    return {"validas": 0}', mb3.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(mb3.solution, mb3.astChecks).every((x) => x.ok), true);
});

test("MDATOS (ej-mdatos-1..5) y Mini Banco v10 (ej-mdatos-mb-1..3) rechazan trampas y aprueban soluciones", () => {
  const mdatosIds = [
    "ej-mdatos-1-1", "ej-mdatos-1-2",
    "ej-mdatos-2-1", "ej-mdatos-2-2", "ej-mdatos-2-3",
    "ej-mdatos-3-1", "ej-mdatos-3-2", "ej-mdatos-3-3",
    "ej-mdatos-4-1", "ej-mdatos-4-2", "ej-mdatos-4-3",
    "ej-mdatos-5-1", "ej-mdatos-5-2",
    "ej-mdatos-mb-1", "ej-mdatos-mb-2", "ej-mdatos-mb-3"
  ];
  for (const id of mdatosIds) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado MDATOS + Mini Banco v10: ${passed}/${passed} pruebas unitarias de AST pasaron.`);

test("MPORTAFOLIO + MEXAM anti-trampa específico: split en CSV, eval/exec, index() lineal, sin yield, sin Lock rechazados", () => {
  const p1 = exercises["ej-mportafolio-1"];
  assert.equal(runAst('import csv, decimal\ndef cargar_catalogo_feria(t):\n    return {l.split(",")[0]: 1 for l in t.splitlines()}, 0, 0', p1.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(p1.solution, p1.astChecks).every((x) => x.ok), true);

  const p3 = exercises["ej-mportafolio-3"];
  assert.equal(runAst('import decimal, json, statistics\ndef manejar_feria(s, e):\n    return eval(s["cuerpo"])', p3.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(p3.solution, p3.astChecks).every((x) => x.ok), true);

  const a1 = exercises["ej-mexam-algoritmico-1"];
  assert.equal(runAst('def buscar_binaria(o, obj):\n    return o.index(obj)', a1.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(a1.solution, a1.astChecks).every((x) => x.ok), true);

  const e2 = exercises["ej-mexam-experto-2"];
  assert.equal(runAst('import asyncio\nasync def sumar_seguro(d):\n    return sum(d)', e2.astChecks).every((x) => x.ok), false);
  assert.equal(runAst(e2.solution, e2.astChecks).every((x) => x.ok), true);
});

test("MPORTAFOLIO (ej-mportafolio-1..3) y MEXAM (ej-mexam-*) rechazan trampas y aprueban soluciones", () => {
  const ids = [
    "ej-mportafolio-1", "ej-mportafolio-2", "ej-mportafolio-3",
    "ej-mexam-fundamentos-1", "ej-mexam-fundamentos-2",
    "ej-mexam-programador-1", "ej-mexam-programador-2",
    "ej-mexam-profesional-1", "ej-mexam-profesional-2",
    "ej-mexam-algoritmico-1", "ej-mexam-algoritmico-2",
    "ej-mexam-experto-1", "ej-mexam-experto-2"
  ];
  for (const id of ids) {
    const ex = exercises[id];
    assert.equal(runAst('print("trampa")', ex.astChecks).every((x) => x.ok), false, `${id} debe rechazar trampa`);
    assert.equal(runAst(ex.solution, ex.astChecks).every((x) => x.ok), true, `${id} debe aprobar solución oficial`);
  }
});

console.log(`\n✅ Total actualizado MPORTAFOLIO + MEXAM: ${passed}/${passed} pruebas unitarias de AST pasaron.`);
