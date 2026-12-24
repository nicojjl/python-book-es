export function createAnkiKernel(instance) {
  const { memory, blood_alloc, blood_free, pick_next } = instance.exports;
  instance.exports.__wasm_call_ctors?.();
  let capacity = 0;
  let base = 0;
  return (cards, statesMap, now, reviewAllowed, newAllowed) => {
    if (!Array.isArray(cards) || cards.length > 100000 || !Number.isFinite(now)) return undefined;
    if (!cards.length) return -1;
    if (cards.length > capacity) {
      const next = Math.max(256, cards.length * 2);
      const pointer = blood_alloc(next * 16, 16) >>> 0;
      if (!pointer) return undefined;
      if (base) blood_free(base, capacity * 16);
      base = pointer;
      capacity = next;
    }
    const input = new Float64Array(memory.buffer, base, cards.length * 2);
    for (let i = 0; i < cards.length; i++) {
      const state = statesMap.get(cards[i].id);
      const kind = state?.state || (state ? "" : "new");
      const bucket = kind === "learning" || kind === "relearning" ? 0
        : kind === "review" ? 1 : kind === "new" ? 2 : 3;
      const due = Number(state?.due) || 0;
      if (bucket < 2 && (!Number.isFinite(due) || (state.due && Number.isNaN(Number(state.due))))) return undefined;
      input[i * 2] = bucket;
      input[i * 2 + 1] = due;
    }
    const selected = pick_next(base, cards.length * 2, now, Number(reviewAllowed), Number(newAllowed));
    return selected >= -1 && selected < cards.length ? selected : undefined;
  };
}
