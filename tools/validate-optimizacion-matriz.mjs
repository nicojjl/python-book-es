import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const matrixPath = path.join(ROOT, "docs/matriz-cobertura-optimizacion.json");
const mdPath = path.join(ROOT, "docs/MATRIZ_COBERTURA_OPTIMIZACION.md");

const data = JSON.parse(fs.readFileSync(matrixPath, "utf8"));
const md = fs.readFileSync(mdPath, "utf8");

assert.equal(data.schemaVersion, "1.0.0");
assert.equal(data.course.code, "INF30625");
assert.equal(data.course.weeks, 17);
assert.equal(data.weeklyRoute.length, 17, "La ruta debe tener exactamente 17 semanas");
assert.equal(data.assessments.controls.length, 7, "Deben existir exactamente 7 controles");
assert.equal(data.assessments.projects.length, 3, "Deben existir exactamente 3 proyectos");

const expectedUnits = Array.from({ length: 13 }, (_, i) => `O${i}`);
assert.deepEqual(data.units.map((u) => u.id), expectedUnits, "Deben existir las unidades O0–O12 en orden");

const allowedCategories = new Set(["repaso_previo", "oficial", "extension"]);
const classIds = new Set();
const officialRefsFromClasses = new Set();

for (const unit of data.units) {
  assert.ok(allowedCategories.has(unit.category), `Categoría inválida en ${unit.id}: ${unit.category}`);
  assert.ok(Array.isArray(unit.classes) && unit.classes.length >= 2, `Unidad ${unit.id} debe tener al menos 2 clases`);
  for (const cls of unit.classes) {
    assert.ok(!classIds.has(cls.id), `Clase duplicada: ${cls.id}`);
    classIds.add(cls.id);
    assert.ok(cls.objetivoVerificable && cls.objetivoVerificable.length > 15, `Falta objetivo verificable en ${cls.id}`);
    assert.ok(Array.isArray(cls.prerrequisitos) && cls.prerrequisitos.length >= 1, `Faltan prerrequisitos en ${cls.id}`);
    assert.ok(cls.ejercicioComprobacion && cls.ejercicioComprobacion.startsWith("ej-opt-"), `Ejercicio inválido en ${cls.id}`);
    assert.ok(cls.practica, `Falta práctica en ${cls.id}`);
    assert.ok(cls.evaluacion, `Falta evaluación en ${cls.id}`);
    for (const offId of cls.officialIds || []) {
      assert.equal(unit.category, "oficial", `Contenido oficial ${offId} solo debe vivir en unidades oficiales (${unit.id})`);
      officialRefsFromClasses.add(offId);
    }
  }
}

assert.equal(data.officialContents.length, 14, "Deben estar los 14 contenidos oficiales INF-O-01..INF-O-14");
for (const item of data.officialContents) {
  assert.ok(item.units.length >= 1 && item.classes.length >= 1, `Sin clase asignada para ${item.id}`);
  assert.ok(item.practices.length >= 1, `Sin práctica asignada para ${item.id}`);
  assert.ok(item.evaluations.length >= 1, `Sin evaluación asignada para ${item.id}`);
  assert.ok(officialRefsFromClasses.has(item.id), `${item.id} no está enlazado desde ninguna clase`);
  for (const cid of item.classes) {
    assert.ok(classIds.has(cid), `Clase inexistente ${cid} referenciada en ${item.id}`);
  }
  assert.ok(md.includes(item.id), `${item.id} debe aparecer en MATRIZ_COBERTURA_OPTIMIZACION.md`);
}

console.log(`✅ Matriz INF30625 v${data.schemaVersion} validada: ${data.officialContents.length}/14 contenidos oficiales, ${data.units.length} unidades (O0–O12), ${classIds.size} clases, 17 semanas, 7 controles y 3 proyectos.`);
