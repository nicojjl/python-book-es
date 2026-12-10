#!/usr/bin/env node
/**
 * Pruebas unitarias de ingles/js/speech-recognition.js en Node usando FakeSpeechRecognition.
 * Verifica: capacidades, estados, mapeo de alternativas, reinicios automáticos, límites,
 * deduplicación de texto finalizado, errores en español, medidor de volumen y destroy().
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { FakeSpeechRecognition } from "../../tools/fixtures/fake-speech-recognition.mjs";

const require = createRequire(import.meta.url);
const speechRecPath = require.resolve("../js/speech-recognition.js");

function loadWithEnv(envPatch = {}) {
  delete require.cache[speechRecPath];
  const saved = {};
  for (const key of Object.keys(envPatch)) {
    saved[key] = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, {
      value: envPatch[key],
      configurable: true,
      writable: true,
    });
  }
  const mod = require(speechRecPath);
  const restore = () => {
    for (const key of Object.keys(envPatch)) {
      if (saved[key]) Object.defineProperty(globalThis, key, saved[key]);
      else delete globalThis[key];
    }
  };
  return { mod, restore };
}

let passed = 0;
async function test(name, fn) {
  FakeSpeechRecognition.reset();
  await fn();
  passed += 1;
  console.log(`  ✅ ${name}`);
}

console.log("=== TESTS UNITARIOS: ReadBookSpeechRec (speech-recognition.js) ===");

await test("capabilities() detecta entorno inseguro, falta de SpeechRecognition y MediaRecorder", () => {
  const { mod, restore } = loadWithEnv({
    SpeechRecognition: undefined,
    webkitSpeechRecognition: undefined,
    isSecureContext: false,
    MediaRecorder: undefined,
  });
  try {
    const caps = mod.capabilities();
    assert.equal(caps.recognition, false);
    assert.equal(caps.secureContext, false);
    assert.equal(caps.mediaRecorder, false);
    assert.equal(caps.supported, false);
    assert.match(caps.message, /HTTPS|localhost/i);
  } finally {
    restore();
  }
});

await test("capabilities() reporta todo disponible cuando hay SpeechRecognition, secureContext y MediaRecorder", () => {
  const { mod, restore } = loadWithEnv({
    SpeechRecognition: FakeSpeechRecognition,
    webkitSpeechRecognition: undefined,
    isSecureContext: true,
    MediaRecorder: function FakeMediaRecorder() {},
  });
  try {
    const caps = mod.capabilities();
    assert.equal(caps.recognition, true);
    assert.equal(caps.secureContext, true);
    assert.equal(caps.mediaRecorder, true);
    assert.equal(caps.supported, true);
    assert.equal(caps.message, "");
  } finally {
    restore();
  }
});

await test("createListener configura continuous, interimResults, maxAlternatives=5 y mapea alternativas + estados", async () => {
  const { mod, restore } = loadWithEnv({
    SpeechRecognition: FakeSpeechRecognition,
    isSecureContext: true,
    MediaRecorder: function FakeMR() {},
  });
  try {
    const states = [];
    const interims = [];
    const finals = [];
    let privacyMsg = "";

    const listener = mod.createListener({
      lang: "en-GB",
      onState: (s) => states.push(s),
      onInterim: (ev) => interims.push(ev),
      onFinal: (ev) => finals.push(ev),
      onPrivacyNotice: (msg) => {
        privacyMsg = msg;
      },
    });

    assert.equal(listener.getState(), "idle");
    const ok = await listener.start();
    assert.equal(ok, true);
    assert.equal(privacyMsg, mod.PRIVACY_NOTICE);

    const rec = FakeSpeechRecognition.latest();
    assert.equal(rec.lang, "en-GB");
    assert.equal(rec.continuous, true);
    assert.equal(rec.interimResults, true);
    assert.equal(rec.maxAlternatives, 5);

    rec.emitResult([{ isFinal: false, alternatives: [{ transcript: "hel", confidence: 0.4 }] }], 0);
    assert.equal(interims.length, 1);
    assert.equal(interims[0].transcript, "hel");
    assert.equal(interims[0].isFinal, false);
    assert.deepEqual(interims[0].alternatives, [{ text: "hel", confidence: 0.4 }]);

    rec.emitResult(
      [
        {
          isFinal: true,
          alternatives: [
            { transcript: "hello world", confidence: 0.92 },
            { transcript: "hello word", confidence: 0.71 },
            { transcript: "yellow world", confidence: 0.35 },
            { transcript: "hellowald", confidence: 0.2 },
            { transcript: "hallow world", confidence: 0.1 },
            { transcript: "extra sixth ignored", confidence: 0.05 },
          ],
        },
      ],
      0
    );
    assert.equal(finals.length, 1);
    assert.equal(finals[0].isFinal, true);
    assert.equal(finals[0].transcript, "hello world");
    assert.equal(finals[0].alternatives.length, 5);
    assert.equal(finals[0].alternatives[1].text, "hello word");

    listener.stop();
    assert.deepEqual(states, ["requesting-permission", "listening", "processing", "done"]);
    listener.destroy();
  } finally {
    restore();
  }
});

await test("Reinicio automático por silencio: máximo 3 reinicios y sin duplicar texto ya finalizado", async () => {
  const { mod, restore } = loadWithEnv({
    SpeechRecognition: FakeSpeechRecognition,
    isSecureContext: true,
    MediaRecorder: function FakeMR() {},
  });
  try {
    const states = [];
    const finals = [];
    const listener = mod.createListener({
      lang: "en-US",
      onState: (s) => states.push(s),
      onFinal: (ev) => finals.push(ev),
    });

    await listener.start();
    const rec1 = FakeSpeechRecognition.latest();
    rec1.emitResult([{ isFinal: true, transcript: "My name is Sam", confidence: 0.95 }], 0);
    // Reemisión del mismo índice no debe duplicar
    rec1.emitResult([{ isFinal: true, transcript: "My name is Sam", confidence: 0.95 }], 0);
    assert.equal(finals.length, 1);

    // 1er corte por silencio → reinicio 1
    rec1.emitSilenceEnd();
    assert.equal(FakeSpeechRecognition.instances.length, 2);
    const rec2 = FakeSpeechRecognition.latest();
    // Si la nueva instancia reemite el mismo segmento en índice 0, se descarta
    rec2.emitResult([{ isFinal: true, transcript: "My name is Sam", confidence: 0.95 }], 0);
    assert.equal(finals.length, 1);
    // Nuevo segmento sí se concatena sin duplicar
    rec2.emitResult([{ isFinal: true, transcript: "My name is Sam", confidence: 0.95 }, { isFinal: true, transcript: "I live in Chile", confidence: 0.9 }], 1);
    assert.equal(finals.length, 2);
    assert.equal(finals[1].transcript, "My name is Sam I live in Chile");

    // 2do corte → reinicio 2
    rec2.emitSilenceEnd();
    assert.equal(FakeSpeechRecognition.instances.length, 3);
    const rec3 = FakeSpeechRecognition.latest();

    // 3er corte → reinicio 3
    rec3.emitSilenceEnd();
    assert.equal(FakeSpeechRecognition.instances.length, 4);
    const rec4 = FakeSpeechRecognition.latest();

    // 4to corte → alcanza el límite de 3 reinicios y termina en "done"
    rec4.emitSilenceEnd();
    assert.equal(FakeSpeechRecognition.instances.length, 4);
    assert.equal(listener.getState(), "done");
    assert.equal(states[states.length - 1], "done");

    listener.destroy();
  } finally {
    restore();
  }
});

await test("Si el usuario pulsa stop(), NO hay reinicio automático", async () => {
  const { mod, restore } = loadWithEnv({
    SpeechRecognition: FakeSpeechRecognition,
    isSecureContext: true,
    MediaRecorder: function FakeMR() {},
  });
  try {
    const listener = mod.createListener({ lang: "en-US" });
    await listener.start();
    assert.equal(FakeSpeechRecognition.instances.length, 1);
    listener.stop();
    assert.equal(FakeSpeechRecognition.instances.length, 1);
    assert.equal(listener.getState(), "done");
    listener.destroy();
  } finally {
    restore();
  }
});

await test("Todos los errores requeridos se traducen al español con acción sugerida", async () => {
  const { mod, restore } = loadWithEnv({
    SpeechRecognition: FakeSpeechRecognition,
    isSecureContext: true,
    MediaRecorder: function FakeMR() {},
  });
  try {
    const expectedCodes = [
      ["not-allowed", /permiso|candado|micrófono/i],
      ["no-speech", /no se detectó voz/i],
      ["audio-capture", /ningún micrófono/i],
      ["network", /chrome necesita conexión a internet/i],
      ["aborted", /detuvo antes de completarse/i],
      ["service-not-allowed", /no está permitido/i],
      ["language-not-supported", /idioma o acento/i],
    ];

    for (const [code, regex] of expectedCodes) {
      const errors = [];
      const listener = mod.createListener({
        lang: "en-US",
        onError: (err) => errors.push(err),
      });
      await listener.start();
      const rec = FakeSpeechRecognition.latest();
      rec.emitError(code);
      assert.equal(errors.length, 1, `Debe emitir error para ${code}`);
      assert.equal(errors[0].code, code);
      assert.match(errors[0].message, regex);
      assert.equal(listener.getState(), "error");
      listener.destroy();
    }
  } finally {
    restore();
  }
});

await test("destroy() quita listeners, llama a abort() y libera tracks del micrófono sin fugas", async () => {
  let trackStopped = false;
  let audioClosed = false;
  const fakeStream = {
    getTracks: () => [{ stop: () => { trackStopped = true; } }],
  };
  function FakeAudioContext() {
    this.state = "running";
    this.createAnalyser = () => ({
      fftSize: 256,
      getByteTimeDomainData: (arr) => arr.fill(140),
    });
    this.createMediaStreamSource = () => ({
      connect: () => {},
      disconnect: () => {},
    });
    this.close = async () => {
      this.state = "closed";
      audioClosed = true;
    };
  }

  const { mod, restore } = loadWithEnv({
    SpeechRecognition: FakeSpeechRecognition,
    isSecureContext: true,
    MediaRecorder: function FakeMR() {},
    AudioContext: FakeAudioContext,
    navigator: {
      mediaDevices: {
        getUserMedia: async () => fakeStream,
      },
    },
  });
  try {
    const listener = mod.createListener({
      lang: "en-US",
      onVolume: () => {},
    });
    await listener.start();
    const rec = FakeSpeechRecognition.latest();
    assert.ok(rec.listenerCount() > 0, "Debe haber listeners registrados durante la escucha");

    listener.destroy();
    assert.equal(rec.aborted, true, "destroy() debe llamar a abort()");
    assert.equal(rec.listenerCount(), 0, "destroy() debe quitar todos los listeners");
    assert.equal(trackStopped, true, "destroy() debe liberar los tracks de getUserMedia");
    assert.equal(audioClosed, true, "destroy() debe cerrar AudioContext");
  } finally {
    restore();
  }
});

console.log(`\n✅ test-speech-recognition OK (${passed} pruebas).`);
