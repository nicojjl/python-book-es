/**
 * Wrapper del micrófono (Web Speech API SpeechRecognition) para Speaking.
 * Esqueleto base UMD preparado para la implementación completa en el Prompt 2.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(root);
  } else if (typeof define === "function" && define.amd) {
    define([], () => factory(root));
  } else {
    root.ReadBookSpeechRec = factory(root);
  }
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  function getRecognitionCtor() {
    return root.SpeechRecognition || root.webkitSpeechRecognition || null;
  }

  function isSupported() {
    return Boolean(getRecognitionCtor());
  }

  function createRecognizer({ lang = "en-US", onResult, onError, onEnd } = {}) {
    const Ctor = getRecognitionCtor();
    if (!Ctor) {
      return {
        supported: false,
        start() {
          if (typeof onError === "function") {
            onError({ code: "unsupported", message: "El reconocimiento de voz no está disponible en este navegador." });
          }
        },
        stop() {},
      };
    }

    const rec = new Ctor();
    rec.lang = lang;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    let active = false;

    rec.addEventListener("result", (event) => {
      const result = event.results?.[0]?.[0];
      if (typeof onResult === "function") {
        onResult({
          transcript: String(result?.transcript || "").trim(),
          confidence: Number(result?.confidence ?? 0),
        });
      }
    });

    rec.addEventListener("error", (event) => {
      active = false;
      if (typeof onError === "function") {
        onError({ code: event.error || "error", message: "No se pudo capturar audio del micrófono." });
      }
    });

    rec.addEventListener("end", () => {
      active = false;
      if (typeof onEnd === "function") onEnd();
    });

    return {
      supported: true,
      start() {
        if (active) return;
        active = true;
        try {
          rec.start();
        } catch (err) {
          active = false;
          if (typeof onError === "function") onError({ code: "start-failed", message: err?.message || String(err) });
        }
      },
      stop() {
        if (!active) return;
        active = false;
        try {
          rec.stop();
        } catch {
          // noop
        }
      },
    };
  }

  return {
    isSupported,
    createRecognizer,
  };
});
