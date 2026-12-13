#!/usr/bin/env node
/**
 * Pruebas unitarias de la lógica de umbrales, recordatorio de respaldo
 * y simetría completa exportar → limpiar → importar usando PyBook.storage + PyBookEval.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { evaluateBackupPrompt, createEvalStorageAdapter, resolveChapterHashForItem, THIRTY_DAYS_MS } = require("../js/backup.js");
const evalMod = require("../js/eval.js");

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

assert.equal(evaluateBackupPrompt({ solvedCount: 5, dismissedThresholds: [5] }), null);
assert.equal(evaluateBackupPrompt({ solvedCount: 24, dismissedThresholds: [5] }), null);
console.log("  ✅ Umbral 5 dispara aviso y al descartarse no vuelve hasta 25");

// 3. Umbrales 25 y 100
const p25 = evaluateBackupPrompt({ solvedCount: 25, dismissedThresholds: [5] });
assert.equal(p25?.kind, "threshold");
assert.equal(p25?.threshold, 25);

const p100 = evaluateBackupPrompt({ solvedCount: 100, dismissedThresholds: [5, 25] });
assert.equal(p100?.kind, "threshold");
assert.equal(p100?.threshold, 100);
assert.equal(evaluateBackupPrompt({ solvedCount: 150, dismissedThresholds: [5, 25, 100] }), null);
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

// 5. Ciclo completo simétrico exportar → limpiar → importar con PyBook.storage real
const lsMap = new Map();
const sandbox = {
  window: null,
  localStorage: {
    getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null),
    setItem: (k, v) => lsMap.set(k, String(v)),
    removeItem: (k) => lsMap.delete(k),
  },
  console,
};
sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/storage.js"), "utf8"), sandbox, { filename: "js/storage.js" });

const storage = sandbox.PyBook.storage;
const adapter = createEvalStorageAdapter(storage);

const origCompleted = ["m0-leccion-1", "m1-leccion-1", "m2-leccion-1"];
const origSolved = ["ej-m0-1-1", "ej-m1-p1", "ej-pset-m9"];
const origHints = { "ej-pset-m9": 2 };
const origLeitner = {
  version: 1,
  boxes: {
    "ej:ej-m0-1-1": { box: 2, hits: 1, misses: 0 },
    "quiz:m1-leccion-1": { box: 1, hits: 0, misses: 1 },
  },
};

storage.set(storage.KEYS.PROGRESS.key, origCompleted);
storage.set(storage.KEYS.SOLVED_EXERCISES.key, origSolved);
storage.set(storage.KEYS.HINTS_USED.key, origHints);
storage.set(storage.KEYS.EVAL_LEITNER.key, origLeitner);

const exported = evalMod.exportProgressSnapshot(adapter);

// Limpiar todo el progreso real
storage.clearGroups(["progress", "hints"]);
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.PROGRESS.key, []))), []);
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.SOLVED_EXERCISES.key, []))), []);
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.HINTS_USED.key, {}))), {});
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.EVAL_LEITNER.key, { version: 1, boxes: {} }))), { version: 1, boxes: {} });

// Importar de vuelta usando el adaptador simétrico
const importRes = evalMod.importProgressSnapshot(exported, adapter);
assert.equal(importRes.ok, true);

// Verificar que las claves REALES de PyBook.storage quedaron restauradas
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.PROGRESS.key, []))), origCompleted);
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.SOLVED_EXERCISES.key, []))), origSolved);
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.HINTS_USED.key, {}))), origHints);
assert.deepEqual(JSON.parse(JSON.stringify(storage.get(storage.KEYS.EVAL_LEITNER.key, {}))), origLeitner);
console.log("  ✅ Ciclo completo exportar → limpiar → importar restaura las 4 claves reales de PyBook.storage");

// 6. Resolución exacta de capítulos para tarjetas quiz (formato nuevo + compatibilidad legada)
const manifestSandbox = { window: {} };
manifestSandbox.window = manifestSandbox;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data/manifest.js"), "utf8"), manifestSandbox, {
  filename: "data/manifest.js",
});
const realManifest = manifestSandbox.BOOK_MANIFEST;

assert.equal(resolveChapterHashForItem("quiz:m1-leccion-5:q-m1-5-1", realManifest).hash, "#m1-leccion-5");
assert.equal(resolveChapterHashForItem("quiz:m13-leccion-2:m13l2q1", realManifest).hash, "#m13-leccion-2");
assert.equal(resolveChapterHashForItem("quiz:mauto-leccion-2:mautol2q1", realManifest).hash, "#mauto-leccion-2");
const diag1 = resolveChapterHashForItem("quiz:m0-diagnostico:q-diag-1", realManifest);
const diag2 = resolveChapterHashForItem("quiz:m0-diagnostico:q-diag-2", realManifest);
assert.equal(diag1.hash, "#m0-diagnostico");
assert.equal(diag2.hash, "#m0-diagnostico");
assert.notEqual(diag1.label, diag2.label);

// Compatibilidad hacia atrás con claves quiz:<legacyId>
assert.equal(resolveChapterHashForItem("quiz:q-m1-5-1", realManifest).hash, "#m1-leccion-5");
assert.equal(resolveChapterHashForItem("quiz:m13l2q1", realManifest).hash, "#m13-leccion-2");
assert.equal(resolveChapterHashForItem("quiz:mautol2q1", realManifest).hash, "#mauto-leccion-2");
assert.equal(resolveChapterHashForItem("quiz:mdbl1q1", realManifest).hash, "#mdb-leccion-1");
assert.equal(resolveChapterHashForItem("quiz:mwebl2q1", realManifest).hash, "#mweb-leccion-2");
assert.equal(resolveChapterHashForItem("quiz:mdatosl3q1", realManifest).hash, "#mdatos-leccion-3");
assert.equal(resolveChapterHashForItem("quiz:mexamalgoritmicoq1", realManifest).hash, "#mexam-algoritmico");
assert.equal(resolveChapterHashForItem("quiz:mdiagqq1", realManifest).hash, "#mdiag-inicial");
assert.equal(resolveChapterHashForItem("quiz:mportafolioqq1", realManifest).hash, "#mportafolio-guia");
assert.equal(resolveChapterHashForItem("quiz:m0-diagnostico", realManifest).hash, "#m0-diagnostico");
console.log("  ✅ resolveChapterHashForItem resuelve M1-L5, M13-L2, rutas (mauto/mdb/mweb/mdatos/mexam/mdiag/mportafolio) y m0-diagnostico");

// 7. Descartar aviso proactivo en checkAndShowPrompt persiste nextMeta correctamente
const domEls = new Map();
const makeFakeEl = (id = "") => {
  const classes = new Set();
  const children = {};
  const el = {
    id,
    className: "",
    textContent: "",
    onclick: null,
    dataset: {},
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      contains: (c) => classes.has(c),
    },
    setAttribute() {},
    addEventListener() {},
    querySelector(sel) {
      if (!children[sel]) children[sel] = makeFakeEl(sel);
      return children[sel];
    },
  };
  return el;
};
const lsMetaMap = new Map();
const uiSandbox = {
  window: null,
  document: {
    readyState: "complete",
    getElementById: (id) => domEls.get(id) || null,
    createElement: () => makeFakeEl(),
    body: {
      appendChild: (el) => {
        if (el.id) domEls.set(el.id, el);
      },
    },
  },
  localStorage: {
    getItem: (k) => (lsMetaMap.has(k) ? lsMetaMap.get(k) : null),
    setItem: (k, v) => lsMetaMap.set(k, String(v)),
    removeItem: (k) => lsMetaMap.delete(k),
  },
  console,
};
uiSandbox.window = uiSandbox;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/storage.js"), "utf8"), uiSandbox, { filename: "js/storage.js" });
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/backup.js"), "utf8"), uiSandbox, { filename: "js/backup.js" });

const uiCtrl = uiSandbox.PyBook.backup.createUiController();
uiCtrl.checkAndShowPrompt(5, 0);
const toastEl = domEls.get("backup-toast");
assert.ok(toastEl && !toastEl.classList.contains("hidden"), "El toast debe mostrarse al llegar a 5 resueltos");

// Simular click en descartar
const dismissBtn = toastEl.querySelector(".backup-dismiss-btn");
assert.equal(typeof dismissBtn.onclick, "function");
dismissBtn.onclick();
assert.ok(toastEl.classList.contains("hidden"), "El toast debe ocultarse tras descartar");

const savedMeta = JSON.parse(
  JSON.stringify(uiSandbox.PyBook.storage.get(uiSandbox.PyBook.storage.KEYS.BACKUP_META.key, {}))
);
assert.deepEqual(savedMeta.dismissedThresholds, [5], "nextMeta debe persistirse con dismissedThresholds: [5]");

// Volver a evaluar con 5 resueltos NO debe reabrir el toast
uiCtrl.checkAndShowPrompt(5, 0);
assert.ok(toastEl.classList.contains("hidden"), "El toast descartado no debe reabrirse");
console.log("  ✅ checkAndShowPrompt persiste nextMeta al descartar el aviso proactivo");

// 8. Respaldo de ReadBook Speaking (SPEAKING_COMPLETED + SPEAKING_STATS)
const enLsMap = new Map();
const enSandbox = {
  window: null,
  localStorage: {
    getItem: (k) => (enLsMap.has(k) ? enLsMap.get(k) : null),
    setItem: (k, v) => enLsMap.set(k, String(v)),
    removeItem: (k) => enLsMap.delete(k),
  },
  console,
};
enSandbox.window = enSandbox;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "ingles/js/storage.js"), "utf8"), enSandbox, { filename: "ingles/js/storage.js" });
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "ingles/js/eval.js"), "utf8"), enSandbox, { filename: "ingles/js/eval.js" });

const enStorage = enSandbox.ReadBook.storage;
const enEval = enSandbox.ReadBookEval;
const enAdapter = enStorage.createEvalAdapter();
enStorage.recordSpeakingResult("speaking-a1-u1-l1", {
  score: 88,
  passThreshold: 70,
  wordStats: { hello: { ok: 1, warn: 0, bad: 0 } },
  now: 1_700_000_005_000,
});
const enSnap = enEval.exportProgressSnapshot(enAdapter);
enStorage.clearGroups("progress");
assert.deepEqual(JSON.parse(JSON.stringify(enStorage.getSpeakingCompleted())), []);
assert.deepEqual(JSON.parse(JSON.stringify(enStorage.getSpeakingStats())), {});
assert.equal(enEval.importProgressSnapshot(enSnap, enAdapter).ok, true);
assert.deepEqual(JSON.parse(JSON.stringify(enStorage.getSpeakingCompleted())), ["speaking-a1-u1-l1"]);
assert.equal(enStorage.getSpeakingStats()["speaking-a1-u1-l1"].bestScore, 88);
console.log("  ✅ Respaldo de Inglés incluye SPEAKING_COMPLETED y SPEAKING_STATS");

// 9. Respaldo de ReadBook Exam Practice (readbook_exam_practice_v1): exportar, limpiar, importar y validar
const origExamPractice = {
  "B2-A": {
    status: "passed",
    answers: ["C", "only", "legitimacy"],
    plays: 2,
    index: 0,
    contentRevision: 1,
    attempts: 1,
    deadline: null,
  },
};
enStorage.set(enStorage.KEYS.EXAM_PRACTICE.key, origExamPractice);
const enExamSnap = enEval.exportProgressSnapshot(enAdapter);
enStorage.clearGroups("progress");
assert.equal(enStorage.get(enStorage.KEYS.EXAM_PRACTICE.key, null), null);
assert.equal(enEval.importProgressSnapshot(enExamSnap, enAdapter).ok, true);
assert.deepEqual(
  JSON.parse(JSON.stringify(enStorage.get(enStorage.KEYS.EXAM_PRACTICE.key))),
  origExamPractice,
  "EXAM_PRACTICE debe restaurarse tras exportar → limpiar → importar"
);

const parsedSnap = JSON.parse(enExamSnap);
const badExamStatus = JSON.stringify({
  ...parsedSnap,
  examPractice: { "B2-A": { status: "unknown", answers: [] } },
});
assert.equal(enEval.importProgressSnapshot(badExamStatus, enAdapter).ok, false, "Debe rechazar estado de examen inválido");
const badExamAnswers = JSON.stringify({
  ...parsedSnap,
  examPractice: { "B2-A": { status: "active", answers: "not-an-array" } },
});
assert.equal(enEval.importProgressSnapshot(badExamAnswers, enAdapter).ok, false, "Debe rechazar answers no array");
console.log("  ✅ Respaldo de Inglés exporta, importa y valida readbook_exam_practice_v1");

console.log("\n✅ 9/9 pruebas unitarias de respaldo proactivo, enlaces Leitner, Speaking, Exámenes y simetría pasaron.");
