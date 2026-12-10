# Inventario y Saneamiento de `innerHTML` / `insertAdjacentHTML` (T5)

Fecha de auditoría: 2026-12-09  
Alcance: `app.js`, `js/app/*.js`, `js/*.js`, `js/pomodoro/*.js`, `js/widgets/*.js`.

## Clasificación

- **(a) Contenido estático propio**: cadenas fijas del código fuente, HTML precompilado de capítulos (`data/mod*.js`) o limpieza (`= ""`).
- **(b) Datos del manifiesto o ejercicios**: títulos, IDs, unidades, pistas o código de referencia provenientes de `data/manifest.js`, `data/exercises.js`, `ingles/data/lessons.json` o `DOM` de lección.
- **(c) Entrada del usuario / runtime**: consulta de búsqueda, nombre de archivo del VFS, salida o errores de Python, mensajes de error y datos importados desde JSON/`localStorage`.

## Inventario Tabular

| Archivo | Función / Ubicación | Cat. | Mecanismo de saneamiento | Estado |
| --- | --- | --- | --- | --- |
| `js/app/html.js` | `setSafeHtml()` | (a)/(b)/(c) | Solo asigna `innerHTML` si recibe instancia `RawHtml` creada por `PyBook.html` o `PyBook.raw`; si no, usa `textContent`. | Seguro |
| `js/app/toast.js` | `showSwUpdateBanner()` | (a) | HTML estático propio sin interpolación. | Seguro |
| `js/app/nav.js` | `extractHeadings()` | (a) | Parsea HTML estático de capítulo para extraer `h2` (`textContent`). | Seguro |
| `js/app/nav.js` | `renderSidebar()` | (a)/(b) | Usa `PyBook.html` + `PyBook.setSafeHtml()` (auto-escapa títulos/IDs; `PyBook.raw` solo para SVGs/íconos propios). | Seguro |
| `js/app/progress.js` | `updateProgressUI()` | (a)/(b) | Usa `PyBook.setSafeHtml()` con `buildStatusIcon()` (SVG estático con números acotados). | Seguro |
| `js/app/search.js` | `highlightMatch()` | (c) | Escapa `before`, `hit`, `after` vía `PyBook.html` antes de envolver en `<mark>`. | Seguro |
| `js/app/search.js` | `runSearchQuery()` | (b)/(c) | Usa `PyBook.setSafeHtml()` + `PyBook.html` para `rawQuery`, `item.id`, `highlightMatch(...)`. | Seguro |
| `js/app/render.js` | `enhanceCodeBlocks()` | (b) | `highlightPython(codeEl.textContent)` escapa tokens HTML antes de colorear. | Seguro |
| `js/app/render.js` | `enhanceCodePlaygrounds()` | (b)/(c) | Usa `PyBook.setSafeHtml()` + `PyBook.html` en cabecera (`ed.file`) y errores de traza (`err.message`). | Seguro |
| `js/app/render.js` | `renderInglesChapter()` | (a)/(c) | HTML de lección autorado en `ingles/`; errores renderizados con `PyBook.setSafeHtml()` + `PyBook.html`. | Seguro |
| `js/app/render.js` | `renderChapter()` | (a)/(c) | HTML de capítulo autorado en `data/mod*.js`; errores de carga con `PyBook.setSafeHtml()` + `PyBook.html`. | Seguro |
| `js/backup.js` | `renderUnavailableBanner()`, `ensureToastElement()` | (a) | HTML estático propio sin interpolación; textos dinámicos vía `.textContent`. | Seguro |
| `js/backup.js` | Modal Leitner (`render()`) | (b)/(c) | `id` y `target.label` (incluyendo IDs importados desde JSON) escapados con `escSvg()`. | Seguro |
| `js/highlighter.js` | `sync()` | (c) | `highlightPython(textarea.value)` escapa `& < > " '` antes de insertar spans. | Seguro |
| `js/judge.js` | `enhanceExerciseJudges()` | (b)/(c) | `ex.title`, `fn`, `err.message`, `r.label`, `r.inputs`, `r.expected`, `r.actual`, `a.message` pasan por `escapeHtml()`. `ex.description` es HTML autorado del repositorio (cat. b). | Seguro |
| `js/pyodide.js` | `renderVfsPanel()` | (c) | Nombres de archivo (`n`) y contenido (`preview`) del VFS escapados con `escapeHtml()`. | Seguro |
| `js/pyodide.js` | `renderUnittestPanel()` | (c) | Conteos numéricos y `escapeHtml(hintEs)`. | Seguro |
| `js/pyodide.js` | `renderDebugPanel()` | (c) | `cur.func`, líneas de código, locales, `stdout` y `narration` pasan por `escapeHtml()` / `highlightPython()`. | Seguro |
| `js/pomodoro/ui.js` | `insertAdjacentHTML` / `innerHTML = ""` | (a) | Plantilla estática propia sin interpolación y limpieza de contenedores; entradas del usuario se renderizan vía `textContent`. | Seguro |
| `js/widgets/core.js` | Quizzes, diagnóstico y contenedores | (a)/(b) | `lid` y `title` en `missedMap` corregidos para usar `PyBook.escapeHtml()`; resto estático o vía `escapeHtml()`. | Corregido |
| `js/widgets/mod0..mod18.js` | Widgets interactivos de módulos | (a)/(b) | Cadenas propias, `highlightPython()` y `escapeHtml()` en textos dinámicos. | Seguro |

## Verificación automatizada

1. **Regla estática en `tools/test-a11y-static.mjs`**: falla si `app.js` o `js/app/*.js` contienen `innerHTML = \`...\`` con interpolaciones `${...}` sin `escapeHtml`, `escSvg`, `highlightPython` o `PyBook.html`.
2. **Pruebas unitarias XSS en `tools/test-xss.mjs` (`npm run test:xss`)**: verifican inyección con `<img src=x onerror=alert(1)>` en `PyBook.html`, `highlightMatch` (búsqueda), `backup.js` (importación JSON) y `pyodide.js` (`renderVfsPanel` en VFS).
