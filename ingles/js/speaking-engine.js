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
  const SVG_NS = "http://www.w3.org/2000/svg";

  let lexiconPromise = null;
  let lexiconCache = null;

  function normalizeLexKey(word) {
    return String(word || "")
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "")
      .trim();
  }

  function loadLexicon(doc) {
    if (root.ReadBookSpeakingLexicon && root.ReadBookSpeakingLexicon.words) {
      lexiconCache = root.ReadBookSpeakingLexicon.words;
      return Promise.resolve(lexiconCache);
    }
    if (lexiconCache) return Promise.resolve(lexiconCache);
    if (lexiconPromise) return lexiconPromise;
    if (typeof root.fetch !== "function") return Promise.resolve({});
    const isStandalone = Boolean(doc?.body?.hasAttribute("data-speaking-standalone"));
    const url = isStandalone ? "../../data/speaking-lexicon.json" : "ingles/data/speaking-lexicon.json";
    lexiconPromise = root
      .fetch(url)
      .then((res) => (res && res.ok ? res.json() : null))
      .then((data) => {
        lexiconCache = data && data.words && typeof data.words === "object" ? data.words : {};
        return lexiconCache;
      })
      .catch(() => ({}));
    return lexiconPromise;
  }

  function fallbackSyllables(word) {
    const clean = normalizeLexKey(word).replace(/[^a-z]/g, "");
    if (!clean) return String(word || "").toUpperCase();
    if (clean.length <= 4) return clean.toUpperCase();
    const chunks = clean.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?=[^aeiouy]))?/gi);
    if (!chunks || chunks.length <= 1) return clean.toUpperCase();
    const stressIdx = chunks.length >= 3 ? chunks.length - 2 : 0;
    return chunks.map((p, i) => (i === stressIdx ? p.toUpperCase() : p.toLowerCase())).join("-");
  }

  function fallbackRespelling(word, ipa) {
    const key = normalizeLexKey(word);
    const syl = fallbackSyllables(key);
    const notes = [];
    if (/^s[bcdfghjklmnpqrstvwxz]/i.test(key)) notes.push("sin 'e-' inicial");
    if (/th/i.test(key)) notes.push("'th' con lengua entre dientes");
    if (/^h/i.test(key)) notes.push("'h' suave aspirada");
    if (/v/i.test(key)) notes.push("'v' labiodental (no 'b')");
    const hint = notes.length ? ` (${notes.join(", ")})` : "";
    return ipa ? `${syl} · ${ipa}${hint}` : `${syl}${hint}`;
  }

  function svgEl(doc, tag, attrs = {}, text = "") {
    const node = doc.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    }
    if (text) node.textContent = text;
    return node;
  }

  function truncateDiagramText(str, maxLen = 15) {
    const clean = String(str || "").trim();
    if (clean.length <= maxLen) return clean;
    return `${clean.slice(0, maxLen - 1)}…`;
  }

  function buildMiniDiagramSvg(doc, enText, phonText, esText) {
    const svg = svgEl(doc, "svg", {
      class: "sp-pop-diagram-svg",
      viewBox: "0 0 360 76",
      role: "img",
      "aria-label": `Diagrama de traducción: ${enText} → ${phonText} → ${esText}`,
    });
    svg.appendChild(svgEl(doc, "line", { x1: 112, y1: 38, x2: 126, y2: 38, class: "sp-diag-connector" }));
    svg.appendChild(svgEl(doc, "line", { x1: 234, y1: 38, x2: 248, y2: 38, class: "sp-diag-connector" }));
    const nodes = [
      { x: 4, label: "Inglés", val: truncateDiagramText(enText, 13), cls: "is-en" },
      { x: 126, label: "Fonética", val: truncateDiagramText(phonText, 14), cls: "is-phon" },
      { x: 248, label: "Español", val: truncateDiagramText(esText, 14), cls: "is-es" },
    ];
    nodes.forEach((n) => {
      const g = svgEl(doc, "g", { class: `sp-diag-node ${n.cls}` });
      g.appendChild(svgEl(doc, "rect", { x: n.x, y: 6, width: 108, height: 64, rx: 10, ry: 10 }));
      g.appendChild(svgEl(doc, "text", { x: n.x + 54, y: 27, "text-anchor": "middle", class: "sp-diag-kicker" }, n.label));
      g.appendChild(svgEl(doc, "text", { x: n.x + 54, y: 50, "text-anchor": "middle", class: "sp-diag-val" }, n.val));
      svg.appendChild(g);
    });
    return svg;
  }

  const ACCENT_NOTES_ES = Object.freeze({
    "en-us": "R marcada al final de sílaba ('car', 'water'); 't' entre vocales suave como 'r' rápida.",
    "en-gb": "R suave al final de sílaba ('car' ≈ 'kaa'); vocales largas más marcadas y 't' nítida.",
    "en-ie": "R muy clara en toda posición; ritmo musical y vocales abiertas.",
    "en-au": "Vocales largas adelantadas ('day' suena cercano a 'dai'); 'r' final suave.",
    "en-ca": "Similar a EE. UU. con 'r' marcada; diptongos más cerrados antes de consonante sorda.",
    "en-in": "Consonantes 't/d' retroflejas marcadas; ritmo silábico uniforme en cada palabra.",
  });

  function buildPhraseRespelling(text, lex) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);
    if (!words.length) return "";
    const parts = words.map((raw) => {
      const key = normalizeLexKey(raw);
      const entry = lex && key ? lex[key] : null;
      if (entry && entry.respelling) {
        const quoted = entry.respelling.match(/'([^']+)'/);
        if (quoted) return quoted[1];
        return entry.syllables || key;
      }
      return fallbackSyllables(raw).toLowerCase();
    });
    return parts.join(" · ");
  }

  function createSayItPanel(doc, opts = {}) {
    const voicesMod = root.ReadBookVoices;
    const ACCENT_ORDER = voicesMod?.ACCENT_ORDER || ["en-US", "en-GB", "en-IE", "en-AU", "en-CA", "en-IN"];
    const signal = opts.signal;
    const mode = opts.mode || "phrase";
    let currentText = String(opts.text || "").trim();
    let currentTranslation = String(opts.translation || "").trim();
    let currentRespelling = String(opts.respelling || "").trim();
    let currentSyllables = String(opts.syllables || "").trim();
    let selectedAccent = opts.defaultAccent || "en-US";
    let selectedRate = 1;
    let syllableMode = false;
    let isPlaying = false;
    let activeHandle = null;

    const panel = el(doc, "section", {
      className: `sp-say-panel${opts.compact ? " is-compact" : ""}`,
      "aria-label": opts.title || "Escuchar cómo se dice",
    });

    const header = el(doc, "div", { className: "sp-say-header" });
    header.appendChild(el(doc, "strong", { className: "sp-say-title" }, `🔊 ${opts.title || "Escuchar cómo se dice"}`));

    const voiceDetails = el(doc, "details", { className: "sp-say-voice-details" });
    voiceDetails.appendChild(el(doc, "summary", {}, "Acentos del sistema"));
    const voiceStatusEl = el(doc, "p", { className: "sp-say-voice-status" });
    voiceDetails.appendChild(voiceStatusEl);
    header.appendChild(voiceDetails);
    panel.appendChild(header);

    const toolbarRow = el(doc, "div", { className: "sp-say-toolbar" });
    const accentsRow = el(doc, "div", { className: "sp-say-accents", role: "group", "aria-label": "Acentos disponibles" });
    const speedRow = el(doc, "div", { className: "sp-say-speed-row", role: "group", "aria-label": "Velocidad y modo" });
    const speeds = [0.6, 0.8, 1];
    const speedBtns = speeds.map((rate) => {
      const btn = el(
        doc,
        "button",
        { type: "button", className: "sp-say-speed-btn", "aria-pressed": String(rate === selectedRate) },
        `${rate}×`
      );
      btn.addEventListener("click", () => {
        selectedRate = rate;
        speedBtns.forEach((b, i) => b.setAttribute("aria-pressed", String(speeds[i] === selectedRate)));
        if (isPlaying) play();
      }, signal ? { signal } : undefined);
      speedRow.appendChild(btn);
      return btn;
    });

    const sylBtn = el(
      doc,
      "button",
      {
        type: "button",
        className: "sp-say-syllable-btn",
        "aria-pressed": "false",
        hidden: mode !== "word",
      },
      "🔤 Sílaba por sílaba"
    );
    sylBtn.addEventListener("click", () => {
      syllableMode = !syllableMode;
      sylBtn.setAttribute("aria-pressed", String(syllableMode));
      if (isPlaying) play();
    }, signal ? { signal } : undefined);
    speedRow.appendChild(sylBtn);
    toolbarRow.append(accentsRow, speedRow);
    panel.appendChild(toolbarRow);

    const controlsBar = el(doc, "div", { className: "sp-say-controls-bar" });
    const volumeRow = el(doc, "div", { className: "sp-say-volume-row" });
    const muteBtn = el(
      doc,
      "button",
      { type: "button", className: "sp-say-mute-btn", "aria-label": "Silenciar audio", "aria-pressed": "false" }
    );
    muteBtn.appendChild(el(doc, "span", { "aria-hidden": "true" }, "🔊"));
    const volLabel = el(doc, "label", {}, "Volumen ");
    const volInput = el(doc, "input", {
      type: "range",
      className: "sp-say-volume",
      min: "0",
      max: "100",
      value: "100",
      step: "5",
    });
    volLabel.appendChild(volInput);
    const volValue = el(doc, "span", { className: "sp-say-volume-value", "aria-hidden": "true" }, "100%");
    volumeRow.append(muteBtn, volLabel, volValue);

    const volCtrl = voicesMod?.bindVolumeControls
      ? voicesMod.bindVolumeControls({
          volumeInput: volInput,
          muteBtn,
          valueEl: volValue,
          signal,
          onCommit: () => {
            if (isPlaying) play();
          },
        })
      : { getVolume: () => Number(volInput.value || 100) / 100 };

    const actionsRow = el(doc, "div", { className: "sp-say-actions" });
    const playBtn = el(doc, "button", { type: "button", className: "sp-say-play-btn" }, "▶ Escuchar");
    const stopBtn = el(doc, "button", { type: "button", className: "sp-say-stop-btn", hidden: true }, "⏹ Detener");
    const compareBtn = el(
      doc,
      "button",
      { type: "button", className: "is-primary sp-say-compare-btn", hidden: typeof opts.onCompare !== "function" },
      "🎙️ Comparar"
    );
    actionsRow.append(playBtn, stopBtn, compareBtn);
    controlsBar.append(actionsRow, volumeRow);
    panel.appendChild(controlsBar);

    const guideBox = el(doc, "div", { className: "sp-say-guide" });
    const guideAccentEl = el(doc, "p", { className: "sp-say-guide-accent" });
    const guideRespellEl = el(doc, "p", { className: "sp-say-guide-respelling" });
    const guideTransEl = el(doc, "p", { className: "sp-say-guide-translation" });
    guideBox.append(guideAccentEl, guideRespellEl, guideTransEl);
    const compareStatusEl = el(doc, "p", { className: "sp-say-compare-status", role: "status", "aria-live": "polite", hidden: true });
    panel.append(guideBox, compareStatusEl);

    function getVoices() {
      const synth = root.speechSynthesis;
      return synth && typeof synth.getVoices === "function" ? synth.getVoices() : [];
    }

    function renderGuide() {
      const voices = getVoices();
      const flag = voicesMod ? voicesMod.accentFlag(selectedAccent) : "";
      const label = voicesMod ? voicesMod.accentLabel(selectedAccent) : selectedAccent;
      const avail = voicesMod?.describeVoiceAvailability
        ? voicesMod.describeVoiceAvailability(voices, selectedAccent)
        : { statusText: label };
      const norm = voicesMod ? voicesMod.normalizeLang(selectedAccent) : selectedAccent.toLowerCase();
      const accentNote = ACCENT_NOTES_ES[norm] || "";
      guideAccentEl.textContent = `${flag} ${avail.statusText}`.trim();

      const respell = currentRespelling || buildPhraseRespelling(currentText, lexiconCache) || fallbackRespelling(currentText);
      guideRespellEl.textContent = accentNote
        ? `Cómo decirlo: ${respell} · ${accentNote}`
        : `Cómo decirlo: ${respell}`;
      guideTransEl.textContent = currentTranslation
        ? `Traducción: ${currentTranslation}`
        : "Traducción: Sin traducción en el glosario";
    }

    function renderAccents() {
      clearNode(accentsRow);
      const voices = getVoices();
      const offered = ACCENT_ORDER.filter((acc) => {
        const norm = voicesMod ? voicesMod.normalizeLang(acc) : acc.toLowerCase();
        return voices.some((v) => (voicesMod ? voicesMod.normalizeLang(v.lang) : String(v.lang || "").toLowerCase()) === norm);
      });
      const buttonsAccents = offered.length ? offered : [opts.defaultAccent || "en-US"];
      if (!buttonsAccents.includes(selectedAccent)) {
        selectedAccent = buttonsAccents[0];
      }

      for (const acc of buttonsAccents) {
        const flag = voicesMod ? voicesMod.accentFlag(acc) : "";
        const label = voicesMod ? voicesMod.accentLabel(acc) : acc;
        const btn = el(
          doc,
          "button",
          {
            type: "button",
            className: opts.compact ? "sp-say-accent-btn sp-pop-accent-btn" : "sp-say-accent-btn",
            "data-accent": acc,
            "aria-pressed": String(acc === selectedAccent),
          },
          `${flag} ${label}`.trim()
        );
        btn.addEventListener("click", () => {
          selectedAccent = acc;
          accentsRow.querySelectorAll(".sp-say-accent-btn").forEach((b) => {
            b.setAttribute("aria-pressed", String(b.getAttribute("data-accent") === selectedAccent));
          });
          renderGuide();
          play();
        }, signal ? { signal } : undefined);
        accentsRow.appendChild(btn);
      }

      if (!root.speechSynthesis || !root.SpeechSynthesisUtterance) {
        voiceStatusEl.textContent = "Síntesis de voz no disponible en este navegador.";
      } else if (voices.length === 0) {
        voiceStatusEl.textContent = "Voz automática del navegador; acento sin confirmar";
      } else {
        voiceStatusEl.textContent = ACCENT_ORDER.map((acc) =>
          voicesMod?.describeVoiceAvailability ? voicesMod.describeVoiceAvailability(voices, acc).statusText : acc
        ).join(" · ");
      }
      renderGuide();
    }

    function stopPlaying() {
      isPlaying = false;
      stopBtn.hidden = true;
      if (activeHandle && typeof activeHandle.cancel === "function") {
        activeHandle.cancel();
      }
      activeHandle = null;
    }

    function play({ onEnd } = {}) {
      if (!voicesMod || !currentText) return null;
      const payload = syllableMode && currentSyllables
        ? currentSyllables.split("-").map((s) => s.trim()).filter(Boolean)
        : currentText;
      isPlaying = true;
      stopBtn.hidden = false;
      activeHandle = voicesMod.speakText(payload, {
        accent: selectedAccent,
        rate: selectedRate,
        volume: volCtrl.getVolume(),
        onEnd: () => {
          isPlaying = false;
          stopBtn.hidden = true;
          activeHandle = null;
          if (typeof onEnd === "function") onEnd();
        },
        onError: () => {
          isPlaying = false;
          stopBtn.hidden = true;
          activeHandle = null;
        },
      });
      return activeHandle;
    }

    playBtn.addEventListener("click", () => play(), signal ? { signal } : undefined);
    stopBtn.addEventListener("click", () => {
      voicesMod?.cancelAll?.();
      stopPlaying();
    }, signal ? { signal } : undefined);

    compareBtn.addEventListener("click", () => {
      if (typeof opts.onCompare !== "function") return;
      opts.onCompare({
        text: currentText,
        accent: selectedAccent,
        rate: selectedRate,
        volume: volCtrl.getVolume(),
        playModel: (cb) => play({ onEnd: cb }),
        setStatus: (msg) => {
          compareStatusEl.hidden = !msg;
          compareStatusEl.textContent = msg || "";
        },
      });
    }, signal ? { signal } : undefined);

    const synth = root.speechSynthesis;
    if (synth && typeof synth.addEventListener === "function") {
      synth.addEventListener("voiceschanged", renderAccents, signal ? { signal } : undefined);
    }

    renderAccents();

    function update({ text, translation, respelling, syllables, mode: nextMode, defaultAccent } = {}) {
      stopPlaying();
      if (text !== undefined) currentText = String(text || "").trim();
      if (translation !== undefined) currentTranslation = String(translation || "").trim();
      if (respelling !== undefined) currentRespelling = String(respelling || "").trim();
      if (syllables !== undefined) currentSyllables = String(syllables || "").trim();
      if (defaultAccent) selectedAccent = defaultAccent;
      const effectiveMode = nextMode || mode;
      sylBtn.hidden = effectiveMode !== "word";
      if (effectiveMode !== "word") {
        syllableMode = false;
        sylBtn.setAttribute("aria-pressed", "false");
      }
      compareStatusEl.hidden = true;
      compareStatusEl.textContent = "";
      renderAccents();
    }

    return { element: panel, play, stop: stopPlaying, update, render: renderAccents };
  }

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
    if (root.ReadBookVoices && typeof root.ReadBookVoices.cancelAll === "function") {
      root.ReadBookVoices.cancelAll();
    } else if (root.speechSynthesis) {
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

  function applyWordState(span, wordText, rawState, reason, heard) {
    const state = VALID_STATES.has(rawState) ? rawState : "pending";
    span.setAttribute("data-state", state);
    span.className = `sp-word is-${state}`;
    const labelSuffix = STATE_LABELS_ES[state] || "pendiente";
    const cleanWord = String(wordText || "").replace(/[.,!?;:"'()¡¿]+$/g, "") || wordText;
    span.setAttribute("aria-label", `${cleanWord}: ${labelSuffix}`);
    span.setAttribute("data-word-key", normalizeLexKey(cleanWord));
    span.setAttribute("data-word-display", cleanWord);
    if (heard !== undefined) {
      if (heard) span.setAttribute("data-heard", String(heard));
      else span.removeAttribute("data-heard");
    }

    if (state === "warn" || state === "bad") {
      span.setAttribute("tabindex", "0");
      span.setAttribute("role", "button");
      span.setAttribute("aria-haspopup", "dialog");
      if (!span.hasAttribute("aria-expanded")) span.setAttribute("aria-expanded", "false");
    } else {
      span.removeAttribute("tabindex");
      span.removeAttribute("role");
      span.removeAttribute("aria-haspopup");
      span.removeAttribute("aria-expanded");
    }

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
    let singleWordDrill = null;
    let wordSpans = [];
    let activePopoverAnchor = null;
    let popCloseTimer = null;
    loadLexicon(doc);
    let currentWordItems = [];
    const scoresByEx = new Map();

    const card = el(doc, "section", { className: "speaking-card", "aria-label": "Práctica oral" });
    const cardKicker = el(doc, "div", { className: "sp-card-kicker" });
    const kickerSvg = svgEl(doc, "svg", {
      class: "sp-kicker-icon",
      viewBox: "0 0 16 16",
      width: "16",
      height: "16",
      "aria-hidden": "true",
    });
    kickerSvg.appendChild(svgEl(doc, "path", {
      d: "M2 6v4M5 4v8M8 2v12M11 4v8M14 6v4",
      stroke: "currentColor",
      "stroke-width": "1.6",
      "stroke-linecap": "round",
      fill: "none",
    }));
    cardKicker.append(kickerSvg, el(doc, "span", {}, "Práctica de pronunciación · Evaluación por palabra"));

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
    const drillBanner = el(doc, "div", { className: "sp-word-drill-banner", hidden: true });
    const drillBannerText = el(doc, "span", { className: "sp-word-drill-text" });
    const drillExitBtn = el(doc, "button", { type: "button", className: "sp-word-drill-exit" }, "Volver a la frase");
    drillBanner.append(drillBannerText, drillExitBtn);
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
    targetBox.append(drillBanner, paragraphPreview, wordsContainer, targetIpa, translationRow);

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
      cardKicker,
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
    const wordPopover = el(doc, "div", {
      className: "sp-word-popover",
      role: "dialog",
      "aria-modal": "false",
      "aria-labelledby": "sp-pop-title",
      hidden: true,
    });
    card.appendChild(wordPopover);
    clearNode(sessionEl);
    sessionEl.appendChild(card);

    function clearPopCloseTimer() {
      if (popCloseTimer !== null) {
        clearTimeout(popCloseTimer);
        activeTimers.delete(popCloseTimer);
        popCloseTimer = null;
      }
    }

    function closeWordPopover({ restoreFocus = false } = {}) {
      clearPopCloseTimer();
      if (wordPopover.hidden) return;
      const prevAnchor = activePopoverAnchor;
      wordPopover.hidden = true;
      clearNode(wordPopover);
      if (prevAnchor) {
        prevAnchor.setAttribute("aria-expanded", "false");
      }
      activePopoverAnchor = null;
      if (restoreFocus && prevAnchor && typeof prevAnchor.focus === "function") {
        prevAnchor.focus();
      }
    }

    function scheduleCloseWordPopover() {
      clearPopCloseTimer();
      popCloseTimer = setTimeout(() => {
        activeTimers.delete(popCloseTimer);
        popCloseTimer = null;
        closeWordPopover();
      }, 200);
      activeTimers.add(popCloseTimer);
    }

    function positionWordPopover(anchor) {
      if (!anchor || wordPopover.hidden) return;
      const rect = anchor.getBoundingClientRect();
      const vw = root.innerWidth || doc.documentElement.clientWidth || 360;
      const vh = root.innerHeight || doc.documentElement.clientHeight || 640;
      const margin = 8;
      const minTop = 56;
      wordPopover.style.maxBlockSize = "";
      const popRect = wordPopover.getBoundingClientRect();
      const popW = Math.min(popRect.width || 320, vw - margin * 2);
      const popH = popRect.height || 260;

      let left = rect.left;
      if (left + popW > vw - margin) left = vw - popW - margin;
      if (left < margin) left = margin;

      const spaceBelow = vh - margin - (rect.bottom + margin);
      const spaceAbove = rect.top - margin - minTop;
      let top;
      if (popH <= spaceBelow || spaceBelow >= spaceAbove) {
        top = Math.max(minTop, rect.bottom + margin);
        if (spaceBelow > 120 && popH > spaceBelow) {
          wordPopover.style.maxBlockSize = `${Math.floor(spaceBelow)}px`;
        }
      } else {
        const availAbove = Math.max(120, spaceAbove);
        if (popH > availAbove) {
          wordPopover.style.maxBlockSize = `${Math.floor(availAbove)}px`;
        }
        top = Math.max(minTop, rect.top - margin - Math.min(popH, availAbove));
      }

      wordPopover.style.left = `${Math.round(left)}px`;
      wordPopover.style.top = `${Math.round(top)}px`;
    }

    function lookupWordEntry(wordKey) {
      const ex = exercises[currentIdx] || {};
      const vocabMatch = (ex.vocab || []).find((v) => normalizeLexKey(v.w) === wordKey);
      const lexEntry = lexiconCache && lexiconCache[wordKey] ? lexiconCache[wordKey] : null;
      if (!vocabMatch && !lexEntry) return null;
      return {
        w: vocabMatch?.w || lexEntry?.w || wordKey,
        es: vocabMatch?.es || lexEntry?.es || "",
        pos: vocabMatch?.pos || lexEntry?.pos || "",
        ipa: vocabMatch?.ipa || lexEntry?.ipa || "",
        syllables: lexEntry?.syllables || fallbackSyllables(wordKey),
        respelling: lexEntry?.respelling || fallbackRespelling(wordKey, vocabMatch?.ipa || lexEntry?.ipa || ""),
        example_en: lexEntry?.example_en || (vocabMatch ? ex.target_en : "") || "",
        example_es: lexEntry?.example_es || (vocabMatch ? (ex.translation_es || ex.es || "") : "") || "",
        colloc: lexEntry?.colloc || "",
        note: lexEntry?.note || "",
      };
    }

    function startSingleWordDrill(wordDisplay) {
      const clean = String(wordDisplay || "").replace(/[.,!?;:"'()¡¿]+$/g, "").trim();
      if (!clean) return;
      closeWordPopover();
      stopMediaAndSpeech();
      redOnlyWords = null;
      singleWordDrill = { word: clean, target: 3, done: 0 };
      renderActiveTarget();
    }

    function openWordPopover(anchor) {
      if (!anchor) return;
      const state = anchor.getAttribute("data-state");
      if (state !== "warn" && state !== "bad") return;
      clearPopCloseTimer();
      if (activePopoverAnchor && activePopoverAnchor !== anchor) {
        activePopoverAnchor.setAttribute("aria-expanded", "false");
      }
      activePopoverAnchor = anchor;
      anchor.setAttribute("aria-expanded", "true");

      const wordDisplay = anchor.getAttribute("data-word-display") || anchor.textContent.trim();
      const wordKey = anchor.getAttribute("data-word-key") || normalizeLexKey(wordDisplay);
      const heard = anchor.getAttribute("data-heard") || "";
      const ex = exercises[currentIdx] || {};

      const renderContents = () => {
        if (activePopoverAnchor !== anchor) return;
        clearNode(wordPopover);
        const entry = lookupWordEntry(wordKey);
        const syllables = entry?.syllables || fallbackSyllables(wordKey);
        const ipa = entry?.ipa || "";
        const respelling = entry?.respelling || fallbackRespelling(wordKey, ipa);
        const esText = entry?.es || "";

        const wordState = anchor.getAttribute("data-state") || "warn";
        const stateLabel = wordState === "bad" ? "✕ No se entendió" : "≈ Mejorable";

        const header = el(doc, "div", { className: "sp-pop-header" });
        const titleWrap = el(doc, "div", { className: "sp-pop-title-wrap" });
        const titleEl = el(doc, "strong", { id: "sp-pop-title", className: "sp-pop-word", lang: "en" }, wordDisplay);
        titleWrap.appendChild(titleEl);
        titleWrap.appendChild(el(doc, "span", { className: `sp-pop-badge is-${wordState}` }, stateLabel));
        if (entry?.pos) {
          titleWrap.appendChild(el(doc, "span", { className: "sp-pop-pos" }, entry.pos));
        }
        const closeBtn = el(doc, "button", { type: "button", className: "sp-pop-close", "aria-label": "Cerrar tarjeta" }, "✕");
        closeBtn.addEventListener("click", () => closeWordPopover({ restoreFocus: true }), { signal });
        header.append(titleWrap, closeBtn);
        wordPopover.appendChild(header);

        const phonBox = el(doc, "p", { className: "sp-pop-phonetics" });
        if (ipa) {
          phonBox.appendChild(el(doc, "span", { className: "sp-pop-ipa" }, `IPA ${ipa} · `));
        }
        phonBox.appendChild(doc.createTextNode(`Cómo suena: ${respelling}`));
        wordPopover.appendChild(phonBox);

        const transBox = el(doc, "div", { className: "sp-pop-translation" });
        const bookIcon = svgEl(doc, "svg", {
          class: "sp-pop-book-icon",
          viewBox: "0 0 20 20",
          width: "18",
          height: "18",
          "aria-hidden": "true",
        });
        bookIcon.appendChild(svgEl(doc, "path", {
          d: "M3 4.5A2.5 2.5 0 0 1 5.5 2H10v15H5.5A2.5 2.5 0 0 0 3 19.5V4.5Zm14 0A2.5 2.5 0 0 0 14.5 2H10v15h4.5a2.5 2.5 0 0 1 2.5 2.5V4.5Z",
          stroke: "currentColor",
          "stroke-width": "1.4",
          "stroke-linejoin": "round",
          fill: "none",
        }));
        const transBody = el(doc, "div", { className: "sp-pop-translation-body" });
        if (esText) {
          transBody.appendChild(el(doc, "p", { className: "sp-pop-es" }, `Traducción: ${esText}`));
          if (entry?.example_en) {
            const exP = el(doc, "p", { className: "sp-pop-example" });
            exP.appendChild(el(doc, "span", { lang: "en" }, entry.example_en));
            if (entry.example_es) {
              exP.appendChild(doc.createTextNode(` — ${entry.example_es}`));
            }
            transBody.appendChild(exP);
          } else if (entry?.colloc) {
            transBody.appendChild(el(doc, "p", { className: "sp-pop-example" }, `Uso frecuente: ${entry.colloc}`));
          }
          if (entry?.note) {
            transBody.appendChild(el(doc, "p", { className: "sp-pop-note" }, entry.note));
          }
        } else {
          transBody.appendChild(el(doc, "p", { className: "sp-pop-missing" }, "Sin traducción en el glosario"));
        }
        transBox.append(bookIcon, transBody);
        wordPopover.appendChild(transBox);

        const diagramWrap = el(doc, "div", { className: "sp-pop-diagram" });
        const phonNodeText = ipa ? `${syllables} ${ipa}` : syllables;
        diagramWrap.appendChild(
          buildMiniDiagramSvg(doc, wordDisplay, phonNodeText, esText || "Sin glosa")
        );
        const heardText = heard
          ? `Lo que entendió el navegador: «${heard}»`
          : "Lo que entendió el navegador: (no se escuchó)";
        const heardP = el(doc, "p", { className: "sp-pop-heard" });
        heardP.appendChild(el(doc, "span", { className: "sp-pop-heard-icon", "aria-hidden": "true" }, "⚠ "));
        heardP.appendChild(doc.createTextNode(heardText));
        diagramWrap.appendChild(heardP);
        wordPopover.appendChild(diagramWrap);

        const actions = el(doc, "div", { className: "sp-pop-actions" });
        const listenBtn = el(
          doc,
          "button",
          { type: "button", className: "sp-pop-listen-btn", "aria-expanded": "false" },
          "🔊 Escuchar"
        );
        const drillBtn = el(
          doc,
          "button",
          { type: "button", className: "is-primary sp-pop-drill-btn" },
          "🔁 Practicar solo esta palabra"
        );
        actions.append(listenBtn, drillBtn);
        wordPopover.appendChild(actions);

        const audioPanel = el(doc, "div", { className: "sp-pop-audio-panel", hidden: true });
        const wordSayPanel = createSayItPanel(doc, {
          title: "Escuchar cómo se dice",
          text: wordDisplay,
          translation: esText,
          respelling,
          syllables,
          mode: "word",
          defaultAccent: ex.accent || "en-US",
          compact: true,
          signal,
          onCompare: ({ text: cmpText, accent: cmpAcc, playModel, setStatus }) => {
            runCompareFlow({
              targetText: cmpText,
              accent: cmpAcc,
              playModel,
              setStatus,
              updateMainCard: false,
            });
          },
        });
        audioPanel.appendChild(wordSayPanel.element);
        wordPopover.appendChild(audioPanel);

        listenBtn.addEventListener("click", () => {
          const nextHidden = !audioPanel.hidden;
          audioPanel.hidden = nextHidden;
          listenBtn.setAttribute("aria-expanded", nextHidden ? "false" : "true");
          if (!nextHidden) wordSayPanel.play();
          positionWordPopover(anchor);
        }, { signal });

        drillBtn.addEventListener("click", () => startSingleWordDrill(wordDisplay), { signal });

        wordPopover.hidden = false;
        positionWordPopover(anchor);
      };

      if (lexiconCache) {
        renderContents();
      } else {
        loadLexicon(doc).then(() => renderContents());
      }
    }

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

    function runCompareFlow({ targetText, accent, playModel, setStatus, updateMainCard = true }) {
      const caps = recMod?.capabilities
        ? recMod.capabilities()
        : { supported: Boolean(recMod && recMod.isSupported()), message: "" };
      if (!caps.supported || !recMod) {
        setStatus(caps.message || "El reconocimiento de voz no está disponible.");
        return;
      }
      const startRec = () => {
        setStatus("🎙️ Tu turno: habla ahora...");
        if (activeRecognizer) {
          if (typeof activeRecognizer.destroy === "function") activeRecognizer.destroy();
          else activeRecognizer.stop();
          activeRecognizer = null;
        }
        activeRecognizer = recMod.createListener({
          lang: accent || "en-US",
          onVolume: (level) => {
            volumeMeter.value = Math.round(Math.max(0, Math.min(1, level)) * 100);
          },
          onFinal: ({ transcript, alternatives }) => {
            const finalConfidence = Array.isArray(alternatives) && alternatives[0] && typeof alternatives[0].confidence === "number"
              ? alternatives[0].confidence
              : null;
            const inputObj = { transcript, alternatives: alternatives || [], finalConfidence };
            let res;
            if (updateMainCard) {
              textInput.value = transcript;
              res = evaluateText(inputObj);
            } else if (scoreMod) {
              res = scoreMod.scoreUtterance(targetText, inputObj, { passThreshold: 70, level: lessonLevel });
            }
            const scoreVal = res ? res.score : 0;
            setStatus(`Comparación: ${scoreVal}/100 · Lo que dijiste: «${transcript || "(silencio)"}»`);
            if (activeRecognizer && typeof activeRecognizer.stop === "function") {
              activeRecognizer.stop();
            }
          },
          onError: ({ message }) => {
            setStatus(message || "Error al grabar para comparar.");
          },
        });
        activeRecognizer.start();
      };

      setStatus("🔊 Escuchando modelo...");
      const handle = playModel(startRec);
      if (!handle) startRec();
    }

    const mainSayPanel = createSayItPanel(doc, {
      title: "Escuchar cómo se dice",
      text: "",
      translation: "",
      mode: "phrase",
      signal,
      onCompare: ({ text: cmpText, accent: cmpAcc, playModel, setStatus }) => {
        runCompareFlow({
          targetText: cmpText,
          accent: cmpAcc,
          playModel,
          setStatus,
          updateMainCard: true,
        });
      },
    });
    controlsRow.appendChild(mainSayPanel.element);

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
        applyWordState(span, item.display, "pending", "Aún no dicha.", "");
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
          applyWordState(span, text, item.state || item.status, item.reason_es, item.heard || "");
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
        singleWordDrill = null;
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
          applyWordState(span, text, item.state || item.status, item.reason_es, item.heard || "");
          wordsContainer.appendChild(span);
          if (idx < words.length - 1) wordsContainer.appendChild(doc.createTextNode(" "));
          return span;
        });
      } else {
        words.forEach((item, idx) => {
          const span = wordSpans[idx];
          const wordText = currentWordItems[idx]?.display || item.target || item.word || "";
          applyWordState(span, wordText, item.state || item.status, item.reason_es, item.heard || "");
        });
      }

      const okCount = words.filter((w) => (w.state || w.status) === "ok").length;
      if (singleWordDrill) {
        singleWordDrill.done = Math.min(singleWordDrill.target, okCount);
        drillBannerText.textContent = singleWordDrill.done >= singleWordDrill.target
          ? `¡Excelente! Repetiste «${singleWordDrill.word}» ${singleWordDrill.done}/${singleWordDrill.target} veces.`
          : `Mini práctica: repite «${singleWordDrill.word}» 3 veces seguidas · Progreso: ${singleWordDrill.done}/${singleWordDrill.target}`;
      }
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
      closeWordPopover();
      const baseSentence = sentences[sentenceIdx] || exercises[currentIdx]?.target_en || "";
      if (singleWordDrill && singleWordDrill.word) {
        activeTargetText = `${singleWordDrill.word} ${singleWordDrill.word} ${singleWordDrill.word}`;
        drillBanner.hidden = false;
        drillBannerText.textContent = `Mini práctica: repite «${singleWordDrill.word}» 3 veces seguidas · Progreso: ${singleWordDrill.done}/${singleWordDrill.target}`;
      } else {
        drillBanner.hidden = true;
        activeTargetText = Array.isArray(redOnlyWords) && redOnlyWords.length > 0
          ? redOnlyWords.join(" ")
          : baseSentence;
      }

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
      const currentEx = exercises[currentIdx];
      const modeKind = singleWordDrill
        ? "word"
        : (sentences.length > 1 ? "text" : "phrase");
      mainSayPanel.update({
        text: activeTargetText,
        translation: currentEx.translation_es || currentEx.es || currentEx.prompt_es || "",
        mode: modeKind,
        defaultAccent: currentEx.accent || "en-US",
      });
      if (!lexiconCache) {
        loadLexicon(doc).then(() => mainSayPanel.render());
      }
    }

    function renderExercise() {
      stopMediaAndSpeech();
      const ex = exercises[currentIdx];
      sentenceIdx = 0;
      redOnlyWords = null;
      singleWordDrill = null;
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
        singleWordDrill = null;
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

    drillExitBtn.addEventListener(
      "click",
      () => {
        stopMediaAndSpeech();
        singleWordDrill = null;
        renderActiveTarget();
      },
      { signal }
    );

    wordsContainer.addEventListener(
      "mouseover",
      (e) => {
        const wordEl = e.target?.closest?.('.sp-word[data-state="warn"], .sp-word[data-state="bad"]');
        if (wordEl && wordsContainer.contains(wordEl)) {
          openWordPopover(wordEl);
        }
      },
      { signal }
    );

    wordsContainer.addEventListener(
      "mouseout",
      (e) => {
        const wordEl = e.target?.closest?.('.sp-word[data-state="warn"], .sp-word[data-state="bad"]');
        if (!wordEl) return;
        const related = e.relatedTarget;
        if (related && (wordPopover.contains(related) || wordEl.contains(related))) return;
        scheduleCloseWordPopover();
      },
      { signal }
    );

    wordsContainer.addEventListener(
      "focusin",
      (e) => {
        const wordEl = e.target?.closest?.('.sp-word[data-state="warn"], .sp-word[data-state="bad"]');
        if (wordEl && wordsContainer.contains(wordEl)) {
          openWordPopover(wordEl);
        }
      },
      { signal }
    );

    wordsContainer.addEventListener(
      "click",
      (e) => {
        const wordEl = e.target?.closest?.('.sp-word[data-state="warn"], .sp-word[data-state="bad"]');
        if (wordEl && wordsContainer.contains(wordEl)) {
          openWordPopover(wordEl);
        }
      },
      { signal }
    );

    wordsContainer.addEventListener(
      "keydown",
      (e) => {
        const wordEl = e.target?.closest?.('.sp-word[data-state="warn"], .sp-word[data-state="bad"]');
        if (!wordEl) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openWordPopover(wordEl);
        }
      },
      { signal }
    );

    wordPopover.addEventListener("mouseenter", clearPopCloseTimer, { signal });
    wordPopover.addEventListener(
      "mouseleave",
      (e) => {
        const related = e.relatedTarget;
        if (related && activePopoverAnchor && activePopoverAnchor.contains(related)) return;
        scheduleCloseWordPopover();
      },
      { signal }
    );

    doc.addEventListener(
      "focusin",
      (e) => {
        if (wordPopover.hidden) return;
        const target = e.target;
        if (wordPopover.contains(target) || (activePopoverAnchor && activePopoverAnchor.contains(target))) {
          clearPopCloseTimer();
          return;
        }
        closeWordPopover();
      },
      { signal }
    );

    doc.addEventListener(
      "click",
      (e) => {
        if (wordPopover.hidden) return;
        const target = e.target;
        if (wordPopover.contains(target) || (activePopoverAnchor && activePopoverAnchor.contains(target))) return;
        closeWordPopover();
      },
      { signal }
    );

    doc.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape" && !wordPopover.hidden) {
          e.preventDefault();
          closeWordPopover({ restoreFocus: true });
        }
      },
      { signal }
    );

    root.addEventListener("scroll", () => positionWordPopover(activePopoverAnchor), { passive: true, signal });
    root.addEventListener("resize", () => positionWordPopover(activePopoverAnchor), { passive: true, signal });
    root.addEventListener("pagehide", stop, { signal });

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
    createSayItPanel,
  };
});
