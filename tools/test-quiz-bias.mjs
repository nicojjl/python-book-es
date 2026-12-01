#!/usr/bin/env node
/**
 * Auditoría automática anti-sesgo de longitud en quizzes:
 * Verifica que en el bloque de entrada (M0–M5) la respuesta correcta NO sea
 * sistemáticamente la opción más larga (umbral <= 42%, frente al 63.5% previo).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ONBOARDING_MODS = ["mod-0", "mod-1", "mod-2", "mod-3", "mod-4", "mod-5"];

console.log("=== AUDITORÍA ANTI-SESGO DE LONGITUD EN QUIZZES (M0–M5) ===");

let total = 0;
let strictlyLongest = 0;

for (const mod of ONBOARDING_MODS) {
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
  console.log(`  ${mod}: ${mLong}/${mTot} (${((100 * mLong) / Math.max(1, mTot)).toFixed(1)}%) correcta estrictamente más larga`);
}

const pct = (100 * strictlyLongest) / Math.max(1, total);
console.log(`  TOTAL M0–M5: ${strictlyLongest}/${total} (${pct.toFixed(1)}%)`);
assert.ok(pct <= 42.0, `Sesgo de longitud demasiado alto en M0–M5: ${pct.toFixed(1)}% (máximo permitido: 42%)`);
console.log("\n✅ test:quiz-bias OK.");
