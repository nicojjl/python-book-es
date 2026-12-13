#!/usr/bin/env node
/**
 * Extrae el texto visible normalizado (sin scripts ni estilos) de cada HTML en
 * la raíz, `content/` e `ingles/`, calcula su SHA-256 y lo guarda/verifica en
 * `tools/fixtures/visible-text.json`.
 *
 * Uso:
 *   node tools/snapshot-visible.mjs           # Verifica contra la línea base
 *   node tools/snapshot-visible.mjs --update  # Genera/actualiza la línea base
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FIXTURE_PATH = path.join(ROOT, "tools/fixtures/visible-text.json");
const UPDATE = process.argv.includes("--update") || process.argv.includes("--write");

function collectHtmlFiles() {
  const files = [];

  for (const entry of fs.readdirSync(ROOT, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(entry.name);
    }
  }

  function walk(dirRel) {
    const abs = path.join(ROOT, dirRel);
    if (!fs.existsSync(abs)) return;
    for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
      const rel = `${dirRel}/${entry.name}`;
      if (entry.isDirectory()) {
        walk(rel);
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        files.push(rel);
      }
    }
  }

  walk("content");
  walk("ingles");

  files.sort((a, b) => a.localeCompare(b, "en"));
  return files;
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)));
}

export function extractVisibleText(html) {
  const withoutScriptsAndStyles = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");
  const withoutTags = withoutScriptsAndStyles.replace(/<[^>]+>/g, " ");
  return decodeEntities(withoutTags).replace(/\s+/g, " ").trim();
}

function computeSnapshot() {
  const htmlFiles = collectHtmlFiles();
  const files = {};
  for (const rel of htmlFiles) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const visible = extractVisibleText(html);
    const sha256 = crypto.createHash("sha256").update(visible, "utf8").digest("hex");
    files[rel] = { sha256, length: visible.length };
  }
  return {
    schemaVersion: 1,
    totalFiles: htmlFiles.length,
    files,
  };
}

const current = computeSnapshot();

if (UPDATE) {
  fs.mkdirSync(path.dirname(FIXTURE_PATH), { recursive: true });
  fs.writeFileSync(FIXTURE_PATH, JSON.stringify(current, null, 2) + "\n", "utf8");
  console.log(
    `✅ snapshot-visible: línea base guardada (${current.totalFiles} páginas HTML) en tools/fixtures/visible-text.json`
  );
  process.exit(0);
}

if (!fs.existsSync(FIXTURE_PATH)) {
  console.error("❌ Falta tools/fixtures/visible-text.json. Ejecuta con --update para crearlo.");
  process.exit(1);
}

const baseline = JSON.parse(fs.readFileSync(FIXTURE_PATH, "utf8"));
const baseFiles = baseline.files || {};
const currFiles = current.files;

const added = Object.keys(currFiles).filter((k) => !(k in baseFiles));
const removed = Object.keys(baseFiles).filter((k) => !(k in currFiles));
const changed = Object.keys(currFiles).filter(
  (k) => k in baseFiles && baseFiles[k].sha256 !== currFiles[k].sha256
);

if (added.length || removed.length || changed.length) {
  console.error("❌ Cambios detectados en el texto visible normalizado:");
  if (added.length) console.error(`  + Añadidas (${added.length}): ${added.slice(0, 10).join(", ")}`);
  if (removed.length) console.error(`  - Eliminadas (${removed.length}): ${removed.slice(0, 10).join(", ")}`);
  if (changed.length) console.error(`  ~ Modificadas (${changed.length}): ${changed.slice(0, 15).join(", ")}`);
  process.exit(1);
}

console.log(`✅ snapshot-visible OK (${current.totalFiles} páginas HTML sin cambios en texto visible).`);
