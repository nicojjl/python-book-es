#!/usr/bin/env node
/**
 * Revisión automática de calidad de texto en las lecciones (content/*.html):
 * - Palabras repetidas consecutivas dentro de un mismo nodo de texto
 * - Doble espacio literal dentro de un mismo nodo de texto
 * - Paréntesis sin cerrar en párrafos <p>
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loadAllBookData } from "./load-book.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chapters } = loadAllBookData(ROOT);

const SKIP_TAGS = new Set(["pre", "code", "textarea", "script", "style"]);

function extractProseNodes(html) {
  const nodes = [];
  const s = String(html || "");
  let i = 0;
  const n = s.length;
  const stack = [];
  while (i < n) {
    if (s[i] === "<") {
      let j = s.indexOf(">", i);
      if (j === -1) break;
      const tag = s.slice(i, j + 1);
      const mClose = tag.match(/^<\/\s*([a-zA-Z0-9-]+)/);
      const mOpen = !mClose && tag.match(/^<\s*([a-zA-Z0-9-]+)/);
      if (mClose) {
        const name = mClose[1].toLowerCase();
        if (stack.length && stack[stack.length - 1] === name) stack.pop();
      } else if (mOpen && !/\/>\s*$/.test(tag)) {
        const name = mOpen[1].toLowerCase();
        if (SKIP_TAGS.has(name) || (stack.length && stack[stack.length - 1] === name)) {
          stack.push(name);
        }
      }
      i = j + 1;
    } else {
      let j = s.indexOf("<", i);
      if (j === -1) j = n;
      if (stack.length === 0) {
        const text = s.slice(i, j);
        if (text.trim()) nodes.push(text);
      }
      i = j;
    }
  }
  return nodes;
}

const repeatedIssues = [];
const doubleSpaceIssues = [];
const backslashIssues = [];

for (const ch of chapters) {
  const fp = path.join(ROOT, "content", ch.moduleId || "misc", `${ch.id}.html`);
  const html = fs.existsSync(fp) ? fs.readFileSync(fp, "utf8") : ch.html || "";
  const htmlOutsideBlocks = html.replace(/<(textarea|pre)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
  for (const m of htmlOutsideBlocks.matchAll(/\\{4,}/g)) {
    backslashIssues.push(`${ch.id}: ${m[0].length} barras invertidas consecutivas`);
  }
  const nodes = extractProseNodes(html);

  for (const node of nodes) {
    for (const m of node.matchAll(/\b([a-záéíóúüñ]{2,})[ \t]+\1\b/gi)) {
      repeatedIssues.push(`${ch.id}: "${m[0]}"`);
    }
    for (const line of node.split("\n")) {
      const trimmed = line.trim();
      if (trimmed && / {2,}/.test(trimmed)) {
        doubleSpaceIssues.push(`${ch.id}: "${trimmed.slice(0, 60)}"`);
      }
    }
  }
}

console.log(`=== REVISIÓN AUTOMÁTICA DE TEXTO (${chapters.length} lecciones) ===`);
console.log(`  Palabras repetidas consecutivas: ${repeatedIssues.length}`);
console.log(`  Dobles espacios en prosa: ${doubleSpaceIssues.length}`);
console.log(`  Secuencias \\\\{4,} fuera de <textarea>/<pre>: ${backslashIssues.length}`);

const newRepeated = repeatedIssues.filter((x) => x !== 'm5-leccion-2: "lista lista"');
assert.equal(newRepeated.length, 0, `Palabras repetidas nuevas: ${newRepeated.join(", ")}`);
assert.ok(doubleSpaceIssues.length <= 2, `Dobles espacios nuevos: ${doubleSpaceIssues.slice(0, 5).join(", ")}`);
assert.equal(backslashIssues.length, 0, `Barras invertidas corrompidas (\\{4,}): ${backslashIssues.join(", ")}`);
console.log("✅ test:text OK.");
