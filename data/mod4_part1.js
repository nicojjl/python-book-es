window.MOD4_PART1 = [
  {
    id: "m4-leccion-1",
    title: "Lección 1. Un ejemplo simple",
    isSub: false,
    html: `
      <h1>Lección 1 — Un ejemplo simple</h1>
      <p>
        Programar a menudo consiste en examinar condiciones y decidir qué acción tomar en cada caso. La
        sentencia <code>if</code> de Python funciona como un <strong>guardia de seguridad</strong> en la entrada
        de un evento: revisa una regla y decide quién pasa y quién no.
      </p>
      <p>
        Observa este programa corto que recorre una lista de coches: si el coche es <code>"bmw"</code> lo
        imprime todo en mayúsculas, y para cualquier otro usa <code>.title()</code>:
      </p>

      <div class="code-playground" data-filename="cars.py">
        <textarea class="code-editor" spellcheck="false">coches = ["audi", "bmw", "subaru", "toyota"]

for coche in coches:
    if coche == "bmw":
        print(coche.upper())
    else:
        print(coche.title())</textarea>
      </div>

      <div class="flow-diagram" id="m4-flow-if" aria-label="Flujo de decisión de if">
        <div class="flow-node" data-if-step="0">
          <div class="flow-node-title">1. Condición</div>
          <div class="flow-node-sub"><code>coche == "bmw"</code></div>
        </div>
        <div class="flow-arrow" data-if-arrow="0" aria-hidden="true">→</div>
        <div class="flow-node" data-if-step="1">
          <div class="flow-node-title">2. ¿Verdadero?</div>
          <div class="flow-node-sub">Ejecuta el bloque <code>if</code></div>
        </div>
        <div class="flow-arrow" data-if-arrow="1" aria-hidden="true">→</div>
        <div class="flow-node" data-if-step="2">
          <div class="flow-node-title">3. ¿Falso?</div>
          <div class="flow-node-sub">Salta el bloque (o va a <code>else</code>)</div>
        </div>
        <div class="flow-controls">
          <button type="button" class="code-btn btn-viz-add" id="m4-if-true-btn">Simular con "bmw" (True)</button>
          <button type="button" class="code-btn btn-viz-mod" id="m4-if-false-btn">Simular con "audi" (False)</button>
          <span id="m4-if-status" class="flow-status">Elige un valor para ver la decisión.</span>
        </div>
      </div>
    `
  },
  {
    id: "m4-leccion-2",
    title: "Lección 2. Pruebas condicionales",
    isSub: false,
    html: `
      <h1>Lección 2 — Pruebas condicionales</h1>
      <p>
        En el corazón de cada <code>if</code> hay una expresión que Python evalúa como <code>True</code>
        (verdadero) o <code>False</code> (falso).
      </p>

      <h2>2.1 Comprobar igualdad (<code>==</code>)</h2>
      <p>
        Diferencia clave: un solo igual (<code>=</code>) <strong>asigna</strong> un valor a una variable,
        mientras que doble igual (<code>==</code>) <strong>compara</strong> si dos valores son iguales y
        devuelve <code>True</code> o <code>False</code>. Usar <code>=</code> dentro de un <code>if</code> es
        un error común de sintaxis.
      </p>

      <h2>2.2 Ignorar mayúsculas/minúsculas al comprobar igualdad</h2>
      <p>
        Python distingue mayúsculas de minúsculas (<code>"Audi" == "audi"</code> es <code>False</code>).
        Para comparar sin importar cómo lo escribió el usuario, convierte temporalmente con
        <code>.lower()</code> sin alterar el valor guardado en la variable.
      </p>

      <h2>2.3 Comprobar desigualdad (<code>!=</code>)</h2>
      <p>
        El operador <code>!=</code> devuelve <code>True</code> cuando dos valores <strong>no</strong> son
        iguales.
      </p>

      <h2>2.4 Comparaciones numéricas</h2>
      <p>
        Con números puedes usar <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>,
        <code>&gt;</code> y <code>&gt;=</code> (por ejemplo para comprobar edades mínimas o puntajes).
      </p>

      <h2>2.5 Comprobar múltiples condiciones (<code>and</code> / <code>or</code>)</h2>
      <ul>
        <li><code>and</code>: devuelve <code>True</code> solo si <strong>ambas</strong> condiciones son verdaderas.</li>
        <li><code>or</code>: devuelve <code>True</code> si <strong>al menos una</strong> condición es verdadera.</li>
        <li>Puedes usar paréntesis para mejorar la legibilidad: <code>(edad_1 &gt;= 21) and (edad_2 &gt;= 21)</code>.</li>
      </ul>

      <div class="interactive-widget" id="m4-truth-table">
        <div class="widget-title">Tabla de verdad interactiva: <code>and</code> / <code>or</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m4-tt-a">Condición A: True</button>
          <button type="button" class="code-btn btn-viz-add" id="m4-tt-b">Condición B: True</button>
        </div>
        <div class="div-cards" id="m4-tt-cards"></div>
      </div>

      <h2>2.6 Comprobar si un valor está en una lista (<code>in</code>)</h2>
      <p>Usa <code>valor in lista</code> para saber si un elemento pertenece a una colección.</p>

      <h2>2.7 Comprobar si un valor NO está en una lista (<code>not in</code>)</h2>
      <p>Usa <code>valor not in lista</code> para confirmar ausencia (por ejemplo, usuarios no bloqueados).</p>

      <h2>2.8 Expresiones booleanas</h2>
      <p>
        Una expresión booleana evalúa a <code>True</code> o <code>False</code> (siempre con inicial mayúscula),
        muy útil para guardar el estado de un programa como <code>juego_activo = True</code> o
        <code>puede_editar = False</code>.
      </p>

      <div class="interactive-widget" id="m4-cond-lab">
        <div class="widget-title">Laboratorio de condiciones</div>
        <div class="demo-controls">
          <input type="text" class="judge-inputs-field" id="m4-cond-left" value="18" aria-label="Valor izquierdo" />
          <select id="m4-cond-op" class="code-btn" aria-label="Operador">
            <option value="==">==</option>
            <option value="!=">!=</option>
            <option value="<">&lt;</option>
            <option value=">">&gt;</option>
            <option value="<=">&lt;=</option>
            <option value=">=" selected>&gt;=</option>
            <option value="in">in</option>
            <option value="not in">not in</option>
          </select>
          <input type="text" class="judge-inputs-field" id="m4-cond-right" value="18" aria-label="Valor derecho" />
        </div>
        <div class="demo-code-line" id="m4-cond-result"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-5-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-2"></div>
    `
  },
  {
    id: "m4-leccion-3",
    title: "Lección 3. Sentencias if",
    isSub: false,
    html: `
      <h1>Lección 3 — Sentencias <code>if</code></h1>

      <h2>3.1 Sentencias <code>if</code> simples</h2>
      <p>
        La forma más sencilla tiene una condición seguida de dos puntos (<code>:</code>) y un bloque indentado
        con 4 espacios. Si la condición es <code>True</code>, Python ejecuta el bloque; si es <code>False</code>,
        lo ignora.
      </p>

      <h2>3.2 Sentencias <code>if-else</code></h2>
      <p>
        Cuando quieres ejecutar una acción si la condición se cumple y otra distinta si no se cumple (nunca
        ambas), usa <code>if-else</code>, como comprobar si alguien tiene edad para votar:
      </p>

      <div class="code-playground" data-filename="voting.py">
        <textarea class="code-editor" spellcheck="false">edad = 19
if edad >= 18:
    print("¡Tienes edad suficiente para votar!")
else:
    print("Lo siento, eres demasiado joven para votar.")</textarea>
      </div>

      <h2>3.3 La cadena <code>if-elif-else</code></h2>
      <p>
        Cuando hay más de dos caminos posibles (como tarifas por edad), Python evalúa cada condición en orden,
        <strong>ejecuta solo el primer bloque que sea <code>True</code></strong> y se salta el resto.
      </p>

      <div class="interactive-widget" id="m4-branch-demo">
        <div class="widget-title">Diagrama interactivo: cadena <code>if-elif-else</code> por edad</div>
        <div class="slice-sliders">
          <label>edad: <strong id="m4-age-val">12</strong> <input type="range" id="m4-age-slider" min="1" max="80" value="12" /></label>
        </div>
        <div id="m4-branch-lines"></div>
        <div class="demo-code-line" id="m4-branch-result" style="margin-top: 8px;"></div>
      </div>

      <h2>3.4 Usar varios bloques <code>elif</code></h2>
      <p>Puedes añadir tantos <code>elif</code> como necesites (por ejemplo, tarifa gratuita para mayores de 65).</p>

      <h2>3.5 Omitir el bloque <code>else</code></h2>
      <p>
        Python no exige un <code>else</code> al final. Si prefieres asegurarte de que solo entren casos válidos
        y explícitos en lugar de un "todo lo demás", termina la cadena con un <code>elif</code> específico.
      </p>

      <h2>3.6 Probar múltiples condiciones</h2>
      <p>
        <strong>Regla de oro:</strong> si necesitas que se ejecute <strong>solo un bloque</strong>, usa
        <code>if-elif-else</code>; si necesitas que se verifiquen <strong>todas</strong> las condiciones
        independientemente (como varios ingredientes pedidos para una pizza), usa varios <code>if</code>
        separados.
      </p>

      <div class="interactive-widget" id="m4-predict-game">
        <div class="widget-title">Juego: ¿Qué se imprime? (<span id="m4-pred-count">1/3</span>)</div>
        <div class="demo-code-line" id="m4-pred-code" style="white-space: pre-wrap;"></div>
        <div class="demo-controls" id="m4-pred-opts" style="margin-top: 10px;"></div>
        <div id="m4-pred-fb" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-5-3"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-6"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-7"></div>
    `
  }
];
