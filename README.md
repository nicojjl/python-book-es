# El Lenguaje de Programación Python (`python-book-es`)

Libro web interactivo en español para aprender **Python 3** desde cero hasta nivel profesional, con tipografía estilo LaTeX, ejecución directa en el navegador (sin backend ni paso de *build*) y 376 ejercicios autocorregibles.

- **Sitio publicado en GitHub Pages:** https://nicojjl.github.io/python-book-es/
- **Repositorio:** https://github.com/nicojjl/python-book-es

## Plan de estudios (26 módulos: 19 del núcleo + 4 rutas + cierre)

### Python — Básico
- **Introducción:** Bienvenida y Hoja de Ruta
- **Módulo 0:** Antes de empezar a programar
- **Módulo 1:** Fundamentos de Python
- **Módulo 2:** Listas
- **Módulo 3:** Bucles, Rangos y Tuplas
- **Módulo 4:** Sentencias `if`
- **Módulo 5:** Diccionarios y Anidamiento
- **Módulo 6:** `input()` y Bucles `while`
- **Módulo 7:** Funciones
- **Módulo 8:** Clases
- **Módulo 9:** Archivos y Excepciones
- **Módulo 10:** Probar tu código

### Python — Intermedio
- **Módulo 11:** Python Pythónico
- **Módulo 12:** Funciones Avanzadas
- **Módulo 13:** POO Avanzada
- **Módulo 14:** Errores, Recursos y Datos

### Python — Profesional y Experto
- **Módulo 15:** Herramientas del Desarrollador
- **Módulo 16:** Algoritmos y Estructuras
- **Módulo 17:** Regex y Procesamiento de Texto
- **Módulo 18:** Concurrencia y Rendimiento

### Rutas de especialización, proyecto final y evaluación
- **Rutas opcionales (4):** Bases de datos (`mdb`), Automatización (`mauto`), Web y APIs (`mweb`) y Datos (`mdatos`).
- **Cierre y evaluación (3):** Proyecto final (`mportafolio`), Evaluación diagnóstica (`mdiag`) y Exámenes acumulativos (`mexam`).

## Funcionalidades actuales

- **Ejecución de Python 3 en el navegador (Pyodide v0.26.4):** Web Worker aislado con cancelación de bucles infinitos y soporte para `input()` interactivo en línea.
- **Juez local con análisis AST (`js/judge.js` + `js/pyodide.worker.js`):** evalúa casos de prueba visibles y ocultos (incluyendo `unittest` y proyectos multi-archivo) y verifica reglas estructurales sobre el árbol sintáctico (`ast` y `tokenize`) para evitar soluciones hardcodeadas.
- **Sistema de archivos virtual (VFS):** precarga archivos de práctica (`alicia.txt`, `constantes_pi.txt`, `gatos.txt`, `perros.txt`, `bitacora_python.txt`, `numeros.json`, `text_files/saludo.txt`) con persistencia en `localStorage` y botón de reinicio.
- **Widgets interactivos bajo demanda (`js/widgets/core.js` y `js/widgets/mod0..18.js`):** visualizadores de memoria y flujo, laboratorios de listas/diccionarios/slices, depurador paso a paso, simulador de Git, gráficos de complejidad Big-O, árboles BST, recorridos BFS/DFS, simulador de concurrencia y cuestionarios integrados.
- **4 temas visuales:** *Papel* (`paper`), *Claro* (`light`), *Oscuro* (`coal`) y *Noche* (`ayu`).
- **Temporizador Pomodoro integrado:** reloj en el topbar con anillo SVG, presets, duraciones configurables y alerta sonora mediante Web Audio API.
- **Progreso, Leitner y respaldo local:** autoguardado unificado en `localStorage` (`js/storage.js`), repaso espaciado Leitner de 3 cajas (`js/eval.js`) y exportación/importación JSON con avisos proactivos (`js/backup.js`).
- **Modo sin conexión (PWA / Service Worker):** caché de interfaz y datos mediante `sw.js` y `manifest.webmanifest`, con botón de descarga manual y aviso de nueva versión.
- **Accesibilidad WCAG 2.2 AA:** landmarks semánticos, salida de editores con `Escape` + `Tab` / `Ctrl+M`, anuncios `aria-live`, contraste verificado en los 4 temas y soporte `prefers-reduced-motion` / `forced-colors` (`docs/ACCESIBILIDAD.md`).

## Cómo ejecutar en local

El sitio es 100 % estático (sin paso de compilación). Requiere servirse por HTTP para que el Web Worker de Pyodide cargue correctamente:

```bash
git clone https://github.com/nicojjl/python-book-es.git
cd python-book-es
python3 -m http.server 8000
```

Luego abre `http://localhost:8000` en tu navegador.

## Validador automático e informe de métricas

Requiere **Node.js ≥ 18** (CI usa Node 20) y **Python 3** (CI usa Python 3.12), sin dependencias externas de `npm`:

```bash
# Ejecuta todas las comprobaciones (sintaxis, ejercicios, playgrounds, AST, HTML)
npm run validate

# Imprime el informe de palabras, secciones, callouts, playgrounds, widgets y ejercicios
npm run report
```

El flujo de GitHub Actions (`.github/workflows/validate.yml`) ejecuta `npm run validate` automáticamente en cada `push` y `pull_request`.

### Prueba de humo en navegador (manual)

Para comprobar en navegador real que ninguna lección arroja errores de consola y que todos los widgets `.viz-card` renderizan contenido:

1. Levanta el servidor local (`python3 -m http.server 8000`).
2. Abre la consola de DevTools en `http://localhost:8000` o ejecuta un script con Playwright/Chromium que recorra cada `#<id>` de `window.BOOK_CHAPTERS` y verifique `console.error === 0` y `el.textContent.trim().length > 0` en cada `.viz-card[id]`.

## Dependencias externas

- **Pyodide (`v0.26.4`):** fijado en `js/pyodide.worker.js` (`https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js`). **Nota de seguridad:** los Web Workers cargados con `importScripts()` no admiten atributos SRI (`integrity`), por lo que la versión se fija explícitamente a `v0.26.4`.
- **Computer Modern Web Font:** fijada al commit inmutable `e9977be1283466992a2dede47a342655d8426fee` en jsDelivr (no se vendorizó en el repo porque el repositorio de origen no declara archivo de licencia explícito).
- **Google Fonts:** `JetBrains Mono` y `STIX Two Text`.

## Estructura del repositorio

- `content/<mod>/<id>.html`: HTML fuente de las 165 lecciones.
- `css/*.css`: parciales de estilos compilados en `styles.css` (más `css/pomodoro.css` diferido).
- `js/`: núcleo de la app (`storage.js`, `loader.js`, `judge.js`, `pyodide.js`), `js/widgets/` (carga bajo demanda) y `js/pomodoro/` (carga diferida).
- `data/`: artefactos generados (`intro.js`, `mod*.js`, `manifest.js`, `exercises/*.js`, `search-index.json`).
- `lecciones/`: 165 páginas estáticas SEO (`sitemap.xml`, `robots.txt`, `404.html`).
- `docs/`: arquitectura (`ARQUITECTURA.md`), decisiones (`DECISIONES.md`), accesibilidad (`ACCESIBILIDAD.md`) y estado (`ESTADO_FINAL.md`).

## Flujo de trabajo al editar

El sitio publicado no requiere paso de *build* en el servidor, pero cuando edites capítulos, ejercicios, CSS o JavaScript antes de hacer *commit*, ejecuta:

```bash
# Compila content/*.html, css/*.css, manifiesto, búsqueda, SEO, hashes ?v=... y sw.js
npm run build

# Ejecuta las 23 suites (AST, enlaces, accesibilidad, contraste, SEO, baseline, etc.)
npm test
```

## Cómo contribuir

Consulta [`CONTRIBUTING.md`](CONTRIBUTING.md) para ver el flujo de ramas, `npm run build`, `npm test` y la aceptación de licencias.

## Licencias y avisos de terceros

- **Código fuente** (HTML, CSS, JavaScript y scripts en `tools/`): licencia **MIT** (ver [`LICENSE`](LICENSE)).
- **Contenido educativo** (textos de lecciones, enunciados, pistas y cuestionarios): licencia **CC BY 4.0** (ver [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)).
- **Dependencias externas y recursos de práctica:** ver [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
