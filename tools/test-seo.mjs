import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loadAllBookData } from "./load-book.mjs";
import { englishHtmlFiles, inlineScriptHash } from "./security-meta.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE_URL = "https://nicojjl.github.io/python-book-es/";
const { chapters } = loadAllBookData(ROOT);
const chapterIds = new Set(chapters.map((c) => c.id));

function checkSecurityMeta(html, page, allowRedirect = false) {
  const head = html.match(/<head>([\s\S]*?)<\/head>/i)?.[1] || "";
  const matches = [...head.matchAll(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/gi)];
  assert.equal(matches.length, 1, page + ": se requiere una única CSP en head");
  const [policy] = matches;
  assert.ok(policy.index < head.search(/<(?:link|script|style)\b/i), page + ": CSP antes de scripts y recursos");
  assert.match(head, /<meta name="referrer" content="strict-origin-when-cross-origin"/);
  const directives = new Map(policy[1].split("; ").map((rule) => {
    const [name, ...values] = rule.split(" ");
    return [name, values];
  }));
  for (const [name, values] of [
    ["default-src", ["'self'"]],
    ["worker-src", ["'self'", "blob:"]],
    ["style-src", ["'self'", "'unsafe-inline'"]],
    ["img-src", ["'self'", "data:"]],
    ["connect-src", ["'self'", "https://cdn.jsdelivr.net"]],
    ["object-src", ["'none'"]],
    ["base-uri", ["'none'"]],
    ["form-action", ["'none'"]],
  ]) assert.deepEqual(directives.get(name), values, page + ": " + name);

  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(([, attrs]) => !/\bsrc=|\btype="application\/ld\+json"/i.test(attrs));
  assert.equal(scripts.length, allowRedirect ? 1 : 0, page + ": scripts inline ejecutables");
  assert.deepEqual(directives.get("script-src"), [
    "'self'", "https://cdn.jsdelivr.net", "'wasm-unsafe-eval'",
    ...scripts.map(([, , code]) => inlineScriptHash(code)),
  ], page + ": script-src");
  assert.doesNotMatch(html, /<[^>]+\s(?:on[a-z]+\s*=|href\s*=\s*["']javascript:)/i, page);
}

console.log("=== TESTS DE SEO, SITEMAP, CANONICALS Y JSON-LD ===");

// 1. index.html
const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
checkSecurityMeta(indexHtml, "index.html");
assert.match(indexHtml, new RegExp(`<link rel="canonical" href="${BASE_URL}"`), "index.html debe tener canonical absoluto");
assert.match(indexHtml, /<meta property="og:site_name" content="LibroInteractivo"/, "index.html debe tener og:site_name");
assert.match(indexHtml, /<meta property="og:image" content="https:\/\/nicojjl\.github\.io\/python-book-es\/assets\/og-image\.png"/, "index.html debe apuntar og:image a assets/og-image.png");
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
  checkSecurityMeta(html, ch.id, true);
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

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
assert.equal(locs.length, chapters.length + 1, "sitemap.xml debe contener portada + todas las lecciones");
for (const loc of locs) {
  if (loc === BASE_URL) continue;
  const m = loc.match(/\/lecciones\/([^/]+)\.html$/);
  assert.ok(m && chapterIds.has(m[1]), `URL inválida en sitemap.xml: ${loc}`);
}

const notFound = fs.readFileSync(path.join(ROOT, "404.html"), "utf8");
checkSecurityMeta(notFound, "404.html", true);
assert.match(notFound, /Página no encontrada/, "404.html debe tener mensaje en español");

const englishPages = [...englishHtmlFiles(path.join(ROOT, "ingles"))];
for (const file of englishPages) checkSecurityMeta(fs.readFileSync(file, "utf8"), file);
console.log(`  ✅ CSP y referrer verificados en ${chapters.length + englishPages.length + 2} páginas`);

// 5. Service Worker no debe precachear lecciones/
const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
assert.ok(!sw.includes("lecciones/"), "sw.js no debe incluir lecciones/ en su precaché");

console.log("  ✅ robots.txt, sitemap.xml, 404.html y exclusión en sw.js verificados");
console.log("\n✅ test:seo OK.");
