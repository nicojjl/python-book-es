/**
 * Utilidades compartidas de selección de voces TTS (SpeechSynthesis), volumen/mute
 * y coordinación global de audio único para Inglés (Listening y Speaking).
 * Módulo UMD puro (compatible con navegador y Node).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(root);
  } else if (typeof define === "function" && define.amd) {
    define([], () => factory(root));
  } else {
    root.ReadBookVoices = factory(root);
  }
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const REGIONS = Object.freeze({
    "en-us": "EE. UU.",
    "en-gb": "Reino Unido",
    "en-ie": "Irlanda",
    "en-au": "Australia",
    "en-ca": "Canadá",
    "en-in": "India",
  });

  const ACCENT_ORDER = Object.freeze(["en-US", "en-GB", "en-IE", "en-AU", "en-CA", "en-IN"]);

  let activeCanceller = null;
  let activePlayToken = 0;

  function normalizeLang(lang) {
    return String(lang || "").replaceAll("_", "-").toLowerCase();
  }

  function accentFlag(lang) {
    const region = normalizeLang(lang).match(/^[a-z]{2,3}-([a-z]{2})(?:-|$)/)?.[1];
    return region
      ? String.fromCodePoint(...Array.from(region, (letter) => 0x1F1E6 + letter.charCodeAt(0) - 97))
      : "";
  }

  function accentLabel(lang) {
    const norm = normalizeLang(lang);
    return `${REGIONS[norm] || lang} (${lang})`;
  }

  function chooseVoice(voices, accent) {
    const list = Array.isArray(voices) ? voices : [];
    const lang = normalizeLang(accent);
    const exact = list.filter((voice) => normalizeLang(voice.lang) === lang);
    const english = list.filter((voice) => /^en(?:-|$)/.test(normalizeLang(voice.lang)));
    const candidates = exact.length ? exact : english;
    return (
      candidates.find((voice) => voice.localService && voice.default) ||
      candidates.find((voice) => voice.localService) ||
      candidates.find((voice) => voice.default) ||
      candidates[0] ||
      null
    );
  }

  function describeVoiceAvailability(voices, accent) {
    const voice = chooseVoice(voices, accent);
    if (!voice) {
      return {
        voice: null,
        native: false,
        simulated: true,
        statusText: `${accentLabel(accent)}: voz automática del navegador; acento sin confirmar`,
      };
    }
    if (normalizeLang(voice.lang) === normalizeLang(accent)) {
      return {
        voice,
        native: true,
        simulated: false,
        statusText: `${accentLabel(accent)}: voz nativa`,
      };
    }
    return {
      voice,
      native: false,
      simulated: true,
      statusText: `${accentLabel(accent)}: acento simulado con voz ${accentLabel(voice.lang)}`,
    };
  }

  function clampVolumeLevel(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return 100;
    return Math.max(0, Math.min(100, Math.round(n)));
  }

  function bindVolumeControls({
    volumeInput,
    muteBtn,
    valueEl,
    signal,
    initialVolume = 100,
    onInput,
    onCommit,
  } = {}) {
    let lastAudibleVolume = clampVolumeLevel(initialVolume) || 100;
    if (volumeInput) {
      volumeInput.value = String(clampVolumeLevel(volumeInput.value ?? initialVolume));
    }

    function getLevel() {
      return volumeInput ? clampVolumeLevel(volumeInput.value) : lastAudibleVolume;
    }

    function getVolume() {
      return getLevel() / 100;
    }

    function isMuted() {
      return getLevel() === 0;
    }

    function sync() {
      const level = getLevel();
      if (valueEl) valueEl.textContent = `${level}%`;
      if (volumeInput) volumeInput.setAttribute("aria-valuetext", `${level}%`);
      if (muteBtn) {
        muteBtn.setAttribute("aria-pressed", String(level === 0));
        const iconEl = muteBtn.firstElementChild || muteBtn;
        iconEl.textContent = level === 0 ? "🔇" : "🔊";
      }
      if (level > 0) lastAudibleVolume = level;
    }

    function toggleMute() {
      if (!volumeInput) return;
      volumeInput.value = getLevel() === 0 ? String(lastAudibleVolume) : "0";
      sync();
      if (typeof onCommit === "function") onCommit(getVolume(), getLevel());
    }

    function setLevel(nextLevel) {
      if (!volumeInput) return;
      volumeInput.value = String(clampVolumeLevel(nextLevel));
      sync();
    }

    const opts = signal ? { signal } : undefined;
    if (volumeInput) {
      volumeInput.addEventListener("input", () => {
        sync();
        if (typeof onInput === "function") onInput(getVolume(), getLevel());
      }, opts);
      volumeInput.addEventListener("change", () => {
        sync();
        if (typeof onCommit === "function") onCommit(getVolume(), getLevel());
      }, opts);
    }
    if (muteBtn) {
      muteBtn.addEventListener("click", toggleMute, opts);
    }

    sync();
    return { getLevel, getVolume, isMuted, sync, toggleMute, setLevel };
  }

  function splitIntoSpeechChunks(text, maxChars = 160) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    if (clean.length <= maxChars) return [clean];

    const sentences = clean.split(/(?<=[.!?…])\s+/).filter(Boolean);
    const chunks = [];

    for (const sentence of sentences) {
      if (sentence.length <= maxChars) {
        chunks.push(sentence);
        continue;
      }
      const clauses = sentence.split(/(?<=[,;:])\s+/).filter(Boolean);
      let current = "";
      for (const clause of clauses) {
        if (current && current.length + 1 + clause.length <= maxChars) {
          current += ` ${clause}`;
        } else if (clause.length <= maxChars) {
          if (current) chunks.push(current);
          current = clause;
        } else {
          if (current) {
            chunks.push(current);
            current = "";
          }
          const words = clause.split(/\s+/);
          for (const word of words) {
            if (current && current.length + 1 + word.length <= maxChars) {
              current += ` ${word}`;
            } else {
              if (current) chunks.push(current);
              current = word;
            }
          }
        }
      }
      if (current) chunks.push(current);
    }
    return chunks.length ? chunks : [clean];
  }

  function setActiveCanceller(fn) {
    activeCanceller = typeof fn === "function" ? fn : null;
  }

  function cancelAll() {
    activePlayToken += 1;
    const prev = activeCanceller;
    activeCanceller = null;
    if (typeof prev === "function") {
      try {
        prev();
      } catch {}
    }
    const synth = root.speechSynthesis;
    if (synth && typeof synth.cancel === "function") {
      try {
        synth.cancel();
      } catch {}
    }
  }

  function speakText(
    text,
    { accent = "en-US", rate = 1, pitch = 1, volume = 1, maxChunkChars = 160, onChunkStart, onEnd, onError } = {}
  ) {
    const synth = root.speechSynthesis;
    const Utterance = root.SpeechSynthesisUtterance;
    if (!synth || !Utterance) {
      if (typeof onError === "function") onError(new Error("SpeechSynthesis no disponible"));
      return null;
    }

    cancelAll();
    const token = ++activePlayToken;
    const chunks = Array.isArray(text) ? text.map((c) => String(c || "").trim()).filter(Boolean) : splitIntoSpeechChunks(text, maxChunkChars);
    if (!chunks.length) {
      if (typeof onEnd === "function") onEnd();
      return null;
    }

    const voices = synth.getVoices ? synth.getVoices() : [];
    const avail = describeVoiceAvailability(voices, accent);
    const safeRate = Math.max(0.5, Math.min(2, Number(rate) || 1));
    const safePitch = Math.max(0, Math.min(2, Number(pitch) || 1));
    const safeVolume = Number.isFinite(Number(volume)) ? Math.max(0, Math.min(1, Number(volume))) : 1;

    let cancelled = false;
    let currentUtt = null;

    const cancel = () => {
      if (cancelled) return;
      cancelled = true;
      currentUtt = null;
    };
    setActiveCanceller(cancel);

    function speakIndex(idx) {
      if (cancelled || token !== activePlayToken) return;
      if (idx >= chunks.length) {
        if (activeCanceller === cancel) activeCanceller = null;
        if (typeof onEnd === "function") onEnd();
        return;
      }
      const chunk = chunks[idx];
      const utt = new Utterance(chunk);
      utt.lang = avail.voice?.lang || accent;
      utt.rate = safeRate;
      utt.pitch = safePitch;
      utt.volume = safeVolume;
      if (avail.voice) utt.voice = avail.voice;
      currentUtt = utt;

      utt.onend = () => {
        if (cancelled || token !== activePlayToken || currentUtt !== utt) return;
        speakIndex(idx + 1);
      };
      utt.onerror = (err) => {
        if (cancelled || token !== activePlayToken || currentUtt !== utt) return;
        cancelled = true;
        if (activeCanceller === cancel) activeCanceller = null;
        if (typeof onError === "function") onError(err);
      };

      if (typeof onChunkStart === "function") onChunkStart(idx, chunks.length, chunk);
      try {
        if (synth.paused && typeof synth.resume === "function") synth.resume();
        synth.speak(utt);
      } catch (err) {
        cancelled = true;
        if (activeCanceller === cancel) activeCanceller = null;
        if (typeof onError === "function") onError(err);
      }
    }

    speakIndex(0);
    return {
      utt: currentUtt,
      voice: avail.voice,
      native: avail.native,
      simulated: avail.simulated,
      statusText: avail.statusText,
      chunks,
      cancel: () => {
        if (activePlayToken === token) cancelAll();
        else cancel();
      },
    };
  }


  function voiceKey(voice) {
    if (!voice) return "";
    return voice.voiceURI || `${voice.name || ""}|${voice.lang || ""}`;
  }

  function rankVoices(list) {
    return [...list].sort((a, b) => {
      const score = (v) => (v.localService ? 2 : 0) + (v.default ? 1 : 0);
      return score(b) - score(a);
    });
  }

  function chooseDistinctVoice(voices, accent, usedKeys = new Set()) {
    const list = Array.isArray(voices) ? voices : [];
    const lang = normalizeLang(accent);
    const exact = rankVoices(list.filter((voice) => normalizeLang(voice.lang) === lang));
    const english = rankVoices(list.filter((voice) => /^en(?:-|$)/.test(normalizeLang(voice.lang))));

    const unusedExact = exact.find((v) => !usedKeys.has(voiceKey(v)));
    if (unusedExact) {
      return { voice: unusedExact, mode: "distinct-native" };
    }
    const unusedEnglish = english.find((v) => !usedKeys.has(voiceKey(v)));
    if (unusedEnglish) {
      return { voice: unusedEnglish, mode: "distinct-english" };
    }
    const fallback = exact[0] || english[0] || null;
    return { voice: fallback, mode: fallback ? "pitch-fallback" : "browser-default" };
  }

  const PITCH_OFFSETS = [1, 1.12, 0.9, 1.18];

  function assignDialogueVoices(voices, turns) {
    const list = Array.isArray(voices) ? voices : [];
    const rows = Array.isArray(turns) ? turns : [];
    const usedKeys = new Set();
    const assignments = new Map();
    let distinctCount = 0;
    let pitchFallbackUsed = false;

    for (const row of rows) {
      const speaker = String(row?.speaker || "Voz");
      if (assignments.has(speaker)) continue;
      const idx = assignments.size;
      const accent = String(row?.accent || "en-US");
      const picked = chooseDistinctVoice(list, accent, usedKeys);
      const key = voiceKey(picked.voice);
      if (key && !usedKeys.has(key)) {
        usedKeys.add(key);
        distinctCount += 1;
      } else if (idx > 0) {
        pitchFallbackUsed = true;
      }
      const basePitch = Number.isFinite(Number(row?.pitch)) ? Number(row.pitch) : 1;
      const pitchOffset = picked.mode === "pitch-fallback" || picked.mode === "browser-default"
        ? Math.max(0.7, Math.min(1.5, basePitch * PITCH_OFFSETS[idx % PITCH_OFFSETS.length]))
        : basePitch;
      assignments.set(speaker, {
        speaker,
        accent,
        voice: picked.voice,
        lang: picked.voice?.lang || accent,
        mode: picked.mode,
        pitch: pitchOffset,
      });
    }

    const totalSpeakers = assignments.size;
    let summaryText = "";
    if (!list.length) {
      summaryText = totalSpeakers > 1
        ? "Voces del navegador sin confirmar: diferenciación por tono y pausa entre turnos."
        : "Voz automática del navegador.";
    } else if (totalSpeakers <= 1) {
      const only = assignments.values().next().value;
      summaryText = only ? describeVoiceAvailability(list, only.accent).statusText : "";
    } else if (pitchFallbackUsed) {
      summaryText = `${distinctCount} voz/voces disponibles para ${totalSpeakers} hablantes: diferenciación por tono y pausa entre turnos.`;
    } else {
      summaryText = `${totalSpeakers} voces distintas asignadas (${[...assignments.values()].map((a) => accentLabel(a.accent)).join(" · ")}).`;
    }

    return {
      assignments,
      summaryText,
      hasDistinctVoices: !pitchFallbackUsed && distinctCount >= totalSpeakers,
    };
  }

  function speakTurns(
    turns,
    { rate = 1, volume = 1, maxChunkChars = 160, pauseMs = 260, onTurnStart, onEnd, onError } = {}
  ) {
    const synth = root.speechSynthesis;
    const Utterance = root.SpeechSynthesisUtterance;
    if (!synth || !Utterance) {
      if (typeof onError === "function") onError(new Error("SpeechSynthesis no disponible"));
      return null;
    }

    const rows = Array.isArray(turns) ? turns.filter((t) => typeof t?.text === "string" && t.text.trim()) : [];
    if (!rows.length) {
      if (typeof onEnd === "function") onEnd();
      return null;
    }

    cancelAll();
    const token = ++activePlayToken;
    const voices = synth.getVoices ? synth.getVoices() : [];
    const dialogue = assignDialogueVoices(voices, rows);
    const safeVolume = Number.isFinite(Number(volume)) ? Math.max(0, Math.min(1, Number(volume))) : 1;
    let cancelled = false;
    let currentUtt = null;
    let pauseTimer = null;

    const cancel = () => {
      if (cancelled) return;
      cancelled = true;
      currentUtt = null;
      if (pauseTimer) {
        clearTimeout(pauseTimer);
        pauseTimer = null;
      }
    };
    setActiveCanceller(cancel);

    function speakTurnAt(tIdx) {
      if (cancelled || token !== activePlayToken) return;
      if (tIdx >= rows.length) {
        if (activeCanceller === cancel) activeCanceller = null;
        if (typeof onEnd === "function") onEnd();
        return;
      }
      const turn = rows[tIdx];
      const assigned = dialogue.assignments.get(String(turn.speaker || "Voz"));
      const chunks = splitIntoSpeechChunks(turn.text, maxChunkChars);
      const turnRate = Math.max(0.5, Math.min(2, (Number(rate) || 1) * (Number(turn.rate) || 1)));
      const turnPitch = Math.max(0.5, Math.min(1.8, assigned?.pitch ?? (Number(turn.pitch) || 1)));
      if (typeof onTurnStart === "function") onTurnStart(tIdx, rows.length, turn, assigned);

      function speakChunk(cIdx) {
        if (cancelled || token !== activePlayToken) return;
        if (cIdx >= chunks.length) {
          if (tIdx + 1 < rows.length && pauseMs > 0) {
            pauseTimer = setTimeout(() => {
              pauseTimer = null;
              speakTurnAt(tIdx + 1);
            }, pauseMs);
          } else {
            speakTurnAt(tIdx + 1);
          }
          return;
        }
        const utt = new Utterance(chunks[cIdx]);
        utt.lang = assigned?.lang || turn.accent || "en-US";
        utt.rate = turnRate;
        utt.pitch = turnPitch;
        utt.volume = safeVolume;
        if (assigned?.voice) utt.voice = assigned.voice;
        currentUtt = utt;

        utt.onend = () => {
          if (cancelled || token !== activePlayToken || currentUtt !== utt) return;
          speakChunk(cIdx + 1);
        };
        utt.onerror = (err) => {
          if (cancelled || token !== activePlayToken || currentUtt !== utt) return;
          cancelled = true;
          if (activeCanceller === cancel) activeCanceller = null;
          if (typeof onError === "function") onError(err);
        };

        try {
          if (synth.paused && typeof synth.resume === "function") synth.resume();
          synth.speak(utt);
        } catch (err) {
          cancelled = true;
          if (activeCanceller === cancel) activeCanceller = null;
          if (typeof onError === "function") onError(err);
        }
      }

      speakChunk(0);
    }

    speakTurnAt(0);
    return {
      dialogue,
      cancel: () => {
        if (activePlayToken === token) cancelAll();
        else cancel();
      },
    };
  }

  return {
    REGIONS,
    ACCENT_ORDER,
    normalizeLang,
    accentFlag,
    accentLabel,
    chooseVoice,
    chooseDistinctVoice,
    assignDialogueVoices,
    describeVoiceAvailability,
    bindVolumeControls,
    splitIntoSpeechChunks,
    setActiveCanceller,
    cancelAll,
    speakText,
    speakTurns,
  };
});
