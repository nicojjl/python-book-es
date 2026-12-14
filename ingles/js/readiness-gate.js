"use strict";

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookReadiness = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const HUMAN_VERIFY_KEY = "pybook.ingles.humanReview.v1";
  const PASS_THRESHOLD = 65;
  const MARGIN_THRESHOLD = 70; // Margen >= 5% sobre el 65% de aprobado por destreza

  function loadHumanReviews() {
    try {
      const raw = typeof window !== "undefined" && window.localStorage ? window.localStorage.getItem(HUMAN_VERIFY_KEY) : null;
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function setHumanReview(level, skill, verified) {
    const data = loadHumanReviews();
    data[level] = data[level] || { Writing: false, Speaking: false };
    data[level][skill] = Boolean(verified);
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(HUMAN_VERIFY_KEY, JSON.stringify(data));
      }
    } catch {
      // Sin almacenamiento disponible
    }
    return data;
  }

  function evaluateLevelReadiness(level, records, humanReviewsInput) {
    const all = Object.values(records || {});
    const humanReviews = (humanReviewsInput || loadHumanReviews())[level] || { Writing: false, Speaking: false };

    // Simulacros completos nuevos en condiciones de examen (sin contingencia de lectura, con temporizador/condiciones)
    const qualifyingExams = all.filter((entry) => {
      if (!entry || entry.level !== level) return false;
      const isFull = entry.scope === "full" || entry.mode === "complete" || entry.isFullExam === true;
      const completed = entry.status === "passed" || entry.status === "submitted";
      const usedContingency = entry.listeningContingency === true || entry.listeningMode === "reading-contingency";
      const examConditions = entry.examConditions !== false && !usedContingency;
      return isFull && completed && examConditions;
    });

    // Verificar margen sobre aprobado por destreza objetiva
    const objectiveSkills = level === "B2" || level === "C1" || level === "C2"
      ? ["Reading", "Use of English", "Listening"]
      : ["Reading", "Listening"];

    const skillStatus = {};
    let allObjectiveWithMargin = qualifyingExams.length >= 2;

    for (const sk of objectiveSkills) {
      const pcts = qualifyingExams
        .map((e) => e.skillPcts?.[sk] ?? e.objPct)
        .filter((v) => typeof v === "number" && Number.isFinite(v));
      const latest2 = pcts.slice(-2);
      const hasMargin = latest2.length >= 2 && latest2.every((v) => v >= MARGIN_THRESHOLD);
      if (!hasMargin) allObjectiveWithMargin = false;
      skillStatus[sk] = {
        attemptsWithMargin: latest2.filter((v) => v >= MARGIN_THRESHOLD).length,
        latestPct: latest2.length ? latest2[latest2.length - 1] : null,
        ok: hasMargin
      };
    }

    const writingVerified = Boolean(humanReviews.Writing);
    const speakingVerified = Boolean(humanReviews.Speaking);
    skillStatus.Writing = { verified: writingVerified, label: writingVerified ? "Verificado por persona" : "Sin verificar (requiere revisión humana)" };
    skillStatus.Speaking = { verified: speakingVerified, label: speakingVerified ? "Verificado por persona" : "Sin verificar (requiere revisión humana)" };

    const ready = qualifyingExams.length >= 2 && allObjectiveWithMargin && writingVerified && speakingVerified;
    let color = "red";
    let statusLabel = "En preparación";
    let reason = `Llevas ${qualifyingExams.length} de 2 simulacros completos nuevos en condiciones de examen con margen (>= ${MARGIN_THRESHOLD}%).`;

    if (ready) {
      color = "green";
      statusLabel = "Listo para rendir";
      reason = "Cumples 2 simulacros completos en condiciones de examen con margen sobre el aprobado en cada destreza y revisión humana de Writing/Speaking.";
    } else if (qualifyingExams.length >= 2 && allObjectiveWithMargin) {
      color = "amber";
      statusLabel = "Pendiente de revisión humana";
      reason = "Aprobaste con margen las destrezas objetivas en 2 simulacros, pero Writing o Speaking siguen 'sin verificar' sin revisión humana.";
    } else if (qualifyingExams.length >= 1) {
      color = "amber";
      statusLabel = "En progreso";
      reason = `Llevas ${qualifyingExams.length} simulacro(s) completo(s) válido(s); necesitas 2 distintos con >= ${MARGIN_THRESHOLD}% en cada destreza objetiva y revisión humana de Writing/Speaking.`;
    }

    return {
      level,
      color,
      statusLabel,
      reason,
      qualifyingCount: qualifyingExams.length,
      requiredCount: 2,
      passThreshold: PASS_THRESHOLD,
      marginThreshold: MARGIN_THRESHOLD,
      skillStatus
    };
  }

  return {
    PASS_THRESHOLD,
    MARGIN_THRESHOLD,
    loadHumanReviews,
    setHumanReview,
    evaluateLevelReadiness
  };
});
