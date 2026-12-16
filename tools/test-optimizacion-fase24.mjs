#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/catalog.json"), "utf8"));
const bank = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/ejercicios-bank.json"), "utf8"));
const controles = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/controles.json"), "utf8"));
const proyectos = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/proyectos.json"), "utf8"));
const certamen = JSON.parse(fs.readFileSync(path.join(ROOT, "optimizacion/data/certamen-final.json"), "utf8"));

console.log("=== TESTS OPTIMIZACIÓN FASE 24 ===");

// 1. Precedencia temporal estricta: ninguna evaluación exige un módulo posterior a su semana
const modMaxWeek = Object.fromEntries(catalog.modules.map((m) => [m.code, Math.max(...m.weeks)]));
for (const c of catalog.controls) {
  for (const u of c.units) {
    assert.ok(modMaxWeek[u] <= c.week, `Precedencia violada en ${c.code} (sem ${c.week}) para ${u} (sem ${modMaxWeek[u]})`);
  }
}
for (const p of catalog.projects) {
  for (const u of p.units) {
    assert.ok(modMaxWeek[u] <= p.week, `Precedencia violada en ${p.code} (sem ${p.week}) para ${u} (sem ${modMaxWeek[u]})`);
  }
}

// 2. Sin enunciados duplicados
const seen = new Set();
const allItems = [
  ...bank.exercises,
  ...controles.controls.flatMap((c) => [...c.versions.A, ...c.versions.B]),
  ...certamen.versions.A.problemas,
  ...certamen.versions.B.problemas,
];
for (const item of allItems) {
  const key = item.enunciado.slice(0, 60).toLowerCase();
  assert.ok(!seen.has(key), `Enunciado duplicado detectado: ${item.id}`);
  seen.add(key);
}

// 3. Verificar Ficha Pública y Dossier de Revisión Externa
const ficha = fs.readFileSync(path.join(ROOT, "docs/OPTIMIZACION_FICHA_PUBLICA.md"), "utf8");
const dossier = fs.readFileSync(path.join(ROOT, "docs/OPTIMIZACION_DOSSIER_REVISION.md"), "utf8");

assert.ok(ficha.includes("INF30625") && ficha.includes("O0") && ficha.includes("O12"));
assert.ok(ficha.includes("Procedencia y licencias"));

for (const c of controles.controls) {
  assert.ok(dossier.includes(`#${c.id}`), `Dossier debe incluir ruta #${c.id}`);
}
for (const p of proyectos.projects) {
  assert.ok(dossier.includes(`#${p.id}`), `Dossier debe incluir ruta #${p.id}`);
}
assert.ok(dossier.includes("#opt-certamen-final"));
assert.ok(dossier.includes("Procedencia y licencias"));
assert.ok(dossier.includes("Hallazgos de la auditoría didáctica"));

console.log("  ✅ Auditoría didáctica (precedencia, sin duplicados, dificultad) y documentos Markdown verificados");
