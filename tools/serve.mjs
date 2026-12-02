#!/usr/bin/env node
/**
 * Servidor HTTP local multiplataforma (Windows/Linux/macOS) usando tools/python-bin.mjs.
 */
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getPythonBin } from "./python-bin.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = String(process.env.PORT || process.argv[2] || "8000");
const pyBin = getPythonBin();

console.log(`Sirviendo python-book-es en http://127.0.0.1:${PORT}/ (usando ${pyBin})...`);
const child = spawn(pyBin, ["-m", "http.server", PORT], {
  cwd: ROOT,
  stdio: "inherit",
});
child.on("exit", (code) => process.exit(code ?? 0));
