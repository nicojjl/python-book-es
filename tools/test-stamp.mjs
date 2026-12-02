#!/usr/bin/env node
/**
 * Verifica que los hashes ?v=... en index.html y assetHashes en data/manifest.js
 * coincidan con el contenido real de los archivos en disco.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { getLazyAssetList, shortHash } from "./stamp-assets.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const manifestPath = path.join(ROOT, "data/manifest.js");
const sb = { window: {} };
sb.window = sb;
vm.runInNewContext(fs.readFileSync(manifestPath, "utf8"), sb);
const manifest = JSON.parse(JSON.stringify(sb.BOOK_MANIFEST));

const expectedLazy = getLazyAssetList(manifest);
for (const rel of expectedLazy) {
  const actualHash = manifest.assetHashes?.[rel];
  const expectedHash = shortHash(path.join(ROOT, rel));
  assert.equal(
    actualHash,
    expectedHash,
    `Hash desactualizado en BOOK_MANIFEST.assetHashes["${rel}"]: esperado ${expectedHash}, actual ${actualHash}. Ejecuta npm run stamp`
  );
}

const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const refs = [
  ...[...html.matchAll(/<link\b[^>]*\bhref="([^"]+)"/gi)].map((m) => m[1]),
  ...[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/gi)].map((m) => m[1]),
].filter((u) => !/^(https?:)?\/\/|^data:/i.test(u));

for (const ref of refs) {
  const [rel, query] = ref.split("?");
  const fp = path.join(ROOT, rel);
  assert.ok(fs.existsSync(fp), `Recurso local faltante en index.html: ${rel}`);
  const m = query && query.match(/(?:^|&)v=([0-9a-f]{8})(?:&|$)/);
  assert.ok(m, `Falta ?v=<8hex> en index.html para ${rel}. Ejecuta npm run stamp`);
  const expected = shortHash(fp);
  assert.equal(
    m[1],
    expected,
    `Hash desactualizado en index.html para ${rel}: esperado ${expected}, actual ${m[1]}. Ejecuta npm run stamp`
  );
}

console.log(`✅ test:stamp OK (${refs.length} referencias en index.html y ${expectedLazy.length} en assetHashes verificadas).`);
