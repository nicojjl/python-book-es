/**
 * Doble de prueba (fixture) de Web Speech API SpeechRecognition para pruebas en Node.
 */
export class FakeSpeechRecognition {
  static instances = [];

  static reset() {
    FakeSpeechRecognition.instances = [];
  }

  static latest() {
    return FakeSpeechRecognition.instances[FakeSpeechRecognition.instances.length - 1] || null;
  }

  constructor() {
    this.lang = "";
    this.continuous = false;
    this.interimResults = false;
    this.maxAlternatives = 1;
    this.started = false;
    this.stopped = false;
    this.aborted = false;
    this._listeners = new Map();
    FakeSpeechRecognition.instances.push(this);
  }

  addEventListener(type, handler, options) {
    if (!this._listeners.has(type)) this._listeners.set(type, new Set());
    this._listeners.get(type).add(handler);
    if (options && options.signal) {
      if (options.signal.aborted) {
        this._listeners.get(type).delete(handler);
        return;
      }
      options.signal.addEventListener(
        "abort",
        () => {
          this.removeEventListener(type, handler);
        },
        { once: true }
      );
    }
  }

  removeEventListener(type, handler) {
    this._listeners.get(type)?.delete(handler);
  }

  listenerCount(type) {
    if (type) return this._listeners.get(type)?.size || 0;
    let total = 0;
    for (const set of this._listeners.values()) total += set.size;
    return total;
  }

  emit(type, event = {}) {
    const set = this._listeners.get(type);
    if (!set) return;
    for (const handler of Array.from(set)) {
      handler(event);
    }
  }

  start() {
    this.started = true;
    this.emit("start", {});
  }

  stop() {
    this.stopped = true;
    this.emit("end", {});
  }

  abort() {
    this.aborted = true;
    this.emit("end", {});
  }

  emitResult(items, resultIndex = 0) {
    const results = items.map((item) => {
      const alts = Array.isArray(item.alternatives)
        ? item.alternatives
        : [{ transcript: item.transcript || "", confidence: item.confidence ?? 0.9 }];
      const resObj = { isFinal: Boolean(item.isFinal), length: alts.length };
      alts.forEach((alt, idx) => {
        resObj[idx] = { transcript: alt.transcript, confidence: alt.confidence };
      });
      return resObj;
    });
    this.emit("result", { resultIndex, results });
  }

  emitError(error, message = "") {
    this.emit("error", { error, message });
    this.emit("end", {});
  }

  emitSilenceEnd() {
    this.emit("end", {});
  }
}
