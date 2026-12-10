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

## D13. Lote 3D (Módulo 3 + Proyecto Integrador 1): cambios semánticos, comprensiones movidas a M11 y registro de IDs
- **Preservación de IDs y efecto en progreso guardado (`localStorage`):** Todos los IDs heredados del Módulo 3 (`ej-4-1` a `ej-4-15`) permanecen intactos en sus lecciones originales, preservando el 100 % del progreso previo en `pybook_solved_exercises`. Se añadieron `ej-m3-1-1`, `ej-m3-1-2` (en `m3-leccion-1`, que tenía 0 ejercicios), `ej-m3-5-2` (en `m3-leccion-5`, que tenía 1 ejercicio) y las 3 etapas del Proyecto Integrador 1 (`ej-m3-p1-1`, `ej-m3-p1-2`, `ej-m3-p1-3` en la nueva sección `m3-proyecto-1`), llevando el total del libro de `218` a `224` ejercicios y de `109` a `110` capítulos.
- **Retiro de comprensiones de listas prematuras en M3-L3:** Según el escaneo AST de la auditoría, las comprensiones de listas pertenecen al Módulo 11 · Lección 2 (`m11-leccion-2`). Se movió su adelanto visual (`#m3-comp-lab`) a un bloque `<details class="under-the-hood">` en `m3-leccion-3`, y se reescribió `ej-4-9` (conservando su ID) para practicar la construcción de una lista transformada de temperaturas de Valparaíso con `for`, `append()` y `sum()/len()`, logrando **0** dependencias prematuras en M3.
- **Reparación de starters pre-resueltos (`ej-4-14` y `ej-4-15`):** Se eliminó la advertencia `[WARN:starter]` en ambos ejercicios de PEP 8 exigiendo refactorizar desde un starter incompleto a nombres en `snake_case`, 4 espacios y cálculos verificados por AST.
- **Proyecto Integrador 1 (`m3-proyecto-1`, diseñado en `docs/PROYECTO1.md`):** Se eligió una **mini-libreta semanal de gastos** (feria, transporte y almacén) frente a una ficha de feria por integrar de forma natural todos los tipos de M0–M3 sin introducir conceptos nuevos (`if`, `while`, `dict`, `def`, `input()`). IDs registrados: capítulo `m3-proyecto-1` y ejercicios `ej-m3-p1-1`, `ej-m3-p1-2`, `ej-m3-p1-3`.

## D14. Lote 3E (Módulo 4): verificación real de ramas sin `input()` (`vars`), `forbidTrivialIf` y efecto en `localStorage`
- **Verificación real de múltiples ramas sin `input()` (campo `vars` en tests):** Para probar todas las ramas, los bordes exactos de umbral y casos ocultos en M4 sin usar `input()` prematuro (enseñado en M6-L1), se añadió el soporte retrocompatible `applyTestVars(code, test.vars)` tanto en `js/judge.js` (Pyodide en navegador) como en `tools/validate.mjs` (CI en Node/Python). Cuando un caso de prueba incluye `vars: { edad: 18 }`, el juez sustituye la asignación inicial de esa variable en cada corrida y verifica ≥ 3 variantes reales (incluyendo caso borde y `hidden: true`), sin necesidad de recurrir a `noVariableInput: true`.
- **Nuevas reglas AST anti-trampa (`forbidTrivialIf` y `requireIfUsesVars`):** Añadidas en `js/pyodide.worker.js` (`AST_ANALYZER_PY`) para rechazar `if True:`, `if 1 == 1:`, ramas vacías (`pass`) y condicionales que ignoran las variables del enunciado. Cubiertas con pruebas unitarias en `tools/test-ast.mjs`.
- **Preservación de IDs y cambios semánticos (`localStorage`):** Todos los IDs heredados (`ej-5-1` a `ej-5-13`) permanecen intactos en `pybook_solved_exercises` (cero pérdida de progreso guardado). Se añadieron `ej-m4-1-1` y `ej-m4-1-2` en `m4-leccion-1` (que tenía 0 ejercicios), elevando el total del libro de `224` a `226` ejercicios. Se eliminó `input()` prematuro en `ej-5-6` (0 dependencias AST prematuras en M4), se reparó el starter pre-resuelto de `ej-5-12` (warnings `10 → 9`) y se eliminaron los tests triviales (`^.+$` y `^[\s\S]+$`) en `ej-5-12` y `ej-5-13`.

## D15. Lote 3F (Módulo 5): hogar único de referencias/copias (M5-L4), retiro de `lambda` y determinismo
- **Hogar único de referencias, `is` vs `==` y copias (`m5-leccion-4`):** Se consolidó en M5-L4 la explicación completa de variables como etiquetas, mutabilidad, `is` frente a `==`, copia superficial (`.copy()`/`[:]`) y copia profunda (`copy.deepcopy()`), conservando `deepcopy_demo.py` (con explicación breve de `import` enlazada a `#m7-leccion-6`) y sin imprimir nunca `id()` ni `hash()` (100 % determinista). Los enlaces previos en M2-L2, M2-resumen y M3-L4 ya apuntan a `#m5-leccion-4`.
- **Resolución de `lambda` prematuro en M5-L3:** Se eliminó `key=lambda` del playground ejecutable de M5-L3 (y se movió a un bloque opcional `<details class="under-the-hood">` enlazado a `#m12-leccion-1`), enseñando en su lugar el patrón de ordenamiento por tuplas `(valor, clave)` con `sorted(..., reverse=True)` usando únicamente herramientas ya vistas en M3.
- **Extensión de `toPyLiteral` para diccionarios en `vars`:** Se amplió `toPyLiteral` en `js/judge.js` y `tools/validate.mjs` para serializar objetos planos a diccionarios de Python, permitiendo probar ≥ 3 variantes reales (incluyendo diccionario vacío `{}` y claves ausentes) en todos los ejercicios de M5 sin `input()`.
- **Preservación de IDs y efecto en `localStorage`:** Todos los IDs heredados (`ej-6-1`..`ej-6-12`) permanecen intactos en `pybook_solved_exercises`. Se añadieron `ej-m5-1-1` y `ej-m5-1-2` en `m5-leccion-1` (total global: `228` ejercicios) y se reemplazó el test trivial `^[\s\S]+$` de `ej-6-12` por una práctica de `copy.deepcopy()` e `is` vs `==`.

## D16. Lote 3G — Módulo 6 (`input()` y `while`), `data-inputs` y Proyecto Integrador 2 (2026-11-30)

- **Soporte `data-inputs` en playgrounds:** se añadió el atributo opcional `data-inputs="v1|v2|..."` en `tools/validate.mjs` (documentado en `docs/PLANTILLA_LECCION.md`) para ejecutar en CI los playgrounds interactivos con `input()` sin marcarlos como `SKIP`, logrando **0 SKIP en el Módulo 6**. En el navegador el estudiante sigue respondiendo interactivamente.
- **Nuevas reglas AST anti-trampa (`js/pyodide.worker.js`):** se añadieron `requireInputUsed` (rechaza `input()` desnudo o asignado a una variable nunca usada) y `forbidInfiniteWhileTrue` (rechaza `while True:` sin `break`/`return`/`raise` alcanzable).
- **Cambios de semántica en ejercicios de M6 (`ej-7-1`..`ej-7-10`):** se conservaron todos los IDs originales, se reescribieron a contextos latinoamericanos originales (empanadas, picada, boleto con cupón, boletería de teatro, validación de clave, sanguchería, encuesta de destinos) y se reemplazaron las pruebas únicas por ≥ 3 pruebas distintas con `inputs` (o `vars` en `ej-7-8` y `ej-7-9`, que operan sobre listas iniciales) incluyendo caso borde y caso oculto (`hidden: true`). En `ej-7-7` se incorporó lectura del límite con `int(input())` y un starter seguro que falla inmediatamente sin colgar el validador.
- **Proyecto Integrador 2 (`m6-proyecto-2`, `docs/PROYECTO2.md`):** se agregó el capítulo integrador *Cajero interactivo de kiosco* con 3 etapas (`ej-m6-p2-1`, `ej-m6-p2-2`, `ej-m6-p2-3`, elevando el total del libro de 228 a 231 ejercicios), 0 conceptos nuevos respecto a M0–M6 y ≥ 3 pruebas con `inputs` en cada etapa.

## D17. Lote 3H — Mecanismo de verificación de funciones (`test.appendCode`), nuevas reglas AST y Módulo 7 (2026-11-30)

- **Decisión técnica para probar funciones (`test.appendCode`):** entre las opciones evaluadas (bloque fijo de llamadas en el código del alumno, arnés oculto por prueba o solo AST), se adoptó **`test.appendCode`** tanto en `js/judge.js` como en `tools/validate.mjs`. Cada caso de prueba puede añadir un pequeño arnés de llamada al final del código del alumno (por ejemplo `print("RET:", repr(calcular_tarifa(2)))`). Esto mantiene 100 % de compatibilidad con los 231 ejercicios previos, permite ejecutar `≥ 3` llamadas distintas por ejercicio (caso típico, borde y oculto `hidden: true`) y distingue de forma infalible `return` de `print()` (una función que imprime devuelve `None` y falla con `RET: None`).
- **Nuevas reglas AST de funciones (`js/pyodide.worker.js`):** se incorporaron `requireDefParams` (nombre y cantidad exacta de parámetros), `requireParamsUsed` (rechaza parámetros ignorados), `forbidConstReturn` (rechaza `return` de un literal constante), `requireDefCalled` (exige que la función definida sea llamada) y `forbidMutableDefaults` (rechaza `def f(x, lista=[]):` o `{}`).
- **Cambios de semántica en M7 (`ej-8-1`..`ej-8-17`) y ejercicio nuevo `ej-m7-7-2`:** se conservaron todos los IDs heredados `ej-8-1`..`ej-8-17` (sin afectar el progreso guardado en `localStorage` bajo `pybook_solved_exercises` para usuarios que ya los resolvieron) y se añadió `ej-m7-7-2` en `m7-leccion-7` para cumplir el mínimo de 2 ejercicios por lección v2 (elevando el total de 231 a 232 ejercicios). En particular, `ej-8-17` ahora exige refactorizar `MostrarCiudad` a `mostrar_ciudad` con `return`, eliminando el warning de starter pre-resuelto.

## D18. Lote 3I — Módulo 8 (Clases / POO), determinismo en `random` y ejercicios PEP 8 (2026-11-30)

- **Playgrounds deterministas en M8-L5:** el playground de `random` fija `random.seed(42)` y las pruebas de `ej-9-13` y `ej-9-14` usan semillas explícitas para garantizar salida idéntica en dos ejecuciones sucesivas.
- **Cambios de semántica en `ej-9-1`..`ej-9-15` y nuevos ejercicios `ej-m8-6-1`, `ej-m8-6-2`:** se conservaron todos los IDs heredados `ej-9-1`..`ej-9-15` (sin perder progreso guardado en `localStorage` bajo `pybook_solved_exercises`), migrando sus pruebas al arnés `test.appendCode` con ≥ 3 casos distintos (típico, borde y oculto) y contextos latinoamericanos originales. Se agregaron `ej-m8-6-1` y `ej-m8-6-2` en `m8-leccion-6` (antes sin ejercicios) para cumplir el mínimo de 2 ejercicios por lección v2 (elevando el total del libro de 232 a 234 ejercicios).

## D19. Lote 3K — Módulo 10 (Testing), chequeo por mutantes (`test.filesOverride`) y 6 ejercicios nuevos (2026-11-30)

- **Dependencia de clases para `unittest.TestCase`:** verificado en el orden oficial del libro que las clases y la herencia se enseñan en el **Módulo 8** (anterior a M10), por lo que `class TestX(unittest.TestCase):` está en orden (`0` dependencias prematuras en M10) y se enlaza a `#m8-leccion-3`.
- **Verificación de ejercicios de tipo (ii) mediante mutantes (`test.filesOverride`):** se añadió soporte para `test.filesOverride` en `js/judge.js` y `tools/validate.mjs`. En cada ejercicio donde el estudiante escribe pruebas (`ej-11-1`, `ej-11-3`, `ej-m10-1-3`, `ej-m10-2-2`, `ej-m10-3-1`, `ej-m10-3-2`), el juez ejecuta la suite del alumno contra la implementación correcta (debe imprimir `OK`) y contra **≥ 2 implementaciones defectuosas ocultas** (mutantes que deben producir `FAILED`). Adicionalmente, `js/pyodide.worker.js` incorpora `forbidEmptyTests`, `forbidTrivialAsserts` y `requireDistinctTestCalls`.
- **Corrección de starters pre-resueltos (`ej-11-1` y `ej-11-3`):** ambos starters tenían métodos `test_*` vacíos con `pass` que pasaban `unittest` (`OK`). Al incorporar la verificación por mutantes (`FAILED` requerido) y `forbidEmptyTests`, ambos starters ahora fallan inmediatamente y desaparecen los 2 warnings de M10.
- **Déficit de práctica resuelto (3 → 9 ejercicios en M10, total libro 234 → 240):** se conservaron los IDs heredados `ej-11-1`, `ej-11-2`, `ej-11-3` (sin afectar progreso previo en `localStorage`) y se crearon 6 ejercicios nuevos (`ej-m10-1-3`, `ej-m10-2-2`, `ej-m10-2-3`, `ej-m10-3-1`, `ej-m10-3-2`, `ej-m10-3-3`) mezclando tipos (i), (ii) y (iii); estos aparecen como pendientes para quienes ya habían completado M10.

## D20. Lote 3M — Módulo 12 (Funciones Avanzadas), Proyecto Integrador 4 (Mini Banco) y cierre M1–M12 (2026-11-30)

- **Widgets de M12:** se conservaron todos los widgets existentes (`#m12-legb-viz`, `#m12-scope-game`, `#m12-deco-viz`, `#m12-gen-viz`, `#m12-gen-vs-list`, `#m12-rec-viz`) con sus IDs originales; no se crearon widgets adicionales porque la cobertura visual de LEGB, decoradores, generadores y pila recursiva ya era completa.
- **Proyecto Integrador 4 (`m12-proyecto-4`, `docs/PROYECTO4.md`):** se diseñó e implementó *Mini Banco* en 3 etapas (`ej-m12-p4-1`, `ej-m12-p4-2`, `ej-m12-p4-3`, elevando el total del libro de 240 a 243 ejercicios), compatible con `Dinero(..., moneda="CLP")` y `Boveda` de M13 para que M13 extienda estas clases sin reescribirlas.
- **Cambios de semántica en `ej-e12-1`..`ej-e12-11` y `localStorage`:** se conservaron todos los IDs heredados `ej-e12-1`..`ej-e12-11` (sin afectar el progreso guardado en `pybook_solved_exercises`), reescritos con contextos latinoamericanos y ≥ 3 pruebas distintas vía `appendCode` (típico, borde y oculto). Los 3 IDs nuevos `ej-m12-p4-1..3` aparecen como pendientes para quienes ya hubieran terminado M12.

## D21. Lote 3L — Módulo 11 (Python Pythónico), ejercicios forma corta vs larga y `ej-m11-4-2` (2026-11-30)

- **Widgets de M11:** se conservaron todos los widgets interactivos existentes (`#m11-before-after`, `#m11-venn-viz`, `#m11-loop-game`, `#m11-unpack-lab`, `#m11-match-demo`, `#m11-badges-grid`, `#m11-cheatsheet-download`, `#m11-cheatsheet-print`, `#mod11-quiz` — 15 IDs en total) en sus lecciones originales sin agregar widgets nuevos, porque las cuatro lecciones y el resumen ya cubren visualmente todos los conceptos clave del módulo.
- **Ubicación de `lambda`:** `lambda` se mantiene en M12-L1 (`#m12-leccion-1`); en M11-L1 (`sorted(..., key=...)`) y M11-L3 (`map`/`filter`) se emplean funciones nombradas con `def` o métodos incorporados (`str.strip`) con notas `<details class="under-the-hood">` enlazando a `#m12-leccion-1` (y M5-L3 ya enlaza válidamente a `#m12-leccion-1`).
- **Cambios de semántica en `ej-e11-1`..`ej-e11-8`, nuevo `ej-m11-4-2` y efecto en `localStorage`:** se conservaron los 8 IDs heredados `ej-e11-1`..`ej-e11-8` (sin perder progreso guardado en `pybook_solved_exercises` para quienes ya los resolvieron), migrando cada uno a funciones evaluadas con ≥ 3 casos `appendCode` (típico, borde y oculto), contextos latinoamericanos y reglas AST que distinguen la forma corta pythónica de la forma larga (`enumerate`/`zip`, `sorted` con `key=`, comprensiones de lista/diccionario, `set`, `any`/`all` con expresiones generadoras, desempaquetado con `*`, `match / case` y morsa `:=`). Como `m11-leccion-4` solo montaba un ejercicio (`ej-e11-8`), se añadió `ej-m11-4-2` para cumplir el mínimo de 2 ejercicios por lección v2 (elevando el total del libro de 243 a 244 ejercicios; `ej-m11-4-2` aparece como pendiente en `localStorage` para lectores previos).

## D22. Lote 3J — Módulo 9 (Archivos y Excepciones), resolución de 4 SKIP, 5 starters pre-resueltos y Proyecto Integrador 3 (2026-11-30)

- **Resolución de los 4 playgrounds en `SKIP` de M9 (SKIP del libro 4 → 0):** `pi_cumple.py`, `division_segura.py`, `recordar_usuario.py` y `refactor_json.py` se saltaban únicamente porque llamaban a `input()` sin entradas simuladas. Se les añadió `data-inputs='[...]'` (mecanismo vigente desde el Lote 3G en `js/playground.js` y `tools/validate.mjs`), eliminando por completo los `SKIP` de M9 y de todo el libro (`0` SKIP globales).
- **Causa raíz y corrección de los 5 starters pre-resueltos (`ej-10-3`, `ej-10-4`, `ej-10-6`, `ej-10-9`, `ej-10-11`):**
  - `ej-10-3` y `ej-10-4`: sus tests usaban regex laxos que coincidían con el eco de `input()` en stdout aunque el starter no escribía ni leía ningún archivo; se reescribieron como funciones verificadas con `appendCode` leyendo el archivo real del VFS y con starters vacíos (`pass`).
  - `ej-10-6` y `ej-10-9`: sus `starterCode` contenían literalmente la solución completa (`try/except ValueError/else` y el bucle con `except FileNotFoundError: pass`); se reemplazaron por esqueletos vacíos con pruebas estrictas.
  - `ej-10-11`: su test multi-archivo aceptaba la salida trivial del eco de `input()`; se reescribió con `guardar_numero`/`leer_numero` verificando el tipo y contenido real en JSON.
- **Proyecto Integrador 3 (`m9-proyecto-3`, `docs/PROYECTO3.md`):** se diseñó *Bitácora de Gastos de Viaje* en 3 etapas (`ej-m9-p3-1`, `ej-m9-p3-2`, `ej-m9-p3-3`) integrando funciones (M7), clases (M8) y archivos/excepciones/JSON (M9) sin introducir conceptos de M10–M18. El total del libro sube de 244 a 247 ejercicios (actualizado en `index.html` y `README.md`).
- **Cambios de semántica y efecto en `localStorage`:** se conservaron los 13 IDs heredados `ej-10-1`..`ej-10-13` (sin perder progreso previo en `pybook_solved_exercises`); los 3 IDs nuevos `ej-m9-p3-1..3` aparecen como pendientes para lectores que ya habían completado M9.

## D23. Lote 4A — Módulo 13 (POO Avanzada), reestructuración en 6 lecciones y Mini Banco v1 (2026-11-30)

- **Diseño hilo conductor (`docs/MINIBANCO.md`):** se definió la arquitectura evolutiva de *Mini Banco* para M13–M18 (*crece, no se reescribe*), partiendo directamente de `CuentaBancaria(titular, saldo=0, moneda="CLP")` y `MiniBanco` creados en el Proyecto Integrador 4 de M12 (`docs/PROYECTO4.md`). En M13 se validan invariantes con `ValueError` estándar y se enlaza a M14 donde llegarán excepciones de dominio propias, `logging` y JSON.
- **Reestructuración de M13 de 4 a 6 lecciones preservando IDs y efecto en `localStorage`:** se conservaron intactos los 4 IDs heredados (`m13-leccion-1..4`) y `m13-resumen` para no perder progreso guardado en `localStorage`, intercalando 2 lecciones nuevas (`m13-l2` y `m13-l5`) y el proyecto de cierre (`m13-proyecto-minibanco`) en este orden pedagógico:
  1. `m13-leccion-1`: Representación y comparaciones (`__str__`, `__repr__`, `__eq__`, `__lt__`)
  2. `m13-l2` *(nuevo)*: Contenedores y operadores (`__len__`, `__getitem__`, `__iter__`, `__contains__`, `__add__`)
  3. `m13-leccion-2`: Propiedades y tipos de métodos (`@property`, `@classmethod`, `@staticmethod`)
  4. `m13-leccion-3`: Herencia múltiple, MRO y mixins
  5. `m13-l5` *(nuevo)*: Contratos formales (`ABC` y `Protocol`)
  6. `m13-leccion-4`: Clases de datos (`@dataclass`) y `__slots__`
  7. `m13-resumen` + `m13-proyecto-minibanco` *(nuevo, 3 etapas)*
- **Ejercicios de M13 (7 → 15; total del libro 247 → 255):** se conservaron los 7 IDs heredados `ej-e13-1..7` (reescritos con contextos propios, ≥ 3 pruebas `appendCode` y verificación real de simplificación en `ej-e13-1` Fracción), se añadieron 5 ejercicios nuevos (`ej-m13-1-2`, `ej-m13-2-2`, `ej-m13-4-2`, `ej-m13-5-2`, `ej-m13-6-2`) para tener 2 ejercicios por lección, y 3 etapas del proyecto (`ej-m13-mb-1..3`). Los IDs nuevos aparecen como pendientes en `localStorage` para lectores previos; los totales se actualizaron en `index.html` y `README.md`.

## D24. Lote 4B — Módulo 14 (Errores, Recursos y Datos), captura de `logging` y Mini Banco v2 (2026-11-30)

- **Hallazgo sobre `logging` en Pyodide y el validador:** verificado que tanto `js/pyodide.worker.js` (líneas 581–582: `py.setStdout` y `py.setStderr` vuelcan ambos en `logs`) como `tools/validate.mjs` (líneas 385–386: `sys.stdout = buf; sys.stderr = buf`) capturan `stdout` y `stderr` conjuntamente. Para garantizar determinismo total y evitar fuga de handlers entre pruebas sucesivas, los ejemplos y ejercicios de `logging` usan `logging.StreamHandler(io.StringIO())` o `basicConfig(..., stream=sys.stdout, force=True)` con formato sin `%(asctime)s` (`%(levelname)s:%(message)s`).
- **Reestructuración de M14 en 6 lecciones preservando IDs y efecto en `localStorage`:** se conservaron intactos los 4 IDs heredados (`m14-leccion-1..4`) y `m14-resumen` (sin perder progreso previo en `localStorage`), intercalando `m14-l2`, `m14-l6` y `m14-proyecto-minibanco-v2`:
  1. `m14-leccion-1`: Excepciones: flujo completo y lectura de tracebacks
  2. `m14-l2` *(nuevo)*: Excepciones propias, `raise` y `raise ... from`
  3. `m14-leccion-2`: Administradores de contexto (`with` y `contextlib`)
  4. `m14-leccion-3`: Registro profesional con `logging`
  5. `m14-leccion-4`: Archivos y rutas: `pathlib` y `csv`
  6. `m14-l6` *(nuevo)*: Datos estructurados: `json` y `datetime` (serializador `default=` propio en vez de `default=str`)
  7. `m14-resumen` + `m14-proyecto-minibanco-v2` *(nuevo, 3 etapas)*
- **Evolución de Mini Banco v2 (`docs/MINIBANCO.md`):** parte de `CuentaBancaria(titular, saldo=0, moneda="CLP")` y `MiniBanco` de M13 sin reescribir su API pública; reemplaza los `ValueError` genéricos por `ErrorBanco`, `MontoInvalidoError(ErrorBanco, ValueError)` y `SaldoInsuficienteError(ErrorBanco, ValueError)` (retrocompatibles), añade `logging.getLogger("minibanco")`, `transaccion_atomica` y persistencia JSON con `PersistenciaBancoError` encadenado vía `raise ... from`.
- **Ejercicios de M14 (7 → 15; total del libro 255 → 263):** se conservaron los 7 IDs `ej-e14-1..7` (rediseñando `ej-e14-5` para verificar nivel y mensaje de `logging`) y se añadieron 5 ejercicios nuevos (`ej-m14-1-1`, `ej-m14-1-2`, `ej-m14-4-2`, `ej-m14-5-2`, `ej-m14-6-2`) más 3 etapas del proyecto (`ej-m14-mb-1..3`). Los IDs nuevos aparecen como pendientes en `localStorage` para lectores anteriores.

## D25. Lote 4C — Módulo 15 (Herramientas Profesionales), estrategia honesta por herramienta, cierre de `ej-e15-5` y Mini Banco v3 (2026-11-30)

- **Ejecutabilidad en Pyodide 0.26.4 / Python 3.12 stdlib (sin dependencias nuevas ni CDN):**
  - *Ejecutable real (stdlib):* `tomllib`, `ast`, `inspect`, `typing.get_type_hints`, `sys.settrace`, `fnmatch`, `unittest`.
  - *Reproducible con stdlib (modelo mental real):* `pytest` (mini-ejecutor de funciones `test_*` con `assert` y `AssertionError`, declarando explícitamente sus diferencias con `pytest` real), `mypy` (inspección con `get_type_hints` e `inspect.signature`), `pdb` (`sys.settrace` + `f"{x=}"` + salida real copiada de Python 3.12).
  - *Solo simulado / terminal local:* `venv`, `pip`, `git` (salidas reales copiadas de `git version 2.39.5` y Python 3.12; todos los widgets rotulados explícitamente **«Simulación»**).
- **Corrección de `ej-e15-5` (último warning del libro → `0` WARNINGS globales):** el starter original no tenía ningún *type hint*, pero sus tests solo comprobaban la salida impresa (`stdout`), y como Python ignora las anotaciones en tiempo de ejecución, pasaba sin cambios. Ahora se verifica con `typing.get_type_hints()` (incluyendo genéricos 3.10+ y `int | None`).
- **Reestructuración de M15 en 6 lecciones preservando IDs y efecto en `localStorage`:** se conservaron los 5 IDs heredados (`m15-leccion-1..5`) y `m15-resumen`, intercalando `m15-l2` (Estructura de proyecto y `pyproject.toml`) y `m15-proyecto-minibanco-v3` (3 etapas):
  1. `m15-leccion-1`: Entornos virtuales y paquetes (`venv` y `pip`)
  2. `m15-l2` *(nuevo)*: Estructura de proyecto y `pyproject.toml` (`tomllib`)
  3. `m15-leccion-2`: Depuración (`debugging`)
  4. `m15-leccion-3`: Anotaciones de tipos (`type hints`)
  5. `m15-leccion-4`: `pytest`, el estándar actual
  6. `m15-leccion-5`: Git y GitHub (con simulador)
  7. `m15-resumen` + `m15-proyecto-minibanco-v3` *(nuevo, 3 etapas)*
- **Ejercicios de M15 (12 → 17; total del libro 263 → 268):** se conservaron `ej-e15-1..12` (reformulando los de herramientas no ejecutables a verificación real con `tomllib`, `get_type_hints`, `fnmatch`, `sys.settrace` y mutantes), se añadieron `ej-m15-2-1`, `ej-m15-2-2` y `ej-m15-mb-1..3` (Etapa 3 verificada contra 2 mutantes vía `test.filesOverride`). Los 5 IDs nuevos aparecen como pendientes en `localStorage` para lectores previos.
## D26. Lote 4D — Módulo 16 (Algoritmos y Estructuras de Datos), `timeoutMs` determinista y Mini Banco v4 (2026-11-30)

- **Reestructuración sin rotura de IDs:** Módulo 16 pasa de 6 lecciones breves (376–459 palabras) a **8 lecciones v2** (908–991 palabras cada una), `m16-resumen` ampliado (508 palabras, 6 `<h2>`, tabla maestra Big-O) y `m16-proyecto-minibanco-v4` (901 palabras, 3 etapas). Se preservan íntegramente los 6 IDs de lección originales (`m16-leccion-1..6`), `m16-resumen`, los 14 IDs de widgets interactivos y los 20 IDs de ejercicios (`ej-e16-1..20`), agregando `m16-l3` (Tablas hash y heaps), `m16-l7` (Recursión, DP y patrones) y 5 ejercicios nuevos (`ej-m16-3-2`, `ej-m16-7-2`, `ej-m16-mb-1..3`). Total del libro: **268 → 273 ejercicios** y **121 → 124 capítulos**.
- **Corrección de dependencias adelantadas:** `ej-e16-6` (frecuencias con tabla hash) se reubica desde L2 hacia `m16-l3`, y `ej-e16-20` (escalera DP) desde L6 hacia `m16-l7`, eliminando ejercicios sobre conceptos aún no enseñados.
- **Análisis de `timeoutMs` y complejidad determinista:** `js/judge.js:574` reenvía `t.timeoutMs` al worker de Pyodide en el navegador, mientras `tools/validate.mjs` ignora `timeoutMs`. Dado que medir milisegundos de reloj es inestable entre equipos y navegadores, los ejercicios de M16 verifican la complejidad de forma **100 % determinista** mediante contadores explícitos de operaciones y secuencias instrumentadas (`ListaContada` en `ej-e16-7` y `ej-m16-mb-1`, entradas `n = 20.000–30.000` en `ej-e16-17..19` y `n = 45` en `ej-e16-20`), con `timeoutMs: 4000` como margen seguro en navegador.
- **Extensión mínima del analizador AST (`js/pyodide.worker.js`):** Se agregan `forbidCalls`, `forbidImports` y `forbidDecorators` (retrocompatibles) para rechazar atajos prohibidos en M16 (`sorted()`/`.sort()` en ordenamientos manuales, `bisect` en búsqueda binaria manual, `collections`/`deque` en colas manuales y `functools`/`lru_cache` en DP manual).
## D27. Lote 4E — Módulo 17 (Texto, Unicode y Regex), texto propio sin `alicia.txt` y Mini Banco v5 (2026-11-30)

- **Reestructuración en 5 lecciones v2 + resumen + Mini Banco v5:** Módulo 17 pasa de 3 lecciones cortas (284–381 palabras) a **5 lecciones v2** (900–1.300 palabras cada una), `m17-resumen` ampliado (≥ 400 palabras con `<h2>` y tabla maestra de construcciones regex) y `m17-proyecto-minibanco-v5` (v2 con 3 etapas).
- **Orden final, IDs preservados y efecto sobre progreso guardado (`localStorage`):**
  1. `m17-leccion-1` *(preservado)*: Texto, Unicode y bytes (`str` vs `bytes`, UTF-8, `unicodedata.normalize`, `casefold`).
  2. `m17-l2` *(nuevo)*: Formato avanzado y comparación de texto (f-strings avanzados, `textwrap`, `difflib`, widget `m17-format-lab`).
  3. `m17-leccion-2` *(preservado)*: Expresiones regulares I (clases, cuantificadores, anclas, `search`/`match`/`fullmatch`, `findall`/`finditer`, widgets `m17-regex-tester` y `m17-pattern-hunter`).
  4. `m17-l4` *(nuevo)*: Expresiones regulares II (grupos y grupos con nombre, `re.sub` con función, voraz vs perezoso, banderas, backtracking catastrófico explicado sin ejecutarlo).
  5. `m17-leccion-3` *(preservado)*: Proyecto: Analizador de texto original.
  6. `m17-resumen` *(preservado)*: Resumen del Módulo 17 (tabla regex + 7 widgets preservados).
  7. `m17-proyecto-minibanco-v5` *(nuevo)*: Proyecto: Mini Banco v5 (3 etapas).
  - *Efecto sobre `localStorage`:* quienes ya completaron `m17-leccion-1..3` o `ej-e17-1..8` conservan su progreso intacto al preservarse todos los IDs; los 3 capítulos nuevos (`m17-l2`, `m17-l4`, `m17-proyecto-minibanco-v5`) y los 8 ejercicios nuevos (`ej-m17-1-2`, `ej-m17-2-2`, `ej-m17-3-3`, `ej-m17-4-4`, `ej-m17-5-2`, `ej-m17-mb-1..3`) aparecen como pendientes hasta completarse. Total del libro: **273 → 281 ejercicios** y **124 → 127 capítulos**.
- **Origen de `alicia.txt` y reemplazo por texto original en M17:** `alicia.txt` está precargado en `DEFAULT_VFS_FILES` (`js/pyodide.js:14`) y montado por `tools/validate.mjs:185`, pero falla con `FileNotFoundError` al ejecutar el código en un Python local fuera del VFS. Para garantizar portabilidad total y evitar dependencias implícitas, todos los playgrounds y el proyecto de M17 usan un texto original breve (*Crónica de la Feria del Libro de Valparaíso*) incrustado como constante en Python; `alicia.txt` se mantiene en `js/pyodide.js` solo por compatibilidad con ejercicios de M9.
## D28. Lote 4F — Módulo 18 (Concurrencia honesta en Pyodide 0.26.4), Proyecto Final y Cierre de Fase 4 (2026-11-30)

- **Matriz de ejecución real vs simulada en Pyodide 0.26.4:**
  - *Ejecutable real (biblioteca estándar en Pyodide y CPython 3.12):* `asyncio.run`, `asyncio.gather`, `asyncio.create_task`, `asyncio.sleep(0)`, `asyncio.Semaphore`, `asyncio.Queue`, `asyncio.Lock`, `asyncio.wait_for` (`TimeoutError`), `queue.Queue`, `threading.Lock` (en hilo único) y planificadores cooperativos con generadores.
  - *No ejecutable con paralelismo real en Pyodide 0.26.4 WASM:* `threading.Thread.start()` y `ThreadPoolExecutor` (`RuntimeError: can't start new thread` en WASM sin hilos POSIX); `multiprocessing` y `ProcessPoolExecutor` (sin `fork`/`spawn` de procesos del SO en navegador).
  - *Estrategia pedagógica adoptada:* (a) `asyncio` se ejecuta de verdad con `asyncio.run(main())` y pasos deterministas sin tiempos de reloj en salidas evaluadas; (b) `threading`, el GIL y `multiprocessing` se demuestran en el navegador con modelos cooperativos deterministas usando la biblioteca estándar explícitamente rotulados como simulación determinista, acompañados de bloques rotulados «Ejecútalo en tu computador (CPython 3.12)» con salidas reales de referencia. Ninguna lección presenta una simulación como paralelismo real.
- **Timeout del worker (`js/pyodide.js:6`):** `EXEC_TIMEOUT_MS = 6000` (6 s) corta cualquier bucle infinito o `sleep` prolongado reiniciando el Web Worker sin congelar la pestaña; en `tools/validate.mjs` un timeout falla la validación. Por ello ningún playground ni test usa `sleep` largos ni tiempos reales.
- **Reestructuración en 6 lecciones v2 + resumen + Mini Banco v6:**
  1. `m18-leccion-1` *(preservado)*: Concurrencia, paralelismo y el GIL (`m18-timeline-anim`, `m18-tool-game`).
  2. `m18-leccion-2` *(preservado, sin `(simulado)` en `h1`)*: Hilos, condiciones de carrera y `Lock` (`m18-race-sim`).
  3. `m18-leccion-3` *(preservado, sin `(simulado)` en `h1`)*: Pools de trabajadores y `multiprocessing` (`m18-mp-sim`).
  4. `m18-leccion-4` *(preservado)*: Programación asíncrona I: corrutinas y bucle de eventos (`m18-async-demo`).
  5. `m18-l5` *(nuevo)*: Programación asíncrona II: tareas, semáforos, colas y cancelación.
  6. `m18-leccion-5` *(preservado)*: Medir rendimiento y Proyecto Final del Libro (`docs/PROYECTO_FINAL.md`).
  7. `m18-resumen` *(preservado)*: Resumen del Módulo 18 (tabla tarea → herramienta + 8 widgets preservados).
  8. `m18-proyecto-minibanco-v6` *(nuevo)*: Proyecto: Mini Banco v6 — Lotes concurrentes y cierre del libro.
  - *Efecto sobre `localStorage`:* todos los IDs previos (`m18-leccion-1..5`, `m18-resumen`, `ej-e18-1..8`) se preservan intactos; los 2 capítulos nuevos (`m18-l5`, `m18-proyecto-minibanco-v6`) y los 8 ejercicios nuevos (`ej-m18-*`) aparecen como pendientes. Total final del libro al cierre de Fase 4: **129 capítulos** y **289 ejercicios**.
## D29. Lote 5A — Ruta opcional de Bases de Datos (`mdb`, `sqlite3`) y Mini Banco v7 (2026-11-30)

- **Viabilidad técnica de `sqlite3` en Pyodide 0.26.4 y Python 3:**
  - En Python 3 del validador (`sqlite3.sqlite_version = 3.40.1`), `sqlite3` viene en la biblioteca estándar y soporta `:memory:`, CRUD, parámetros `?`, `row_factory = sqlite3.Row`, transacciones `with con:` (`commit`/`rollback`), `PRAGMA foreign_keys = ON`, `UNIQUE`, `CHECK`, `FOREIGN KEY`, `executemany`, índices y `EXPLAIN QUERY PLAN`.
  - En Pyodide 0.26.4 (navegador), `sqlite3` está empaquetado aparte de la stdlib base: se actualiza `js/pyodide.worker.js` para ejecutar `await py.loadPackage("sqlite3")` bajo demanda solo cuando el código menciona `sqlite3`, sin añadir dependencias externas ni afectar el arranque de M0–M18.
  - **Persistencia en el navegador:** las bases `:memory:` son efímeras por ejecución y el VFS vive en `localStorage`; por honestidad técnica, todas las lecciones usan `:memory:` y explican que la persistencia en disco real requiere ejecutar en Python local o exportar explícitamente.
- **Estructura de `mdb` ("Ruta: Bases de datos", `track-rutas` opcional posterior a M18):**
  1. `mdb-leccion-1`: Tablas, filas y el modelo relacional.
  2. `mdb-leccion-2`: `SELECT`, filtros, orden y agregaciones.
  3. `mdb-leccion-3`: `INSERT`, `UPDATE`, `DELETE`, parámetros e inyección SQL.
  4. `mdb-leccion-4`: Claves, restricciones y `JOIN`.
  5. `mdb-leccion-5`: Transacciones, índices y proyecto integrador.
  6. `mdb-resumen`: Resumen de la Ruta de Bases de Datos.
  7. `mdb-proyecto-minibanco-v7`: Proyecto: Mini Banco v7 — Persistencia SQLite y repositorio intercambiable.
  - *Efecto sobre índice y `localStorage`:* M0–M18 conservan exactamente sus módulos, orden, IDs y progreso guardado. `mdb` se muestra en una carpeta separada al final del índice («Rutas de Especialización (Opcional)»), sumando 7 capítulos y 16 ejercicios (`ej-mdb-*`) sin tocar M0–M18.
## D30. Lote 5B — Ruta opcional de Automatización (`mauto`), inyección uniforme de `sys.argv` y Mini Banco v8 (2026-11-30)

- **Tabla de viabilidad técnica en Pyodide 0.26.4 vs CPython 3.12 local:**
  - *Ejecutable real (biblioteca estándar en ambos):* `if __name__ == "__main__":`, `sys.argv` (inyectado uniformemente vía `args` / `data-args`), `argparse.ArgumentParser(prog=...).parse_args(lista)`, `SystemExit(n)` (capturado por worker y validador), `sys.stdout` y `sys.stderr`, `pathlib.Path`, `shutil` (`copy2`, `move`), `os.walk`, `glob.glob`, `tempfile.TemporaryDirectory`, `os.environ`, `csv`, `json` y `logging` a archivo en el VFS.
  - *Solo lectura / referencia CPython 3.12 local (no ejecutable o sin efecto real en navegador):* `subprocess`, `os.system`, programación de tareas (`cron`, Programador de tareas de Windows), permisos POSIX reales (`PermissionError` en disco real) y `signal`/`sched` con esperas reales. En el navegador nunca se finge su ejecución: se documentan con salidas reales de CPython 3.12 en bloque rotulado «En tu computador».
- **Formato uniforme de argumentos CLI (`a4cc7cd`):** `js/pyodide.js`, `js/pyodide.worker.js`, `js/judge.js`, `app.js` y `tools/validate.mjs` soportan `data-args='[...]'` en playgrounds y `args: [...]` en tests de ejercicios estableciendo `sys.argv = ["script.py", *args]`. Documentado en `docs/PLANTILLA_LECCION.md`.
- **Estructura de `mauto` ("Ruta: Automatización", `track-rutas` opcional):**
  1. `mauto-leccion-1`: Del script al programa reutilizable (`__main__`, `main()`, códigos de salida).
  2. `mauto-leccion-2`: `sys.argv` y `argparse` (posicionales, opciones, banderas, `choices`, `--help`).
  3. `mauto-leccion-3`: Automatizar archivos (`pathlib`, `os.walk`, `shutil`, modo `--dry-run`).
  4. `mauto-leccion-4`: Entrada, salida y bitácoras (`stdin`, `stdout` vs `stderr`, CSV/JSON, `logging` a archivo).
  5. `mauto-leccion-5`: Scripts robustos, idempotencia y proyecto organizador con `--dry-run`.
  6. `mauto-resumen`: Resumen de la Ruta de Automatización (tabla tarea → herramienta).
  7. `mauto-proyecto-minibanco-v8`: Proyecto: Mini Banco v8 — CLI con `argparse` sobre JSON y SQLite.
  - *Efecto sobre índice y `localStorage`:* M0–M18 y `mdb` permanecen intactos; `mauto` se agrega en `track-rutas` sumando 7 capítulos y 16 ejercicios (`ej-mauto-*`). Totales finales del libro: **21 módulos**, **143 capítulos** y **321 ejercicios**.

## D31. Lote 5C — Ruta opcional Web y APIs (`mweb`, HTTP/JSON sin red) y Mini Banco v9 (2026-11-30)

- **Auditoría de red en el repositorio:**
  - En `js/` y `data/` no existe ninguna llamada ejecutable a `fetch()`, `urllib.request.urlopen()`, `http.client` ni `requests` (el único recurso externo de red es `importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js")` en `js/pyodide.worker.js:2` para cargar el runtime de Pyodide; `requests` solo aparece como texto de ejemplo en M15 sobre `requirements.txt` y el simulador visual de terminal).
- **Tabla de viabilidad técnica en Pyodide 0.26.4 vs Python 3.12 local:**
  - *Ejecutable real sin red (biblioteca estándar):* `json` (`loads`, `dumps(..., sort_keys=True)`, `JSONDecodeError`), `urllib.parse` (`urlparse`, `urlencode`, `parse_qs`, `quote`, `unquote`), `http.HTTPStatus`, `email.message.Message` (cabeceras HTTP), `wsgiref.util.setup_testing_defaults` / `request_uri`, y aplicaciones web modeladas como función pura `manejar(solicitud)` o WSGI `app(environ, start_response)` invocada con diccionarios.
  - *Restringido / bloqueado en worker del navegador:* `urllib.request.urlopen` y `http.client.HTTPConnection` están sujetos a CORS, políticas del navegador o ausencia de sockets TCP reales (sin red local devuelven `URLError: [Errno 111] Connection refused`). `requests` no pertenece a la biblioteca estándar ni se carga desde CDN.
  - *Solo lectura / referencia Python 3.12 local (no ejecutable en navegador):* `http.server.HTTPServer` y `socketserver.TCPServer` se pueden importar, pero escuchar puertos TCP (`bind`/`serve_forever`) no funciona dentro del sandbox del navegador; en los capítulos se documentan únicamente en bloques rotulados «Ejecútalo en tu computador» con versión, sistema y fecha anotados, y cualquier respuesta de API externa simulada se rotula explícitamente «Respuesta simulada».
- **Estrategia pedagógica:**
  - Clientes HTTP se prueban sin red mediante una **función de transporte inyectable** `transporte(metodo, url, cabeceras, cuerpo)` que devuelve respuestas predefinidas (200, 404, 500, JSON inválido, timeout simulado).
  - Servidores y APIs se prueban invocando directamente `manejar(solicitud)` (o WSGI) con diccionarios deterministas y verificando código de estado, cabeceras, cuerpo JSON y estado final del repositorio.
- **Estructura de `mweb` ("Ruta: Web y APIs", `track-rutas` opcional):**
  1. `mweb-leccion-1`: Cómo conversa la web (cliente, servidor, URL, método, cabeceras, estado y cuerpo).
  2. `mweb-leccion-2`: JSON y diseño de una API (recursos, rutas, verbos y códigos coherentes).
  3. `mweb-leccion-3`: Consumir una API sin red con transporte inyectable (`urllib.parse`, errores, reintentos y timeouts).
  4. `mweb-leccion-4`: Construir una API y WSGI como función pura (enrutador con parámetros, validación, 400/404/422).
  5. `mweb-leccion-5`: Seguridad básica en APIs (tokens conceptuales, secretos fuera del código, inyección y límites de tamaño).
  6. `mweb-resumen`: Resumen de la Ruta Web y APIs (tabla situación → código de estado).
  7. `mweb-proyecto-minibanco-v9`: Proyecto: Mini Banco v9 — API HTTP conceptual sobre JSON y SQLite.
  - *Efecto sobre índice y `localStorage`:* M0–M18, `mdb` y `mauto` conservan exactamente sus módulos, orden, IDs y progreso guardado. `mweb` se agrega al final de `track-rutas` sumando 7 capítulos y 16 ejercicios (`ej-mweb-*`).

## D32. Lote 5D — Ruta opcional de Datos con biblioteca estándar (`mdatos`) y Mini Banco v10 (2026-11-30)

- **Tabla de viabilidad técnica en Pyodide 0.26.4 vs CPython 3.12 (cero dependencias externas):**
  - *Ejecutable real (biblioteca estándar en ambos):* `csv` (`reader`, `DictReader`, `DictWriter`, `io.StringIO` con campos con comas, comillas y vacíos), `statistics` (`mean`, `median`, `mode`, `stdev`, `quantiles`, `correlation`, `StatisticsError`), `collections` (`Counter`, `defaultdict`), `itertools` (`groupby`, `accumulate`, `islice`), `decimal.Decimal` (aritmética exacta para dinero), `fractions.Fraction`, `math`, `random.Random(42)` (Mersenne Twister MT19937 idéntico entre CPython 3.12 y Pyodide 0.26.4: `[82, 15, 4, 95, 36]`), `datetime.date` con fechas fijas, `operator.itemgetter` y `sorted(..., key=...)`.
  - *Solo lectura / referencia conceptual (no cargado en el navegador):* comparaciones breves con `pandas` y `matplotlib` rotuladas explícitamente «No se ejecuta aquí; requiere instalar pandas/matplotlib en tu computador».
- **Formato de carga y política de datos sintéticos:**
  - Los conjuntos de datos (ventas de una feria, asistencia a un taller, consumo de agua de un edificio, temperaturas mensuales) se incluyen como cadenas CSV embebidas en `io.StringIO(...)` y se rotulan explícitamente como **«datos de ejemplo inventados»** sin datos personales reales.
- **Estructura de `mdatos` ("Ruta: Datos", `track-rutas` opcional):**
  1. `mdatos-leccion-1`: Datos tabulares y lectura CSV real (`csv.DictReader`, comas, comillas, vacíos).
  2. `mdatos-leccion-2`: Limpiar datos (faltantes, tipos mal formados, duplicados, normalización de texto M17).
  3. `mdatos-leccion-3`: Resumir datos (`statistics`, media vs mediana, dispersión, atípicos, correlación ≠ causalidad).
  4. `mdatos-leccion-4`: Agrupar y transformar (`Counter`, `defaultdict`, `groupby` con orden previo, tablas cruzadas).
  5. `mdatos-leccion-5`: Visualizar sin librerías (histogramas/barras en texto con `ljust`/`rjust` y SVG determinista accesible).
  6. `mdatos-resumen`: Resumen de la Ruta de Datos (tabla pregunta sobre los datos → herramienta estándar).
  7. `mdatos-proyecto-minibanco-v10`: Proyecto: Mini Banco v10 — Reporte estadístico y exportación CSV con `Decimal`.
  - *Efecto sobre índice y `localStorage`:* M0–M18, `mdb`, `mauto` y `mweb` conservan exactamente sus módulos, orden, IDs y progreso guardado. `mdatos` se agrega al final de `track-rutas` sumando 7 capítulos y 16 ejercicios (`ej-mdatos-*`).

## D33. Lote 5E — Portafolio, Evaluación (Diagnóstico, Exámenes, Leitner, Respaldo JSON) y Cierre (2026-11-30)

- **Portafolio (`mportafolio`, `docs/PORTAFOLIO.md`):**
  - Se eligió la **Opción A (Gestor de Feria Agrícola con API pura y Reporte Estadístico)** como proyecto oficial con arnés automático parcial (`ej-mportafolio-3`, 6 pruebas incluyendo 2 ocultas) porque corre 100 % sin red en Pyodide. Estilo, documentación y decisiones se autoevalúan con la rúbrica de 8 criterios × 4 niveles.
- **Evaluación (`mdiag`, `mexam`, `js/eval.js`, `docs/COMPETENCIAS.md`):**
  - Diagnóstico orientativo (`mdiag-inicial`, 16 preguntas enlazadas a lecciones, sin certificación), 5 exámenes acumulativos (`mexam-fundamentos`, `mexam-programador`, `mexam-profesional`, `mexam-algoritmico`, `mexam-experto`) con criterio de aprobación explícito (≥ 8/10 preguntas + 2/2 ejercicios `ej-mexam-<bloque>-1..2`).
  - Repaso espaciado Leitner de 3 cajas (`pybook_leitner_v1`) y respaldo completo en JSON (`pybook_progress_export_v1`) validando esquema antes de sobrescribir `localStorage`.
- **Cierre y sincronización:**
  - `tools/sync-stats.mjs` genera cifras exactas en `index.html`, `README.md` y `docs/PEDAGOGIA.md`; `tools/check-links-and-chain.mjs` verifica enlaces internos y la cadena Mini Banco M13 → v10; `docs/ESTADO_FINAL.md` resume alcance, verificaciones y deuda conocida.

---

## Auditoría de `innerHTML` y Política de Seguridad del Contenido (CSP)

### Auditoría de `innerHTML` (187 apariciones)
Se revisaron todas las asignaciones a `innerHTML` en `app.js` y `js/*.js`:
- **(a) Contenido propio del repositorio (estático y seguro):** plantillas HTML de capítulos (`data/mod*.js`), encabezados de playgrounds, estructura del reporte del juez y mensajes fijos de `js/backup.js` y `app.js`.
- **(b) Datos provenientes del usuario o de `localStorage`:**
  - `js/pyodide.js` (`renderVfsPanel`): los nombres de archivo del VFS y su contenido pasan siempre por `escapeHtml()`.
  - `js/pomodoro.js`: limpia contenedores con `innerHTML = ""` y construye chips/entradas mediante nodos DOM (`document.createElement` + `textContent`).
  - `js/judge.js` y `js/widgets*.js`: todas las salidas de Python, entradas del usuario y nombres de archivos pasan por `escapeHtml()` / `esc()`.
- **(c) Conclusión:** no se detectaron interpolaciones sin escapar de datos de usuario o `localStorage`.

### Evaluación de `<meta http-equiv="Content-Security-Policy">`
En un sitio estático alojado en GitHub Pages:
1. Pyodide (`v0.26.4`) requiere `'wasm-unsafe-eval'` y `https://cdn.jsdelivr.net` en `script-src` / `connect-src` / `worker-src`.
2. Las páginas estáticas `lecciones/*.html` usan un `<script>` inline de redirección a `../index.html#<id>`, y numerosos widgets usan atributos `style="..."` inline.
3. Un `<meta http-equiv="Content-Security-Policy">` no soporta `frame-ancestors` ni `report-uri`, y exigiría `'unsafe-inline'` en `style-src` y `script-src`, reduciendo su utilidad real sin añadir protección efectiva frente a XSS.
**Decisión:** no activar `<meta http-equiv="Content-Security-Policy">` para no romper la redirección estática ni los estilos de widgets; la protección contra inyección se mantiene mediante `escapeHtml()` y nodos DOM.

## D34. Red de seguridad de caracterización (`tools/test-baseline.mjs`) y smoke test (`tools/smoke-browser.mjs`) (2026-12-01)
- **Decisión:** Congelar conteos globales, hashes SHA-256 del HTML normalizado de los 165 capítulos, IDs de widgets por capítulo, hashes de los 366 ejercicios y lista de variables/selectores CSS en `tools/baseline/snapshot.json`, validado en cada `npm test` (`test:baseline`).
- **Motivo:** Garantizar que el refactor de mantenibilidad (widgets, Pomodoro, CSS y extracción de HTML) no altere el comportamiento observable ni el contenido educativo.

## D35. Modularización de widgets bajo demanda (`js/widgets/core.js` + `mod0..mod18.js`) (2026-12-01)
- **Decisión:** Sustituir `js/widgets.js` (4.394 líneas) y `js/widgets_pro.js` (809 líneas) por un núcleo ligero (`js/widgets/core.js`) con registro `PyBook.widgets.register` y 19 archivos por módulo cargados bajo demanda desde `js/loader.js` según `data/manifest.js`.
- **Motivo:** Reducir la carga inicial en portada y aislar el mantenimiento de cada módulo, verificando en `test:manifest` que no queden widgets huérfanos ni faltantes.

## D36. Pomodoro diferido y lógica pura testeable (`js/pomodoro/` + `css/pomodoro.css`) (2026-12-01)
- **Decisión:** Mantener solo `#pomodoro-toggle` en `index.html` y cargar bajo demanda `css/pomodoro.css`, `js/pomodoro/logic.js` y `js/pomodoro/ui.js` al primer clic/foco (o al iniciar si el usuario ya tiene datos en `localStorage`).
- **Motivo:** Evitar ~71 KB iniciales en portada para quienes no usan el temporizador, sin perder claves de almacenamiento, avisos `aria-live` ni alarmas Web Audio.

## D37. CSS modular en parciales (`css/*.css` → `styles.css`) y auditoría de `!important` (2026-12-01)
- **Decisión:** Dividir `styles.css` en 6 parciales (`temas`, `base`, `layout`, `lecciones`, `widgets`, `a11y`) concatenados por `tools/build-css.mjs` (`build:css` / `test:css`).
- **Auditoría de `!important`:** Quedan **8** usos en `styles.css`, todos justificados: `.hidden` (`display: none !important`), `.code-btn.run-btn` y `.complete-btn.completed` (contraste `#ffffff`), `.desktop-only` y `.sidebar.collapsed` (overrides responsivos `@media (max-width: 768px)`), y las 3 reglas de `@media (prefers-reduced-motion: reduce)` (WCAG 2.3.3).

## D38. Extracción de lecciones a `content/<mod>/<id>.html` (2026-12-01)
- **Decisión:** Extraer el HTML de las 165 lecciones a archivos `.html` individuales bajo `content/` compilados hacia `data/*.js` mediante `tools/build-content.mjs` (`build:content` / `test:content`), más revisión automática de texto (`tools/test-text.mjs`).
- **Motivo:** Permitir diffs limpios, corrector ortográfico y edición directa sin riesgo de romper los 165 hashes HTML del baseline ni la compatibilidad estática sin build en producción.

## D39. Política de Seguridad de Contenido (CSP) y `Referrer-Policy` (T4, 2026-12-09)
- **Actualización respecto a la evaluación previa:** Se revierte la decisión anterior de omitir `<meta http-equiv="Content-Security-Policy">`. Al extraer los `<script>` inline de redirección de `lecciones/*.html` y `404.html` hacia el archivo externo `js/seo-redirect.js`, todo el sitio queda libre de scripts inline ejecutables (solo se mantienen bloques inertes `<script type="application/ld+json">`).
- **Política aplicada en `index.html`, `404.html`, `lecciones/*.html` y `ingles/**/*.html`:**
  `default-src 'self'; script-src 'self' https://cdn.jsdelivr.net 'wasm-unsafe-eval'; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://cdn.jsdelivr.net; object-src 'none'; base-uri 'none'; form-action 'none';`
- **Justificación de `'unsafe-inline'` en `style-src`:** Numerosos widgets (`js/widgets/mod*.js`), el indicador de progreso de depuración (`js/pyodide.js`) y `<noscript>` en `index.html` emplean atributos `style="..."` inline para barras dinámicas y layout mínimo sin JS. Se mantiene `'unsafe-inline'` únicamente en `style-src` (nunca en `script-src`).
- **Referrer-Policy:** Se añade `<meta name="referrer" content="strict-origin-when-cross-origin" />` en todas las páginas generadas y de entrada.

## D40. Modularización de `app.js` en `js/app/*.js` y ciclo de vida de listeners (T5 + T6, 2026-12-09)
- **Decisión:** Dividir `app.js` (1.707 líneas) en módulos `defer` bajo `window.PyBook` (`js/app/html.js`, `toast.js`, `theme.js`, `progress.js`, `nav.js`, `search.js`, `render.js`), dejando `app.js` (< 250 líneas) como orquestador de inicialización y estado compartido (`PyBook._ctx`).
- **Prevención de fugas de listeners:** `js/app/render.js` usa delegación de eventos única sobre `#chapter-article` (para `.predict-reveal-btn`, `.predict-input` y `.module-retry-btn`) y un `AbortController` por cada `renderChapter()` para cancelar listeners de playgrounds al cambiar de lección.
- **Saneamiento por defecto:** `js/app/html.js` provee el tagged-template `PyBook.html` (auto-escape por defecto) y `PyBook.setSafeHtml`, documentado en `docs/INVENTARIO_INNERHTML.md` y verificado en `tools/test-a11y-static.mjs` y `tools/test-xss.mjs`.

### D41. Soluciones bajo demanda y hashes en casos ocultos (T7)
- **Medición:** 376 ejercicios totales; 10 Problem Sets (`pset` / >=8 tests), 23 ejercicios en evaluaciones y Problem Sets (`mexam`, `mdiag`, `mportafolio`, `pset`), y 479 casos `hidden: true` en los 376 ejercicios.
- **Decisión:** `tools/build-manifest.mjs` separa `solution` / `solutionFiles` hacia `data/solutions/<mod>.js` (cargados bajo demanda en `js/judge.js` al desbloquear o cargar solución) y reemplaza `expectedOutput` de los casos `hidden: true` por `expectedOutputHash` (SHA-256) sin ofuscar ni prometer seguridad imposible en un sitio estático.
- **Validación:** `tools/fixtures/exercises.js` conserva soluciones y salidas originales para `validate` y `test:ast`.

### D42. Peso del repositorio, exclusión de fixtures y presupuesto de rendimiento (T8–T12)
- **Medición:** `data/exercises.js` (1,08 MB) solo era leído por `tools/` y nunca por el navegador; se movió a `tools/fixtures/exercises.js` (-1,08 MB en `data/` publicado).
- **Evaluación de `lecciones/*.html` (~3,2 MB) y `data/mod*.js`:** se mantienen versionados porque GitHub Pages sirve la rama `main` directamente sin paso de compilación obligatorio, mientras `tools/test-budget.mjs` fija un presupuesto máximo de 1,5 MB para `PRECACHE_SHELL` y 120 KB para el núcleo JS (`app.js`, `js/app/*.js`, `js/storage.js`, `js/loader.js`).
- **PWA y usabilidad móvil:** `manifest.webmanifest` añade `id`, `categories`, `shortcuts` (`?continue=1`), icono `maskable` con zona segura del 75 % y capturas móvil/escritorio; el editor móvil incorpora `autocapitalize=off`, `autocorrect=off`, `spellcheck=false`, barra de símbolos y objetivos táctiles >= 44x44 px.

## D43. Movimiento opcional en la interfaz principal

Los paneles y la barra lateral usan transiciones CSS breves basadas en transformaciones y opacidad. El ancho de lectura y el espacio reservado al índice se actualizan una vez por cambio. El navegador sincroniza las transiciones con la pantalla. El control junto al zoom conserva la preferencia de movimiento de la app y confirma cada cambio. La preferencia de movimiento reducido del sistema se aplica hasta que el usuario elige explícitamente en la app.
