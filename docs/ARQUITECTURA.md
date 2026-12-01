# Arquitectura de `python-book-es`

Sitio web estático (sin servidor ni paso de *build* obligatorio en producción) servido desde GitHub Pages (`/python-book-es/`) o localmente con `python3 -m http.server`.

---

## 1. Mapa del repositorio: fuente de verdad vs. archivos generados

| Ruta | Tipo | Qué contiene |
| --- | --- | --- |
| `content/<mod>/<id>.html` | **Editable (fuente de verdad)** | HTML de las 165 lecciones. |
| `css/*.css` | **Editable (fuente de verdad)** | Parciales CSS (`temas`, `base`, `layout`, `lecciones`, `widgets`, `a11y`, `pomodoro`). |
| `js/widgets/core.js`, `mod0..18.js` | **Editable (fuente de verdad)** | Registro de widgets y módulos interactivos cargados bajo demanda. |
| `js/pomodoro/logic.js`, `ui.js` | **Editable (fuente de verdad)** | Lógica pura y UI diferida del temporizador Pomodoro. |
| `js/*.js`, `app.js`, `index.html` | **Editable (fuente de verdad)** | Shell de la app, almacenamiento (`storage.js`), cargador (`loader.js`), juez (`judge.js`) y worker Pyodide (`pyodide.worker.js`). |
| `data/mod*.js`, `data/intro.js` | **Generado (no editar HTML)** | Compilados por `tools/build-content.mjs` desde `content/*.html` (conservan metadatos y ejercicios). |
| `data/manifest.js`, `data/exercises/*.js`, `data/search-index.json` | **Generado** | Generados por `build:manifest`, `build:search` y sellados por `stamp-assets.mjs`. |
| `styles.css` | **Generado** | Concatenado por `tools/build-css.mjs` desde `css/*.css` (excepto `css/pomodoro.css`, cargado bajo demanda). |
| `lecciones/*.html`, `sitemap.xml`, `robots.txt`, `404.html`, `sw.js` | **Generado** | Páginas estáticas SEO y Service Worker generados por `build:seo` y `build:sw`. |
| `tools/` | **Scripts de validación y build** | `validate.mjs`, `test-*.mjs`, `build-*.mjs`, `smoke-browser.mjs`. |

---

## 2. Flujo de carga en el navegador

1. **Portada inicial (`index.html` + `data/manifest.js` + `app.js`):** carga únicamente los metadatos del índice, `js/storage.js`, `js/widgets/core.js`, `js/judge.js` y el shell mínimo.
2. **Al abrir una lección (`renderChapter` en `app.js`):**
   - `js/loader.js` (`ensureModule`) descarga bajo demanda el archivo `data/mod*.js` y `data/exercises/<mod>.js` correspondientes (con hash `?v=` de `assetHashes`).
   - En paralelo, `ensureWidgets(chapterMeta.widgets)` descarga solo los `js/widgets/mod*.js` que esa lección necesita.
3. **Ejecución Python (`js/pyodide.js` + `js/pyodide.worker.js`):** `ensurePyodide()` precalienta el Web Worker de forma no bloqueante cuando la lección contiene playgrounds o ejercicios.
4. **Pomodoro opcional (`ensurePomodoro`):** `css/pomodoro.css`, `js/pomodoro/logic.js` y `js/pomodoro/ui.js` se cargan solo al primer clic/foco en `#pomodoro-toggle` (o al arranque si existen datos guardados).

---

## 3. Cómo añadir contenido nuevo

- **Nueva lección:** crea `content/<mod>/<id>.html` siguiendo `docs/PLANTILLA_LECCION.md`, registra su metadata (`id`, `title`, `moduleId`) en el `data/*.js` del módulo, ejecuta `npm run build && npm test` y, si el cambio de baseline es intencionado, actualiza con `node tools/test-baseline.mjs --update`.
- **Nuevo ejercicio:** añádelo al bloque de ejercicios del módulo (con `id` único `ej-*`, `tests`, `solution` y `astChecks`), monta `<div class="exercise-mount" data-exercise-id="ej-..."></div>` en el HTML de la lección y ejecuta `npm run build && npm test`.
- **Nuevo widget:** crea `js/widgets/<clave>.js`, regístralo con `PyBook.widgets.register("<clave>", mountFn)`, usa el prefijo de ID correspondiente en el HTML de la lección y ejecuta `npm run build && npm test` (`test:manifest` verificará que esté enlazado y sin código muerto).
