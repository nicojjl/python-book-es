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

---

## 4. Convención histórica de IDs en M13–M18

Durante la expansión del bloque avanzado se intercalaron lecciones nuevas entre capítulos ya publicados. Para no romper URLs compartidas, páginas estáticas de `lecciones/*.html` ni el progreso guardado en `localStorage`, los IDs originales se mantienen estables aunque su sufijo numérico no coincida con el número de lección visible en el título:

| Módulo | IDs con sufijo corto (`-lN`) | Nota para mantenedores |
| --- | --- | --- |
| `mod-13` | `m13-l2` (Lección 2), `m13-l5` (Lección 5) | `m13-leccion-2` corresponde a la Lección 3; `m13-leccion-4` a la Lección 6. |
| `mod-14` | `m14-l2` (Lección 2), `m14-l6` (Lección 6) | `m14-leccion-2..4` corresponden a las Lecciones 3–5. |
| `mod-15` | `m15-l2` (Lección 2) | `m15-leccion-2..5` corresponden a las Lecciones 3–6. |
| `mod-16` | `m16-l3` (Lección 3), `m16-l7` (Lección 7) | `m16-leccion-3..6` corresponden a las Lecciones 4–6 y 8. |
| `mod-17` | `m17-l2` (Lección 2), `m17-l4` (Lección 4) | `m17-leccion-2..3` corresponden a las Lecciones 3 y 5. |
| `mod-18` | `m18-l5` (Lección 5) | `m18-leccion-5` corresponde a la Lección 6. |

**Regla:** no renombrar estos IDs sin incluir una capa de migración automática para `pybook_completed_v1` y redirecciones en `lecciones/*.html`.
