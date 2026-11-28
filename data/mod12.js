/**
 * Módulo 12 (Extra / Intermedio): Funciones Avanzadas.
 */
window.MOD12_DATA = [
  {
    id: "m12-leccion-1",
    title: "Lección 1. Funciones como objetos",
    isSub: true,
    html: `
      <h1>Módulo 12 (Extra) · Funciones Avanzadas</h1>
      <h2>Lección 1: Funciones como objetos</h2>
      <p>
        En Python las funciones son <strong>ciudadanos de primera clase</strong>: puedes asignarlas a variables, guardarlas en listas o diccionarios y pasarlas como argumentos a otras funciones (<strong>funciones de orden superior</strong>).
      </p>
      <p>
        Las funciones anónimas <code>lambda</code> permiten escribir funciones cortas de una sola expresión (por ejemplo en <code>sorted(..., key=lambda x: x[1])</code>, <code>map</code> o <code>filter</code>).
      </p>

      <div class="exercise-mount" data-exercise-id="ej-e12-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-2"></div>
    `
  },
  {
    id: "m12-leccion-2",
    title: "Lección 2. Alcance (LEGB) y closures",
    isSub: true,
    html: `
      <h2>Lección 2: Alcance de variables y closures</h2>
      <p>
        Python busca cualquier nombre siguiendo la regla <strong>LEGB</strong>: <strong>L</strong>ocal → <strong>E</strong>nclosing (función contenedora) → <strong>G</strong>lobal → <strong>B</strong>uilt-in.
        Un error clásico es <code>UnboundLocalError</code>: intentar leer una variable global y reasignarla dentro de la misma función sin <code>global</code>.
      </p>
      <p>
        Un <strong>closure</strong> es una función interna que "recuerda" las variables de la función externa incluso después de que esta haya terminado (usando <code>nonlocal</code> si necesita modificarlas).
      </p>

      <h3>Visualizador interactivo LEGB</h3>
      <div id="m12-legb-viz" class="viz-card"></div>

      <h3>Juego: ¿Qué valor tiene <code>x</code>?</h3>
      <div id="m12-scope-game" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-4"></div>
    `
  },
  {
    id: "m12-leccion-3",
    title: "Lección 3. Decoradores",
    isSub: true,
    html: `
      <h2>Lección 3: Decoradores</h2>
      <p>
        Un <strong>decorador</strong> es una función que envuelve a otra para añadirle comportamiento antes o después de ejecutarse (como envolver un regalo).
        Se aplica con <code>@decorador</code>, acepta <code>*args, **kwargs</code> para funcionar con cualquier firma y usa <code>@functools.wraps(fn)</code> para conservar el nombre y docstring originales.
        También existen fábricas de decoradores (decoradores con argumentos) y utilidades listas como <code>@functools.lru_cache</code>.
      </p>

      <h3>Visualizador animado de un decorador</h3>
      <div id="m12-deco-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-7"></div>
    `
  },
  {
    id: "m12-leccion-4",
    title: "Lección 4. Generadores e iteradores",
    isSub: true,
    html: `
      <h2>Lección 4: Generadores e iteradores</h2>
      <p>
        Un <strong>iterador</strong> responde a <code>next()</code> y lanza <code>StopIteration</code> al agotarse.
        Una función con <code>yield</code> es un <strong>generador</strong>: produce valores bajo demanda (<em>evaluación perezosa</em>) sin cargar millones de elementos en memoria.
        También puedes crear expresiones generadoras <code>(x*x for x in range(10))</code> y combinar iteradores con <code>itertools</code> (<code>count</code>, <code>cycle</code>, <code>chain</code>, <code>islice</code>).
      </p>

      <h3>Demo interactiva: Pausa y reanuda en cada <code>yield</code></h3>
      <div id="m12-gen-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-9"></div>
    `
  },
  {
    id: "m12-leccion-5",
    title: "Lección 5. Recursividad",
    isSub: true,
    html: `
      <h2>Lección 5: Recursividad</h2>
      <p>
        Una función recursiva se llama a sí misma y necesita siempre un <strong>caso base</strong> (cuándo detenerse) y un <strong>caso recursivo</strong> (cómo acercarse al caso base).
        Si olvidas el caso base, Python agota la pila de llamadas y lanza <code>RecursionError</code>.
      </p>

      <h3>Visualizador animado de la pila: <code>factorial(5)</code></h3>
      <div id="m12-rec-viz" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e12-10"></div>
      <div class="exercise-mount" data-exercise-id="ej-e12-11"></div>
    `
  },
  {
    id: "m12-resumen",
    title: "Resumen del Módulo 12",
    isSub: true,
    html: `
      <h2>Resumen del Módulo 12: Funciones Avanzadas</h2>
      <h3>Insignias del Módulo 12</h3>
      <div id="m12-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m12-b1"><div class="mod-badge-title">⚡ Funcional</div><div class="mod-badge-desc">Lección 1 o E12.1 y E12.2.</div></div>
        <div class="mod-badge" data-badge-id="m12-b2"><div class="mod-badge-title">🧠 Recordador</div><div class="mod-badge-desc">Lección 2 o E12.3 y E12.4.</div></div>
        <div class="mod-badge" data-badge-id="m12-b3"><div class="mod-badge-title">🎁 Decorador</div><div class="mod-badge-desc">Lección 3 o E12.5 a E12.7.</div></div>
        <div class="mod-badge" data-badge-id="m12-b4"><div class="mod-badge-title">🦥 Perezoso (en el buen sentido)</div><div class="mod-badge-desc">Lección 4 o E12.8 y E12.9.</div></div>
        <div class="mod-badge" data-badge-id="m12-b5"><div class="mod-badge-title">🌀 Recursión controlada</div><div class="mod-badge-desc">Lección 5 o E12.10 y E12.11.</div></div>
      </div>

      <h3>Hoja de trucos</h3>
      <div class="demo-controls">
        <button type="button" id="m12-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m12-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h3>Quiz final del Módulo 12 (10 preguntas)</h3>
      <div id="mod12-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">1. ¿Qué significa que las funciones son ciudadanos de primera clase?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q1" value="a" /> Que solo existen en módulos.</label><label class="quiz-option"><input type="radio" name="m12q1" value="b" /> Que pueden asignarse a variables, guardarse en colecciones y pasarse como argumentos.</label><label class="quiz-option"><input type="radio" name="m12q1" value="c" /> Que no aceptan parámetros.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">2. ¿Cuántas expresiones puede contener el cuerpo de una función <code>lambda</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q2" value="a" /> Una sola expresión.</label><label class="quiz-option"><input type="radio" name="m12q2" value="b" /> Hasta 5 sentencias.</label><label class="quiz-option"><input type="radio" name="m12q2" value="c" /> Cualquier bucle <code>for</code>.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿Qué significa la sigla LEGB?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q3" value="a" /> List, Enum, Global, Bool.</label><label class="quiz-option"><input type="radio" name="m12q3" value="b" /> Loop, Else, Generator, Break.</label><label class="quiz-option"><input type="radio" name="m12q3" value="c" /> Local, Enclosing, Global, Built-in.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">4. ¿Qué palabra clave permite a una función interna modificar una variable del ámbito envolvente (enclosing)?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q4" value="a" /> <code>global</code></label><label class="quiz-option"><input type="radio" name="m12q4" value="b" /> <code>nonlocal</code></label><label class="quiz-option"><input type="radio" name="m12q4" value="c" /> <code>outer</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">5. ¿Para qué sirve <code>@functools.wraps(fn)</code> dentro de un decorador?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q5" value="a" /> Preserva metadatos como <code>__name__</code> y <code>__doc__</code> de la función decorada.</label><label class="quiz-option"><input type="radio" name="m12q5" value="b" /> Acelera los bucles.</label><label class="quiz-option"><input type="radio" name="m12q5" value="c" /> Evita usar <code>*args</code>.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. ¿Qué decorador de <code>functools</code> memoriza resultados de llamadas repetidas?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q6" value="a" /> <code>@wraps</code></label><label class="quiz-option"><input type="radio" name="m12q6" value="b" /> <code>@partial</code></label><label class="quiz-option"><input type="radio" name="m12q6" value="c" /> <code>@lru_cache</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">7. ¿Qué palabra clave convierte una función en un generador perezoso?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q7" value="a" /> <code>return</code></label><label class="quiz-option"><input type="radio" name="m12q7" value="b" /> <code>yield</code></label><label class="quiz-option"><input type="radio" name="m12q7" value="c" /> <code>next</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">8. ¿Qué excepción lanza un iterador cuando ya no quedan más elementos?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q8" value="a" /> <code>StopIteration</code></label><label class="quiz-option"><input type="radio" name="m12q8" value="b" /> <code>IndexError</code></label><label class="quiz-option"><input type="radio" name="m12q8" value="c" /> <code>ValueError</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. ¿Qué función de <code>itertools</code> permite tomar los primeros N elementos de un generador infinito?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q9" value="a" /> <code>itertools.cycle</code></label><label class="quiz-option"><input type="radio" name="m12q9" value="b" /> <code>itertools.count</code></label><label class="quiz-option"><input type="radio" name="m12q9" value="c" /> <code>itertools.islice</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">10. ¿Qué ocurre si una función recursiva no tiene caso base?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m12q10" value="a" /> Devuelve <code>0</code>.</label><label class="quiz-option"><input type="radio" name="m12q10" value="b" /> Lanza <code>RecursionError</code> al agotar la pila.</label><label class="quiz-option"><input type="radio" name="m12q10" value="c" /> Se convierte en generador.</label></div></div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
    `
  }
];
