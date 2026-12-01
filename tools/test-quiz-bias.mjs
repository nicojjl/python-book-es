#!/usr/bin/env node
/**
 * Auditoría automática anti-sesgo de longitud en quizzes (M0–M12):
 * Verifica que en todo el bloque Básico + Intermedio inicial (257 preguntas)
 * la respuesta correcta NO sea sistemáticamente la opción más larga (<= 40%).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const COVERED_MODS = [
  "mod-0", "mod-1", "mod-2", "mod-3", "mod-4", "mod-5",
  "mod-6", "mod-7", "mod-8", "mod-9", "mod-10", "mod-11", "mod-12",
];

console.log("=== AUDITORÍA ANTI-SESGO DE LONGITUD EN QUIZZES (M0–M12) ===");

let total = 0;
let strictlyLongest = 0;

for (const mod of COVERED_MODS) {
  const dir = path.join(ROOT, "content", mod);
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
  console.log(`  ${mod.padEnd(7)}: ${String(mLong).padStart(2)}/${String(mTot).padStart(2)} (${((100 * mLong) / Math.max(1, mTot)).toFixed(1)}%)`);
}

const pct = (100 * strictlyLongest) / Math.max(1, total);
console.log(`  TOTAL M0–M12: ${strictlyLongest}/${total} (${pct.toFixed(1)}%)`);
assert.ok(pct <= 40.0, `Sesgo de longitud demasiado alto en M0–M12: ${pct.toFixed(1)}% (máximo permitido: 40%)`);
console.log("\n✅ test:quiz-bias OK.");
