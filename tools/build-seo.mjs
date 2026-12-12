import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { loadAllBookData } from "./load-book.mjs";
import { readCertamenCatalog } from "./validate-certamenes.mjs";
import { fileURLToPath } from "node:url";

export const BASE_URL = "https://nicojjl.github.io/python-book-es/";
const OG_IMAGE_URL = `${BASE_URL}assets/og-image.png`;
const OG_IMAGE_ALT = "LibroInteractivo · Cursos para estudiar a tu ritmo";

const CSP_META = `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' https://cdn.jsdelivr.net 'wasm-unsafe-eval'; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://cdn.jsdelivr.net; object-src 'none'; base-uri 'none'; form-action 'none';" />`;
const REFERRER_META = `<meta name="referrer" content="strict-origin-when-cross-origin" />`;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chapters, modules } = loadAllBookData(ROOT);

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripTags(html) {
  return String(html || "")
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getLastModDate() {
  try {
    const out = execSync("git log -1 --format=%cs -- data/", {
      cwd: ROOT,
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString("utf8")
      .trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

const lastMod = getLastModDate();
const leccionesDir = path.join(ROOT, "lecciones");
const certamenPages = readCertamenCatalog().map(exam => ({
  id: `certamen-${exam.moduleId}`, title: exam.titulo,
  html: "<p>Preparación y certamen de módulo del curso de Python.</p>",
}));
const pages = [...chapters, ...certamenPages];
fs.mkdirSync(leccionesDir, { recursive: true });

// Limpiar lecciones obsoletas si existieran
const validFiles = new Set(pages.map((c) => `${c.id}.html`));
for (const f of fs.readdirSync(leccionesDir)) {
  if (f.endsWith(".html") && !validFiles.has(f)) {
    fs.unlinkSync(path.join(leccionesDir, f));
  }
}

const modTitleById = new Map(modules.map((m) => [m.id, m.title]));

for (const ch of pages) {
  const modTitle = modTitleById.get(ch.moduleId) || "LibroInteractivo";
  const plain = stripTags(ch.html);
  const desc = (plain.slice(0, 155).trim() || `${ch.title} — ${modTitle}.`).replace(/\s+\S*$/, "") + "...";
  const canonicalUrl = `${BASE_URL}lecciones/${ch.id}.html`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ch.id === "portada" ? "WebPage" : "LearningResource",
    name: ch.title,
    description: desc,
    url: canonicalUrl,
    inLanguage: "es",
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    isPartOf: {
      "@type": ch.id === "portada" ? "WebSite" : "Course",
      name: ch.id === "portada" ? "LibroInteractivo" : "Python 3",
      url: ch.id === "portada" ? BASE_URL : `${BASE_URL}#m0-leccion-1`,
    },
  };

  const pageHtml = `<!DOCTYPE html>
<html lang="es" data-theme="paper">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${CSP_META}
  ${REFERRER_META}
  <title>${escapeHtml(ch.title)} — LibroInteractivo</title>
  <meta name="description" content="${escapeHtml(desc)}" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="license" href="https://creativecommons.org/licenses/by/4.0/" />
  <meta property="og:type" content="article" />
  <meta property="og:locale" content="es_419" />
  <meta property="og:site_name" content="LibroInteractivo" />
  <meta property="og:title" content="${escapeHtml(ch.title)} — LibroInteractivo" />
  <meta property="og:description" content="${escapeHtml(desc)}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:image" content="${OG_IMAGE_URL}" />
  <meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(ch.title)} — LibroInteractivo" />
  <meta name="twitter:description" content="${escapeHtml(desc)}" />
  <meta name="twitter:image" content="${OG_IMAGE_URL}" />
  <link rel="stylesheet" href="../styles.css" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <meta name="pybook-redirect" content="../index.html#${ch.id}" />
  <script defer src="../js/seo-redirect.js"></script>
</head>
<body>
  <main id="contenido" class="chapter-article" style="max-width:860px;margin:2rem auto;padding:0 1.25rem;">
    <p><a href="../index.html#${ch.id}">Abrir esta lección en la aplicación interactiva</a> · <a href="../index.html">Ir a la portada</a></p>
    <p><strong>${escapeHtml(modTitle)}</strong></p>
    ${/<h1\b/i.test(ch.html) ? "" : `<h1>${escapeHtml(ch.title)}</h1>`}
    <noscript>
      <p><strong>Nota:</strong> Puedes leer esta página sin JavaScript. Actívalo para usar las actividades interactivas.</p>
    </noscript>
    ${ch.id === "portada" ? ch.html.replaceAll('href="#m0-leccion-1"', 'href="m0-leccion-1.html"').replaceAll('href="#ingles-diagnostico"', 'href="../ingles/index.html"') : ch.html}
  </main>
</body>
</html>
`;

  fs.writeFileSync(path.join(leccionesDir, `${ch.id}.html`), pageHtml, "utf8");
}

// robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${BASE_URL}sitemap.xml
`;
fs.writeFileSync(path.join(ROOT, "robots.txt"), robotsTxt, "utf8");

function listInglesSitemapFiles() {
  const files = new Set(["ingles/index.html", "ingles/diagnostico.html"]);
  for (const catalogName of ["lessons.json", "listening.json", "speaking.json"]) {
    const fp = path.join(ROOT, "ingles/data", catalogName);
    if (!fs.existsSync(fp)) continue;
    const cat = JSON.parse(fs.readFileSync(fp, "utf8"));
    if (cat.diagnostic?.file) files.add(cat.diagnostic.file);
    for (const lvl of cat.levels || []) {
      for (const unit of lvl.units || []) {
        for (const lesson of unit.lessons || []) {
          if (lesson?.file) files.add(lesson.file);
        }
      }
    }
  }
  return [...files].filter((rel) => fs.existsSync(path.join(ROOT, rel)));
}

// sitemap.xml
const inglesFiles = listInglesSitemapFiles();
const urls = [
  { loc: BASE_URL, priority: "1.0" },
  ...pages.map((c) => ({
    loc: `${BASE_URL}lecciones/${c.id}.html`,
    priority: "0.7",
  })),
  ...inglesFiles.map((rel) => ({
    loc: `${BASE_URL}${rel}`,
    priority: "0.6",
  })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url>\n    <loc>${u.loc}</loc>${lastMod ? `\n    <lastmod>${lastMod}</lastmod>` : ""}\n    <priority>${u.priority}</priority>\n  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");

// 404.html
const knownIdsJson = JSON.stringify(pages.map((c) => c.id));
const notFoundHtml = `<!DOCTYPE html>
<html lang="es" data-theme="paper">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${CSP_META}
  ${REFERRER_META}
  <title>Página no encontrada — LibroInteractivo</title>
  <link rel="stylesheet" href="styles.css" />
  <meta name="pybook-base-url" content="${BASE_URL}" />
  <meta name="pybook-known-ids" content="${escapeHtml(knownIdsJson)}" />
  <script defer src="js/seo-redirect.js"></script>
</head>
<body>
  <main id="contenido" style="max-width:720px;margin:4rem auto;padding:0 1.5rem;">
    <h1>Página no encontrada (404)</h1>
    <p>La ruta solicitada no existe en <strong>LibroInteractivo</strong> o cambió de dirección.</p>
    <p><a href="${BASE_URL}" class="code-btn run-btn" style="display:inline-block;padding:10px 16px;text-decoration:none;">Volver a la portada</a></p>
  </main>
</body>
</html>
`;
fs.writeFileSync(path.join(ROOT, "404.html"), notFoundHtml, "utf8");

console.log(`✅ SEO generado: ${chapters.length} páginas en lecciones/, robots.txt, sitemap.xml y 404.html.`);
