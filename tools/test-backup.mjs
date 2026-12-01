#!/usr/bin/env node
/**
 * Pruebas unitarias de la lógica de umbrales y recordatorio de respaldo (js/backup.js).
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { evaluateBackupPrompt, THIRTY_DAYS_MS } = require("../js/backup.js");

console.log("=== TESTS UNITARIOS: RESPALDO PROACTIVO DE PROGRESO ===");

// 1. Por debajo de 5 ejercicios: sin aviso
assert.equal(evaluateBackupPrompt({ solvedCount: 0 }), null);
assert.equal(evaluateBackupPrompt({ solvedCount: 4 }), null);
console.log("  ✅ Menos de 5 ejercicios resueltos no muestra aviso");

// 2. Umbral 5 ejercicios: muestra aviso y tras descartar no repite hasta 25
const p5 = evaluateBackupPrompt({ solvedCount: 5, dismissedThresholds: [] });
assert.equal(p5?.kind, "threshold");
assert.equal(p5?.threshold, 5);
assert.ok(!/localStorage/i.test(p5.message));

assert.equal(
  evaluateBackupPrompt({ solvedCount: 5, dismissedThresholds: [5] }),
  null
);
assert.equal(
  evaluateBackupPrompt({ solvedCount: 24, dismissedThresholds: [5] }),
  null
);
console.log("  ✅ Umbral 5 dispara aviso y al descartarse no vuelve hasta 25");

// 3. Umbrales 25 y 100
const p25 = evaluateBackupPrompt({ solvedCount: 25, dismissedThresholds: [5] });
assert.equal(p25?.kind, "threshold");
assert.equal(p25?.threshold, 25);

const p100 = evaluateBackupPrompt({ solvedCount: 100, dismissedThresholds: [5, 25] });
assert.equal(p100?.kind, "threshold");
assert.equal(p100?.threshold, 100);
assert.equal(
  evaluateBackupPrompt({ solvedCount: 150, dismissedThresholds: [5, 25, 100] }),
  null
);
console.log("  ✅ Umbrales 25 y 100 funcionan y respetan descartes");

// 4. Recordatorio > 30 días con progreso nuevo vs sin progreso nuevo
const now = 1_800_000_000_000;
const oldBackup = now - THIRTY_DAYS_MS - 1000;

assert.equal(
  evaluateBackupPrompt({
    solvedCount: 10,
    completedCount: 5,
    lastBackupAt: oldBackup,
    lastSolvedCount: 10,
    lastCompletedCount: 5,
    dismissedThresholds: [5],
    now,
  }),
  null,
  "Sin progreso nuevo no debe molestar"
);

const rem = evaluateBackupPrompt({
  solvedCount: 12,
  completedCount: 5,
  lastBackupAt: oldBackup,
  lastSolvedCount: 10,
  lastCompletedCount: 5,
  dismissedThresholds: [5],
  now,
});
assert.equal(rem?.kind, "reminder30d");

assert.equal(
  evaluateBackupPrompt({
    solvedCount: 12,
    completedCount: 5,
    lastBackupAt: oldBackup,
    lastSolvedCount: 10,
    lastCompletedCount: 5,
    dismissedThresholds: [5],
    dismissedReminderAt: now - 1000,
    now,
  }),
  null,
  "Tras descartar recordatorio no debe repetirse en cada visita"
);
console.log("  ✅ Recordatorio de 30 días solo aparece con progreso nuevo y respeta descarte");

console.log("\n✅ 4/4 pruebas unitarias de respaldo proactivo pasaron.");
