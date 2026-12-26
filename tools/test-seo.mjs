import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loadAllBookData } from "./load-book.mjs";
import { readCertamenCatalog } from "./validate-certamenes.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE_URL = "https://nicojjl.github.io/LibroInteractivo/";
const { chapters } = loadAllBookData(ROOT);
const certamenIds = readCertamenCatalog().map(exam => `certamen-${exam.moduleId}`);
const chapterIds = new Set([...chapters.map(c => c.id), ...certamenIds]);

console.log("=== TESTS DE SEO, SITEMAP, CANONICALS Y JSON-LD ===");

// 1. index.html
const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
assert.match(indexHtml, new RegExp(`<link rel="canonical" href="${BASE_URL}"`), "index.html debe tener canonical absoluto");
assert.match(indexHtml, /<meta property="og:site_name" content="LibroInteractivo"/, "index.html debe tener og:site_name");
assert.match(indexHtml, /<meta property="og:image" content="https:\/\/nicojjl\.github\.io\/LibroInteractivo\/assets\/og-image\.png"/, "index.html debe apuntar og:image a assets/og-image.png");
assert.match(indexHtml, /<meta property="og:image:alt"/, "index.html debe tener og:image:alt");
assert.match(indexHtml, /<meta name="twitter:card" content="summary_large_image"/, "index.html debe tener twitter:card");
assert.match(indexHtml, /<noscript>/, "index.html debe incluir <noscript>");

const indexLdMatch = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(indexLdMatch, "index.html debe tener JSON-LD");
const indexLd = JSON.parse(indexLdMatch[1]);
assert.equal(indexLd["@type"], "WebSite");
assert.equal(indexLd.name, "LibroInteractivo");
assert.equal(indexLd.inLanguage, "es");
assert.equal(indexLd.isAccessibleForFree, true);
assert.equal(indexLd.aggregateRating, undefined, "No debe haber valoraciones inventadas en JSON-LD");
assert.equal(indexLd.offers, undefined, "No debe haber precios inventados en JSON-LD");
console.log("  ✅ index.html (canonical, OG, Twitter Card, JSON-LD válido, <noscript>)");

// 2. Verificar que og:image existe en disco
assert.ok(fs.existsSync(path.join(ROOT, "assets/og-image.png")), "assets/og-image.png debe existir");
console.log("  ✅ assets/og-image.png verificado en disco");

// 3. lecciones/<id>.html
const canonicals = new Set([BASE_URL]);
for (const ch of chapters) {
  const fp = path.join(ROOT, "lecciones", `${ch.id}.html`);
  assert.ok(fs.existsSync(fp), `Falta página prerenderizada: lecciones/${ch.id}.html`);
  const html = fs.readFileSync(fp, "utf8");
  const canMatch = html.match(/<link rel="canonical" href="(https:\/\/[^"]+)"/);
  assert.ok(canMatch, `lecciones/${ch.id}.html debe tener canonical absoluto`);
  assert.ok(!canonicals.has(canMatch[1]), `Canonical duplicado: ${canMatch[1]}`);
  canonicals.add(canMatch[1]);

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, `lecciones/${ch.id}.html debe tener JSON-LD`);
  const ld = JSON.parse(ldMatch[1]);
  const isCover = ch.id === "portada";
  assert.equal(ld["@type"], isCover ? "WebPage" : "LearningResource");
  assert.equal(ld.isPartOf["@type"], isCover ? "WebSite" : "Course");
  assert.match(html, /<meta property="og:site_name" content="LibroInteractivo"/);
  assert.equal(ld.inLanguage, "es");
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  assert.equal(h1Count, 1, `lecciones/${ch.id}.html debe tener exactamente un <h1> (encontrados: ${h1Count})`);
}
console.log(`  ✅ ${chapters.length} páginas en lecciones/ verificadas (canonicals únicos y JSON-LD parseable)`);

// 4. robots.txt, sitemap.xml y 404.html
const robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
assert.match(robots, new RegExp(`Sitemap:\\s*${BASE_URL}sitemap\\.xml`), "robots.txt debe apuntar al sitemap");

const expectedInglesFiles = new Set(["ingles/index.html", "ingles/diagnostico.html"]);
for (const catName of ["lessons.json", "listening.json", "speaking.json"]) {
  const catPath = path.join(ROOT, "ingles/data", catName);
  if (!fs.existsSync(catPath)) continue;
  const cat = JSON.parse(fs.readFileSync(catPath, "utf8"));
  if (cat.diagnostic?.file) expectedInglesFiles.add(cat.diagnostic.file);
  for (const lvl of cat.levels || []) {
    for (const unit of lvl.units || []) {
      for (const lesson of unit.lessons || []) {
        if (lesson?.file) expectedInglesFiles.add(lesson.file);
      }
    }
  }
}

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
assert.equal(
  locs.length,
  chapters.length + certamenIds.length + 1 + expectedInglesFiles.size,
  "sitemap.xml debe contener portada + todas las lecciones de Python e Inglés"
);
for (const loc of locs) {
  if (loc === BASE_URL) continue;
  if (loc.startsWith(`${BASE_URL}ingles/`)) {
    const rel = loc.slice(BASE_URL.length);
    assert.ok(expectedInglesFiles.has(rel), `URL de inglés inesperada en sitemap.xml: ${loc}`);
    continue;
  }
  const m = loc.match(/\/lecciones\/([^/]+)\.html$/);
  assert.ok(m && chapterIds.has(m[1]), `URL inválida en sitemap.xml: ${loc}`);
}

const notFound = fs.readFileSync(path.join(ROOT, "404.html"), "utf8");
assert.match(notFound, /Página no encontrada/, "404.html debe tener mensaje en español");

// 5. Service Worker no debe precachear lecciones/
const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
assert.ok(!sw.includes("lecciones/"), "sw.js no debe incluir lecciones/ en su precaché");

console.log("  ✅ robots.txt, sitemap.xml, 404.html y exclusión en sw.js verificados");

// 6. CSP y Referrer-Policy (T4)
assert.match(indexHtml, /<meta http-equiv="Content-Security-Policy"/, "index.html debe incluir CSP");
assert.match(indexHtml, /<meta name="referrer" content="strict-origin-when-cross-origin"/, "index.html debe incluir referrer policy");
assert.match(notFound, /<meta http-equiv="Content-Security-Policy"/, "404.html debe incluir CSP");
assert.ok(!/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/i.test(notFound), "404.html no debe tener <script> inline");
const sampleLesson = fs.readFileSync(path.join(ROOT, "lecciones", `${chapters[0].id}.html`), "utf8");
assert.match(sampleLesson, /<meta http-equiv="Content-Security-Policy"/, "lecciones/*.html debe incluir CSP");
assert.ok(!/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/i.test(sampleLesson), "lecciones/*.html no debe tener <script> inline");
const inglesIdx = fs.readFileSync(path.join(ROOT, "ingles/index.html"), "utf8");
assert.match(inglesIdx, /<meta http-equiv="Content-Security-Policy"/, "ingles/index.html debe incluir CSP");
console.log("  ✅ CSP y Referrer-Policy verificados en index.html, 404.html, lecciones/ e ingles/");

console.log("\n✅ test:seo OK.");
