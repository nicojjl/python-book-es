/**
 * Utilidades compartidas de selección de voces TTS (SpeechSynthesis) para Inglés.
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
    "en-au": "Australia",
    "en-ca": "Canadá",
    "en-ie": "Irlanda",
    "en-in": "India",
  });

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

  function speakText(text, { accent = "en-US", rate = 1, pitch = 1, volume = 1, onEnd, onError } = {}) {
    const synth = root.speechSynthesis;
    const Utterance = root.SpeechSynthesisUtterance;
    if (!synth || !Utterance) {
      if (typeof onError === "function") onError(new Error("SpeechSynthesis no disponible"));
      return null;
    }
    synth.cancel();
    const utt = new Utterance(String(text || ""));
    utt.lang = accent;
    utt.rate = Math.max(0.5, Math.min(2, Number(rate) || 1));
    utt.pitch = Math.max(0, Math.min(2, Number(pitch) || 1));
    utt.volume = Math.max(0, Math.min(1, Number(volume) ?? 1));
    const voice = chooseVoice(synth.getVoices ? synth.getVoices() : [], accent);
    if (voice) utt.voice = voice;
    if (typeof onEnd === "function") utt.addEventListener("end", onEnd, { once: true });
    if (typeof onError === "function") utt.addEventListener("error", onError, { once: true });
    synth.speak(utt);
    return { utt, voice, simulated: !voice || normalizeLang(voice.lang) !== normalizeLang(accent) };
  }

  return {
    REGIONS,
    normalizeLang,
    accentFlag,
    accentLabel,
    chooseVoice,
    speakText,
  };
});
