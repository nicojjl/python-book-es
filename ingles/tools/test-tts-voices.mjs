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

// 5. Selección multipersonaje y degradación por tono (assignDialogueVoices / speakTurns)
{
  const twoGbVoices = [
    { name: "GB Alice", lang: "en-GB", localService: true, default: true, voiceURI: "gb1" },
    { name: "GB Oliver", lang: "en-GB", localService: true, default: false, voiceURI: "gb2" },
    { name: "US Maya", lang: "en-US", localService: false, default: false, voiceURI: "us1" },
  ];
  const dlg = voicesMod.assignDialogueVoices(twoGbVoices, [
    { speaker: "A", accent: "en-GB", text: "Hello." },
    { speaker: "B", accent: "en-GB", text: "Hi there." },
  ]);
  assert.equal(dlg.hasDistinctVoices, true);
  assert.notEqual(dlg.assignments.get("A").voice.voiceURI, dlg.assignments.get("B").voice.voiceURI);

  // Con una sola voz disponible, degrada diferenciando por pitch
  const singleVoice = [{ name: "Only GB", lang: "en-GB", localService: true, default: true, voiceURI: "only1" }];
  const dlgFallback = voicesMod.assignDialogueVoices(singleVoice, [
    { speaker: "A", accent: "en-GB", text: "First." },
    { speaker: "B", accent: "en-GB", text: "Second." },
  ]);
  assert.equal(dlgFallback.hasDistinctVoices, false);
  assert.notEqual(dlgFallback.assignments.get("A").pitch, dlgFallback.assignments.get("B").pitch);
  assert.match(dlgFallback.summaryText, /diferenciación por tono/i);

  // speakTurns encadena turnos con la voz asignada
  const origSynth = globalThis.speechSynthesis;
  const origUtt = globalThis.SpeechSynthesisUtterance;
  try {
    const spoken = [];
    globalThis.speechSynthesis = {
      paused: false,
      getVoices: () => twoGbVoices,
      speak: (u) => spoken.push(u),
      cancel: () => {},
      resume: () => {},
    };
    globalThis.SpeechSynthesisUtterance = class {
      constructor(text) { this.text = text; }
    };
    let done = false;
    voicesMod.speakTurns([
      { speaker: "A", accent: "en-GB", text: "Turn one." },
      { speaker: "B", accent: "en-US", text: "Turn two." },
    ], { rate: 0.9, pauseMs: 0, onEnd: () => { done = true; } });
    assert.equal(spoken.length, 1);
    assert.equal(spoken[0].rate, 0.9);
    spoken[0].onend();
    assert.equal(spoken.length, 2);
    spoken[1].onend();
    assert.equal(done, true);
  } finally {
    globalThis.speechSynthesis = origSynth;
    globalThis.SpeechSynthesisUtterance = origUtt;
  }
}

console.log("✅ test-tts-voices OK (UMD, chunking Chrome y cancelación global verificados).");
