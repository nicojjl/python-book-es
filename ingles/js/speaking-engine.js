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

  const STATE_LABELS_ES = Object.freeze({
    ok: "bien",
    warn: "mejorable",
    bad: "no se entendió",
    current: "palabra actual",
    spoken: "leída, pendiente de evaluar",
    pending: "pendiente",
  });

  const VALID_STATES = new Set(["ok", "warn", "bad", "current", "pending", "spoken"]);
  const SVG_NS = "http://www.w3.org/2000/svg";
  const COMMON_WORD_GLOSSES = Object.freeze({
    a: "un; una", an: "un; una", the: "el; la; los; las", when: "cuándo; cuando",
    where: "dónde; donde", what: "qué; lo que", who: "quién; quien", why: "por qué",
    how: "cómo; como", which: "cuál; que", we: "nosotros; nosotras", they: "ellos; ellas",
    us: "nos; nosotros", them: "los; las; les", it: "eso; lo; la", is: "es; está",
    are: "son; están", was: "era; estaba; fue", were: "eran; estaban; fueron",
    of: "de", to: "a; para", for: "para; por", as: "como; mientras",
    be: "ser; estar", been: "sido; estado", does: "hace; auxiliar de pregunta o negación",
    leaves: "hojas; se va; deja", will: "auxiliar de futuro; voluntad",
  });

  let lexiconPromise = null;
  let lexiconCache = null;
  let dictionaryPromise = null;
  let dictionaryCache = null;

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

  function loadDictionary(doc) {
    if (dictionaryCache) return Promise.resolve(dictionaryCache);
    if (dictionaryPromise) return dictionaryPromise;
    if (typeof root.fetch !== "function") return Promise.resolve({});
    const standalone = doc.body.hasAttribute("data-speaking-standalone");
    const base = standalone ? "../../data/" : "ingles/data/";
    dictionaryPromise = root.fetch(base + "speaking-dictionary.json")
      .then((response) => {
        if (!response.ok) throw new Error("Diccionario de Speaking no disponible");
        return response.json();
      })
      .then((data) => {
        dictionaryCache = data.words;
        return dictionaryCache;
      })
      .catch(() => ({}))
      .finally(() => { dictionaryPromise = null; });
    return dictionaryPromise;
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


  function audioLabel(doc, label, path) {
    const wrapper = el(doc, "span", { className: "sp-audio-label" });
    const icon = svgEl(doc, "svg", {
      viewBox: "0 0 24 24", width: "17", height: "17", fill: "none",
      stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round",
      "stroke-linejoin": "round", "aria-hidden": "true",
    });
    icon.appendChild(svgEl(doc, "path", { d: path }));
    wrapper.append(icon, doc.createTextNode(label));
    return wrapper;
  }

  function createSayItPanel(doc, opts = {}) {
    const voices = root.ReadBookVoices;
    const listener = opts.signal ? { signal: opts.signal } : undefined;
    const panel = el(doc, "div", { className: "sp-say-panel sp-say-inline", role: "group", "aria-label": "Audio del modelo" });
    let targetText = opts.text || "";
    let accent = opts.defaultAccent || "en-US";
    let rate = 1;
    let previousVolume = "100";
    let handle;
    const volume = el(doc, "input", { type: "range", min: "0", max: "100", value: "100", "aria-label": "Volumen" });
    const percentMark = "\u00a0%";
    const volumeValue = el(doc, "output", { "aria-hidden": "true" }, volume.value + percentMark);
    const volumeMenu = el(doc, "div", { className: "sp-audio-options sp-audio-volume" });
    volumeMenu.append(volume, volumeValue);
    const syncVolume = () => { volumeValue.textContent = volume.value + percentMark; };
    volume.addEventListener("input", syncVolume, listener);

    const speedMenu = el(doc, "div", { className: "sp-audio-options sp-audio-speed", role: "group", "aria-label": "Velocidad" });
    for (const option of [0.6, 0.8, 1]) {
      const label = String(option).replace(".", ",") + "×";
      const button = el(doc, "button", { type: "button", "aria-pressed": String(option === rate) }, label);
      button.addEventListener("click", () => {
        rate = option;
        for (const control of speedMenu.children) control.setAttribute("aria-pressed", String(control === button));
      }, listener);
      speedMenu.append(button);
    }

    const playBtn = el(doc, "button", { type: "button", className: "sp-say-play-btn", "aria-label": "Escuchar modelo" });
    playBtn.classList.add("is-primary");
    playBtn.append(audioLabel(doc, "Escuchar", "M11 4 6 8H3v8h3l5 4V4Zm4 5a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"));
    const speedGroup = el(doc, "div", { className: "sp-audio-setting" });
    const volumeGroup = el(doc, "div", { className: "sp-audio-setting" });
    speedGroup.append(audioLabel(doc, "Velocidad", "m4 6 7 6-7 6V6Zm9 0 7 6-7 6V6Z"), speedMenu);
    volumeGroup.append(audioLabel(doc, "Volumen", "M3 7h18M3 17h18M8 4v6m8 4v6"), volumeMenu);
    panel.append(playBtn, speedGroup, volumeGroup);
    function stop() {
      handle?.cancel?.();
      handle = null;
    }
    function play({ onEnd } = {}) {
      stop();
      if (!targetText || !voices?.speakText) return null;
      function done() {
        handle = null;
      }
      handle = voices.speakText(targetText, {
        accent, rate, volume: Number(volume.value) / 100,
        onEnd: () => { done(); onEnd?.(); }, onError: done,
      });
      if (!handle) done();
      return handle;
    }
    playBtn.addEventListener("click", () => play(), listener);
    return {
      element: panel, play, stop,
      update({ text, defaultAccent }) {
        stop();
        targetText = text;
        accent = defaultAccent;
      },
      toggleMute() {
        if (volume.value === "0") volume.value = previousVolume;
        else {
          previousVolume = volume.value;
          volume.value = "0";
        }
        syncVolume();
      },
    };
  }

  let activeAbort = null;
  let activeRecognizer = null;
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

  let activeFallbackCleanup = null;

  function stopMediaAndSpeech() {
    clearAllTimers();
    if (typeof activeFallbackCleanup === "function") {
      try {
        activeFallbackCleanup();
      } catch {
        // noop
      }
    }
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

  function splitSentences(text) {
    const clean = String(text || "").trim();
    if (!clean) return [];
    const parts = clean.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
    return parts.length > 0 ? parts : [clean];
  }


  function resolvePassThreshold(lessonEl, sessionEl) {
    const raw = sessionEl?.getAttribute("data-pass-threshold")
      || lessonEl?.getAttribute("data-pass-threshold")
      || "70";
    const num = Number(raw);
    if (!Number.isFinite(num) || num <= 0) return 70;
    return num <= 1 ? Math.round(num * 100) : Math.max(1, Math.min(100, Math.round(num)));
  }

  function syncWordsToLeitner(storage, evalMod, wordStats = {}, now = Date.now()) {
    if (!storage || !evalMod || !storage.KEYS?.LEITNER?.key) return;
    let state = storage.get(storage.KEYS.LEITNER.key, { version: 1, boxes: {} });
    if (!state || typeof state !== "object" || !state.boxes) state = { version: 1, boxes: {} };
    let changed = false;
    for (const [rawWord, counts] of Object.entries(wordStats || {})) {
      const w = normalizeLexKey(rawWord);
      if (!w || !counts) continue;
      const cardId = `sp:${w}`;
      const lexEntry = lexiconCache ? lexiconCache[w] : null;
      if ((counts.bad || 0) > 0) {
        state = evalMod.addLeitnerCard(state, cardId, {
          es: lexEntry?.es || "",
          colloc: lexEntry?.syllables || "",
          context: "Repaso de pronunciación",
        }, now);
        state = evalMod.recordLeitnerAnswer(state, cardId, false, now);
        changed = true;
      } else if ((counts.ok || 0) > 0 && state.boxes[cardId]) {
        state = evalMod.recordLeitnerAnswer(state, cardId, true, now);
        changed = true;
      }
    }
    if (changed) {
      storage.set(storage.KEYS.LEITNER.key, state);
    }
  }

  const COMMON_MINIMAL_PAIRS = [
    ["ship", "sheep"],
    ["live", "leave"],
    ["bit", "beat"],
    ["sit", "seat"],
    ["fit", "feet"],
    ["slip", "sleep"],
    ["think", "sink"],
    ["very", "berry"],
    ["cheap", "sheep"],
    ["chip", "ship"],
  ];

  function resolveMinimalPair(ex) {
    if (Array.isArray(ex.pairs) && ex.pairs.length >= 2) {
      return [String(ex.pairs[0]), String(ex.pairs[1])];
    }
    if (Array.isArray(ex.pair) && ex.pair.length >= 2) {
      return [String(ex.pair[0]), String(ex.pair[1])];
    }
    const lower = String(ex.target_en || "").toLowerCase();
    for (const [a, b] of COMMON_MINIMAL_PAIRS) {
      if (new RegExp(`\\b(${a}|${b})\\b`, "i").test(lower)) {
        return [a, b];
      }
    }
    return ["ship", "sheep"];
  }

  const KEYWORD_STOPWORDS = new Set([
    "i", "am", "is", "are", "the", "a", "an", "to", "in", "on", "at", "of", "for", "and", "or", "my", "you", "your", "it", "this", "that",
  ]);

  function extractExpectedKeywords(ex, targetText) {
    if (Array.isArray(ex.keywords) && ex.keywords.length > 0) {
      return ex.keywords.map((k) => String(k || "").trim().toLowerCase()).filter(Boolean);
    }
    const tokens = String(targetText || "")
      .toLowerCase()
      .replace(/[^a-z0-9'\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !KEYWORD_STOPWORDS.has(w));
    return Array.from(new Set(tokens));
  }

  function getTranslateVariants(ex) {
    const raw = String(ex?.target_en || "").trim();
    if (!raw.includes("|")) return [raw];
    return raw.split("|").map((s) => s.trim()).filter(Boolean);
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

    if (state !== "spoken" && state !== "current") {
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

  function mountMovers(lesson, onProgressChange) {
    const controller = new AbortController();
    activeAbort = controller;
    const options = { signal: controller.signal };
    const storage = root.ReadBook?.storage;
    const completed = lesson.querySelector("[data-movers-finish-status]");
    const id = lesson.dataset.speakingLesson;
    let recordingButton = null;
    root.addEventListener("pagehide", stop, options);
    if (storage?.getSpeakingCompleted().includes(id)) completed.textContent = "Práctica revisada.";
    for (const button of lesson.querySelectorAll("[data-movers-jump]")) {
      button.addEventListener("click", () => {
        lesson.querySelector(`[data-movers-speaking-part="${button.dataset.moversJump}"] h2`)?.focus();
      }, options);
    }

    for (const part of lesson.querySelectorAll("[data-movers-speaking-part]")) {
      const prompt = part.querySelector("[data-movers-prompt]");
      const audio = part.querySelector("[data-movers-say]");
      const mic = part.querySelector("[data-movers-mic]");
      const answer = part.querySelector("textarea");
      const status = part.querySelector("[data-movers-status]");
      const restore = () => {
        mic.textContent = "Grabar respuesta";
        if (recordingButton === mic) recordingButton = null;
      };
      function resetMedia() {
        if (recordingButton) recordingButton.textContent = "Grabar respuesta";
        recordingButton = null;
        stopMediaAndSpeech();
      }
      audio.addEventListener("click", () => {
        resetMedia();
        root.ReadBookVoices?.speakText(prompt.textContent, {
          accent: "en-GB", rate: 0.88,
          onError: () => { status.textContent = "Audio no disponible. Puedes leer la consigna."; },
        });
      }, options);
      if (!root.ReadBookSpeechRec?.isSupported()) {
        mic.disabled = true;
        status.textContent = "Micrófono no disponible. Responde en voz alta y escribe si quieres revisar tu respuesta.";
        continue;
      }
      mic.addEventListener("click", () => {
        if (recordingButton === mic) {
          activeRecognizer.stop();
          return;
        }
        resetMedia();
        activeRecognizer = root.ReadBookSpeechRec.createRecognizer({
          lang: "en-GB",
          onResult: ({ transcript }) => {
            answer.value = [answer.value.trim(), transcript].filter(Boolean).join(" ");
          },
          onError: error => {
            status.textContent = error?.message || "El reconocimiento se interrumpió.";
            restore();
          },
          onEnd: restore,
        });
        recordingButton = mic;
        mic.textContent = "Detener grabación";
        status.textContent = "";
        activeRecognizer.start();
      }, options);
    }
    lesson.querySelector("[data-movers-finish]").addEventListener("click", () => {
      if (lesson.querySelector("[data-movers-reviewed]:not(:checked)")) {
        completed.textContent = "Revisa las cuatro partes antes de guardar.";
        return;
      }
      if (storage) {
        const ids = new Set(storage.getSpeakingCompleted());
        ids.add(id);
        storage.set(storage.KEYS.SPEAKING_COMPLETED.key, [...ids]);
      }
      completed.textContent = "Práctica revisada.";
      onProgressChange?.();
    }, options);
    return { stop };
  }

  function mount(container = root.document, onProgressChange) {
    stop();
    const doc = container.ownerDocument || root.document;
    const lessonEl = container.querySelector("[data-speaking-lesson]");
    if (lessonEl?.hasAttribute("data-movers-speaking")) return mountMovers(lessonEl, onProgressChange);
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
    const evalMod = root.ReadBookEval;
    const voicesMod = root.ReadBookVoices;
    const recMod = root.ReadBookSpeechRec;
    const scoreMod = root.ReadBookSpeakingScore;
    const lessonPassThreshold = resolvePassThreshold(lessonEl, sessionEl);

    let sessionQueue = exercises.map((ex, i) => ({ ...ex, _baseIdx: i, _isAdaptiveRetry: false }));
    let currentIdx = 0;
    let sentenceIdx = 0;
    let sentences = [];
    let activeTargetText = "";
    let redOnlyWords = null;
    let recording = false;
    let evaluateOnStop = false;
    let wordSpans = [];
    let activePopoverAnchor = null;
    let popCloseTimer = null;
    loadLexicon(doc);
    let currentWordItems = [];
    const scoresByEx = new Map();
    const adaptiveQueuedIds = new Set();
    let minimalPairTarget = "";
    let minimalPairAnswered = false;
    let shadowingRate = 0.8;
    let roleplayPartnerIdx = 0;
    let roleplayTurns = [];
    let micPermissionDenied = false;
    let activeFallbackMode = "";
    let mediaRecorderInst = null;
    let mediaStreamInst = null;
    let recordedChunks = [];
    let recordedBlobUrl = "";
    let recordedAudio = null;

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
    const adaptiveBadge = el(doc, "span", { className: "sp-adaptive-badge", hidden: true }, "Repaso adaptativo");
    progressRow.append(counterSpan, adaptiveBadge);

    const sessionProgressBar = el(doc, "progress", {
      className: "sp-session-progress",
      max: String(sessionQueue.length),
      value: "1",
      "aria-label": "Progreso de la sesión",
    });

    const targetBox = el(doc, "div", { className: "speaking-target-box" });
    const taskContext = el(doc, "p", { className: "sp-task-context", hidden: true });
    const paragraphPreview = el(doc, "div", { className: "sp-paragraph-context", lang: "en", hidden: true });
    const wordsContainer = el(doc, "p", { className: "speaking-target-en sp-words", lang: "en" });
    const translationRow = el(doc, "div", { className: "sp-translation-row" });
    const translationBtn = el(
      doc,
      "button",
      { type: "button", className: "sp-translation-toggle", "aria-expanded": "false" },
      "Mostrar traducción"
    );
    const translationBox = el(doc, "p", { className: "sp-translation", hidden: true });
    translationRow.append(translationBtn, translationBox);
    const minimalPairBox = el(doc, "div", { className: "sp-type-box sp-minimal-pair-box", hidden: true });
    const shadowingBox = el(doc, "div", { className: "sp-type-box sp-shadowing-box", hidden: true });
    const roleplayBox = el(doc, "div", { className: "sp-type-box sp-roleplay-box", hidden: true });
    const revealModelBtn = el(doc, "button", { type: "button", className: "sp-reveal-model-btn", hidden: true }, "Mostrar modelo en inglés");
    targetBox.append(
      taskContext,
      minimalPairBox,
      shadowingBox,
      roleplayBox,
      paragraphPreview,
      wordsContainer,
      revealModelBtn,
      translationRow
    );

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
    targetBox.appendChild(controlsRow);

    const inputRow = el(doc, "div", { className: "speaking-input-row" });
    const micBtn = el(
      doc,
      "button",
      { type: "button", className: "is-primary sp-mic-btn", "data-mic-state": "idle" },
      "🎙️ Grabar respuesta"
    );
    const textInput = el(doc, "textarea", {
      rows: "1",
      "aria-label": "Escribir respuesta en inglés",
      placeholder: "O escribe lo que dirías en inglés...",
      autocomplete: "off",
      spellcheck: "false",
    });
    const evalBtn = el(doc, "button", { type: "button", className: "sp-eval-btn" }, "Evaluar");
    inputRow.append(micBtn, textInput, evalBtn);
    const responsePreview = el(doc, "p", { className: "sp-response-preview", hidden: true });
    function showResponse(value) {
      textInput.value = value;
      responsePreview.textContent = value;
      responsePreview.hidden = value.length <= 72 && !value.includes("\n");
    }
    textInput.addEventListener("input", () => showResponse(textInput.value), { signal });

    const volumeMeter = el(doc, "progress", {
      className: "speaking-volume-meter",
      max: "100",
      value: "0",
      "aria-label": "Nivel de entrada del micrófono",
      hidden: true,
    });
    const privacyEl = el(doc, "p", { className: "speaking-privacy", hidden: true });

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


    const navRow = el(doc, "div", { className: "speaking-nav-row" });
    const prevBtn = el(doc, "button", { type: "button" }, "← Anterior");
    const nextBtn = el(doc, "button", { type: "button" }, "Siguiente →");
    navRow.append(prevBtn, nextBtn);

    const fallbackPanel = el(doc, "section", {
      className: "sp-fallback-panel",
      "aria-label": "Opciones alternativas de práctica",
      hidden: true,
    });
    const fallbackNotice = el(doc, "p", { className: "sp-fallback-msg", role: "status", "aria-live": "polite" });
    const fallbackModesRow = el(doc, "div", { className: "sp-fallback-modes", role: "group", "aria-label": "Modos alternativos" });
    const modeRecCmpBtn = el(
      doc,
      "button",
      { type: "button", className: "sp-fallback-mode-btn", "data-fallback-mode": "record-compare", "aria-pressed": "false" },
      "🎙️ Escucha tu grabación"
    );
    const modeSelfEvalBtn = el(
      doc,
      "button",
      { type: "button", className: "sp-fallback-mode-btn", "data-fallback-mode": "self-eval", "aria-pressed": "false" },
      "✋ Autoevaluación manual"
    );
    const modeListenFreeBtn = el(
      doc,
      "button",
      { type: "button", className: "sp-fallback-mode-btn", "data-fallback-mode": "listen-free", "aria-pressed": "false" },
      "🎧 Solo escucha y repetición libre"
    );
    fallbackModesRow.append(modeRecCmpBtn, modeSelfEvalBtn, modeListenFreeBtn);

    const recCompareBox = el(doc, "div", { className: "sp-fallback-box sp-record-compare-box", hidden: true });
    const recPrivacyNote = el(
      doc,
      "p",
      { className: "sp-fallback-note" },
      "Grabación local solo en memoria: tu voz no se sube a ningún servidor ni se guarda en disco."
    );
    const recCompareControls = el(doc, "div", { className: "sp-fallback-actions" });
    const recCmpBtn = el(doc, "button", { type: "button", className: "is-primary sp-rec-cmp-btn" }, "🎙️ Grabar mi voz");
    const playModelABtn = el(doc, "button", { type: "button", className: "sp-ab-model-btn" }, "Escuchar ejemplo");
    const playMineBBtn = el(doc, "button", { type: "button", className: "sp-ab-mine-btn", disabled: true }, "Escuchar mi voz");
    recCompareControls.append(recCmpBtn, playModelABtn, playMineBBtn);
    const recCmpStatus = el(doc, "p", { className: "sp-fallback-status sp-rec-cmp-status", role: "status", "aria-live": "polite" });
    recCompareBox.append(recPrivacyNote, recCompareControls, recCmpStatus);

    const selfEvalBox = el(doc, "div", { className: "sp-fallback-box sp-self-eval-box", hidden: true });
    const selfEvalNote = el(
      doc,
      "p",
      { className: "sp-fallback-note" },
      "Toca cada palabra arriba para marcarla (✓ Bien → ≈ Mejorable → ✕ A repasar). Se guarda en SPEAKING_STATS como «autoevaluada», separada de la puntuación automática."
    );
    const selfEvalStatus = el(doc, "p", { className: "sp-fallback-status sp-self-eval-status", role: "status", "aria-live": "polite" });
    const selfEvalActions = el(doc, "div", { className: "sp-fallback-actions" });
    const saveSelfEvalBtn = el(doc, "button", { type: "button", className: "is-primary sp-save-self-eval-btn" }, "💾 Guardar autoevaluación");
    const resetSelfEvalBtn = el(doc, "button", { type: "button", className: "sp-reset-self-eval-btn" }, "Reiniciar marcas");
    selfEvalActions.append(saveSelfEvalBtn, resetSelfEvalBtn);
    selfEvalBox.append(selfEvalNote, selfEvalStatus, selfEvalActions);

    const listenFreeBox = el(doc, "div", { className: "sp-fallback-box sp-listen-free-box", hidden: true });
    const listenFreeNote = el(
      doc,
      "p",
      { className: "sp-fallback-note" },
      "Modo solo escucha y repetición libre (sin puntuación). Escucha el modelo las veces que quieras y repite en voz alta a tu ritmo."
    );
    const listenFreeActions = el(doc, "div", { className: "sp-fallback-actions" });
    const listenFreePlayBtn = el(doc, "button", { type: "button", className: "is-primary sp-listen-free-play-btn" }, "🔊 Escuchar modelo");
    const listenFreeNextBtn = el(doc, "button", { type: "button", className: "sp-listen-free-next-btn" }, "Siguiente ejercicio →");
    listenFreeActions.append(listenFreePlayBtn, listenFreeNextBtn);
    listenFreeBox.append(listenFreeNote, listenFreeActions);

    fallbackPanel.append(fallbackNotice, fallbackModesRow, recCompareBox, selfEvalBox, listenFreeBox);

    card.append(
      cardKicker,
      progressRow,
      sessionProgressBar,
      targetBox,
      legend,
      fallbackPanel,
      inputRow,
      responsePreview,
      volumeMeter,
      privacyEl,
      summaryBox,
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
      const ex = sessionQueue[currentIdx] || {};
      const vocabMatch = (ex.vocab || []).find((v) => normalizeLexKey(v.w) === wordKey);
      const lexEntry = lexiconCache && lexiconCache[wordKey] ? lexiconCache[wordKey] : null;
      const commonGloss = Object.hasOwn(COMMON_WORD_GLOSSES, wordKey) ? COMMON_WORD_GLOSSES[wordKey] : "";
      const dictionaryGloss = dictionaryCache && Object.hasOwn(dictionaryCache, wordKey) ? dictionaryCache[wordKey] : "";
      if (!vocabMatch && !lexEntry && !commonGloss && !dictionaryGloss) return null;
      return {
        w: vocabMatch?.w || lexEntry?.w || wordKey,
        es: vocabMatch?.es || lexEntry?.es || commonGloss || dictionaryGloss,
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

    function openWordPopover(anchor) {
      if (!anchor || recording || activeFallbackMode === "self-eval") return;
      if (activePopoverAnchor === anchor && !wordPopover.hidden) {
        clearPopCloseTimer();
        return;
      }
      clearPopCloseTimer();
      if (activePopoverAnchor && activePopoverAnchor !== anchor) {
        activePopoverAnchor.setAttribute("aria-expanded", "false");
      }
      activePopoverAnchor = anchor;
      anchor.setAttribute("aria-expanded", "true");

      const wordDisplay = anchor.getAttribute("data-word-display") || anchor.textContent.trim();
      const wordKey = anchor.getAttribute("data-word-key") || normalizeLexKey(wordDisplay);
      const heard = anchor.getAttribute("data-heard") || "";
      const ex = sessionQueue[currentIdx] || {};

      const renderContents = () => {
        if (activePopoverAnchor !== anchor) return;
        clearNode(wordPopover);
        const entry = lookupWordEntry(wordKey);
        const syllables = entry?.syllables || fallbackSyllables(wordKey);
        const ipa = entry?.ipa || "";
        const respelling = entry?.respelling || fallbackRespelling(wordKey, ipa);
        const esText = entry?.es || "";

        const wordState = anchor.getAttribute("data-state") || "warn";
        const stateLabel = { ok: "✓ Bien", bad: "✕ No se entendió", warn: "≈ Mejorable" }[wordState] || "Sin evaluar";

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
        if (wordState !== "pending") diagramWrap.appendChild(heardP);
        wordPopover.appendChild(diagramWrap);

        diagramWrap.prepend(createSayItPanel(doc, {
          text: wordDisplay, defaultAccent: ex.accent || "en-US", signal,
        }).element);

        wordPopover.hidden = false;
        positionWordPopover(anchor);
      };

      const showWord = () => {
        if (activePopoverAnchor !== anchor) return;
        if (lookupWordEntry(wordKey)?.es || dictionaryCache) {
          renderContents();
        } else {
          loadDictionary(doc).then(renderContents);
        }
      };
      if (lexiconCache) showWord();
      else loadLexicon(doc).then(showWord);
    }

    const mainSayPanel = createSayItPanel(doc, { signal });
    controlsRow.appendChild(mainSayPanel.element);

    function speakCurrentModel(accentOverride, rate = 1) {
      const ex = sessionQueue[currentIdx];
      voicesMod?.speakText(activeTargetText || ex.target_en, { accent: accentOverride || ex.accent || "en-US", rate });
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
      updateWordInteractivity();
    }

    function getEnvCapabilities() {
      const caps = recMod?.capabilities
        ? recMod.capabilities()
        : {
            recognition: Boolean(root.SpeechRecognition || root.webkitSpeechRecognition),
            mediaRecorder: Boolean(root.MediaRecorder),
            supported: Boolean(recMod && recMod.isSupported()),
            message: "",
          };
      const hasRecognition = Boolean(caps.supported);
      const hasMediaRecorder = Boolean(root.MediaRecorder && root.navigator?.mediaDevices?.getUserMedia);
      const hasSynthesis = Boolean(root.speechSynthesis && root.SpeechSynthesisUtterance);
      return { caps, hasRecognition, hasMediaRecorder, hasSynthesis };
    }

    function stopRecordedMedia({ clearBlob = false } = {}) {
      if (recordedAudio) {
        try {
          recordedAudio.pause();
          recordedAudio.currentTime = 0;
        } catch {
          // noop
        }
        recordedAudio = null;
      }
      if (mediaRecorderInst && mediaRecorderInst.state !== "inactive") {
        try {
          mediaRecorderInst.stop();
        } catch {
          // noop
        }
      }
      mediaRecorderInst = null;
      if (mediaStreamInst && typeof mediaStreamInst.getTracks === "function") {
        mediaStreamInst.getTracks().forEach((t) => {
          try {
            t.stop();
          } catch {
            // noop
          }
        });
      }
      mediaStreamInst = null;
      if (clearBlob && recordedBlobUrl) {
        try {
          root.URL?.revokeObjectURL?.(recordedBlobUrl);
        } catch {
          // noop
        }
        recordedBlobUrl = "";
        recordedChunks = [];
      }
      recCmpBtn.textContent = "🎙️ Grabar mi voz";
      recCmpBtn.setAttribute("data-rec-state", "idle");
      playMineBBtn.disabled = !recordedBlobUrl;
    }

    activeFallbackCleanup = () => stopRecordedMedia({ clearBlob: true });

    function updateWordInteractivity() {
      const isSelfEval = activeFallbackMode === "self-eval";
      for (const span of wordSpans) {
        if (isSelfEval) {
          span.setAttribute("data-self-eval", "true");
          span.setAttribute("role", "button");
          span.setAttribute("tabindex", "0");
        } else {
          span.removeAttribute("data-self-eval");
          if (!span.hasAttribute("aria-haspopup")) span.removeAttribute("role");
        }
      }
    }

    function computeSelfEvalSummary() {
      let ok = 0;
      let warn = 0;
      let bad = 0;
      let pending = 0;
      const wordStats = {};
      for (const span of wordSpans) {
        const st = span.getAttribute("data-state") || "pending";
        const key = String(span.dataset.word || span.textContent || "").trim().toLowerCase();
        if (st === "ok") ok += 1;
        else if (st === "warn") warn += 1;
        else if (st === "bad") bad += 1;
        else pending += 1;
        if (key && (st === "ok" || st === "warn" || st === "bad")) {
          if (!wordStats[key]) wordStats[key] = { ok: 0, warn: 0, bad: 0 };
          wordStats[key][st] += 1;
        }
      }
      const total = Math.max(1, wordSpans.length);
      const score = Math.round(((ok + warn * 0.5) / total) * 100);
      return { ok, warn, bad, pending, total, score, wordStats };
    }

    function updateSelfEvalStatus() {
      const { ok, warn, bad, pending } = computeSelfEvalSummary();
      selfEvalStatus.textContent = `Marcadas: ${ok} bien · ${warn} mejorable · ${bad} a repasar · ${pending} pendiente(s).`;
    }

    function setFallbackMode(nextMode) {
      const { hasRecognition, hasMediaRecorder, hasSynthesis } = getEnvCapabilities();
      const needsFallback = !hasRecognition || micPermissionDenied;
      if (!needsFallback && !nextMode) {
        activeFallbackMode = "";
        recCompareBox.hidden = true;
        selfEvalBox.hidden = true;
        listenFreeBox.hidden = true;
        updateWordInteractivity();
        return;
      }
      let mode = nextMode;
      if (mode === "record-compare" && !hasMediaRecorder) {
        mode = "self-eval";
      }
      activeFallbackMode = mode || (hasMediaRecorder ? "record-compare" : "self-eval");

      modeRecCmpBtn.disabled = !hasMediaRecorder;
      modeRecCmpBtn.title = hasMediaRecorder ? "" : "MediaRecorder no está disponible en este navegador.";
      modeRecCmpBtn.setAttribute("aria-pressed", String(activeFallbackMode === "record-compare"));
      modeSelfEvalBtn.setAttribute("aria-pressed", String(activeFallbackMode === "self-eval"));
      modeListenFreeBtn.setAttribute("aria-pressed", String(activeFallbackMode === "listen-free"));

      recCompareBox.hidden = activeFallbackMode !== "record-compare";
      selfEvalBox.hidden = activeFallbackMode !== "self-eval";
      listenFreeBox.hidden = activeFallbackMode !== "listen-free";

      playModelABtn.hidden = !hasSynthesis;
      listenFreePlayBtn.hidden = !hasSynthesis;

      if (activeFallbackMode === "self-eval") {
        wordsContainer.hidden = false;
        revealModelBtn.hidden = true;
        updateSelfEvalStatus();
      } else if (activeFallbackMode === "listen-free") {
        summaryBox.hidden = true;
      }
      updateWordInteractivity();
    }

    function updateFallbackUi() {
      const { hasRecognition, hasMediaRecorder, hasSynthesis } = getEnvCapabilities();
      const recBlocked = !hasRecognition || micPermissionDenied;
      const showPanel = recBlocked || !hasSynthesis;
      fallbackPanel.hidden = !showPanel;
      if (!showPanel) {
        fallbackModesRow.hidden = true;
        setFallbackMode("");
        return;
      }

      const parts = [];
      if (!hasRecognition) {
        parts.push(
          "Tu navegador no admite reconocimiento de voz (por ejemplo, Firefox o algunos Safari/iOS). Para evaluación automática te recomendamos usar Google Chrome o Microsoft Edge."
        );
      } else if (micPermissionDenied) {
        parts.push(
          "El acceso al micrófono fue denegado. Habilítalo en la configuración del navegador (recomendado: Chrome o Edge) o practica con las opciones alternativas aquí abajo."
        );
      }
      if (!hasSynthesis) {
        parts.push(
          "La síntesis de voz no está disponible en este navegador; consulta la transcripción y abre la ficha de cada palabra."
        );
        wordsContainer.hidden = false;
        revealModelBtn.hidden = true;
        if (translationBox.textContent) {
          translationBox.hidden = false;
          translationBtn.setAttribute("aria-expanded", "true");
          translationBtn.textContent = "Ocultar traducción";
        }
      }
      fallbackNotice.textContent = parts.join(" ");
      fallbackModesRow.hidden = !recBlocked;

      if (recBlocked) {
        if (!activeFallbackMode || (activeFallbackMode === "record-compare" && !hasMediaRecorder)) {
          setFallbackMode(hasMediaRecorder ? "record-compare" : "self-eval");
        } else {
          setFallbackMode(activeFallbackMode);
        }
      } else {
        setFallbackMode("");
      }
    }

    function renderLiveTokens(transcript) {
      const reached = scoreMod?.tokenize(transcript).length || 0;
      wordSpans.forEach((span, idx) => {
        const state = idx < reached ? "spoken" : "pending";
        if (span.dataset.state !== state) {
          applyWordState(span, currentWordItems[idx]?.display || span.textContent, state, "", "");
        }
      });
    }

    function renderParagraphContext() {
      if (sentences.length <= 1) {
        paragraphPreview.hidden = true;
        clearNode(paragraphPreview);
        return;
      }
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
      return sentenceIdx < sentences.length - 1 || currentIdx < sessionQueue.length - 1;
    }

    function advanceStep() {
      stopMediaAndSpeech();
      if (sentenceIdx < sentences.length - 1) {
        sentenceIdx += 1;
        redOnlyWords = null;
        renderActiveTarget();
      } else if (currentIdx < sessionQueue.length - 1) {
        currentIdx += 1;
        renderExercise();
      }
    }

    function evaluateText(recognitionInput) {
      const ex = sessionQueue[currentIdx];
      const rawExThresh = Number(ex.pass_threshold);
      const threshold = Number.isFinite(rawExThresh) && rawExThresh > 0
        ? (rawExThresh <= 1 ? Math.round(rawExThresh * 100) : Math.max(1, Math.min(100, Math.round(rawExThresh))))
        : (lessonPassThreshold || 70);
      const transcriptStr = typeof recognitionInput === "string"
        ? recognitionInput
        : String(recognitionInput?.transcript || "");

      let evalTarget = activeTargetText;
      let result = scoreMod
        ? scoreMod.scoreUtterance(evalTarget, recognitionInput, { passThreshold: threshold, level: lessonLevel })
        : { score: 0, passed: false, words: [], wordStats: {}, tips_es: [] };

      if (ex.type === "translate-say" && !redOnlyWords) {
        const variants = getTranslateVariants(ex);
        if (variants.length > 1 && scoreMod) {
          let bestVariant = variants[0];
          let bestRes = result;
          for (const v of variants) {
            const r = scoreMod.scoreUtterance(v, recognitionInput, { passThreshold: threshold, level: lessonLevel });
            if (r.score > bestRes.score) {
              bestRes = r;
              bestVariant = v;
            }
          }
          evalTarget = bestVariant;
          activeTargetText = bestVariant;
          result = bestRes;
        }
        wordsContainer.hidden = false;
        revealModelBtn.hidden = true;
      }

      let keywordNote = "";
      if ((ex.type === "answer" || ex.type === "describe") && !redOnlyWords) {
        const keywords = extractExpectedKeywords(ex, evalTarget);
        const normSpoken = scoreMod?.normalizeText ? scoreMod.normalizeText(transcriptStr) : transcriptStr.toLowerCase();
        if (keywords.length > 0) {
          const hits = keywords.filter((kw) => new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(normSpoken));
          const kwScore = Math.round((hits.length / keywords.length) * 100);
          keywordNote = `Palabras clave detectadas: ${hits.length}/${keywords.length}`;
          if (hits.length >= Math.ceil(keywords.length * 0.6)) {
            const combined = Math.max(result.score, kwScore);
            result = { ...result, score: combined, passed: combined >= threshold };
          }
        }
        if (Array.isArray(ex.model_answers) && scoreMod) {
          for (const m of ex.model_answers) {
            const mr = scoreMod.scoreUtterance(m, recognitionInput, { passThreshold: threshold, level: lessonLevel });
            if (mr.score > result.score) result = mr;
          }
        }
      }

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

      summaryStats.textContent = keywordNote
        ? `Puntuación: ${result.score} / 100 · ${keywordNote}`
        : `Puntuación: ${result.score} / 100 · ${okCount} de ${totalCount} palabras bien`;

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
      syncWordsToLeitner(storage, evalMod, result.wordStats);

      // Adaptive retry: queue failed exercise at the end of session once
      if (!result.passed && !ex._isAdaptiveRetry && !adaptiveQueuedIds.has(ex.id) && !redOnlyWords) {
        adaptiveQueuedIds.add(ex.id);
        sessionQueue.push({ ...ex, _isAdaptiveRetry: true });
        sessionProgressBar.max = String(sessionQueue.length);
        counterSpan.textContent = `Ejercicio ${currentIdx + 1} de ${sessionQueue.length}`;
        nextBtn.disabled = currentIdx >= sessionQueue.length - 1;
      }
      summaryNextBtn.disabled = !hasNextStep();
      summaryNextBtn.hidden = summaryNextBtn.disabled;

      // Roleplay: auto-speak partner reply if passed
      if (ex.type === "roleplay" && result.passed && roleplayTurns.length > roleplayPartnerIdx + 1 && voicesMod) {
        const replyTurn = roleplayTurns[roleplayPartnerIdx + 1];
        if (replyTurn && replyTurn.role !== "user") {
          voicesMod.speakText(replyTurn.text, { accent: replyTurn.accent || ex.accent || "en-GB" });
        }
      }

      const prevBest = scoresByEx.get(ex.id) ?? 0;
      scoresByEx.set(ex.id, Math.max(prevBest, result.score));

      if (storage && typeof storage.recordSpeakingResult === "function") {
        const avgScore = Math.round(
          Array.from(scoresByEx.values()).reduce((sum, s) => sum + s, 0) / exercises.length
        );
        storage.recordSpeakingResult(lessonId, {
          score: scoresByEx.size >= exercises.length ? avgScore : result.score,
          wordStats: result.wordStats,
          passThreshold: scoresByEx.size >= exercises.length ? lessonPassThreshold : 101,
        });
        if (typeof onProgressChange === "function") onProgressChange();
      }
      return result;
    }

    function renderTypeBoxes(ex) {
      clearNode(minimalPairBox);
      minimalPairBox.hidden = ex.type !== "minimal-pair";
      if (ex.type === "minimal-pair") {
        const pair = resolveMinimalPair(ex);
        minimalPairTarget = pair[0];
        minimalPairAnswered = false;
        const mpTitle = el(doc, "p", { className: "sp-type-title" }, "1. Escucha e identifica la palabra:");
        const mpRow = el(doc, "div", { className: "sp-type-row" });
        const listenPairBtn = el(doc, "button", { type: "button", className: "sp-mp-listen-btn" }, "🔊 Escuchar palabra");
        const mpFeedback = el(doc, "span", { className: "sp-mp-feedback", role: "status", "aria-live": "polite" });
        listenPairBtn.addEventListener("click", () => {
          if (voicesMod) voicesMod.speakText(minimalPairTarget, { accent: ex.accent || "en-US", rate: 0.9 });
        }, { signal });
        mpRow.appendChild(listenPairBtn);
        for (const opt of pair) {
          const optBtn = el(doc, "button", { type: "button", className: "sp-mp-choice-btn" }, opt);
          optBtn.addEventListener("click", () => {
            minimalPairAnswered = true;
            const ok = opt.toLowerCase() === minimalPairTarget.toLowerCase();
            mpFeedback.textContent = ok
              ? `✓ ¡Correcto! Era «${minimalPairTarget}». Ahora di la frase completa.`
              : `✕ Era «${minimalPairTarget}». Escúchala de nuevo y di la frase.`;
            mpFeedback.className = `sp-mp-feedback ${ok ? "is-pass" : "is-fail"}`;
          }, { signal });
          mpRow.appendChild(optBtn);
        }
        minimalPairBox.append(mpTitle, mpRow, mpFeedback);
      }

      clearNode(shadowingBox);
      shadowingBox.hidden = ex.type !== "shadowing";
      if (ex.type === "shadowing") {
        const shTitle = el(doc, "p", { className: "sp-type-title" }, "Shadowing: escucha y repite al instante:");
        const shRow = el(doc, "div", { className: "sp-type-row" });
        const rateBtns = [0.8, 1].map((r) => {
          const b = el(doc, "button", { type: "button", className: "sp-sh-rate-btn", "aria-pressed": String(r === shadowingRate) }, `${r}×`);
          b.addEventListener("click", () => {
            shadowingRate = r;
            rateBtns.forEach((btn, i) => btn.setAttribute("aria-pressed", String([0.8, 1][i] === shadowingRate)));
          }, { signal });
          shRow.appendChild(b);
          return b;
        });
        const shStartBtn = el(doc, "button", { type: "button", className: "is-primary sp-sh-start-btn" }, "🎧 Escuchar y repetir ahora");
        shStartBtn.addEventListener("click", () => {
          const startMicAfter = () => {
            if (!micBtn.disabled && micBtn.getAttribute("data-mic-state") === "idle") {
              micBtn.click();
            }
          };
          if (voicesMod) {
            const h = voicesMod.speakText(activeTargetText || ex.target_en, {
              accent: ex.accent || "en-US",
              rate: shadowingRate,
              onEnd: startMicAfter,
            });
            if (!h) startMicAfter();
          } else {
            startMicAfter();
          }
        }, { signal });
        shRow.appendChild(shStartBtn);
        shadowingBox.append(shTitle, shRow);
      }

      clearNode(roleplayBox);
      roleplayBox.hidden = ex.type !== "roleplay";
      if (ex.type === "roleplay") {
        roleplayTurns = Array.isArray(ex.dialogue) && ex.dialogue.length > 0
          ? ex.dialogue
          : [
              { role: "partner", speaker: "Interlocutor", text: ex.partner_prompt_en || "Hi! How are you today?", accent: "en-GB" },
              { role: "user", speaker: "Tú", text: ex.target_en },
              { role: "partner", speaker: "Interlocutor", text: ex.partner_reply_en || "Great! Nice talking to you.", accent: "en-GB" },
            ];
        roleplayPartnerIdx = Math.max(0, roleplayTurns.findIndex((t) => t.role === "user"));
        const rpTitle = el(doc, "p", { className: "sp-type-title" }, "Diálogo interactivo (Roleplay):");
        const rpList = el(doc, "div", { className: "sp-roleplay-turns" });
        roleplayTurns.forEach((t) => {
          const row = el(doc, "p", { className: `sp-rp-turn${t.role === "user" ? " is-user" : ""}` });
          row.append(el(doc, "strong", {}, `${t.speaker || (t.role === "user" ? "Tú" : "Interlocutor")}: `), el(doc, "span", { lang: "en" }, t.text));
          rpList.appendChild(row);
        });
        const rpPlayBtn = el(doc, "button", { type: "button", className: "sp-rp-play-btn" }, "🔊 Oír turno del interlocutor");
        rpPlayBtn.addEventListener("click", () => {
          const pTurn = roleplayTurns[0];
          if (voicesMod && pTurn) voicesMod.speakText(pTurn.text, { accent: pTurn.accent || "en-GB" });
        }, { signal });
        roleplayBox.append(rpTitle, rpList, rpPlayBtn);
      }
    }

    function renderActiveTarget() {
      recording = false;
      evaluateOnStop = false;
      evalBtn.disabled = false;
      closeWordPopover();
      const currentEx = sessionQueue[currentIdx];
      const baseSentence = sentences[sentenceIdx] || currentEx?.target_en || "";
      activeTargetText = Array.isArray(redOnlyWords) && redOnlyWords.length > 0
        ? redOnlyWords.join(" ")
        : baseSentence;

      renderParagraphContext();
      renderInitialWords(activeTargetText);
      showResponse("");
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
      mainSayPanel.update({ text: activeTargetText, defaultAccent: currentEx.accent || "en-US" });
      renderTypeBoxes(currentEx);
    }

    function renderExercise() {
      stopMediaAndSpeech();
      const ex = sessionQueue[currentIdx];
      sentenceIdx = 0;
      redOnlyWords = null;
      const rawTarget = ex.type === "translate-say"
        ? getTranslateVariants(ex)[0]
        : String(ex.target_en || "").trim();
      const candidateSentences = splitSentences(rawTarget);
      const wordCount = rawTarget ? rawTarget.split(/\s+/).length : 0;
      const isLongText = candidateSentences.length > 1 && (wordCount >= 16 || (/^(B1|B2|C1|C2)$/i.test(lessonLevel) && wordCount >= 12));
      sentences = Array.isArray(ex.sentences) && ex.sentences.length > 0
        ? ex.sentences
        : (isLongText ? candidateSentences : [rawTarget]);

      counterSpan.textContent = `Ejercicio ${currentIdx + 1} de ${sessionQueue.length}`;
      adaptiveBadge.hidden = !ex._isAdaptiveRetry;
      sessionProgressBar.max = String(sessionQueue.length);
      sessionProgressBar.value = String(currentIdx + 1);

      const translationText = ex.translation_es || ex.es || ex.prompt_es || "";
      translationBox.textContent = translationText;
      translationBox.hidden = true;
      translationBtn.hidden = !translationText;
      translationBtn.setAttribute("aria-expanded", "false");
      translationBtn.textContent = "Mostrar traducción";

      const caps = recMod?.capabilities
        ? recMod.capabilities()
        : { supported: Boolean(recMod && recMod.isSupported()), message: "" };
      micBtn.disabled = !caps.supported;
      micBtn.title = caps.supported ? "" : (caps.message || "Usa el campo de texto si tu navegador no soporta micrófono.");

      const hideModelInitially = ex.type === "translate-say" || ex.type === "answer" || ex.type === "describe";
      taskContext.textContent = hideModelInitially ? (ex.prompt_es || "") : "";
      taskContext.hidden = !taskContext.textContent;
      wordsContainer.hidden = hideModelInitially;
      revealModelBtn.hidden = !hideModelInitially;
      revealModelBtn.textContent = ex.type === "translate-say" ? "Mostrar modelo en inglés" : "Ver respuesta modelo";

      prevBtn.disabled = currentIdx === 0;
      nextBtn.disabled = currentIdx >= sessionQueue.length - 1;
      stopRecordedMedia({ clearBlob: true });
      recCmpStatus.textContent = "";
      renderActiveTarget();
      updateFallbackUi();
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
        if (e.key === "Enter" && !e.shiftKey) {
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
          if (st === "processing") return;
          if (st === "listening" || st === "requesting-permission") {
            evaluateOnStop = true;
            activeRecognizer.stop();
            return;
          }
        }
        if (activeRecognizer) {
          if (typeof activeRecognizer.destroy === "function") activeRecognizer.destroy();
          else activeRecognizer.stop();
          activeRecognizer = null;
        }

        const ex = sessionQueue[currentIdx];
        closeWordPopover();
        summaryBox.hidden = true;
        volumeMeter.hidden = true;
        showResponse("");
        let draft = "";
        let final = null;
        recording = true;
        evaluateOnStop = false;
        evalBtn.disabled = true;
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
            draft = transcript;
            showResponse(transcript);
            renderLiveTokens(transcript);
          },
          onFinal: ({ transcript, alternatives }) => {
            draft = transcript;
            // El navegador devuelve alternativas del último fragmento, no de toda la grabación.
            const wholeResponse = alternatives?.[0]?.text === transcript;
            final = {
              transcript,
              alternatives: wholeResponse ? alternatives : [],
              finalConfidence: wholeResponse ? alternatives[0].confidence : null,
            };
            showResponse(transcript);
            renderLiveTokens(transcript);
          },
          onState: (nextState) => {
            micBtn.setAttribute("data-mic-state", nextState);
            if (nextState === "requesting-permission") {
              micBtn.textContent = "⏳ Solicitando permiso...";
            } else if (nextState === "listening") {
              micBtn.textContent = "⏹ Detener";
              volumeMeter.hidden = false;
              renderLiveTokens(draft);
            } else if (nextState === "processing") {
              micBtn.textContent = "⏳ Procesando...";
            } else if (nextState === "done" || nextState === "error" || nextState === "idle") {
              micBtn.textContent = "🎙️ Grabar respuesta";
              volumeMeter.hidden = true;
              volumeMeter.value = 0;
              const shouldEvaluate = recording && evaluateOnStop;
              recording = false;
              evaluateOnStop = false;
              evalBtn.disabled = false;
              if (shouldEvaluate && nextState === "done" && draft.trim()) {
                evaluateText(final?.transcript === draft ? final : draft);
              }
            }
          },
          onError: ({ code, message }) => {
            if (code === "not-allowed" || code === "service-not-allowed" || /denegado|permiso/i.test(String(message || ""))) {
              micPermissionDenied = true;
              micBtn.disabled = true;
              updateFallbackUi();
            }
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
        if (currentIdx < sessionQueue.length - 1) {
          currentIdx += 1;
          renderExercise();
        }
      },
      { signal }
    );

    revealModelBtn.addEventListener(
      "click",
      () => {
        wordsContainer.hidden = false;
        revealModelBtn.hidden = true;
      },
      { signal }
    );

    wordsContainer.addEventListener(
      "mouseover",
      (e) => {
        const wordEl = e.target?.closest?.('.sp-word');
        if (wordEl && wordsContainer.contains(wordEl)) {
          openWordPopover(wordEl);
        }
      },
      { signal }
    );

    wordsContainer.addEventListener(
      "mouseout",
      (e) => {
        const wordEl = e.target?.closest?.('.sp-word');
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
        const wordEl = e.target?.closest?.('.sp-word');
        if (wordEl && wordsContainer.contains(wordEl)) {
          openWordPopover(wordEl);
        }
      },
      { signal }
    );

    function cycleSelfEvalWord(wordEl) {
      const cur = wordEl.getAttribute("data-state") || "pending";
      const next = cur === "pending" ? "ok" : cur === "ok" ? "warn" : cur === "warn" ? "bad" : "ok";
      applyWordState(wordEl, wordEl.dataset.word || wordEl.textContent, next, "Autoevaluación manual (toca para cambiar)", "");
      updateSelfEvalStatus();
    }

    wordsContainer.addEventListener(
      "click",
      (e) => {
        if (activeFallbackMode === "self-eval") {
          const anyWord = e.target?.closest?.(".sp-word");
          if (anyWord && wordsContainer.contains(anyWord)) {
            cycleSelfEvalWord(anyWord);
          }
          return;
        }
        const wordEl = e.target?.closest?.('.sp-word');
        if (wordEl && wordsContainer.contains(wordEl)) {
          openWordPopover(wordEl);
        }
      },
      { signal }
    );

    wordsContainer.addEventListener(
      "keydown",
      (e) => {
        if (activeFallbackMode === "self-eval") {
          const anyWord = e.target?.closest?.(".sp-word");
          if (anyWord && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            cycleSelfEvalWord(anyWord);
          }
          return;
        }
        const wordEl = e.target?.closest?.('.sp-word');
        if (!wordEl) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openWordPopover(wordEl);
        }
      },
      { signal }
    );

    modeRecCmpBtn.addEventListener("click", () => setFallbackMode("record-compare"), { signal });
    modeSelfEvalBtn.addEventListener("click", () => setFallbackMode("self-eval"), { signal });
    modeListenFreeBtn.addEventListener("click", () => setFallbackMode("listen-free"), { signal });

    playModelABtn.addEventListener("click", () => {
      recCmpStatus.textContent = "🔊 Reproduciendo modelo...";
      speakCurrentModel(null, 1);
    }, { signal });

    function playRecordedInMemory({ onEnded } = {}) {
      if (!recordedBlobUrl || typeof root.Audio !== "function") return;
      if (recordedAudio) {
        try {
          recordedAudio.pause();
        } catch {
          // noop
        }
      }
      const audio = new root.Audio(recordedBlobUrl);
      recordedAudio = audio;
      audio.onended = () => {
        recCmpStatus.textContent = "Reproducción de tu grabación finalizada.";
        if (typeof onEnded === "function") onEnded();
      };
      recCmpStatus.textContent = "▶ Reproduciendo tu voz (en memoria)...";
      const playRes = audio.play();
      if (playRes && typeof playRes.catch === "function") {
        playRes.catch(() => {
          recCmpStatus.textContent = "No se pudo reproducir el audio grabado.";
        });
      }
    }

    playMineBBtn.addEventListener("click", () => playRecordedInMemory(), { signal });

    recCmpBtn.addEventListener("click", async () => {
      if (mediaRecorderInst && mediaRecorderInst.state !== "inactive") {
        mediaRecorderInst.stop();
        return;
      }
      const { hasMediaRecorder } = getEnvCapabilities();
      if (!hasMediaRecorder) {
        recCmpStatus.textContent = "MediaRecorder no está disponible en este navegador.";
        return;
      }
      stopRecordedMedia({ clearBlob: true });
      try {
        recCmpStatus.textContent = "⏳ Solicitando acceso al micrófono...";
        const stream = await root.navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamInst = stream;
        recordedChunks = [];
        const mr = new root.MediaRecorder(stream);
        mediaRecorderInst = mr;
        mr.ondataavailable = (ev) => {
          if (ev?.data && ev.data.size > 0) recordedChunks.push(ev.data);
        };
        mr.onstop = () => {
          const blob = typeof root.Blob === "function"
            ? new root.Blob(recordedChunks, { type: mr.mimeType || "audio/webm" })
            : null;
          if (blob && root.URL?.createObjectURL) {
            recordedBlobUrl = root.URL.createObjectURL(blob);
          }
          if (mediaStreamInst && typeof mediaStreamInst.getTracks === "function") {
            mediaStreamInst.getTracks().forEach((t) => {
              try {
                t.stop();
              } catch {
                // noop
              }
            });
          }
          mediaStreamInst = null;
          mediaRecorderInst = null;
          recCmpBtn.textContent = "🎙️ Grabar mi voz";
          recCmpBtn.setAttribute("data-rec-state", "idle");
          playMineBBtn.disabled = !recordedBlobUrl;
          recCmpStatus.textContent = recordedBlobUrl
            ? "Grabación lista en memoria. Usa «Escuchar mi voz»."
            : "Grabación detenida.";
        };
        mr.start();
        recCmpBtn.textContent = "⏹ Detener grabación";
        recCmpBtn.setAttribute("data-rec-state", "recording");
        recCmpStatus.textContent = "🎙️ Grabando tu voz en memoria...";
      } catch (err) {
        stopRecordedMedia({ clearBlob: true });
        const errName = String(err?.name || "");
        if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
          micPermissionDenied = true;
          updateFallbackUi();
          recCmpStatus.textContent = "Permiso de micrófono denegado. Usa «Autoevaluación manual» o «Solo escucha».";
        } else {
          recCmpStatus.textContent = "No se pudo iniciar la grabación de audio.";
        }
      }
    }, { signal });

    saveSelfEvalBtn.addEventListener("click", () => {
      const summary = computeSelfEvalSummary();
      if (storage && typeof storage.recordSpeakingSelfEval === "function") {
        storage.recordSpeakingSelfEval(lessonId, {
          score: summary.score,
          wordStats: summary.wordStats,
        });
      }
      selfEvalStatus.textContent = `Autoevaluación guardada en SPEAKING_STATS (marcada como «autoevaluada», ${summary.score} % · sin mezclar con puntuación automática).`;
    }, { signal });

    resetSelfEvalBtn.addEventListener("click", () => {
      for (const span of wordSpans) {
        applyWordState(span, span.dataset.word || span.textContent, "pending", "Aún no dicha.", "");
      }
      updateSelfEvalStatus();
    }, { signal });

    listenFreePlayBtn.addEventListener("click", () => speakCurrentModel(null, 1), { signal });
    listenFreeNextBtn.addEventListener("click", () => {
      if (hasNextStep()) advanceStep();
    }, { signal });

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
          return;
        }
        const tag = e.target?.tagName || "";
        const inField = /^(INPUT|TEXTAREA|SELECT)$/i.test(tag);
        const inInteractive = inField || /^(BUTTON|A|SUMMARY)$/i.test(tag);
        if (e.key === " " && !inInteractive && wordPopover.hidden) {
          e.preventDefault();
          micBtn.click();
        } else if (e.key === "Enter" && !inInteractive && !summaryBox.hidden && !summaryNextBtn.disabled) {
          e.preventDefault();
          summaryNextBtn.click();
        } else if ((e.key === "r" || e.key === "R") && !inField && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          mainSayPanel.play();
        } else if ((e.key === "m" || e.key === "M") && !inField && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          mainSayPanel.toggleMute();
        }
      },
      { signal }
    );

    root.addEventListener("scroll", () => positionWordPopover(activePopoverAnchor), { passive: true, signal });
    root.addEventListener("resize", () => positionWordPopover(activePopoverAnchor), { passive: true, signal });
    root.addEventListener("pagehide", stop, { signal });

    renderExercise();
    return { stop };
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
    createSayItPanel,
  };
});
