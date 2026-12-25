#!/usr/bin/env node
/**
 * Compila content/<moduleId>/<chapterId>.html hacia los archivos data/*.js.
 * Uso:
 *   node tools/build-content.mjs          # actualiza data/*.js desde content/*.html
 *   node tools/build-content.mjs --check  # falla si data/*.js difiere de content/*.html
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loadAllBookData } from "./load-book.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHECK_ONLY = process.argv.includes("--check");
const HEADER = "/* ARCHIVO GENERADO POR tools/build-content.mjs — NO EDITAR HTML A MANO; edita content/*.html */\n";

if (CHECK_ONLY) {
  const { chapters } = loadAllBookData(ROOT);
  let checked = 0;
  for (const ch of chapters) {
    const fp = path.join(ROOT, "content", ch.moduleId || "misc", `${ch.id}.html`);
    assert.ok(fs.existsSync(fp), `Falta archivo fuente HTML: ${path.relative(ROOT, fp)}`);
    const srcHtml = fs.readFileSync(fp, "utf8");
    assert.equal(
      ch.html,
      srcHtml,
      `Desincronización entre ${path.relative(ROOT, fp)} y data/*.js. Ejecuta 'npm run build:content'.`
    );
    checked++;
  }
  console.log(`✅ test:content OK (${checked} lecciones sincronizadas entre content/*.html y data/*.js).`);
  process.exit(0);
}

const { chapters } = loadAllBookData(ROOT);
const htmlByChapterId = new Map();
for (const ch of chapters) {
  const fp = path.join(ROOT, "content", ch.moduleId || "misc", `${ch.id}.html`);
  if (fs.existsSync(fp)) {
    // Mantén la representación generada igual en Windows y Linux.
    htmlByChapterId.set(ch.id, fs.readFileSync(fp, "utf8").replace(/\r\n/g, "\n"));
  }
}

function scanStringLiteralEnd(src, startIdx) {
  const quote = src[startIdx];
  let i = startIdx + 1;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === "\\") {
      i += 2;
      continue;
    }
    if (c === quote) {
      return i + 1;
    }
    i++;
  }
  return n;
}

const dataFiles = fs
  .readdirSync(path.join(ROOT, "data"))
  .filter((f) => f.endsWith(".js") && (f === "intro.js" || f.startsWith("mod")))
  .sort();

let updatedFiles = 0;
let replacedChapters = 0;

for (const f of dataFiles) {
  const fp = path.join(ROOT, "data", f);
  let src = fs.readFileSync(fp, "utf8");
  let out = [];
  let cursor = 0;
  let lastChapterId = null;

  // Buscar tokens id: "..." y html: (`|"|') en orden
  const tokenRe = /\b(id|html)\s*:\s*([`"'])/g;
  let m;
  while ((m = tokenRe.exec(src)) !== null) {
    const key = m[1];
    const litStart = m.index + m[0].length - 1;
    const litEnd = scanStringLiteralEnd(src, litStart);
    tokenRe.lastIndex = litEnd;

    if (key === "id") {
      const idVal = src.slice(litStart + 1, litEnd - 1);
      if (htmlByChapterId.has(idVal)) {
        lastChapterId = idVal;
      }
    } else if (key === "html" && lastChapterId && htmlByChapterId.has(lastChapterId)) {
      out.push(src.slice(cursor, litStart));
      out.push(JSON.stringify(htmlByChapterId.get(lastChapterId)));
      cursor = litEnd;
      replacedChapters++;
      lastChapterId = null;
    }
  }
  out.push(src.slice(cursor));
  let nextSrc = out.join("");
  if (replacedChapters > 0 && !nextSrc.startsWith(HEADER)) {
    nextSrc = HEADER + nextSrc;
  }
  if (nextSrc !== src) {
    fs.writeFileSync(fp, nextSrc, "utf8");
    updatedFiles++;
  }
}

console.log(`✅ build:content OK (${replacedChapters} lecciones compiladas en ${updatedFiles} archivos de data/).`);
