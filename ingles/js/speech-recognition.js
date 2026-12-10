/**
 * Wrapper del micrófono (Web Speech API SpeechRecognition + medidor AnalyserNode) para Speaking.
 * Módulo UMD sin dependencias externas.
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

  const PRIVACY_NOTICE = "Tu navegador puede enviar el audio a su proveedor de reconocimiento";
  const MAX_AUTO_RESTARTS = 3;
  const MAX_ALTERNATIVES = 5;

  const ERROR_MESSAGES = Object.freeze({
    "not-allowed":
      "Permiso del micrófono denegado. Haz clic en el icono del candado o micrófono en la barra de direcciones, permite el acceso y recarga la página.",
    "no-speech":
      "No se detectó voz. Acércate al micrófono, habla con claridad e inténtalo de nuevo.",
    "audio-capture":
      "No se encontró ningún micrófono disponible. Conecta un micrófono o revisa la configuración de entrada de audio.",
    "network":
      "Error de red al reconocer la voz. Chrome necesita conexión a internet para reconocer el audio; revisa tu conexión e inténtalo de nuevo.",
    "aborted":
      "La escucha se detuvo antes de completarse. Pulsa grabar para intentarlo de nuevo.",
    "service-not-allowed":
      "El servicio de reconocimiento de voz no está permitido en este navegador o contexto. Revisa los permisos del sitio o usa otro navegador compatible.",
    "language-not-supported":
      "El idioma o acento seleccionado no es compatible en este navegador. Prueba con otro acento (por ejemplo, en-US) o escribe tu respuesta.",
  });

  const activeListeners = new Set();
  let privacyNoticeShown = false;

  function getRecognitionCtor() {
    return root.SpeechRecognition || root.webkitSpeechRecognition || null;
  }

  function isSecureOrigin() {
    if (typeof root.isSecureContext === "boolean") {
      return root.isSecureContext;
    }
    const loc = root.location;
    if (!loc) return false;
    const proto = String(loc.protocol || "").toLowerCase();
    const host = String(loc.hostname || "").toLowerCase();
    return proto === "https:" || host === "localhost" || host === "127.0.0.1" || host === "[::1]";
  }

  function capabilities() {
    const recognition = Boolean(getRecognitionCtor());
    const secureContext = isSecureOrigin();
    const mediaRecorder = Boolean(root.MediaRecorder);

    let message = "";
    if (!secureContext) {
      message = "Se requiere HTTPS o localhost obligatorio para usar el micrófono en el navegador.";
    } else if (!recognition) {
      message = "Tu navegador no soporta reconocimiento de voz (SpeechRecognition). Usa Chrome/Edge o escribe tu respuesta.";
    } else if (!mediaRecorder) {
      message = "Tu navegador no soporta MediaRecorder; el reconocimiento puede funcionar sin funciones avanzadas de audio.";
    }

    return {
      recognition,
      secureContext,
      mediaRecorder,
      supported: recognition && secureContext,
      message,
    };
  }

  function isSupported() {
    return capabilities().supported;
  }

  function translateError(code) {
    const key = String(code || "").trim().toLowerCase();
    if (ERROR_MESSAGES[key]) {
      return { code: key, message: ERROR_MESSAGES[key] };
    }
    return {
      code: key || "unknown",
      message: `Ocurrió un error con el reconocimiento de voz (${key || "desconocido"}). Inténtalo de nuevo o escribe tu respuesta.`,
    };
  }

  function mapAlternatives(result) {
    if (!result || typeof result.length !== "number") return [];
    const list = [];
    const limit = Math.min(result.length, MAX_ALTERNATIVES);
    for (let i = 0; i < limit; i += 1) {
      const alt = result[i];
      const text = String(alt?.transcript || "").trim();
      const confidence = Number.isFinite(Number(alt?.confidence)) ? Number(alt.confidence) : 0;
      if (text) {
        list.push({ text, confidence });
      }
    }
    return list;
  }

  function createListener(options = {}) {
    const {
      lang = "en-US",
      onInterim,
      onFinal,
      onState,
      onError,
      onVolume,
      onPrivacyNotice,
    } = options;

    let state = "idle";
    let destroyed = false;
    let userStopped = false;
    let hadError = false;
    let restartCount = 0;
    let rec = null;
    let recAbort = null;
    let committedParts = [];
    let lastFinalIndex = -1;
    let lastCommittedSegment = "";

    // Recursos del medidor visual de volumen (nunca se graba ni almacena audio)
    let mediaStream = null;
    let audioCtx = null;
    let analyser = null;
    let sourceNode = null;
    let volumeTimer = null;
    let startSessionId = 0;

    function setState(nextState) {
      if (state === nextState) return;
      state = nextState;
      if (typeof onState === "function") {
        onState(nextState);
      }
    }

    function emitError(code, customMessage) {
      const translated = translateError(code);
      const payload = {
        code: translated.code,
        message: customMessage || translated.message,
      };
      setState("error");
      if (typeof onError === "function") {
        onError(payload);
      }
      return payload;
    }

    function stopVolumeMonitor() {
      if (volumeTimer !== null) {
        if (typeof root.cancelAnimationFrame === "function" && volumeTimer.raf) {
          root.cancelAnimationFrame(volumeTimer.id);
        } else {
          clearInterval(volumeTimer.id);
        }
        volumeTimer = null;
      }
      if (sourceNode) {
        try {
          sourceNode.disconnect();
        } catch {
          // noop
        }
        sourceNode = null;
      }
      analyser = null;
      if (audioCtx) {
        try {
          if (typeof audioCtx.close === "function" && audioCtx.state !== "closed") {
            const p = audioCtx.close();
            if (p && typeof p.catch === "function") p.catch(() => {});
          }
        } catch {
          // noop
        }
        audioCtx = null;
      }
      if (mediaStream) {
        try {
          const tracks = typeof mediaStream.getTracks === "function" ? mediaStream.getTracks() : [];
          for (const track of tracks) {
            if (typeof track.stop === "function") track.stop();
          }
        } catch {
          // noop
        }
        mediaStream = null;
      }
      if (typeof onVolume === "function") {
        onVolume(0);
      }
    }

    async function startVolumeMonitor(sessionId) {
      const mediaDevices = root.navigator?.mediaDevices;
      const AudioCtx = root.AudioContext || root.webkitAudioContext;
      if (!mediaDevices || typeof mediaDevices.getUserMedia !== "function") {
        return true;
      }

      let stream = null;
      try {
        stream = await mediaDevices.getUserMedia({ audio: true });
      } catch (err) {
        const errName = String(err?.name || "");
        if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
          emitError("not-allowed");
        } else if (errName === "NotFoundError" || errName === "DevicesNotFoundError") {
          emitError("audio-capture");
        } else {
          emitError("audio-capture", err?.message);
        }
        return false;
      }

      if (destroyed || userStopped || sessionId !== startSessionId) {
        const tracks = typeof stream.getTracks === "function" ? stream.getTracks() : [];
        for (const track of tracks) {
          if (typeof track.stop === "function") track.stop();
        }
        return false;
      }

      mediaStream = stream;
      if (AudioCtx && typeof onVolume === "function") {
        try {
          audioCtx = new AudioCtx();
          analyser = audioCtx.createAnalyser();
          analyser.fftSize = 256;
          sourceNode = audioCtx.createMediaStreamSource(stream);
          sourceNode.connect(analyser);

          const data = new Uint8Array(analyser.fftSize);
          const sample = () => {
            if (!analyser || destroyed || userStopped) return;
            analyser.getByteTimeDomainData(data);
            let sumSq = 0;
            for (let i = 0; i < data.length; i += 1) {
              const norm = (data[i] - 128) / 128;
              sumSq += norm * norm;
            }
            const rms = Math.sqrt(sumSq / data.length);
            const level = Math.min(1, Math.max(0, rms * 2.5));
            onVolume(level);
          };

          if (typeof root.requestAnimationFrame === "function") {
            const loop = () => {
              if (!analyser || destroyed || userStopped) return;
              sample();
              volumeTimer = { raf: true, id: root.requestAnimationFrame(loop) };
            };
            volumeTimer = { raf: true, id: root.requestAnimationFrame(loop) };
          } else {
            volumeTimer = { raf: false, id: setInterval(sample, 60) };
          }
        } catch {
          // Si AudioContext falla, no bloqueamos el reconocimiento
        }
      }
      return true;
    }

    function detachRecognition() {
      if (recAbort) {
        recAbort.abort();
        recAbort = null;
      }
      rec = null;
    }

    function spawnRecognitionInstance() {
      const Ctor = getRecognitionCtor();
      if (!Ctor) return false;

      detachRecognition();
      lastFinalIndex = -1;

      const instance = new Ctor();
      instance.lang = lang;
      instance.continuous = true;
      instance.interimResults = true;
      instance.maxAlternatives = MAX_ALTERNATIVES;

      const controller = new AbortController();
      const { signal } = controller;
      rec = instance;
      recAbort = controller;

      const bind = (evtName, handler) => {
        if (typeof instance.addEventListener === "function") {
          instance.addEventListener(evtName, handler, { signal });
        } else {
          instance[`on${evtName}`] = handler;
        }
      };

      bind("start", () => {
        if (destroyed || instance !== rec) return;
        setState("listening");
      });

      bind("result", (event) => {
        if (destroyed || instance !== rec) return;
        const results = event?.results;
        if (!results || typeof results.length !== "number") return;

        const startIdx = Math.max(0, Number(event.resultIndex) || 0);
        let interimText = "";
        let interimAlts = [];

        for (let i = startIdx; i < results.length; i += 1) {
          const res = results[i];
          if (!res) continue;
          const alts = mapAlternatives(res);
          const primaryText = alts[0]?.text || String(res[0]?.transcript || "").trim();

          if (res.isFinal) {
            if (i <= lastFinalIndex) continue;
            lastFinalIndex = i;
            if (!primaryText) continue;

            // Evita duplicar exactamente el último segmento si Chrome reemite tras un reinicio
            if (primaryText === lastCommittedSegment && restartCount > 0 && committedParts.length > 0 && i === 0) {
              continue;
            }

            committedParts.push(primaryText);
            lastCommittedSegment = primaryText;
            const fullTranscript = committedParts.join(" ").trim();
            if (typeof onFinal === "function") {
              onFinal({
                transcript: fullTranscript,
                alternatives: alts,
                isFinal: true,
              });
            }
          } else if (primaryText) {
            interimText = interimText ? `${interimText} ${primaryText}` : primaryText;
            interimAlts = alts;
          }
        }

        if (interimText && typeof onInterim === "function") {
          const combined = [...committedParts, interimText].join(" ").trim();
          onInterim({
            transcript: combined,
            alternatives: interimAlts,
            isFinal: false,
          });
        }
      });

      bind("error", (event) => {
        if (destroyed || instance !== rec) return;
        hadError = true;
        stopVolumeMonitor();
        detachRecognition();
        emitError(event?.error || "unknown", event?.message);
      });

      bind("end", () => {
        if (destroyed || instance !== rec) return;
        detachRecognition();

        if (hadError) {
          stopVolumeMonitor();
          return;
        }

        if (!userStopped && restartCount < MAX_AUTO_RESTARTS) {
          restartCount += 1;
          if (spawnRecognitionInstance()) {
            return;
          }
        }

        stopVolumeMonitor();
        setState("done");
      });

      try {
        instance.start();
        return true;
      } catch (err) {
        hadError = true;
        stopVolumeMonitor();
        detachRecognition();
        emitError("aborted", err?.message || String(err));
        return false;
      }
    }

    const listener = {
      getState() {
        return state;
      },

      async start() {
        if (destroyed) return false;
        const caps = capabilities();
        if (!caps.secureContext) {
          emitError("service-not-allowed", caps.message);
          return false;
        }
        if (!caps.recognition) {
          emitError("service-not-allowed", caps.message);
          return false;
        }

        if (state === "requesting-permission" || state === "listening") {
          return true;
        }

        const mySession = ++startSessionId;
        userStopped = false;
        hadError = false;
        restartCount = 0;
        committedParts = [];
        lastFinalIndex = -1;
        lastCommittedSegment = "";

        setState("requesting-permission");
        if (!privacyNoticeShown) {
          privacyNoticeShown = true;
          if (typeof onPrivacyNotice === "function") {
            onPrivacyNotice(PRIVACY_NOTICE);
          }
        }

        const micOk = await startVolumeMonitor(mySession);
        if (!micOk || destroyed || userStopped || mySession !== startSessionId) {
          return false;
        }

        return spawnRecognitionInstance();
      },

      stop() {
        if (destroyed) return;
        userStopped = true;
        startSessionId += 1;
        stopVolumeMonitor();
        if (!rec) {
          if (state === "requesting-permission" || state === "listening" || state === "processing") {
            setState("done");
          }
          return;
        }
        setState("processing");
        try {
          rec.stop();
        } catch {
          detachRecognition();
          setState("done");
        }
      },

      abort() {
        if (destroyed) return;
        userStopped = true;
        startSessionId += 1;
        stopVolumeMonitor();
        const currentRec = rec;
        detachRecognition();
        if (currentRec && typeof currentRec.abort === "function") {
          try {
            currentRec.abort();
          } catch {
            // noop
          }
        }
        if (state !== "idle") {
          setState("done");
        }
      },

      destroy() {
        if (destroyed) return;
        userStopped = true;
        startSessionId += 1;
        stopVolumeMonitor();
        const currentRec = rec;
        detachRecognition();
        if (currentRec && typeof currentRec.abort === "function") {
          try {
            currentRec.abort();
          } catch {
            // noop
          }
        }
        destroyed = true;
        activeListeners.delete(listener);
        state = "idle";
      },
    };

    activeListeners.add(listener);
    return listener;
  }

  function stopAll() {
    for (const listener of Array.from(activeListeners)) {
      listener.destroy();
    }
  }

  // Alias de compatibilidad para integraciones previas
  function createRecognizer({ lang = "en-US", onResult, onError, onEnd } = {}) {
    let latestTranscript = "";
    const listener = createListener({
      lang,
      onInterim: ({ transcript }) => {
        latestTranscript = transcript;
      },
      onFinal: ({ transcript, alternatives }) => {
        latestTranscript = transcript;
        if (typeof onResult === "function") {
          onResult({
            transcript,
            confidence: alternatives[0]?.confidence ?? 0,
            alternatives,
          });
        }
      },
      onError,
      onState: (nextState) => {
        if ((nextState === "done" || nextState === "error") && typeof onEnd === "function") {
          onEnd(latestTranscript);
        }
      },
    });
    return {
      supported: isSupported(),
      start: () => listener.start(),
      stop: () => listener.stop(),
      abort: () => listener.abort(),
      destroy: () => listener.destroy(),
    };
  }

  return {
    PRIVACY_NOTICE,
    MAX_AUTO_RESTARTS,
    capabilities,
    isSupported,
    translateError,
    mapAlternatives,
    createListener,
    createRecognizer,
    stopAll,
  };
});
