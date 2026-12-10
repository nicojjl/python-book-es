import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const voicesMod = require("../js/tts-voices.js");

// 1. normalizeLang, accentFlag, accentLabel
assert.equal(voicesMod.normalizeLang("en_GB"), "en-gb");
assert.equal(voicesMod.accentFlag("en-US"), "🇺🇸");
assert.equal(voicesMod.accentFlag("en-IE"), "🇮🇪");
assert.equal(voicesMod.accentLabel("en-AU"), "Australia (en-AU)");

// 2. chooseVoice y describeVoiceAvailability
const sampleVoices = [
  { name: "US Local", lang: "en-US", localService: true, default: false },
  { name: "GB Net", lang: "en-GB", localService: false, default: false },
];
assert.equal(voicesMod.chooseVoice(sampleVoices, "en-GB")?.name, "GB Net");
assert.equal(voicesMod.describeVoiceAvailability(sampleVoices, "en-US").native, true);
const simIe = voicesMod.describeVoiceAvailability(sampleVoices, "en-IE");
assert.equal(simIe.simulated, true);
assert.match(simIe.statusText, /acento simulado con voz EE\. UU\. \(en-US\)/);

// 3. splitIntoSpeechChunks (Chrome ~15s bug)
const longText =
  "First sentence is clearly under the limit and easy to speak. " +
  "Second sentence also stays concise so Chrome network voices do not cut off! " +
  "Third sentence closes the paragraph smoothly without dropping any words.";
const chunks = voicesMod.splitIntoSpeechChunks(longText, 90);
assert.ok(chunks.length >= 3, `Esperaba >= 3 fragmentos, obtuvo ${chunks.length}`);
assert.ok(chunks.every((c) => c.length <= 90), "Cada fragmento debe respetar maxChars");

// 4. Encadenamiento secuencial y cancelAll() global
const origSynth = globalThis.speechSynthesis;
const origUtt = globalThis.SpeechSynthesisUtterance;
try {
  const spoken = [];
  let cancelCount = 0;
  globalThis.speechSynthesis = {
    paused: false,
    getVoices: () => sampleVoices,
    speak: (u) => spoken.push(u),
    cancel: () => { cancelCount += 1; },
    resume: () => {},
  };
  globalThis.SpeechSynthesisUtterance = class {
    constructor(text) {
      this.text = text;
    }
  };

  let ended = false;
  voicesMod.speakText(longText, {
    accent: "en-US",
    maxChunkChars: 90,
    onEnd: () => { ended = true; },
  });
  assert.equal(spoken.length, 1);
  // Simular fin de cada fragmento
  while (spoken.length < chunks.length) {
    spoken[spoken.length - 1].onend();
  }
  assert.equal(spoken.length, chunks.length);
  spoken[spoken.length - 1].onend();
  assert.equal(ended, true);

  // Cancelación global detiene cadena en curso
  spoken.length = 0;
  ended = false;
  voicesMod.speakText(longText, { accent: "en-US", maxChunkChars: 90, onEnd: () => { ended = true; } });
  const cancelsBefore = cancelCount;
  voicesMod.cancelAll();
  assert.equal(cancelCount, cancelsBefore + 1);
  spoken[0].onend();
  assert.equal(spoken.length, 1, "Tras cancelAll() no debe encadenar el siguiente fragmento");
  assert.equal(ended, false);
} finally {
  globalThis.speechSynthesis = origSynth;
  globalThis.SpeechSynthesisUtterance = origUtt;
}

console.log("✅ test-tts-voices OK (UMD, chunking Chrome y cancelación global verificados).");
