window.MOD1_PART2 = [
  {
    id: "m1-leccion-4",
    title: "Lección 4. Números",
    isSub: false,
    html: `
      <h1>Lección 4 — Números</h1>
      <p>
        En programación los números aparecen por todas partes: puntajes en videojuegos, precios, coordenadas
        o cálculos científicos. Python distingue principalmente entre enteros (<code>int</code>) y números
        con punto decimal (<code>float</code>).
      </p>

      <h2>4.1 Enteros (<code>int</code>) y operadores</h2>
      <p>
        Además de sumar (<code>+</code>), restar (<code>-</code>), multiplicar (<code>*</code>) y dividir
        (<code>/</code>), Python ofrece división entera (<code>//</code>), módulo o resto (<code>%</code>),
        potencias (<code>**</code>) y operadores compuestos (<code>+=</code>, <code>-=</code>). También
        puedes escribir guiones bajos para hacer legibles números grandes (<code>1_000_000</code>) y usar
        <code>abs()</code> o <code>round()</code>.
      </p>

      <div class="code-playground" data-filename="integers.py">
        <textarea class="code-editor" spellcheck="false">print("Suma y potencia:", 2 + 3, 3 ** 2)
print("Orden operaciones:", 2 + 3 * 4, (2 + 3) * 4)
print("División normal vs entera:", 7 / 2, 7 // 2)

# Módulo (%) para saber si un número es par o impar
numero = 14
print(f"¿{numero} es par?", numero % 2 == 0)

# Guiones bajos y operadores compuestos
universo_edad = 14_000_000_000
puntos = 10
puntos += 5
puntos -= 3
print("Edad:", universo_edad, "| Puntos:", puntos)
print("abs(-7):", abs(-7), "| round(3.14159, 2):", round(3.14159, 2))</textarea>
      </div>

      <h2>4.2 Decimales (<code>float</code>)</h2>
      <p>
        Cualquier número con punto decimal es un <code>float</code>. Al operar con ellos, a veces notarás
        una cantidad inesperada de decimales debido a cómo las computadoras representan fracciones en binario:
      </p>

      <div class="code-playground" data-filename="floats.py">
        <textarea class="code-editor" spellcheck="false">print(0.1 + 0.1)
print(0.1 + 0.2)
print(3 * 0.1)
print("Redondeado:", round(0.1 + 0.2, 2))</textarea>
      </div>

      <h2>4.3 Evitar errores de tipo con <code>str()</code></h2>
      <p>
        Si intentas concatenar un número directamente con una cadena usando <code>+</code>, Python no sabe si
        quieres sumar o unir texto, y lanza un <code>TypeError</code>:
      </p>

      <div class="code-playground" data-filename="birthday.py">
        <textarea class="code-editor" spellcheck="false">age = 23

# Con str()
message = "¡Feliz " + str(age) + " cumpleaños!"
print(message)

# Con f-string (aún más limpio)
print(f"¡Feliz {age} cumpleaños!")</textarea>
      </div>

      <h2>4.4 Booleanos (<code>True</code>/<code>False</code>) y <code>None</code></h2>
      <p>
        Python incluye el tipo booleano (<code>bool</code>) con solo dos valores posibles: <code>True</code> y
        <code>False</code> (siempre con la primera letra en mayúscula). Por su parte, <code>None</code>
        representa la ausencia explícita de valor.
      </p>

      <div class="code-playground" data-filename="booleanos_y_none.py">
        <textarea class="code-editor" spellcheck="false">esta_activo = True
tiene_permiso = False
resultado = None

print(esta_activo, type(esta_activo))
print(resultado, type(resultado))</textarea>
      </div>

      <h2>4.5 Enteros en Python 2 (nota histórica)</h2>
      <div class="callout">
        <div class="callout-title">Nota histórica: División en Python 2 vs. Python 3</div>
        <p>
          En Python 2, dividir dos enteros truncaba el resultado descartando los decimales: <code>3 / 2</code>
          daba <code>1</code> en lugar de <code>1.5</code>. En <strong>Python 3</strong>, <code>/</code> siempre
          devuelve un <code>float</code> (<code>3 / 2 == 1.5</code>), mientras que <code>//</code> realiza
          la división entera (<code>3 // 2 == 1</code>).
        </p>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-8: El número ocho</div>
        <p>
          Escribe operaciones de suma, resta, multiplicación y división que den como resultado el número
          <code>8</code>.
        </p>
        <div class="code-playground" data-filename="ejercicio_2_8.py">
          <textarea class="code-editor" spellcheck="false">print(5 + 3)
print(10 - 2)
print(4 * 2)
print(16 // 2)</textarea>
        </div>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-9: Número favorito</div>
        <p>
          Guarda tu número favorito en una variable. Luego, usando esa variable, crea un mensaje que revele
          cuál es tu número favorito e imprímelo.
        </p>
        <div class="code-playground" data-filename="ejercicio_2_9.py">
          <textarea class="code-editor" spellcheck="false">favorite_number = 7
print(f"Mi número favorito es el {favorite_number}.")</textarea>
        </div>
      </div>
    `
  },
  {
    id: "m1-leccion-5",
    title: "Lección 5. Comentarios",
    isSub: false,
    html: `
      <h1>Lección 5 — Comentarios</h1>
      <p>
        Los <strong>comentarios</strong> te permiten escribir notas dentro de tus programas para explicar qué
        hace una sección de código o por qué se tomó una decisión. El intérprete de Python los ignora por completo.
      </p>

      <h2>5.1 Cómo escribir comentarios (<code>#</code>)</h2>
      <p>
        En Python, todo lo que aparezca después del símbolo almohadilla (<code>#</code>) en una línea se
        considera un comentario:
      </p>

      <div class="code-playground" data-filename="comment.py">
        <textarea class="code-editor" spellcheck="false"># Saludar a todas las personas que leen este libro.
print("Hello Python people!")</textarea>
      </div>

      <h2>5.2 Qué tipo de comentarios escribir</h2>
      <p>
        La regla de oro es: <strong>explica el "por qué", no lo obvio</strong>. Tu código ya muestra
        <em>qué</em> está haciendo; un buen comentario aclara la intención o las restricciones detrás de esa línea.
      </p>

      <div class="code-playground" data-filename="buenos_comentarios.py">
        <textarea class="code-editor" spellcheck="false"># ❌ Comentario innecesario (repite lo evidente)
price = 100  # Asigna 100 a price

# ✅ Comentario útil (explica el motivo del valor)
# Tarifa base sin IVA según la tabla vigente de 2026
base_price = 100
print("Precio base:", base_price)</textarea>
      </div>

      <h2>5.3 Docstrings (<code>"""..."""</code>) frente a comentarios <code>#</code></h2>
      <p>
        Mientras que <code>#</code> se usa para notas breves junto a líneas concretas, los
        <strong>docstrings</strong> (cadenas de documentación entre comillas triples <code>"""..."""</code>
        colocadas al inicio de un archivo, función o clase) describen qué hace esa pieza y qué parámetros
        recibe. Python los guarda en el atributo especial <code>__doc__</code>.
      </p>

      <div class="code-playground" data-filename="docstrings_vs_comentarios.py">
        <textarea class="code-editor" spellcheck="false">"""Módulo de ejemplo para calcular descuentos."""

def aplicar_descuento(precio, porcentaje):
    """Devuelve el precio final tras aplicar un porcentaje de descuento."""
    # Convertimos el porcentaje entero (ej. 15) a factor decimal
    return precio * (1 - porcentaje / 100)

print(aplicar_descuento(100, 15))
print("Docstring:", aplicar_descuento.__doc__)</textarea>
      </div>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-10: Agregar comentarios a mis programas</div>
        <p>
          Elige dos de los programas que escribiste en ejercicios anteriores y agrégales al menos un comentario
          útil a cada uno (por ejemplo, tu nombre, la fecha y una breve descripción de lo que resuelve).
        </p>
        <div class="code-playground" data-filename="ejercicio_2_10.py">
          <textarea class="code-editor" spellcheck="false"># Autor: Estudiante | Fecha: 2026
# Calcula el total de una compra aplicando IVA del 19%
subtotal = 1000
total = subtotal * 1.19
print(f"Total con IVA: {total}")</textarea>
        </div>
      </div>
    `
  },
  {
    id: "m1-leccion-6",
    title: "Lección 6. El Zen de Python",
    isSub: false,
    html: `
      <h1>Lección 6 — El Zen de Python</h1>
      <p>
        La comunidad de Python valora profundamente la claridad y la simplicidad. Tim Peters resumió esta
        filosofía en <strong>19 aforismos</strong> conocidos como <em>El Zen de Python</em>, incluidos en el
        propio lenguaje mediante la instrucción <code>import this</code>. Pruébalo aquí mismo:
      </p>

      <div class="code-playground" data-filename="zen.py">
        <textarea class="code-editor" spellcheck="false">import this</textarea>
      </div>

      <ol>
        <li>
          <strong>Bello es mejor que feo.</strong><br />
          Prefiere código limpio y bien espaciado antes que líneas apretadas.
          <div class="code-block"><pre><code>total = price + tax   # ✅ legible
total=price+tax       # ❌ apretado</code></pre></div>
        </li>
        <li>
          <strong>Explícito es mejor que implícito.</strong><br />
          Deja claro qué datos entran y qué ocurre en cada paso.
          <div class="code-block"><pre><code>is_active = True  # ✅ claro y directo</code></pre></div>
        </li>
        <li>
          <strong>Simple es mejor que complejo.</strong><br />
          Si una solución sencilla funciona bien, no la compliques sin necesidad.
          <div class="code-block"><pre><code>print(sum([1, 2, 3]))  # ✅ directo</code></pre></div>
        </li>
        <li>
          <strong>Complejo es mejor que complicado.</strong><br />
          Cuando un problema es naturalmente complejo, organízalo en partes claras en lugar de crear un enredo.
          <div class="code-block"><pre><code>subtotal = price * quantity
total = subtotal * 1.19</code></pre></div>
        </li>
        <li>
          <strong>Plano es mejor que anidado.</strong><br />
          Evita anidar demasiados niveles de bloques uno dentro de otro.
          <div class="code-block"><pre><code>if not user_logged_in:
    print("Inicia sesión primero")</code></pre></div>
        </li>
        <li>
          <strong>Espaciado es mejor que denso.</strong><br />
          Usa líneas en blanco y espacios para separar ideas distintas.
          <div class="code-block"><pre><code>name = "Ada"
age = 36

print(f"{name}: {age}")</code></pre></div>
        </li>
        <li>
          <strong>La legibilidad cuenta.</strong><br />
          El código se lee muchas más veces de las que se escribe.
          <div class="code-block"><pre><code>days_until_deadline = 7  # mucho mejor que d = 7</code></pre></div>
        </li>
        <li>
          <strong>Los casos especiales no son tan especiales como para romper las reglas.</strong><br />
          Mantén convenciones uniformes en todo el proyecto.
          <div class="code-block"><pre><code>user_id = 10
order_id = 20  # mismo estilo snake_case</code></pre></div>
        </li>
        <li>
          <strong>Aunque lo práctico le gana a lo puro.</strong><br />
          La claridad práctica importa más que seguir una regla rígida sin sentido.
          <div class="code-block"><pre><code>print(f"Total: {10 + 5}")  # directo y práctico</code></pre></div>
        </li>
        <li>
          <strong>Los errores nunca deberían pasar silenciosamente.</strong><br />
          Es mejor ver un fallo a tiempo que ocultarlo y arrastrar datos corruptos.
          <div class="code-block"><pre><code># Si falta una variable, Python avisa con NameError</code></pre></div>
        </li>
        <li>
          <strong>A menos que se silencien explícitamente.</strong><br />
          Si decides ignorar un caso esperado, hazlo de forma consciente y visible.
          <div class="code-block"><pre><code># Solo ignorar cuando está justificado y documentado</code></pre></div>
        </li>
        <li>
          <strong>Ante la ambigüedad, rechaza la tentación de adivinar.</strong><br />
          Python evita conversiones mágicas ocultas (como sumar <code>"5" + 3</code>).
          <div class="code-block"><pre><code>print(int("5") + 3)  # ✅ explícito</code></pre></div>
        </li>
        <li>
          <strong>Debería haber una —y preferiblemente solo una— manera obvia de hacerlo.</strong><br />
          Favorece modismos estándar del lenguaje como las f-strings.
          <div class="code-block"><pre><code>greeting = f"Hola, {name}"</code></pre></div>
        </li>
        <li>
          <strong>Aunque esa manera puede no ser obvia al principio a menos que seas holandés.</strong><br />
          Guiño humorístico a Guido van Rossum (creador de Python): algunas ideas toman práctica al inicio.
          <div class="code-block"><pre><code>name = "ada".title()  # método integrado elegante</code></pre></div>
        </li>
        <li>
          <strong>Ahora es mejor que nunca.</strong><br />
          Empieza a construir y probar sin esperar a que todo sea perfecto.
          <div class="code-block"><pre><code>print("Primer prototipo funcionando")</code></pre></div>
        </li>
        <li>
          <strong>Aunque nunca es a menudo mejor que *ahora mismo*.</strong><br />
          Tómate un momento para pensar antes de escribir código apresurado.
          <div class="code-block"><pre><code># Diseñar el nombre de las variables antes de programar</code></pre></div>
        </li>
        <li>
          <strong>Si la implementación es difícil de explicar, es una mala idea.</strong><br />
          Si no puedes resumir en una frase qué hace un bloque, simplifícalo.
          <div class="code-block"><pre><code>average = (a + b) / 2</code></pre></div>
        </li>
        <li>
          <strong>Si la implementación es fácil de explicar, puede que sea una buena idea.</strong><br />
          La sencillez al explicar suele reflejar un buen diseño.
          <div class="code-block"><pre><code>clean_name = raw_name.strip().title()</code></pre></div>
        </li>
        <li>
          <strong>Los espacios de nombres son una gran idea — ¡hagamos más de eso!</strong><br />
          Agrupar nombres por módulos o contextos evita colisiones entre variables.
          <div class="code-block"><pre><code>import math
print(math.pi)  # vive dentro del espacio de nombres math</code></pre></div>
        </li>
      </ol>

      <div class="exercise-box">
        <div class="exercise-title">Ejercicio 2-11: El Zen de Python</div>
        <p>
          Ejecuta <code>import this</code>, lee los 19 principios completos y escribe como comentario cuáles 2 o 3
          te parecen más útiles y por qué.
        </p>
        <div class="code-playground" data-filename="ejercicio_2_11.py">
          <textarea class="code-editor" spellcheck="false">import this

# Mis principios favoritos:
# 1. "La legibilidad cuenta." porque...
</textarea>
        </div>
      </div>
    `
  },
  {
    id: "m1-resumen",
    title: "Resumen del Módulo 1",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 1</h1>
      <p>
        En este primer módulo sentaste las bases para escribir y entender programas sencillos en Python:
      </p>
      <ul>
        <li><strong>Ejecución:</strong> cómo el intérprete lee un archivo <code>.py</code>, lo traduce a bytecode y lo ejecuta línea por línea.</li>
        <li><strong>Variables:</strong> reglas de nombrado (<code>snake_case</code>), tipado dinámico/fuerte con <code>type()</code>, constantes, asignación múltiple y lectura de <code>NameError</code> en tracebacks.</li>
        <li><strong>Strings:</strong> métodos <code>title()</code>, <code>upper()</code>, <code>lower()</code>, f-strings, <code>\\t</code>, <code>\\n</code>, limpieza (<code>strip()</code>, <code>removeprefix()</code>, <code>replace()</code>), <code>len()</code>, slicing e inmutabilidad.</li>
        <li><strong>Números y lógica básica:</strong> <code>int</code>, <code>float</code>, <code>//</code>, <code>%</code>, <code>**</code>, operadores compuestos, <code>str()</code>, booleanos (<code>True</code>/<code>False</code>), <code>None</code> y diferencia histórica con Python 2.</li>
        <li><strong>Comentarios y docstrings:</strong> uso de <code>#</code> para explicar el <em>por qué</em> y <code>"""..."""</code> para documentar módulos o funciones.</li>
        <li><strong>Zen de Python:</strong> los 19 principios de diseño que guían el estilo idiomático del lenguaje.</li>
      </ul>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod1-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué hace el intérprete al ejecutar <code>hello_world.py</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q1" value="a" /> Genera un archivo .exe independiente antes de correr.</label>
            <label class="quiz-option"><input type="radio" name="q1" value="b" /> Lee el código, lo traduce a bytecode y lo ejecuta línea por línea.</label>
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
          <div class="quiz-question-title">3. ¿Qué indica un <code>NameError</code> en un traceback?</div>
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
            <label class="quiz-option"><input type="radio" name="q8" value="c" /> Convirtiendo el número con <code>str()</code> (o usando f-strings).</label>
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
    `
  }
];
