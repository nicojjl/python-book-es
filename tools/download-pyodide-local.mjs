#!/usr/bin/env node
/**
 * Descarga la distribución mínima de Pyodide v0.26.4 (núcleo + sqlite3)
 * a vendor/pyodide/ para ejecutar python-book-es 100 % sin conexión a internet.
 * Uso: npm run setup:offline
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "vendor/pyodide");
const BASE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

const CORE_FILES = [
  "pyodide.js",
  "pyodide.asm.js",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];

fs.mkdirSync(OUT_DIR, { recursive: true });

async function downloadFile(name) {
  const url = `${BASE_URL}${name}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} al descargar ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(path.join(OUT_DIR, name), buf);
  return buf.length;
}

let total = 0;
console.log("Descargando Pyodide v0.26.4 mínimo (núcleo + sqlite3) en vendor/pyodide/...");
for (const f of CORE_FILES) {
  const bytes = await downloadFile(f);
  total += bytes;
  console.log(`  ✅ ${f} (${(bytes / 1024 / 1024).toFixed(2)} MB)`);
}

// Descargar además el paquete sqlite3 declarado en pyodide-lock.json
const lock = JSON.parse(fs.readFileSync(path.join(OUT_DIR, "pyodide-lock.json"), "utf8"));
const sqlitePkg = lock.packages && lock.packages.sqlite3;
if (sqlitePkg && sqlitePkg.file_name) {
  const bytes = await downloadFile(sqlitePkg.file_name);
  total += bytes;
  console.log(`  ✅ ${sqlitePkg.file_name} (${(bytes / 1024 / 1024).toFixed(2)} MB)`);
}

if (process.argv.includes("--scipy")) {
  const visited = new Set();
  async function downloadPackage(name) {
    if (visited.has(name)) return;
    const pkg = lock.packages[name];
    if (!pkg?.file_name) throw new Error(`Paquete ausente de pyodide-lock.json: ${name}`);
    visited.add(name);
    for (const dependency of pkg.depends || []) await downloadPackage(dependency);
    const size = await downloadFile(pkg.file_name);
    total += size;
    console.log(`  ✅ ${name} (${(size / 1024 / 1024).toFixed(2)} MiB)`);
  }
  await downloadPackage("scipy");
}

console.log(`\n✅ Pyodide local listo en vendor/pyodide/ (${(total / 1024 / 1024).toFixed(2)} MB).`);
console.log("   Abre el libro con ./iniciar.sh, iniciar.bat o 'npm start' y funcionará 100 % offline.");
