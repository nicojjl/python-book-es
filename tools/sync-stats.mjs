import fs from "node:fs";
import path from "node:path";
import { loadAllBookData } from "./load-book.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const { chapters, modules, exercises } = loadAllBookData(ROOT);

const modCount = modules.filter((m) => m.id !== "intro").length;
const chCount = chapters.length;
const exCount = Object.keys(exercises).length;

console.log(`Cifras reales detectadas: ${modCount} módulos, ${chCount} capítulos, ${exCount} ejercicios.`);

function syncFile(relPath) {
  const fp = path.join(ROOT, relPath);
  let txt = fs.readFileSync(fp, "utf8");
  txt = txt
    .replace(/\b\d+\s+módulos\b/g, `${modCount} módulos`)
    .replace(/\b\d+\s+ejercicios\b/g, `${exCount} ejercicios`)
    .replace(/\b\d+\s+capítulos\b/g, `${chCount} capítulos`);
  fs.writeFileSync(fp, txt, "utf8");
  console.log(`Actualizado ${relPath}`);
}

syncFile("index.html");
syncFile("README.md");
if (fs.existsSync(path.join(ROOT, "docs/PEDAGOGIA.md"))) {
  syncFile("docs/PEDAGOGIA.md");
}
