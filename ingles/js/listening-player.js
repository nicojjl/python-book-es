(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(root);
  else if (typeof define === "function" && define.amd) define([], () => factory(root));
  else root.ReadBookListening = factory(root);
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const selector = "[data-listening-player]";
  const voicesMod = root.ReadBookVoices || (typeof require === "function" ? require("./tts-voices.js") : null);
  const {
    normalizeLang,
    accentFlag,
    accentLabel,
    chooseVoice,
    assignDialogueVoices,
    describeVoiceAvailability,
    bindVolumeControls,
    splitIntoSpeechChunks,
    cancelAll,
    setActiveCanceller,
  } = voicesMod;

  const currentScriptSrc = root.document?.currentScript?.src || "";
  let scoreLoadPromise = null;

  function ensureSpeakingScore() {
    if (root.ReadBookSpeakingScore) return Promise.resolve(root.ReadBookSpeakingScore);
    if (typeof require === "function") {
      try {
        return Promise.resolve(require("./speaking-score.js"));
      } catch {}
    }
    if (!root.document) return Promise.resolve(null);
    if (scoreLoadPromise) return scoreLoadPromise;
    const scoreSrc = currentScriptSrc
      ? currentScriptSrc.replace(/listening-player\.js(?:\?.*)?$/, "speaking-score.js")
      : "ingles/js/speaking-score.js";
    scoreLoadPromise = new Promise((resolve) => {
      const existing = root.document.querySelector('script[src*="speaking-score.js"]');
      if (existing) {
        if (root.ReadBookSpeakingScore) return resolve(root.ReadBookSpeakingScore);
        existing.addEventListener("load", () => resolve(root.ReadBookSpeakingScore || null), { once: true });
        existing.addEventListener("error", () => resolve(null), { once: true });
        return;
      }
      const sc = root.document.createElement("script");
      sc.src = scoreSrc;
      sc.onload = () => resolve(root.ReadBookSpeakingScore || null);
      sc.onerror = () => resolve(null);
      root.document.head.appendChild(sc);
    });
    return scoreLoadPromise;
  }

  const numberInRange = (value, min, max) => {
    const n = Number(value ?? 1);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : 1;
  };

  function isAndroidBrowser() {
    return /Android/i.test(String(root.navigator?.userAgent || ""));
  }

  function readTurns(player) {
    let rows;
    if (player.hasAttribute("data-turns")) {
      rows = JSON.parse(player.dataset.turns);
    } else {
      rows = Array.from(player.querySelectorAll(".turn-item[data-speaker][data-accent]"), (node) => ({
        ...node.dataset, text: node.textContent,
      }));
    }
    if (!Array.isArray(rows)) throw new TypeError("Se esperaba una lista de turnos");
    return rows
      .filter((row) => typeof row?.text === "string" && row.text.trim())
      .map((row) => ({
        speaker: String(row.speaker || "Voz"),
        accent: String(row.accent || "en-US"),
        pitch: numberInRange(row.pitch, 0, 2),
        rate: numberInRange(row.rate, 0.1, 10),
        text: row.text.trim(),
      }));
  }

  function buildChunkOffsets(fullText, chunks) {
    const offsets = [];
    let cursor = 0;
    for (const chunk of chunks) {
      const pos = fullText.indexOf(chunk, cursor);
      const start = pos >= 0 ? pos : cursor;
      offsets.push(start);
      cursor = start + chunk.length;
    }
    return offsets;
  }

  function createPlayer(player, turns, lesson, transcriptPanel) {
    const synth = root.speechSynthesis;
    const supported = Boolean(synth && root.SpeechSynthesisUtterance);
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    let turnIndex = 0;
    let state = "idle";
    let utterance = null;
    let activeVoice = null;
    let loopTurn = false;
    let singleTurnOnly = false;
    let playbackToken = 0;
    let activeWordEl = null;
    let pausedChunkIndex = 0;

    player.innerHTML = `
      <div class="listening-bar" role="group" aria-label="Controles de audio">
        <div class="listening-controls">
        <button type="button" data-control="play">▶ Reproducir</button>
        <button type="button" data-control="restart"><span aria-hidden="true">↺</span> Reiniciar</button>
        <button type="button" data-control="repeat"><span aria-hidden="true">↻</span> Repetir turno actual</button>
        <button type="button" data-control="loop" aria-pressed="false"><span aria-hidden="true">🔁</span> Bucle turno</button>
        <label>Velocidad <select data-control="speed">
          <option value="0.6">0.6×</option>
          <option value="0.75">0.75×</option>
          <option value="1" selected>1.0×</option>
          <option value="1.15">1.15×</option>
        </select></label>
        </div>
        <div class="listening-volume">
          <button type="button" data-control="mute" aria-label="Silenciar audio" aria-pressed="false">
            <span aria-hidden="true">&#128266;</span>
          </button>
          <label>Volumen <input type="range" data-control="volume" title="Si el audio está sonando, el turno se reinicia con el nuevo volumen." min="0" max="100" value="100" step="5" /></label>
          <span class="listening-volume-value" aria-hidden="true">100%</span>
        </div>
        <div class="listening-timeline">
          <progress aria-label="Progreso por turnos"></progress>
          <span class="listening-position" aria-hidden="true"></span>
        </div>
      </div>
      <p class="listening-current" role="status" aria-atomic="true"></p>
      <p class="listening-voices"></p>
      <p class="listening-error" role="alert" hidden></p>
      <details class="listening-dictation" data-listening-dictation>
        <summary>Modo dictado (escribe lo que oyes)</summary>
        <div class="listening-dictation-body">
          <div class="listening-dictation-head">
            <span class="listening-dictation-turn"></span>
            <button type="button" data-dictation-play><span aria-hidden="true">🔊</span> Escuchar turno</button>
          </div>
          <label>Escribe el turno que escuchas
            <textarea rows="2" data-dictation-input spellcheck="false" autocomplete="off" placeholder="Escribe en inglés lo que escuchas..."></textarea>
          </label>
          <div class="listening-dictation-actions">
            <button type="button" data-dictation-check>Comprobar dictado</button>
            <button type="button" data-dictation-clear>Limpiar</button>
          </div>
          <div class="listening-dictation-result" role="status" aria-live="polite"></div>
        </div>
      </details>
      ${lesson ? "" : `<details class="listening-transcript">
        <summary>Transcripción</summary>
        <ol></ol>
      </details>`}
    `;
    const play = player.querySelector('[data-control="play"]');
    const restart = player.querySelector('[data-control="restart"]');
    const repeat = player.querySelector('[data-control="repeat"]');
    const loopBtn = player.querySelector('[data-control="loop"]');
    const speed = player.querySelector('[data-control="speed"]');
    const volume = player.querySelector('[data-control="volume"]');
    const mute = player.querySelector('[data-control="mute"]');
    const volumeValue = player.querySelector(".listening-volume-value");

    const progress = player.querySelector("progress");
    progress.max = turns.length;
    const positionLabel = player.querySelector(".listening-position");
    const current = player.querySelector(".listening-current");
    const voiceStatus = player.querySelector(".listening-voices");
    const error = player.querySelector(".listening-error");

    const dictationTurnLabel = player.querySelector(".listening-dictation-turn");
    const dictationPlayBtn = player.querySelector("[data-dictation-play]");
    const dictationInput = player.querySelector("[data-dictation-input]");
    const dictationCheckBtn = player.querySelector("[data-dictation-check]");
    const dictationClearBtn = player.querySelector("[data-dictation-clear]");
    const dictationResult = player.querySelector(".listening-dictation-result");
    const moversExam = player.hasAttribute("data-movers-audio");
    let starts = 0;
    if (moversExam) {
      for (const control of [restart, repeat, loopBtn, player.querySelector("[data-listening-dictation]")]) {
        if (control) control.hidden = true;
      }
    }

    const transcript = transcriptPanel?.querySelector("ol") || player.querySelector("ol");
    transcript?.replaceChildren();
    const doc = player.ownerDocument;
    const turnWordTokens = [];

    const items = transcript ? turns.map((turn, idx) => {
      const item = transcript.ownerDocument.createElement("li");
      const label = transcript.ownerDocument.createElement("strong");
      label.textContent = `${turn.speaker} · ${accentLabel(turn.accent)}`;
      const flag = makeFlag(turn.accent);
      const text = transcript.ownerDocument.createElement("span");
      text.lang = turn.accent;
      text.className = "listening-turn-text";

      const tokens = [];
      const parts = turn.text.split(/(\s+)/);
      let charOffset = 0;
      for (const part of parts) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          text.append(transcript.ownerDocument.createTextNode(part));
        } else {
          const wSpan = transcript.ownerDocument.createElement("span");
          wSpan.className = "listening-word";
          wSpan.textContent = part;
          text.append(wSpan);
          tokens.push({ el: wSpan, start: charOffset, end: charOffset + part.length });
        }
        charOffset += part.length;
      }
      turnWordTokens[idx] = tokens;

      const repeatOneBtn = transcript.ownerDocument.createElement("button");
      repeatOneBtn.type = "button";
      repeatOneBtn.className = "listening-turn-repeat";
      repeatOneBtn.dataset.turnRepeat = String(idx);
      repeatOneBtn.setAttribute("aria-label", `Repetir solo el turno ${idx + 1}`);
      repeatOneBtn.textContent = "↻ Solo este turno";
      repeatOneBtn.disabled = !supported;

      item.append(label, flag, " — ", text, " ", repeatOneBtn);
      transcript.append(item);
      return item;
    }) : [];

    if (transcript) {
      transcript.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-turn-repeat]");
        if (!btn || btn.disabled) return;
        const idx = Number(btn.dataset.turnRepeat);
        if (Number.isInteger(idx) && idx >= 0 && idx < turns.length) {
          speakTurn(idx, { singleOnly: true });
        }
      }, options);
    }

    function clearWordHighlight() {
      if (activeWordEl) {
        activeWordEl.classList.remove("is-spoken-word");
        activeWordEl = null;
      }
    }

    function highlightWordAt(idx, charIndex) {
      const tokens = turnWordTokens[idx];
      if (!tokens || !tokens.length || !Number.isFinite(charIndex)) return;
      const match = tokens.find((tok) => charIndex >= tok.start && charIndex < tok.end)
        || tokens.find((tok) => tok.end > charIndex);
      if (!match || match.el === activeWordEl) return;
      clearWordHighlight();
      activeWordEl = match.el;
      activeWordEl.classList.add("is-spoken-word");
    }

    function makeFlag(accent) {
      const flag = doc.createElement("span");
      flag.className = "listening-flag";
      flag.setAttribute("aria-hidden", "true");
      flag.textContent = accentFlag(accent);
      return flag;
    }

    function render() {
      play.textContent = state === "playing" ? "⏸ Pausar" : "▶ Reproducir";
      if (moversExam) {
        play.disabled = !supported || (starts >= 2 && (state === "idle" || state === "ended"));
        if (state === "idle" || state === "ended") {
          play.textContent = ["▶ Escuchar (2 disponibles)", "▶ Escuchar (1 disponible)", "Dos escuchas utilizadas"][starts];
        }
      }
      progress.value = state === "idle" ? 0 : state === "ended" ? turns.length : turnIndex + 1;
      const turn = turns[turnIndex];
      const position = `Turno ${turnIndex + 1} de ${turns.length}`;
      positionLabel.textContent = `${turnIndex + 1} / ${turns.length}`;
      if (dictationTurnLabel) {
        dictationTurnLabel.textContent = `${position} (${turn.speaker})`;
      }
      const speaker = `${turn.speaker} · ${accentLabel(turn.accent)}`;
      const status = state === "ended" ? " · Audio finalizado"
        : state === "paused" ? " · En pausa"
          : loopTurn && state === "playing" ? " · Bucle activo" : "";
      current.replaceChildren(`${position} · ${speaker}`, makeFlag(turn.accent), status);
      items.forEach((item, index) => {
        if (index === turnIndex) item.setAttribute("aria-current", "true");
        else item.removeAttribute("aria-current");
      });

      if (!supported) {
        voiceStatus.textContent = "La síntesis de voz no está disponible en este navegador. Puedes abrir la transcripción.";
        return;
      }
      const voices = synth.getVoices();
      const dialogue = typeof assignDialogueVoices === "function" ? assignDialogueVoices(voices, turns) : null;
      const accents = [...new Set(turns.map(({ accent }) => accent))];
      const baseText = accents.map((accent) => {
        if (utterance && accent === turn.accent && activeVoice) {
          return normalizeLang(activeVoice.lang) === normalizeLang(accent)
            ? `${accentLabel(accent)}: voz nativa`
            : `${accentLabel(accent)}: acento simulado con voz ${accentLabel(activeVoice.lang)}`;
        }
        return describeVoiceAvailability(voices, accent).statusText;
      }).join(" · ");
      voiceStatus.textContent = dialogue && dialogue.assignments.size > 1
        ? `${baseText} (${dialogue.summaryText})`
        : baseText;
    }

    function clearActiveUtterance({ keepChunk = false } = {}) {
      playbackToken += 1;
      utterance = null;
      activeVoice = null;
      clearWordHighlight();
      if (!keepChunk) pausedChunkIndex = 0;
    }

    function cancel() {
      if (!utterance && state !== "playing") return;
      clearActiveUtterance();
      cancelAll();
    }

    function fail() {
      clearActiveUtterance();
      state = "paused";
      error.textContent = "No se pudo reproducir el turno. Puedes reintentarlo o abrir la transcripción.";
      error.hidden = false;
      render();
    }

    function speakTurn(index, { singleOnly = false, startChunk = 0 } = {}) {
      clearActiveUtterance({ keepChunk: startChunk > 0 });
      setActiveCanceller(null);
      cancelAll();
      setActiveCanceller(() => clearActiveUtterance());
      error.hidden = true;
      turnIndex = index;
      singleTurnOnly = singleOnly;
      const turn = turns[index];
      const chunks = typeof splitIntoSpeechChunks === "function"
        ? splitIntoSpeechChunks(turn.text, 160)
        : [turn.text];
      const offsets = buildChunkOffsets(turn.text, chunks);
      const token = ++playbackToken;

      function speakChunk(chunkIdx) {
        if (token !== playbackToken) return;
        pausedChunkIndex = chunkIdx;
        const chunkText = chunks[chunkIdx];
        const speech = new root.SpeechSynthesisUtterance(chunkText);
        const voices = synth.getVoices();
        const dialogue = typeof assignDialogueVoices === "function" ? assignDialogueVoices(voices, turns) : null;
        const assigned = dialogue?.assignments.get(turn.speaker);
        activeVoice = assigned ? assigned.voice : chooseVoice(voices, turn.accent);
        if (activeVoice) speech.voice = activeVoice;
        speech.lang = assigned?.lang || activeVoice?.lang || turn.accent;
        speech.pitch = assigned?.pitch ?? turn.pitch;
        speech.volume = Number(volume.value) / 100;
        speech.rate = numberInRange(turn.rate * Number(speed.value), 0.1, 10);

        const baseOffset = offsets[chunkIdx] || 0;
        speech.onboundary = (event) => {
          if (utterance !== speech || token !== playbackToken) return;
          if (!event || (event.name && event.name !== "word")) return;
          if (typeof event.charIndex === "number") {
            highlightWordAt(turnIndex, baseOffset + event.charIndex);
          }
        };

        speech.onend = () => {
          if (utterance !== speech || token !== playbackToken) return;
          utterance = null;
          activeVoice = null;
          clearWordHighlight();
          if (chunkIdx + 1 < chunks.length) {
            speakChunk(chunkIdx + 1);
            return;
          }
          if (loopTurn) {
            speakTurn(turnIndex, { singleOnly });
          } else if (!singleTurnOnly && turnIndex + 1 < turns.length) {
            speakTurn(turnIndex + 1);
          } else {
            state = "ended";
            render();
          }
        };
        speech.onerror = () => {
          if (utterance === speech && token === playbackToken) fail();
        };

        utterance = speech;
        if (chunkIdx === 0 || state !== "playing") {
          state = "playing";
          render();
        }
        try {
          if (synth.paused && typeof synth.resume === "function") synth.resume();
          synth.speak(speech);
        } catch {
          fail();
        }
      }

      speakChunk(Math.max(0, Math.min(chunks.length - 1, startChunk)));
    }

    function applyVolume() {
      if (state === "playing") speakTurn(turnIndex, { singleOnly: singleTurnOnly, startChunk: pausedChunkIndex });
      else if (state === "paused") {
        clearActiveUtterance({ keepChunk: true });
        setActiveCanceller(null);
        cancelAll();
      }
    }

    for (const control of [play, restart, repeat, loopBtn, speed, mute, volume, dictationPlayBtn]) {
      if (control) control.disabled = !supported;
    }
    if (moversExam) speed.disabled = true;

    if (supported) {
      play.addEventListener("click", () => {
        if (state === "playing") {
          state = "paused";
          if (isAndroidBrowser() || typeof synth.pause !== "function") {
            clearActiveUtterance({ keepChunk: true });
            setActiveCanceller(null);
            cancelAll();
          } else {
            synth.pause();
          }
          render();
        } else if (state === "paused" && utterance && synth.paused && !isAndroidBrowser()) {
          state = "playing";
          synth.resume();
          render();
        } else if (state === "paused") {
          speakTurn(turnIndex, { singleOnly: singleTurnOnly, startChunk: pausedChunkIndex });
        } else {
          if (moversExam) {
            if (starts >= 2) return;
            starts++;
          }
          speakTurn(state === "ended" ? 0 : turnIndex);
        }
      }, options);

      restart.addEventListener("click", () => speakTurn(0), options);
      repeat.addEventListener("click", () => speakTurn(turnIndex), options);
      loopBtn.addEventListener("click", () => {
        loopTurn = !loopTurn;
        loopBtn.setAttribute("aria-pressed", String(loopTurn));
        render();
      }, options);
      speed.addEventListener("change", () => {
        if (state === "playing") speakTurn(turnIndex, { singleOnly: singleTurnOnly, startChunk: pausedChunkIndex });
        else if (state === "paused") {
          clearActiveUtterance({ keepChunk: true });
          setActiveCanceller(null);
          cancelAll();
        }
      }, options);
      bindVolumeControls({
        volumeInput: volume,
        muteBtn: mute,
        valueEl: volumeValue,
        signal: listeners.signal,
        onCommit: applyVolume,
      });
      synth.addEventListener("voiceschanged", render);
    }

    if (dictationPlayBtn) {
      dictationPlayBtn.addEventListener("click", () => {
        if (!supported) return;
        speakTurn(turnIndex, { singleOnly: true });
      }, options);
    }

    if (dictationCheckBtn && dictationInput && dictationResult) {
      dictationCheckBtn.addEventListener("click", async () => {
        const userText = dictationInput.value.trim();
        if (!userText) {
          dictationResult.textContent = "Escribe lo que escuchaste antes de comprobar.";
          return;
        }
        const scoreMod = await ensureSpeakingScore();
        const turn = turns[turnIndex];
        if (!scoreMod || typeof scoreMod.scoreUtterance !== "function") {
          dictationResult.textContent = "No se pudo cargar el evaluador de dictado.";
          return;
        }
        const res = scoreMod.scoreUtterance(turn.text, userText);
        const pct = Math.max(0, Math.min(100, Math.round(Number(res.score || 0))));
        const okCount = (res.words || []).filter((w) => w.state === "ok").length;
        const totalWords = (res.words || []).length;
        const summaryNote = totalWords ? `${okCount}/${totalWords} palabras exactas` : "";
        dictationResult.replaceChildren();
        const summaryP = doc.createElement("p");
        summaryP.className = `listening-dictation-score ${pct >= 70 ? "is-pass" : "is-fail"}`;
        summaryP.textContent = summaryNote
          ? `Precisión del dictado: ${pct} % (${summaryNote})`
          : `Precisión del dictado: ${pct} %`;
        const wordsWrap = doc.createElement("p");
        wordsWrap.className = "listening-dictation-words";
        wordsWrap.lang = turn.accent;
        (res.words || []).forEach((w, idx) => {
          const sp = doc.createElement("span");
          const st = w.state === "ok" ? "ok" : w.state === "warn" ? "warn" : "bad";
          const sym = st === "ok" ? "✓" : st === "warn" ? "≈" : "✕";
          sp.className = `listening-dict-word is-${st}`;
          sp.textContent = `${w.target} ${sym}`;
          if (w.reason_es) sp.title = w.reason_es;
          wordsWrap.append(sp);
          if (idx < res.words.length - 1) wordsWrap.append(doc.createTextNode(" "));
        });
        dictationResult.append(summaryP, wordsWrap);
      }, options);
    }

    if (dictationClearBtn && dictationInput && dictationResult) {
      dictationClearBtn.addEventListener("click", () => {
        dictationInput.value = "";
        dictationResult.replaceChildren();
        dictationInput.focus();
      }, options);
    }

    render();

    return () => {
      listeners.abort();
      if (supported) synth.removeEventListener("voiceschanged", render);
      cancel();
    };
  }

  function buildSpeakingHref(lesson) {
    const id = String(lesson?.dataset?.listeningLesson || "");
    const m = id.match(/^listening-(a1|a2|b1|b2|c1|c2)-(.+)$/i);
    if (!m) return null;
    const [, lvl, slug] = m;
    const isStandalone = Boolean(root.document?.body?.hasAttribute("data-listening-standalone"));
    return isStandalone
      ? `../../speaking/${lvl.toLowerCase()}/${slug}.html`
      : `#ingles-speaking-${lvl.toLowerCase()}-${slug}`;
  }

  function mountLesson(lesson, onProgress) {
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    for (const [selector, glyph] of [
      [".listening-audio-card > h2", "🎧"],
      [".listening-exercises > h2", "📝"],
    ]) {
      for (const heading of lesson.querySelectorAll(selector)) {
        if (heading.querySelector(".listening-heading-icon")) continue;
        const icon = heading.ownerDocument.createElement("span");
        icon.className = "listening-heading-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = glyph;
        heading.prepend(icon);
      }
    }

    const speakingHref = buildSpeakingHref(lesson);
    if (speakingHref && !lesson.querySelector(".listening-to-speaking-btn")) {
      const targetContainer = lesson.querySelector(".listening-summary-drawer")
        || lesson.querySelector(".listening-audio-card");
      if (targetContainer) {
        const linkWrap = lesson.ownerDocument.createElement("div");
        linkWrap.className = "listening-speaking-bridge";
        const link = lesson.ownerDocument.createElement("a");
        link.className = "listening-to-speaking-btn";
        link.href = speakingHref;
        link.textContent = lesson.querySelector("[data-movers-listening]")
          ? "🎙️ Ir al simulacro de Speaking"
          : "🎙️ Pasar a Speaking (shadowing)";
        linkWrap.append(link);
        targetContainer.append(linkWrap);
      }
    }

    const review = lesson.querySelector("[data-listening-review]");
    const summary = lesson.querySelector("[data-listening-summary]");
    const lockNote = lesson.querySelector("[data-listening-lock-note]");
    if (review && summary) {
      if (review.hasAttribute("data-lock-until-submit")) {
        review.disabled = true;
        review.setAttribute("aria-disabled", "true");
      }
      review.addEventListener("click", () => {
        if (review.disabled) return;
        const expanded = summary.hidden;
        summary.hidden = !expanded;
        review.setAttribute("aria-expanded", String(expanded));
        if (!expanded) {
          summary.querySelectorAll("[data-listening-transcript]").forEach((node) => node.removeAttribute("open"));
        }
      }, options);
    }

    const timerEl = lesson.querySelector("[data-listening-timer]");
    if (timerEl) {
      let remaining = Math.max(0, Math.floor(Number(timerEl.dataset.listeningTimer || 900)));
      const formatTime = (sec) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
      const renderTimer = () => {
        timerEl.textContent = remaining > 0
          ? `Tiempo orientativo restante: ${formatTime(remaining)}`
          : "Tiempo orientativo: 00:00 (puedes terminar y comprobar igualmente)";
      };
      renderTimer();
      const intervalId = root.setInterval(() => {
        if (remaining > 0) {
          remaining -= 1;
          renderTimer();
        } else {
          root.clearInterval(intervalId);
        }
      }, 1000);
      listeners.signal.addEventListener("abort", () => root.clearInterval(intervalId), { once: true });
    }

    const quiz = lesson.querySelector("[data-listening-quiz]");
    if (quiz) {
      const questions = [...quiz.querySelectorAll("[data-listening-question]")];
      const answered = quiz.querySelector("[data-movers-answered]");
      if (answered) {
        const updateAnswered = () => {
          const count = questions.filter(question =>
            question.querySelector("input:checked, input[type='text']")?.value.trim()).length;
          answered.textContent = `${count} de ${questions.length} respondidas`;
        };
        quiz.addEventListener("input", updateAnswered, options);
        updateAnswered();
        for (const button of lesson.querySelectorAll("[data-movers-jump]")) {
          button.addEventListener("click", () => {
            lesson.querySelector(`[data-movers-part="${button.dataset.moversJump}"] h2`)?.focus();
          }, options);
        }
      }
      const result = quiz.querySelector("[data-listening-result]");
      const completion = quiz.querySelector("[data-listening-completion]");
      const storage = root.ReadBook?.storage;
      const key = storage?.KEYS.LISTENING_COMPLETED.key;
      const id = lesson.dataset.listeningLesson;
      const thresholdRaw = Number(lesson.dataset.passThreshold || 1);
      const threshold = Number.isFinite(thresholdRaw) && thresholdRaw > 0 && thresholdRaw <= 1 ? thresholdRaw : 1;
      const normalize = (answer) => answer.trim().toLowerCase().replace(/\s+/g, " ").replace(/\s*:\s*/g, ":");
      const completed = () => new Set(storage?.getListeningCompleted() || []);

      refreshProgress = () => {
        if (completion) {
          completion.textContent = completed().has(id) ? "✓ Lección completada." : "";
        }
      };
      refreshProgress();

      quiz.addEventListener("submit", (event) => {
        event.preventDefault();
        if (review && review.hasAttribute("data-lock-until-submit")) {
          review.disabled = false;
          review.removeAttribute("aria-disabled");
          if (lockNote) lockNote.hidden = true;
        }
        let hits = 0;
        let blanks = 0;
        const byType = {};
        const trackListeningType = (typeKey, isOk) => {
          if (!byType[typeKey]) byType[typeKey] = { ok: 0, miss: 0 };
          if (isOk) byType[typeKey].ok += 1;
          else byType[typeKey].miss += 1;
        };
        const classifyListeningType = (q) => {
          const explicit = (q.dataset.skillType || q.dataset.questionType || "").trim().toLowerCase();
          if (explicit) return explicit;
          if (q.querySelector("input[type='text']")) return "dictado_dato";
          const ansNorm = String(q.dataset.answer || "").trim().toLowerCase();
          if (ansNorm === "true" || ansNorm === "false" || ansNorm === "not-given") return "tfng_auditivo";
          return "comprension_auditiva";
        };
        for (const question of questions) {
          const entry = question.querySelector("input:checked, input[type='text']");
          const value = normalize(entry?.value || "");
          const feedback = question.querySelector("[data-listening-feedback]");
          const correct = value !== "" && question.dataset.answer.split("|").some((answer) => normalize(answer) === value);
          if (correct) hits++;
          if (!value) blanks++;
          trackListeningType(classifyListeningType(question), correct);
          feedback.dataset.result = correct ? "correct" : "incorrect";
          if (!value) feedback.textContent = "Responde esta pregunta para continuar.";
          else {
            const explanation = entry.dataset.feedback || (correct
              ? question.dataset.correctFeedback : question.dataset.incorrectFeedback);
            feedback.textContent = [correct ? "Correcto." : "Revisa tu respuesta.", explanation].filter(Boolean).join(" ");
          }
        }
        const ratio = questions.length ? hits / questions.length : 0;
        const pct = Math.round(ratio * 100);
        const passed = questions.length > 0 && ratio >= threshold;
        if (id && storage && typeof storage.recordQuizResult === "function") {
          storage.recordQuizResult(id, { track: "listening", score: pct, byType });
          const reportRoot = document.getElementById("learning-report-root");
          const detailsEl = document.getElementById("learning-report-details");
          if (reportRoot && root.ReadBookReport && (!detailsEl || detailsEl.open)) {
            root.ReadBookReport.render(reportRoot, { storage });
          }
        }
        if (result) {
          if (threshold < 1) {
            const pct = Math.round(ratio * 100);
            const outcome = passed
              ? "¡Evaluación aprobada! Ya puedes revisar el resumen."
              : `Necesitas al menos ${Math.round(threshold * 100)} % para aprobar.`;
            result.textContent = `${hits}/${questions.length} respuestas correctas (${pct} %). ${outcome}${blanks ? ` Preguntas sin responder: ${blanks}.` : ""}`;
          } else {
            result.textContent = `${hits}/${questions.length} respuestas correctas.${blanks ? ` Preguntas sin responder: ${blanks}.` : ""}`;
          }
        }
        if (passed && id && storage && key) {
          const ids = completed();
          ids.add(id);
          if (storage.set(key, [...ids])) {
            refreshProgress();
            onProgress?.();
          } else if (completion) completion.textContent = "No se pudo guardar el progreso.";
        }
      }, options);
    }
    return () => {
      listeners.abort();
      refreshProgress = () => {};
    };
  }

  const sourceTurns = new WeakMap();
  let dispose = null;
  let refreshProgress = () => {};
  function stop() {
    dispose?.();
    dispose = null;
  }

  function mount(scope = root.document, onProgress) {
    stop();
    const players = scope?.matches?.(selector)
      ? [scope]
      : Array.from(scope?.querySelectorAll?.(selector) || []);
    if (!players.length) return;
    const lesson = players[0].closest("[data-listening-lesson]");
    const stopAudios = [];
    for (const player of players) {
      let turns;
      try {
        turns = sourceTurns.get(player) || readTurns(player);
        sourceTurns.set(player, turns);
      } catch {
        player.textContent = "No se pudo leer la conversación de esta actividad.";
        continue;
      }
      if (!turns.length) {
        player.textContent = "Esta actividad aún no tiene turnos de audio.";
        continue;
      }
      const transcriptPanel = player.dataset.transcriptTarget
        ? (lesson?.querySelector(player.dataset.transcriptTarget) || root.document?.querySelector(player.dataset.transcriptTarget))
        : (players.length === 1
          ? lesson?.querySelector("[data-listening-transcript]")
          : player.closest("section, .listening-audio-card")?.querySelector("[data-listening-transcript]"));
      stopAudios.push(createPlayer(player, turns, lesson, transcriptPanel));
    }
    if (!stopAudios.length) return;
    const stopLesson = lesson && mountLesson(lesson, onProgress);
    dispose = () => {
      for (const stopAudio of stopAudios) stopAudio();
      stopLesson?.();
    };
  }

  if (root.document) {
    const mountStandalone = () => {
      if (!root.document.body?.hasAttribute("data-listening-standalone")) return;
      const theme = root.ReadBook?.storage?.getTheme();
      if (theme) root.document.documentElement.dataset.theme = theme;
      mount();
    };
    if (root.document.readyState === "loading") {
      root.document.addEventListener("DOMContentLoaded", mountStandalone, { once: true });
    } else mountStandalone();
    root.addEventListener("pagehide", stop);
    root.addEventListener("pageshow", (event) => {
      if (event.persisted) mountStandalone();
    });
  }

  return { mount, stop, refreshProgress: () => refreshProgress() };
});
