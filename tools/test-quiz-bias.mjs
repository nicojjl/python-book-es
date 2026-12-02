#!/usr/bin/env node
/**
 * Auditoría automática anti-sesgo de longitud en quizzes (TODO EL LIBRO — 581 preguntas):
 * Verifica que en todo el libro (M0–M18, Rutas, Portafolio, Diagnóstico y Exámenes)
 * la respuesta correcta NO sea sistemáticamente la opción más larga (<= 40%).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = path.join(ROOT, "content");

const MODS = fs
  .readdirSync(CONTENT_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

console.log("=== AUDITORÍA ANTI-SESGO DE LONGITUD EN QUIZZES (LIBRO COMPLETO) ===");

let total = 0;
let strictlyLongest = 0;

for (const mod of MODS) {
  const dir = path.join(CONTENT_DIR, mod);
  let mTot = 0;
  let mLong = 0;
  for (const f of fs.readdirSync(dir).sort()) {
    if (!f.endsWith(".html")) continue;
    const html = fs.readFileSync(path.join(dir, f), "utf8");
    const qRe = /<div class="quiz-question"[^>]*data-answer="([a-z])"[^>]*>([\s\S]*?)<\/div>\s*(?=<div class="quiz-question"|<\/section>)/g;
    let m;
    while ((m = qRe.exec(html)) !== null) {
      const ans = m[1];
      const block = m[2];
      const optRe = /<label class="quiz-option"[^>]*>[\s\S]*?value="([a-z])"[^>]*\/>([\s\S]*?)<\/label>/g;
      const lens = {};
      let om;
      while ((om = optRe.exec(block)) !== null) {
        lens[om[1]] = om[2].replace(/<[^>]+>/g, "").trim().length;
      }
      const keys = Object.keys(lens);
      if (keys.length < 2 || !(ans in lens)) continue;
      mTot++;
      total++;
      const maxOther = Math.max(...keys.filter((k) => k !== ans).map((k) => lens[k]));
      if (lens[ans] > maxOther) {
        mLong++;
        strictlyLongest++;
      }
    }
  }
  if (mTot > 0) {
    const mPct = (100 * mLong) / Math.max(1, mTot);
    console.log(`  ${mod.padEnd(13)}: ${String(mLong).padStart(2)}/${String(mTot).padStart(2)} (${mPct.toFixed(1)}%)`);
    assert.ok(
      mPct <= 40.0,
      `Sesgo de longitud demasiado alto en el módulo ${mod}: ${mPct.toFixed(1)}% (máximo por módulo: 40%)`
    );
  }
}

const pct = (100 * strictlyLongest) / Math.max(1, total);
console.log(`  TOTAL LIBRO  : ${strictlyLongest}/${total} (${pct.toFixed(1)}%)`);
assert.ok(total >= 580, `Se esperaban >= 580 preguntas auditadas, se encontraron ${total}`);
assert.ok(pct <= 40.0, `Sesgo de longitud demasiado alto en el libro: ${pct.toFixed(1)}% (máximo permitido: 40%)`);
console.log("\n✅ test:quiz-bias OK.");
