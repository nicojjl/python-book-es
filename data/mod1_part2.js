window.MOD1_PART2 = [
  {
    id: "m1-leccion-4",
    title: "Lección 4. Números",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 1 · Lección 4: Números</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m1-leccion-3">M1-L3: Cadenas de texto (Strings)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Distinguir entre enteros (<code>int</code>), decimales de punto flotante (<code>float</code>), booleanos (<code>bool</code>) y <code>None</code>.</li>
            <li>Aplicar los operadores aritméticos de Python, incluyendo división entera (<code>//</code>), módulo (<code>%</code>) y potencia (<code>**</code>).</li>
            <li>Explicar por qué <code>0.1 + 0.2</code> no da exactamente <code>0.3</code> en aritmética binaria.</li>
            <li>Convertir de forma explícita texto a número con <code>int()</code> y <code>float()</code> sin provocar errores de tipo.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Al repartir 23 empanadas entre 4 personas en una reunión familiar, no basta con saber que toca <code>5.75</code> por persona: necesitas saber cuántas empanadas enteras recibe cada uno (<code>5</code>) y cuántas sobran en la bandeja (<code>3</code>). Además, en un sistema de boletas o temperaturas tendrás que convertir precios que llegan como texto a números reales para poder sumarlos. En esta lección dominarás los tipos numéricos y los operadores de Python.
      </p>

      <h2>1. Enteros (<code>int</code>) y operadores aritméticos</h2>
      <p>
        En Python, los números sin parte decimal son de tipo <code>int</code> (<em>integer</em>) y pueden ser tan grandes como permita tu memoria. Para mejorar la legibilidad de cifras grandes, puedes separar miles con guiones bajos: <code>1_250_000</code> vale exactamente lo mismo que <code>1250000</code>.
      </p>
      <p>
        Python incluye siete operadores aritméticos clave: suma (<code>+</code>), resta (<code>-</code>), multiplicación (<code>*</code>), potencia (<code>**</code>), división decimal (<code>/</code>, que siempre devuelve <code>float</code>), <strong>división entera</strong> (<code>//</code>, devuelve solo el cociente entero) y <strong>módulo</strong> (<code>%</code>, devuelve el resto de la división). La precedencia sigue las reglas matemáticas habituales (paréntesis, potencias, multiplicaciones/divisiones, sumas/restas). Sin embargo, en lugar de obligar a quien lee tu código a recordar reglas de prioridad complejas, conviene agregar paréntesis explícitos cuando combinas varios operadores en la misma expresión, como <code>(precio_base + envio) * 1.19</code>.
      </p>
      <p>
        La pareja de operadores <code>//</code> y <code>%</code> aparece en muchísimos problemas cotidianos: convertir segundos totales en minutos y segundos restantes, repartir cuotas o productos por caja, o comprobar si un número es par (<code>numero % 2 == 0</code>). Cada vez que necesites separar la parte entera del sobrante, recuerda que <code>dividendo == (dividendo // divisor) * divisor + (dividendo % divisor)</code> siempre se cumple.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-4-a">En <code>enteros_operadores.py</code>, ¿qué diferencia habrá entre <code>23 / 4</code>, <code>23 // 4</code> y <code>23 % 4</code>?</label>
          <textarea id="pred-m1-4-a" class="predict-input" rows="2" placeholder="Anota los tres resultados que esperas..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>/</code> devuelve <code>5.75</code>, <code>//</code> devuelve <code>5</code> (cociente entero) y <code>%</code> devuelve <code>3</code> (el resto).</p>
        </div>
      </details>

      <div class="code-playground" data-filename="enteros_operadores.py">
        <textarea class="code-editor" spellcheck="false">empanadas = 23
personas = 4
print("División exacta (/):", empanadas / personas)
print("Enteras por persona (//):", empanadas // personas)
print("Sobran en la bandeja (%):", empanadas % personas)
print("Potencia (2**10):", 2 ** 10, "| Millón legible:", 1_000_000)</textarea>
      </div>

      <div class="interactive-widget" id="m1-div-lab">
        <div class="widget-title">Visualizador interactivo: <code>/</code> vs <code>//</code> vs <code>%</code></div>
        <div class="slice-sliders">
          <label>Dividendo: <strong id="m1-div-a-val">7</strong> <input type="range" id="m1-div-a" min="1" max="20" value="7" /></label>
          <label>Divisor: <strong id="m1-div-b-val">2</strong> <input type="range" id="m1-div-b" min="1" max="10" value="2" /></label>
        </div>
        <div class="div-groups" id="m1-div-groups"></div>
        <div class="div-cards" id="m1-div-cards"></div>
      </div>

      <h2>2. Decimales (<code>float</code>) y precisión binaria</h2>
      <p>
        Cualquier número con punto decimal (<code>3.14</code>, <code>2.0</code>) o resultado de una división con <code>/</code> es de tipo <strong>punto flotante</strong> (<code>float</code>). Como el computador representa los decimales en binario (estándar IEEE 754), fracciones simples en base 10 como <code>0.1</code> o <code>0.2</code> tienen una representación binaria periódica aproximada.
      </p>
      <p>
        Por eso al sumar <code>0.1 + 0.2</code> aparece <code>0.30000000000000004</code>. No es un error de Python, sino una propiedad física de los procesadores modernos. Para mostrar precios o notas limpias usa <code>round(valor, 2)</code> o formato en <em><span lang="en">f-strings</span></em> (<code>f"{valor:.2f}"</code>). Ten presente además que comparar dos decimales con igualdad exacta (<code>0.1 + 0.2 == 0.3</code>) devuelve <code>False</code> precisamente por esa diferencia mínima en el último dígito binario; en aplicaciones reales de física, ingeniería o precios siempre se redondea a la precisión deseada o se compara dentro de un margen de tolerancia pequeño.
      </p>

      <div class="code-playground" data-filename="floats_y_decimal.py">
        <textarea class="code-editor" spellcheck="false">suma_binaria = 0.1 + 0.2
print("Suma binaria directa:", suma_binaria)
print("Redondeada a 2 decimales:", round(suma_binaria, 2))
print(f"Formateada en boleta: \${suma_binaria:.2f}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Prueba sumar <code>0.1 + 0.1 + 0.1</code> en <code>floats_y_decimal.py</code> y compáralo con <code>round(0.1 + 0.1 + 0.1, 2)</code>. También explora el laboratorio IEEE 754 de abajo.
        </p>
      </div>

      <div class="interactive-widget" id="m1-ieee-lab"></div>

      <details class="under-the-hood">
        <summary>🔧 Mira bajo el capó (opcional): finanzas exactas con <code>Decimal</code></summary>
        <p>
          Cuando desarrolles sistemas bancarios o contables donde cada centavo importa, la biblioteca estándar ofrece el tipo <code>Decimal</code> (del módulo <code>decimal</code>, que verás al aprender <code>import</code>), el cual realiza aritmética exacta en base 10 sin errores de redondeo binario.
        </p>
      </details>

      <h2>3. Conversiones explícitas, <code>bool</code> y <code>None</code></h2>
      <p>
        En Python, <code>"2500"</code> (texto) y <code>2500</code> (entero) son tipos diferentes. Si sumas dos cadenas con <code>+</code>, Python las concatena (<code>"1800" + "2200"</code> da <code>"18002200"</code>). Para operar matemáticamente con números que llegan como texto, debes convertirlos explícitamente usando <code>int()</code> o <code>float()</code>.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-4-b">En <code>conversiones_tipos.py</code>, ¿qué resultado da <code>"1800" + "2200"</code> frente a <code>int("1800") + int("2200")</code>?</label>
          <textarea id="pred-m1-4-b" class="predict-input" rows="2" placeholder="Escribe ambos resultados esperados..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> el primero concatena los textos dando <code>"18002200"</code>; el segundo suma los enteros dando <code>4000</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="conversiones_tipos.py">
        <textarea class="code-editor" spellcheck="false">precio_a = "1800"
precio_b = "2200"
print("Como texto (+):", precio_a + precio_b)
print("Convertidos con int():", int(precio_a) + int(precio_b))
print("Decimal desde texto:", float("19.5") * 2)</textarea>
      </div>

      <p>
        Además de números y texto, Python tiene otros dos valores básicos que usarás constantemente: los <strong>booleanos</strong> (<code>True</code> y <code>False</code>, tipo <code>bool</code>, que representan verdadero o falso) y <code>None</code> (tipo <code>NoneType</code>), que indica la ausencia intencional de un valor. Es fundamental no confundir <code>None</code> con el número <code>0</code> ni con una cadena vacía <code>""</code>: un saldo de <code>0</code> significa que la cuenta existe y tiene cero pesos, mientras que <code>None</code> significa que el dato todavía no fue asignado o no aplica en ese caso.
      </p>
      <p>
        De manera similar, las conversiones explícitas con <code>int()</code>, <code>float()</code> y <code>str()</code> siguen la filosofía de Python de no adivinar tipos por detrás. Si un usuario escribe <code>"42"</code> en un formulario, Python lo mantiene como texto hasta que tú decidas convertirlo a entero con <code>int("42")</code>, evitando sorpresas silenciosas al mezclar precios, códigos postales o números de teléfono; además, siempre puedes comprobar qué tipo tiene cualquier valor usando <code>type(valor)</code> antes de operar con él.
      </p>

      <div class="code-playground" data-filename="bool_y_none.py">
        <textarea class="code-editor" spellcheck="false">esta_abierto = True
descuento_aplicado = None
print("Tipo de True:", type(esta_abierto), "| Tipo de None:", type(descuento_aplicado))
print("¿10 es mayor que 3?", 10 > 3)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: convertir texto no numérico con <code>int()</code></div>
        <p>
          Si intentas ejecutar <code>int("veinte")</code> o <code>int("3.14")</code> directamente, Python no puede interpretarlo como entero y lanza:
        </p>
        <pre><code>ValueError: invalid literal for int() with base 10: '3.14'</code></pre>
        <p>
          <strong>Cómo resolverlo:</strong> si la cadena tiene decimales, conviértela primero con <code>float("3.14")</code> y luego, si necesitas entero, aplica <code>int(float("3.14"))</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: confundir <code>/</code> con <code>//</code> o dividir por cero</div>
        <p>
          Recuerda que <code>8 / 2</code> devuelve <code>4.0</code> (<code>float</code>), mientras que <code>8 // 2</code> devuelve <code>4</code> (<code>int</code>). Además, dividir por cero con cualquiera de los dos operadores detiene el programa con:
        </p>
        <pre><code>ZeroDivisionError: division by zero</code></pre>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. (Esta lección) ¿Qué devuelve <code>17 % 5</code> en Python?</p>
          <label class="quiz-option" data-feedback="Incorrecto: 3 es el cociente entero (17 // 5), no el resto.">
            <input type="radio" name="q-m1-4-1" value="a" /> <code>3</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! 5 cabe 3 veces en 17 (15) y sobran 2.">
            <input type="radio" name="q-m1-4-1" value="b" /> <code>2</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: 3.4 es el resultado de la división decimal (17 / 5).">
            <input type="radio" name="q-m1-4-1" value="c" /> <code>3.4</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso de M1-L3) Si tienes <code>total = 1500.5</code>, ¿cómo lo muestras con exactamente dos decimales en una <em><span lang="en">f-string</span></em>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: sin el especificador :.2f solo mostrará 1500.5.">
            <input type="radio" name="q-m1-4-2" value="a" /> <code>f"{total}"</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: falta la letra f antes de las comillas.">
            <input type="radio" name="q-m1-4-2" value="b" /> <code>"{total:.2f}"</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! El especificador :.2f formatea exactamente dos decimales (1500.50).">
            <input type="radio" name="q-m1-4-2" value="c" /> <code>f"{total:.2f}"</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. (Aplicación) ¿Qué resultado produce <code>"50" + "25"</code> frente a <code>int("50") + int("25")</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Las cadenas se concatenan y los enteros se suman aritméticamente.">
            <input type="radio" name="q-m1-4-3" value="a" /> <code>"5025"</code> y <code>75</code>, respectivamente.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Python no convierte cadenas a números automáticamente al usar +.">
            <input type="radio" name="q-m1-4-3" value="b" /> Ambos devuelven <code>75</code>.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: sumar dos str es válido (concatenación); no lanza TypeError.">
            <input type="radio" name="q-m1-4-3" value="c" /> El primero lanza <code>TypeError</code>.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <p>
        Pon a prueba los operadores aritméticos, la división entera y la conversión de tipos con estos tres ejercicios.
      </p>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-8"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-9"></div>
            <p>Nota: en estos ejercicios trabajas con montos fijos en variables; la lectura interactiva con <code>input()</code> la verás en el <a href="#m6-leccion-1">Módulo 6 · Lección 1</a>.</p>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-suma-input"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li><code>int</code> representa enteros exactos (admite <code>1_000_000</code>) y <code>float</code> representa decimales binarios.</li>
          <li>Usa <code>/</code> para división decimal, <code>//</code> para cociente entero, <code>%</code> para resto y <code>**</code> para potencia.</li>
          <li>La aritmética binaria explica <code>0.1 + 0.2</code>; usa <code>round()</code> o <code>:.2f</code> al mostrar resultados.</li>
          <li>Convierte texto numérico explícitamente con <code>int()</code> o <code>float()</code> antes de sumar.</li>
          <li><code>True</code>/<code>False</code> (<code>bool</code>) y <code>None</code> completan los valores escalares básicos de Python.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> en la <a href="#m1-leccion-5">Lección 5: Comentarios</a> aprenderás a documentar el porqué de tus decisiones sin ensuciar el código.
        </p>
      </section>
    `
  },
  {
    id: "m1-leccion-5",
    title: "Lección 5. Comentarios",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 1 · Lección 5: Comentarios</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 15–20 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m1-leccion-4">M1-L4: Números</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Escribir comentarios de una línea con <code>#</code> que el intérprete ignora por completo.</li>
            <li>Distinguir entre un comentario redundante (repite el <em>qué</em>) y un comentario valioso (explica el <em>porqué</em>).</li>
            <li>Usar comentarios temporalmente para aislar líneas durante la depuración y escribir cadenas de documentación de módulo.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina abrir dentro de tres meses un programa que escribiste hoy y encontrarte con la línea <code>precio = base * 1.19 + 450</code> sin ninguna explicación. ¿De dónde salió ese <code>450</code>? ¿Es envío, comisión o un error? Los <strong>comentarios</strong> (<em>comments</em>) son notas escritas en español para tu yo del futuro y tus compañeros de equipo; Python las ignora al ejecutar, pero para los humanos marcan la diferencia entre un código mantenible y un rompecabezas imposible.
      </p>

      <h2>1. Cómo ignora Python los comentarios (<code>#</code>)</h2>
      <p>
        Todo lo que aparece a la derecha del símbolo numeral (<code>#</code>) en una línea —siempre que no esté dentro de comillas— es ignorado por el intérprete. Puedes colocar un comentario ocupando su propia línea encima de una instrucción o al final de una línea de código (comentario en línea, separado por al menos dos espacios según PEP 8). En términos técnicos, el analizador léxico descarta los comentarios antes de generar el código interno que ejecutará la máquina virtual, por lo que agregar notas claras jamás hace más lento tu programa.
      </p>
      <p>
        Escribir buenos comentarios también es una herramienta de pensamiento: cuando intentas explicar en una frase breve por qué existe una fórmula o un valor constante, detectas de inmediato si la lógica está enredada o si bastaría con elegir un mejor nombre de variable. De hecho, antes de escribir un comentario aclaratorio, pregúntate siempre si renombrar una variable (por ejemplo, pasar de <code>t</code> a <code>tiempo_espera_segundos</code>) elimina la necesidad de comentar.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-5-a">En <code>comment.py</code> hay un <code>#</code> al inicio de la línea 1 y otro <code>#</code> dentro de las comillas de la línea 3. ¿Cuál de los dos imprimirá Python?</label>
          <textarea id="pred-m1-5-a" class="predict-input" rows="2" placeholder="Anota qué líneas aparecerán en pantalla..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> la línea 1 se ignora por completo, pero el <code>#</code> dentro de comillas (<code>"Boleta #42"</code>) es texto normal y sí se imprime.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="comment.py">
        <textarea class="code-editor" spellcheck="false"># Este comentario explica el propósito general del script
print("Hola a todos en Python")
print("Boleta #42 emitida")  # El # dentro de comillas sí se imprime</textarea>
      </div>

      <h2>2. Explicar el "porqué" en lugar de repetir el "qué"</h2>
      <p>
        Un error frecuente de principiantes es comentar lo obvio: escribir <code># suma 1 a edad</code> justo encima de <code>edad = edad + 1</code> no aporta información nueva y se vuelve obsoleto apenas cambias el código. Un buen comentario explica <strong>por qué</strong> existe una regla de negocio, una fórmula científica o una restricción externa.
      </p>
      <p>
        Compara el estilo limpio en el siguiente ejemplo y explora el comparador interactivo de abajo:
      </p>

      <div class="code-playground" data-filename="buenos_comentarios.py">
        <textarea class="code-editor" spellcheck="false"># IVA vigente en Chile (19%) según normativa tributaria
TASA_IVA = 0.19
neto = 10_000
total = neto + neto * TASA_IVA
print(f"Total con IVA: \${total:.0f}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>buenos_comentarios.py</code>, comenta temporalmente la línea de <code>print(...)</code> anteponiéndole <code># </code> y ejecuta. Verás que no sale nada: esta técnica sirve para desactivar líneas al depurar sin borrarlas.
        </p>
      </div>

      <div class="interactive-widget" id="m1-comments-toggle"></div>

      <h2>3. Cadenas de documentación y comentarios de bloque</h2>
      <p>
        Python no tiene un símbolo especial para comentarios multilínea; cuando necesitas explicar una idea en dos o tres renglones, la convención PEP 8 es iniciar cada renglón con <code>#</code>. Por otro lado, si colocas un texto entre comillas triples (<code>"""..."""</code>) al principio de un archivo, Python lo almacena como <strong>cadena de documentación</strong> (<em><span lang="en">docstring</span></em>) en la variable especial <code>__doc__</code>. Esta diferencia es muy importante en proyectos reales: los comentarios con <code>#</code> están pensados para quien mantiene el archivo por dentro (decisiones técnicas, casos borde, advertencias), mientras que las cadenas de documentación describen qué hace un archivo o herramienta para quien solo quiere utilizarla sin leer toda su implementación.
      </p>
      <p>
        Otra buena práctica diaria consiste en usar comentarios breves para marcar encabezados de bloques lógicos cuando un script todavía no usa funciones (por ejemplo, <code># 1. Datos de entrada</code>, <code># 2. Cálculo de totales</code>, <code># 3. Salida formateada</code>). Esta organización visual facilita que cualquier lector ubique en segundos dónde ajustar un parámetro o buscar un fallo. Recuerda también mantener los comentarios en el mismo idioma que tu equipo y escribirlos con oraciones completas y claras: un buen comentario ahorra preguntas repetidas durante las revisiones de código y convierte cualquier archivo pequeño en una pieza fácil de mantener.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-5-b">¿Imprimirá algo una cadena entre comillas triples <code>"""..."""</code> por sí sola si no la pasamos a <code>print()</code>?</label>
          <textarea id="pred-m1-5-b" class="predict-input" rows="2" placeholder="Anota si produce salida o no..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> no imprime nada por sí sola, pero a diferencia de un <code>#</code>, Python sí la guarda en memoria como <code>__doc__</code> del archivo.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="docstrings_help.py">
        <textarea class="code-editor" spellcheck="false">"""Calculadora rápida de pasajes diarios en Valparaíso."""

pasajes_dia = 2
valor_pasaje = 650
# Multiplica ida y vuelta para estimar el gasto diario
gasto_diario = pasajes_dia * valor_pasaje
print("Documentación:", __doc__)
print(f"Gasto diario: \${gasto_diario}")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: comentarios desactualizados que mienten</div>
        <p>
          Si el comentario dice <code># aplica 10% de descuento</code> pero alguien cambió el código a <code>0.20</code> sin actualizar el comentario, el lector quedará confundido. Un comentario que contradice al código es peor que no tener comentarios.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: dejar código comentado "por si acaso"</div>
        <p>
          Llenar un archivo con bloques viejos comentados hace difícil saber qué se ejecuta realmente. Cuando una prueba terminó, borra el código muerto (y en proyectos reales confía en Git para conservar el historial). Además, si cierras mal una cadena triple <code>"""</code>, obtendrás:
        </p>
        <pre><code>SyntaxError: unterminated triple-quoted string literal</code></pre>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. (Esta lección) ¿Cuál de estos comentarios aporta verdadero valor al lector?</p>
          <label class="quiz-option" data-feedback="Incorrecto: repite literalmente lo que ya dice la sintaxis de Python.">
            <input type="radio" name="q-m1-5-1" value="a" /> <code># asigna 500 a costo</code> encima de <code>costo = 500</code>.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Explica el porqué de la regla de negocio que el código solo no revela.">
            <input type="radio" name="q-m1-5-1" value="b" /> <code># Tarifa rebajada escolar vigente en horario punta</code> encima de <code>TARIFA = 250</code>.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: traducir print() al español en cada línea solo agrega ruido visual.">
            <input type="radio" name="q-m1-5-1" value="c" /> <code># imprime el total</code> encima de <code>print(total)</code>.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso de M1-L4) En la línea <code>cuota = 12000 // 4  # sin decimales</code>, ¿qué tipo de dato queda guardado en <code>cuota</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! // realiza división entera (int) y el comentario se ignora.">
            <input type="radio" name="q-m1-5-2" value="a" /> <code>int</code> (<code>3000</code>).
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: // devuelve int cuando ambos operandos son enteros; / es el que devuelve float.">
            <input type="radio" name="q-m1-5-2" value="b" /> <code>float</code> (<code>3000.0</code>).
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el comentario no convierte la línea en texto.">
            <input type="radio" name="q-m1-5-2" value="c" /> <code>str</code>.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. (Aplicación) ¿Qué imprime <code>print("Ticket #10") # imprimir ticket</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: el primer # está dentro de comillas, así que forma parte del texto.">
            <input type="radio" name="q-m1-5-3" value="a" /> <code>Ticket </code> (se corta en el primer <code>#</code>).
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el segundo # está fuera de comillas y Python lo ignora.">
            <input type="radio" name="q-m1-5-3" value="b" /> <code>Ticket #10 # imprimir ticket</code>.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Solo se ignora lo que sigue al # fuera de comillas.">
            <input type="radio" name="q-m1-5-3" value="c" /> <code>Ticket #10</code>.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <p>
        Practica la escritura de comentarios claros y significativos con estos dos ejercicios.
      </p>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-10"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m1-5-2"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>El símbolo <code>#</code> inicia un comentario que Python ignora hasta el final de la línea.</li>
          <li>Un <code>#</code> dentro de comillas es un carácter normal de texto, no un comentario.</li>
          <li>Comenta siempre el <em>porqué</em> (reglas de negocio, decisiones) y no repitas el <em>qué</em> obvio.</li>
          <li>Comentar una línea temporalmente ayuda a aislar fallos durante la depuración.</li>
          <li>Las cadenas triples (<code>"""..."""</code>) al inicio de un archivo sirven como documentación (<code>__doc__</code>).</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> en la <a href="#m1-leccion-6">Lección 6: El Zen de Python</a> cerrarás el Módulo 1 con los principios de claridad y simplicidad que guían a toda la comunidad Python.
        </p>
      </section>
    `
  },
  {
    id: "m1-leccion-6",
    title: "Lección 6. El Zen de Python",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 1 · Lección 6: El Zen de Python</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m1-leccion-5">M1-L5: Comentarios</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar los principios centrales del Zen de Python (PEP 20): legibilidad, explicitud y simplicidad.</li>
            <li>Refactorizar variables crípticas y expresiones comprimidas hacia código claro y autodocumentado.</li>
            <li>Aplicar el criterio de "simple es mejor que complejo" al dividir cálculos en pasos legibles.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Dos programas pueden producir exactamente la misma salida en pantalla y, sin embargo, uno se entiende en cinco segundos mientras el otro parece un acertijo escrito en clave. Como el código se lee muchas más veces de las que se escribe, la comunidad de Python resumió su filosofía de diseño en 19 aforismos conocidos como el <strong>Zen de Python</strong> (documento oficial <strong>PEP 20</strong>, redactado por Tim Peters). Esta lección te enseña a aplicar sus principios clave desde tu primer módulo.
      </p>

      <h2>1. "La legibilidad cuenta" y "explícito es mejor que implícito"</h2>
      <p>
        Escribir nombres de una sola letra como <code>a</code>, <code>b</code> o <code>x</code> ahorra tres segundos al teclear, pero cuesta minutos cada vez que alguien (incluido tú mañana) intenta descifrar qué significan. En cambio, un código <strong>explícito</strong> expresa su intención con nombres claros en <code>snake_case</code> y unidades visibles. Cuando trabajas en equipo o retomas un proyecto universitario semanas antes de la entrega final, el verdadero costo del software no está en escribir la primera versión sino en leerla, entenderla y adaptarla sin introducir errores nuevos. Por eso el Zen de Python coloca la legibilidad por encima de los trucos ingeniosos.
      </p>
      <p>
        Compara ambas versiones de un cálculo de boleta en el siguiente playground:
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-6-a">En <code>zen_legibilidad.py</code> hay una versión críptica y una versión explícita del mismo cálculo. ¿Cambiará el resultado numérico o solo la claridad para el lector humano?</label>
          <textarea id="pred-m1-6-a" class="predict-input" rows="2" placeholder="Anota qué esperas ver al ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> ambas imprimen exactamente el mismo resultado (<code>14280.0</code>), pero la segunda se entiende sin comentarios adicionales.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="zen_legibilidad.py">
        <textarea class="code-editor" spellcheck="false"># Versión críptica (difícil de mantener)
a, b, c = 4000, 3, 1.19
print(a * b * c)

# Versión pythónica (explícita y legible)
precio_unitario = 4000
cantidad = 3
factor_iva = 1.19
total_boleta = precio_unitario * cantidad * factor_iva
print(f"Total boleta: \${total_boleta:.1f}")</textarea>
      </div>

      <h2>2. "Simple es mejor que complejo"</h2>
      <p>
        Un error habitual al ganar confianza es intentar meter cinco operaciones anidadas en una sola línea para parecer "avanzado". El Zen de Python propone lo contrario: <strong>divide una expresión larga en pasos intermedios con nombres claros</strong>. Así cada paso es fácil de revisar, probar y corregir si algo sale mal.
      </p>

      <div class="code-playground" data-filename="zen_simplicidad.py">
        <textarea class="code-editor" spellcheck="false"># Demasiado comprimido en una sola expresión
print("  https://tienda.cl/ofertas  ".strip().removeprefix("https://").removesuffix("/ofertas").upper())

# Simple y paso a paso
url_cruda = "  https://tienda.cl/ofertas  "
url_limpia = url_cruda.strip()
dominio = url_limpia.removeprefix("https://").removesuffix("/ofertas")
print("Dominio destacado:", dominio.upper())</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia <code>url_cruda</code> por otro enlace (por ejemplo <code>"  https://usm.cl/ofertas  "</code>) en <code>zen_simplicidad.py</code> y nota lo rápido que es leer el segundo bloque frente al primero.
        </p>
      </div>

      <h2>3. "Los espacios de nombres son una gran idea" y los 19 aforismos</h2>
      <p>
        Organizar datos con nombres bien separados evita colisiones: en lugar de reutilizar una misma variable genérica <code>total</code> para tres conceptos distintos en el mismo archivo, dale a cada uno su propio nombre preciso (<code>total_pasajes</code>, <code>total_almuerzos</code>, <code>total_semanal</code>). En los módulos siguientes verás cómo las funciones, las clases y los módulos llevan esta misma idea de espacios de nombres mucho más lejos, aislando cada parte de un programa para que pueda crecer sin enredarse. Aplicar estos hábitos desde hoy hará que tu transición hacia estructuras de datos y proyectos grandes sea mucho más natural y ordenada.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m1-6-b">En <code>zen_namespaces.py</code> separamos los totales por categoría antes de sumarlos. ¿Por qué facilita esto detectar un error si el total semanal no cuadra?</label>
          <textarea id="pred-m1-6-b" class="predict-input" rows="2" placeholder="Anota tu razonamiento..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> puedes imprimir y verificar cada subtotal por separado sin que una reasignación pise un valor anterior.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="zen_namespaces.py">
        <textarea class="code-editor" spellcheck="false">total_pasajes = 6_500
total_almuerzos = 15_000
total_materiales = 4_200
total_semanal = total_pasajes + total_almuerzos + total_materiales
print(f"Resumen semanal -> Pasajes: \${total_pasajes:,} | Total: \${total_semanal:,}")</textarea>
      </div>

      <details class="under-the-hood">
        <summary>🔧 Mira bajo el capó (opcional): el huevo de Pascua <code>import this</code></summary>
        <p>
          Python incluye los 19 aforismos completos del Zen como un "huevo de Pascua" integrado en la biblioteca estándar. Cuando aprendas a usar <code>import</code> más adelante, podrás ejecutar <code>import this</code> en cualquier consola de Python para leer el poema completo de Tim Peters (y verás además que está codificado en ROT13 dentro del propio módulo).
        </p>
      </details>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: confundir "código corto" con "código bueno"</div>
        <p>
          Comprimir un cálculo en una línea críptica llena de paréntesis no lo hace más rápido ni más profesional; solo lo vuelve más propenso a errores de sintaxis y más difícil de depurar. Prefiere siempre claridad en dos o tres líneas.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: reutilizar una variable genérica para significados distintos</div>
        <p>
          Usar <code>x</code> primero para el precio del pan, luego para la cantidad de personas y luego para el texto del saludo rompe la legibilidad y provoca errores silenciosos de lógica o <code>TypeError</code> al mezclar tipos sin darte cuenta.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. (Esta lección) Según el Zen de Python (PEP 20), ¿qué cualidad tiene prioridad cuando dos soluciones funcionan igual?</p>
          <label class="quiz-option" data-feedback="¡Correcto! La legibilidad y simplicidad siempre vencen al código críptico.">
            <input type="radio" name="q-m1-6-1" value="a" /> La que sea más legible, explícita y simple de mantener.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: menos caracteres no implica mejor diseño si nadie entiende el código.">
            <input type="radio" name="q-m1-6-1" value="b" /> La que quepa en una sola línea con nombres de una letra.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los comentarios no reemplazan nombres claros de variables.">
            <input type="radio" name="q-m1-6-1" value="c" /> La que tenga más líneas de comentarios aunque sus variables se llamen <code>a</code> y <code>b</code>.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso de M1-L5) Si renombras <code>a = 4500</code> a <code>precio_entrada = 4500</code>, ¿sigues necesitando un comentario que diga <code># precio de la entrada</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: repetir lo mismo que ya dice el nombre de la variable es redundante.">
            <input type="radio" name="q-m1-6-2" value="a" /> Sí, siempre hay que comentar cada asignación.
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Python no exige comentarios en variables.">
            <input type="radio" name="q-m1-6-2" value="b" /> Sí, de lo contrario Python lanza <code>SyntaxError</code>.
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Un buen nombre explícito reemplaza comentarios redundantes.">
            <input type="radio" name="q-m1-6-2" value="c" /> No: el nombre explícito ya se explica por sí mismo.
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. (Aplicación) ¿Cuál de estas refactorizaciones aplica mejor "explícito es mejor que implícito"?</p>
          <label class="quiz-option" data-feedback="Incorrecto: p y k no indican qué representa cada número ni su unidad.">
            <input type="radio" name="q-m1-6-3" value="a" /> <code>t = 800 + 5 * 250</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Cada componente del costo tiene un nombre claro y verificable.">
            <input type="radio" name="q-m1-6-3" value="b" /> <code>tarifa_base = 800</code>, <code>km_recorridos = 5</code>, <code>costo_km = 250</code>, <code>total_viaje = tarifa_base + km_recorridos * costo_km</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: imprimir el número fijo 2050 oculta por completo cómo se calculó.">
            <input type="radio" name="q-m1-6-3" value="c" /> <code>print(2050)</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <p>
        Aplica el Zen de Python refactorizando nombres y cálculos en estos dos ejercicios.
      </p>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-2-11"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m1-6-2"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>El Zen de Python (PEP 20) resume la filosofía de diseño del lenguaje en 19 aforismos.</li>
          <li>La legibilidad cuenta: el código se lee muchas más veces de las que se escribe.</li>
          <li>Explícito es mejor que implícito: elige nombres descriptivos en <code>snake_case</code>.</li>
          <li>Simple es mejor que complejo: divide cálculos largos en pasos claros y verificables.</li>
          <li>Separa cada concepto en su propia variable para evitar colisiones y facilitar la depuración.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> repasa todo el módulo en el <a href="#m1-resumen">Resumen del Módulo 1</a> y pon a prueba lo aprendido antes de avanzar a Listas (Módulo 2).
        </p>
      </section>
    `
  },
  {
    id: "m1-resumen",
    title: "Resumen del Módulo 1",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 1: Fundamentos de Python</h1>
      <p>
        Completaste el primer módulo técnico del libro. Ahora comprendes cómo el intérprete de Python lee y ejecuta un archivo <code>.py</code> de arriba hacia abajo, por qué las variables funcionan como etiquetas adhesivas sobre objetos en memoria y cómo trabajar con los tipos escalares esenciales (<code>str</code>, <code>int</code>, <code>float</code>, <code>bool</code> y <code>None</code>) escribiendo código claro y mantenible bajo PEP 8 y el Zen de Python.
      </p>

      <h2>Mapa de conceptos clave</h2>
      <ul>
        <li><strong>Intérprete y ejecución secuencial (L1):</strong> Python revisa primero la sintaxis completa del archivo antes de ejecutar la primera línea. <code>print()</code> envía salidas a pantalla, admite múltiples argumentos separados por coma, soporta <code>sep</code> y <code>end</code>, y evalúa operaciones numéricas como <code>+</code> antes de imprimir.</li>
        <li><strong>Variables como etiquetas (L2):</strong> todo dato es un objeto con identidad (<code>id()</code>), tipo (<code>type()</code>) y valor. Reasignar una etiqueta no altera otras variables que apuntaban al objeto original. Por convención PEP 8 usamos <code>snake_case</code> para variables y <code>MAYÚSCULAS</code> para constantes.</li>
        <li><strong>Cadenas inmutables y <em><span lang="en">f-strings</span></em> (L3):</strong> los métodos de texto (<code>.strip()</code>, <code>.lower()</code>, <code>.upper()</code>, <code>.title()</code>, <code>.removeprefix()</code>, <code>.split()</code>, <code>.join()</code>) siempre devuelven una cadena nueva. El rebanado <code>[inicio:fin:paso]</code> extrae tramos con <code>fin</code> exclusivo, y las <em><span lang="en">f-strings</span></em> (<code>f"...{valor:.2f}..."</code>) permiten insertar y dar formato a variables con claridad.</li>
        <li><strong>Números y conversiones explícitas (L4):</strong> distingue división decimal (<code>/</code>), división entera (<code>//</code>), módulo (<code>%</code>) y potencia (<code>**</code>). Recuerda la precisión binaria de los <code>float</code> (<code>0.1 + 0.2</code>) y convierte siempre texto numérico con <code>int()</code> o <code>float()</code> antes de sumar.</li>
        <li><strong>Comentarios y Zen de Python (L5–L6):</strong> usa <code>#</code> para explicar el <em>porqué</em> (reglas de negocio o decisiones), nunca para repetir el <em>qué</em> obvio. Prefiere código explícito, simple y dividido en pasos legibles frente a expresiones comprimidas difíciles de depurar.</li>
      </ul>

      <h2>Chuleta rápida de errores comunes del Módulo 1</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Error real de Python</th>
            <th scope="col">Causa habitual</th>
            <th scope="col">Cómo corregirlo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>SyntaxError</code></td>
            <td>Comilla o paréntesis sin cerrar, o nombre de variable inválido (<code>1_var</code>).</td>
            <td>Revisa la línea marcada y la anterior; cierra pares de comillas/paréntesis.</td>
          </tr>
          <tr>
            <td><code>NameError</code></td>
            <td>Variable o función mal escrita (<code>Print</code>, <code>mesage</code>) o usada antes de definirla.</td>
            <td>Compara el nombre letra por letra y respeta mayúsculas/minúsculas.</td>
          </tr>
          <tr>
            <td><code>TypeError</code></td>
            <td>Mezclar <code>str</code> e <code>int</code> con <code>+</code> o sobrescribir <code>print</code> con un valor.</td>
            <td>Usa <em><span lang="en">f-strings</span></em>, comas en <code>print()</code> o convierte con <code>int()</code>/<code>str()</code>.</td>
          </tr>
          <tr>
            <td><code>ValueError</code></td>
            <td>Llamar <code>int("3.14")</code> o <code>int("hola")</code> sobre texto no entero.</td>
            <td>Usa <code>float()</code> para decimales o valida el texto antes de convertir.</td>
          </tr>
          <tr>
            <td><code>ZeroDivisionError</code></td>
            <td>Dividir por cero con <code>/</code>, <code>//</code> o <code>%</code>.</td>
            <td>Asegúrate de que el divisor sea distinto de cero.</td>
          </tr>
        </tbody>
      </table>

      <h2>Autoevaluación del Módulo 1</h2>
      <div class="quiz-container" id="mod1-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué hace el intérprete al ejecutar <code>hello_world.py</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q1" value="a" /> Genera un archivo .exe independiente antes de correr.</label>
            <label class="quiz-option"><input type="radio" name="q1" value="b" /> Compila el código a <span lang="en">bytecode</span> y lo ejecuta en la Máquina Virtual de Python.</label>
            <label class="quiz-option"><input type="radio" name="q1" value="c" /> Ignora los errores de sintaxis hasta el final.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. ¿Cuál de estos nombres de variable es válido y sigue la convención de Python?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q2" value="a" /> <code>1_usuario</code></label>
            <label class="quiz-option"><input type="radio" name="q2" value="b" /> <code>nombre usuario</code></label>
            <label class="quiz-option"><input type="radio" name="q2" value="c" /> <code>nombre_usuario</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">3. ¿Qué indica un <code>NameError</code> en un <span lang="en">traceback</span>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q3" value="a" /> Que se usó una variable no definida o mal escrita.</label>
            <label class="quiz-option"><input type="radio" name="q3" value="b" /> Que falta cerrar un paréntesis.</label>
            <label class="quiz-option"><input type="radio" name="q3" value="c" /> Que se intentó dividir por cero.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Qué devuelve <code>"ada lovelace".title()</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q4" value="a" /> <code>"ADA LOVELACE"</code></label>
            <label class="quiz-option"><input type="radio" name="q4" value="b" /> <code>"Ada Lovelace"</code></label>
            <label class="quiz-option"><input type="radio" name="q4" value="c" /> <code>"ada lovelace"</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">5. ¿Qué método elimina espacios en blanco a ambos lados de una cadena?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q5" value="a" /> <code>lstrip()</code></label>
            <label class="quiz-option"><input type="radio" name="q5" value="b" /> <code>rstrip()</code></label>
            <label class="quiz-option"><input type="radio" name="q5" value="c" /> <code>strip()</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">6. ¿Qué representa la secuencia <code>\\n</code> dentro de un string?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q6" value="a" /> Un salto de línea.</label>
            <label class="quiz-option"><input type="radio" name="q6" value="b" /> Una tabulación.</label>
            <label class="quiz-option"><input type="radio" name="q6" value="c" /> Un comentario oculto.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Cuál es el resultado de <code>3 ** 2</code> en Python?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q7" value="a" /> <code>6</code></label>
            <label class="quiz-option"><input type="radio" name="q7" value="b" /> <code>9</code></label>
            <label class="quiz-option"><input type="radio" name="q7" value="c" /> <code>1.5</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">8. ¿Cómo evitas un <code>TypeError</code> al concatenar texto con un número usando <code>+</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q8" value="a" /> Usando <code>int()</code> sobre el texto.</label>
            <label class="quiz-option"><input type="radio" name="q8" value="b" /> Usando <code>//</code> en lugar de <code>+</code>.</label>
            <label class="quiz-option"><input type="radio" name="q8" value="c" /> Convirtiendo el número con <code>str()</code> (o usando <span lang="en">f-strings</span>).</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">9. ¿Qué debe explicar principalmente un buen comentario con <code>#</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q9" value="a" /> El "por qué" detrás del código, no lo obvio.</label>
            <label class="quiz-option"><input type="radio" name="q9" value="b" /> Traducir palabra por palabra cada variable.</label>
            <label class="quiz-option"><input type="radio" name="q9" value="c" /> Sustituir los nombres descriptivos de variables.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. ¿Qué instrucción muestra el Zen de Python?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q10" value="a" /> <code>print(zen)</code></label>
            <label class="quiz-option"><input type="radio" name="q10" value="b" /> <code>import this</code></label>
            <label class="quiz-option"><input type="radio" name="q10" value="c" /> <code>help("python")</code></label>
          </div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <p class="lesson-next">
        <strong>Siguiente módulo:</strong> avanza al <a href="#m2-leccion-1">Módulo 2 · Lección 1: ¿Qué es una lista?</a> para almacenar y manipular colecciones completas de datos.
      </p>
    `
  }
];
