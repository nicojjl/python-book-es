import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { loadAllBookData } from "./load-book.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SNAPSHOT_PATH = path.join(ROOT, "tools", "baseline", "snapshot.json");
const UPDATE = process.argv.includes("--update");

function sha256(str) {
  return crypto.createHash("sha256").update(str, "utf8").digest("hex");
}

function normalizeHtml(html) {
  return String(html || "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractWidgetIds(html) {
  const ids = new Set();
  const s = String(html || "");
  for (const m of s.matchAll(/\bid=["']([^"']+)["']/g)) {
    const id = m[1];
    if (/^(m\d+|mdb|mauto|mweb|mdatos|mportafolio|mdiag|mexam)-/.test(id)) {
      ids.add(id);
    }
  }
  for (const m of s.matchAll(/data-exercise-id=["']([^"']+)["']/g)) {
    ids.add(`exercise:${m[1]}`);
  }
  return [...ids].sort();
}

function extractCssSignature(cssText) {
  const clean = cssText.replace(/\/\*[\s\S]*?\*\//g, "");
  const vars = new Set();
  for (const m of clean.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)) {
    vars.add(m[1]);
  }
  const selectors = new Set();
  for (const m of clean.matchAll(/(^|[}\s])([^{}@]+?)\s*\{/g)) {
    const raw = m[2].trim();
    if (!raw || raw.startsWith("@")) continue;
    for (const part of raw.split(",")) {
      const sel = part.replace(/\s+/g, " ").trim();
      if (sel && !sel.startsWith("from") && !sel.startsWith("to") && !/^\d+%$/.test(sel)) {
        selectors.add(sel);
      }
    }
  }
  return {
    variables: [...vars].sort(),
    selectors: [...selectors].sort(),
  };
}

function buildSnapshot() {
  const { chapters, exercises } = loadAllBookData(ROOT);
  let playgrounds = 0;
  let solutions = 0;
  let astChecks = 0;

  const chapterMap = {};
  for (const ch of chapters) {
    const html = ch.html || "";
    playgrounds += (html.match(/class="code-playground"/g) || []).length;
    chapterMap[ch.id] = {
      htmlSha256: sha256(normalizeHtml(html)),
      widgets: extractWidgetIds(html),
    };
  }

  const exerciseMap = {};
  for (const [exId, ex] of Object.entries(exercises)) {
    if (ex && ex.solution) solutions++;
    if (ex && Array.isArray(ex.astChecks)) astChecks += ex.astChecks.length;
    exerciseMap[exId] = sha256(JSON.stringify(ex));
  }

  let cssText = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
  const cssDir = path.join(ROOT, "css");
  if (fs.existsSync(cssDir)) {
    for (const f of fs.readdirSync(cssDir).filter((x) => x.endsWith(".css")).sort()) {
      cssText += "\n" + fs.readFileSync(path.join(cssDir, f), "utf8");
    }
  }
  const cssSig = extractCssSignature(cssText);

  return {
    counts: {
      chapters: chapters.length,
      exercises: Object.keys(exercises).length,
      playgrounds,
      solutions,
      astChecks,
    },
    chapters: chapterMap,
    exercises: exerciseMap,
    css: cssSig,
  };
}

const current = buildSnapshot();

if (UPDATE) {
  fs.mkdirSync(path.dirname(SNAPSHOT_PATH), { recursive: true });
  fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(current, null, 2) + "\n", "utf8");
  console.log(
    `✅ Baseline actualizado en tools/baseline/snapshot.json (${current.counts.chapters} capítulos, ${current.counts.exercises} ejercicios, ${current.counts.playgrounds} playgrounds, ${current.css.variables.length} vars CSS, ${current.css.selectors.length} selectores CSS).`
  );
  process.exit(0);
}

assert.ok(fs.existsSync(SNAPSHOT_PATH), "Falta tools/baseline/snapshot.json. Ejecuta con --update.");
const expected = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, "utf8"));

console.log("=== TESTS DE CARACTERIZACIÓN (BASELINE) ===");

assert.deepEqual(current.counts, expected.counts, `Conteos cambiaron: ${JSON.stringify(current.counts)} vs ${JSON.stringify(expected.counts)}`);
console.log(`  ✅ Conteos exactos (${current.counts.chapters} cap, ${current.counts.exercises} ej, ${current.counts.playgrounds} playgrounds, ${current.counts.solutions} sol, ${current.counts.astChecks} astChecks)`);

const expChIds = Object.keys(expected.chapters).sort();
const curChIds = Object.keys(current.chapters).sort();
assert.deepEqual(curChIds, expChIds, "La lista de IDs de capítulos difiere del baseline");
for (const id of expChIds) {
  assert.equal(
    current.chapters[id].htmlSha256,
    expected.chapters[id].htmlSha256,
    `HTML normalizado cambió en capítulo '${id}'`
  );
  assert.deepEqual(
    current.chapters[id].widgets,
    expected.chapters[id].widgets,
    `Widgets cambiaron en capítulo '${id}'`
  );
}
console.log(`  ✅ ${expChIds.length} capítulos: hash HTML normalizado y widgets idénticos`);

const expExIds = Object.keys(expected.exercises).sort();
const curExIds = Object.keys(current.exercises).sort();
assert.deepEqual(curExIds, expExIds, "La lista de IDs de ejercicios difiere del baseline");
for (const id of expExIds) {
  assert.equal(current.exercises[id], expected.exercises[id], `Definición de ejercicio '${id}' cambió`);
}
console.log(`  ✅ ${expExIds.length} ejercicios: definiciones idénticas`);

const missingVars = expected.css.variables.filter((v) => !current.css.variables.includes(v));
const missingSels = expected.css.selectors.filter((s) => !current.css.selectors.includes(s));
assert.equal(missingVars.length, 0, `Variables CSS eliminadas respecto al baseline: ${missingVars.join(", ")}`);
assert.equal(missingSels.length, 0, `Selectores CSS eliminados respecto al baseline: ${missingSels.slice(0, 10).join(", ")}`);
console.log(`  ✅ CSS: ${expected.css.variables.length} variables y ${expected.css.selectors.length} selectores conservados`);

console.log("\n✅ test:baseline OK.");
