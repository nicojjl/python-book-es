import fs from "node:fs";
import path from "node:path";
import { loadAllBookData } from "./load-book.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHECK_ONLY = process.argv.includes("--check");
const { chapters, modules, exercises } = loadAllBookData(ROOT);

/**
 * Definición oficial de conteo de módulos en python-book-es:
 * - Núcleo (M0–M18): 19 módulos progresivos (`mod-0` .. `mod-18`)
 * - Rutas opcionales: 4 (`mdb`, `mauto`, `mweb`, `mdatos`)
 * - Cierre y evaluación: 3 (`mportafolio`, `mdiag`, `mexam`)
 * - Total excluyendo `intro`: 26 módulos (27 entradas en BOOK_MODULES incluyendo `intro`).
 */
const modCount = modules.filter((m) => m.id !== "intro").length;
const chCount = chapters.length;
const exCount = Object.keys(exercises).length;
const playgroundCount = chapters.reduce(
  (acc, ch) => acc + ((ch.html || "").match(/class="code-playground"/g) || []).length,
  0
);

console.log(
  `Cifras reales detectadas: ${modCount} módulos (${modules.length} entradas con intro), ${chCount} capítulos, ${exCount} ejercicios, ${playgroundCount} playgrounds.`
);

const TARGETS = ["index.html", "README.md", "docs/PEDAGOGIA.md", "docs/ESTADO_FINAL.md"];
let mismatches = 0;

function processFile(relPath) {
  const fp = path.join(ROOT, relPath);
  if (!fs.existsSync(fp)) return;
  const orig = fs.readFileSync(fp, "utf8");
  const updated = orig
    .replace(/\b\d+\s+módulos\b/g, `${modCount} módulos`)
    .replace(/\b\d+\s+ejercicios\b/g, `${exCount} ejercicios`)
    .replace(/\b\d+\s+capítulos\b/g, `${chCount} capítulos`)
    .replace(/\b\d+\s+playgrounds\b/g, `${playgroundCount} playgrounds`);

  if (CHECK_ONLY) {
    if (updated !== orig) {
      console.error(`❌ Desincronización de cifras en ${relPath}`);
      mismatches++;
    }
  } else if (updated !== orig) {
    fs.writeFileSync(fp, updated, "utf8");
    console.log(`Actualizado ${relPath}`);
  }
}

for (const rel of TARGETS) {
  processFile(rel);
}

if (CHECK_ONLY) {
  if (mismatches > 0) {
    console.error(`❌ Ejecuta 'node tools/sync-stats.mjs' para sincronizar ${mismatches} archivo(s).`);
    process.exit(1);
  }
  console.log("✅ test:stats OK (cifras públicas sincronizadas).");
}
