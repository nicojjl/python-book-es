# Plantilla de Lección v2 (`python-book-es`)

Toda lección migrada al contrato v2 debe declarar `v: 2` en su objeto de capítulo dentro de `data/mod*.js`. El validador (`npm run validate`) verifica automáticamente todos los requisitos marcados para cualquier capítulo con `v: 2`.

## Rangos objetivo

- **Prosa pura (sin código ni HTML):** `900–1.300` palabras.
- **Secciones `<h2>` numeradas:** `2–4` (sin contar el cierre si usa `<h2>`).
- **Playgrounds ejecutables:** `3–4`.
- **Bloques Predice (`.predict-box`):** `≥ 1`.
- **Trampas comunes (`.callout.callout-trap`):** `≥ 2`.
- **Mini-quiz "Comprueba lo aprendido":** `3` preguntas (1 de esta lección, 1 de repaso previo, 1 de aplicación) con `data-feedback` en cada opción.
- **Ejercicios:** `2–3` (niveles `1` ★, `2` ★★, `3` ★★★), cada uno con `hints` (`≥ 3`), `astChecks` y `tests` (`≥ 3` distintos con ≥ 1 `hidden: true`, o exención explícita `noVariableInput: true` + `noVariableInputReason` + 1 test exacto cuando el ejercicio no recibe entradas variables).

---

## Bloques copiables (HTML)

### 1. Encabezado `<h1>` y `.lesson-meta`

```html
<h1>Módulo 1 · Lección 1: Título exacto del índice</h1>

<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 20 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#portada">Bienvenida y Hoja de Ruta</a></span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar esta lección podrás:</strong>
    <ul>
      <li>Explicar con tus palabras qué hace el intérprete de Python.</li>
      <li>Escribir y ejecutar un programa secuencial con <code>print()</code>.</li>
      <li>Leer e interpretar un error de sintaxis (<code>SyntaxError</code>).</li>
    </ul>
  </div>
</section>
```

### 2. Gancho inicial (≤ 120 palabras)

```html
<p class="lesson-hook">
  Pregunta o situación cotidiana concreta que motive el concepto de la lección en menos de 120 palabras.
</p>
```

### 3. Sección `<h2>` numerada con ciclo PRIMM + bloque Predice

```html
<h2>1. Título del concepto único</h2>
<p>Explicación breve del modelo mental antes que la sintaxis.</p>

<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <div class="predict-body">
    <label for="pred-m1-1-a">¿Qué crees que aparecerá en pantalla al ejecutar el siguiente código?</label>
    <textarea id="pred-m1-1-a" class="predict-input" rows="2" placeholder="Escribe tu predicción aquí antes de pulsar Ejecutar..."></textarea>
    <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> explicación corta para contrastar tras ejecutar.</p>
  </div>
</details>

<div class="code-playground" data-filename="ejemplo.py">
  <textarea class="code-editor" spellcheck="false">print("Hola")</textarea>
</div>

<div class="callout">
  <div class="callout-title">🔍 Investiga y modifica</div>
  <p>Cambia el texto o el orden de las líneas y vuelve a pulsar <strong>▶ Ejecutar</strong> para comprobar tu hipótesis.</p>
</div>
```

### 4. Trampas comunes (≥ 2 por lección)

```html
<div class="callout callout-trap">
  <div class="callout-title">⚠️ Trampa común: olvidar cerrar una comilla</div>
  <p>Si escribes <code>print("Hola)</code> sin la comilla de cierre, Python detiene el programa antes de ejecutar nada y muestra:</p>
  <pre><code>SyntaxError: unterminated string literal (detected at line 1)</code></pre>
  <p>Lee siempre el número de línea y busca dónde abriste una comilla o un paréntesis sin cerrarlo.</p>
</div>
```

### 5. Widget (solo si aclara un modelo mental)

Reutiliza los contenedores existentes (`.flow-diagram`, `.interactive-widget` o `.viz-card`) conservando sus `id` originales.

### 6. Mini-quiz "Comprueba lo aprendido" (3 preguntas con feedback por opción)

```html
<section class="quiz-container" aria-label="Comprueba lo aprendido">
  <h2>Comprueba lo aprendido</h2>

  <div class="quiz-question" data-answer="b">
    <p class="quiz-prompt">1. Pregunta sobre esta lección…</p>
    <label class="quiz-option" data-feedback="Incorrecto: explica por qué falla esta opción.">
      <input type="radio" name="q-m1-1-1" value="a" /> Opción A
    </label>
    <label class="quiz-option" data-feedback="¡Correcto! Refuerzo breve de la idea clave.">
      <input type="radio" name="q-m1-1-1" value="b" /> Opción B
    </label>
    <label class="quiz-option" data-feedback="Incorrecto: aclara la confusión habitual.">
      <input type="radio" name="q-m1-1-1" value="c" /> Opción C
    </label>
    <div class="quiz-feedback" role="status" aria-live="polite"></div>
  </div>

  <!-- Repetir para preguntas 2 (repaso previo) y 3 (aplicación) con name único -->

  <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
  <span class="quiz-result" role="status" aria-live="polite"></span>
</section>
```

### 7. Ejercicios en 3 niveles (★, ★★, ★★★)

En la lección:

```html
<h2>Practica lo aprendido</h2>
<div class="exercise-judge exercise-mount" data-exercise-id="ej-m1-1-1"></div>
<div class="exercise-judge exercise-mount" data-exercise-id="ej-m1-1-2"></div>
<div class="exercise-judge exercise-mount" data-exercise-id="ej-m1-1-3"></div>
```

En `data/exercises.js`:

```js
"ej-m1-1-1": {
  id: "ej-m1-1-1",
  level: 1, // 1 = ★ Guiado, 2 = ★★ Aplicado, 3 = ★★★ Reto
  title: "Ejercicio 1.1: Título original",
  description: "Enunciado claro y original…",
  filename: "ejercicio_1_1.py",
  starterCode: "...",
  solution: "...",
  hints: [
    "Pista 1 (conceptual)…",
    "Pista 2 (estructural)…",
    "Pista 3 (casi completa)…"
  ],
  tests: [
    { label: "Caso base", inputs: [], expectedLines: ["..."] },
    { label: "Caso borde", inputs: [], regex: "..." },
    { label: "Caso oculto", inputs: [], expectedLines: ["..."], hidden: true }
  ],
  astChecks: [
    { requireCalls: ["print"], message: "Usa la función `print()`." }
  ]
}
```

### 8. Resumen en 5 líneas y "Qué sigue"

```html
<section class="lesson-summary-box">
  <h2>Resumen en 5 líneas</h2>
  <ul>
    <li>Idea clave 1.</li>
    <li>Idea clave 2.</li>
    <li>Idea clave 3.</li>
    <li>Idea clave 4.</li>
    <li>Idea clave 5.</li>
  </ul>
  <p class="lesson-next">
    <strong>Qué sigue:</strong> en la <a href="#m1-leccion-2">Lección 2: Variables</a> guardarás datos con nombre para reutilizarlos sin repetir texto.
  </p>
</section>
```

## Atributos de validación en playgrounds

- `data-expected-error="TipoError"`: declara que un playground está diseñado para provocar una excepción controlada (por ejemplo `ValueError`, `TypeError`, `KeyError`). El validador exige que falle exactamente con ese tipo de error.
- `data-inputs="val1|val2|..."`: proporciona entradas simuladas (separadas por `|` o como arreglo JSON) para que `npm run validate` ejecute playgrounds con `input()` sin marcarlos como `SKIP`. En el navegador, el estudiante sigue respondiendo de forma interactiva.


## Inyección uniforme de argumentos CLI (`data-args` y `t.args`)

- **Playgrounds (`.code-playground`):** admite opcionalmente `data-args='["--opcion", "valor"]'` (JSON válido de cadenas). Tanto el navegador (`app.js` → `js/pyodide.js` → `js/pyodide.worker.js`) como `tools/validate.mjs` establecen `sys.argv = ["script.py", *args]` antes de ejecutar el bloque.
- **Tests de ejercicios (`data/exercises.js`):** cada caso `t` puede incluir `args: ["--opcion", "valor"]`, inyectado con exactamente el mismo formato en `js/judge.js` y `tools/validate.mjs`.


---

## Dónde editar el HTML de cada lección

El HTML fuente de cada lección vive en `content/<moduleId>/<chapterId>.html`. Los archivos `data/mod*.js` e `intro.js` son artefactos generados para mantener compatibilidad sin paso de build en producción: tras editar un `.html` en `content/`, ejecuta `npm run build` y `npm test`.
