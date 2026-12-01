# Estado Final del Proyecto (`python-book-es`)

**Fecha:** 2026-12-01 · **Rama:** `main`

## 1. Qué se construyó
- **Núcleo del libro (M0–M18):** 26 módulos progresivos (165 capítulos) en español con plantilla v2 (gancho breve, PRIMM, Predice, ≥ 2 trampas con error real, mini-quiz con opciones barajadas y retroalimentación por opción, resumen y práctica autocorregible), más proyectos integradores (P1–P4 y Mini Banco v1–v6).
- **Rutas opcionales de especialización (posteriores a M18):** Bases de datos (`mdb` con `sqlite3`, Mini Banco v7), Automatización (`mauto` con `argparse`, `pathlib`, Mini Banco v8), Web y APIs (`mweb` sin red con transporte inyectable y WSGI, Mini Banco v9) y Datos con biblioteca estándar (`mdatos` con `csv`, `statistics`, `Decimal`, Mini Banco v10).
- **Evaluación, Problem Sets y herramientas de aprendizaje:** 10 Problem Sets de Nivel 3 estilo CS50P (núcleo, portafolio y las 4 rutas, con casos ocultos y guía de diseño en 3 pasos), depurador universal paso a paso (`debug_trace`), verificador de estilo PEP 8 (`style_check`), certificado SVG verificable offline, diagnóstico inicial (`mdiag`), 5 exámenes acumulativos (`mexam`), repaso espaciado Leitner de 3 cajas y respaldo completo en JSON local (`js/eval.js` / `js/backup.js`).

## 2. Qué se verificó automáticamente y cómo
- **`npm run validate`:** sintaxis Python/JS, integridad de ejercicios, estructura HTML v2, **446/446** playgrounds, **1.085/1.085** soluciones contra sus tests y **376/376** análisis AST con **0 errores y 0 advertencias**, sin dependencias externas ni telemetría.
- **31 suites automatizadas en `npm test`:** `test:ast` (57 verificaciones anti-trampa), `test:hints`, `test:algo`, `test:storage`, `test:backup`, `test:eval`, `test:worker`, `test:manifest`, `test:search`, `test:stamp`, `test:sw`, `check:links` (0 enlaces rotos y cadena Mini Banco M13 → v10), `test:a11y`, `test:contrast` (WCAG 2.2 AA en los 4 temas), `test:stats`, `test:seo`, `test:baseline`, `test:pomodoro`, `test:css`, `test:content`, `test:text`, `test:widgets-load`, `test:fase2`, `test:fase3`, `test:fase4`, `test:judge-dom`, `test:paso1` `test:quiz-bias` y `test:concept-order`.
- **Calidad editorial y psicométrica verificada en CI:**
  - Barajado Fisher-Yates en renderizado de quizzes (`PyBook.shuffleQuizOptions`) y equilibrio de longitud en las **581 preguntas del libro** (31,5 % global, guardado por `test:quiz-bias <= 40 %`).
  - Tipografía 100 % verificada bajo licencia **SIL OFL-1.1** (STIX Two Text + JetBrains Mono), sin fuentes sin verificar.
  - Títulos `<h1>` unificados en M17–M18 (`Módulo N · Lección K:`) y nombres de archivo del VFS localizados al español (sin `cats.txt`, `pi_digits.txt`, etc.); la revisión de fondo de ejercicios de M1–M10 señalada en `docs/AUDITORIA_M1_M12.md` §5 sigue registrada como decisión editorial pendiente.
  - Densidad de prosa reducida: **0 oraciones > 40 palabras** en M1–M12 y ≤ 90 en todo el libro (reducción del ~79 % respecto a las 410 iniciales), más nota transparente de proporciones ilustrativas en M18-L1.

## 3. Qué NO se verificó y por qué
- **Prueba piloto con personas (`docs/PILOTO.md`):** las tablas P1–P5 siguen vacías; todavía no hay datos empíricos de aprendizaje con estudiantes reales, por lo que el libro **no declara eficacia medida** ni promesas de empleabilidad.
- **Navegador real con lector de pantalla:** la suite automática corre en Node/Python; la lectura interactiva con NVDA o VoiceOver sobre widgets (Leitner, simuladores, depurador) requiere verificación manual.

## 4. Riesgos y deuda conocida
1. **Riesgo principal:** falta de validación empírica con 3–5 aprendices reales usando el guion de `docs/PILOTO.md`.
2. **Accesibilidad manual:** validar widgets interactivos con NVDA/VoiceOver en navegador real.
3. **Dependencia inicial de CDN:** el núcleo del libro y datos se cachean con `sw.js`, pero la descarga inicial de Pyodide 0.26.4 desde jsDelivr requiere conexión la primera vez.
4. **Progreso en `localStorage`:** mitigado mediante exportar/importar JSON (`pybook_progress_export_v1`), sin sincronización en la nube.
5. **IDs históricos en M13–M18:** documentados en `docs/ARQUITECTURA.md` y conservados deliberadamente estables para no romper enlaces externos, páginas SEO ni progreso guardado.
6. **Extensión futura pendiente:** decisión sobre añadir rutas opcionales con `numpy`/`pandas` en entornos locales.
