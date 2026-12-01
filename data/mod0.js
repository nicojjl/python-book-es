/**
 * Módulo 0. Antes de empezar a programar (Plantilla v2)
 */
window.MOD0_DATA = [
  {
    id: "m0-leccion-1",
    title: "Lección 1. ¿Qué es programar?",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 0 · Lección 1: ¿Qué es programar?</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#portada">Bienvenida y Hoja de Ruta</a> (cero experiencia previa)</span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar qué es programar usando una analogía cotidiana sin jerga técnica.</li>
            <li>Describir por qué un computador ejecuta instrucciones de forma estrictamente literal.</li>
            <li>Escribir y ejecutar tus primeras instrucciones ordenadas con <code>print()</code> en el navegador.</li>
            <li>Identificar cuatro áreas reales donde hoy se utiliza Python.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que un amigo viene por primera vez a Valparaíso y te pide indicaciones por mensaje para llegar desde la Plaza Sotomayor hasta tu casa en micro. Si le escribes "súbete a una micro y bájate cerca de la esquina", seguro terminará perdido en otro cerro. Para que llegue bien, necesitas darle pasos concretos y en orden: qué número de micro tomar, dónde bajar y hacia qué calle caminar. Programar es exactamente eso, solo que tu destinatario es un computador: un ayudante rapidísimo que sigue tus instrucciones al pie de la letra, sin adivinar nada.
      </p>

      <h2>1. El computador como ejecutor literal</h2>
      <p>
        En el día a día, los humanos llenamos vacíos con sentido común. Si una receta dice "agrega una pizca de sal y hierve el agua para el té", tú sabes que primero llenas el hervidor con agua potable y que no metes la mano en el agua hirviendo. Un computador, en cambio, no tiene sentido común ni contexto: es un <strong>ejecutor literal</strong>. Solo hace exactamente lo que le indicas, ni un paso más ni un paso menos.
      </p>
      <p>
        Por eso <strong>programar</strong> consiste en escribir una secuencia precisa de instrucciones llamadas <strong>programa</strong> (<em>program</em>) en un idioma diseñado para evitar malentendidos: un <strong>lenguaje de programación</strong> (<em>programming language</em>). A diferencia del español, donde una frase puede tener doble sentido, en Python cada instrucción tiene un significado único y exacto.
      </p>
      <p>
        Esta literalidad no es un defecto; es su mayor fortaleza. Una vez que describes una tarea sin ambigüedades, el computador puede repetirla diez veces o diez millones de veces en una fracción de segundo, sin cansarse ni distraerse.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m0-1-a">Observa el bloque <code>receta_te.py</code> de abajo. ¿El computador ordenará los pasos automáticamente o los mostrará exactamente en el orden en que fueron escritos?</label>
          <textarea id="pred-m0-1-a" class="predict-input" rows="2" placeholder="Anota tu predicción antes de pulsar Ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Python imprime las líneas exactamente de arriba hacia abajo, respetando el orden literal que escribiste.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="receta_te.py">
        <textarea class="code-editor" spellcheck="false">print("1. Llenar el hervidor con agua")
print("2. Encender el hervidor")
print("3. Verter el agua en la taza con té")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia el orden de las líneas 1 y 3 en <code>receta_te.py</code> y vuelve a pulsar <strong>▶ Ejecutar</strong>. Comprobarás que Python no corrige el sentido lógico de la receta: obedece el orden exacto de tu texto.
        </p>
      </div>

      <h2>2. Instrucciones, orden y programas</h2>
      <p>
        Todo programa está compuesto por pequeñas piezas llamadas <strong>instrucciones</strong> (<em>statements</em>). En el ejemplo anterior usaste la función <code>print()</code>, que le ordena a Python mostrar un mensaje en la pantalla de salida. Cada línea se ejecuta una detrás de otra: nunca empieza la segunda hasta que termina la primera.
      </p>
      <p>
        Además, cuando entregas indicaciones claras —como el recorrido de una micro—, cada línea aporta un dato específico. Prueba este segundo ejemplo que resume un viaje cotidiano en transporte público:
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m0-1-b">¿Cuántas líneas aparecerán en la salida de <code>ruta_micro.py</code> y qué saldrá en la última línea?</label>
          <textarea id="pred-m0-1-b" class="predict-input" rows="2" placeholder="Escribe cuántas líneas esperas ver..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> aparecen 3 líneas exactas y la última muestra el destino final en el cerro.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="ruta_micro.py">
        <textarea class="code-editor" spellcheck="false">print("Subir en: Plaza Sotomayor")
print("Micro: Línea 612")
print("Bajar en: Avenida Alemania")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Reemplaza el origen y el destino por un trayecto real de tu ciudad y agrega una cuarta instrucción <code>print()</code> con el tiempo estimado de viaje.
        </p>
      </div>

      <h2>3. Qué se puede construir hoy con Python</h2>
      <p>
        Aprender a imprimir texto es el primer peldaño, pero Python es uno de los lenguajes más utilizados en el mundo real por su claridad. Hoy se emplea en cuatro grandes áreas: <strong>automatización de tareas</strong> (renombrar cientos de archivos, generar reportes y boletas), <strong>análisis de datos e inteligencia artificial</strong> (limpiar tablas, entrenar modelos y graficar resultados), <strong>desarrollo web</strong> (servidores y aplicaciones completas) y <strong>ciencia e ingeniería</strong> (simulaciones físicas, estadísticas y control de instrumentos).
      </p>

      <div class="code-playground" data-filename="resumen_python.py">
        <textarea class="code-editor" spellcheck="false">print("Áreas donde brilla Python:")
print("- Automatización de tareas repetitivas")
print("- Análisis de datos y ciencia")
print("- Aplicaciones web y herramientas")</textarea>
      </div>

      <p>
        Lo mejor de todo es que no necesitas memorizar miles de reglas desde hoy. Cada módulo de este libro suma una herramienta nueva sobre la anterior, siempre con ejemplos que puedes probar y romper sin miedo en tu navegador.
      </p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: escribir texto fuera de comillas</div>
        <p>
          Si escribes <code>print(Hola mundo)</code> sin comillas, Python cree que <code>Hola</code> y <code>mundo</code> son comandos del lenguaje y detiene la ejecución:
        </p>
        <pre><code>SyntaxError: invalid syntax. Perhaps you forgot a comma?</code></pre>
        <p>
          <strong>Cómo evitarlo:</strong> todo mensaje de texto literal debe ir encerrado entre comillas dobles <code>"..."</code> o simples <code>'...'</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: esperar que el computador "adivine" el orden</div>
        <p>
          Un programa sin errores de sintaxis igual puede estar mal diseñado si sus pasos están desordenados (por ejemplo, servir la taza antes de hervir el agua). Python no arroja ningún error porque la escritura es válida, pero el resultado carece de sentido. A esto se le llama <strong>error de lógica</strong> (<em>logic error</em>).
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. (Esta lección) ¿Por qué decimos que el computador es un ejecutor literal?</p>
          <label class="quiz-option" data-feedback="Incorrecto: el computador no corrige tus intenciones ni rellena pasos faltantes.">
            <input type="radio" name="q-m0-1-1" value="a" /> Porque corrige automáticamente los pasos que olvidaste escribir.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Sigue cada instrucción exacta en el orden dado, sin asumir sentido común.">
            <input type="radio" name="q-m0-1-1" value="b" /> Porque ejecuta tus instrucciones al pie de la letra, sin adivinar nada.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los lenguajes de programación existen precisamente para dar órdenes sin ambigüedad.">
            <input type="radio" name="q-m0-1-1" value="c" /> Porque solo entiende mensajes escritos en español coloquial.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso de la portada) ¿Cómo se ejecutan los ejercicios de este libro?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Pyodide corre Python 3 directamente en tu navegador.">
            <input type="radio" name="q-m0-1-2" value="a" /> Directamente en el navegador, sin instalar programas previos.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: no necesitas compilar archivos externos ni instalar nada para empezar.">
            <input type="radio" name="q-m0-1-2" value="b" /> Solo en papel y luego se suben a un servidor remoto.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: cualquier navegador moderno ejecuta el libro en Windows, macOS o Linux.">
            <input type="radio" name="q-m0-1-2" value="c" /> Únicamente en computadores con Linux instalado.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. (Aplicación) Un programa imprime primero "Gracias por su compra" y después "Bienvenido al almacén", sin mostrar errores. ¿Qué tipo de fallo ocurrió?</p>
          <label class="quiz-option" data-feedback="Incorrecto: si fuera SyntaxError, Python no habría imprimido ninguna línea.">
            <input type="radio" name="q-m0-1-3" value="a" /> Un <code>SyntaxError</code> por falta de comillas.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Python sí ejecutó bien las llamadas a print().">
            <input type="radio" name="q-m0-1-3" value="b" /> Un fallo del navegador o de Pyodide.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! El código es válido en sintaxis, pero las instrucciones están en el orden equivocado.">
            <input type="radio" name="q-m0-1-3" value="c" /> Un error de lógica: el orden de las instrucciones está invertido.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <p>
        Pon en práctica la ejecución literal con estos tres ejercicios progresivos. Si necesitas orientación, utiliza <strong>Pedir pista</strong> antes de desbloquear la solución.
      </p>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m0-1-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m0-1-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m0-1-3"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Programar es escribir instrucciones claras y ordenadas para que un computador resuelva una tarea.</li>
          <li>El computador es un ejecutor literal: obedece exactamente lo escrito, sin sentido común propio.</li>
          <li>Cada llamada a <code>print()</code> muestra una línea de texto y avanza en orden de arriba hacia abajo.</li>
          <li>Un código sin errores de sintaxis puede tener un error de lógica si sus pasos están desordenados.</li>
          <li>Python se usa hoy en automatización, datos, web, ciencia e ingeniería por su legibilidad.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> en la <a href="#m0-leccion-2">Lección 2: Pensar como programador</a> aprenderás a descomponer problemas y diseñar algoritmos antes de tocar el teclado.
        </p>
      </section>
    `
  },
  {
    id: "m0-leccion-2",
    title: "Lección 2. Pensar como programador (pensamiento computacional)",
    isSub: false,
    v: 2,
    noCodeExercises: true,
    html: `
      <h1>Módulo 0 · Lección 2: Pensar como programador (pensamiento computacional)</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m0-leccion-1">M0-L1: ¿Qué es programar?</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Descomponer un problema cotidiano grande en subtareas pequeñas y manejables.</li>
            <li>Identificar patrones repetitivos y aplicar abstracción para quedarte solo con lo esencial.</li>
            <li>Escribir y verificar un algoritmo en pseudocódigo sin pasos ambiguos ni imposibles.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Antes de escribir una sola línea de Python, los programadores resuelven el problema en su cabeza o en papel. Piensa en organizar un almuerzo familiar para doce personas: si intentas resolver todo al mismo tiempo, te abrumas. En cambio, si separas el reto en menú, compras, cocina y mesa, todo se vuelve manejable. Esa forma estructurada de abordar problemas se llama <strong>pensamiento computacional</strong> (<em>computational thinking</em>) y funciona exactamente igual para cocinar, planificar un viaje o programar software.
      </p>

      <h2>1. Descomponer: dividir un problema grande en piezas pequeñas</h2>
      <p>
        La <strong>descomposición</strong> (<em>decomposition</em>) consiste en partir un problema complejo en subtareas independientes hasta que cada pieza sea fácil de resolver. Supón que quieres crear una aplicación sencilla para repartir gastos de un asado entre amigos. En lugar de pensar en "hacer la app completa", lo divides en cuatro partes claras:
      </p>
      <ul>
        <li>Registrar cuánto gastó cada persona en el almacén o la carnicería.</li>
        <li>Sumar el gasto total del grupo.</li>
        <li>Dividir ese total por la cantidad de asistentes para obtener la cuota justa.</li>
        <li>Mostrar cuánto debe transferir o recibir cada participante.</li>
      </ul>
      <p>
        Cada subtarea es corta, verificable por separado y fácil de corregir si algo falla. Cuando un ejercicio te parezca intimidante más adelante, no empieces tecleando al azar: divídelo primero en tres o cuatro subtareas como estas.
      </p>

      <h2>2. Reconocer patrones y abstraer lo esencial</h2>
      <p>
        Una vez que divides un problema, aparecen repeticiones: el <strong>reconocimiento de patrones</strong> (<em>pattern recognition</em>) busca qué pasos se repiten con pequeños cambios. En el ejemplo de los gastos, el cálculo de diferencia para cada amigo sigue exactamente la misma regla: restar la cuota justa a lo que pagó esa persona. Si encuentras el patrón una vez, luego podrás pedirle al computador que lo repita automáticamente para diez o cien amigos.
      </p>
      <p>
        La <strong>abstracción</strong> (<em>abstraction</em>) es el arte de ignorar los detalles irrelevantes y conservar solo los datos que importan para resolver el problema. Para calcular cuánto paga cada persona en la micro o en el almuerzo, no importa de qué color es la chaqueta de tus amigos ni si llovió ayer; solo importan el nombre y el monto pagado. Un buen mapa del metro de Santiago o del Merval en Valparaíso es un ejemplo brillante de abstracción: omite calles pequeñas y curvas reales para mostrarte con claridad qué estación sigue después de cuál.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de revisar</summary>
        <div class="predict-body">
          <label for="pred-m0-2-a">Quieres diseñar un sistema que avise si un estudiante aprobó un ramo (nota ≥ 4.0). ¿Qué datos son esenciales y cuáles deberías descartar por abstracción (por ejemplo: color favorito, nota final, nombre, marca de mochila)?</label>
          <textarea id="pred-m0-2-a" class="predict-input" rows="2" placeholder="Anota qué datos conservarías y cuáles descartarías..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> solo necesitas el <em>nombre</em> y la <em>nota final</em>. El color favorito o la marca de mochila son ruido que complica el diseño sin aportar a la decisión.</p>
        </div>
      </details>

      <h2>3. Algoritmos en pseudocódigo: pasos finitos y sin ambigüedad</h2>
      <p>
        Un <strong>algoritmo</strong> (<em>algorithm</em>) es una secuencia finita, ordenada y precisa de pasos que lleva desde unos datos de entrada hasta un resultado esperado. Para escribir algoritmos sin preocuparte todavía por comillas ni paréntesis de Python, se utiliza <strong>pseudocódigo</strong> (<em>pseudocode</em>): pasos escritos en español claro y estructurado.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>algoritmo_pasaje.txt</span><span>Pseudocódigo</span></div>
        <pre><code>1. Leer el saldo actual de la tarjeta de transporte.
2. Si el saldo es mayor o igual al valor del pasaje:
     Descontar el pasaje y mostrar "Pase autorizado".
3. Si no:
     Mostrar "Saldo insuficiente: recarga tu tarjeta".</code></pre>
      </div>

      <p>
        Fíjate en tres cualidades indispensables de cualquier buen algoritmo: tiene un <strong>inicio y un fin claros</strong> (es finito), cada paso depende solo de lo que ya ocurrió antes (es ordenado) y cualquier persona o máquina interpretaría cada paso de la misma manera (no es ambiguo).
      </p>

      <div class="interactive-widget" id="m0-algo-sorter" aria-label="Ejercicio interactivo: ordenar pasos de un algoritmo">
        <div class="widget-title">🧩 Actividad sin código: ordena el algoritmo para preparar un té</div>
        <p>Usa los botones <strong>↑</strong> y <strong>↓</strong> (también puedes navegar con <code>Tab</code> y pulsar <code>Enter</code>) para dejar los 5 pasos en un orden lógico sin pasos imposibles:</p>
        <ol class="algo-list" id="m0-algo-list"></ol>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m0-algo-check">✓ Comprobar orden</button>
          <button type="button" class="code-btn" id="m0-algo-reset">↺ Mezclar pasos</button>
        </div>
        <div id="m0-algo-status" class="flow-status" role="status" aria-live="polite">Ordena los pasos y pulsa Comprobar orden.</div>
      </div>

      <details class="predict-box">
        <summary>🔮 Predice: encuentra el paso faltante</summary>
        <div class="predict-body">
          <label for="pred-m0-2-b">Lee este pseudocódigo para enviar un correo: "1. Escribir el mensaje. 2. Pulsar Enviar." ¿Qué paso esencial falta antes de pulsar Enviar?</label>
          <textarea id="pred-m0-2-b" class="predict-input" rows="2" placeholder="¿Qué dato imprescindible falta en el algoritmo?"></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> falta indicar la <em>dirección del destinatario</em> (y opcionalmente el asunto). Sin destinatario, el sistema no sabe a quién entregar el correo.</p>
        </div>
      </details>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: pasos ambiguos ("hazlo bien" o "calcula lo que falta")</div>
        <p>
          Escribir "calcular el promedio adecuadamente" parece claro para un humano, pero no define cómo hacerlo. En pseudocódigo siempre debes precisar la regla exacta: "sumar las tres notas y dividir el resultado por 3".
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: olvidar casos borde (como dividir por cero o listas vacías)</div>
        <p>
          Un algoritmo que calcula el promedio de notas falla si el estudiante todavía tiene 0 evaluaciones registradas. Pensar de antemano "¿qué pasa si no hay datos?" te ahorra errores reales cuando traduzcas tu idea a Python.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. (Esta lección) ¿Qué pilar del pensamiento computacional aplicas al ignorar el color de una tarjeta de bus y quedarte solo con su saldo?</p>
          <label class="quiz-option" data-feedback="¡Correcto! La abstracción descarta detalles irrelevantes para concentrarse en lo esencial.">
            <input type="radio" name="q-m0-2-1" value="a" /> Abstracción.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: la descomposición divide un problema en partes, no filtra detalles irrelevantes.">
            <input type="radio" name="q-m0-2-1" value="b" /> Descomposición.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el reconocimiento de patrones busca repeticiones, no simplifica atributos innecesarios.">
            <input type="radio" name="q-m0-2-1" value="c" /> Reconocimiento de patrones.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso de M0-L1) Si un algoritmo tiene todos los pasos válidos pero el paso 4 va antes del paso 1, ¿qué ocurre al ejecutarlo en un computador?</p>
          <label class="quiz-option" data-feedback="Incorrecto: el computador no reordena pasos por sentido común.">
            <input type="radio" name="q-m0-2-2" value="a" /> El computador detecta tu intención y los reordena solo.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: no siempre hay error de sintaxis; el programa puede correr y producir un resultado ilógico.">
            <input type="radio" name="q-m0-2-2" value="b" /> Siempre se corrige al guardar el archivo con extensión <code>.py</code>.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Como ejecutor literal, seguirá el orden equivocado y producirá un error de lógica o fallo en ejecución.">
            <input type="radio" name="q-m0-2-2" value="c" /> Ejecuta los pasos en ese orden equivocado, generando un error de lógica.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. (Aplicación) ¿Cuál de estas descripciones corresponde mejor a un algoritmo bien definido?</p>
          <label class="quiz-option" data-feedback="Incorrecto: 'revisar rápido' y 'dar un precio justo' son instrucciones ambiguas.">
            <input type="radio" name="q-m0-2-3" value="a" /> "Revisar rápido el carrito y cobrar un precio justo."
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Es finito, ordenado y cada operación tiene un significado exacto.">
            <input type="radio" name="q-m0-2-3" value="b" /> "1. Sumar los precios de todos los productos. 2. Multiplicar por 0.19 para obtener el IVA. 3. Mostrar la suma final."
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: repetir para siempre sin condición de término viola la finitud de un algoritmo.">
            <input type="radio" name="q-m0-2-3" value="c" /> "Repetir infinitamente el cobro hasta que se apague el computador."
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>El pensamiento computacional resuelve problemas antes de escribir código.</li>
          <li><strong>Descomponer</strong> divide un reto grande en subtareas pequeñas y verificables.</li>
          <li><strong>Reconocer patrones</strong> detecta repeticiones y <strong>abstraer</strong> elimina datos irrelevantes.</li>
          <li>Un <strong>algoritmo</strong> es una secuencia finita, ordenada y sin ambigüedades escrita en pseudocódigo.</li>
          <li>Detectar pasos faltantes y casos borde en papel evita errores difíciles al programar.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> en la <a href="#m0-leccion-3">Lección 3: Cómo se aprende a programar</a> descubrirás el método PRIMM y cómo pedir ayuda de forma efectiva cuando te atasques.
        </p>
      </section>
    `
  },
  {
    id: "m0-leccion-3",
    title: "Lección 3. Cómo se aprende a programar",
    isSub: false,
    v: 2,
    noCodeExercises: true,
    html: `
      <h1>Módulo 0 · Lección 3: Cómo se aprende a programar</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 15–20 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m0-leccion-2">M0-L2: Pensar como programador</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Aplicar las cinco fases del método PRIMM al estudiar cualquier ejemplo de código.</li>
            <li>Distinguir entre lectura pasiva (ilusión de competencia) y práctica activa con recuperación.</li>
            <li>Formular una pregunta técnica útil indicando qué esperabas, qué ocurrió y qué probaste.</li>
            <li>Ubicar respuestas confiables en la documentación oficial de Python.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Nadie aprende a tocar guitarra leyendo partituras durante tres horas sin tocar una sola cuerda. Con la programación ocurre exactamente lo mismo: ver videos o leer explicaciones sin escribir ni modificar código crea una sensación engañosa de que "todo está claro", pero al abrir un editor vacío no sabes por dónde empezar. Esta lección te entrega el método de estudio que usaremos en todo el libro para que tu tiempo rinda el doble y los errores trabajen a tu favor.
      </p>

      <h2>1. Práctica activa frente a lectura pasiva y el método PRIMM</h2>
      <p>
        Cuando solo lees un ejemplo y asientes con la cabeza, estás haciendo <strong>lectura pasiva</strong>. Tu cerebro reconoce palabras familiares, pero todavía no sabe construir una solución por su cuenta. La investigación en enseñanza de programación muestra que se aprende mucho más rápido usando el ciclo <strong>PRIMM</strong> (<em>Predict, Run, Investigate, Modify, Make</em>):
      </p>
      <ol>
        <li><strong>Predecir (<em>Predict</em>):</strong> antes de pulsar Ejecutar, detente diez segundos y anota qué crees que mostrará el código.</li>
        <li><strong>Ejecutar (<em>Run</em>):</strong> corre el programa y compara la salida real con tu predicción. Si fallaste, ¡genial! Acabas de descubrir exactamente qué idea necesitabas ajustar.</li>
        <li><strong>Investigar (<em>Investigate</em>):</strong> lee cada línea preguntándote qué papel cumple cada símbolo o palabra.</li>
        <li><strong>Modificar (<em>Modify</em>):</strong> cambia un número, un texto o el orden de dos líneas para ver cómo reacciona el programa.</li>
        <li><strong>Crear (<em>Make</em>):</strong> escribe una solución propia desde cero o casi desde cero en los ejercicios graduados (★, ★★, ★★★).</li>
      </ol>
      <p>
        Por eso cada lección de este libro incluye bloques <strong>Predice</strong>, desafíos cortos de <strong>Investiga y modifica</strong> y mini-cuestionarios que mezclan preguntas de la lección actual con ideas anteriores (<strong>repaso intercalado</strong>). Recordar activamente fortalece la memoria mucho más que releer un párrafo tres veces.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice: ¿cuál hábito de estudio funciona mejor?</summary>
        <div class="predict-body">
          <label for="pred-m0-3-a">Sofía estudia 25 minutos al día prediciendo ejemplos, rompiéndolos y resolviendo 2 ejercicios. Tomás lee 3 horas seguidas el domingo sin ejecutar ningún playground. ¿Quién resolverá mejor un problema nuevo el lunes?</label>
          <textarea id="pred-m0-3-a" class="predict-input" rows="2" placeholder="Anota quién avanzará más y por qué..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Sofía avanzará mucho más. Sesiones cortas y frecuentes (como un ciclo Pomodoro de 25 min) con práctica activa superan ampliamente a las maratones de lectura pasiva.</p>
        </div>
      </details>

      <h2>2. Equivocarse es parte del proceso, no una señal de incapacidad</h2>
      <p>
        Al principio, ver un mensaje en rojo puede hacerte pensar "no sirvo para esto". Conviene derribar ese mito hoy mismo: <strong>incluso los ingenieros con diez años de experiencia ven errores todos los días</strong>. La diferencia no está en no equivocarse nunca, sino en tratar cada error como una pista diagnóstica y no como una mala nota.
      </p>
      <p>
        Cuando te atasques en un ejercicio, evita saltar de inmediato a la solución oficial. El esfuerzo breve de buscar el fallo (probar una idea, pedir la pista 1, revisar qué cambió) es precisamente el momento en que el cerebro consolida lo aprendido. Por eso este libro entrega <strong>pistas progresivas</strong> y desbloquea la solución solo después de intentarlo o revisar todas las pistas.
      </p>

      <h2>3. Cómo pedir ayuda bien y consultar la documentación oficial</h2>
      <p>
        Aprender a pedir ayuda con precisión es una habilidad profesional clave. Un mensaje como "ayuda, mi código no funciona" obliga a la otra persona a adivinar todo. Una buena pregunta siempre incluye cuatro elementos concretos:
      </p>
      <ul>
        <li><strong>Qué intentabas lograr:</strong> el objetivo en una frase corta.</li>
        <li><strong>El código mínimo</strong> donde ocurre el problema.</li>
        <li><strong>Qué esperabas ver frente a qué pasó realmente</strong> (copiando el mensaje de error completo).</li>
        <li><strong>Qué probaste ya</strong> para intentar resolverlo.</li>
      </ul>
      <p>
        A menudo, mientras redactas esos cuatro puntos, tú mismo descubres el error antes de enviar la pregunta (técnica conocida como <em>depuración del patito de goma</em> o <em>rubber duck <span lang="en">debugging</span></em>). Además, cuando quieras confirmar cómo funciona una función estándar como <code>print()</code> o sus parámetros <code>sep</code> y <code>end</code>, acostúmbrate a consultar la <strong>documentación oficial de Python</strong> (<code>docs.python.org/es/3/</code>), que cuenta con tutorial y referencia en español.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice: mejora esta pregunta de ayuda</summary>
        <div class="predict-body">
          <label for="pred-m0-3-b">Un compañero escribe en el foro: "Hola, el ejercicio 2 me da error, ¿qué hago?". ¿Qué información concreta le pedirías para poder ayudarlo de verdad?</label>
          <textarea id="pred-m0-3-b" class="predict-input" rows="2" placeholder="Anota al menos 2 datos que faltan en su mensaje..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> necesita pegar su código, copiar el mensaje de error exacto (incluyendo la línea) y explicar qué salida esperaba obtener.</p>
        </div>
      </details>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: copiar y pegar soluciones sin entenderlas</div>
        <p>
          Cargar la solución oficial, ver el visto verde y pasar rápido a la siguiente lección destruye tu progreso real: dos lecciones después no podrás avanzar porque las ideas se acumulan. Si usas la solución oficial, léela línea por línea, ciérrala y vuelve a escribirla con tus propias manos.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: estudiar sin descansos cuando estás frustrado</div>
        <p>
          Quedarte mirando la misma línea de código durante cuarenta minutos con fatiga mental rara vez funciona. Si llevas más de diez minutos bloqueado, usa el temporizador Pomodoro de la barra superior, tómate 5 minutos de pausa lejos de la pantalla y vuelve con ojos frescos.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. (Esta lección) En el método PRIMM, ¿qué debes hacer justo antes de pulsar "Ejecutar" en un ejemplo nuevo?</p>
          <label class="quiz-option" data-feedback="Incorrecto: memorizar sin experimentar es aprendizaje pasivo.">
            <input type="radio" name="q-m0-3-1" value="a" /> Memorizar el código palabra por palabra.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Predecir activa tu modelo mental y hace mucho más útil comprobar la salida real.">
            <input type="radio" name="q-m0-3-1" value="b" /> Predecir qué salida esperas ver para contrastarla después.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: borrar todo antes de entender qué hace el ejemplo salta las fases iniciales de PRIMM.">
            <input type="radio" name="q-m0-3-1" value="c" /> Borrar el código y escribir otro programa distinto.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso de M0-L2) ¿Qué debes hacer primero cuando un ejercicio parece demasiado grande o confuso?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Descomponer el problema en subtareas pequeñas te permite avanzar paso a paso.">
            <input type="radio" name="q-m0-3-2" value="a" /> Descomponerlo en pasos pequeños en papel o pseudocódigo antes de programar.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: escribir al azar suele multiplicar los errores y la frustración.">
            <input type="radio" name="q-m0-3-2" value="b" /> Empezar a escribir código al azar hasta que deje de dar errores.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: saltarte los ejercicios rompe el encadenamiento de habilidades.">
            <input type="radio" name="q-m0-3-2" value="c" /> Saltarlo por completo y pasar al siguiente módulo.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. (Aplicación) ¿Cuál de estas preguntas técnicas está mejor formulada para recibir ayuda rápida?</p>
          <label class="quiz-option" data-feedback="Incorrecto: no muestra el código ni el mensaje de error.">
            <input type="radio" name="q-m0-3-3" value="a" /> "No me funciona Python, ayuda urgente por favor."
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: una foto borrosa sin contexto dificulta reproducir el error.">
            <input type="radio" name="q-m0-3-3" value="b" /> "Me sale algo rojo en el ejercicio 3, ¿me pasan la respuesta?"
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Incluye código, expectativa, error real y qué ya intentó.">
            <input type="radio" name="q-m0-3-3" value="c" /> "Quiero imprimir dos líneas con print(), pero recibo SyntaxError en la línea 2; aquí está mi código y ya revisé los paréntesis."
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Programar se aprende haciendo: la práctica activa vence siempre a la lectura pasiva.</li>
          <li>Usa el ciclo <strong>PRIMM</strong>: Predecir, Ejecutar, Investigar, Modificar y Crear.</li>
          <li>Los errores son pistas normales del proceso, no una señal de que no sirves para programar.</li>
          <li>Una buena pregunta técnica incluye objetivo, código mínimo, error real y qué probaste.</li>
          <li>Apóyate en sesiones cortas (Pomodoro), pistas progresivas y la documentación oficial en español.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> en la <a href="#m0-leccion-4">Lección 4: Tu entorno</a> conocerás a fondo los playgrounds del libro y, si quieres, cómo instalar Python 3.12 en tu propio computador.
        </p>
      </section>
    `
  },
  {
    id: "m0-leccion-4",
    title: "Lección 4. Tu entorno: navegador y, opcionalmente, tu computador",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 0 · Lección 4: Tu entorno: navegador y, opcionalmente, tu computador</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m0-leccion-3">M0-L3: Cómo se aprende a programar</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Usar los botones del playground y del juez interactivo (Ejecutar, Comprobar, Restablecer y Pedir pista).</li>
            <li>Inspeccionar desde Python qué versión exacta del intérprete está corriendo en tu entorno.</li>
            <li>Distinguir entre la terminal del sistema operativo y el intérprete interactivo de Python (REPL).</li>
            <li>Instalar Python 3.12 en local de forma opcional cuando decidas crear proyectos fuera del navegador.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Uno de los mayores frenos al empezar a programar suele ser pelear dos horas con instaladores antes de escribir una sola línea de código. Por eso este libro trae un taller completo dentro de tu propio navegador: abres la página, escribes Python y ves resultados al instante. En esta lección aprenderás a sacarle todo el provecho a los playgrounds del libro y, como opción voluntaria, tendrás una guía breve para instalar Python 3.12 en tu computador cuando quieras dar el salto a proyectos locales.
      </p>

      <h2>1. Cómo funcionan los playgrounds y el juez del libro</h2>
      <p>
        En cada lección encontrarás dos tipos de cajas de código. La primera es el <strong>campo de pruebas</strong> (<em>playground</em>): sirve para experimentar libremente con los botones <strong>▶ Ejecutar</strong> (corre tu código), <strong>Copiar</strong> (copia el texto al portapapeles) y <strong>Restablecer</strong> (vuelve al código original si lo rompiste jugando).
      </p>
      <p>
        La segunda caja es un <strong>ejercicio con juez automático</strong>. Además de <strong>▶ Ejecutar</strong> (para probar libremente), incluye <strong>✓ Comprobar</strong>, que corre pruebas automáticas sobre tu salida y revisa la estructura de tu código para asegurarse de que aplicaste el concepto pedido. Tus borradores y ejercicios resueltos se guardan en el almacenamiento local de tu navegador (<code>localStorage</code>) sin crear cuentas ni enviar datos a servidores externos.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m0-4-a">Al ejecutar <code>hola_entorno.py</code>, ¿se modificará algún archivo de tu disco duro o todo ocurre de forma segura dentro del navegador?</label>
          <textarea id="pred-m0-4-a" class="predict-input" rows="2" placeholder="Anota tu predicción..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> todo corre aislado en tu navegador (Pyodide), sin tocar tus archivos reales del computador.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="hola_entorno.py">
        <textarea class="code-editor" spellcheck="false">print("Entorno listo en el navegador")
print("Puedes editar, romper y restablecer sin riesgo")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Edita el texto de <code>hola_entorno.py</code>, ejecútalo y luego pulsa <strong>Restablecer</strong> para comprobar cómo recuperas la versión inicial en un clic.
        </p>
      </div>

      <h2>2. Consultar tu versión de Python desde el propio código</h2>
      <p>
        A veces necesitarás saber con qué versión exacta de Python estás trabajando, porque versiones antiguas no incluyen funciones modernas. Python trae un módulo integrado llamado <code>sys</code> que permite consultar ese dato en dos líneas.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m0-4-b">Observa <code>verificar_python.py</code>. ¿Mostrará la versión principal de Python (por ejemplo, 3.12) junto con el nombre de la plataforma donde corre?</label>
          <textarea id="pred-m0-4-b" class="predict-input" rows="2" placeholder="Escribe qué esperas ver..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> imprime la versión de Python y la plataforma (en el navegador verás <code>emscripten</code>, el motor WebAssembly de Pyodide).</p>
        </div>
      </details>

      <div class="code-playground" data-filename="verificar_python.py">
        <textarea class="code-editor" spellcheck="false">import sys

print("Versión:", sys.version.split()[0])
print("Plataforma:", sys.platform)</textarea>
      </div>

      <p>
        En los módulos más avanzados también verás un <strong>sistema de archivos virtual</strong> (<em>VFS</em>) dentro del navegador con archivos de práctica como <code>alicia.txt</code> o <code>numeros.json</code>, que puedes reiniciar cuando quieras.
      </p>

      <div class="code-playground" data-filename="saludo_terminal.py">
        <textarea class="code-editor" spellcheck="false">print("Modo navegador: listo para practicar")
print("Atajo útil: pulsa / o S fuera del editor para buscar en el libro")</textarea>
      </div>

      <h2>3. Opcional: instalar Python 3.12 en tu computador</h2>
      <p>
        No necesitas hacer este paso ahora: puedes completar los 18 módulos enteramente desde el navegador. Cuando quieras crear tus propios programas en disco, abre el bloque desplegable siguiente según tu sistema operativo.
      </p>

      <details class="under-the-hood">
        <summary>💻 Guía opcional de instalación local (Windows, macOS y Linux)</summary>
        <p><strong>1. Instalar Python 3.12:</strong></p>
        <ul>
          <li><strong>Windows:</strong> descarga el instalador oficial desde <code>python.org/downloads</code>. En la primera pantalla, marca obligatoriamente la casilla <strong>"Add python.exe to PATH"</strong> antes de pulsar <em>Install Now</em>.</li>
          <li><strong>macOS:</strong> descarga el instalador <code>.pkg</code> desde <code>python.org/downloads</code> o instala con Homebrew ejecutando <code>brew install python@3.12</code>.</li>
          <li><strong>Linux (Ubuntu/Debian):</strong> abre la terminal y ejecuta <code>sudo apt update &amp;&amp; sudo apt install python3 python3-venv</code>.</li>
        </ul>
        <p><strong>2. Abrir la terminal y verificar:</strong> escribe <code>python --version</code> (Windows) o <code>python3 --version</code> (macOS/Linux). Deberías ver <code>Python 3.12.x</code>.</p>
        <p><strong>3. Elegir un editor de código:</strong> instala <strong>Visual Studio Code</strong> (gratuito) junto con la extensión oficial de Python. Crea un archivo <code>hola.py</code> y ejecútalo desde la terminal con <code>python3 hola.py</code>.</p>
      </details>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: confundir "Ejecutar" con "Comprobar"</div>
        <p>
          En un ejercicio con juez, pulsar <strong>▶ Ejecutar</strong> solo corre tu programa para que veas la salida, pero <strong>no</strong> marca el ejercicio como resuelto. Para que el juez evalúe todos los casos de prueba y actualice tu progreso, debes pulsar <strong>✓ Comprobar</strong>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: confundir la terminal del sistema con el REPL (<code>&gt;&gt;&gt;</code>)</div>
        <p>
          En tu computador, si ves <code>$</code> o <code>C:\\&gt;</code> estás en la terminal del sistema y ahí lanzas scripts con <code>python3 hola.py</code>. Si ves <code>&gt;&gt;&gt;</code> ya estás dentro del intérprete interactivo de Python: escribir <code>python3 hola.py</code> allí arrojará un <code>SyntaxError</code>.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. (Esta lección) ¿Para qué sirve el botón "Restablecer" en un playground o ejercicio?</p>
          <label class="quiz-option" data-feedback="Incorrecto: Restablecer solo afecta al editor actual, no borra todo el progreso del libro.">
            <input type="radio" name="q-m0-4-1" value="a" /> Borra todo tu progreso de los 18 módulos.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Devuelve el editor actual a su código inicial sin riesgo.">
            <input type="radio" name="q-m0-4-1" value="b" /> Restaura el código original de ese editor para empezar de nuevo.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: para evaluar el ejercicio se usa el botón Comprobar.">
            <input type="radio" name="q-m0-4-1" value="c" /> Envía el ejercicio al juez para calificarlo.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso de M0-L3) Si te atascas en un ejercicio y quieres seguir el método de este libro, ¿qué conviene hacer primero?</p>
          <label class="quiz-option" data-feedback="Incorrecto: mirar la solución al instante impide consolidar el aprendizaje.">
            <input type="radio" name="q-m0-4-2" value="a" /> Copiar la solución oficial de inmediato sin probar nada.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: cerrar el libro no te ayuda a diagnosticar el fallo.">
            <input type="radio" name="q-m0-4-2" value="b" /> Reinstalar el navegador.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Probar, leer el error y usar Pedir pista te ayuda a aprender de forma activa.">
            <input type="radio" name="q-m0-4-2" value="c" /> Leer el error, intentar una corrección y usar el botón Pedir pista si sigues bloqueado.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. (Aplicación) Estás en tu computador, ves el símbolo <code>&gt;&gt;&gt;</code> en la ventana y escribes <code>python3 hola.py</code>, obteniendo <code>SyntaxError</code>. ¿Por qué ocurrió?</p>
          <label class="quiz-option" data-feedback="¡Correcto! El símbolo &gt;&gt;&gt; indica que ya estás dentro del REPL de Python, no en la terminal del sistema.">
            <input type="radio" name="q-m0-4-3" value="a" /> Porque ya estás dentro del REPL de Python y ese comando pertenece a la terminal del sistema.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: la extensión .py es completamente correcta para un script.">
            <input type="radio" name="q-m0-4-3" value="b" /> Porque los archivos de Python no deben terminar en <code>.py</code>.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Python 3.12 sí ejecuta archivos con python3 hola.py desde la terminal.">
            <input type="radio" name="q-m0-4-3" value="c" /> Porque Python 3.12 eliminó el modo archivo.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <p>
        Familiarízate con el flujo completo del juez (<strong>Ejecutar → Comprobar</strong>) resolviendo estos tres ejercicios cortos sobre tu entorno de trabajo.
      </p>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m0-4-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m0-4-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m0-4-3"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>El libro corre Python 3 en tu navegador (Pyodide) sin instalar nada ni tocar tus archivos reales.</li>
          <li>Usa <strong>▶ Ejecutar</strong> para probar libremente y <strong>✓ Comprobar</strong> para que el juez evalúe tu ejercicio.</li>
          <li>Tus borradores y avances se guardan localmente en tu navegador (<code>localStorage</code>).</li>
          <li>Con <code>import sys</code> puedes inspeccionar la versión exacta de Python en cualquier entorno.</li>
          <li>La instalación local de Python 3.12 es 100 % opcional y queda disponible cuando quieras crear proyectos propios.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> en la <a href="#m0-leccion-5">Lección 5: Leer un error</a> perderás el miedo a los mensajes rojos aprendiendo a diagnosticar los 5 errores más comunes de Python.
        </p>
      </section>
    `
  },
  {
    id: "m0-leccion-5",
    title: "Lección 5. Leer un error",
    isSub: false,
    v: 2,
    playgroundCountExemption: "M0-L5 demuestra los 5 errores reales más comunes en playgrounds independientes más 1 playground sano de referencia.",
    html: `
      <h1>Módulo 0 · Lección 5: Leer un error</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m0-leccion-4">M0-L4: Tu entorno</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Identificar las partes clave de una traza de error (<em><span lang="en">traceback</span></em>): archivo, línea, tipo y mensaje.</li>
            <li>Reconocer y corregir los 5 errores más comunes de principiante en Python.</li>
            <li>Aplicar un método de depuración en 4 pasos (leer, reproducir, aislar y corregir) ante cualquier fallo.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Cuando aparece un bloque rojo en la pantalla, el impulso instintivo de cualquier principiante es pensar que "rompió algo" y cerrar el mensaje sin leerlo. Sin embargo, ese mensaje —llamado <strong>traza de error</strong> (<em><span lang="en">traceback</span></em>)— no es un regaño: es el informe más honesto y útil que Python puede darte para decirte exactamente dónde mirar. Aprender a leer errores desde el día cero te ahorrará horas de frustración a lo largo de todo tu aprendizaje.
      </p>

      <h2>1. Anatomía de una traza de error (<em><span lang="en">traceback</span></em>)</h2>
      <p>
        Todo mensaje de error en Python se lee mejor <strong>de abajo hacia arriba</strong>. En la <strong>última línea</strong> siempre aparecen dos piezas esenciales: el <strong>tipo de error</strong> (antes de los dos puntos, como <code>NameError</code>) y una <strong>explicación concreta</strong> en inglés breve (después de los dos puntos). Justo encima, Python indica el <strong>archivo</strong>, el <strong>número de línea</strong> y, en errores de escritura, un puntero <code>^</code> que marca la posición exacta donde se detuvo.
      </p>
      <p>
        Conviene distinguir además dos momentos en los que puede aparecer un fallo. Los errores de escritura y formato (como <code>SyntaxError</code> o <code>IndentationError</code>) ocurren <strong>antes de que el programa arranque</strong>, durante la revisión previa del intérprete, por lo que no verás ninguna línea impresa aunque la parte superior del archivo esté bien. En cambio, los errores en tiempo de ejecución (<em><span lang="en">runtime</span> errors</em>, como <code>NameError</code>, <code>TypeError</code> o <code>ZeroDivisionError</code>) aparecen <strong>mientras Python va ejecutando línea por línea</strong>: las líneas anteriores que estaban correctas sí alcanzan a imprimirse antes de que el programa se detenga.
      </p>

      <div class="code-playground" data-filename="codigo_sano.py">
        <textarea class="code-editor" spellcheck="false">print("Línea 1: todo en orden")
print("Línea 2: 4 + 6 =", 4 + 6)</textarea>
      </div>

      <h2>2. Los 5 errores más comunes de principiante</h2>
      <p>
        Casi todos los fallos que verás durante tus primeras semanas pertenecen a una de estas cinco familias. Ejecuta cada playground de abajo para ver el mensaje real de Python y luego corrígelo tú mismo para comprobar cómo desaparece el error:
      </p>

      <p><strong>1) <code>SyntaxError</code> (error de escritura):</strong> olvidaste cerrar una comilla o un paréntesis. Python devuelve <code>SyntaxError: unterminated string literal (detected at line 1)</code> antes de ejecutar nada.</p>
      <div class="code-playground" data-filename="err_syntax.py" data-expected-error="SyntaxError">
        <textarea class="code-editor" spellcheck="false">print("Hola Valparaíso)</textarea>
      </div>

      <p><strong>2) <code>NameError</code> (nombre desconocido):</strong> usaste una variable o función que no existe o está mal escrita. Python devuelve <code>NameError: name 'saludo_pendiente' is not defined</code>.</p>
      <div class="code-playground" data-filename="err_name.py" data-expected-error="NameError">
        <textarea class="code-editor" spellcheck="false">print(saludo_pendiente)</textarea>
      </div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar los siguientes 3 errores</summary>
        <div class="predict-body">
          <label for="pred-m0-5-a">¿Qué pasará si intentas sumar un texto con un número (<code>"Pasaje: " + 500</code>) o dividir <code>1200 / 0</code>?</label>
          <textarea id="pred-m0-5-a" class="predict-input" rows="2" placeholder="Anota qué tipos de error esperas ver..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> mezclar texto con número mediante <code>+</code> lanza <code>TypeError</code>, y dividir por cero lanza <code>ZeroDivisionError</code>.</p>
        </div>
      </details>

      <p><strong>3) <code>TypeError</code> (tipos incompatibles):</strong> intentaste unir texto y número con <code>+</code>. Python devuelve <code>TypeError: can only concatenate str (not "int") to str</code>. (Solución habitual: usar una coma en <code>print("Pasaje:", 500)</code>).</p>
      <div class="code-playground" data-filename="err_type.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">print("Pasaje: " + 500)</textarea>
      </div>

      <p><strong>4) <code>IndentationError</code> (sangría inesperada):</strong> dejaste espacios extra al inicio de una línea que no pertenece a ningún bloque. Python devuelve <code>IndentationError: unexpected indent</code>.</p>
      <div class="code-playground" data-filename="err_indent.py" data-expected-error="IndentationError">
        <textarea class="code-editor" spellcheck="false">print("Línea 1")
  print("Línea 2")</textarea>
      </div>

      <p><strong>5) <code>ZeroDivisionError</code> (división por cero):</strong> en matemáticas y en Python no es posible dividir por cero. Python devuelve <code>ZeroDivisionError: division by zero</code>.</p>
      <div class="code-playground" data-filename="err_zero.py" data-expected-error="ZeroDivisionError">
        <textarea class="code-editor" spellcheck="false">print("Promedio:", 1200 / 0)</textarea>
      </div>

      <h2>3. Método de depuración en 4 pasos</h2>
      <p>
        Cuando aparezca un error que no esperabas, evita cambiar líneas al azar. Sigue siempre esta secuencia ordenada de <strong>depuración</strong> (<em><span lang="en">debugging</span></em>):
      </p>
      <ol>
        <li><strong>Leer:</strong> lee primero la última línea del error (tipo + mensaje) y anota el número de línea señalado.</li>
        <li><strong>Reproducir:</strong> vuelve a ejecutar el código para confirmar que el fallo ocurre siempre en el mismo punto.</li>
        <li><strong>Aislar:</strong> observa esa línea y la inmediatamente anterior (a veces un paréntesis abierto en la línea 1 recién falla en la línea 2).</li>
        <li><strong>Corregir y verificar:</strong> haz un único cambio pequeño, vuelve a ejecutar y confirma que el error desapareció sin romper otra línea.</li>
      </ol>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Vuelve a los cinco playgrounds de la sección anterior, corrige cada error uno por uno (por ejemplo, cerrando la comilla en <code>err_syntax.py</code> o cambiando <code>+</code> por coma en <code>err_type.py</code>) y comprueba que todos terminan sin mensajes rojos. Si quieres ver el fallo original otra vez, pulsa <strong>Restablecer</strong>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: mirar solo la línea señalada e ignorar la anterior</div>
        <p>
          Si olvidas cerrar un paréntesis en la línea 1, Python suele reportar el <code>SyntaxError</code> en la línea 2. Cuando la línea marcada parece correcta, revisa siempre el final de la línea anterior.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: cambiar cinco cosas a la vez</div>
        <p>
          Si modificas varias líneas simultáneamente sin volver a ejecutar, no sabrás cuál cambio arregló el problema y cuál introdujo un error nuevo. Corrige un fallo por vez y ejecuta tras cada paso.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. (Esta lección) ¿Por qué parte conviene empezar a leer una traza de error (<em><span lang="en">traceback</span></em>) de Python?</p>
          <label class="quiz-option" data-feedback="Incorrecto: las primeras líneas muestran rutas internas; el diagnóstico directo está al final.">
            <input type="radio" name="q-m0-5-1" value="a" /> Por la primera línea, ignorando el final.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! La última línea indica el tipo de error y el mensaje concreto; luego subes al número de línea.">
            <input type="radio" name="q-m0-5-1" value="b" /> Por la última línea (tipo y mensaje) y luego el número de línea señalado.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: borrar el código sin leer el mensaje te impide aprender qué falló.">
            <input type="radio" name="q-m0-5-1" value="c" /> No hace falta leerlo; basta con borrar todo y reescribir.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso de M0-L4) Si modificaste un playground de error para probar una solución y quieres volver a ver el fallo original, ¿qué botón usas?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Restablecer devuelve el playground a su estado inicial en un clic.">
            <input type="radio" name="q-m0-5-2" value="a" /> Restablecer.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Copiar solo guarda el código actual en el portapapeles.">
            <input type="radio" name="q-m0-5-2" value="b" /> Copiar.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Ejecutar corre tu versión actual sin restaurar la original.">
            <input type="radio" name="q-m0-5-2" value="c" /> Ejecutar.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. (Aplicación) Al ejecutar <code>print("Total: " + 2500)</code>, ¿qué error lanza Python?</p>
          <label class="quiz-option" data-feedback="Incorrecto: la sintaxis de paréntesis y comillas es válida, así que no es SyntaxError.">
            <input type="radio" name="q-m0-5-3" value="a" /> <code>SyntaxError</code>.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: no hay ninguna división por cero en esa instrucción.">
            <input type="radio" name="q-m0-5-3" value="b" /> <code>ZeroDivisionError</code>.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! No se puede concatenar directamente una cadena (str) con un entero (int) usando +.">
            <input type="radio" name="q-m0-5-3" value="c" /> <code>TypeError</code>.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <p>
        Aplica el método de depuración en 4 pasos para reparar tres programas con errores reales, desde un fallo aislado (★) hasta un script con múltiples errores combinados (★★★).
      </p>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m0-5-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m0-5-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m0-5-3"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Una traza de error (<em><span lang="en">traceback</span></em>) se lee desde la última línea hacia arriba: tipo, mensaje y número de línea.</li>
          <li><code>SyntaxError</code> e <code>IndentationError</code> ocurren antes de ejecutar por fallos de escritura o sangría.</li>
          <li><code>NameError</code>, <code>TypeError</code> y <code>ZeroDivisionError</code> ocurren al ejecutar una operación inválida.</li>
          <li>Depura siempre en 4 pasos: leer, reproducir, aislar y corregir un cambio a la vez.</li>
          <li>Cuando una línea parece correcta, revisa el final de la línea inmediatamente anterior.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> realiza la <a href="#m0-diagnostico">Evaluación diagnóstica del Módulo 0</a> (sin nota) para confirmar si estás listo para el Módulo 1.
        </p>
      </section>
    `
  },
  {
    id: "m0-diagnostico",
    title: "Evaluación diagnóstica del Módulo 0",
    isSub: false,
    html: `
      <h1>Evaluación diagnóstica del Módulo 0</h1>
      <p>
        Esta evaluación breve de <strong>8 preguntas</strong> no tiene calificación ni guarda datos personales. Úsala para comprobar si ya dominas las ideas base del Módulo 0 o si te conviene repasar alguna lección antes de iniciar el <a href="#m1-leccion-1">Módulo 1</a>.
      </p>

      <section class="quiz-container" data-diagnostic="true" aria-label="Evaluación diagnóstica del Módulo 0">
        <h2>Diagnóstico rápido (8 preguntas)</h2>

        <div class="quiz-question" data-answer="b" data-lesson="m0-leccion-1" data-lesson-title="M0-L1: ¿Qué es programar?">
          <p class="quiz-prompt">1. ¿Qué significa que el computador sea un ejecutor literal?</p>
          <label class="quiz-option" data-feedback="Incorrecto: el computador no infiere pasos faltantes.">
            <input type="radio" name="diag-m0-1" value="a" /> Que adivina tu intención si olvidas un paso.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Sigue las instrucciones exactas y en el orden indicado.">
            <input type="radio" name="diag-m0-1" value="b" /> Que ejecuta únicamente lo escrito, en el orden exacto dado.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: necesita un lenguaje preciso, no español ambiguo.">
            <input type="radio" name="diag-m0-1" value="c" /> Que interpreta cualquier texto coloquial sin reglas.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a" data-lesson="m0-leccion-2" data-lesson-title="M0-L2: Pensar como programador">
          <p class="quiz-prompt">2. Dividir "organizar una compra mensual" en lista, presupuesto y pago es un ejemplo de:</p>
          <label class="quiz-option" data-feedback="¡Correcto! Eso es descomposición.">
            <input type="radio" name="diag-m0-2" value="a" /> Descomposición.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: abstracción es filtrar detalles irrelevantes.">
            <input type="radio" name="diag-m0-2" value="b" /> Abstracción.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: la depuración busca corregir errores en código existente.">
            <input type="radio" name="diag-m0-2" value="c" /> Depuración.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c" data-lesson="m0-leccion-2" data-lesson-title="M0-L2: Pensar como programador">
          <p class="quiz-prompt">3. ¿Qué característica es obligatoria en todo buen algoritmo?</p>
          <label class="quiz-option" data-feedback="Incorrecto: un algoritmo debe ser claro, no ambiguo.">
            <input type="radio" name="diag-m0-3" value="a" /> Dejar pasos abiertos a interpretación personal.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: debe terminar en un número finito de pasos.">
            <input type="radio" name="diag-m0-3" value="b" /> Ejecutarse infinitamente sin condición de parada.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Debe ser finito, ordenado y sin ambigüedad.">
            <input type="radio" name="diag-m0-3" value="c" /> Tener pasos ordenados, precisos y un final definido.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b" data-lesson="m0-leccion-3" data-lesson-title="M0-L3: Cómo se aprende a programar">
          <p class="quiz-prompt">4. ¿Qué letra del método PRIMM corresponde a anotar qué salida esperas antes de correr el código?</p>
          <label class="quiz-option" data-feedback="Incorrecto: M corresponde a Modify/Make (Modificar/Crear).">
            <input type="radio" name="diag-m0-4" value="a" /> M (Modificar).
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! P de Predecir (Predict).">
            <input type="radio" name="diag-m0-4" value="b" /> P (Predecir).
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: R corresponde a Run (Ejecutar).">
            <input type="radio" name="diag-m0-4" value="c" /> R (Ejecutar).
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a" data-lesson="m0-leccion-4" data-lesson-title="M0-L4: Tu entorno">
          <p class="quiz-prompt">5. ¿Qué botón debes pulsar en un ejercicio del libro para que el juez evalúe tu solución?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Comprobar corre los tests y el análisis AST.">
            <input type="radio" name="diag-m0-5" value="a" /> ✓ Comprobar.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Ejecutar solo muestra la salida sin evaluar tests.">
            <input type="radio" name="diag-m0-5" value="b" /> ▶ Ejecutar.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Restablecer borra tus cambios y vuelve al starter.">
            <input type="radio" name="diag-m0-5" value="c" /> Restablecer.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c" data-lesson="m0-leccion-5" data-lesson-title="M0-L5: Leer un error">
          <p class="quiz-prompt">6. Si ves <code>NameError: name 'Print' is not defined</code>, ¿qué ocurrió?</p>
          <label class="quiz-option" data-feedback="Incorrecto: una división por cero produce ZeroDivisionError.">
            <input type="radio" name="diag-m0-6" value="a" /> Dividiste un número por cero.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: espacios sobrantes producen IndentationError.">
            <input type="radio" name="diag-m0-6" value="b" /> Pusiste espacios extra al inicio de la línea.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Python distingue mayúsculas y minúsculas (debe ser print).">
            <input type="radio" name="diag-m0-6" value="c" /> Usaste un nombre no definido (mayúscula incorrecta en <code>Print</code>).
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b" data-lesson="m0-leccion-5" data-lesson-title="M0-L5: Leer un error">
          <p class="quiz-prompt">7. ¿Qué error lanza <code>print("Precio: " + 1000)</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: la sintaxis de paréntesis y comillas es válida.">
            <input type="radio" name="diag-m0-7" value="a" /> <code>SyntaxError</code>.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! No se puede sumar directamente un str con un int.">
            <input type="radio" name="diag-m0-7" value="b" /> <code>TypeError</code>.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: no hay sangría inesperada.">
            <input type="radio" name="diag-m0-7" value="c" /> <code>IndentationError</code>.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a" data-lesson="m0-leccion-5" data-lesson-title="M0-L5: Leer un error">
          <p class="quiz-prompt">8. ¿Cuál es el primer paso recomendado al depurar un error inesperado?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Leer primero la última línea del traceback y el número de línea te ahorra adivinar.">
            <input type="radio" name="diag-m0-8" value="a" /> Leer la última línea del mensaje de error y ubicar la línea señalada.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: cambiar muchas líneas a la vez dificulta saber qué causó el fallo.">
            <input type="radio" name="diag-m0-8" value="b" /> Modificar cinco líneas a la vez hasta que funcione.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: primero conviene aislar el problema antes de pedir ayuda.">
            <input type="radio" name="diag-m0-8" value="c" /> Escribir "no funciona" sin copiar el error.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Ver recomendación</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
        <div class="quiz-diagnostic-rec hidden" role="status" aria-live="polite"></div>
      </section>

      <section class="lesson-summary-box">
        <h2>Siguiente paso</h2>
        <p class="lesson-next">
          Cuando te sientas cómodo con estas bases, continúa en el <a href="#m1-leccion-1">Módulo 1 · Lección 1: Qué pasa cuando ejecutas hello_world.py</a>.
        </p>
      </section>
    `
  }
];
