#!/usr/bin/env node
/**
 * Genera data/search-index.json para búsqueda rápida e insensible a tildes en el cliente.
 * Uso: node tools/build-search-index.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { loadAllBookData } from "./load-book.mjs";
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

export function buildSearchIndex({ write = true } = {}) {
  const { chapters } = loadAllBookData(ROOT);
  const index = chapters.map((ch) => ({
    id: ch.id,
    title: ch.title || "",
    moduleTitle: ch.moduleTitle || "",
    text: extractPlainText(ch.html || ""),
  }));

  const outPath = path.join(ROOT, "data/search-index.json");
  const json = JSON.stringify(index) + "\n";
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
