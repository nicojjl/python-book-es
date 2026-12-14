#!/usr/bin/env node
/**
 * Presupuesto de rendimiento (T10):
 * - Shell precacheado en sw.js <= 1.5 MB (1,572,864 bytes)
 * - Núcleo JS (app.js + js/app/*.js + js/storage.js + js/loader.js) <= 120 KB
 * - data/exercises.js no debe existir en data/ (vive en tools/fixtures/exercises.js)
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAX_SHELL_BYTES = 1.5 * 1024 * 1024; // 1,572,864 bytes
const MAX_CORE_JS_BYTES = 120 * 1024; // 122,880 bytes

assert.ok(
  !fs.existsSync(path.join(ROOT, "data/exercises.js")),
  "data/exercises.js (1.08 MB) no debe publicarse en data/; debe vivir en tools/fixtures/exercises.js"
);
assert.ok(
  fs.existsSync(path.join(ROOT, "tools/fixtures/exercises.js")),
  "Falta tools/fixtures/exercises.js"
);

const swSrc = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
const shellMatch = swSrc.match(/const PRECACHE_SHELL = (\[[\s\S]*?\]);/);
assert.ok(shellMatch, "No se encontró PRECACHE_SHELL en sw.js");
const shellUrls = JSON.parse(shellMatch[1]);

let shellBytes = 0;
for (const raw of shellUrls) {
  const rel = raw.split("?")[0];
  if (rel === "./") continue;
  const fp = path.join(ROOT, rel);
  if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
    shellBytes += fs.statSync(fp).size;
  }
}

assert.ok(
  shellBytes <= MAX_SHELL_BYTES,
  `PRECACHE_SHELL excede 1.5 MB: ${(shellBytes / 1024 / 1024).toFixed(2)} MB`
);

const appDir = path.join(ROOT, "js/app");
const coreFiles = [
  "app.js",
  "js/storage.js",
  "js/loader.js",
  ...(fs.existsSync(appDir)
    ? fs.readdirSync(appDir).filter((f) => f.endsWith(".js")).map((f) => `js/app/${f}`)
    : []),
];
let coreBytes = 0;
for (const rel of coreFiles) {
  const fp = path.join(ROOT, rel);
  if (fs.existsSync(fp)) coreBytes += Buffer.byteLength(fs.readFileSync(fp, "utf8").replace(/\r\n/g, "\n"), "utf8");
}

assert.ok(
  coreBytes <= MAX_CORE_JS_BYTES,
  `Núcleo JS excede 120 KB: ${(coreBytes / 1024).toFixed(1)} KB`
);

console.log(
  `✅ test:budget OK (shell=${(shellBytes / 1024).toFixed(1)} KB / 1536 KB, núcleo JS=${(coreBytes / 1024).toFixed(1)} KB / 120 KB, data/exercises.js excluido).`
);
