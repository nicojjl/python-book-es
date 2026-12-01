# Estado Final del Proyecto (`python-book-es`)

**Fecha:** 2026-11-30 · **Rama de cierre:** `fase-5-5e`

## 1. Qué se construyó
- **Núcleo del libro (M0–M18):** 26 módulos progresivos en español con plantilla v2 (gancho ≤ 120 palabras, PRIMM, Predice, ≥ 2 trampas con error real, mini-quiz de 3 preguntas con retroalimentación por opción, resumen y práctica autocorregible), más proyectos integradores (P1–P4 y Mini Banco v1–v6).
- **Rutas opcionales de especialización (posteriores a M18):** Bases de datos (`mdb` con `sqlite3`, Mini Banco v7), Automatización (`mauto` con `argparse`, `pathlib`, Mini Banco v8), Web y APIs (`mweb` sin red con transporte inyectable y WSGI, Mini Banco v9) y Datos con biblioteca estándar (`mdatos` con `csv`, `statistics`, `Decimal`, Mini Banco v10).
- **Portafolio y Evaluación:** `mportafolio` (3 opciones en `docs/PORTAFOLIO.md`, arnés automático parcial de 6 pruebas para Opción A y rúbrica 8×4), `mdiag` (diagnóstico orientativo de 16 preguntas), `mexam` (5 exámenes acumulativos + `docs/COMPETENCIAS.md`), repaso espaciado Leitner de 3 cajas y respaldo completo en JSON local (`js/eval.js`).

## 2. Qué se verificó automáticamente y cómo
- `npm run validate`: sintaxis Python/JS, integridad de ejercicios, estructura HTML v2 (conteo de palabras, secciones, trampas, quizzes, playgrounds), **445/445** playgrounds, **985/985** soluciones contra sus tests y **366/366** análisis AST sin dependencias externas ni telemetría.
- Suites unitarias y auditoría: `test:ast` (rechazo real de trampas por módulo), `test:hints` (pistas y desbloqueo), `test:algo` (dependencias M0), `test:eval` (Leitner + import/export JSON incluyendo rechazo de archivos corruptos), `check-links-and-chain` (enlaces internos y cadena Mini Banco M13 → v10) y `audit` (`0` lecciones legacy en M1–M18).

## 3. Qué NO se verificó y por qué
- **Prueba piloto con personas (`docs/PILOTO.md`):** las tablas P1–P5 están vacías; no hay datos empíricos de aprendizaje, por lo que el libro **no declara eficacia** ni promesas de empleabilidad.
- **Navegador real con lector de pantalla y 4 temas CSS:** la suite automática corre en Node/Python; la revisión visual de los 4 temas, foco por teclado y lectura con lector de pantalla real requiere prueba manual interactiva.

## 4. Riesgos y deuda conocida
1. **Riesgo principal:** falta de validación empírica con aprendices reales (`docs/PILOTO.md`).
2. **Accesibilidad real:** validar widgets interactivos (Leitner, gráficos SVG/texto, simuladores) con NVDA/VoiceOver.
3. **Modo sin conexión:** implementado mediante `sw.js` y `manifest.webmanifest` (el núcleo del libro y datos se cachean localmente; la descarga inicial de Pyodide 0.26.4 desde jsDelivr requiere conexión la primera vez).
4. **Progreso en `localStorage`:** mitigado mediante exportar/importar JSON (`pybook_progress_export_v1`), sin sincronización en la nube.
5. **Deuda resuelta y abierta:** ya quedaron resueltos la licencia del contenido (**CC BY 4.0** en `LICENSE-CONTENT.md`), la modularización de widgets (`js/widgets/`), Pomodoro diferido (`js/pomodoro/`), parciales CSS (`css/*.css`), lecciones en `content/*.html`, modo sin conexión (`sw.js`), SEO (`lecciones/*.html`) y accesibilidad estática (`docs/ACCESIBILIDAD.md`). Siguen abiertos únicamente la validación empírica con personas (`docs/PILOTO.md`), la prueba manual con lectores de pantalla reales (NVDA/VoiceOver) y la decisión futura sobre rutas con `numpy`/`pandas`.
