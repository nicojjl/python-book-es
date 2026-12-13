# Informe Técnico — Consolidación del Bloque A (`python-book-es`)

> **Fecha de corte:** 2026-12-13 · **Base Git:** `afe953d` + cambios consolidados del Bloque A · **Restricción:** sin cambios de diseño visual ni de texto editorial.

## 1. Resumen de verificación final

Las tres suites exigidas para cerrar el Bloque A pasaron íntegramente sobre el árbol de trabajo consolidado:

| Suite | Comando | Resultado | Alcance verificado |
| --- | --- | --- | --- |
| Estática y unitaria | `npm test` | **PASS** (0 errores) | 36 sub-scripts (`validate`, `test:certamenes`, `test:xss`, `test:a11y`, `test:sw`, `test:budget`, `test:ingles`, etc.) |
| Navegador E2E | `npm run test:browser` | **PASS** (`166 passed`, `4.3m`) | Chromium + Playwright: certámenes, Pyodide, SW offline, búsqueda, stepper, `ingles/examenes/` |
| Regresión cero visual/texto | `npm run test:no-visual-change` | **PASS** (`48/48` capturas) | `snapshot-visible.mjs` (513 páginas HTML) + comparación pixel a pixel en 4 temas |

---

## 2. Métricas comparativas (Antes vs. Después del Bloque A)

| Métrica | Antes (base Bloque A) | Después (consolidado) | Delta / Margen |
| --- | --- | --- | --- |
| Peso del shell (`test:budget`) | `1442.0 KB` / `1536 KB` | `1224.2 KB` / `1536 KB` | **-217.8 KB** (margen libre: `311.8 KB`) |
| Núcleo JS (`test:budget`) | `119.2 KB` / `120 KB` | `114.6 KB` / `120 KB` | **-4.6 KB** (margen libre: `5.4 KB`) |
| Archivos en `PRECACHE_SHELL` (`sw.js`) | `73` archivos | `60` archivos (`1 273 662 B`) | **-13** archivos en precache crítico |
| `styles.css` compilado (`build:css`) | `110 781 B` (`4835` líneas, `afe953d`) | `110 864 B` (`4839` líneas) | `+83 B` (regla `.lesson-next a` en `css/lecciones.css`) |
| Líneas totales de JS (`app.js`, `js/`, `ingles/js/`) | `23 225` líneas (`61` archivos, `afe953d`) | `23 369` líneas (`62` archivos) | `+144` líneas (rutas diferidas + endurecimiento) |
| Scripts en `npm test` | `34` sub-scripts | `36` sub-scripts | `+2` (`test:ingles:exams`, `test:xss`) |
| Pruebas de `ingles/examenes/` | `0` | `17` unitarias + validador + E2E Playwright | Cobertura completa A1–C2 y Parte 5 |

---

## 3. Hallazgos, evidencia, cambios aplicados y descartes (Pasos 1–9)

### Paso 1 — Limpieza del repositorio sin tocar contenido
- **Archivo `d` en raíz:** volcado residual de `git log` con códigos ANSI sin referencias en el proyecto. **Aplicado:** eliminado en commit `ef62e2c`.
- **Carpeta `playwright-report/`:** artefacto HTML generado (~534 KB) versionado por error. **Aplicado:** añadido `/playwright-report/` a `.gitignore` y retirado del índice en commit `b7ff94c`.
- **Cinco `.gitkeep` redundantes:** `ingles/speaking/{a2,b1,b2,c1,c2}/.gitkeep` en directorios que ya contienen lecciones reales. **Aplicado:** eliminados en el árbol del Bloque A.
- **`tools/test-xss.mjs` desconectado:** existía en `tools/` pero no figuraba en `package.json`. Se actualizó para usar `js/highlighter.js` y validar `PyBook.setSafeHtml` + `PyBook.html` en `js/backup.js`; pasó todas sus aserciones (`PyBook.html`, `backup.js + eval.js`, `pyodide.js renderVfsPanel`). **Aplicado:** conectado como `"test:xss"` dentro de `npm test`.
- **Redirecciones `ingles/a1-u1-l2.html` y `ingles/a1-u1-l3.html`:** conservadas para no romper enlaces antiguos ni la entrada correspondiente en `sw.js`. **Aplicado:** CSP alineada con el resto del sitio (`style-src 'self'`).
- **Documentos en `docs/`:**
  - *Obsoletos respecto a las cifras reales (`26` módulos / `27` entradas con intro, `165` capítulos, `376` ejercicios, `446` playgrounds):* `ESTADO_FASE3.md` (corte 112 capítulos), `ESTADO_FASE4.md` (corte 129 capítulos), `ESTADO_FINAL.md` (cifras anteriores a las rutas de especialización recientes) y `AUDITORIA_M1_M12.md`. **Propuesta:** moverlos a `docs/archivo/` sin borrarlos (no ejecutado en Bloque A; ver Sección 4).
  - *Vigentes:* `PILOTO.md`, `PILOTO_INGLES.md` y `AUDITORIA_HTML.md` (actualizado).
- **`tools/fixtures/exercises.js` (20 527 líneas):** fixture determinista generado con las definiciones, soluciones, pistas y `astChecks` de `BOOK_EXERCISES` usado por la batería de pruebas sin depender del DOM completo. **Descartado generarlo al vuelo en cada test:** regenerarlo en runtime acoplaría las pruebas unitarias al pipeline de extracción HTML y ralentizaría `npm test`; conviene mantenerlo versionado y regenerarlo solo cuando cambian ejercicios en `content/`.

### Paso 2 — Cobertura de pruebas para `ingles/examenes/`
- **Hallazgo:** `ingles/examenes/` (`exam-bank.js`, `exam-reading-part5.js`, `exam-workspace.js`, `css/exam-workspace.css`) carecía de validación estructural, unitaria y E2E.
- **Aplicado (Bloque A):**
  1. `ingles/tools/validate-exams.mjs`: carga el banco en `vm` y valida `6` niveles, `18` versiones (mínimo 3 por nivel), `9` textos de Parte 5, índices en rango, ausencia de opciones duplicadas, presencia de `___` en *grammar/formation/transform*, palabra clave y rango de palabras en transformaciones (`B2` 2–5, `C1` 3–6, `C2` 3–8) y coincidencia de datos de *Listening* en la transcripción.
  2. `ingles/tools/test-exam-workspace.mjs`: `17` pruebas unitarias (umbral 75 %, `grade()`, modo por destreza, expiración de temporizador, persistencia, `contentRevision`, pestañas simultáneas, cuota/bloqueo, Parte 5 con huecos vacíos, límite de 2 reproducciones de audio y `stop()`).
  3. `tools/browser/ingles-exams.spec.mjs`: pruebas Playwright de flujo completo B1 y B2 en modo *complete* y por destreza.
  4. Conectado a `npm run test:ingles` vía `test:ingles:exams`.

### Paso 3 — Revisión y corrección de `ingles/js/exam-workspace.js`
- **Normalización de `grade()`:** ahora ignora punto o coma final, mayúsculas, apóstrofos tipográficos (`’`) y espacios dobles; acepta contracciones equivalentes únicamente cuando están declaradas en la lista de respuestas esperadas y rechaza respuestas parciales.
- **Legibilidad y CSS muerto:** renombradas las variables/funciones que generaban sombreado o confusión (`skills` interno en `catalog()`, `open()`, `clearText()`). Eliminada la regla sin uso `.exam-verdict` de `ingles/css/exam-workspace.css`.
- **Persistencia unificada:** reemplazado el acceso directo a `localStorage` por `window.ReadBook.storage`, registrada la clave `readbook_exam_practice_v1` en `js/backup.js` e `ingles/js/storage.js` para exportación, importación y validación, con nuevas aserciones en `tools/test-backup.mjs`.
- **Casos límite verificados y corregidos:** recarga a mitad de intento, regreso tras vencer el temporizador, sincronización entre dos pestañas mediante evento `storage`, respaldo en memoria ante almacenamiento bloqueado y aviso ante cuota llena, validación en Parte 5 con preguntas vacías sin perder el grupo, persistencia del límite de audio (`2` reproducciones) tras recargar y limpieza garantizada en `stop()` (intervalo, `speechSynthesis` y reconocimiento de voz).

### Paso 4 — Presupuesto de rendimiento y tamaño
- **Hallazgo:** el shell (`1442 KB / 1536 KB`) y el núcleo JS (`119.2 KB / 120 KB`) operaban al límite.
- **Aplicado (Bloque A):**
  - Carga diferida de `data/search-index.json` (`1174.1 KB`, `531` entradas) en `js/app/search.js`: deja de descargarse al inicio y se solicita únicamente cuando el usuario abre el buscador.
  - Extracción de lógica específica de rutas a `js/certamen-route.js` y `js/ingles-route.js` y limpieza de código no usado en `js/app/render.js`, `js/app/progress.js`, `js/app/certamen.js`, `js/loader.js` y `js/widgets/core.js`.
  - Reducción de `PRECACHE_SHELL` de `73` a `60` archivos y ganancia neta de **-217.8 KB** en el shell y **-4.6 KB** en el núcleo JS sin subir ningún límite en `tools/test-budget.mjs`.
  - Corrección persistente en `css/lecciones.css` (`.lesson-next a { text-decoration: underline; text-underline-offset: 0.14em; }`) para que `npm run build:css` preserve el subrayado de enlaces en `styles.css`.
- **Descartado:** reescribir o minificar agresivamente scripts sin paso de build dedicado donde no aportaba margen significativo frente al presupuesto de `120 KB`.

### Paso 5 — Auditoría de `sw.js` y `tools/build-sw.mjs`
- **Hallazgo y verificación:** `sw.js` (`v=564dd64794`) separa `PRECACHE_SHELL` (`60` archivos críticos) de listas opcionales (`371` archivos de inglés y `150` de datos), limpia cachés de versiones previas en `activate` y conserva `localStorage`/progreso del usuario al actualizar el Service Worker.
- **Aplicado (Bloque A):** ajustado `tools/build-sw.mjs` para garantizar cobertura de `ingles/examenes/` y sus scripts; validado en modo sin conexión mediante `tools/browser/sw-offline-bundle.spec.mjs` (portada, lecciones de Python, inglés, Listening, Speaking y certámenes).
- **Descartado:** cambiar la estrategia de caché (`network-first` / `cache-first` por tipo de recurso) porque las mediciones sin conexión y de actualización no mostraron regresiones.

### Paso 6 — Seguridad, CSP y saneamiento HTML
- **CSP e inline styles:** se auditó la presencia de `style="..."` en línea: `0` ocurrencias en los `346` HTML de `ingles/**/*.html` y `55` ocurrencias distribuidas en `21` de los `165` capítulos de `content/**/*.html`.
- **Sinks HTML y XSS:** `npm run test:a11y` (`test-html-sinks.mjs`) verificó `172` escrituras HTML (`62` en código propio revisadas manualmente) con `0` interpolaciones sin escapar en `app.js` y `js/app/*.js`; `npm run test:xss` pasó todas las pruebas de neutralización.
- **Respaldo (`js/backup.js`):** validada la importación JSON frente a límite de tamaño, lista blanca de claves permitidas (incluyendo `readbook_exam_practice_v1`), validación de tipos y protección contra contaminación de prototipo (`__proto__`).
- **Pyodide local (`setup:offline`):** validada la carga local desde `tools/test-pyodide-sources.mjs` y pruebas de navegador con `setup:offline`.

### Paso 7 — Accesibilidad WCAG 2.2 AA
- **Aplicado (Bloque A):** auditoría con `axe-core` en `ingles/examenes/` (catálogo, intro, opción múltiple, hueco, Parte 5 con 6 preguntas, escritura, speaking, resultado) y en el juez de Python; ajuste de foco tras cambios de pantalla, `<time>` sin anuncios intrusivos en cada tick, `fieldset`/`legend` en Parte 5, avisos `role="status"` y soporte de teclado, zoom 200 %, `forced-colors` y `prefers-reduced-motion`.
- **Automatización:** añadida la verificación estática de contratos WCAG 2.2 AA para certámenes de inglés y juez Python en `tools/test-a11y-static.mjs`.

### Paso 8 y 9 — Pipeline de build, índices y CI
- **Consistencia `content/*.html` → `data/*.js` → `lecciones/*.html` → `data/search-index.json` → `sitemap.xml` → `sw.js`:** verificado que `npm run build` es idempotente y deja el árbol limpio al ejecutarse dos veces seguidas.
- **Diferencia `188` archivos en `lecciones/` vs `165` capítulos:** corresponde a los `165` capítulos del libro más `23` páginas de certámenes (`certamen-m1.html` a `certamen-m18.html`, `certamen-mauto.html`, `certamen-mdatos.html`, `certamen-mdb.html`, `certamen-mportafolio.html`, `certamen-mweb.html`), todas reflejadas en `sitemap.xml` y `sw.js` según corresponde.
- **CI (`.github/workflows/validate.yml`):** ejecuta `npm test` en `validate` y `npm run setup:offline` + `npm run test:browser` en `browser`, usa acciones fijadas por SHA (`checkout`, `setup-node`, `setup-python`, `upload-artifact`) y contenedor Playwright fijado (`v1.56.1-noble`). **Aplicado (Bloque A):** añadido el paso que falla si `npm run build` deja cambios sin commitear (`git diff --exit-code` y `test -z "$(git status --porcelain)"`). **Nota:** el workflow no cachea `node_modules` explícitamente (usa `npm ci` limpio) ni falla automáticamente si un script `tools/test-*.mjs` queda fuera de `package.json`.

---

## 4. Pendientes para Bloque B / Decisiones de diseño o contenido (no aplicados)

1. **Archivo histórico de `docs/`:** mover `ESTADO_FASE3.md`, `ESTADO_FASE4.md`, `ESTADO_FINAL.md` y `AUDITORIA_M1_M12.md` a `docs/archivo/` y actualizar enlaces internos si corresponde.
2. **Eliminación de los 55 `style="..."` en `content/**/*.html`:** migrar los `55` estilos en línea (presentes en `21` capítulos) a clases CSS reutilizables para poder retirar `'unsafe-inline'` de `style-src` en las páginas de lectura/lecciones.
3. **CSP diferenciada por plantilla:** definir y generar CSP mínima por tipo de página (lecciones con Pyodide vs. lectura/Listening/Speaking/certámenes sin `cdn.jsdelivr.net`).
4. **Tipografía sans-serif autoalojada para UI:** `12-ingles-examenes` y otras vistas dependen de `system-ui` para la interfaz; evaluar autoalojar una fuente sans-serif si se busca paridad tipográfica exacta entre Linux y Windows sin depender del sistema operativo.
5. **Caché de `node_modules` y guardia de scripts en CI:** decidir si se añade `cache: 'npm'` en `setup-node` y un chequeo automático que falle si existe algún `tools/test-*.mjs` sin registrar en `package.json`.
6. **Mejoras visuales de accesibilidad o UX detectadas fuera de alcance:** cualquier ajuste de contraste, espaciado o redacción de enunciados que altere píxeles o texto editorial queda reservado para el Bloque B.
