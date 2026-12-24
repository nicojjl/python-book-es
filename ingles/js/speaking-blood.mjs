const MAX_LENGTH = 256;
const BUFFER_BYTES = MAX_LENGTH * 4 + (MAX_LENGTH + 1) * 4;

export function createSpeakingKernel(instance) {
  const { memory, blood_alloc, edit_distance } = instance.exports;
  instance.exports.__wasm_call_ctors?.();
  const base = blood_alloc(BUFFER_BYTES, 16) >>> 0;
  if (!base) throw new Error("No se pudo reservar memoria para Speaking");
  const bOffset = base + MAX_LENGTH * 2;
  const rowOffset = bOffset + MAX_LENGTH * 2;
  return (a, b) => {
    if (typeof a !== "string" || typeof b !== "string" || a.length > MAX_LENGTH || b.length > MAX_LENGTH) return null;
    const first = new Uint16Array(memory.buffer, base, a.length);
    const second = new Uint16Array(memory.buffer, bOffset, b.length);
    for (let i = 0; i < a.length; i++) first[i] = a.charCodeAt(i);
    for (let i = 0; i < b.length; i++) second[i] = b.charCodeAt(i);
    const distance = edit_distance(base, a.length, bOffset, b.length, rowOffset, b.length + 1) >>> 0;
    return distance <= Math.max(a.length, b.length) ? distance : null;
  };
}
