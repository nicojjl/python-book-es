#!/usr/bin/env node
/**
 * Genera data/search-index.json para búsqueda rápida e insensible a tildes en el cliente.
 * Uso: node tools/build-search-index.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { gzipSync, gunzipSync } from "node:zlib";
import { loadAllBookData } from "./load-book.mjs";
import { readCertamenCatalog } from "./validate-certamenes.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function decodeEntities(str) {
  return String(str || "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&rarr;/g, "→")
    .replace(/&harr;/g, "↔")
    .replace(/&amp;/g, "&");
}

export function extractPlainText(html) {
  const withoutBlocks = String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  return decodeEntities(withoutBlocks).replace(/\s+/g, " ").trim();
}

function indexEntry(id, title, html, metadata = "") {
  const body = extractPlainText(html);
  const text = metadata && body ? `${metadata} ${body}` : metadata || body;
  const bodyStart = metadata && body ? metadata.length + 1 : 0;
  const headings = [];
  const seen = new Set();
  for (const match of html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1\s*>/gi)) {
    const heading = extractPlainText(match[2]);
    if (!heading || seen.has(heading)) continue;
    seen.add(heading);
    const start = text.indexOf(heading, bodyStart);
    if (start >= 0) headings.push([start, heading.length]);
  }
  return [id, title, text, headings];
}

export function buildSearchIndex({ write = true } = {}) {
  const { chapters } = loadAllBookData(ROOT);
  const index = chapters.map((ch) => indexEntry(ch.id, ch.title || "", ch.html || ""));
  for (const exam of readCertamenCatalog()) {
    index.push(indexEntry(`certamen-${exam.moduleId}`, exam.titulo, "", "Preparación y certamen del módulo de Python"));
  }

  for (const [file, courseTitle] of [
    ["lessons.json", "Inglés (A1–C2)"],
    ["listening.json", "Inglés · Listening (A1–C2)"],
    ["speaking.json", "Inglés · Speaking (A1–C2)"],
  ]) {
    const inglesManifestPath = path.join(ROOT, "ingles/data", file);
    if (!fs.existsSync(inglesManifestPath)) continue;
    const im = JSON.parse(fs.readFileSync(inglesManifestPath, "utf8"));
    const addInglesEntry = (entry, moduleTitle, extraMeta = []) => {
      if (!entry || !entry.id || !entry.file) return;
      const fp = path.join(ROOT, entry.file);
      let html = "";
      if (fs.existsSync(fp)) {
        const rawHtml = fs.readFileSync(fp, "utf8");
        const artMatch = rawHtml.match(/<article[^>]*class="lesson-article"[^>]*>([\s\S]*?)<\/article>/i);
        html = artMatch ? artMatch[1] : rawHtml;
      }
      const metaText = [
        moduleTitle,
        entry.shortTitle || "",
        entry.grammar || "",
        entry.strategy || "",
        entry.description || "",
        ...(Array.isArray(entry.vocab) ? entry.vocab : []),
        ...(Array.isArray(entry.keywords) ? entry.keywords : []),
        ...extraMeta,
      ]
        .filter(Boolean)
        .join(" ");
      index.push(indexEntry(entry.id, entry.title || entry.shortTitle || entry.id, html, metaText.replace(/\s+/g, " ").trim()));
    };

    if (im.diagnostic) {
      addInglesEntry(im.diagnostic, courseTitle);
    }
    for (const lvl of Array.isArray(im.levels) ? im.levels : []) {
      for (const unit of Array.isArray(lvl.units) ? lvl.units : []) {
        for (const lesson of Array.isArray(unit.lessons) ? unit.lessons : []) {
          addInglesEntry(lesson, unit.title || lvl.title || courseTitle, [
            lvl.code || "",
            lvl.title || "",
            unit.topic || "",
          ]);
        }
      }
    }
  }

  const outPath = path.join(ROOT, "data/search-index.json");
  // El contenedor JSON conserva la ruta pública y permite descomprimir de forma nativa.
  const raw = JSON.stringify(index);
  // Conserva los bytes publicados si el índice coincide. zlib genera flujos distintos entre versiones.
  let json;
  try {
    const previous = fs.readFileSync(outPath, "utf8");
    const payload = JSON.parse(previous);
    if (payload.version === 1 && gunzipSync(Buffer.from(payload.gzip, "base64")).toString("utf8") === raw) {
      json = previous;
    }
  } catch {
    // La primera compilación y los índices dañados se reconstruyen.
  }
  json ??= JSON.stringify({ version: 1, gzip: gzipSync(raw, { level: 9 }).toString("base64") }) + "\n";
  if (write) {
    fs.writeFileSync(outPath, json, "utf8");
  }
  return { index, outPath, bytes: Buffer.byteLength(json, "utf8") };
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const res = buildSearchIndex({ write: true });
  console.log(
    `✅ data/search-index.json generado: ${res.index.length} capítulos (${(res.bytes / 1024).toFixed(1)} KB).`
  );
}
