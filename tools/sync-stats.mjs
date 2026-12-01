import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const idxHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const scriptMatches = [...idxHtml.matchAll(/<script\s+src="(data\/[^"]+)"><\/script>/g)].map((m) => m[1]);

const ctx = { window: {} };
vm.createContext(ctx);
for (const rel of scriptMatches) {
  const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
  vm.runInContext(code, ctx);
}

const chapters = ctx.window.BOOK_CHAPTERS || [];
const modules = ctx.window.BOOK_MODULES || [];
const exercises = ctx.window.BOOK_EXERCISES || {};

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
