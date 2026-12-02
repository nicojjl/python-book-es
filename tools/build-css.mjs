#!/usr/bin/env node
/**
 * Concatena los parciales de css/*.css en styles.css (sin paso de build obligatorio en producción).
 * Uso:
 *   node tools/build-css.mjs          # regenera styles.css
 *   node tools/build-css.mjs --check  # falla si styles.css difiere de los parciales
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHECK_ONLY = process.argv.includes("--check");

const PARTIALS = [
  "css/temas.css",
  "css/base.css",
  "css/layout.css",
  "css/lecciones.css",
  "css/widgets.css",
  "css/a11y.css",
];

const HEADER = `/* ==========================================================================
   styles.css — ARCHIVO GENERADO POR tools/build-css.mjs (NO EDITAR A MANO)
   Índice de parciales:
     1. css/temas.css     — Variables de color (paper, light, coal, ayu)
     2. css/base.css      — Tipografía base, enlaces y utilidades
     3. css/layout.css    — Shell, sidebar, topbar, búsqueda y paginación
     4. css/lecciones.css — Artículos, callouts, editores, juez y quizzes
     5. css/widgets.css   — Visualizadores interactivos y simuladores
     6. css/a11y.css      — Foco visible, contraste, movimiento reducido y forced-colors
   (css/pomodoro.css se carga bajo demanda al abrir el Pomodoro)
   ========================================================================== */

`;

const parts = PARTIALS.map((rel) => {
  const txt = fs.readFileSync(path.join(ROOT, rel), "utf8").trimEnd();
  const opens = (txt.match(/\{/g) || []).length;
  const closes = (txt.match(/\}/g) || []).length;
  if (opens !== closes) {
    console.error(`❌ Llaves desbalanceadas en ${rel}: {=${opens}, }=${closes}`);
    process.exit(1);
  }
  return txt;
});
const out = HEADER + parts.join("\n\n") + "\n";
const targetPath = path.join(ROOT, "styles.css");

if (CHECK_ONLY) {
  const current = fs.existsSync(targetPath) ? fs.readFileSync(targetPath, "utf8") : "";
  if (current !== out) {
    console.error("❌ styles.css está desincronizado respecto a css/*.css. Ejecuta 'npm run build:css'.");
    process.exit(1);
  }
  console.log(`✅ test:css OK (${PARTIALS.length} parciales sincronizados en styles.css).`);
  process.exit(0);
}

fs.writeFileSync(targetPath, out, "utf8");
console.log(`✅ styles.css generado desde ${PARTIALS.length} parciales (${(Buffer.byteLength(out, "utf8") / 1024).toFixed(1)} KB).`);
