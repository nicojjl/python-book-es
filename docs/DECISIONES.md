# Registro de Decisiones — Fase 1 (`fase-1-pedagogia`)

Este archivo documenta las decisiones prácticas tomadas ante ambigüedades o hallazgos durante la Fase 1.

## D1. Nuevos IDs de ejercicios en M1-L1 (`ej-m1-1-1`, `ej-m1-1-2`, `ej-m1-1-3`)
- **Contexto:** Al auditar `data/mod1_part1.js`, `m1-leccion-1` no tenía ningún ejercicio montado (los ejercicios heredados `ej-2-1` y `ej-2-2` pertenecen a `m1-leccion-2`).
- **Decisión:** Conservar intactos todos los IDs heredados de M1-L2 en adelante y crear tres ejercicios nuevos y originales para M1-L1 con los IDs `ej-m1-1-1` (★), `ej-m1-1-2` (★★) y `ej-m1-1-3` (★★★).
- **Impacto:** Ningún progreso previo en `localStorage` se ve afectado; el total de ejercicios del libro sube de 202 a 205.

## D2. Soporte simultáneo de `.exercise-judge` y `.exercise-mount` en `js/judge.js`
- **Contexto:** Durante el Paso 0 se detectó que `js/judge.js:141` solo consultaba `.exercise-judge`, mientras que M8–M18 montan ejercicios con `<div class="exercise-mount" data-exercise-id="...">`.
- **Decisión:** Ampliar el selector en `js/judge.js` a `.exercise-judge, .exercise-mount` (y la guarda de `app.js:402` a `.exercise-judge, .exercise-mount`).
- **Impacto:** 100 % retrocompatible; corrige un bug real y permite que tanto lecciones legacy como v2 monten sus ejercicios sin duplicar clases.

## D3. Extracción de lógica pura de pistas en `js/hints-logic.js`
- **Contexto:** Se requieren tests unitarios puros (sin navegador) para el sistema de pistas y desbloqueo de solución, sin introducir dependencias ni paso de build.
- **Decisión:** Colocar la lógica pura (revelar pista, contar intentos fallidos, comprobar desbloqueo de solución tras `≥ 3` fallos o todas las pistas vistas, y formatear estrellas de nivel) en `js/hints-logic.js` con soporte dual: se adjunta a `window.PyBook` en el navegador y exporta funciones en entornos CommonJS/ESM o `vm` para Node (`tools/test-hints.mjs`).
- **Claves de `localStorage` nuevas y versionadas:** `pybook_hints_used_v1` (mapa `{ [exId]: cantidadPistasReveladas }`) y `pybook_attempts_v1` (mapa `{ [exId]: intentosFallidos }`).

## D4. Preservación de widgets y playgrounds en M1-L1
- **Contexto:** M1-L1 ya contaba con el diagrama interactivo `#m1-flow-diagram` (`#m1-flow-sim-btn`, `#m1-flow-status`) y 3 playgrounds (`hello_world.py`, `saludo_doble.py`, `inspeccionar_bytecode.py`).
- **Decisión:** Conservar `#m1-flow-diagram` con exactamente los mismos IDs (para no romper `initMod1FlowWidget` en `js/widgets.js`) y mantener `hello_world.py` y `saludo_doble.py` en el flujo principal, moviendo `inspeccionar_bytecode.py` dentro del bloque plegable opcional `<details class="under-the-hood">` ("Mira bajo el capó") y añadiendo un tercer playground en el flujo principal (`ticket_almacen.py`) para llegar a 4 playgrounds ejecutables.

## D5. Encabezado `<h1>` de M1-L1
- **Contexto:** La plantilla v2 pide el mismo formato de `<h1>` que M11/M12 (`Módulo N · Lección K: Título`).
- **Decisión:** Usar `<h1>Módulo 1 · Lección 1: Qué pasa cuando ejecutas hello_world.py</h1>` en M1-L1 (coincide con el `title` del índice y pasa la validación `html-h1` sin tocar M1-L2..M7).

## D6. Corrección del selector de quizzes en `tools/validate.mjs`
- **Contexto:** El validador de Fase 0 buscaba `.quiz-q`, pero el motor real `initQuiz()` en `js/widgets.js` usa `.quiz-question`.
- **Decisión:** Actualizar `tools/validate.mjs` para inspeccionar `.quiz-question` (además de mantener `.quiz-q` si existiera) y exigir `data-feedback` en las opciones de lecciones `v: 2`.
