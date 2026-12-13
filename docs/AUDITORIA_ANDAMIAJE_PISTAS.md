# Auditoría de Escalera de Ayudas, Juez, Andamiaje y PRIMM (`python-book-es`)

> **Cobertura:** `376` ejercicios (`tools/fixtures/exercises.js`), `js/judge.js`, `js/pyodide.js`, `js/app/render.js` y `205` bloques `.predict-box` en `140` capítulos.
> **Detalle por ejercicio:** [`docs/auditoria-pistas.csv`](auditoria-pistas.csv).

## 1. Escalera de Ayudas (376 ejercicios)

- **Bug crítico de renderizado (`145 / 376` ejercicios, `mod-9` en adelante):** `hints` usa objetos `{ level, text }`, pero `js/judge.js:546` interpola ``<li>${h}</li>`` sin extraer `h.text`, mostrando `[object Object]` en pantalla.
- **Fuga de solución en pistas (`203 / 376`, 54.0%):** La Pista 3 entrega líneas literales o bloques ```python``` de la solución oficial en vez de un caso resuelto parecido (ej. `ej-m0-1-2`, `ej-m1-p1`, `ej-m1-p3`, `ej-m2-p1`, `ej-m2-p2`).
- **Ausencia de caso resuelto parecido (`372 / 376`, 98.9%):** Solo 4 ejercicios incluyen un ejemplo análogo en sus pistas.
- **Repetición de enunciado (`3 / 376`):** `ej-m3-p14`, `ej-m10-p1`, `ej-e17-7`.
- **Pista 1 salta directo a código (`1 / 376`):** `ej-suma-input`.

## 2. Mensajes de Error del Juez (`js/judge.js` y `js/pyodide.js`)

- **Entrada que falló (`js/judge.js:875`):** Solo muestra `r.inputs` (`input()`), omitiendo `t.vars` (`31` ejercicios), `t.appendCode` (`312` ejercicios) y `t.args`.
- **Salida esperada vs. obtenida:** Correcto en `renderLineDiffHtml`; los casos ocultos ocultan `expected`/`actual` y muestran `inferHiddenCategory(t)` sin revelar la solución.
- **Sintaxis vs. Lógica vs. Rendimiento:** `detectDiffHint` (`js/judge.js:304`) agrupa `SyntaxError`, `IndentationError` y errores de ejecución bajo un mismo mensaje genérico; `js/pyodide.js:156` atribuye todo timeout a un "bucle infinito", incluso en problemas de complejidad $O(n^2)$ (`mod-16`, `mexam-algoritmico`).

## 3. Progresión de Andamiaje

- `mod-4` tiene **15/15** ejercicios de completar (`0` desde cero, `0` depurar, `0` extender).
- `mod-11` salta a **9/9** desde cero sin transición.
- `mdatos` regresa a **16/17** completar (`0` depurar/extender) y `mexam` mantiene **5/10** completar con esqueletos precargados.

## 4. Bloques "Predice" (PRIMM)

- **205** `.predict-box` en **140** capítulos cuentan con `.predict-input` y `.predict-reveal` oculto inicialmente por `js/app/render.js:136-154`.
- **Brecha:** No existe comparación automática ni acoplamiento con **▶ Ejecutar** del `.code-playground`; el botón "👁 Revelar respuesta" puede pulsarse sin escribir predicción ni ejecutar el código.
