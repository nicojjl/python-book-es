/**
 * Orquestador de sesión y UI para Inglés · Speaking (ReadBookSpeaking).
 * Patrón IIFE/UMD con AbortController y DOM seguro sin innerHTML sin escapar.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(root);
  } else if (typeof define === "function" && define.amd) {
    define([], () => factory(root));
  } else {
    root.ReadBookSpeaking = factory(root);
  }
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const TYPE_LABELS = Object.freeze({
    "repeat": "Repetir",
    "read-aloud": "Leer en voz alta",
    "shadowing": "Shadowing",
    "minimal-pair": "Par mínimo",
    "tongue-twister": "Trabalenguas",
    "answer": "Responder",
    "describe": "Describir",
    "roleplay": "Juego de rol",
    "translate-say": "Traducir y decir",
    "number-say": "Decir números",
    "stress-intonation": "Acento y entonación",
  });

  let activeAbort = null;
  let activeRecognizer = null;
  let activeRefresh = null;

  function el(doc, tag, attrs = {}, text = "") {
    const node = doc.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "className") node.className = v;
      else if (v === true) node.setAttribute(k, "");
      else node.setAttribute(k, String(v));
    }
    if (text) node.textContent = text;
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function stop() {
    if (activeAbort) {
      activeAbort.abort();
      activeAbort = null;
    }
    if (activeRecognizer) {
      if (typeof activeRecognizer.destroy === "function") activeRecognizer.destroy();
      else activeRecognizer.stop();
      activeRecognizer = null;
    }
    if (root.speechSynthesis) {
      try {
        root.speechSynthesis.cancel();
      } catch {
        // noop
      }
    }
  }

  function refreshProgress() {
    if (typeof activeRefresh === "function") activeRefresh();
  }

  function mount(container = root.document, onProgressChange) {
    stop();
    const doc = container.ownerDocument || root.document;
    const lessonEl = container.querySelector("[data-speaking-lesson]");
    const sessionEl = container.querySelector("[data-speaking-session]");
    if (!lessonEl || !sessionEl) return null;

    const lessonId = lessonEl.getAttribute("data-speaking-lesson") || "";
    const levelMatch = lessonId.match(/speaking-([a-c][12])/i);
    const lessonLevel = levelMatch ? levelMatch[1].toUpperCase() : "A1";
    let exercises = [];
    try {
      exercises = JSON.parse(sessionEl.getAttribute("data-exercises") || "[]");
    } catch {
      exercises = [];
    }
    if (!Array.isArray(exercises) || exercises.length === 0) return null;

    const controller = new AbortController();
    activeAbort = controller;
    const { signal } = controller;
    const storage = root.ReadBook?.storage;
    const voicesMod = root.ReadBookVoices;
    const recMod = root.ReadBookSpeechRec;
    const scoreMod = root.ReadBookSpeakingScore;

    let currentIdx = 0;
    const scoresByEx = new Map();

    const card = el(doc, "section", { className: "speaking-card", "aria-label": "Práctica oral" });
    const progressRow = el(doc, "div", { className: "speaking-progress-row" });
    const counterSpan = el(doc, "span");
    const statusSpan = el(doc, "span", { role: "status", "aria-live": "polite" });
    progressRow.append(counterSpan, statusSpan);

    const typeBadge = el(doc, "span", { className: "speaking-type-badge" });
    const promptEl = el(doc, "p", { className: "speaking-prompt-es" });
    const targetBox = el(doc, "div", { className: "speaking-target-box" });
    const targetEn = el(doc, "p", { className: "speaking-target-en", lang: "en" });
    const targetIpa = el(doc, "p", { className: "speaking-ipa" });
    targetBox.append(targetEn, targetIpa);

    const controlsRow = el(doc, "div", { className: "speaking-controls" });
    const voiceStatus = el(doc, "p", { className: "speaking-ipa" });

    const inputRow = el(doc, "div", { className: "speaking-input-row" });
    const micBtn = el(doc, "button", { type: "button", className: "is-primary" }, "🎙️ Grabar respuesta");
    const textInput = el(doc, "input", {
      type: "text",
      "aria-label": "Escribir respuesta en inglés",
      placeholder: "O escribe lo que dirías en inglés...",
      autocomplete: "off",
      spellcheck: "false",
    });
    const evalBtn = el(doc, "button", { type: "button" }, "Evaluar");
    inputRow.append(micBtn, textInput, evalBtn);

    const volumeMeter = el(doc, "progress", {
      className: "speaking-volume-meter",
      max: "100",
      value: "0",
      "aria-label": "Nivel de entrada del micrófono",
      hidden: true,
    });
    const privacyEl = el(doc, "p", { className: "speaking-privacy", hidden: true });

    const hintBtn = el(doc, "button", { type: "button", "aria-expanded": "false" }, "Ver pista");
    const hintBox = el(doc, "p", { className: "speaking-hint", hidden: true });

    const tokensBox = el(doc, "div", { className: "speaking-word-tokens", "aria-live": "polite" });
    const feedbackEl = el(doc, "p", { className: "speaking-feedback", role: "status", "aria-live": "polite" });
    const tipsList = el(doc, "ul", { className: "speaking-tips", hidden: true });

    const vocabHeading = el(doc, "h3", {}, "Vocabulario clave");
    const vocabList = el(doc, "ul", { className: "speaking-vocab-list" });

    const navRow = el(doc, "div", { className: "speaking-nav-row" });
    const prevBtn = el(doc, "button", { type: "button" }, "← Anterior");
    const nextBtn = el(doc, "button", { type: "button" }, "Siguiente →");
    navRow.append(prevBtn, nextBtn);

    card.append(
      progressRow,
      typeBadge,
      promptEl,
      targetBox,
      controlsRow,
      voiceStatus,
      inputRow,
      volumeMeter,
      privacyEl,
      hintBtn,
      hintBox,
      tokensBox,
      feedbackEl,
      tipsList,
      vocabHeading,
      vocabList,
      navRow
    );
    clearNode(sessionEl);
    sessionEl.appendChild(card);

    function updateCompletionBanner() {
      const done = storage?.getSpeakingCompleted?.() || [];
      const isDone = done.includes(lessonId);
      const stats = storage?.getSpeakingStats?.()?.[lessonId];
      if (isDone) {
        statusSpan.textContent = stats
          ? `✓ Completada · Mejor puntaje: ${stats.bestScore}%`
          : "✓ Lección completada";
      } else if (stats && stats.attempts > 0) {
        statusSpan.textContent = `Intentos: ${stats.attempts} · Mejor: ${stats.bestScore}%`;
      } else {
        statusSpan.textContent = `0 / ${exercises.length} evaluados`;
      }
    }
    activeRefresh = updateCompletionBanner;

    function renderLiveTokens(interimText) {
      if (!scoreMod || typeof scoreMod.scoreLive !== "function") return;
      const ex = exercises[currentIdx];
      const live = scoreMod.scoreLive(ex.target_en, interimText, { level: lessonLevel });
      clearNode(tokensBox);
      for (const item of live.words) {
        tokensBox.appendChild(
          el(doc, "span", { className: "speaking-token", "data-status": item.state, lang: "en" }, item.target)
        );
      }
    }

    function evaluateText(recognitionInput) {
      const ex = exercises[currentIdx];
      const threshold = Number(ex.pass_threshold) || 70;
      const result = scoreMod
        ? scoreMod.scoreUtterance(ex.target_en, recognitionInput, { passThreshold: threshold, level: lessonLevel })
        : { score: 0, passed: false, words: [], wordStats: {}, tips_es: [] };

      scoresByEx.set(ex.id, result.score);
      clearNode(tokensBox);
      for (const item of result.words) {
        tokensBox.appendChild(
          el(
            doc,
            "span",
            {
              className: "speaking-token",
              "data-status": item.state || item.status,
              title: item.reason_es || undefined,
              lang: "en",
            },
            item.target || item.word
          )
        );
      }

      feedbackEl.className = `speaking-feedback ${result.passed ? "is-pass" : "is-fail"}`;
      feedbackEl.textContent = result.passed
        ? `Puntaje estimado: ${result.score}% (aprobado, mínimo ${threshold}%).`
        : `Puntaje estimado: ${result.score}% (necesitas al menos ${threshold}%). Intenta de nuevo.`;

      clearNode(tipsList);
      const tips = Array.isArray(result.tips_es) ? result.tips_es : [];
      tipsList.hidden = tips.length === 0;
      for (const tip of tips) {
        tipsList.appendChild(el(doc, "li", {}, tip));
      }

      if (storage && typeof storage.recordSpeakingResult === "function") {
        const avgScore = Math.round(
          Array.from(scoresByEx.values()).reduce((sum, s) => sum + s, 0) / exercises.length
        );
        storage.recordSpeakingResult(lessonId, {
          score: scoresByEx.size >= exercises.length ? avgScore : result.score,
          wordStats: result.wordStats,
          passThreshold: scoresByEx.size >= exercises.length ? threshold : 101,
        });
        updateCompletionBanner();
        if (typeof onProgressChange === "function") onProgressChange();
      }
    }

    function renderExercise() {
      const ex = exercises[currentIdx];
      counterSpan.textContent = `Ejercicio ${currentIdx + 1} de ${exercises.length}`;
      typeBadge.textContent = TYPE_LABELS[ex.type] || ex.type;
      promptEl.textContent = ex.prompt_es || "";
      targetEn.textContent = ex.target_en || "";
      targetIpa.textContent = ex.ipa ? `IPA: ${ex.ipa}` : "";
      targetIpa.hidden = !ex.ipa;

      clearNode(controlsRow);
      const models = Array.isArray(ex.audio_models) && ex.audio_models.length ? ex.audio_models : [ex.accent || "en-US"];
      for (const acc of models) {
        const flag = voicesMod ? voicesMod.accentFlag(acc) : "";
        const label = voicesMod ? voicesMod.accentLabel(acc) : acc;
        const playBtn = el(doc, "button", { type: "button" }, `🔊 Modelo ${flag} ${label}`.trim());
        playBtn.addEventListener(
          "click",
          () => {
            if (!voicesMod) return;
            const res = voicesMod.speakText(ex.target_en, { accent: acc, rate: 1 });
            voiceStatus.textContent = res?.simulated ? "Acento simulado por el navegador" : "Voz nativa del sistema";
          },
          { signal }
        );
        controlsRow.appendChild(playBtn);
      }

      const slowRate = Number(ex.slow_rate) || 0.85;
      const slowBtn = el(doc, "button", { type: "button" }, `🐢 Lento (${slowRate}×)`);
      slowBtn.addEventListener(
        "click",
        () => {
          if (!voicesMod) return;
          const res = voicesMod.speakText(ex.target_en, { accent: ex.accent || "en-US", rate: slowRate });
          voiceStatus.textContent = res?.simulated ? "Acento simulado por el navegador" : "Voz nativa del sistema";
        },
        { signal }
      );
      controlsRow.appendChild(slowBtn);

      hintBox.textContent = ex.hints_es || "";
      hintBox.hidden = true;
      hintBtn.hidden = !ex.hints_es;
      hintBtn.setAttribute("aria-expanded", "false");

      clearNode(vocabList);
      const vocab = Array.isArray(ex.vocab) ? ex.vocab : [];
      vocabHeading.hidden = vocab.length === 0;
      for (const v of vocab) {
        const txt = `${v.w} (${v.pos || "pal."}) — ${v.es}${v.ipa ? ` ${v.ipa}` : ""}`;
        vocabList.appendChild(el(doc, "li", { className: "speaking-vocab-chip" }, txt));
      }

      textInput.value = "";
      clearNode(tokensBox);
      feedbackEl.textContent = "";
      feedbackEl.className = "speaking-feedback";
      clearNode(tipsList);
      tipsList.hidden = true;
      voiceStatus.textContent = "";

      const caps = recMod?.capabilities ? recMod.capabilities() : { supported: Boolean(recMod && recMod.isSupported()), message: "" };
      micBtn.disabled = !caps.supported;
      micBtn.title = caps.supported ? "" : (caps.message || "Usa el campo de texto si tu navegador no soporta micrófono.");
      volumeMeter.hidden = true;
      volumeMeter.value = 0;

      prevBtn.disabled = currentIdx === 0;
      nextBtn.disabled = currentIdx === exercises.length - 1;
      updateCompletionBanner();
    }

    hintBtn.addEventListener(
      "click",
      () => {
        const nextHidden = !hintBox.hidden;
        hintBox.hidden = nextHidden;
        hintBtn.setAttribute("aria-expanded", nextHidden ? "false" : "true");
      },
      { signal }
    );

    evalBtn.addEventListener(
      "click",
      () => {
        if (!textInput.value.trim()) {
          feedbackEl.className = "speaking-feedback is-fail";
          feedbackEl.textContent = "Escribe o graba tu respuesta antes de evaluar.";
          return;
        }
        evaluateText(textInput.value);
      },
      { signal }
    );

    textInput.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          evalBtn.click();
        }
      },
      { signal }
    );

    micBtn.addEventListener(
      "click",
      () => {
        if (!recMod) return;
        const caps = recMod.capabilities ? recMod.capabilities() : { supported: recMod.isSupported(), message: "" };
        if (!caps.supported) {
          feedbackEl.className = "speaking-feedback is-fail";
          feedbackEl.textContent = caps.message || "El reconocimiento de voz no está disponible.";
          return;
        }
        if (activeRecognizer && typeof activeRecognizer.getState === "function") {
          const st = activeRecognizer.getState();
          if (st === "listening" || st === "requesting-permission") {
            activeRecognizer.stop();
            return;
          }
        }
        if (activeRecognizer) {
          if (typeof activeRecognizer.destroy === "function") activeRecognizer.destroy();
          else activeRecognizer.stop();
          activeRecognizer = null;
        }

        const ex = exercises[currentIdx];
        activeRecognizer = recMod.createListener({
          lang: ex.accent || "en-US",
          onPrivacyNotice: (msg) => {
            privacyEl.textContent = msg;
            privacyEl.hidden = false;
          },
          onVolume: (level) => {
            volumeMeter.value = Math.round(Math.max(0, Math.min(1, level)) * 100);
          },
          onInterim: ({ transcript }) => {
            textInput.value = transcript;
            renderLiveTokens(transcript);
          },
          onFinal: ({ transcript, alternatives }) => {
            textInput.value = transcript;
            const finalConfidence = Array.isArray(alternatives) && alternatives[0] && typeof alternatives[0].confidence === "number"
              ? alternatives[0].confidence
              : null;
            evaluateText({ transcript, alternatives: alternatives || [], finalConfidence });
          },
          onState: (nextState) => {
            if (nextState === "requesting-permission") {
              micBtn.textContent = "Solicitando permiso...";
            } else if (nextState === "listening") {
              micBtn.textContent = "⏹ Detener";
              volumeMeter.hidden = false;
            } else if (nextState === "processing") {
              micBtn.textContent = "Procesando...";
            } else if (nextState === "done" || nextState === "error" || nextState === "idle") {
              micBtn.textContent = "🎙️ Grabar respuesta";
              volumeMeter.hidden = true;
              volumeMeter.value = 0;
            }
          },
          onError: ({ message }) => {
            feedbackEl.className = "speaking-feedback is-fail";
            feedbackEl.textContent = message || "Error al usar el micrófono.";
          },
        });
        activeRecognizer.start();
      },
      { signal }
    );

    prevBtn.addEventListener(
      "click",
      () => {
        if (currentIdx > 0) {
          currentIdx -= 1;
          renderExercise();
        }
      },
      { signal }
    );

    nextBtn.addEventListener(
      "click",
      () => {
        if (currentIdx < exercises.length - 1) {
          currentIdx += 1;
          renderExercise();
        }
      },
      { signal }
    );

    renderExercise();
    return { stop, refreshProgress };
  }

  if (root.document && root.document.body?.hasAttribute("data-speaking-standalone")) {
    if (root.document.readyState === "loading") {
      root.document.addEventListener("DOMContentLoaded", () => mount(root.document), { once: true });
    } else {
      mount(root.document);
    }
  }

  return {
    mount,
    stop,
    refreshProgress,
  };
});
