window.MOD4_PART1 = [
  {
    id: "m4-leccion-1",
    title: "Lección 1. Un ejemplo simple",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 4 · Lección 1: Un ejemplo simple</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m3-leccion-1">M3-L1 (Bucle for)</a> y <a href="#m1-leccion-3">M1-L3 (Strings)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Escribir una bifurcación <code>if</code> / <code>else</code> para que tu programa elija entre dos caminos según el valor de una variable.</li>
            <li>Normalizar cadenas con <code>.strip().lower()</code> antes de compararlas con <code>==</code>.</li>
            <li>Controlar qué líneas van dentro del <code>if</code> (8 espacios dentro de un <code>for</code>) y cuáles corren siempre.</li>
            <li>Reconocer el mensaje real de Python 3.12 cuando confundes asignación (<code>=</code>) con igualdad (<code>==</code>).</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Hasta ahora todos tus programas avanzaban en línea recta: cada elemento de una lista recibía exactamente el mismo trato. Pero en la vida real las reglas cambian según los datos: en una boletería de micro un estudiante paga tarifa rebajada y un adulto paga tarifa normal; en un cartel de siglas, <code>"tne"</code> debe imprimirse en mayúsculas (<code>"TNE"</code>) mientras los demás textos usan formato título. Para tomar decisiones en tiempo de ejecución, Python usa la sentencia <code>if</code>.
      </p>

      <h2>1. Anatomía de <code>if</code> / <code>else</code></h2>
      <p>
        Una sentencia <code>if</code> evalúa una condición cuya respuesta solo puede ser verdadera (<code>True</code>) o falsa (<code>False</code>). Si resulta <code>True</code>, Python ejecuta el bloque indentado de 4 espacios; si resulta <code>False</code>, salta ese bloque y ejecuta la rama alternativa <code>else:</code> (si la escribiste).
      </p>
      <p>
        Al combinar un bucle <code>for</code> del Módulo 3 con un <code>if</code>, cada elemento de la lista pasa por la misma pregunta y toma el camino que le corresponde. Observa los dos niveles de indentación en <code>boletos_siglas.py</code>: 4 espacios para entrar al <code>for</code> y 8 espacios para el bloque interno del <code>if</code> y del <code>else</code>.
      </p>

      <div class="code-playground" data-filename="boletos_siglas.py">
        <textarea class="code-editor" spellcheck="false">pases = ["adulto", "tne", "adulto mayor", "escolar"]

for pase in pases:
    if pase == "tne":
        print(pase.upper())
    else:
        print(pase.title())</textarea>
      </div>

      <p>
        En la primera vuelta, <code>pase</code> vale <code>"adulto"</code>. Como <code>"adulto" == "tne"</code> es <code>False</code>, Python omite la línea indentada bajo el <code>if</code>, entra al bloque <code>else:</code> e imprime <code>Adulto</code>. En la segunda vuelta, <code>pase</code> toma el valor <code>"tne"</code>, la condición resulta <code>True</code>, se ejecuta <code>pase.upper()</code> produciendo <code>TNE</code> y el bloque <code>else:</code> se salta por completo.</p>
      <p>
        Fíjate en la arquitectura de la decisión: en cada vuelta del bucle se ejecuta exactamente una de las dos ramas, nunca ambas y nunca ninguna. Si en algún problema solo te interesa reaccionar cuando la condición es verdadera y no hacer nada en el caso contrario, puedes omitir el <code>else:</code> sin ningún problema.
      </p>
      <p>
        Usa el diagrama interactivo de abajo para simular ambos caminos y ver qué nodo se enciende cuando la condición devuelve <code>True</code> frente a cuando devuelve <code>False</code>.
      </p>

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

      <h2>2. Comparación de textos y normalización con <code>.strip().lower()</code></h2>
      <p>
        En Python, las cadenas se comparan carácter por carácter según su código Unicode exacto, de modo que <code>"TNE" == "tne"</code> devuelve <code>False</code>. Para aceptar cualquier combinación de mayúsculas, minúsculas o espacios accidentales sin escribir múltiples condiciones, normalizamos temporalmente con <code>texto.strip().lower()</code> dentro del <code>if</code>.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m4-1-a">En <code>normalizar_tarifa.py</code>, la entrada <code>" TNE "</code> tiene espacios y mayúsculas. ¿Entrará a la rama <code>if</code> y se modificará el string original guardado en <code>entradas</code>?</label>
          <textarea id="pred-m4-1-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> sí entra al <code>if</code> porque <code>" TNE ".strip().lower()</code> produce <code>"tne"</code>, pero el string original en la lista permanece intacto porque los strings son inmutables.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="normalizar_tarifa.py">
        <textarea class="code-editor" spellcheck="false">entradas = [" TNE ", "tne", "Adulto", "Escolar"]

for entrada in entradas:
    if entrada.strip().lower() == "tne":
        print(f"Pase rebajado detectado (original: '{entrada}')")
    else:
        print(f"Tarifa estándar: {entrada.strip().title()}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega <code>"tNe  "</code> a la lista <code>entradas</code> en <code>normalizar_tarifa.py</code> y pulsa <strong>▶ Ejecutar</strong>. Comprueba que <code>.strip().lower()</code> lo reconoce al instante sin agregar otra condición.
        </p>
      </div>

      <h2>3. Flujo dentro y fuera del <code>if</code>, y el error clásico <code>=</code> vs <code>==</code></h2>
      <p>
        Igual que en los bucles del Módulo 3, una línea con 4 espacios dentro de un <code>for</code> corre en todas las vueltas, mientras que una línea con 8 espacios dentro del <code>if</code> corre únicamente cuando la condición se cumple:
      </p>

      <div class="code-playground" data-filename="alerta_feria.py">
        <textarea class="code-editor" spellcheck="false">stock_cajas = [10, 0, 4, 0, 7]
agotados = 0

for cajas in stock_cajas:
    if cajas == 0:
        agotados += 1
        print("Alerta: puesto sin stock.")
    print(f"Revisado puesto con {cajas} cajas")

print(f"Total puestos sin stock: {agotados}")</textarea>
      </div>

      <p>
        En <code>alerta_feria.py</code>, observa con cuidado el nivel de sangría de cada línea: la línea 7 (<code>print("Alerta: puesto sin stock.")</code>) tiene 8 espacios porque depende tanto del <code>for</code> como del <code>if</code>; la línea 8 (<code>print(f"Revisado puesto...")</code>) vuelve a 4 espacios, por lo que corre en todas las vueltas sin importar si el stock era cero; y la línea 10 está al margen izquierdo (0 espacios) para mostrar el conteo total una única vez al finalizar.</p>
      <p>
        Un descuido muy frecuente al empezar consiste en escribir un solo signo <code>=</code> (asignación) dentro del <code>if</code> en lugar de <code>==</code> (igualdad). En Python, un solo signo igual guarda un valor en una variable, mientras que dos signos iguales comparan dos expresiones y producen <code>True</code> o <code>False</code>. Para protegerte de bugs silenciosos donde una condición sobreescribe una variable por accidente, Python 3.12 detiene el archivo antes de correr con el mensaje exacto <code>SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?</code>:
      </p>

      <div class="code-playground" data-filename="error_igual_if.py" data-expected-error="SyntaxError">
        <textarea class="code-editor" spellcheck="false">tarifa = "adulto"
if tarifa = "escolar":
    print("Descuento aplicado")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: olvidar los dos puntos <code>:</code> en <code>if</code> o <code>else</code></div>
        <p>
          Tanto <code>if condicion:</code> como <code>else:</code> terminan obligatoriamente en dos puntos. Omitirlos produce <code>SyntaxError: expected ':'</code>, y dejar el bloque debajo sin sangría lanza <code>IndentationError: expected an indented block</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: comparar textos sin limpiar mayúsculas ni espacios</div>
        <p>
          <code>"Escolar" == "escolar"</code> y <code>"escolar " == "escolar"</code> son <code>False</code>. Cuando compares texto ingresado por personas, aplica <code>.strip().lower()</code> antes de usar <code>==</code>.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m4-l1">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. (Esta lección) ¿Qué ocurre si escribes <code>if monto = 1000:</code> en Python 3.12?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: Python prohíbe asignaciones simples dentro de if para evitar bugs silenciosos."><input type="radio" name="qm4l1_1" value="a" /> Cambia <code>monto</code> a <code>1000</code> y entra al bloque.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Python lanza SyntaxError y te sugiere usar == en lugar de =."><input type="radio" name="qm4l1_1" value="b" /> Lanza <code>SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: no es un TypeError de ejecución, sino un error de sintaxis antes de correr."><input type="radio" name="qm4l1_1" value="c" /> Lanza <code>TypeError</code>.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M3) Si tienes un <code>if</code> dentro de un <code>for</code>, ¿cuántos espacios de sangría recomienda PEP 8 para el cuerpo del <code>if</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! 4 espacios por el for más 4 espacios por el if = 8 espacios."><input type="radio" name="qm4l1_2" value="a" /> 8 espacios (4 por el <code>for</code> + 4 por el <code>if</code>).</label>
            <label class="quiz-option" data-feedback="Incorrecto: con 4 espacios la línea quedaría al nivel del for, fuera del if."><input type="radio" name="qm4l1_2" value="b" /> 4 espacios.</label>
            <label class="quiz-option" data-feedback="Incorrecto: 2 espacios por nivel no cumple PEP 8."><input type="radio" name="qm4l1_2" value="c" /> 2 espacios.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. (Aplicación) Si <code>ciudad = " Valparaíso "</code>, ¿qué evalúa <code>ciudad.strip().lower() == "valparaíso"</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: .strip() quita los espacios de los bordes y .lower() convierte la V en v."><input type="radio" name="qm4l1_3" value="a" /> <code>False</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: ambos métodos existen en str y no lanzan error."><input type="radio" name="qm4l1_3" value="b" /> Lanza <code>ValueError</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Tras quitar espacios y pasar a minúsculas, ambas cadenas coinciden exactamente."><input type="radio" name="qm4l1_3" value="c" /> <code>True</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>5. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li><code>if condicion:</code> ejecuta su bloque indentado únicamente cuando la condición es <code>True</code>.</li>
        <li><code>else:</code> captura el camino alternativo cuando la condición es <code>False</code>.</li>
        <li><code>=</code> asigna un valor; <code>==</code> compara igualdad (confundirlos produce <code>SyntaxError</code>).</li>
        <li>Normaliza textos con <code>.strip().lower()</code> antes de compararlos sin alterar el original.</li>
        <li>Dentro de un <code>for</code>, el cuerpo de un <code>if</code> lleva 8 espacios de sangría según PEP 8, mientras que las instrucciones al nivel del bucle llevan 4 espacios y el cierre final vuelve al margen izquierdo (0 espacios). Esta disciplina visual permite leer de un vistazo qué líneas dependen de la condición y cuáles corren siempre en cada vuelta.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m4-leccion-2">Lección 2 (Pruebas condicionales)</a> dominarás todos los operadores de comparación (<code>!=</code>, <code>&lt;=</code>, <code>&gt;=</code>), los operadores lógicos (<code>and</code>, <code>or</code>, <code>not</code>) y la pertenencia con <code>in</code>.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-m4-1-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-m4-1-2"></div>
    `
  },
  {
    id: "m4-leccion-2",
    title: "Lección 2. Pruebas condicionales",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 4 · Lección 2: Pruebas condicionales</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25–30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m4-leccion-1">M4-L1 (Sentencia if)</a> y <a href="#m2-leccion-4">M2-L4 (Límites booleanos)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Construir expresiones booleanas usando <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> y <code>&gt;=</code>.</li>
            <li>Combinar múltiples condiciones con <code>and</code>, <code>or</code> y <code>not</code> aprovechando el cortocircuito.</li>
            <li>Verificar pertenencia en listas con <code>in</code> / <code>not in</code> y reconocer valores <em>truthy</em> y <em>falsy</em>.</li>
            <li>Evitar la trampa clásica <code>if opcion == "si" or "yes":</code> y el <code>TypeError</code> al comparar texto con número.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        En un sistema real rara vez basta una sola igualdad: para otorgar un descuento en la feria necesitas comprobar si el monto supera $10.000 <strong>y</strong> el cliente lleva bolsa reutilizable; para validar una entrada, revisar si el código está <strong>en</strong> la lista de invitados <strong>y no</strong> está bloqueado. Dominar las pruebas condicionales te permite expresar cualquier regla de negocio con precisión matemática.
      </p>

      <h2>1. Operadores de comparación y el error de mezclar texto con número</h2>
      <p>
        Además de <code>==</code> (igual) y <code>!=</code> (distinto), Python ofrece los cuatro operadores de orden: <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> y <code>&gt;=</code>. Todos devuelven un booleano (<code>True</code> o <code>False</code>). Puedes comparar enteros con decimales sin problema (<code>1500.0 &gt;= 1500</code> es <code>True</code>), pero comparar un string con un número usando orden (<code>"18" &gt; 10</code>) lanza el mensaje real <code>TypeError: '&gt;' not supported between instances of 'str' and 'int'</code>.
      </p>

      <div class="code-playground" data-filename="comparaciones_tarifa.py">
        <textarea class="code-editor" spellcheck="false">edad = 21
saldo_bip = 1200

print("¿Edad == 21?:", edad == 21)
print("¿Edad != 18?:", edad != 18)
print("¿Mayor o igual a 18?:", edad &gt;= 18)
print("¿Saldo menor a 800?:", saldo_bip < 800)</textarea>
      </div>

      <div class="code-playground" data-filename="error_str_int.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">edad_texto = "18"
print(edad_texto > 10)</textarea>
      </div>

      <p>
        Siempre que recibas un número guardado como texto, conviértelo primero con <code>int()</code> o <code>float()</code> (M1-L4) antes de compararlo con <code>&lt;</code> o <code>&gt;</code>. Fíjate también en una diferencia sutil: <code>"18" == 18</code> no lanza error, simplemente devuelve <code>False</code> porque un string nunca es igual a un entero; en cambio, <code>"18" &gt; 10</code> sí lanza <code>TypeError</code> porque no existe un orden natural entre letras y números.</p>
      <p>
        Prueba distintas combinaciones de valores y operadores en el laboratorio interactivo siguiente para comprobar al instante qué expresiones devuelven <code>True</code> y cuáles devuelven <code>False</code>. Fíjate especialmente en los casos límite donde ambos lados valen exactamente lo mismo: <code>18 &gt; 18</code> da <code>False</code>, pero <code>18 &gt;= 18</code> da <code>True</code>.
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

      <h2>2. Operadores lógicos (<code>and</code>, <code>or</code>, <code>not</code>) y cortocircuito</h2>
      <p>
        <code>and</code> devuelve <code>True</code> solo si ambas condiciones son verdaderas; <code>or</code> devuelve <code>True</code> si al menos una lo es; y <code>not</code> invierte el valor booleano. Python evalúa de izquierda a derecha en <strong>cortocircuito</strong> (<em>short-circuiting</em>): en una expresión <code>A and B</code>, si <code>A</code> resulta <code>False</code> el resultado ya está decidido y Python ni siquiera ejecuta <code>B</code>; de forma análoga, en <code>A or B</code>, si <code>A</code> ya es <code>True</code>, omite <code>B</code>.</p>
      <p>
        Este cortocircuito no es solo una optimización de velocidad: sirve como escudo de seguridad. Poner primero <code>cuotas != 0</code> delante de <code>monto / cuotas &gt; 500</code> garantiza que jamás intentarás dividir por cero. Si invirtieras el orden de ambos lados, el programa fallaría al instante con <code>ZeroDivisionError</code>. En cuanto a prioridad, Python evalúa siempre primero <code>not</code>, luego <code>and</code> y por último <code>or</code> (<code>not &gt; and &gt; or</code>). Cuando mezcles <code>and</code> y <code>or</code> en una misma regla de negocio —como <code>(es_socio or tiene_cupon) and monto &gt;= 5000</code>—, usa paréntesis explícitos para que cualquier lector entienda la intención sin dudar.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m4-2-a">En <code>cortocircuito_division.py</code>, <code>cuotas</code> vale <code>0</code> y la línea 4 evalúa <code>cuotas != 0 and monto / cuotas &gt; 500</code>. ¿Lanzará <code>ZeroDivisionError</code> o entrará al <code>else</code>?</label>
          <textarea id="pred-m4-2-a" class="predict-input" rows="2" placeholder="Anota qué pasará con la división..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> no lanza error porque <code>cuotas != 0</code> es <code>False</code> y el cortocircuito de <code>and</code> detiene la evaluación antes de tocar <code>monto / cuotas</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="cortocircuito_division.py">
        <textarea class="code-editor" spellcheck="false">monto = 12000
cuotas = 0

if cuotas != 0 and monto / cuotas > 500:
    print("Cuota alta")
else:
    print("División evitada de forma segura (cuotas es 0)")</textarea>
      </div>

      <div class="interactive-widget" id="m4-truth-table">
        <div class="widget-title">Tabla de verdad interactiva: <code>and</code> / <code>or</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m4-tt-a">Condición A: True</button>
          <button type="button" class="code-btn btn-viz-add" id="m4-tt-b">Condición B: True</button>
        </div>
        <div class="div-cards" id="m4-tt-cards"></div>
      </div>

      <div class="interactive-widget" id="m4-truth-lab">
        <div class="widget-title">Evaluador de tablas de verdad + cortocircuito</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m4-tl-a">A: True</button>
          <select id="m4-tl-op" class="code-btn" aria-label="Operador lógico">
            <option value="and">and</option>
            <option value="or">or</option>
            <option value="not">not A</option>
          </select>
          <button type="button" class="code-btn btn-viz-add" id="m4-tl-b">B: True</button>
        </div>
        <div class="demo-code-line" id="m4-tl-out"></div>
      </div>

      <h2>3. Pertenencia (<code>in</code> / <code>not in</code>) y valores <em>truthy</em> / <em>falsy</em></h2>
      <p>
        Para comprobar si un dato aparece dentro de una lista, una tupla o un string, utiliza el operador de pertenencia <code>in</code> y su negación legible <code>not in</code>. Por ejemplo, <code>"palta" in compras</code> recorre la colección buscando coincidencia exacta y devuelve un booleano limpio sin que tengas que escribir bucles manuales.</p>
      <p>
        Además, en Python toda expresión puede actuar directamente como condición gracias a los valores de verdad implícitos: los valores vacíos o nulos (<code>0</code>, <code>0.0</code>, <code>""</code>, <code>[]</code>, <code>()</code>, <code>None</code> y <code>False</code>) son <strong>falsy</strong> (se comportan como falso), mientras que cualquier número distinto de cero o colección con al menos un elemento es <strong>truthy</strong> (se comporta como verdadero). Por eso <code>if not nombre:</code> detecta cadenas vacías con mucha más claridad que <code>if len(nombre) == 0:</code>.
      </p>

      <div class="code-playground" data-filename="pertenencia_y_truthy.py">
        <textarea class="code-editor" spellcheck="false">suspendidos = ["carlos", "eva"]
vecino = "lucia"

if vecino not in suspendidos:
    print(f"{vecino.title()} puede reservar cancha.")

nombre = ""
if not nombre:
    print("Error: el nombre no puede estar vacío.")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia <code>vecino = "carlos"</code> y <code>nombre = "Sofía"</code> en <code>pertenencia_y_truthy.py</code> y vuelve a ejecutar. Verifica qué mensajes dejan de aparecer y por qué. Luego prueba cambiar <code>suspendidos</code> por una lista vacía y observa cómo cualquier vecino pasa la comprobación <code>not in</code> sin lanzar errores, lo que hace que este patrón sea igual de seguro tanto con listas largas como con listas vacías.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: escribir <code>if opcion == "si" or "yes":</code></div>
        <p>
          Python agrupa eso como <code>(opcion == "si") or ("yes")</code>. Como <code>"yes"</code> es un texto no vacío (<em>truthy</em>), el <code>if</code> se cumple <strong>siempre</strong>, incluso si <code>opcion == "no"</code>. Escribe <code>opcion == "si" or opcion == "yes"</code> o mejor aún <code>opcion in ("si", "yes")</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: confundir <code>"0"</code> (<em>truthy</em>) con <code>0</code> (<em>falsy</em>)</div>
        <p>
          El entero <code>0</code> es <em>falsy</em>, pero el string <code>"0"</code> tiene un carácter dentro y evalúa a <code>True</code>. Convierte a entero con <code>int()</code> antes de validar numéricamente para no dejar pasar ceros disfrazados de texto. Ten en cuenta además que <code>in</code> busca coincidencia exacta: en listas muy grandes de miles de elementos recorre uno por uno en tiempo lineal <code>O(n)</code>, lo que funciona perfecto para catálogos pequeños y luego optimizaremos con conjuntos (<code>set</code>) en módulos avanzados.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m4-l2">
        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">1. (Esta lección) Si <code>resp = "no"</code>, ¿qué evalúa <code>resp == "si" or "s"</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: 's' no se compara contra resp; se evalúa por sí solo como string no vacío."><input type="radio" name="qm4l2_1" value="a" /> <code>False</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: es sintácticamente válido, por eso es una trampa lógica tan peligrosa."><input type="radio" name="qm4l2_1" value="b" /> Lanza <code>SyntaxError</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! (resp == 'si') es False, pero 's' es truthy, así que la expresión completa siempre entra al if."><input type="radio" name="qm4l2_1" value="c" /> Un valor <em>truthy</em> (<code>"s"</code>), por lo que el <code>if</code> siempre entra.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M3) ¿Por qué conviene guardar una lista fija de códigos permitidos como tupla <code>("si", "yes")</code> en <code>if resp in ("si", "yes"):</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! Es inmutable, compacta y deja claro que las opciones permitidas son fijas."><input type="radio" name="qm4l2_2" value="a" /> Porque las opciones son fijas y la tupla impide mutarlas por accidente.</label>
            <label class="quiz-option" data-feedback="Incorrecto: in funciona igual sobre listas, tuplas y strings."><input type="radio" name="qm4l2_2" value="b" /> Porque <code>in</code> no funciona con listas.</label>
            <label class="quiz-option" data-feedback="Incorrecto: las tuplas no ordenan sus elementos automáticamente."><input type="radio" name="qm4l2_2" value="c" /> Porque la tupla ordena las palabras automáticamente.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">3. (Aplicación) ¿Qué ocurre al ejecutar <code>"25" &gt;= 18</code> en Python 3.12?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: Python no convierte strings a enteros automáticamente al comparar con &gt;=."><input type="radio" name="qm4l2_3" value="a" /> Devuelve <code>True</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! No se puede comparar orden entre str e int sin convertir primero con int()."><input type="radio" name="qm4l2_3" value="b" /> Lanza <code>TypeError: '&gt;=' not supported between instances of 'str' and 'int'</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: == devuelve False entre '25' y 18, pero &gt;= lanza TypeError."><input type="radio" name="qm4l2_3" value="c" /> Devuelve <code>False</code>.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>5. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li>Las comparaciones <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code> producen <code>True</code> o <code>False</code>.</li>
        <li>Comparar texto con número usando <code>&lt;</code> o <code>&gt;</code> lanza <code>TypeError</code>.</li>
        <li><code>and</code> y <code>or</code> usan cortocircuito de izquierda a derecha; precedencia <code>not &gt; and &gt; or</code>.</li>
        <li>Usa <code>in</code> / <code>not in</code> para pertenencia y <code>if not texto:</code> para detectar vacíos.</li>
        <li>Nunca abrevies <code>x == "a" or "b"</code>; escribe <code>x == "a" or x == "b"</code> o mejor aún <code>x in ("a", "b")</code> para comparar contra varios valores fijos de forma legible y libre de bugs silenciosos. Recuerda también que en tablas de verdad interactivas puedes verificar cada combinación de <code>A</code> y <code>B</code> antes de escribir condiciones compuestas largas, y que poner paréntesis explícitos cuando mezclas <code>and</code> con <code>or</code> ahorra horas de depuración.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m4-leccion-3">Lección 3 (Sentencias <code>if-elif-else</code>)</a> aprenderás a diseñar cadenas exclusivas de varias tarifas, evitar ramas muertas y elegir entre <code>elif</code> y múltiples <code>if</code> independientes.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-5-1"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-2"></div>
    `
  },
  {
    id: "m4-leccion-3",
    title: "Lección 3. Sentencias if",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 4 · Lección 3: Sentencias <code>if</code></h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25–30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m4-leccion-2">M4-L2 (Pruebas condicionales)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Construir cadenas exclusivas <code>if-elif-else</code> ordenando correctamente los umbrales.</li>
            <li>Detectar y corregir ramas muertas causadas por condiciones mal ordenadas.</li>
            <li>Distinguir cuándo usar <code>if-elif-else</code> (una sola opción) frente a varios <code>if</code> independientes (opciones acumulativas).</li>
            <li>Usar una expresión ternaria corta para asignaciones binarias simples.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina programar la tarifa de un ascensor patrimonial o un pasaje de micro en Valparaíso con cuatro tramos según la edad: gratis para menores de 6 años, tarifa escolar hasta 17, adulto hasta 64 y adulto mayor desde 65. Si ordenas mal un <code>elif</code> o usas varios <code>if</code> cuando correspondía una cadena exclusiva, podrías cobrar dos tarifas a la misma persona o dejar un tramo inalcanzable.
      </p>

      <h2>1. De <code>if-else</code> a la cadena exclusiva <code>if-elif-else</code></h2>
      <p>
        Cuando existen exactamente dos caminos mutuamente excluyentes (por ejemplo, habilitado para votar o aún menor de edad), basta <code>if-else</code>. Cuando debes elegir <strong>una sola opción</strong> entre tres o más tramos, encadena <code>if</code>, uno o más <code>elif</code> y, si conviene, un <code>else</code> final. Python revisa las condiciones de arriba hacia abajo, <strong>ejecuta únicamente la primera que resulta <code>True</code></strong> y salta todo lo demás.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m4-3-a">En <code>tarifa_micro.py</code>, cambia mentalmente <code>edad = 65</code>. ¿En qué rama exacta entra y qué tarifa se imprime?</label>
          <textarea id="pred-m4-3-a" class="predict-input" rows="2" placeholder="Indica la rama y el valor de tarifa..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>65 &lt; 6</code>, <code>65 &lt; 18</code> y <code>65 &lt; 65</code> son todas <code>False</code>, así que entra al <code>else:</code> y cobra <code>350</code> (adulto mayor).</p>
        </div>
      </details>

      <div class="code-playground" data-filename="tarifa_micro.py">
        <textarea class="code-editor" spellcheck="false">edad = 65

if edad < 6:
    tarifa = 0
elif edad < 18:
    tarifa = 250
elif edad < 65:
    tarifa = 700
else:
    tarifa = 350

print(f"Tarifa del pasaje: \${tarifa}")</textarea>
      </div>

      <p>
        Fíjate en la línea 5: no hace falta escribir <code>elif edad &gt;= 6 and edad &lt; 18:</code> porque si Python llegó hasta ahí es porque <code>edad &lt; 6</code> ya resultó <code>False</code>. Cada peldaño hereda automáticamente la negación de todos los peldaños superiores, manteniendo las condiciones breves y sin solapamientos.</p>
      <p>
        Al diseñar cualquier cadena <code>if-elif-else</code>, haz siempre la prueba de los <strong>valores borde</strong>: verifica qué pasa justo en los umbrales exactos (<code>6</code>, <code>18</code> y <code>65</code> en <code>tarifa_micro.py</code>). Cambiar un <code>&lt;</code> por un <code>&lt;=</code> desplaza el límite en una unidad entera y provoca que una persona de 18 años pague tarifa escolar por error. Mueve el deslizador interactivo de abajo justo sobre los valores 5, 6, 17, 18, 64 y 65 para ver cómo cambia la rama activa.
      </p>

      <div class="interactive-widget" id="m4-branch-demo">
        <div class="widget-title">Diagrama interactivo: cadena <code>if-elif-else</code> por edad</div>
        <div class="slice-sliders">
          <label>edad: <strong id="m4-age-val">12</strong> <input type="range" id="m4-age-slider" min="1" max="80" value="12" /></label>
        </div>
        <div id="m4-branch-lines"></div>
        <div class="demo-code-line" id="m4-branch-result" style="margin-top: 8px;"></div>
      </div>

      <h2>2. Ramas muertas por mal orden y múltiples <code>if</code> independientes</h2>
      <p>
        En una cadena <code>if-elif</code>, colocar primero una condición demasiado amplia secuestra los casos específicos que vienen debajo. Si escribes <code>if edad &gt;= 18:</code> antes de <code>elif edad &gt;= 65:</code>, cuando llega un pasajero de 70 años la primera prueba ya da <code>True</code> y la segunda rama jamás se ejecuta en toda la vida del programa (se convierte en una <strong>rama muerta</strong> o <em>dead code</em>). Para evitarlo, ordena siempre tus umbrales en una sola dirección: estrictamente crecientes (<code>&lt; 6</code>, <code>&lt; 18</code>, <code>&lt; 65</code>) o estrictamente decrecientes (<code>&gt;= 65</code>, <code>&gt;= 18</code>, <code>&gt;= 6</code>).
      </p>
      <p>
        Por el contrario, cuando <strong>pueden cumplirse varias reglas al mismo tiempo</strong> (por ejemplo, acumular agregados en un completo o aplicar varios avisos del clima), debes usar sentencias <code>if</code> independientes sin <code>elif</code>. Y para asignaciones binarias muy cortas, existe la expresión ternaria <code>a if cond else b</code>:
      </p>

      <div class="code-playground" data-filename="multi_if_completo.py">
        <textarea class="code-editor" spellcheck="false">agregados = ["palta", "tomate"]

if "palta" in agregados:
    print("Agregando palta.")
if "chucrut" in agregados:
    print("Agregando chucrut.")
if "tomate" in agregados:
    print("Agregando tomate.")

temp = 24
clima = "cálido" if temp &gt;= 22 else "fresco"
print("Clima de hoy:", clima)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia el segundo y tercer <code>if</code> de <code>multi_if_completo.py</code> por <code>elif</code> y ejecuta de nuevo. Observa cómo deja de agregarse el tomate porque la cadena <code>if-elif</code> se detiene apenas encuentra <code>"palta"</code>. Pregúntate siempre si los casos son excluyentes (una sola tarifa, una sola categoría de temperatura) o acumulativos (varios beneficios o ingredientes a la vez) antes de decidir entre <code>elif</code> y varios <code>if</code>.
        </p>
      </div>

      <div class="interactive-widget" id="m4-branch-router">
        <div class="widget-title">Ruteador animado: <code>if-elif-else</code> vs. múltiples <code>if</code></div>
        <div class="slice-sliders">
          <label>edad: <strong id="m4-br-age-val">20</strong> <input type="range" id="m4-br-age" min="0" max="80" value="20" /></label>
        </div>
        <div class="div-cards" id="m4-br-panels"></div>
      </div>

      <div class="interactive-widget" id="m4-predict-game">
        <div class="widget-title">Juego: ¿Qué se imprime? (<span id="m4-pred-count">1/3</span>)</div>
        <div class="demo-code-line" id="m4-pred-code" style="white-space: pre-wrap;"></div>
        <div class="demo-controls" id="m4-pred-opts" style="margin-top: 10px;"></div>
        <div id="m4-pred-fb" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <h2>3. Error de sintaxis al dejar un <code>else:</code> sin bloque</h2>
      <p>
        Todo <code>if</code>, <code>elif</code> y <code>else</code> abre un bloque subordinado que exige al menos una instrucción indentada con 4 espacios debajo. Si escribes <code>else:</code> y olvidas la sangría de la línea siguiente —o dejas el bloque vacío sin nada dentro—, Python 3.12 detiene el programa antes de empezar con el mensaje real <code>IndentationError: expected an indented block after 'else' statement</code>. Recuerda que si no necesitas hacer nada en el caso contrario, la solución más limpia es omitir el <code>else:</code> por completo:
      </p>

      <div class="code-playground" data-filename="error_else_vacio.py" data-expected-error="IndentationError">
        <textarea class="code-editor" spellcheck="false">edad = 10
if edad &gt;= 18:
    print("Adulto")
else:
print("Menor")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: rama muerta en <code>elif</code></div>
        <p>
          Si pones <code>if nota &gt;= 4.0:</code> antes de <code>elif nota &gt;= 6.0:</code>, un <code>6.5</code> entrará siempre en la primera rama. Ordena los umbrales de mayor a menor (<code>&gt;= 6.0</code> antes que <code>&gt;= 4.0</code>) o de menor a mayor (<code>&lt; 4.0</code> antes que <code>&lt; 6.0</code>).
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: anidar expresiones ternarias</div>
        <p>
          Usa <code>a if cond else b</code> solo para dos opciones cortas y directas, como elegir una etiqueta de estado o un texto breve. Si hay tres o más casos, o si alguna rama requiere más de una instrucción, escribe siempre una cadena <code>if-elif-else</code> clara y con 4 espacios de sangría para que cualquier persona pueda leerla sin descifrar paréntesis anidados.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m4-l3">
        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">1. (Esta lección) Si escribes <code>if edad &gt;= 18: ... elif edad &gt;= 65: ...</code> con <code>edad = 70</code>, ¿qué rama se ejecuta?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! 70 &gt;= 18 es True primero, así que la rama elif edad &gt;= 65 queda como código muerto."><input type="radio" name="qm4l3_1" value="a" /> La primera (<code>edad &gt;= 18</code>); la segunda nunca se alcanza.</label>
            <label class="quiz-option" data-feedback="Incorrecto: if-elif ejecuta la primera coincidencia, no la más específica."><input type="radio" name="qm4l3_1" value="b" /> La segunda (<code>edad &gt;= 65</code>).</label>
            <label class="quiz-option" data-feedback="Incorrecto: en una cadena if-elif solo corre una rama como máximo."><input type="radio" name="qm4l3_1" value="c" /> Ambas ramas.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. (Repaso M3) ¿Qué función integrada del Módulo 3 devuelve el valor máximo de una lista de temperaturas?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: sum() devuelve la suma total, no el máximo."><input type="radio" name="qm4l3_2" value="a" /> <code>sum(temps)</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: len() devuelve la cantidad de elementos."><input type="radio" name="qm4l3_2" value="b" /> <code>len(temps)</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! max(temps) devuelve el mayor elemento de la colección."><input type="radio" name="qm4l3_2" value="c" /> <code>max(temps)</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">3. (Aplicación) Un pedido puede llevar simultáneamente descuento por socio y despacho gratis. ¿Qué estructura debes usar?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: if-elif impediría aplicar el segundo beneficio si ya se cumplió el primero."><input type="radio" name="qm4l3_3" value="a" /> Una cadena <code>if-elif-else</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Como ambas condiciones pueden cumplirse a la vez, corresponden dos if independientes."><input type="radio" name="qm4l3_3" value="b" /> Dos sentencias <code>if</code> independientes.</label>
            <label class="quiz-option" data-feedback="Incorrecto: una expresión ternaria elige solo uno de dos valores."><input type="radio" name="qm4l3_3" value="c" /> Una expresión ternaria.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>5. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li>Usa <code>if-elif-else</code> cuando solo una rama entre varias deba ejecutarse.</li>
        <li>Ordena los umbrales de forma consistente para no dejar ramas muertas.</li>
        <li>Usa varios <code>if</code> separados cuando puedan cumplirse varias condiciones a la vez.</li>
        <li>El <code>else</code> final es opcional; omitirlo o cerrarlo con <code>elif</code> evita aceptar datos fuera de rango.</li>
        <li>Reserva el ternario <code>a if cond else b</code> para asignaciones cortas de dos caminos y nunca anides dos ternarios en la misma línea porque se vuelven ilegibles. Antes de cerrar cualquier bloque condicional, haz una tabla mental con al menos cuatro casos de prueba: una entrada normal por cada rama, el valor exacto del umbral límite y un caso inesperado fuera del rango habitual para confirmar que ninguna rama queda muerta ni devuelve una tarifa equivocada.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m4-leccion-4">Lección 4 (Usar sentencias <code>if</code> con listas)</a> combinarás condicionales con bucles <code>for</code>, validación de listas vacías y cruce de catálogos.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-5-3"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-4"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-5"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-6"></div>
      <div class="exercise-judge" data-exercise-id="ej-5-7"></div>
    `
  }
];
