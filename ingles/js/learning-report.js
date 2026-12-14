/**
 * Informe formativo de aprendizaje para Inglés A1–C2 (ReadBookReport).
 * Analiza readbook_quiz_stats_v1, readbook_speaking_stats_v1, readbook_leitner_v1,
 * readbook_completed_v1, readbook_listening_completed_v1, readbook_speaking_completed_v1,
 * readbook_diagnostic_v1 y readbook_exam_practice_v1.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookReport = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const ERROR_TYPE_META = Object.freeze({
    evidencia: {
      label: "Selección de evidencia textual",
      tip: "Antes de responder, ubica en qué párrafo o Texto (A, B o C) aparece el dato literal.",
    },
    falso_amigo: {
      label: "Falsos amigos",
      tip: "Desconfía de palabras parecidas al español (library, exit, actually) y revisa la glosa.",
    },
    tfng: {
      label: "True / False / Not Given (Lectura)",
      tip: "Distingue entre lo que el texto contradice (False) y lo que simplemente no menciona (Not Given).",
    },
    tfng_auditivo: {
      label: "True / False / Not Given (Listening)",
      tip: "Verifica si el hablante niega el hecho o si el audio nunca lo menciona.",
    },
    escaneo: {
      label: "Escaneo de datos concretos",
      tip: "Busca primero cifras, horas, nombres propios y sustantivos clave antes de leer todo.",
    },
    vocabulario: {
      label: "Vocabulario en contexto",
      tip: "Lee la oración completa anterior y posterior para deducir el sentido de la palabra.",
    },
    gramatica: {
      label: "Gramática para leer",
      tip: "Identifica sujeto, tiempo verbal y conectores (although, however, despite) antes de interpretar.",
    },
    inferencia: {
      label: "Inferencia y tono",
      tip: "Pregúntate qué concluye o implica el autor más allá de lo dicho literalmente.",
    },
    idea_principal: {
      label: "Idea principal y síntesis",
      tip: "Resume mentalmente cada párrafo en una frase corta para seguir el hilo global.",
    },
    dictado_dato: {
      label: "Captura de datos / dictado (Listening)",
      tip: "Pon atención a números, fechas, deletreos y preposiciones en la segunda escucha.",
    },
    comprension_auditiva: {
      label: "Comprensión auditiva general",
      tip: "Lee todas las preguntas antes de reproducir el audio y usa 0.75× si pierdes el hilo.",
    },
    comprension_lectora: {
      label: "Comprensión lectora",
      tip: "Relee la oración clave del texto antes de elegir entre dos opciones parecidas.",
    },
  });

  function nonNegInt(v) {
    const n = Number(v);
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
  }

  function cleanWordKey(raw) {
    return String(raw || "")
      .replace(/^en:/i, "")
      .trim()
      .toLowerCase();
  }

  function formatErrorLabel(typeKey) {
    const meta = ERROR_TYPE_META[typeKey];
    if (meta) return meta.label;
    return String(typeKey || "comprension")
      .replace(/_/g, " ")
      .replace(/^\w/, (c) => c.toUpperCase());
  }

  function getErrorTip(typeKey) {
    return (
      ERROR_TYPE_META[typeKey]?.tip ||
      "Revisa la explicación de cada pregunta fallada y repite la actividad tras un breve repaso."
    );
  }

  function analyzeLearningData(data = {}) {
    const completed = Array.isArray(data.completed) ? data.completed : [];
    const listeningCompleted = Array.isArray(data.listeningCompleted) ? data.listeningCompleted : [];
    const speakingCompleted = Array.isArray(data.speakingCompleted) ? data.speakingCompleted : [];
    const quizStats = data.quizStats && typeof data.quizStats === "object" && !Array.isArray(data.quizStats) ? data.quizStats : {};
    const speakingStats = data.speakingStats && typeof data.speakingStats === "object" && !Array.isArray(data.speakingStats) ? data.speakingStats : {};
    const leitnerBoxes = data.leitner && data.leitner.boxes && typeof data.leitner.boxes === "object" && !Array.isArray(data.leitner.boxes)
      ? data.leitner.boxes
      : {};
    const diagnostic = data.diagnostic && typeof data.diagnostic === "object" ? data.diagnostic : null;
    const examPractice = data.examPractice && typeof data.examPractice === "object" && !Array.isArray(data.examPractice) ? data.examPractice : {};

    // 1. Aggregate error types from quizStats
    const typeTotals = {};
    const readingScores = [];
    const listeningScores = [];

    for (const entry of Object.values(quizStats)) {
      if (!entry || typeof entry !== "object") continue;
      const score = Number(entry.lastScore ?? entry.bestScore);
      if (Number.isFinite(score)) {
        if (entry.track === "listening") listeningScores.push(score);
        else readingScores.push(score);
      }
      if (entry.byType && typeof entry.byType === "object") {
        for (const [typeKey, counts] of Object.entries(entry.byType)) {
          if (!counts || typeof counts !== "object") continue;
          const ok = nonNegInt(counts.ok);
          const miss = nonNegInt(counts.miss);
          if (ok + miss === 0) continue;
          if (!typeTotals[typeKey]) typeTotals[typeKey] = { type: typeKey, ok: 0, miss: 0 };
          typeTotals[typeKey].ok += ok;
          typeTotals[typeKey].miss += miss;
        }
      }
    }

    const errorBreakdown = Object.values(typeTotals)
      .filter((item) => item.miss > 0)
      .map((item) => {
        const total = item.ok + item.miss;
        if (typeof document !== "undefined" && typeof window !== "undefined") {
    const autoBind = () => {
      const details = document.getElementById("learning-report-details");
      const rootEl = document.getElementById("learning-report-root");
      if (details && rootEl && !details.dataset.reportBound) {
        details.dataset.reportBound = "1";
        details.addEventListener("toggle", () => {
          if (details.open) render(rootEl, { storage: window.ReadBook?.storage });
        });
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", autoBind, { once: true });
    } else {
      autoBind();
    }
  }

  return {
          type: item.type,
          label: formatErrorLabel(item.type),
          tip: getErrorTip(item.type),
          ok: item.ok,
          miss: item.miss,
          total,
          errorRate: Math.round((100 * item.miss) / Math.max(1, total)),
        };
      })
      .sort((a, b) => (b.miss - a.miss) || (b.errorRate - a.errorRate) || a.type.localeCompare(b.type));

    const topError = errorBreakdown.length ? errorBreakdown[0] : null;

    // 2. Hard / unconsolidated words from Leitner + Speaking
    const wordMap = new Map();
    const ensureWord = (word) => {
      if (!wordMap.has(word)) {
        wordMap.set(word, {
          word,
          es: "",
          colloc: "",
          leitnerBox: null,
          hits: 0,
          misses: 0,
          lookups: 0,
          speakingOk: 0,
          speakingWarn: 0,
          speakingBad: 0,
        });
      }
      return wordMap.get(word);
    };

    const leitnerBoxCounts = { 1: 0, 2: 0, 3: 0, total: 0 };
    for (const [rawId, card] of Object.entries(leitnerBoxes)) {
      if (!card || typeof card !== "object") continue;
      const box = Number(card.box || 1);
      if (box >= 1 && box <= 3) leitnerBoxCounts[box] += 1;
      leitnerBoxCounts.total += 1;

      const word = cleanWordKey(rawId);
      if (!word) continue;
      const misses = nonNegInt(card.misses);
      const hits = nonNegInt(card.hits);
      const lookups = nonNegInt(card.lookups);
      if (misses > 0 || (box === 1 && lookups >= 2)) {
        const rec = ensureWord(word);
        rec.es = card.es || rec.es;
        rec.colloc = card.colloc || rec.colloc;
        rec.leitnerBox = box;
        rec.hits += hits;
        rec.misses += misses;
        rec.lookups += lookups;
      }
    }

    const speakingScores = [];
    for (const entry of Object.values(speakingStats)) {
      if (!entry || typeof entry !== "object") continue;
      const autoScore = Number(entry.bestScore);
      const autoAttempts = nonNegInt(entry.attempts);
      if (autoAttempts > 0 && Number.isFinite(autoScore)) {
        speakingScores.push(autoScore);
      } else if (entry.selfEvaluated && Number.isFinite(Number(entry.selfEvaluated.bestScore)) && nonNegInt(entry.selfEvaluated.attempts) > 0) {
        speakingScores.push(Number(entry.selfEvaluated.bestScore));
      }
      const mergeWords = (ws) => {
        if (!ws || typeof ws !== "object") return;
        for (const [rawWord, counts] of Object.entries(ws)) {
          const word = cleanWordKey(rawWord);
          if (!word || !counts || typeof counts !== "object") continue;
          const ok = nonNegInt(counts.ok);
          const warn = nonNegInt(counts.warn);
          const bad = nonNegInt(counts.bad);
          if (bad > 0 || warn >= 2) {
            const rec = ensureWord(word);
            rec.speakingOk += ok;
            rec.speakingWarn += warn;
            rec.speakingBad += bad;
          }
        }
      };
      mergeWords(entry.wordStats);
      if (entry.selfEvaluated) mergeWords(entry.selfEvaluated.wordStats);
    }

    const hardWords = [...wordMap.values()]
      .map((rec) => {
        const difficultyScore =
          rec.misses * 3 +
          rec.lookups +
          rec.speakingBad * 3 +
          rec.speakingWarn -
          rec.hits * 2 -
          rec.speakingOk;
        return { ...rec, difficultyScore };
      })
      .filter((rec) => rec.misses > 0 || rec.speakingBad > 0 || rec.lookups >= 2 || rec.speakingWarn >= 2)
      .sort((a, b) => (b.difficultyScore - a.difficultyScore) || (b.misses + b.speakingBad) - (a.misses + a.speakingBad) || a.word.localeCompare(b.word))
      .slice(0, 10);

    // 3. Weakest skill across Reading, Listening, Speaking, Certamenes
    const avg = (arr) => (arr.length ? Math.round(arr.reduce((s, n) => s + n, 0) / arr.length) : null);

    const examScores = [];
    let examPassed = 0;
    let examAttempted = 0;
    for (const entry of Object.values(examPractice)) {
      if (!entry || typeof entry !== "object") continue;
      if (entry.listeningContingency === true || entry.listeningMode === "reading-contingency") continue;
      if (entry.status === "passed" || entry.status === "submitted" || entry.status === "expired") {
        examAttempted += 1;
        if (entry.status === "passed") examPassed += 1;
        if (typeof entry.finalPercent === "number" && Number.isFinite(entry.finalPercent)) {
          examScores.push(Math.max(0, Math.min(100, Math.round(entry.finalPercent))));
        } else if (typeof entry.score === "number" && Number.isFinite(entry.score)) {
          examScores.push(Math.max(0, Math.min(100, Math.round(entry.score))));
        } else if (typeof entry.pct === "number" && Number.isFinite(entry.pct)) {
          examScores.push(Math.max(0, Math.min(100, Math.round(entry.pct))));
        }
      }
    }

    const skills = [
      {
        id: "reading",
        label: "Lectura (Reading)",
        avgScore: avg(readingScores),
        attempts: readingScores.length,
        completed: completed.length,
      },
      {
        id: "listening",
        label: "Escucha (Listening)",
        avgScore: avg(listeningScores),
        attempts: listeningScores.length,
        completed: listeningCompleted.length,
      },
      {
        id: "speaking",
        label: "Habla (Speaking)",
        avgScore: avg(speakingScores),
        attempts: speakingScores.length,
        completed: speakingCompleted.length,
      },
      {
        id: "exams",
        label: "Certámenes",
        avgScore: avg(examScores),
        attempts: examAttempted,
        completed: examPassed,
      },
    ];

    const measurableSkills = skills.filter((s) => s.avgScore !== null);
    const weakestSkill = measurableSkills.length
      ? [...measurableSkills].sort((a, b) => (a.avgScore - b.avgScore) || (a.completed - b.completed))[0]
      : null;

    return {
      topError,
      errorBreakdown: errorBreakdown.slice(0, 4),
      hardWords,
      weakestSkill,
      skills,
      measurableCount: measurableSkills.length,
      summary: {
        readingCompleted: completed.length,
        listeningCompleted: listeningCompleted.length,
        speakingCompleted: speakingCompleted.length,
        leitner: leitnerBoxCounts,
        diagnosticLevel: diagnostic?.recommendedLevel || null,
        diagnosticUnit: diagnostic?.recommendedUnit || null,
      },
    };
  }

  function readSnapshotFromStorage(storage) {
    if (!storage || typeof storage.get !== "function") return {};
    const keys = storage.KEYS || {};
    return {
      completed: storage.get(keys.COMPLETED?.key || "readbook_completed_v1", []),
      listeningCompleted: typeof storage.getListeningCompleted === "function"
        ? storage.getListeningCompleted()
        : storage.get(keys.LISTENING_COMPLETED?.key || "readbook_listening_completed_v1", []),
      speakingCompleted: typeof storage.getSpeakingCompleted === "function"
        ? storage.getSpeakingCompleted()
        : storage.get(keys.SPEAKING_COMPLETED?.key || "readbook_speaking_completed_v1", []),
      quizStats: typeof storage.getQuizStats === "function"
        ? storage.getQuizStats()
        : storage.get(keys.QUIZ_STATS?.key || "readbook_quiz_stats_v1", {}),
      speakingStats: typeof storage.getSpeakingStats === "function"
        ? storage.getSpeakingStats()
        : storage.get(keys.SPEAKING_STATS?.key || "readbook_speaking_stats_v1", {}),
      leitner: storage.get(keys.LEITNER?.key || "readbook_leitner_v1", { version: 1, boxes: {} }),
      diagnostic: storage.get(keys.DIAGNOSTIC?.key || "readbook_diagnostic_v1", null),
      examPractice: storage.get(keys.EXAM_PRACTICE?.key || "readbook_exam_practice_v1", {}),
    };
  }

  function makeEl(doc, tag, className, text) {
    const node = doc.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function render(container, opts = {}) {
    if (!container) return null;
    const doc = container.ownerDocument;
    const storage = opts.storage || (typeof window !== "undefined" ? window.ReadBook?.storage : null);
    const snapshot = opts.snapshot || readSnapshotFromStorage(storage);
    const report = analyzeLearningData(snapshot);

    const wrap = makeEl(doc, "div", "learning-report-wrap");

    const header = makeEl(doc, "div", "learning-report-head");
    const title = makeEl(doc, "h3", "learning-report-title", opts.title || "Informe de aprendizaje");
    const refreshBtn = makeEl(doc, "button", "ctrl-btn learning-report-refresh", "↻ Actualizar");
    refreshBtn.type = "button";
    refreshBtn.addEventListener("click", () => render(container, opts));
    header.append(title, refreshBtn);
    wrap.append(header);

    // Summary row
    const summaryP = makeEl(
      doc,
      "p",
      "status-bar learning-report-summary",
      `Completadas — Lectura: ${report.summary.readingCompleted} · Listening: ${report.summary.listeningCompleted} · Speaking: ${report.summary.speakingCompleted} · Tarjetas Leitner: ${report.summary.leitner.total} (C1: ${report.summary.leitner[1]}, C2: ${report.summary.leitner[2]}, C3: ${report.summary.leitner[3]})` +
        (report.summary.diagnosticLevel ? ` · Diagnóstico: ${report.summary.diagnosticLevel}` : "")
    );
    wrap.append(summaryP);

    const grid = makeEl(doc, "div", "learning-report-grid");

    // Card 1: Top Error
    const errCard = makeEl(doc, "section", "learning-report-card");
    errCard.append(makeEl(doc, "h4", "learning-report-card-title", "Tu error más frecuente"));
    if (report.topError) {
      errCard.append(
        makeEl(
          doc,
          "p",
          "learning-report-kpi",
          `${report.topError.label} (${report.topError.miss} fallo${report.topError.miss === 1 ? "" : "s"} de ${report.topError.total}, ${report.topError.errorRate}% de error)`
        ),
        makeEl(doc, "p", "learning-report-tip", report.topError.tip)
      );
      if (report.errorBreakdown.length > 1) {
        const list = makeEl(doc, "ul", "learning-report-list");
        for (const item of report.errorBreakdown.slice(1)) {
          list.append(makeEl(doc, "li", "", `${item.label}: ${item.miss}/${item.total} fallos (${item.errorRate}%)`));
        }
        errCard.append(list);
      }
    } else {
      errCard.append(
        makeEl(
          doc,
          "p",
          "learning-report-empty",
          "Aún no hay errores registrados en cuestionarios. Al comprobar tus respuestas de Lectura o Listening, verás aquí qué tipo de pregunta te cuesta más."
        )
      );
    }

    // Card 2: Hard Words
    const wordsCard = makeEl(doc, "section", "learning-report-card");
    wordsCard.append(makeEl(doc, "h4", "learning-report-card-title", "Palabras que no consolidas"));
    if (report.hardWords.length) {
      const list = makeEl(doc, "ul", "learning-report-list");
      for (const w of report.hardWords.slice(0, 6)) {
        const parts = [];
        if (w.es) parts.push(w.es);
        const flags = [];
        if (w.misses > 0) flags.push(`${w.misses} fallo${w.misses === 1 ? "" : "s"} Leitner`);
        if (w.lookups > 0) flags.push(`${w.lookups} consulta${w.lookups === 1 ? "" : "s"}`);
        if (w.speakingBad > 0) flags.push(`${w.speakingBad} en Speaking`);
        list.append(
          makeEl(
            doc,
            "li",
            "",
            `${w.word}${parts.length ? ` (${parts.join(", ")})` : ""} — ${flags.join(" · ")}`
          )
        );
      }
      wordsCard.append(list);
    } else {
      wordsCard.append(
        makeEl(
          doc,
          "p",
          "learning-report-empty",
          "Todavía no hay palabras marcadas como difíciles. Guarda tarjetas en Leitner o practica Speaking para detectar vocabulario pendiente."
        )
      );
    }

    // Card 3: Weakest Skill
    const skillCard = makeEl(doc, "section", "learning-report-card");
    skillCard.append(makeEl(doc, "h4", "learning-report-card-title", "Destreza más débil"));
    if (report.weakestSkill) {
      const note =
        report.measurableCount < 2
          ? " (solo tienes datos cuantitativos en una destreza; practica otra para comparar)"
          : "";
      skillCard.append(
        makeEl(
          doc,
          "p",
          "learning-report-kpi",
          `${report.weakestSkill.label}: promedio ${report.weakestSkill.avgScore}% en ${report.weakestSkill.attempts} intento${report.weakestSkill.attempts === 1 ? "" : "s"}${note}`
        )
      );
    } else {
      skillCard.append(
        makeEl(
          doc,
          "p",
          "learning-report-empty",
          "Completa al menos un cuestionario de Lectura, Listening o una lección de Speaking para comparar tus destrezas."
        )
      );
    }
    const skillList = makeEl(doc, "ul", "learning-report-list");
    for (const sk of report.skills) {
      const scoreTxt = sk.avgScore !== null ? `${sk.avgScore}% prom. (${sk.attempts} int.)` : "sin intentos";
      skillList.append(makeEl(doc, "li", "", `${sk.label}: ${scoreTxt} · ${sk.completed} aprobada${sk.completed === 1 ? "" : "s"}`));
    }
    skillCard.append(skillList);

    grid.append(errCard, wordsCard, skillCard);
    wrap.append(grid);
    container.replaceChildren(wrap);
    return report;
  }

  return {
    ERROR_TYPE_META,
    analyzeLearningData,
    readSnapshotFromStorage,
    render,
  };
});
