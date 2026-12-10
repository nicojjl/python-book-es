(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(root);
  else if (typeof define === "function" && define.amd) define([], () => factory(root));
  else root.ReadBookListening = factory(root);
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const selector = "[data-listening-player]";
  const regions = {
    "en-us": "EE. UU.", "en-gb": "Reino Unido", "en-au": "Australia",
    "en-ca": "Canadá", "en-ie": "Irlanda", "en-in": "India",
  };
  const normalizeLang = (lang) => String(lang || "").replaceAll("_", "-").toLowerCase();
  const accentFlag = (lang) => {
    const region = normalizeLang(lang).match(/^[a-z]{2,3}-([a-z]{2})(?:-|$)/)?.[1];
    return region ? String.fromCodePoint(...Array.from(region, (letter) => 0x1F1E6 + letter.charCodeAt(0) - 97)) : "";
  };
  const accentLabel = (lang) => `${regions[normalizeLang(lang)] || lang} (${lang})`;
  const numberInRange = (value, min, max) => {
    const n = Number(value ?? 1);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : 1;
  };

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

  function chooseVoice(voices, accent) {
    const lang = normalizeLang(accent);
    const exact = voices.filter((voice) => normalizeLang(voice.lang) === lang);
    const english = voices.filter((voice) => /^en(?:-|$)/.test(normalizeLang(voice.lang)));
    const candidates = exact.length ? exact : english;
    return candidates.find((voice) => voice.localService && voice.default)
      || candidates.find((voice) => voice.localService)
      || candidates.find((voice) => voice.default)
      || candidates[0];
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

    player.innerHTML = `
      <div class="listening-bar" role="group" aria-label="Controles de audio">
        <div class="listening-controls">
        <button type="button" data-control="play">▶ Reproducir</button>
        <button type="button" data-control="restart"><span aria-hidden="true">↺</span> Reiniciar</button>
        <button type="button" data-control="repeat"><span aria-hidden="true">↻</span> Repetir turno actual</button>
        <label>Velocidad <select data-control="speed">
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
      ${lesson ? "" : `<details class="listening-transcript">
        <summary>Transcripción</summary>
        <ol></ol>
      </details>`}
    `;
    const play = player.querySelector('[data-control="play"]');
    const restart = player.querySelector('[data-control="restart"]');
    const repeat = player.querySelector('[data-control="repeat"]');
    const speed = player.querySelector('[data-control="speed"]');
    const volume = player.querySelector('[data-control="volume"]');
    const mute = player.querySelector('[data-control="mute"]');
    const volumeValue = player.querySelector(".listening-volume-value");
    let lastAudibleVolume = 100;
    const progress = player.querySelector("progress");
    progress.max = turns.length;
    const positionLabel = player.querySelector(".listening-position");
    const current = player.querySelector(".listening-current");
    const voiceStatus = player.querySelector(".listening-voices");
    const error = player.querySelector(".listening-error");
    const transcript = transcriptPanel?.querySelector("ol") || player.querySelector("ol");
    transcript?.replaceChildren();
    const items = transcript ? turns.map((turn) => {
      const item = transcript.ownerDocument.createElement("li");
      const label = transcript.ownerDocument.createElement("strong");
      label.textContent = `${turn.speaker} · ${accentLabel(turn.accent)}`;
      const flag = makeFlag(turn.accent);
      const text = transcript.ownerDocument.createElement("span");
      text.lang = turn.accent;
      text.textContent = turn.text;
      item.append(label, flag, " — ", text);
      transcript.append(item);
      return item;
    }) : [];

    function makeFlag(accent) {
      const flag = player.ownerDocument.createElement("span");
      flag.className = "listening-flag";
      flag.setAttribute("aria-hidden", "true");
      flag.textContent = accentFlag(accent);
      return flag;
    }

    function renderVolume() {
      const level = Number(volume.value);
      volumeValue.textContent = `${level}%`;
      volume.setAttribute("aria-valuetext", `${level}%`);
      mute.setAttribute("aria-pressed", String(level === 0));
      mute.firstElementChild.textContent = level === 0 ? "🔇" : "🔊";
      if (level > 0) lastAudibleVolume = level;
    }

    function render() {
      play.textContent = state === "playing" ? "⏸ Pausar" : "▶ Reproducir";
      progress.value = state === "idle" ? 0 : state === "ended" ? turns.length : turnIndex + 1;
      const turn = turns[turnIndex];
      const position = `Turno ${turnIndex + 1} de ${turns.length}`;
      positionLabel.textContent = `${turnIndex + 1} / ${turns.length}`;
      const speaker = `${turn.speaker} · ${accentLabel(turn.accent)}`;
      const status = state === "ended" ? " · Audio finalizado"
        : state === "paused" ? " · En pausa" : "";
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
      const accents = [...new Set(turns.map(({ accent }) => accent))];
      voiceStatus.textContent = accents.map((accent) => {
        const voice = utterance && accent === turn.accent ? activeVoice : chooseVoice(voices, accent);
        if (!voice) return `${accentLabel(accent)}: voz automática del navegador; acento sin confirmar`;
        if (normalizeLang(voice.lang) === normalizeLang(accent)) return `${accentLabel(accent)}: voz nativa`;
        return `${accentLabel(accent)}: acento simulado con voz ${accentLabel(voice.lang)}`;
      }).join(" · ");
    }

    function cancel() {
      if (!utterance) return;
      utterance = null;
      activeVoice = null;
      synth.cancel();
    }

    function fail() {
      utterance = null;
      activeVoice = null;
      state = "paused";
      error.textContent = "No se pudo reproducir el turno. Puedes reintentarlo o abrir la transcripción.";
      error.hidden = false;
      render();
    }

    function speakTurn(index) {
      cancel();
      error.hidden = true;
      turnIndex = index;
      const turn = turns[index];
      const speech = new root.SpeechSynthesisUtterance(turn.text);
      activeVoice = chooseVoice(synth.getVoices(), turn.accent);
      if (activeVoice) speech.voice = activeVoice;
      speech.lang = activeVoice?.lang || turn.accent;
      speech.pitch = turn.pitch;
      speech.volume = Number(volume.value) / 100;
      speech.rate = numberInRange(turn.rate * Number(speed.value), 0.1, 10);
      speech.onend = () => {
        if (utterance !== speech) return;
        utterance = null;
        activeVoice = null;
        if (turnIndex + 1 < turns.length) speakTurn(turnIndex + 1);
        else {
          state = "ended";
          render();
        }
      };
      speech.onerror = () => {
        if (utterance === speech) fail();
      };
      utterance = speech;
      state = "playing";
      render();
      try {
        if (synth.paused) synth.resume();
        synth.speak(speech);
      } catch {
        fail();
      }
    }

    function applyVolume() {
      renderVolume();
      // Algunas voces fijan el volumen al empezar a hablar.
      if (state === "playing") speakTurn(turnIndex);
      else if (state === "paused") cancel();
    }

    for (const control of [play, restart, repeat, speed, mute, volume]) control.disabled = !supported;
    if (supported) {
      play.addEventListener("click", () => {
        if (state === "playing") {
          state = "paused";
          synth.pause();
          render();
        } else if (state === "paused" && utterance) {
          state = "playing";
          synth.resume();
          render();
        } else {
          speakTurn(state === "ended" ? 0 : turnIndex);
        }
      }, options);
      restart.addEventListener("click", () => speakTurn(0), options);
      repeat.addEventListener("click", () => speakTurn(turnIndex), options);
      speed.addEventListener("change", () => {
        if (state === "playing") speakTurn(turnIndex);
        else if (state === "paused") cancel();
      }, options);
      volume.addEventListener("input", renderVolume, options);
      volume.addEventListener("change", applyVolume, options);
      mute.addEventListener("click", () => {
        volume.value = Number(volume.value) === 0 ? String(lastAudibleVolume) : "0";
        applyVolume();
      }, options);
      synth.addEventListener("voiceschanged", render);
    }
    renderVolume();
    render();

    return () => {
      listeners.abort();
      if (supported) synth.removeEventListener("voiceschanged", render);
      cancel();
    };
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
        for (const question of questions) {
          const entry = question.querySelector("input:checked, input[type='text']");
          const value = normalize(entry?.value || "");
          const feedback = question.querySelector("[data-listening-feedback]");
          const correct = value !== "" && question.dataset.answer.split("|").some((answer) => normalize(answer) === value);
          if (correct) hits++;
          if (!value) blanks++;
          feedback.dataset.result = correct ? "correct" : "incorrect";
          if (!value) feedback.textContent = "Responde esta pregunta para continuar.";
          else {
            const explanation = entry.dataset.feedback || (correct
              ? question.dataset.correctFeedback : question.dataset.incorrectFeedback);
            feedback.textContent = [correct ? "Correcto." : "Revisa tu respuesta.", explanation].filter(Boolean).join(" ");
          }
        }
        const ratio = questions.length ? hits / questions.length : 0;
        const passed = questions.length > 0 && ratio >= threshold;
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
