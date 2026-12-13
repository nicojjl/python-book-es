#!/usr/bin/env node
/**
 * Calcula hashes de contenido (8 caracteres SHA-256) para cache busting automático
 * en data/manifest.js (assetHashes) e index.html (?v=...).
 * Idempotente: ejecutarlo dos veces seguidas produce exactamente los mismos archivos.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function shortHash(filePath) {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash("sha256").update(buf).digest("hex").slice(0, 8);
}

export function getLazyAssetList(manifest) {
  const set = new Set();
  for (const mod of manifest.modules || []) {
    for (const f of mod.files || []) set.add(f);
    if (mod.exerciseFile) set.add(mod.exerciseFile);
    if (mod.solutionFile) set.add(mod.solutionFile);
  }
  if (manifest.extraExerciseFile) set.add(manifest.extraExerciseFile);
  for (const wf of Object.values(manifest.widgetFiles || {})) set.add(wf);
  for (const extra of [
    "css/pomodoro.css",
    "js/pomodoro/logic.js",
    "js/pomodoro/ui.js",
    "js/certamen-access.js",
    "js/certamen-session.js",
    "js/certamen-grade.js",
    "js/certamen-route.js",
    "js/ingles-route.js",
    "js/eval.js",
    "js/backup.js",
    "js/glossary.js",
    "js/competencies.js",
    "js/widgets/core.js",
    "js/algo-sorter-logic.js",
    "js/highlighter.js",
    "js/hints-logic.js",
    "js/judge.js",
    "js/pyodide.js",
  ]) {
    if (fs.existsSync(path.join(ROOT, extra))) set.add(extra);
  }
  if (fs.existsSync(path.join(ROOT, "data/search-index.json"))) {
    set.add("data/search-index.json");
    set.add("js/search.worker.mjs");
  }
  const animDir = path.join(ROOT, "data/anim");
  if (fs.existsSync(animDir)) {
    for (const file of fs.readdirSync(animDir).filter((name) => name.endsWith(".json"))) {
      set.add(`data/anim/${file}`);
    }
  }
  return [...set].sort();
}

export function stampAll({ write = true } = {}) {
  const manifestPath = path.join(ROOT, "data/manifest.js");
  const sb = { window: {} };
  sb.window = sb;
  vm.runInNewContext(fs.readFileSync(manifestPath, "utf8"), sb);
  const manifest = JSON.parse(JSON.stringify(sb.BOOK_MANIFEST));

  const assetHashes = {};
  for (const rel of getLazyAssetList(manifest)) {
    const fp = path.join(ROOT, rel);
    if (fs.existsSync(fp)) {
      assetHashes[rel] = shortHash(fp);
    }
  }
  manifest.assetHashes = assetHashes;

  const manifestOut = `window.BOOK_MANIFEST = ${JSON.stringify(manifest, null, 2)};\n`;
  if (write) {
    fs.writeFileSync(manifestPath, manifestOut, "utf8");
  }

  const indexPath = path.join(ROOT, "index.html");
  let html = fs.readFileSync(indexPath, "utf8");

  const stampAttr = (full, prefix, rawRef, suffix) => {
    if (/^(https?:)?\/\/|^data:/i.test(rawRef)) return full;
    const rel = rawRef.split("?")[0];
    const fp = path.join(ROOT, rel);
    if (!fs.existsSync(fp)) return full;
    const h = rel === "data/manifest.js" && !write
      ? crypto.createHash("sha256").update(manifestOut, "utf8").digest("hex").slice(0, 8)
      : shortHash(fp);
    return `${prefix}${rel}?v=${h}${suffix}`;
  };

  html = html.replace(/(<link\b[^>]*\bhref=")([^"]+)("[^>]*>)/gi, stampAttr);
  html = html.replace(/(<script\b[^>]*\bsrc=")([^"]+)("[^>]*>)/gi, stampAttr);

  if (write) {
    fs.writeFileSync(indexPath, html, "utf8");
  }

  return { manifestOut, html, assetCount: Object.keys(assetHashes).length };
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const res = stampAll({ write: true });
  console.log(`✅ stamp OK (index.html y ${res.assetCount} recursos en data/manifest.js actualizados).`);
}
