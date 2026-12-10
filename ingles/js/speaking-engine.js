/**
 * Orquestador de sesión y UI para Inglés · Speaking (ReadBookSpeaking).
 * Patrón IIFE/UMD con AbortController y DOM seguro sin innerHTML.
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

  const STATE_LABELS_ES = Object.freeze({
    ok: "bien",
    warn: "mejorable",
    bad: "no se entendió",
    current: "palabra actual",
    pending: "pendiente",
  });

  const VALID_STATES = new Set(["ok", "warn", "bad", "current", "pending"]);

  let activeAbort = null;
  let activeRecognizer = null;
  let activeRefresh = null;
  const activeTimers = new Set();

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

  function clearAllTimers() {
    for (const id of activeTimers) {
      clearTimeout(id);
      clearInterval(id);
    }
    activeTimers.clear();
  }

  function stopMediaAndSpeech() {
    clearAllTimers();
    if (activeRecognizer) {
      if (typeof activeRecognizer.destroy === "function") activeRecognizer.destroy();
      else if (typeof activeRecognizer.stop === "function") activeRecognizer.stop();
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

  function stop() {
    if (activeAbort) {
      activeAbort.abort();
      activeAbort = null;
    }
    stopMediaAndSpeech();
  }

  function refreshProgress() {
    if (typeof activeRefresh === "function") activeRefresh();
  }

  function splitSentences(text) {
    const clean = String(text || "").trim();
    if (!clean) return [];
    const parts = clean.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
    return parts.length > 0 ? parts : [clean];
  }

  function buildWordItems(sentence, scoreMod, level) {
    const rawWords = String(sentence || "").trim().split(/\s+/).filter(Boolean);
    if (scoreMod && typeof scoreMod.scoreLive === "function") {
      const live = scoreMod.scoreLive(sentence, "", { level });
      if (Array.isArray(live.words) && live.words.length > 0) {
        const useRaw = rawWords.length === live.words.length;
        return live.words.map((item, idx) => ({
          display: useRaw ? rawWords[idx] : (item.target || item.word || ""),
          token: item.target || item.word || "",
        }));
      }
    }
    return rawWords.map((w) => ({ display: w, token: w.toLowerCase() }));
  }

  function applyWordState(span, wordText, rawState, reason) {
    const state = VALID_STATES.has(rawState) ? rawState : "pending";
    span.setAttribute("data-state", state);
    span.className = `sp-word is-${state}`;
    const labelSuffix = STATE_LABELS_ES[state] || "pendiente";
    const cleanWord = String(wordText || "").replace(/[.,!?;:"'()¡¿]+$/g, "") || wordText;
    span.setAttribute("aria-label", `${cleanWord}: ${labelSuffix}`);
    if (reason) span.setAttribute("title", reason);
    else span.removeAttribute("title");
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
    let sentenceIdx = 0;
    let sentences = [];
    let activeTargetText = "";
    let redOnlyWords = null;
    let wordSpans = [];
    let currentWordItems = [];
    const scoresByEx = new Map();

    const card = el(doc, "section", { className: "speaking-card", "aria-label": "Práctica oral" });

    const progressRow = el(doc, "div", { className: "speaking-progress-row" });
    const counterSpan = el(doc, "span", { className: "sp-ex-counter" });
    const statusSpan = el(doc, "span", { role: "status", "aria-live": "polite" });
    progressRow.append(counterSpan, statusSpan);

    const sentenceProgressWrap = el(doc, "div", { className: "sp-sentence-progress-wrap", hidden: true });
    const sentenceProgressLabel = el(doc, "span", { className: "sp-sentence-progress-label" });
    const sentenceProgressBar = el(doc, "progress", {
      className: "sp-sentence-progress",
      max: "1",
      value: "1",
      "aria-label": "Progreso de frases del texto",
    });
    sentenceProgressWrap.append(sentenceProgressLabel, sentenceProgressBar);

    const typeBadge = el(doc, "span", { className: "speaking-type-badge" });
    const promptEl = el(doc, "p", { className: "speaking-prompt-es" });

    const targetBox = el(doc, "div", { className: "speaking-target-box" });
    const paragraphPreview = el(doc, "div", { className: "sp-paragraph-context", lang: "en", hidden: true });
    const wordsContainer = el(doc, "p", { className: "speaking-target-en sp-words", lang: "en" });
    const targetIpa = el(doc, "p", { className: "speaking-ipa" });
    const translationRow = el(doc, "div", { className: "sp-translation-row" });
    const translationBtn = el(
      doc,
      "button",
      { type: "button", className: "sp-translation-toggle", "aria-expanded": "false" },
      "Mostrar traducción"
    );
    const translationBox = el(doc, "p", { className: "sp-translation", hidden: true });
    translationRow.append(translationBtn, translationBox);
    targetBox.append(paragraphPreview, wordsContainer, targetIpa, translationRow);

    const legend = el(doc, "div", { className: "sp-legend", role: "note", "aria-label": "Leyenda de colores" });
    const legendItems = [
      { state: "ok", symbol: "✓", text: "Bien" },
      { state: "warn", symbol: "≈", text: "Mejorable" },
      { state: "bad", symbol: "✕", text: "No se entendió" },
      { state: "pending", symbol: "•", text: "Pendiente" },
    ];
    for (const item of legendItems) {
      const chip = el(doc, "span", { className: `sp-legend-item is-${item.state}`, "data-state": item.state });
      chip.append(
        el(doc, "span", { className: "sp-legend-symbol", "aria-hidden": "true" }, item.symbol),
        el(doc, "span", {}, item.text)
      );
      legend.appendChild(chip);
    }

    const controlsRow = el(doc, "div", { className: "speaking-controls" });
    const voiceStatus = el(doc, "p", { className: "speaking-ipa" });

    const inputRow = el(doc, "div", { className: "speaking-input-row" });
    const micBtn = el(
      doc,
      "button",
      { type: "button", className: "is-primary sp-mic-btn", "data-mic-state": "idle" },
      "🎙️ Grabar respuesta"
    );
    const textInput = el(doc, "input", {
      type: "text",
      "aria-label": "Escribir respuesta en inglés",
      placeholder: "O escribe lo que dirías en inglés...",
      autocomplete: "off",
      spellcheck: "false",
    });
    const evalBtn = el(doc, "button", { type: "button", className: "sp-eval-btn" }, "Evaluar");
    inputRow.append(micBtn, textInput, evalBtn);

    const volumeMeter = el(doc, "progress", {
      className: "speaking-volume-meter",
      max: "100",
      value: "0",
      "aria-label": "Nivel de entrada del micrófono",
      hidden: true,
    });
    const privacyEl = el(doc, "p", { className: "speaking-privacy", hidden: true });

    const hintBtn = el(doc, "button", { type: "button", className: "sp-hint-btn", "aria-expanded": "false" }, "Ver pista");
    const hintBox = el(doc, "p", { className: "speaking-hint", hidden: true });

    const summaryBox = el(doc, "section", { className: "sp-summary", "aria-label": "Resumen de pronunciación", hidden: true });
    const feedbackEl = el(doc, "p", { className: "speaking-feedback", role: "status", "aria-live": "polite" });
    const summaryStats = el(doc, "p", { className: "sp-summary-stats" });
    const tipsList = el(doc, "ul", { className: "speaking-tips", hidden: true });
    const summaryActions = el(doc, "div", { className: "sp-summary-actions" });
    const retryBtn = el(doc, "button", { type: "button", className: "sp-retry-btn" }, "Intentar de nuevo");
    const retryRedBtn = el(doc, "button", { type: "button", className: "sp-retry-red-btn", hidden: true }, "Solo palabras rojas");
    const listenModelBtn = el(doc, "button", { type: "button", className: "sp-listen-model-btn" }, "Escuchar modelo");
    const summaryNextBtn = el(doc, "button", { type: "button", className: "is-primary sp-summary-next-btn" }, "Siguiente");
    summaryActions.append(retryBtn, retryRedBtn, listenModelBtn, summaryNextBtn);
    summaryBox.append(feedbackEl, summaryStats, tipsList, summaryActions);

    const vocabHeading = el(doc, "h3", {}, "Vocabulario clave");
    const vocabList = el(doc, "ul", { className: "speaking-vocab-list" });

    const navRow = el(doc, "div", { className: "speaking-nav-row" });
    const prevBtn = el(doc, "button", { type: "button" }, "← Anterior");
    const nextBtn = el(doc, "button", { type: "button" }, "Siguiente →");
    navRow.append(prevBtn, nextBtn);

    card.append(
      progressRow,
      sentenceProgressWrap,
      typeBadge,
      promptEl,
      targetBox,
      legend,
      controlsRow,
      voiceStatus,
      inputRow,
      volumeMeter,
      privacyEl,
      hintBtn,
      hintBox,
      summaryBox,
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

    function speakCurrentModel(accentOverride, rate = 1) {
      if (!voicesMod) return;
      const ex = exercises[currentIdx];
      const textToSpeak = activeTargetText || ex.target_en;
      const acc = accentOverride || ex.accent || "en-US";
      const res = voicesMod.speakText(textToSpeak, { accent: acc, rate });
      voiceStatus.textContent = res?.simulated ? "Acento simulado por el navegador" : "Voz nativa del sistema";
    }

    function renderInitialWords(targetText) {
      clearNode(wordsContainer);
      currentWordItems = buildWordItems(targetText, scoreMod, lessonLevel);
      wordSpans = currentWordItems.map((item, idx) => {
        const span = el(doc, "span", { className: "sp-word is-pending", "data-state": "pending" }, item.display);
        applyWordState(span, item.display, "pending", "Aún no dicha.");
        wordsContainer.appendChild(span);
        if (idx < currentWordItems.length - 1) {
          wordsContainer.appendChild(doc.createTextNode(" "));
        }
        return span;
      });
    }

    function renderLiveTokens(interimText) {
      if (!scoreMod || typeof scoreMod.scoreLive !== "function") return;
      const live = scoreMod.scoreLive(activeTargetText, interimText, { level: lessonLevel });
      if (!Array.isArray(live.words)) return;
      if (live.words.length !== wordSpans.length) {
        clearNode(wordsContainer);
        wordSpans = live.words.map((item, idx) => {
          const text = item.target || item.word || "";
          const span = el(doc, "span", { className: "sp-word" }, text);
          applyWordState(span, text, item.state || item.status, item.reason_es);
          wordsContainer.appendChild(span);
          if (idx < live.words.length - 1) wordsContainer.appendChild(doc.createTextNode(" "));
          return span;
        });
        return;
      }
      live.words.forEach((item, idx) => {
        const span = wordSpans[idx];
        const wordText = currentWordItems[idx]?.display || item.target || item.word || "";
        applyWordState(span, wordText, item.state || item.status, item.reason_es);
      });
    }

    function renderParagraphContext() {
      if (sentences.length <= 1) {
        paragraphPreview.hidden = true;
        clearNode(paragraphPreview);
        sentenceProgressWrap.hidden = true;
        return;
      }
      sentenceProgressWrap.hidden = false;
      sentenceProgressLabel.textContent = `Frase ${sentenceIdx + 1} de ${sentences.length}`;
      sentenceProgressBar.max = String(sentences.length);
      sentenceProgressBar.value = String(sentenceIdx + 1);

      paragraphPreview.hidden = false;
      clearNode(paragraphPreview);
      sentences.forEach((s, idx) => {
        const chunk = el(
          doc,
          "span",
          { className: `sp-sentence-pill${idx === sentenceIdx ? " is-active" : idx < sentenceIdx ? " is-done" : ""}` },
          s
        );
        paragraphPreview.appendChild(chunk);
        if (idx < sentences.length - 1) paragraphPreview.appendChild(doc.createTextNode(" "));
      });
    }

    function hasNextStep() {
      return sentenceIdx < sentences.length - 1 || currentIdx < exercises.length - 1;
    }

    function advanceStep() {
      stopMediaAndSpeech();
      if (sentenceIdx < sentences.length - 1) {
        sentenceIdx += 1;
        redOnlyWords = null;
        renderActiveTarget();
      } else if (currentIdx < exercises.length - 1) {
        currentIdx += 1;
        renderExercise();
      }
    }

    function evaluateText(recognitionInput) {
      const ex = exercises[currentIdx];
      const threshold = Number(ex.pass_threshold) || 70;
      const result = scoreMod
        ? scoreMod.scoreUtterance(activeTargetText, recognitionInput, { passThreshold: threshold, level: lessonLevel })
        : { score: 0, passed: false, words: [], wordStats: {}, tips_es: [] };

      const words = Array.isArray(result.words) ? result.words : [];
      if (words.length !== wordSpans.length) {
        clearNode(wordsContainer);
        wordSpans = words.map((item, idx) => {
          const text = item.target || item.word || "";
          const span = el(doc, "span", { className: "sp-word" }, text);
          applyWordState(span, text, item.state || item.status, item.reason_es);
          wordsContainer.appendChild(span);
          if (idx < words.length - 1) wordsContainer.appendChild(doc.createTextNode(" "));
          return span;
        });
      } else {
        words.forEach((item, idx) => {
          const span = wordSpans[idx];
          const wordText = currentWordItems[idx]?.display || item.target || item.word || "";
          applyWordState(span, wordText, item.state || item.status, item.reason_es);
        });
      }

      const okCount = words.filter((w) => (w.state || w.status) === "ok").length;
      const totalCount = words.length;
      const badWords = words
        .filter((w) => (w.state || w.status) === "bad")
        .map((w) => w.target || w.word)
        .filter(Boolean);

      summaryBox.hidden = false;
      feedbackEl.className = `speaking-feedback ${result.passed ? "is-pass" : "is-fail"}`;
      feedbackEl.textContent = result.passed
        ? `Puntaje: ${result.score}/100 · ${okCount} de ${totalCount} palabras bien (aprobado, mínimo ${threshold}%).`
        : `Puntaje: ${result.score}/100 · ${okCount} de ${totalCount} palabras bien (necesitas al menos ${threshold}%).`;

      summaryStats.textContent = `Puntuación: ${result.score} / 100 · ${okCount} de ${totalCount} palabras bien`;

      clearNode(tipsList);
      const tips = Array.isArray(result.tips_es) ? result.tips_es : [];
      tipsList.hidden = tips.length === 0;
      for (const tip of tips) {
        tipsList.appendChild(el(doc, "li", {}, tip));
      }

      retryRedBtn.hidden = badWords.length === 0;
      retryRedBtn.onclick = () => {
        stopMediaAndSpeech();
        redOnlyWords = badWords;
        renderActiveTarget();
      };
      summaryNextBtn.disabled = !hasNextStep();

      scoresByEx.set(ex.id, result.score);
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
      return result;
    }

    function renderActiveTarget() {
      const baseSentence = sentences[sentenceIdx] || exercises[currentIdx]?.target_en || "";
      activeTargetText = Array.isArray(redOnlyWords) && redOnlyWords.length > 0
        ? redOnlyWords.join(" ")
        : baseSentence;

      renderParagraphContext();
      renderInitialWords(activeTargetText);
      textInput.value = "";
      summaryBox.hidden = true;
      feedbackEl.textContent = "";
      feedbackEl.className = "speaking-feedback";
      summaryStats.textContent = "";
      clearNode(tipsList);
      tipsList.hidden = true;
      retryRedBtn.hidden = true;
      volumeMeter.hidden = true;
      volumeMeter.value = 0;
      micBtn.setAttribute("data-mic-state", "idle");
      micBtn.textContent = "🎙️ Grabar respuesta";
    }

    function renderExercise() {
      stopMediaAndSpeech();
      const ex = exercises[currentIdx];
      sentenceIdx = 0;
      redOnlyWords = null;
      const rawTarget = String(ex.target_en || "").trim();
      const candidateSentences = splitSentences(rawTarget);
      const wordCount = rawTarget ? rawTarget.split(/\s+/).length : 0;
      const isLongText = candidateSentences.length > 1 && (wordCount >= 16 || (/^(B1|B2|C1|C2)$/i.test(lessonLevel) && wordCount >= 12));
      sentences = Array.isArray(ex.sentences) && ex.sentences.length > 0
        ? ex.sentences
        : (isLongText ? candidateSentences : [rawTarget]);

      counterSpan.textContent = `Ejercicio ${currentIdx + 1} de ${exercises.length}`;
      typeBadge.textContent = TYPE_LABELS[ex.type] || ex.type;
      promptEl.textContent = ex.prompt_es || "";
      targetIpa.textContent = ex.ipa ? `IPA: ${ex.ipa}` : "";
      targetIpa.hidden = !ex.ipa;

      const translationText = ex.translation_es || ex.es || ex.prompt_es || "";
      translationBox.textContent = translationText;
      translationBox.hidden = true;
      translationBtn.hidden = !translationText;
      translationBtn.setAttribute("aria-expanded", "false");
      translationBtn.textContent = "Mostrar traducción";

      clearNode(controlsRow);
      const models = Array.isArray(ex.audio_models) && ex.audio_models.length ? ex.audio_models : [ex.accent || "en-US"];
      for (const acc of models) {
        const flag = voicesMod ? voicesMod.accentFlag(acc) : "";
        const label = voicesMod ? voicesMod.accentLabel(acc) : acc;
        const playBtn = el(doc, "button", { type: "button" }, `🔊 Modelo ${flag} ${label}`.trim());
        playBtn.addEventListener("click", () => speakCurrentModel(acc, 1), { signal });
        controlsRow.appendChild(playBtn);
      }

      const slowRate = Number(ex.slow_rate) || 0.85;
      const slowBtn = el(doc, "button", { type: "button" }, `🐢 Lento (${slowRate}×)`);
      slowBtn.addEventListener("click", () => speakCurrentModel(ex.accent || "en-US", slowRate), { signal });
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

      voiceStatus.textContent = "";
      const caps = recMod?.capabilities
        ? recMod.capabilities()
        : { supported: Boolean(recMod && recMod.isSupported()), message: "" };
      micBtn.disabled = !caps.supported;
      micBtn.title = caps.supported ? "" : (caps.message || "Usa el campo de texto si tu navegador no soporta micrófono.");

      prevBtn.disabled = currentIdx === 0;
      nextBtn.disabled = currentIdx === exercises.length - 1;
      renderActiveTarget();
      updateCompletionBanner();
    }

    translationBtn.addEventListener(
      "click",
      () => {
        const nextHidden = !translationBox.hidden;
        translationBox.hidden = nextHidden;
        translationBtn.setAttribute("aria-expanded", nextHidden ? "false" : "true");
        translationBtn.textContent = nextHidden ? "Mostrar traducción" : "Ocultar traducción";
      },
      { signal }
    );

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
          summaryBox.hidden = false;
          feedbackEl.className = "speaking-feedback is-fail";
          feedbackEl.textContent = "Escribe o graba tu respuesta antes de evaluar.";
          summaryStats.textContent = "";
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

    retryBtn.addEventListener(
      "click",
      () => {
        stopMediaAndSpeech();
        redOnlyWords = null;
        renderActiveTarget();
      },
      { signal }
    );

    listenModelBtn.addEventListener("click", () => speakCurrentModel(null, 1), { signal });
    summaryNextBtn.addEventListener("click", advanceStep, { signal });

    micBtn.addEventListener(
      "click",
      () => {
        if (!recMod) return;
        const caps = recMod.capabilities ? recMod.capabilities() : { supported: recMod.isSupported(), message: "" };
        if (!caps.supported) {
          summaryBox.hidden = false;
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
            const res = evaluateText({ transcript, alternatives: alternatives || [], finalConfidence });
            if (res && res.score >= 100 && activeRecognizer && typeof activeRecognizer.stop === "function") {
              activeRecognizer.stop();
            }
          },
          onState: (nextState) => {
            micBtn.setAttribute("data-mic-state", nextState);
            if (nextState === "requesting-permission") {
              micBtn.textContent = "⏳ Solicitando permiso...";
            } else if (nextState === "listening") {
              micBtn.textContent = "⏹ Detener";
              volumeMeter.hidden = false;
              renderLiveTokens("");
            } else if (nextState === "processing") {
              micBtn.textContent = "⏳ Procesando...";
            } else if (nextState === "done" || nextState === "error" || nextState === "idle") {
              micBtn.textContent = "🎙️ Grabar respuesta";
              volumeMeter.hidden = true;
              volumeMeter.value = 0;
            }
          },
          onError: ({ message }) => {
            summaryBox.hidden = false;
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
