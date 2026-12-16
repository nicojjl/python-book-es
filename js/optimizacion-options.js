(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  function attemptSeed(key, restart = false) {
    const storage = PyBook.storage;
    const storageKey = storage.KEYS.OPT_OPTION_ATTEMPTS.key;
    const attempts = storage.get(storageKey, {}) || {};
    if (!restart && Number.isInteger(attempts[key])) return attempts[key];
    const seed = restart && Number.isInteger(attempts[key]) ? (attempts[key] + 0x9e3779b9) >>> 0 : newSeed();
    storage.set(storageKey, { ...attempts, [key]: seed });
    return seed;
  }

  function newSeed() {
    return window.crypto?.getRandomValues(new Uint32Array(1))[0] ?? Math.floor(Math.random() * 2 ** 32);
  }

  function shuffled(items, seed) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed + 0x6d2b79f5) | 0;
      let bits = Math.imul(seed ^ (seed >>> 15), seed | 1);
      bits ^= bits + Math.imul(bits ^ (bits >>> 7), bits | 61);
      const j = Math.floor(((bits ^ (bits >>> 14)) >>> 0) / 2 ** 32 * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function ordered(questions, seed, isCorrect) {
    // Cada control de cuatro ítems cubre las cuatro posiciones, en orden aleatorio.
    const positions = shuffled([0, 1, 2, 3], seed);
    return new Map(questions.map((q, index) => {
      const options = q.opciones || [];
      const salt = [...q.id].reduce((hash, char) => Math.imul(hash ^ char.charCodeAt(0), 16777619), 2166136261);
      const correct = options.find(isCorrect);
      const mixed = shuffled(options.filter((option) => option !== correct), seed ^ salt);
      if (correct) {
        const position = options.length === 4 ? positions[index % 4] : shuffled(options.map((_, i) => i), seed ^ salt)[0];
        mixed.splice(position, 0, correct);
      }
      return [q.id, mixed];
    }));
  }

  PyBook.optOptions = { attemptSeed, ordered };
})();
