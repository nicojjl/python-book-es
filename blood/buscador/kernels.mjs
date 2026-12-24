const MAX_QUERY = 256;

export function createSearchKernel(instance, index) {
  const { memory, blood_alloc, rank_matches } = instance.exports;
  instance.exports.__wasm_call_ctors?.();
  const chunks = [];
  const fields = [];
  let characters = 0;
  function append(entry, rank, value) {
    chunks.push(value);
    fields.push(entry, rank, characters, characters + value.length);
    characters += value.length;
  }
  for (const [entry, row] of index.entries()) {
    append(entry, 0, row.titleKey);
    for (const heading of row.headingKeys) append(entry, 1, heading);
    append(entry, 2, row.bodyKey);
  }
  const textBytes = Math.ceil(characters / 2) * 4;
  const fieldBytes = fields.length * 4;
  const queryBytes = MAX_QUERY * 2;
  const rankBytes = index.length * 4;
  const size = textBytes + fieldBytes + queryBytes + rankBytes + 256 * 4;
  const base = blood_alloc(size, 16) >>> 0;
  if (!base) throw new Error("No se pudo preparar el índice Blood");
  const fieldOffset = base + textBytes;
  const queryOffset = fieldOffset + fieldBytes;
  const rankOffset = queryOffset + queryBytes;
  const shiftOffset = rankOffset + rankBytes;
  const text = new Uint16Array(memory.buffer, base, characters);
  let cursor = 0;
  for (const chunk of chunks) {
    for (let i = 0; i < chunk.length; i++) text[cursor++] = chunk.charCodeAt(i);
  }
  new Uint32Array(memory.buffer, fieldOffset, fields.length).set(fields);
  return (query) => {
    if (!query || query.length > MAX_QUERY) return null;
    const needle = new Uint16Array(memory.buffer, queryOffset, query.length);
    for (let i = 0; i < query.length; i++) needle[i] = query.charCodeAt(i);
    const result = rank_matches(base, characters, fieldOffset, fields.length, queryOffset, query.length,
      rankOffset, index.length, shiftOffset, 256);
    if (result !== 1) return null;
    return new Uint32Array(memory.buffer, rankOffset, index.length);
  };
}
