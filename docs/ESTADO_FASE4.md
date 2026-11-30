# Estado de Cierre — Fase 4 (`python-book-es`)

**Fecha:** 2026-11-30 · **Alcance:** Módulos 13 a 18 + Mini Banco v1–v6 + Proyecto Final del Libro.

## 1. Qué se logró

- **Cobertura v2 al 100 % en los 18 módulos:** todas las lecciones y proyectos de M0–M18 cumplen la plantilla v2 (`docs/PLANTILLA_LECCION.md`), con 900–1.300 palabras de prosa por lección, bloques `.lesson-meta`, `.predict-box`, ≥ 2 `callout-trap` con salidas reales de Python 3.12, mini-quizzes de 3 preguntas con `data-feedback` y resúmenes ampliados (≥ 400 palabras con `<h2>`).
- **Cifras finales del libro:** **19 módulos** (M0–M18), **129 capítulos**, **289 ejercicios autocorregibles**, **352 playgrounds ejecutables**, **751 pruebas funcionales**, **289/289 validaciones AST**, **47/47 pruebas unitarias AST anti-trampa**, **7/7 pruebas de pistas**, **7/7 pruebas algorítmicas**, **0 errores**, **0 warnings**, **0 SKIP** y **0 ejercicios legacy en M1–M18** (`M1–M12 legacy=0, M13–M18 legacy=0`).
- **Cadena Mini Banco M13 → M18 continua y verificada:** cada módulo (v1 en M13 hasta v6 en M18) extiende la versión previa sin reescribir interfaces públicas (`docs/MINIBANCO.md`), culminando en ingesta de extractos de texto con regex (M17) y procesamiento concurrente protegido con `asyncio.Lock` y `Semaphore` (M18) sobre `IndiceCuentas` (M16).
- **Honestidad pedagógica en Pyodide 0.26.4:** en M15 (herramientas externas) y M18 (`threading`/`multiprocessing`), todo lo que no corre de forma nativa en WebAssembly se reproduce con modelos deterministas de la biblioteca estándar explícitamente rotulados y acompañados de bloques de referencia para CPython 3.12 local; `asyncio` corre de verdad sin depender de tiempos de reloj.
- **Proyecto Final del Libro (`docs/PROYECTO_FINAL.md`):** integrado en M18-L6 con enunciado, objetivos, criterios de aceptación y rúbrica de autoevaluación de 5 ítems conectando M1–M18.
- **Integridad garantizada:** 0 IDs de capítulos, widgets o ejercicios perdidos respecto a `main` y 0 enlaces internos rotos entre los 129 capítulos.

## 2. Qué no se pudo verificar

- **Prueba piloto con personas (`docs/PILOTO.md`):** el guion está documentado pero aún no registra sesiones con estudiantes reales.
- **Revisión visual e interactiva manual con teclado en navegador real** en los 4 temas (`paper`, `light`, `coal`, `ayu`) sobre los 5 widgets de M18 (no se modificó su código JS/CSS en este lote).
- **Ejecución paralela real con hilos/procesos POSIX** dentro del navegador (limitación arquitectónica de Pyodide 0.26.4 WASM, mitigada con referencias verificadas para CPython 3.12 local).

## 3. Riesgos abiertos y próximos pasos

- **Riesgo principal:** ausencia de validación empírica con usuarios reales en `docs/PILOTO.md` (dificultad percibida, claridad de pistas y tiempos reales de lectura).
- **Fuera de alcance de Fase 4 (pendientes para fases futuras):** nuevas rutas de especialización (datos, web/APIs, ML), auditoría completa de accesibilidad WCAG, modo sin conexión (Service Worker/PWA), eventual migración de fuentes a Markdown, y decisiones formales de licencia y originalidad editorial.
