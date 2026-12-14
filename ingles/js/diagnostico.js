/**
 * Motor del Diagnóstico adaptativo multi-destreza A1–C2 (ReadBookDiagnostic).
 * Evalúa Lectura (hasta C2), Uso del idioma (A1–C2) y Listening (A1–C2),
 * reportando nivel estimado e incertidumbre por destreza sin prometer puntaje oficial.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookDiagnostic = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

  function uncertaintyBand(level, pct, sampleSize) {
    const idx = Math.max(0, LEVELS.indexOf(level));
    const low = LEVELS[Math.max(0, idx - 1)];
    const high = LEVELS[Math.min(LEVELS.length - 1, idx + 1)];
    if (sampleSize >= 8 && (pct >= 85 || pct <= 25)) {
      return `±0.5 subnivel (entorno ${level})`;
    }
    if (pct >= 75) {
      return `${level}–${high} (±1 banda)`;
    }
    if (pct <= 40) {
      return `${low}–${level} (±1 banda)`;
    }
    return `${low}–${high} (±1 banda)`;
  }

  function estimateReadingSkill(scores) {
    if (scores.c2) {
      const c2Pct = scores.c2.pct;
      if (c2Pct >= 75) return { level: "C2", uncertainty: uncertaintyBand("C2", c2Pct, 12), unit: "Unidad 1 (Consolidación C2)", startUnit: 1 };
      return { level: "C1", uncertainty: uncertaintyBand("C1", c2Pct, 12), unit: "Unidad 3 (Puente C1 → C2)", startUnit: 3 };
    }
    if (scores.c1) {
      const c1Pct = scores.c1.pct;
      if (c1Pct >= 75) return { level: "C1", uncertainty: uncertaintyBand("C1", c1Pct, 10), unit: "Unidad 2 (Dominio C1)", startUnit: 2 };
      if (c1Pct >= 50) return { level: "C1", uncertainty: "B2–C1 (±1 banda)", unit: "Unidad 1 (Inicio C1)", startUnit: 1 };
      return { level: "B2", uncertainty: "B2–C1 (±1 banda)", unit: "Unidad 3 (Cierre B2)", startUnit: 3 };
    }
    if (scores.b2) {
      const b2Pct = scores.b2.pct;
      if (b2Pct >= 75) return { level: "B2", uncertainty: uncertaintyBand("B2", b2Pct, 8), unit: "Unidad 2 (B2 intermedio-alto)", startUnit: 2 };
      if (b2Pct >= 50) return { level: "B2", uncertainty: "B1–B2 (±1 banda)", unit: "Unidad 1 (Inicio B2)", startUnit: 1 };
      return { level: "B1", uncertainty: "B1–B2 (±1 banda)", unit: "Unidad 2 (Consolidación B1)", startUnit: 2 };
    }
    if (scores.a1) {
      const a1Pct = scores.a1.pct;
      if (a1Pct >= 75) return { level: "A1", uncertainty: "A1–A2 (±1 banda)", unit: "Unidad 4 (Puente hacia A2)", startUnit: 4 };
      return { level: "A1", uncertainty: uncertaintyBand("A1", a1Pct, 8), unit: "Unidad 1 (Primer contacto)", startUnit: 1 };
    }
    const basePct = scores.a2b1 ? scores.a2b1.pct : 50;
    return { level: "A2", uncertainty: "A2–B1 (±1 banda)", unit: "Unidad 1 (Lectura práctica A2)", startUnit: 1, pct: basePct };
  }

  function estimateLinearSkill(scoreObj, totalItems) {
    if (!scoreObj || !scoreObj.total) {
      return { level: "A1", uncertainty: "A1–C2 (sin muestra)", correct: 0, total: 0 };
    }
    const ratio = scoreObj.correct / Math.max(1, scoreObj.total || totalItems);
    let level = "A1";
    if (ratio >= 0.9) level = "C2";
    else if (ratio >= 0.75) level = "C1";
    else if (ratio >= 0.6) level = "B2";
    else if (ratio >= 0.45) level = "B1";
    else if (ratio >= 0.25) level = "A2";
    return {
      level,
      uncertainty: uncertaintyBand(level, ratio * 100, scoreObj.total),
      correct: scoreObj.correct,
      total: scoreObj.total,
    };
  }

  function computeMultiSkillProfile(scores) {
    const reading = estimateReadingSkill(scores);
    const useOfEnglish = estimateLinearSkill(scores.use, 6);
    const listening = estimateLinearSkill(scores.listening, 4);

    // Nivel global conservador: promedio ponderado (Lectura 45 %, Uso 30 %, Listening 25 %)
    const idxR = LEVELS.indexOf(reading.level);
    const idxU = LEVELS.indexOf(useOfEnglish.level);
    const idxL = LEVELS.indexOf(listening.level);
    const weightedIdx = Math.round(idxR * 0.45 + idxU * 0.30 + idxL * 0.25);
    const recommendedLevel = LEVELS[Math.max(0, Math.min(LEVELS.length - 1, weightedIdx))];
    const startUnit = recommendedLevel === reading.level ? reading.startUnit : 1;
    const recommendedUnit = recommendedLevel === reading.level ? reading.unit : "Unidad 1";

    return {
      recommendedLevel,
      recommendedUnit,
      startUnit,
      skills: {
        reading: {
          label: "Lectura",
          level: reading.level,
          uncertainty: reading.uncertainty,
        },
        useOfEnglish: {
          label: "Uso del idioma",
          level: useOfEnglish.level,
          uncertainty: useOfEnglish.uncertainty,
          correct: useOfEnglish.correct,
          total: useOfEnglish.total,
        },
        listening: {
          label: "Listening",
          level: listening.level,
          uncertainty: listening.uncertainty,
          correct: listening.correct,
          total: listening.total,
        },
      },
    };
  }

  function speakText(text, btn) {
    if (typeof window === "undefined") return;
    if (window.ReadBookVoices && typeof window.ReadBookVoices.speak === "function") {
      window.ReadBookVoices.speak(text, { rate: 0.95 });
      return;
    }
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== "function") {
      if (btn) btn.textContent = "Audio no disponible · usa la transcripción";
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new window.SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    } catch {
      if (btn) btn.textContent = "Audio no disponible · usa la transcripción";
    }
  }

  function init() {
    if (typeof document === "undefined") return;
    const app = document.getElementById("diagnostic-app");
    if (!app) return;

    const storage = window.ReadBook?.storage;
    const DIAG_KEY = window.ReadBookEval?.PROGRESS_KEYS?.diagnostic || "readbook_diagnostic_v1";

    const savedBanner = document.getElementById("diag-saved-banner");
    const finalSection = document.getElementById("diag-final-result");
    const resultTitle = document.getElementById("diag-result-title");
    const resultSummary = document.getElementById("diag-result-summary");
    const resultBreakdown = document.getElementById("diag-result-breakdown");
    const skillBreakdownEl = document.getElementById("diag-skill-breakdown");
    const startLink = document.getElementById("diag-start-link");
    const retryBtn = document.getElementById("diag-retry-btn");
    const goC1Btn = document.getElementById("diag-go-c1-btn");
    const stopB2Btn = document.getElementById("diag-stop-b2-btn");
    const b2ChoiceMsg = document.getElementById("diag-b2-choice-msg");
    const goC2Btn = document.getElementById("diag-go-c2-btn");
    const stopC1Btn = document.getElementById("diag-stop-c1-btn");
    const c1ChoiceMsg = document.getElementById("diag-c1-choice-msg");

    const stages = {
      a2b1: document.getElementById("diag-stage-a2b1"),
      a1: document.getElementById("diag-stage-a1"),
      b2: document.getElementById("diag-stage-b2"),
      b2choice: document.getElementById("diag-stage-b2-choice"),
      c1: document.getElementById("diag-stage-c1"),
      c1choice: document.getElementById("diag-stage-c1-choice"),
      c2: document.getElementById("diag-stage-c2"),
      use: document.getElementById("diag-stage-use"),
      listening: document.getElementById("diag-stage-listening"),
    };

    const sessionScores = {};

    function setActiveStage(key) {
      Object.entries(stages).forEach(([k, el]) => {
        if (!el) return;
        el.classList.toggle("hidden", k !== key);
      });
      document.querySelectorAll("#diag-progress-bar .diag-pill").forEach((pill) => {
        const pillKey = pill.dataset.pill;
        pill.classList.toggle(
          "is-active",
          pillKey === key ||
            (key === "b2choice" && pillKey === "b2") ||
            (key === "c1choice" && pillKey === "c1")
        );
      });
    }

    function renderSavedBanner(saved) {
      if (!savedBanner) return;
      if (!saved || !saved.recommendedLevel) {
        savedBanner.classList.add("hidden");
        return;
      }
      savedBanner.replaceChildren();
      const dateStr = saved.completedAt ? new Date(saved.completedAt).toLocaleDateString("es-ES") : "";
      const strong1 = document.createElement("strong");
      strong1.textContent = `Último diagnóstico guardado${dateStr ? ` (${dateStr})` : ""}: `;
      const strong2 = document.createElement("strong");
      strong2.textContent = `${saved.recommendedLevel} · ${saved.recommendedUnit || "Unidad 1"}`;
      const tail = document.createTextNode(` — ${saved.summary || ""}`);
      savedBanner.append(strong1, strong2, tail);
      savedBanner.classList.remove("hidden");
    }

    function renderSkillCards(skills) {
      if (!skillBreakdownEl || !skills) return;
      skillBreakdownEl.replaceChildren();
      for (const item of Object.values(skills)) {
        const card = document.createElement("div");
        card.className = "learning-report-card";
        const h = document.createElement("h3");
        h.className = "learning-report-card-title";
        h.textContent = item.label;
        const kpi = document.createElement("p");
        kpi.className = "learning-report-kpi";
        kpi.textContent = `Nivel estimado: ${item.level}`;
        const unc = document.createElement("p");
        unc.className = "learning-report-tip";
        unc.textContent = `Incertidumbre: ${item.uncertainty}` +
          (typeof item.total === "number" && item.total > 0 ? ` (${item.correct}/${item.total} aciertos)` : "");
        card.append(h, kpi, unc);
        skillBreakdownEl.append(card);
      }
    }

    function finishDiagnostic() {
      const profile = computeMultiSkillProfile(sessionScores);
      const level = profile.recommendedLevel;
      const startUnit = profile.startUnit || 1;
      const unit = profile.recommendedUnit;
      const targetHash = `#ingles-${level.toLowerCase()}-u${startUnit}-l1`;
      const summary =
        `Nivel global sugerido ${level} (${unit}). Estimación orientativa del curso con margen de incertidumbre por destreza; no equivale a un puntaje ni certificado oficial.`;

      const record = {
        schemaVersion: 2,
        recommendedLevel: level,
        recommendedUnit: unit,
        targetHash,
        summary,
        skills: profile.skills,
        scores: { ...sessionScores },
        completedAt: new Date().toISOString(),
      };

      if (storage && typeof storage.set === "function") storage.set(DIAG_KEY, record);
      else {
        try { localStorage.setItem(DIAG_KEY, JSON.stringify(record)); } catch { /* noop */ }
      }

      // Refrescar plan semanal si está montado en esta página
      const plannerRoot = document.getElementById("study-goal-root");
      if (plannerRoot && window.ReadBookPlanner) {
        window.ReadBookPlanner.mountPlanner(plannerRoot, { storage, basePrefix: "" });
      }

      renderSavedBanner(record);
      Object.values(stages).forEach((el) => el && el.classList.add("hidden"));
      if (resultTitle) resultTitle.textContent = `Recomendación inicial: ${level} · ${unit}`;
      if (resultSummary) resultSummary.textContent = summary;
      renderSkillCards(profile.skills);
      if (resultBreakdown) {
        const parts = Object.entries(sessionScores).map(([st, sc]) => `${st.toUpperCase()}: ${sc.correct}/${sc.total} (${Math.round(sc.pct)}%)`);
        resultBreakdown.textContent = `Etapas completadas: ${parts.join(" · ")}.`;
      }
      if (startLink) {
        startLink.href = level === "A1" && startUnit === 1 ? "index.html" : `${level.toLowerCase()}/u${startUnit}-l1.html`;
        startLink.textContent = `Ir a Inglés ${level} · Unidad ${startUnit} →`;
      }
      if (finalSection) finalSection.classList.remove("hidden");
    }

    function gradeStageForm(form) {
      const questions = Array.from(form.querySelectorAll("fieldset.quiz-question"));
      const errEl = form.querySelector(".diag-error");
      const unanswered = [];
      questions.forEach((fs, idx) => {
        if (!fs.querySelector('input[type="radio"]:checked')) unanswered.push(idx + 1);
      });
      if (unanswered.length) {
        if (errEl) errEl.textContent = `Responde todas las preguntas antes de continuar (faltan: ${unanswered.join(", ")}).`;
        return null;
      }
      if (errEl) errEl.textContent = "";

      let correct = 0;
      questions.forEach((fs) => {
        const expected = fs.dataset.answer;
        const checked = fs.querySelector('input[type="radio"]:checked');
        const label = checked?.closest("label.quiz-option");
        const fb = fs.querySelector(".quiz-feedback");
        const isOk = checked && checked.value === expected;
        if (isOk) correct++;
        if (fb) {
          fb.textContent = (isOk ? "✓ " : "✗ ") + (label?.dataset.feedback || "");
          fb.className = `quiz-feedback ${isOk ? "is-ok" : "is-err"}`;
        }
      });
      return { correct, total: questions.length, pct: (100 * correct) / Math.max(1, questions.length) };
    }

    function resetDiagnostic() {
      Object.keys(sessionScores).forEach((k) => delete sessionScores[k]);
      app.querySelectorAll("form.diag-form").forEach((form) => {
        form.reset();
        form.querySelectorAll(".quiz-feedback").forEach((fb) => {
          fb.textContent = "";
          fb.className = "quiz-feedback";
        });
        const errEl = form.querySelector(".diag-error");
        if (errEl) errEl.textContent = "";
      });
      if (finalSection) finalSection.classList.add("hidden");
      setActiveStage("a2b1");
    }

    // Bind audio & transcript buttons for Listening stage
    app.querySelectorAll(".diag-audio-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.dataset.audioText || "";
        if (text) speakText(text, btn);
      });
    });

    app.querySelectorAll("form.diag-form").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const stage = form.dataset.stageForm;
        const res = gradeStageForm(form);
        if (!res) return;
        sessionScores[stage] = res;

        if (stage === "a2b1") {
          if (res.correct <= 2) setActiveStage("a1");
          else if (res.correct >= 3) setActiveStage("b2");
        } else if (stage === "a1") {
          setActiveStage("use");
        } else if (stage === "b2") {
          if (res.correct >= 3 && stages.b2choice) {
            if (b2ChoiceMsg) {
              b2ChoiceMsg.textContent = `Obtuviste ${res.correct}/4 en B2. Puedes probar la etapa C1 o pasar directo a Uso del idioma y Listening.`;
            }
            setActiveStage("b2choice");
          } else {
            setActiveStage("use");
          }
        } else if (stage === "c1") {
          if (res.correct >= 3 && stages.c1choice) {
            if (c1ChoiceMsg) {
              c1ChoiceMsg.textContent = `Obtuviste ${res.correct}/4 en C1. ¿Quieres intentar la etapa C2 o pasar a Uso del idioma y Listening?`;
            }
            setActiveStage("c1choice");
          } else {
            setActiveStage("use");
          }
        } else if (stage === "c2") {
          setActiveStage("use");
        } else if (stage === "use") {
          setActiveStage("listening");
        } else if (stage === "listening") {
          finishDiagnostic();
        }
      });
    });

    if (goC1Btn) goC1Btn.addEventListener("click", () => setActiveStage("c1"));
    if (stopB2Btn) stopB2Btn.addEventListener("click", () => setActiveStage("use"));
    if (goC2Btn) goC2Btn.addEventListener("click", () => setActiveStage("c2"));
    if (stopC1Btn) stopC1Btn.addEventListener("click", () => setActiveStage("use"));
    if (retryBtn) retryBtn.addEventListener("click", resetDiagnostic);

    const existing = storage && typeof storage.getDiagnostic === "function" ? storage.getDiagnostic() : null;
    renderSavedBanner(existing);
    setActiveStage("a2b1");
  }

  if (typeof document !== "undefined" && typeof window !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
      init();
    }
  }

  return {
    LEVELS,
    uncertaintyBand,
    estimateReadingSkill,
    estimateLinearSkill,
    computeMultiSkillProfile,
    init,
  };
});
