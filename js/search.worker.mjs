const LIMIT = 20;

export function normalizeSearchText(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function prepareSearchIndex(rows) {
  return rows.map(([id, title, text, ranges]) => ({
    id,
    title,
    text,
    titleKey: normalizeSearchText(title),
    bodyKey: normalizeSearchText(text),
    headingKeys: ranges.map(([start, length]) => normalizeSearchText(text.slice(start, start + length))),
  }));
}

function makeSnippet(text, bodyKey, query) {
  // El índice conserva el original para que los fragmentos mantengan tildes y mayúsculas.
  const offset = bodyKey.indexOf(query);
  if (offset < 0) return text.slice(0, 115) + (text.length > 115 ? "..." : "");
  // Volver al texto original solamente cuando la normalización cambia sus posiciones.
  let start = offset;
  let end = offset + query.length;
  if (text.length !== bodyKey.length) {
    let original = 0;
    let normalized = 0;
    for (const char of text) {
      const next = normalized + normalizeSearchText(char).length;
      if (normalized <= offset && next > offset) start = original;
      original += char.length;
      normalized = next;
      if (normalized >= offset + query.length) {
        end = original;
        break;
      }
    }
  }
  const left = Math.max(0, start - 45);
  const right = Math.min(text.length, end + 85);
  return (left ? "..." : "") + text.slice(left, right) + (right < text.length ? "..." : "");
}

export function searchIndex(index, rawQuery, limit = LIMIT) {
  const query = normalizeSearchText(rawQuery.trim());
  if (!query) return { query, total: 0, matches: [] };
  const buckets = [[], [], []];
  let total = 0;
  for (const entry of index) {
    const rank = entry.titleKey.includes(query) ? 0
      : entry.headingKeys.some((heading) => heading.includes(query)) ? 1
      : entry.bodyKey.includes(query) ? 2 : -1;
    if (rank < 0) continue;
    total++;
    if (buckets[rank].length < limit) buckets[rank].push(entry);
  }
  return {
    query,
    total,
    matches: buckets.flat().slice(0, limit).map(({ id, title, text, bodyKey }) => ({
      id, title, snippet: makeSnippet(text, bodyKey, query),
    })),
  };
}

async function loadIndex(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { version, gzip } = await response.json();
  if (version !== 1 || typeof gzip !== "string") throw new Error("Formato de índice no compatible");
  const binary = atob(gzip);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return prepareSearchIndex(await new Response(stream).json());
}

if (typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope) {
  let indexPromise;
  let latest = 0;
  self.addEventListener("message", async ({ data }) => {
    if (data.type === "cancel") {
      latest = data.id;
      return;
    }
    if (data.type === "query") latest = data.id;
    indexPromise ||= loadIndex(data.url).catch((error) => {
      indexPromise = null;
      throw error;
    });
    try {
      const index = await indexPromise;
      if (data.type === "load") {
        self.postMessage({ type: "ready" });
      } else if (data.id === latest) {
        self.postMessage({ type: "results", id: data.id, ...searchIndex(index, data.query) });
      }
    } catch {
      if (data.type === "load" || data.id === latest) self.postMessage({ type: "error", id: data.id });
    }
  });
}
