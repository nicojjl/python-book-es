window.MOD6_PART2 = [
  {
    id: "m6-leccion-3",
    v: 2,
    title: "Lección 3. while con listas y diccionarios",
    isSub: false,
    html: `
      <h1>Módulo 6 · Lección 3: while con listas y diccionarios</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m6-leccion-2">Bucles <code>while</code></a> y <a href="#m5-leccion-2">Recorrer diccionarios</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar por qué borrar elementos de una lista dentro de un <code>for</code> provoca saltos silenciosos.</li>
            <li>Vaciar una cola de elementos pendientes con <code>while lista:</code>, <code>.pop()</code> y <code>.append()</code>.</li>
            <li>Eliminar todas las apariciones de un valor repetido usando <code>while valor in lista:</code> y <code>.remove()</code>.</li>
            <li>Llenar un diccionario dinámicamente con <code>input()</code> validando respuestas dentro de un bucle <code>while</code>.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina la cola de pedidos en una sanguchería en Lima o una panadería en Montevideo: mientras preparas un pedido,
        sale de la lista de pendientes y pasa a la de entregados, o se agota un ingrediente y debes retirar todos los
        pedidos repetidos que lo pedían. Si intentas borrar elementos directamente dentro de un <code>for</code>, Python
        se salta elementos en silencio. Aquí verás cómo resolverlo limpiamente con <code>while</code>.
      </p>

      <h2>1. Mover elementos de una cola con <code>while lista:</code> y <code>.pop()</code></h2>
      <p>
        Cuando una lista cambia de tamaño en plena ejecución, el bucle <code>while</code> es la herramienta adecuada. En
        Python, una lista con al menos un elemento se evalúa como <code>True</code> y una lista vacía (<code>[]</code>)
        como <code>False</code>. Por eso, escribir <code>while pendientes:</code> significa literalmente: <em>mientras
        quede algún elemento por procesar</em>.
      </p>
      <p>
        En cada vuelta, <code>.pop()</code> extrae un elemento y acorta la lista en una posición, garantizando la
        condición de progreso hasta que <code>pendientes</code> quede vacía. Si quieres respetar el orden exacto de
        llegada (primero en entrar, primero en salir), usa <code>.pop(0)</code>.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m6-3-a">Con <code>.pop()</code> sin argumentos, ¿qué cliente se atiende primero: <code>"camila"</code> o <code>"diego"</code>?</label>
          <textarea id="pred-m6-3-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>.pop()</code> saca desde el final de la lista, así que atiende primero a <code>"diego"</code>, luego a <code>"bruno"</code> y por último a <code>"camila"</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="cola_pedidos.py">
        <textarea class="code-editor" spellcheck="false">sin_confirmar = ["camila", "bruno", "diego"]
confirmados = []

while sin_confirmar:
    cliente = sin_confirmar.pop()
    print(f"Confirmando pedido de {cliente.title()}...")
    confirmados.append(cliente)

print("Pendientes:", sin_confirmar)
print("Confirmados:", confirmados)</textarea>
      </div>

      <div class="interactive-widget" id="m6-conveyor-demo">
        <div class="widget-title">Demo interactiva "Cinta transportadora"</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m6-conv-step">Mover siguiente (pop → append)</button>
          <button type="button" class="code-btn" id="m6-conv-reset">↺ Reiniciar</button>
        </div>
        <div class="sort-row-label"><code>sin_confirmar</code>:</div>
        <div class="list-visualizer" id="m6-conv-src"></div>
        <div class="sort-row-label"><code>confirmados</code>:</div>
        <div class="list-visualizer" id="m6-conv-dst"></div>
      </div>

      <h2>2. Eliminar todas las apariciones con <code>while valor in lista:</code></h2>
      <p>
        El método <code>lista.remove(valor)</code> borra únicamente la <strong>primera</strong> coincidencia que
        encuentra. Si un elemento aparece tres veces —por ejemplo un producto agotado en una lista de pedidos— una sola
        llamada deja dos copias intactas. Envolverlo en <code>while valor in lista:</code> vuelve a buscar desde el inicio
        en cada vuelta hasta que no quede ninguna aparición.
      </p>

      <div class="code-playground" data-filename="limpiar_repetidos.py">
        <textarea class="code-editor" spellcheck="false">comanda = ["empanada", "humita", "empanada", "pastel", "humita", "jugo"]

while "humita" in comanda:
    comanda.remove("humita")

print("Comanda disponible:", comanda)</textarea>
      </div>

      <p>
        Para entender a fondo por qué este enfoque funciona sin sorpresas, imagina las posiciones de la lista como
        casilleros numerados en una estantería. Cuando un bucle recorre esos casilleros en orden y tú retiras un objeto
        del medio, todos los objetos a la derecha se corren un espacio hacia la izquierda para tapar el hueco. Si el
        recorrido sigue avanzando al casillero siguiente, pasa de largo por el elemento que acaba de ocupar el lugar del
        borrado. Por eso, cuando dos platos iguales aparecen seguidos en la comanda, el borrado directo dentro de un
        recorrido fijo deja uno vivo sin mostrar ningún error ni advertencia.
      </p>
      <p>
        En cambio, al repetir mientras el valor siga presente en la lista, cada vuelta comienza una búsqueda limpia desde
        el principio y retira la primera coincidencia disponible. Cuando ya no queda ninguna copia, la comprobación de
        pertenencia resulta falsa y el ciclo se detiene en el instante exacto. Esta misma lógica se aplica a cualquier
        cola de tareas: si extraes elementos uno a uno desde una lista de pendientes y los trasladas a una lista de
        completados, el tamaño disminuye en cada paso y tienes la certeza matemática de que el programa terminará.
      </p>
      <p>
        En la siguiente sección llevarás esta idea un paso más lejos al combinar ciclos controlados con entradas por
        teclado y diccionarios. Verás cómo un pequeño bucle de validación dentro del ciclo principal impide que una
        respuesta mal escrita cierre una encuesta antes de tiempo o contamine los datos acumulados.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Reemplaza <code>"humita"</code> por <code>"empanada"</code> y ejecuta de nuevo. Luego intenta pedirle al bucle
          que elimine un plato que no existe (como <code>"sopa"</code>) y verifica que el <code>while</code> termina en
          cero vueltas sin lanzar <code>ValueError</code>.
        </p>
      </div>

      <h2>3. Llenar un diccionario con <code>input()</code> y validación</h2>
      <p>
        Combinando una bandera booleana, <code>input()</code> y un diccionario vacío <code>{}</code>, puedes construir
        encuestas o registros interactivos en tiempo real. Además, un pequeño <code>while</code> interno permite
        repreguntar únicamente si la respuesta de cierre no es válida (<code>"si"</code> o <code>"no"</code>), evitando
        que un error de tipeo cierre la encuesta antes de tiempo.
      </p>

      <div class="code-playground" data-filename="encuesta_destinos.py" data-inputs="Sofía|Valdivia|si|Mateo|Cusco|no">
        <textarea class="code-editor" spellcheck="false">respuestas = {}
encuesta_activa = True

while encuesta_activa:
    nombre = input("¿Cómo te llamas? ").strip()
    destino = input("¿Qué ciudad te gustaría visitar? ").strip()
    if nombre and destino:
        respuestas[nombre] = destino

    repetir = input("¿Alguien más responderá? (si/no) ").strip().lower()
    while repetir not in ("si", "sí", "no"):
        repetir = input("Responde solo 'si' o 'no': ").strip().lower()
    if repetir == "no":
        encuesta_activa = False

for nombre, destino in respuestas.items():
    print(f"{nombre.title()} quisiera visitar {destino.title()}.")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: borrar elementos dentro de un bucle <code>for</code></div>
        <p>
          Al ejecutar <code>for item in comanda: comanda.remove(item)</code>, el contador interno del <code>for</code>
          avanza de índice mientras los elementos restantes se desplazan hacia la izquierda. Si hay dos elementos
          seguidos que coinciden, el segundo se salta sin lanzar ningún error ni advertencia. Usa siempre
          <code>while valor in lista:</code> o itera sobre una copia (<code>comanda[:]</code>).
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: leer <code>lista[0]</code> dentro de <code>while lista:</code> sin vaciarla</div>
        <p>
          Si dentro de <code>while pendientes:</code> solo lees <code>pendientes[0]</code> y olvidas llamar a
          <code>.pop()</code>, la lista nunca se acorta y creas un bucle infinito inmediato. Y si llamas a
          <code>lista.remove("x")</code> fuera de un <code>if/while "x" in lista:</code> cuando <code>"x"</code> no
          existe, Python detiene el programa con:
        </p>
        <pre><code>ValueError: list.remove(x): x not in list</code></pre>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Por qué <code>while pendientes:</code> se detiene solo al usar <code>pendientes.pop()</code> dentro?</p>
          <label class="quiz-option" data-feedback="Incorrecto: .pop() no ejecuta break; simplemente reduce la lista hasta vaciarla.">
            <input type="radio" name="q-m6-3-1" value="a" /> Porque <code>.pop()</code> ejecuta un <code>break</code> automático
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Cuando la lista queda vacía ([]), su valor booleano pasa a False y el while termina.">
            <input type="radio" name="q-m6-3-1" value="b" /> Porque al quedar vacía (<code>[]</code>), la lista se evalúa como <code>False</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: una lista vacía no lanza error al evaluarse en un while; solo termina el ciclo.">
            <input type="radio" name="q-m6-3-1" value="c" /> Porque Python detiene el bucle con un <code>IndexError</code> silencioso
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M5) En una encuesta guardada en un diccionario, si dos personas se llaman <code>"Ana"</code> y haces <code>respuestas[nombre] = destino</code>, ¿qué ocurre?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Las claves de un diccionario son únicas: la segunda asignación sobrescribe el valor anterior.">
            <input type="radio" name="q-m6-3-2" value="a" /> La segunda respuesta sobrescribe a la primera
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: asignar una clave existente actualiza su valor sin lanzar KeyError.">
            <input type="radio" name="q-m6-3-2" value="b" /> Python lanza un <code>KeyError</code> por clave duplicada
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Python no crea listas automáticamente a menos que tú las inicialices explícitamente.">
            <input type="radio" name="q-m6-3-2" value="c" /> Python guarda ambos destinos en una lista automáticamente
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Quieres eliminar todas las ocurrencias de <code>"agotado"</code> en <code>stock</code> sin saltarte elementos seguidos. ¿Qué opción es correcta?</p>
          <label class="quiz-option" data-feedback="Incorrecto: .remove() una sola vez elimina únicamente la primera coincidencia.">
            <input type="radio" name="q-m6-3-3" value="a" /> <code>stock.remove("agotado")</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: borrar directamente dentro de un for sobre la misma lista salta elementos adyacentes.">
            <input type="radio" name="q-m6-3-3" value="b" /> <code>for x in stock: stock.remove("agotado")</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! while 'agotado' in stock vuelve a comprobar en cada vuelta hasta borrar todos.">
            <input type="radio" name="q-m6-3-3" value="c" /> <code>while "agotado" in stock: stock.remove("agotado")</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-7-8"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-7-9"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-7-10"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Nunca borres elementos de una lista mientras la recorres directamente con un bucle <code>for</code>.</li>
          <li>Usa <code>while lista:</code> junto con <code>.pop()</code> y <code>.append()</code> para transferir elementos de una cola a otra.</li>
          <li>Usa <code>while valor in lista: lista.remove(valor)</code> para eliminar todas las repeticiones sin lanzar <code>ValueError</code>.</li>
          <li>Combina <code>while</code>, <code>input()</code> y diccionarios para registrar respuestas dinámicas y validar comandos.</li>
          <li>Recuerda que claves repetidas en un diccionario sobrescriben el valor previo.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> Repasa tus logros en el <a href="#m6-resumen">Resumen del Módulo 6</a> y luego pon todo
          en práctica en el <a href="#m6-proyecto-2">Proyecto Integrador 2: Cajero interactivo de kiosco</a>.
        </p>
      </section>
    `
  },
  {
    id: "m6-resumen",
    title: "Resumen del Módulo 6",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 6</h1>
      <p>
        En este módulo diste un salto decisivo: tus programas dejaron de tener datos fijos y ahora conversan con el
        usuario en tiempo real. Aprendiste que <code>input()</code> siempre devuelve una cadena de texto
        (<code>str</code>), por lo que limpiar con <code>.strip().lower()</code> y convertir con <code>int()</code> o
        <code>float()</code> es indispensable antes de calcular o comparar números.
      </p>
      <p>
        También dominaste la repetición indefinida con <code>while</code>: sabes distinguir cuándo conviene frente a
        <code>for</code>, cómo controlar sesiones mediante contadores, valores centinela, banderas booleanas,
        <code>break</code> y <code>continue</code>, y cómo verificar siempre la condición de progreso para evitar bucles
        infinitos. Finalmente, aplicaste <code>while</code> para vaciar colas con <code>.pop()</code>, purgar duplicados
        con <code>.remove()</code> y poblar diccionarios validando entradas.
      </p>

      <h2>Insignias del Módulo 6</h2>
      <div class="badge-grid" id="m6-badges">
        <div class="mod-badge" data-badge="conversador">
          <div class="mod-badge-title">💬 Conversador</div>
          <div class="mod-badge-desc">Completa la Lección 1 del Módulo 6.</div>
        </div>
        <div class="mod-badge" data-badge="dueno-bucle">
          <div class="mod-badge-title">🔄 Dueño del bucle</div>
          <div class="mod-badge-desc">Completa la Lección 2 del Módulo 6.</div>
        </div>
        <div class="mod-badge" data-badge="rompe-bucles">
          <div class="mod-badge-title">⚡ Rompe-bucles</div>
          <div class="mod-badge-desc">Resuelve el Ejercicio 7-6 (<code>break</code> / bandera).</div>
        </div>
        <div class="mod-badge" data-badge="domador">
          <div class="mod-badge-title">♾️ Domador de infinitos</div>
          <div class="mod-badge-desc">Resuelve el Ejercicio 7-7 (Bucle infinito).</div>
        </div>
        <div class="mod-badge" data-badge="gestor">
          <div class="mod-badge-title">📦 Gestor de datos</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 6.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 6</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m6-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m6-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th scope="col">Herramienta</th><th scope="col">Sintaxis</th><th scope="col">Uso principal</th></tr>
        </thead>
        <tbody>
          <tr><td><code>input()</code></td><td><code>x = input("Nombre: ").strip()</code></td><td>Lee texto del usuario (<code>str</code>) y limpia espacios.</td></tr>
          <tr><td><code>int()</code> / <code>float()</code></td><td><code>edad = int(input("Edad: "))</code></td><td>Convierte texto numérico antes de sumar o comparar.</td></tr>
          <tr><td>Módulo <code>%</code></td><td><code>n % 2 == 0</code></td><td>Obtiene el resto de la división entera (paridad y múltiplos).</td></tr>
          <tr><td><code>while</code> + centinela</td><td><code>while cmd != "fin":</code></td><td>Repite lecturas hasta recibir la palabra de cierre.</td></tr>
          <tr><td><code>while</code> + bandera</td><td><code>while activo:</code></td><td>Ordena múltiples condiciones de salida en un solo bucle.</td></tr>
          <tr><td><code>break</code> / <code>continue</code></td><td><code>break</code> / <code>continue</code></td><td>Sale del bucle por completo / salta solo la vuelta actual.</td></tr>
          <tr><td>Vaciar cola</td><td><code>while a: b.append(a.pop())</code></td><td>Transfiere elementos de una lista a otra de forma segura.</td></tr>
          <tr><td>Borrar repetidos</td><td><code>while x in l: l.remove(x)</code></td><td>Elimina todas las apariciones de <code>x</code> sin saltar índices.</td></tr>
        </tbody>
      </table>

      <h2>Errores típicos para recordar</h2>
      <ul>
        <li>Sumar dos entradas sin convertir (<code>"5" + "3"</code> da <code>"53"</code>) o comparar <code>str</code> con <code>int</code> (<code>TypeError</code>).</li>
        <li>Pasar palabras o decimales a <code>int()</code> (<code>ValueError</code>); para decimales usa <code>float()</code>.</li>
        <li>Poner <code>n += 1</code> después de un <code>continue</code> o usar <code>while True:</code> sin un <code>break</code> alcanzable (bucle infinito).</li>
        <li>Modificar una lista con <code>.remove()</code> dentro de un <code>for</code> directo en lugar de usar <code>while valor in lista:</code>.</li>
      </ul>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final antes de pasar al Proyecto Integrador 2.</p>

      <div class="quiz-container" id="mod6-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué tipo de dato devuelve siempre <code>input()</code> en Python 3?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q1" value="a" /> <code>int</code> si escribes dígitos.</label>
            <label class="quiz-option"><input type="radio" name="m6q1" value="b" /> Siempre <code>str</code> (cadena de texto).</label>
            <label class="quiz-option"><input type="radio" name="m6q1" value="c" /> <code>bool</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Qué ocurre si el usuario escribe <code>"veinte"</code> cuando tu código ejecuta <code>int(input())</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q2" value="a" /> Lanza <code>ValueError</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q2" value="b" /> Devuelve <code>0</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q2" value="c" /> Devuelve <code>"veinte"</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Cuál es el resultado de <code>17 % 5</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q3" value="a" /> <code>3</code></label>
            <label class="quiz-option"><input type="radio" name="m6q3" value="b" /> <code>3.4</code></label>
            <label class="quiz-option"><input type="radio" name="m6q3" value="c" /> <code>2</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Cuándo conviene usar un bucle <code>while</code> en lugar de <code>for</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q4" value="a" /> Cuando solo quieres recorrer una tupla fija.</label>
            <label class="quiz-option"><input type="radio" name="m6q4" value="b" /> Cuando repites mientras una condición sea verdadera o modificas la lista.</label>
            <label class="quiz-option"><input type="radio" name="m6q4" value="c" /> Nunca, son idénticos.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. ¿Qué hace <code>break</code> dentro de un bucle?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q5" value="a" /> Sale inmediatamente del bucle actual.</label>
            <label class="quiz-option"><input type="radio" name="m6q5" value="b" /> Salta solo a la siguiente iteración.</label>
            <label class="quiz-option"><input type="radio" name="m6q5" value="c" /> Reinicia el programa desde la línea 1.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿Qué hace <code>continue</code> dentro de un bucle?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q6" value="a" /> Termina el bucle para siempre.</label>
            <label class="quiz-option"><input type="radio" name="m6q6" value="b" /> Pausa el programa 5 segundos.</label>
            <label class="quiz-option"><input type="radio" name="m6q6" value="c" /> Salta el resto de la vuelta actual y vuelve a evaluar la condición.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Por qué se produce un bucle infinito en <code>x = 1; while x &lt;= 5: print(x)</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q7" value="a" /> Porque falta <code>else:</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q7" value="b" /> Porque <code>x</code> nunca se actualiza y <code>x &lt;= 5</code> siempre es <code>True</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q7" value="c" /> Porque <code>print()</code> no funciona en <code>while</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. ¿Cómo eliminas TODAS las apariciones de <code>"humita"</code> en <code>comanda</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q8" value="a" /> <code>while "humita" in comanda: comanda.remove("humita")</code></label>
            <label class="quiz-option"><input type="radio" name="m6q8" value="b" /> <code>comanda.remove("humita")</code> una sola vez.</label>
            <label class="quiz-option"><input type="radio" name="m6q8" value="c" /> <code>del comanda["humita"]</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Qué ventaja tiene usar una bandera (<code>activo = True</code>) en un <code>while</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q9" value="a" /> Hace que el código corra más lento.</label>
            <label class="quiz-option"><input type="radio" name="m6q9" value="b" /> Evita usar <code>if</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q9" value="c" /> Permite que múltiples eventos distintos detengan el bucle limpiamente.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. ¿Qué ocurre si evalúas <code>"5" + "3"</code> tras dos llamadas a <code>input()</code> sin convertir?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m6q10" value="a" /> Devuelve el entero <code>8</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q10" value="b" /> Concatena las cadenas y devuelve <code>"53"</code>.</label>
            <label class="quiz-option"><input type="radio" name="m6q10" value="c" /> Lanza <code>ValueError</code>.</label>
          </div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <p class="lesson-next">
        <strong>Siguiente paso:</strong> Pon a prueba todo lo aprendido desde el Módulo 0 hasta el Módulo 6 en el
        <a href="#m6-proyecto-2">Proyecto Integrador 2: Cajero interactivo de kiosco</a>.
      </p>
    `
  },
  {
    id: "m6-proyecto-2",
    v: 2,
    title: "Proyecto Integrador 2: Cajero interactivo de kiosco",
    isSub: false,
    html: `
      <h1>Módulo 6 · Proyecto Integrador 2: Cajero interactivo de kiosco</h1>

      <section class="lesson-meta" aria-label="Metadatos del proyecto">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 35 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m6-resumen">Módulos 0 a 6 completos</a> (0 conceptos nuevos)</span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar este proyecto podrás:</strong>
          <ul>
            <li>Construir un programa interactivo completo usando <code>input()</code>, <code>int()</code> y bucles <code>while</code> con centinela.</li>
            <li>Consultar precios en un diccionario de catálogo validando productos desconocidos sin provocar <code>KeyError</code>.</li>
            <li>Acumular ítems en listas y diccionarios durante una sesión de compra multi-vuelta.</li>
            <li>Aplicar reglas de descuento con <code>if-elif-else</code> y emitir una boleta final verificable.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Llegó el momento de juntar todo lo que dominas de los Módulos 0 al 6 en un programa real: el <strong>cajero
        interactivo de un kiosco</strong>. No aprenderás sintaxis nueva; el reto es combinar diccionarios de precios,
        listas, condicionales, conversión de tipos y bucles <code>while</code> en tres etapas progresivas que se prueban
        con distintos clientes y carritos.
      </p>

      <h2>1. Arquitectura del cajero: catálogo, validación y una venta</h2>
      <p>
        Todo cajero parte de una fuente de verdad: un diccionario <code>catalogo</code> que asocia cada producto en
        minúsculas con su precio en pesos. Cuando el cliente ingresa un nombre, lo limpiamos con
        <code>.strip().lower()</code> y comprobamos <code>if producto in catalogo:</code> antes de leer la cantidad con
        <code>int(input(...))</code>. Así evitamos buscar una clave inexistente y provocar un <code>KeyError</code>.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m6-p2-a">Si el cliente pide <code>"empanada"</code> y cantidad <code>2</code> con precio <code>1800</code>, ¿qué subtotal imprimirá el prototipo?</label>
          <textarea id="pred-m6-p2-a" class="predict-input" rows="2" placeholder="Calcula el resultado antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Encuentra <code>"empanada"</code> en el diccionario, multiplica <code>1800 * 2</code> e imprime <code>2 x empanada = $3600</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="kiosco_etapa1.py" data-inputs="Empanada|2">
        <textarea class="code-editor" spellcheck="false">catalogo = {
    "cafe": 1200,
    "empanada": 1800,
    "jugo": 1500,
    "galleta": 900
}

producto = input("Producto: ").strip().lower()
if producto in catalogo:
    cantidad = int(input("Cantidad: "))
    subtotal = catalogo[producto] * cantidad
    print(f"{cantidad} x {producto} = \${subtotal}")
else:
    print(f"Producto no encontrado: {producto}")</textarea>
      </div>

      <h2>2. Sesión multi-vuelta con <code>while</code> y centinela <code>"fin"</code></h2>
      <p>
        En un kiosco real nadie compra solo un artículo por boleta. Al envolver la lectura en un bucle
        <code>while True:</code> con salida inmediata al leer <code>"fin"</code>, el cajero acepta tantos productos como
        el cliente necesite. Si alguien escribe un artículo fuera de catálogo, mostramos un aviso y usamos
        <code>continue</code> para volver a preguntar sin interrumpir la compra.
      </p>

      <div class="code-playground" data-filename="kiosco_etapa2.py" data-inputs="cafe|helado|jugo|fin">
        <textarea class="code-editor" spellcheck="false">catalogo = {"cafe": 1200, "empanada": 1800, "jugo": 1500, "galleta": 900}
carrito = []
subtotal = 0

while True:
    producto = input("Producto (o 'fin'): ").strip().lower()
    if producto == "fin":
        break
    if producto not in catalogo:
        print(f"No disponible: {producto}")
        continue
    carrito.append(producto)
    subtotal += catalogo[producto]

print("Ítems:", len(carrito), "| Subtotal:", subtotal)</textarea>
      </div>

      <p>
        Detente un momento a observar cómo encajan en este proyecto todas las herramientas que reuniste a lo largo de
        los seis primeros módulos. No aparece ninguna instrucción nueva ni atajos avanzados: cada línea reutiliza un
        concepto que ya dominas. El catálogo en diccionario funciona como tabla de consulta rápida en memoria; las
        variables acumuladoras llevan la cuenta del subtotal y del descuento; la lista o el diccionario de carrito
        conservan el historial de la sesión; los condicionales deciden si un artículo existe y si corresponde aplicar
        rebaja; y el bucle repetitivo coordina todo el diálogo con la persona en la caja hasta que decide cerrar.
      </p>
      <p>
        Diseñar el cajero en tres etapas independientes también refleja cómo se construye software en la práctica. En
        lugar de escribir cincuenta líneas de una sola vez y descubrir al final que el total no cuadra, primero aseguras
        que una consulta individual limpie el texto, verifique existencia en el catálogo y calcule un subtotal exacto.
        Luego agregas la repetición indefinida con palabra de cierre y manejo de artículos desconocidos, probando incluso
        el caso extremo en que el cliente no lleva ningún producto.
      </p>
      <p>
        Finalmente, en la tercera etapa incorporas cantidades por artículo, acumulación de productos repetidos en un
        diccionario y cálculo entero del diez por ciento de descuento cuando la compra alcanza el umbral definido.
        Mantener el dinero en pesos enteros mediante división entera evita sorpresas con decimales binarios y facilita
        comparar la boleta impresa contra casos de prueba automáticos. Antes de avanzar al reto final, asegúrate de
        probar combinaciones con espacios extra, mayúsculas y productos que no estén en el catálogo para comprobar que tu
        cajero responde con claridad en cualquier escenario.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Prueba ingresar únicamente <code>fin</code> desde la primera pregunta y verifica que el programa termina con
          <code>0</code> ítems y subtotal <code>0</code> sin romperse.
        </p>
      </div>

      <h2>3. Boleta final con cantidades acumuladas y descuento por tramo</h2>
      <p>
        Para cerrar el proyecto, combinamos un diccionario acumulador <code>carrito</code> (que suma unidades cuando un
        cliente repite un producto usando <code>carrito.get(producto, 0) + cantidad</code>) con una regla de descuento: si
        el subtotal alcanza o supera <code>$5000</code>, aplicamos un 10 % exacto mediante división entera
        (<code>subtotal * 10 // 100</code>). Al final, recorremos <code>carrito.items()</code> con un <code>for</code>
        para imprimir el resumen ordenado.
      </p>

      <div class="code-playground" data-filename="kiosco_etapa3.py" data-inputs="empanada|2|cafe|2|fin">
        <textarea class="code-editor" spellcheck="false">catalogo = {"cafe": 1200, "empanada": 1800, "jugo": 1500, "galleta": 900}
carrito = {}
subtotal = 0

while True:
    producto = input("Producto (o 'fin'): ").strip().lower()
    if producto == "fin":
        break
    if producto not in catalogo:
        print(f"No disponible: {producto}")
        continue
    cantidad = int(input("Cantidad: "))
    carrito[producto] = carrito.get(producto, 0) + cantidad
    subtotal += catalogo[producto] * cantidad

descuento = subtotal * 10 // 100 if subtotal >= 5000 else 0
total = subtotal - descuento
print(f"Subtotal: \${subtotal} | Descuento: \${descuento} | Total: \${total}")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: pedir la cantidad antes de comprobar si el producto existe</div>
        <p>
          Si llamas a <code>int(input("Cantidad: "))</code> antes de revisar <code>if producto in catalogo:</code>, el
          programa consumirá una entrada de más cuando el producto no exista y desfasará todas las lecturas siguientes del
          bucle <code>while</code>. Valida siempre el producto primero y usa <code>continue</code> si no figura en el
          diccionario.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: sobrescribir en lugar de acumular unidades repetidas</div>
        <p>
          Si un cliente pide <code>"cafe"</code> dos veces en la misma sesión y escribes
          <code>carrito[producto] = cantidad</code>, perderás el primer pedido. Usa siempre
          <code>carrito[producto] = carrito.get(producto, 0) + cantidad</code> para sumar las unidades correctamente.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. En el cajero, ¿por qué conviene comprobar <code>if producto == "fin": break</code> antes de buscar en <code>catalogo</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: los diccionarios sí admiten 'fin' como clave; el problema es que el bucle nunca saldría.">
            <input type="radio" name="q-m6-p2-1" value="a" /> Porque los diccionarios prohíben la clave <code>"fin"</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Así 'fin' cierra la sesión de inmediato en vez de imprimirse como producto no disponible.">
            <input type="radio" name="q-m6-p2-1" value="b" /> Para cerrar el bucle antes de tratar <code>"fin"</code> como un producto inexistente
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: break no convierte tipos; solo detiene el bucle while.">
            <input type="radio" name="q-m6-p2-1" value="c" /> Para convertir <code>"fin"</code> a entero automáticamente
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M4/M6) Si el subtotal es exactamente <code>5000</code>, ¿qué condición otorga el descuento del 10 % desde 5000 inclusive?</p>
          <label class="quiz-option" data-feedback="¡Correcto! &gt;= incluye exactamente 5000 y cualquier monto mayor.">
            <input type="radio" name="q-m6-p2-2" value="a" /> <code>subtotal &gt;= 5000</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: &gt; 5000 dejaría fuera una compra de exactamente 5000.">
            <input type="radio" name="q-m6-p2-2" value="b" /> <code>subtotal &gt; 5000</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: == 5000 dejaría sin descuento a compras de 6000 o más.">
            <input type="radio" name="q-m6-p2-2" value="c" /> <code>subtotal == 5000</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Qué ventaja da calcular el 10 % con <code>subtotal * 10 // 100</code> frente a <code>subtotal * 0.1</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: // es división entera, no devuelve una cadena de texto.">
            <input type="radio" name="q-m6-p2-3" value="a" /> Devuelve directamente un <code>str</code> con signo peso
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: ambos operadores existen desde el Módulo 1 y son igual de rápidos aquí.">
            <input type="radio" name="q-m6-p2-3" value="b" /> Evita tener que usar un bucle <code>while</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Mantiene el monto como entero exacto sin decimales flotantes como 500.0 o imprecisiones binarias.">
            <input type="radio" name="q-m6-p2-3" value="c" /> Conserva un resultado entero exacto sin imprecisiones de punto flotante
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Construye el proyecto en 3 etapas</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m6-p2-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m6-p2-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m6-p2-3"></div>

      <section class="lesson-summary-box">
        <h2>Rúbrica de autoevaluación (5 ítems)</h2>
        <ul>
          <li>Limpié las entradas de texto con <code>.strip().lower()</code> y convertí las cantidades con <code>int()</code>.</li>
          <li>Mi bucle <code>while</code> siempre se detiene con el centinela <code>"fin"</code> sin quedar en bucle infinito.</li>
          <li>Validé cada producto contra el diccionario <code>catalogo</code> antes de consultar su precio o pedir cantidad.</li>
          <li>Probé casos borde: producto inexistente, carrito vacío y compra que supera el umbral de descuento.</li>
          <li>Usé nombres en <code>snake_case</code> y calculé cada total desde las entradas reales sin valores escritos a mano.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> Ya construyes programas interactivos completos. En el
          <a href="#m7-leccion-1">Módulo 7 · Lección 1: Definir funciones</a> aprenderás a empaquetar cada parte del
          cajero en funciones reutilizables con <code>def</code>.
        </p>
      </section>
    `
  }
];
