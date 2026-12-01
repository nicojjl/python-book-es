import assert from "node:assert/strict";
import logic from "../js/pomodoro/logic.js";

console.log("=== TESTS UNITARIOS: LÓGICA PURA DEL POMODORO ===");

// 1. Config sanitization
const cfg = logic.sanitizeConfig({ focusMin: 50, breakMin: 999, rounds: 3, alarmSound: "invalida", volume: 80 });
assert.equal(cfg.focusMin, 50);
assert.equal(cfg.breakMin, 5, "Valor fuera de rango debe usar default");
assert.equal(cfg.rounds, 3);
assert.equal(cfg.alarmSound, "campana");
assert.equal(cfg.volume, 80);
console.log("  ✅ sanitizeConfig valida y acota parámetros correctamente");

// 2. Formatting and durations
assert.equal(logic.formatSeconds(1500), "25:00");
assert.equal(logic.formatSeconds(65), "01:05");
assert.equal(logic.phaseDurationSec("focus", cfg), 3000);
assert.equal(logic.phaseDurationSec("shortBreak", cfg), 300);
assert.equal(logic.phaseDurationSec("longBreak", cfg), 900);
console.log("  ✅ formatSeconds y phaseDurationSec correctos");

// 3. Phase & round transitions
assert.deepEqual(logic.nextPhaseState("focus", 1, 4), { nextPhase: "shortBreak", nextRound: 1, completedFocus: true });
assert.deepEqual(logic.nextPhaseState("shortBreak", 1, 4), { nextPhase: "focus", nextRound: 2, completedFocus: false });
assert.deepEqual(logic.nextPhaseState("focus", 4, 4), { nextPhase: "longBreak", nextRound: 4, completedFocus: true });
assert.deepEqual(logic.nextPhaseState("longBreak", 4, 4), { nextPhase: "focus", nextRound: 1, completedFocus: false });
console.log("  ✅ Transiciones de fases y rondas verificadas");

// 4. Streak & monthly totals
const log = {
  "2026-11-28": { studied: true, items: [] },
  "2026-11-29": { studied: true, items: [] },
  "2026-11-30": { studied: true, items: [] },
  "2026-10-15": { studied: true, items: [] },
};
const stats = logic.computeStudyStats(log, 2026, 10, new Date(2026, 10, 30)); // Nov = 10
assert.equal(stats.streak, 3);
assert.equal(stats.monthCount, 3);
assert.equal(stats.totalCount, 4);
console.log("  ✅ computeStudyStats calcula racha, mes y total");

// 5. normalizeDayEntry deduplication & legacy migration
const mig = logic.normalizeDayEntry({ studied: true, course: "Python", note: "M1" }, [{ name: "Python", color: "#e84855" }]);
assert.equal(mig.studied, true);
assert.equal(mig.items.length, 1);
assert.equal(mig.items[0].topicName, "Python");
console.log("  ✅ normalizeDayEntry migra y normaliza entradas");

console.log("\n✅ 5/5 pruebas unitarias de Pomodoro pasaron.");
