#!/usr/bin/env node
/**
 * Pruebas unitarias de ReadBookEval (js/eval.js) y ReadBook.storage (js/storage.js).
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const evalMod = require("../js/eval.js");
const storageMod = require("../js/storage.js");
const reportMod = require("../js/learning-report.js");
const plannerMod = require("../js/study-planner.js");
const diagMod = require("../js/diagnostico.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS UNITARIOS: ReadBook.storage + ReadBookEval ===");

test("ReadBook.storage usa únicamente claves readbook_* sin claves de Python", () => {
  const keys = Object.values(storageMod.KEYS).map((k) => k.key);
  assert.deepEqual(keys.sort(), [
    "readbook_completed_v1",
    "readbook_diagnostic_v1",
    "readbook_exam_practice_v1",
    "readbook_fov_v1",
    "readbook_goal_v1",
    "readbook_leitner_v1",
    "readbook_listening_completed_v1",
    "readbook_quiz_stats_v1",
    "readbook_speaking_completed_v1",
    "readbook_speaking_stats_v1",
    "readbook_study_plan_v1",
    "readbook_theme_v1",
  ]);
  assert.ok(keys.every((k) => k.startsWith("readbook_")));
});

test("addLeitnerCard y recordLeitnerAnswer asignan intervalos 1d / 3d / 7d y conservan metadata", () => {
  const t0 = 1_700_000_000_000;
  let st = evalMod.addLeitnerCard({ version: 1, boxes: {} }, "en:welcome", { es: "bienvenido", colloc: "welcome to" }, t0);
  assert.equal(st.boxes["en:welcome"].box, 1);
  assert.equal(st.boxes["en:welcome"].dueAt, t0 + 1 * evalMod.DAY_MS);

  st = evalMod.recordLeitnerAnswer(st, "en:welcome", true, t0);
  assert.equal(st.boxes["en:welcome"].box, 2);
  assert.equal(st.boxes["en:welcome"].dueAt, t0 + 3 * evalMod.DAY_MS);
  assert.equal(st.boxes["en:welcome"].es, "bienvenido");

  st = evalMod.recordLeitnerAnswer(st, "en:welcome", true, t0);
  assert.equal(st.boxes["en:welcome"].box, 3);
  assert.equal(st.boxes["en:welcome"].dueAt, t0 + 7 * evalMod.DAY_MS);

  st = evalMod.recordLeitnerAnswer(st, "en:welcome", false, t0);
  assert.equal(st.boxes["en:welcome"].box, 1);
  assert.equal(st.boxes["en:welcome"].misses, 1);
  assert.equal(st.boxes["en:welcome"].dueAt, t0 + 1 * evalMod.DAY_MS);
});

test("recordLeitnerLookup incrementa lookups sin crear tarjetas nuevas ni degradar caja", () => {
  const t0 = 1_700_000_000_000;
  let st = evalMod.addLeitnerCard({ version: 1, boxes: {} }, "en:floor", { es: "piso" }, t0);
  st = evalMod.recordLeitnerAnswer(st, "en:floor", true, t0); // Caja 2
  st = evalMod.recordLeitnerLookup(st, "en:floor");
  assert.equal(st.boxes["en:floor"].box, 2);
  assert.equal(st.boxes["en:floor"].lookups, 1);
  assert.equal(st.boxes["en:floor"].misses, 0);

  // Palabra NO guardada no debe crearse silenciosamente
  st = evalMod.recordLeitnerLookup(st, "en:hotel");
  assert.equal("en:hotel" in st.boxes, false);
});

test("pickNextLeitnerBatch prioriza box -> dueAt más antiguo -> lookups descendente", () => {
  const now = 1_700_500_000_000;
  const st = {
    version: 1,
    boxes: {
      "en:future": { box: 1, dueAt: now + 10000, lookups: 5 },
      "en:b1_new": { box: 1, dueAt: now - 1000, lookups: 10 },
      "en:b1_old": { box: 1, dueAt: now - 5000, lookups: 0 },
      "en:b1_tie_hi": { box: 1, dueAt: now - 2000, lookups: 4 },
      "en:b1_tie_lo": { box: 1, dueAt: now - 2000, lookups: 1 },
      "en:b2_old": { box: 2, dueAt: now - 9000, lookups: 9 },
    },
  };
  const batch = evalMod.pickNextLeitnerBatch(st, { limit: 10, now, includeNotDue: false, prefix: "en:" });
  assert.deepEqual(batch, ["en:b1_old", "en:b1_tie_hi", "en:b1_tie_lo", "en:b1_new", "en:b2_old"]);
});

test("Ciclo completo exportar → limpiar → importar con ReadBook.storage y rechazo de payloads inválidos", () => {
  const adapter = storageMod.createEvalAdapter();
  const t0 = 1_700_000_000_000;
  let st = evalMod.addLeitnerCard({ version: 1, boxes: {} }, "en:library", { es: "biblioteca" }, t0);
  st = evalMod.recordLeitnerLookup(st, "en:library");
  storageMod.set(storageMod.KEYS.COMPLETED.key, ["a1-u1-l1"]);
  storageMod.set(storageMod.KEYS.LEITNER.key, st);

  const snap = evalMod.exportProgressSnapshot(adapter);
  assert.match(snap, /"readbook_progress_export_v1"/);

  storageMod.clearGroups(["progress"]);
  assert.deepEqual(storageMod.get(storageMod.KEYS.COMPLETED.key, []), []);
  assert.deepEqual(storageMod.get(storageMod.KEYS.LEITNER.key, { version: 1, boxes: {} }), { version: 1, boxes: {} });

  const res = evalMod.importProgressSnapshot(snap, adapter);
  assert.equal(res.ok, true);
  assert.deepEqual(storageMod.get(storageMod.KEYS.COMPLETED.key, []), ["a1-u1-l1"]);
  assert.equal(storageMod.get(storageMod.KEYS.LEITNER.key, {}).boxes["en:library"].lookups, 1);

  // Rechazo de leitner null o boxes array sin romper estado actual
  assert.equal(
    evalMod.importProgressSnapshot(
      JSON.stringify({ schema: "readbook_progress_export_v1", version: 1, completed: [], leitner: { version: 1, boxes: null } }),
      adapter
    ).ok,
    false
  );
  assert.equal(
    evalMod.importProgressSnapshot(
      JSON.stringify({ schema: "readbook_progress_export_v1", version: 1, completed: [], leitner: { version: 1, boxes: [] } }),
      adapter
    ).ok,
    false
  );
  assert.deepEqual(storageMod.get(storageMod.KEYS.COMPLETED.key, []), ["a1-u1-l1"]);
});

test("El respaldo de inglés restaura el diagnóstico y conserva compatibilidad con archivos anteriores", () => {
  const adapter = storageMod.createEvalAdapter();
  const key = evalMod.PROGRESS_KEYS.diagnostic;
  assert.equal(key, storageMod.KEYS.DIAGNOSTIC.key);
  storageMod.remove(key);
  const legacy = evalMod.exportProgressSnapshot(adapter);
  assert.equal(Object.hasOwn(JSON.parse(legacy), "diagnostic"), false);

  const diagnostic = { schemaVersion: 1, recommendedLevel: "C2", targetHash: "#ingles-c2-u1-l1" };
  storageMod.set(key, diagnostic);
  const snapshot = evalMod.exportProgressSnapshot(adapter);
  assert.deepEqual(JSON.parse(snapshot).diagnostic, diagnostic);
  storageMod.remove(key);
  assert.equal(evalMod.importProgressSnapshot(snapshot, adapter).ok, true);
  assert.deepEqual(storageMod.get(key), diagnostic);

  assert.equal(evalMod.importProgressSnapshot(legacy, adapter).ok, true);
  assert.deepEqual(storageMod.get(key), diagnostic);

  const invalid = { ...JSON.parse(snapshot), completed: [], diagnostic: [] };
  const completedBefore = storageMod.get(evalMod.PROGRESS_KEYS.completed);
  assert.equal(evalMod.importProgressSnapshot(JSON.stringify(invalid), adapter).ok, false);
  assert.deepEqual(storageMod.get(evalMod.PROGRESS_KEYS.completed), completedBefore);
  assert.deepEqual(storageMod.get(key), diagnostic);
});


test("El respaldo de inglés restaura Listening y admite respaldos anteriores", () => {
  const adapter = storageMod.createEvalAdapter();
  const key = evalMod.PROGRESS_KEYS.listeningCompleted;
  assert.equal(key, storageMod.KEYS.LISTENING_COMPLETED.key);
  storageMod.remove(key);
  const legacy = evalMod.exportProgressSnapshot(adapter);
  assert.equal(Object.hasOwn(JSON.parse(legacy), "listeningCompleted"), false);
  const completed = ["listening-a1-u1-l1"];
  storageMod.set(key, completed);
  const snapshot = evalMod.exportProgressSnapshot(adapter);
  assert.deepEqual(JSON.parse(snapshot).listeningCompleted, completed);
  storageMod.clearGroups("progress");
  assert.equal(storageMod.get(key), null);
  assert.equal(evalMod.importProgressSnapshot(snapshot, adapter).ok, true);
  assert.equal(evalMod.importProgressSnapshot(legacy, adapter).ok, true);
  assert.deepEqual(storageMod.get(key), completed);
  const invalid = { ...JSON.parse(snapshot), listeningCompleted: [42] };
  assert.equal(evalMod.importProgressSnapshot(JSON.stringify(invalid), adapter).ok, false);
  assert.deepEqual(storageMod.get(key), completed);
});
test("Speaking storage valida, migra y registra puntajes y wordStats", () => {
  storageMod.clearGroups("progress");
  storageMod.set(storageMod.KEYS.COMPLETED.key, ["a1-u1-l1", "speaking-a1-u1-l1"]);
  assert.deepEqual(storageMod.getSpeakingCompleted(), ["speaking-a1-u1-l1"]);

  storageMod.clearGroups("progress");
  const r1 = storageMod.recordSpeakingResult("speaking-a1-u1-l1", {
    score: 60,
    passThreshold: 70,
    wordStats: { hello: { ok: 1, warn: 0, bad: 0 }, name: { ok: 0, warn: 0, bad: 1 } },
    now: 1_700_000_001_000,
  });
  assert.equal(r1.stats.bestScore, 60);
  assert.equal(r1.stats.attempts, 1);
  assert.deepEqual(r1.completed, []);

  const r2 = storageMod.recordSpeakingResult("speaking-a1-u1-l1", {
    score: 85,
    passThreshold: 70,
    wordStats: { hello: { ok: 1, warn: 0, bad: 0 }, name: { ok: 1, warn: 0, bad: 0 } },
    now: 1_700_000_002_000,
  });
  assert.equal(r2.stats.bestScore, 85);
  assert.equal(r2.stats.attempts, 2);
  assert.deepEqual(r2.stats.wordStats.hello, { ok: 2, warn: 0, bad: 0 });
  assert.deepEqual(r2.stats.wordStats.name, { ok: 1, warn: 0, bad: 1 });
  assert.deepEqual(r2.completed, ["speaking-a1-u1-l1"]);
});

test("El respaldo de inglés restaura Speaking (completadas y stats) y rechaza payloads inválidos", () => {
  const adapter = storageMod.createEvalAdapter();
  const cKey = evalMod.PROGRESS_KEYS.speakingCompleted;
  const sKey = evalMod.PROGRESS_KEYS.speakingStats;
  assert.equal(cKey, storageMod.KEYS.SPEAKING_COMPLETED.key);
  assert.equal(sKey, storageMod.KEYS.SPEAKING_STATS.key);

  const completed = ["speaking-a1-u1-l1"];
  const stats = {
    "speaking-a1-u1-l1": {
      bestScore: 92,
      attempts: 2,
      lastAt: 1_700_000_002_000,
      wordStats: { hello: { ok: 2, warn: 0, bad: 0 } },
    },
  };
  storageMod.set(cKey, completed);
  storageMod.set(sKey, stats);

  const snapshot = evalMod.exportProgressSnapshot(adapter);
  const parsed = JSON.parse(snapshot);
  assert.deepEqual(parsed.speakingCompleted, completed);
  assert.deepEqual(parsed.speakingStats, stats);

  storageMod.clearGroups("progress");
  assert.equal(storageMod.get(cKey), null);
  assert.equal(storageMod.get(sKey), null);

  assert.equal(evalMod.importProgressSnapshot(snapshot, adapter).ok, true);
  assert.deepEqual(storageMod.get(cKey), completed);
  assert.deepEqual(storageMod.get(sKey), stats);

  const badCompleted = { ...parsed, speakingCompleted: [123] };
  assert.equal(evalMod.importProgressSnapshot(JSON.stringify(badCompleted), adapter).ok, false);
  const badStats = { ...parsed, speakingStats: { "speaking-a1-u1-l1": { bestScore: 150, attempts: 1, lastAt: 1, wordStats: {} } } };
  assert.equal(evalMod.importProgressSnapshot(JSON.stringify(badStats), adapter).ok, false);
  assert.deepEqual(storageMod.get(sKey), stats);
});

test("recordSpeakingSelfEval guarda en SPEAKING_STATS marcada como autoevaluada sin mezclar con puntuación automática", () => {
  storageMod.clearGroups("progress");
  storageMod.recordSpeakingResult("speaking-a1-u1-l1", {
    score: 88,
    wordStats: { hello: { ok: 1, warn: 0, bad: 0 } },
    passThreshold: 60,
    now: 1_700_000_000_000,
  });
  storageMod.recordSpeakingSelfEval("speaking-a1-u1-l1", {
    score: 50,
    wordStats: { name: { ok: 0, warn: 1, bad: 0 } },
    now: 1_700_000_005_000,
  });
  const stats = storageMod.getSpeakingStats()["speaking-a1-u1-l1"];
  assert.equal(stats.bestScore, 88);
  assert.equal(stats.attempts, 1);
  assert.deepEqual(stats.wordStats, { hello: { ok: 1, warn: 0, bad: 0 } });
  assert.equal(stats.selfEvaluated.status, "autoevaluada");
  assert.equal(stats.selfEvaluated.bestScore, 50);
  assert.equal(stats.selfEvaluated.attempts, 1);
  assert.deepEqual(stats.selfEvaluated.wordStats, { name: { ok: 0, warn: 1, bad: 0 } });
});


test("El respaldo de inglés rechaza archivos > 2 MB, claves __proto__ y tipos inválidos", () => {
  const st = storageMod.createEvalAdapter();
  const huge = "x".repeat(2 * 1024 * 1024 + 1);
  assert.equal(evalMod.importProgressSnapshot(huge, st).ok, false);
  const protoJson = '{"schema":"readbook_progress_export_v1","version":1,"completed":[],"leitner":{"version":1,"boxes":{"__proto__":{"polluted":1}}}}';
  assert.equal(evalMod.importProgressSnapshot(protoJson, st).ok, false);
  const badCompleted = JSON.stringify({
    schema: "readbook_progress_export_v1",
    version: 1,
    completed: [42],
    leitner: { version: 1, boxes: {} },
  });
  assert.equal(evalMod.importProgressSnapshot(badCompleted, st).ok, false);
});


test("recordQuizResult registra puntajes y desglose por tipo de pregunta y se respalda en JSON", () => {
  const adapter = storageMod.createEvalAdapter();
  const key = evalMod.PROGRESS_KEYS.quizStats;
  assert.equal(key, storageMod.KEYS.QUIZ_STATS.key);
  storageMod.remove(key);

  const legacy = evalMod.exportProgressSnapshot(adapter);
  assert.equal(Object.hasOwn(JSON.parse(legacy), "quizStats"), false);

  storageMod.recordQuizResult("a1-u1-l1", {
    track: "reading",
    score: 60,
    byType: {
      escaneo: { ok: 1, miss: 0 },
      falso_amigo: { ok: 0, miss: 1 },
      evidencia: { ok: 0, miss: 1 },
    },
    now: 1_700_000_000_000,
  });
  storageMod.recordQuizResult("listening-a1-u1-l1", {
    track: "listening",
    score: 80,
    byType: {
      comprension_auditiva: { ok: 4, miss: 1 },
    },
    now: 1_700_000_005_000,
  });

  const stats = storageMod.getQuizStats();
  assert.equal(stats["a1-u1-l1"].attempts, 1);
  assert.equal(stats["a1-u1-l1"].lastScore, 60);
  assert.equal(stats["a1-u1-l1"].byType.evidencia.miss, 1);
  assert.equal(stats["listening-a1-u1-l1"].track, "listening");

  const snap = evalMod.exportProgressSnapshot(adapter);
  storageMod.remove(key);
  assert.equal(evalMod.importProgressSnapshot(snap, adapter).ok, true);
  assert.equal(storageMod.getQuizStats()["a1-u1-l1"].bestScore, 60);

  const invalid = { ...JSON.parse(snap), quizStats: { bad: { track: "invalid", bestScore: 50, lastScore: 50, attempts: 1, lastAt: 1, byType: {} } } };
  assert.equal(evalMod.importProgressSnapshot(JSON.stringify(invalid), adapter).ok, false);
});

test("El respaldo conserva las revisiones publicadas y rechaza datos de evaluación mal formados", () => {
  const stored = new Map();
  const adapter = { getItem: key => stored.get(key) ?? null, setItem: (key, value) => stored.set(key, value) };
  const current = {
    status: "passed", answers: ["A"], contentRevision: 2, trackPlays: { p1: 2 },
    selfEval: { 0: { checks: { 0: true }, scores: { Contenido: 4 } } },
    openPoints: 16, openMax: 20, finalPercent: 80,
    listeningContingency: true, listeningMode: "reading-contingency"
  };
  const records = {
    "C2-A": { status: "active", answers: [null, "only"], index: 1 },
    "C2-B": { status: "active", answers: ["only"], contentRevision: 1 },
    "C2-C": { status: "active", answers: ["only"], contentRevision: 3 },
    "B1-A-Listening": current,
  };
  const key = "readbook_exam_practice_v1";
  stored.set(key, JSON.stringify(records));
  const exported = evalMod.exportProgressSnapshot(adapter);
  stored.clear();
  assert.equal(evalMod.importProgressSnapshot(exported, adapter).ok, true);
  assert.deepEqual(JSON.parse(stored.get(key)), records);
  for (const corrupted of [
    { trackPlays: { p1: 3 } }, { selfEval: { 0: { scores: { Contenido: "5" } } } },
    { selfEval: { 0: { checks: { 0: 1 } } } }, { listeningContingency: "false" },
    { listeningMode: "audio" }, { openPoints: 21 }, { finalPercent: 101 },
  ]) {
    const payload = JSON.parse(exported);
    Object.assign(payload.examPractice["B1-A-Listening"], corrupted);
    assert.equal(evalMod.importProgressSnapshot(JSON.stringify(payload), adapter).ok, false);
    assert.deepEqual(JSON.parse(stored.get(key)), records);
  }
  const report = reportMod.analyzeLearningData({
    examPractice: { contingency: current, regular: { status: "passed", finalPercent: 82 } }
  });
  assert.equal(report.skills.find(skill => skill.completed === 1).avgScore, 82);
});

test("ReadBookReport.analyzeLearningData detecta error más frecuente, palabras difíciles y destreza más débil", () => {
  const analysis = reportMod.analyzeLearningData({
    completed: ["a1-u1-l1"],
    listeningCompleted: ["listening-a1-u1-l1"],
    speakingCompleted: [],
    quizStats: {
      "a1-u1-l1": {
        track: "reading",
        attempts: 2,
        bestScore: 80,
        lastScore: 80,
        lastAt: 1000,
        byType: {
          escaneo: { ok: 2, miss: 0 },
          evidencia: { ok: 1, miss: 3 },
        },
      },
      "listening-a1-u1-l1": {
        track: "listening",
        attempts: 1,
        bestScore: 60,
        lastScore: 60,
        lastAt: 2000,
        byType: {
          dictado_dato: { ok: 1, miss: 1 },
        },
      },
    },
    speakingStats: {
      "speaking-a1-u1-l1": {
        bestScore: 72,
        attempts: 1,
        lastAt: 3000,
        wordStats: {
          library: { ok: 0, warn: 1, bad: 2 },
          floor: { ok: 3, warn: 0, bad: 0 },
        },
      },
    },
    leitner: {
      version: 1,
      boxes: {
        "en:library": { box: 1, hits: 0, misses: 2, lookups: 3, es: "biblioteca" },
        "en:welcome": { box: 3, hits: 4, misses: 0, lookups: 0, es: "bienvenido" },
      },
    },
    diagnostic: { recommendedLevel: "A2", recommendedUnit: "A2-U1" },
    examPractice: {},
  });

  assert.equal(analysis.topError.type, "evidencia");
  assert.equal(analysis.topError.miss, 3);
  assert.equal(analysis.hardWords[0].word, "library");
  assert.equal(analysis.hardWords[0].misses, 2);
  assert.equal(analysis.hardWords[0].speakingBad, 2);
  assert.equal(analysis.weakestSkill.id, "listening");
  assert.equal(analysis.weakestSkill.avgScore, 60);
});

console.log(`\n✅ ${passed}/${passed} pruebas unitarias de ReadBook pasaron.`);


test("migrateDiagnostic migra v1 a v2 conservando nivel recomendado sin perder progreso", () => {
  const v1 = { schemaVersion: 1, recommendedLevel: "B2", recommendedUnit: "Unidad 1", summary: "Base v1" };
  const v2 = storageMod.migrateDiagnostic(v1);
  assert.equal(v2.schemaVersion, 2);
  assert.equal(v2.recommendedLevel, "B2");
  assert.equal(v2.skills.reading.level, "B2");
});

test("ReadBookPlanner evalúa fechas poco realistas, genera mezcla de 5 destrezas y recalcula atrasos", () => {
  const now = new Date("2026-12-14T12:00:00Z");
  const unreal = plannerMod.evaluateDateRealism({
    currentLevel: "A1",
    targetLevel: "C2",
    targetDate: "2026-12-28",
    minutesPerDay: 20,
    now,
  });
  assert.equal(unreal.realistic, false);
  assert.match(unreal.warning, /Meta exigente/);

  const plan = plannerMod.generateWeeklyPlan({
    goal: { targetLevel: "B1", targetDate: "2027-12-01", minutesPerDay: 40 },
    diagnostic: { recommendedLevel: "A2" },
    now,
  });
  const skills = new Set(plan.items.map((it) => it.skill));
  for (const reqSkill of ["lectura", "anki", "listening", "writing", "speaking"]) {
    assert.ok(skills.has(reqSkill), `Falta destreza ${reqSkill} en plan semanal`);
  }

  // Simular atraso al miércoles (dayIndex=2) sin haber completado Lunes/Martes
  const wednesday = new Date("2026-12-16T12:00:00Z");
  const recalc = plannerMod.recalculateWeeklyPlan(plan, {
    goal: { targetLevel: "B1", targetDate: "2027-12-01", minutesPerDay: 40 },
    now: wednesday,
  });
  assert.ok(recalc.behindCount > 0, "Debe detectar actividades atrasadas");
  assert.ok(recalc.items.every((it) => it.dayIndex >= 2), "Las tareas atrasadas deben reubicarse a días restantes");
});

test("ReadBookDiagnostic calcula perfil multi-destreza hasta C2 con incertidumbre", () => {
  const profile = diagMod.computeMultiSkillProfile({
    a2b1: { correct: 4, total: 4, pct: 100 },
    b2: { correct: 4, total: 4, pct: 100 },
    c1: { correct: 4, total: 4, pct: 100 },
    c2: { correct: 4, total: 4, pct: 100 },
    use: { correct: 6, total: 6, pct: 100 },
    listening: { correct: 4, total: 4, pct: 100 },
  });
  assert.equal(profile.recommendedLevel, "C2");
  assert.equal(profile.skills.reading.level, "C2");
  assert.equal(profile.skills.useOfEnglish.level, "C2");
  assert.equal(profile.skills.listening.level, "C2");
  assert.ok(profile.skills.reading.uncertainty.length > 0);
});
