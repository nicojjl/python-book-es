# Registro de cambios (`CHANGELOG`)

El formato sigue la convención [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y [Versionado Semántico](https://semver.org/lang/es/).

## [1.0.0] — 2026-12-01

### Añadido
- **Contenido completo:** 26 módulos (`19` del núcleo M0–M18, `4` rutas opcionales de especialización, proyecto final, evaluación diagnóstica y exámenes acumulativos), `165` lecciones y `366` ejercicios autocorregibles con Pyodide `v0.26.4` y juez AST.
- **Rendimiento y modo sin conexión:** carga perezosa por módulo (`js/loader.js`), índice de búsqueda precompilado (`data/search-index.json`), Service Worker (`sw.js`) y manifiesto PWA (`manifest.webmanifest`).
- **Almacenamiento unificado y respaldo:** `js/storage.js`, avisos proactivos (`js/backup.js`) y repaso espaciado Leitner de 3 cajas (`js/eval.js`).
- **Accesibilidad WCAG 2.2 AA:** landmarks semánticos, `skip-link`, salida de editores con `Escape` + `Tab` / `Ctrl+M`, regiones `aria-live`, contraste verificado en los 4 temas y `docs/ACCESIBILIDAD.md`.
- **SEO y licencias:** `165` páginas estáticas en `lecciones/`, `sitemap.xml`, `robots.txt`, `404.html`, imagen Open Graph (`assets/og-image.png`), licencia **CC BY 4.0** para el contenido (`LICENSE-CONTENT.md`), **MIT** para el código (`LICENSE`) y `THIRD_PARTY_NOTICES.md`.
