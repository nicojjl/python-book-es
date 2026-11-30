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

## D7. Corrección de Fase 1.1: Opción B (sin `input()` en M1-L1) y efecto de IDs en `localStorage`
- **Verificación de IDs `ej-2-*`:** En el repositorio previo a Fase 1, `m1-leccion-1` no tenía ningún ejercicio montado. Todos los ejercicios heredados del Módulo 1 permanecen montados en sus lecciones originales (`ej-2-1`, `ej-2-2` en M1-L2; `ej-2-3`–`ej-2-7` en M1-L3; `ej-2-8`, `ej-2-9`, `ej-suma-input` en M1-L4; `ej-2-10` en M1-L5; `ej-2-11` en M1-L6). Ningún ID heredado fue eliminado ni renombrado, por lo que `pybook_solved_exercises` en `localStorage` conserva el 100 % del progreso previo de los estudiantes (el total de ejercicios pasa de 202 a 205).
- **Elección de Opción B (sin `input()` en M1-L1):** En la secuencia del libro, las variables se introducen en M1-L2 y `input()` en M6-L1. Exigir `nombre = input()` en M1-L1 rompía la regla de carga cognitiva (un concepto nuevo por sección). Se optó por la **Opción B**: ninguno de los 3 ejercicios de M1-L1 usa `input()`; para impedir respuestas hardcodeadas se combinan `astChecks` (`requireOps: ["Add"]`, `requireKeywordCall: true`, `forbidHardcoded`) y 3 tests por ejercicio con salidas UTF-8 (tildes y `ñ`).
- **Progresión ★ → ★★ → ★★★ y pistas escaladas:** ★ completa un `print()` con dos argumentos; ★★ depura 2 errores (`SyntaxError` + `NameError`) y calcula `850 + 650`; ★★★ exige depurar 3 errores distintos y dominar `sep=" | "` + `end=" — "`. Todas las pistas siguen la escala: Pista 1 (dónde mirar) → Pista 2 (tipo de error/concepto) → Pista 3 (casi la solución).

## D8. Retoques de Fase 1.2: exención `noVariableInput`, error real `U+2014` y operador `+`
- **Exención `noVariableInput: true`:** En ejercicios sin `input()` ni entradas variables, duplicar 3 tests sobre la misma salida determinista no aporta cobertura real. Se actualizó `tools/validate.mjs` para exigir en lecciones `v: 2`: **≥ 3 tests distintos (con ≥ 1 oculto)** *o bien* exención explícita `noVariableInput: true` acompañada de `noVariableInputReason` no vacío, al menos 1 test de salida exacta y `astChecks` obligatorios.
- **Pista 2 de `ej-m1-1-3`:** Al ejecutar el `starterCode` real en Python, el tokenizador reporta primero `SyntaxError: invalid character '—' (U+2014)` en la línea 2 antes de señalar el paréntesis sin cerrar de la línea 1. La pista 2 enseña explícitamente a relacionar ese mensaje con su causa real (la comilla de cierre faltante antes de `, end=`).
- **Operador `+` en M1-L1:** Se incorporó en la prosa principal de la sección 3 (antes del ejercicio ★★) una explicación explícita de que `print()` evalúa sumas numéricas con `+` sin comillas antes de mostrar el resultado.

## D9. Fase 2 (Módulo 0): lecciones sin código, verificación de errores reales y diagnóstico
- **Ubicación de `mod-0`:** Se registra `window.MOD0_DATA` en `data/chapters.js` inmediatamente después de `intro` y antes de `mod-1`, agrupado automáticamente en el track *Python - Básico* (Fundamentos) sin alterar ningún ID ni el orden relativo de M1–M18.
- **Excepción `noCodeExercises: true` en v2:** Las lecciones conceptuales M0-L2 (pensamiento computacional) y M0-L3 (cómo aprender a programar) no imponen ejercicios de Python. En `tools/validate.mjs`, una lección `v: 2` con `noCodeExercises: true` no exige `.exercise-mount`, pero sí sigue exigiendo `.lesson-meta`, `≥ 2 h2`, `≥ 1` bloque Predice, `≥ 2` trampas comunes, mini-quiz de 3 preguntas con `data-feedback`, rango `900–1.300` palabras y cero `$...$` / IDs duplicados.
- **Verificación real de playgrounds con error (`data-expected-error`):** En M0-L5 los 5 playgrounds que provocan `SyntaxError`, `NameError`, `TypeError`, `IndentationError` y `ZeroDivisionError` llevan `data-expected-error="<TipoError>"`. `tools/validate.mjs` los ejecuta realmente con `python3` y exige que fallen exactamente con ese tipo de excepción (en lugar de marcarlos como `SKIP`).
- **Widget accesible `#m0-algo-sorter`:** Implementado en `js/widgets.js` con botones nativos `↑` / `↓` operables con teclado (`Tab`, `Enter`, `Space`), `aria-live="polite"`, variables CSS de los 4 temas y soporte `prefers-reduced-motion`.
- **Evaluación diagnóstica (`m0-diagnostico`):** Reutiliza `initQuiz()` con `data-diagnostic="true"` y 8 preguntas sin guardar resultados ni datos personales en `localStorage`; muestra una recomendación orientativa según puntaje (`0–3`, `4–6`, `7–8`) con enlaces directos.

## D10. Fase 2.1: dependencias en `#m0-algo-sorter`, cifras automáticas y exención de playgrounds en M0
- **Validación por dependencias en `#m0-algo-sorter` (`js/algo-sorter-logic.js`):** Se reemplazó la comparación contra un orden único por un grafo de dependencias (`3` después de `1`; `4` después de `2` y `3`; `5` después de `4`), permitiendo intercambiar los pasos `1` y `2` (y hervir antes o después de poner la bolsita) y reportando la dependencia rota exacta (`El paso «X» necesita que antes ocurra «Y»`). Cubierto por 7 pruebas unitarias en `tools/test-algo-sorter.mjs`.
- **Cantidad de playgrounds en M0:** M0-L2 y M0-L3 tienen `0` playgrounds porque son lecciones conceptuales sin código (`noCodeExercises: true`); M0-L5 tiene `6` playgrounds porque incluye 1 ejemplo sano de referencia más los 5 errores reales más comunes (`SyntaxError`, `NameError`, `TypeError`, `IndentationError`, `ZeroDivisionError`), justificado mediante `playgroundCountExemption`. `tools/validate.mjs` exige `3–4` playgrounds en cualquier otra lección `v: 2`.
- **Verificación automática de cifras (`validateDocCounts`):** `tools/validate.mjs` calcula el total real de ejercicios (`214`) y módulos (`19`, M0–M18) y falla si `index.html` o `README.md` mencionan una cifra desactualizada.
- **Diagnóstico por lección fallada (`m0-diagnostico`):** Cada pregunta declara `data-lesson="m0-leccion-N"` y `initQuiz()` lista enlaces directos a las lecciones de las preguntas falladas manteniendo el mensaje por rango de puntaje como respaldo.

## D11. Lote 3B (Módulo 1): cambios semánticos de ejercicios heredados y efecto en `localStorage`
- **Preservación de IDs y efecto en progreso guardado:** Todos los IDs heredados del Módulo 1 (`ej-2-1` a `ej-2-11` y `ej-suma-input`) se conservaron intactos para no invalidar `pybook_solved_exercises` en `localStorage`. Quien ya los tenía resueltos mantiene su estado de completado; quienes entren por primera vez verán los enunciados originales y las pistas progresivas. Se añadieron 3 ejercicios nuevos (`ej-m1-2-3`, `ej-m1-5-2`, `ej-m1-6-2`) para garantizar ≥ 2 ejercicios en cada lección (total global: `217` ejercicios).
- **Cambio semántico en `ej-suma-input` (M1-L4):** Se eliminó el uso prematuro de `input()` (enseñado en M6-L1) conservando el ID `ej-suma-input`. Ahora convierte cadenas numéricas fijas con `int()` y calcula subtotal + IVA, usando `noVariableInput: true` y `astChecks` anti-trampa.
- **Cambio semántico en `ej-2-11` (M1-L6):** Se eliminó `import this` (`import` se enseña en M7-L6) conservando el ID `ej-2-11`. Ahora practica la refactorización de nombres crípticos a `snake_case` legible según el Zen de Python (PEP 20), dejando `import this` explicado en un bloque plegable opcional `<details class="under-the-hood">`.
- **Eliminación de tests triviales:** Se reemplazaron los regex triviales (`^.+$`) de `ej-2-1`, `ej-2-3` y `ej-2-10` por `expectedLines` exactos con ortografía española UTF-8 y `astChecks` específicos.

## D12. Lote 3C (Módulo 2): cambios semánticos de ejercicios, eliminación de dependencias prematuras y efecto en `localStorage`
- **Preservación de IDs y efecto en progreso guardado:** Todos los IDs heredados del Módulo 2 (`ej-3-1` a `ej-3-11`) se conservaron intactos para no invalidar `pybook_solved_exercises` en `localStorage`. Quien ya los tenía completados mantiene su avance; quienes entren por primera vez verán contextos latinoamericanos originales (estaciones de metro, horarios de micro, feria, panadería, puntajes), `level` 1–3 y 3 pistas progresivas. Se añadió `ej-m2-4-2` en `m2-leccion-4` para cumplir ≥ 2 ejercicios por lección (total global: `218` ejercicios).
- **Eliminación de conceptos prematuros en M2:** En `m2-leccion-4` se movieron las vistas previas de `if lista:` (M4-L1) y `try / except` (M9-L3) a un bloque plegable opcional `<details class="under-the-hood">` y se reemplazaron los playgrounds ejecutables por validación booleana de límites (`-len(lista) <= i < len(lista)`) y slicing seguro, logrando **0** apariciones prematuras de `if`, `for` o `try` en M2 según el escaneo AST. En `ej-3-6` también se eliminó el bucle `for` prematuro de la solución oficial.
- **Ubicación única de referencias y copias (M5-L4):** Se retiró la sección de aliasing/copias (`b = a`, `a.copy()`, `deepcopy`) de `m2-leccion-2` y se dejó un enlace directo al Módulo 5 · Lección 4 (`#m5-leccion-4`), respetando el hogar único acordado en la auditoría.
- **Eliminación de tests triviales:** Se reemplazó el regex trivial `^.+$` de `ej-3-11` (y las reglas laxas de líneas genéricas de `ej-3-1`–`ej-3-10`) por `expectedLines` exactos y `astChecks` anti-trampa (`forbidHardcoded`, `requireSubscriptAssign`, `requireStatements`, `requireSlices`, `requireKeywordCall`).
