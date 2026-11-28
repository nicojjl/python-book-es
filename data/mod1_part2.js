window.MOD1_PART2 = [
  {
    id: "m1-leccion-4",
    title: "Lección 4. Números",
    isSub: false,
    html: `
      <h1>Lección 4 — Números</h1>
      <p>
        Imagina que estás programando el carrito de una tienda online y un cliente compra dos artículos de <code>0.10</code> y <code>0.20</code> dólares. Si preguntas a Python si <code>0.1 + 0.2 == 0.3</code>, la respuesta que obtendrás te sorprenderá: <code>False</code>. ¿Por qué fallaría una suma tan elemental en un lenguaje usado por la NASA?
        Para dominar los números en Python necesitas entender cómo funcionan los enteros (<code>int</code>), los decimales de punto flotante (<code>float</code>), la precedencia de operadores, y los valores lógicos <code>bool</code> y <code>None</code>.
      </p>

      <h2>4.1 Enteros de precisión arbitraria y operadores aritméticos</h2>
      <p>
        En lenguajes como C, Java o Rust, un entero tiene un tamaño fijo en bits (por ejemplo 32 o 64 bits); si superas ese límite ocurre un <em>desbordamiento</em> (overflow) y el número se vuelve negativo o se rompe. En Python, los <code>int</code> tienen <strong>precisión arbitraria</strong>: crecen dinámicamente ocupando tanta memoria como necesiten, así que puedes calcular <code>2 ** 1000</code> sin overflow.
      </p>
      <p>
        Para hacer legibles los números grandes puedes usar guiones bajos como separadores (<code>14_000_000_000</code>). En cuanto a la división, Python distingue tres operadores esenciales: <code>/</code> (división real, siempre devuelve <code>float</code>), <code>//</code> (división entera hacia abajo) y <code>%</code> (módulo o resto).
      </p>

      <div class="code-playground" data-filename="enteros_operadores.py">
        <textarea class="code-editor" spellcheck="false">gigante = 2 ** 100
print("2^100 sin overflow:", gigante)

poblacion = 14_000_000_000
print("División real:", 7 / 2, "| Entera:", 7 // 2, "| Resto:", 7 % 2)
print("Precedencia:", 2 + 3 * 4 ** 2, "vs con paréntesis:", (2 + 3) * 4 ** 2)</textarea>
      </div>

      <p>
        Observa la última línea: Python sigue la precedencia matemática estándar (<strong>PEMDAS</strong>): primero paréntesis, luego potencias (<code>**</code>), después multiplicación/división/módulo (<code>*</code>, <code>/</code>, <code>//</code>, <code>%</code>) de izquierda a derecha, y al final sumas y restas (<code>+</code>, <code>-</code>). En <code>2 + 3 * 4 ** 2</code>, primero calcula <code>4 ** 2 = 16</code>, luego <code>3 * 16 = 48</code> y por último <code>2 + 48 = 50</code>.
      </p>
      <p>
        También es muy importante distinguir la división real (<code>/</code>) de la división entera (<code>//</code>) y el módulo (<code>%</code>). Aunque <code>8 / 2</code> sea exacto, Python devuelve <code>4.0</code> (un <code>float</code>) para mantener la coherencia de tipos. En cambio, <code>7 // 2</code> devuelve el entero <code>3</code> (redondeando siempre hacia abajo, incluso en negativos: <code>-7 // 2 == -4</code>) y <code>7 % 2</code> devuelve el resto <code>1</code>, herramienta fundamental para detectar múltiplos, números pares o ciclos de reloj.
      </p>

      <div class="interactive-widget" id="m1-div-lab">
        <div class="widget-title">Visualizador interactivo: <code>/</code> vs <code>//</code> vs <code>%</code></div>
        <div class="slice-sliders">
          <label>Dividendo: <strong id="m1-div-a-val">7</strong> <input type="range" id="m1-div-a" min="1" max="20" value="7" /></label>
          <label>Divisor: <strong id="m1-div-b-val">2</strong> <input type="range" id="m1-div-b" min="1" max="10" value="2" /></label>
        </div>
        <div class="div-groups" id="m1-div-groups"></div>
        <div class="div-cards" id="m1-div-cards"></div>
      </div>

      <h2>4.2 Decimales (<code>float</code>), IEEE 754 y cómo compararlos</h2>
      <p>
        Los números con punto decimal usan el estándar binario de 64 bits <strong>IEEE 754</strong>. Igual que en base 10 no puedes escribir <code>1/3</code> de forma finita (<code>0.3333...</code>), en base 2 fracciones simples como <code>0.1</code> o <code>0.2</code> son infinitas y sufren un minúsculo redondeo interno.
      </p>
      <p>
        Por eso <code>0.1 + 0.2</code> produce <code>0.30000000000000004</code>. Para comparar decimales en ciencia o ingeniería usa <code>math.isclose()</code>, y para dinero o contabilidad exacta usa el módulo estándar <code>decimal.Decimal</code> pasando cadenas de texto.
      </p>

      <div class="code-playground" data-filename="floats_y_decimal.py">
        <textarea class="code-editor" spellcheck="false">import math
from decimal import Decimal

print("Float directo:", 0.1 + 0.2, "| ¿== 0.3?", (0.1 + 0.2) == 0.3)
print("Con math.isclose:", math.isclose(0.1 + 0.2, 0.3))
print("Con Decimal exacto:", Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))</textarea>
      </div>

      <p>
        Fíjate en que en <code>Decimal("0.1")</code> pasamos una <strong>cadena</strong> y no el float <code>0.1</code>: si pasaras el float sin comillas, <code>Decimal</code> heredaría el error binario ya existente del float.
      </p>

      <div class="interactive-widget" id="m1-ieee-lab"></div>

      <h2>4.3 Error deliberado: <code>ZeroDivisionError</code> y conversiones</h2>
      <p>
        En matemáticas dividir por cero es indefinido; en Python detiene inmediatamente el programa lanzando <code>ZeroDivisionError</code>. Lo mismo ocurre al usar <code>// 0</code> o <code>% 0</code>:
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>division_cero.py (Traceback real)</span><span>ZeroDivisionError</span></div>
        <pre><code>Traceback (most recent call last):
  File "division_cero.py", line 2, in &lt;module&gt;
    promedio = total / cantidad
               ~~~~~~^~~~~~~~~~
ZeroDivisionError: division by zero</code></pre>
      </div>

      <p>
        Por otro lado, si intentas unir un número con una cadena usando <code>+</code> (<code>"Edad: " + 23</code>), Python lanza <code>TypeError</code> porque no sabe si quieres sumar matemáticamente o concatenar texto. Conviértelo explícitamente con <code>str(23)</code> o usa una f-string (<code>f"Edad: {23}"</code>), que llama a <code>str()</code> automáticamente entre bastidores. De forma inversa, cuando recibes un número como texto desde un formulario o archivo (<code>"42"</code>), puedes convertirlo a número real usando <code>int("42")</code> o <code>float("3.14")</code>.
      </p>

      <div class="code-playground" data-filename="conversiones_tipos.py">
        <textarea class="code-editor" spellcheck="false">edad = 23
print("¡Feliz " + str(edad) + " cumpleaños!")
print(f"¡Feliz {edad} cumpleaños!")</textarea>
      </div>

      <h2>4.4 Booleanos (<code>bool</code>) y ausencia de valor (<code>None</code>)</h2>
      <p>
        El tipo booleano (<code>bool</code>) solo admite dos valores escritos siempre con inicial mayúscula: <code>True</code> y <code>False</code>. Internamente en Python, cualquier expresión de comparación (como <code>10 &gt; 3</code> o <code>numero % 2 == 0</code>) evalúa a uno de estos dos valores lógicos.
      </p>
      <p>
        Por su parte, <code>None</code> es un objeto único (tipo <code>NoneType</code>) que representa la ausencia explícita de valor, muy distinto de <code>0</code> (que es un número válido) o de <code>""</code> (que es una cadena válida de longitud cero). Para comprobar si una variable vale <code>None</code> se recomienda usar siempre el operador de identidad <code>is None</code> en lugar de <code>== None</code>.
      </p>

      <div class="code-playground" data-filename="bool_y_none.py">
        <textarea class="code-editor" spellcheck="false">activo = True
descuento = None
print(activo, type(activo), "|", descuento, type(descuento))
print("¿descuento es None?", descuento is None)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Trampa común: nunca uses <code>==</code> con <code>float</code> en dinero</div>
        <p>
          Comparar precios con <code>total == 0.3</code> puede fallar silenciosamente por un bit de redondeo. Usa <code>Decimal("...")</code> para dinero o <code>math.isclose()</code> para física y gráficos.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Nota histórica: División en Python 2 vs. Python 3</div>
        <p>
          En Python 2, dividir dos enteros truncaba el resultado: <code>3 / 2</code> daba <code>1</code>. En <strong>Python 3</strong>, <code>/</code> siempre devuelve <code>float</code> (<code>1.5</code>) y <code>//</code> realiza la división entera (<code>1</code>).
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-2-8"></div>

      <div class="exercise-judge" data-exercise-id="ej-2-9"></div>

      <div class="exercise-judge" data-exercise-id="ej-suma-input"></div>
    `
  },
  {
    id: "m1-leccion-5",
    title: "Lección 5. Comentarios",
    isSub: false,
    html: `
      <h1>Lección 5 — Comentarios</h1>
      <p>
        Imagina que vuelves a abrir un archivo que escribiste hace seis meses y encuentras la línea <code>limite = limite * 1.19 + 450</code>. Sabes perfectamente <em>qué</em> hace Python ahí (multiplica por 1.19 y suma 450), pero no tienes ni idea de <strong>por qué</strong> existe ese <code>450</code> ni si puedes borrarlo sin romper la facturación de la empresa.
        ¿Cómo dejamos notas claras para nuestro "yo" del futuro y para nuestro equipo sin afectar la ejecución del programa? Para eso existen los <strong>comentarios</strong> y los <strong>docstrings</strong>.
      </p>

      <h2>5.1 Sintaxis de comentarios con <code>#</code> y qué ignora Python</h2>
      <p>
        Todo texto que aparezca después del símbolo almohadilla (<code>#</code>) hasta el final de esa línea es ignorado por el compilador de CPython durante la generación de bytecode. Puedes colocar comentarios en una línea propia o al final de una instrucción (<em>comentario en línea</em>, separado por al menos dos espacios según PEP 8).
      </p>

      <div class="code-playground" data-filename="comment.py">
        <textarea class="code-editor" spellcheck="false"># Saludar a todas las personas que leen este libro.
print("Hello Python people!")  # Comentario en línea tras dos espacios</textarea>
      </div>

      <p>
        Cuando Python lee la línea 1, descarta el comentario completo antes de construir el árbol sintáctico; ni siquiera ocupa memoria en el programa final. Ten en cuenta que si pones una almohadilla dentro de comillas (<code>"#oferta"</code>), forma parte del string y <strong>no</strong> es un comentario. De manera similar, si necesitas comentar temporalmente varias líneas mientras pruebas una alternativa, coloca un <code>#</code> al principio de cada línea (en la mayoría de editores puedes hacerlo de golpe pulsando <code>Ctrl + /</code>).
      </p>

      <h2>5.2 Comentarios de intención ("por qué") vs. comentarios que mienten</h2>
      <p>
        Un error frecuente de principiante es narrar en español lo que el código ya dice en inglés: <code>x = x + 1  # suma 1 a x</code>. Eso añade ruido visual y tiene un peligro oculto aún peor: cuando alguien cambia el código a <code>x = x + 2</code> y olvida actualizar el comentario, <strong>el comentario empieza a mentir</strong> y confunde a quien depura el fallo.
      </p>
      <p>
        La regla profesional es: <strong>el código explica el "cómo", el comentario explica el "por qué"</strong> (reglas de negocio, limitaciones externas, fórmulas o advertencias). Para tareas pendientes o bugs conocidos se usan etiquetas estándar como <code># TODO:</code> y <code># FIXME:</code>, que los editores modernos resaltan automáticamente.
      </p>

      <div class="code-playground" data-filename="buenos_comentarios.py">
        <textarea class="code-editor" spellcheck="false"># Tarifa fija de envío internacional según convenio 2026 (USD)
costo_envio = 15
# TODO: Permitir envío gratuito cuando el pedido supere los 100 USD
total = 80 + costo_envio
print("Total a pagar:", total)</textarea>
      </div>

      <p>
        En este ejemplo, el primer comentario documenta una decisión externa que no puede deducirse leyendo el número <code>15</code>, mientras que el comentario <code>TODO</code> deja una marca rastreable para futuras mejoras. De igual modo, cuando descubras un fallo temporal que aún no puedes resolver de raíz, escribe <code># FIXME: explicar qué falla y bajo qué condición</code> para que cualquier compañero pueda localizarlo buscando esa palabra clave en todo el repositorio.
      </p>
      <p>
        Además de explicar decisiones de negocio, los comentarios de intención resultan valiosos para advertir sobre efectos secundarios no evidentes, restricciones de rendimiento o por qué se eligió un algoritmo concreto frente a otro aparentemente más simple. Sin embargo, evita convertir un archivo en un diario personal: si necesitas tres párrafos para explicar qué hace un bloque de diez líneas, casi siempre es señal de que conviene dividir ese bloque en funciones con nombres claros.
      </p>

      <div class="interactive-widget" id="m1-comments-toggle"></div>

      <h2>5.3 Docstrings (<code>"""..."""</code>) y lectura con <code>help()</code></h2>
      <p>
        A diferencia de los comentarios <code>#</code> (que desaparecen al compilar), las <strong>cadenas de documentación</strong> o <strong>docstrings</strong> se escriben con comillas triples <code>"""..."""</code> como primera sentencia de un módulo, función o clase.
        Python las conserva en memoria dentro del atributo especial <code>__doc__</code> y las muestra automáticamente cuando alguien llama a <code>help(objeto)</code> o pasa el ratón por encima en su editor.
      </p>

      <div class="code-playground" data-filename="docstrings_help.py">
        <textarea class="code-editor" spellcheck="false">"""Módulo de utilidades financieras básicas."""

def aplicar_iva(monto, tasa=0.19):
    """Devuelve el monto final sumando el porcentaje de IVA indicado."""
    # Usamos round a 2 decimales para evitar residuos de coma flotante
    return round(monto * (1 + tasa), 2)

print("Con IVA:", aplicar_iva(100))
print("Docstring:", aplicar_iva.__doc__)
help(aplicar_iva)</textarea>
      </div>

      <p>
        Ejecuta el bloque y mira la salida de <code>help(aplicar_iva)</code>: Python formatea automáticamente la firma de la función junto con su docstring. Así es como se genera la documentación oficial de miles de librerías en el ecosistema Python.
      </p>
      <p>
        Fíjate en la diferencia de roles dentro de esa misma función: el docstring en la línea 4 describe el contrato público para quien vaya a <em>usar</em> <code>aplicar_iva()</code> (qué devuelve y qué parámetros acepta), mientras que el comentario <code>#</code> de la línea 5 está dirigido a quien vaya a <em>mantener</em> el código por dentro (por qué se aplicó <code>round()</code> en ese punto concreto). Combinar ambos niveles con equilibrio hace que cualquier proyecto escale sin volverse opaco.
      </p>

      <h2>5.4 Error deliberado: comentario sin <code>#</code></h2>
      <p>
        Si escribes una nota en español y olvidas poner <code>#</code> delante, Python intentará interpretarla como código válido y fallará con <code>SyntaxError</code>:
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>olvido_almohadilla.py (Traceback real)</span><span>SyntaxError</span></div>
        <pre><code>  File "olvido_almohadilla.py", line 1
    Esta linea explica el calculo
               ^^^^^^^
SyntaxError: invalid syntax</code></pre>
      </div>

      <div class="callout">
        <div class="callout-title">No uses cadenas multilínea <code>"""..."""</code> como comentarios sueltos</div>
        <p>
          Aunque Python ignora una cadena suelta en medio de una función, eso crea un objeto literal innecesario. Reserva <code>"""..."""</code> únicamente para docstrings al inicio de módulos, clases y funciones, y usa <code>#</code> para comentar bloques de código.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">El mejor comentario es el que no hace falta escribir</div>
        <p>
          Antes de añadir un comentario para aclarar una variable críptica como <code>d = 7  # días restantes</code>, renombra la variable a <code>dias_restantes = 7</code>. El código autoexplicativo nunca queda desactualizado.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-2-10"></div>
    `
  },
  {
    id: "m1-leccion-6",
    title: "Lección 6. El Zen de Python",
    isSub: false,
    html: `
      <h1>Lección 6 — El Zen de Python</h1>
      <p>
        Dos programas pueden producir exactamente la misma salida en pantalla y, sin embargo, uno ser un placer de leer y mantener mientras el otro es una pesadilla frágil llena de trampas. ¿Qué criterio usan los programadores experimentados de Python cuando existen varias formas de resolver un mismo problema?
        Tim Peters condensó la filosofía de diseño del lenguaje en <strong>19 aforismos</strong> conocidos como <em>El Zen de Python</em>. Lejos de ser un poema decorativo, cada principio es una guía práctica diaria incluida dentro del propio intérprete.
      </p>

      <h2>6.1 Descubrir el módulo oculto <code>this</code></h2>
      <p>
        Puedes leer el texto original en inglés en cualquier instalación de Python ejecutando <code>import this</code>. Pruébalo aquí mismo:
      </p>

      <div class="code-playground" data-filename="zen.py">
        <textarea class="code-editor" spellcheck="false">import this</textarea>
      </div>

      <p>
        Al importar <code>this</code>, el módulo imprime los 19 aforismos completos en la salida estándar. A continuación agrupamos todos ellos en <strong>cuatro categorías prácticas</strong> para que entiendas cómo aplicarlos en código real desde el primer día.
      </p>

      <h2>6.2 Legibilidad y claridad (Aforismos 1, 2, 6, 7 y 13)</h2>
      <p>
        Estos cinco principios recuerdan que <strong>el código se lee muchas más veces de las que se escribe</strong>:
      </p>
      <ul>
        <li><strong>1. Bello es mejor que feo:</strong> cuida el formato y los espacios en blanco alrededor de operadores.</li>
        <li><strong>2. Explícito es mejor que implícito:</strong> deja claro qué entra y qué sale sin magia oculta.</li>
        <li><strong>6. Espaciado es mejor que denso:</strong> separa bloques lógicos con líneas en blanco.</li>
        <li><strong>7. La legibilidad cuenta:</strong> elige nombres descriptivos (<code>dias_entrega</code> en vez de <code>d</code>).</li>
        <li><strong>13. Debería haber una —y preferiblemente solo una— manera obvia de hacerlo:</strong> usa modismos estándar como f-strings.</li>
      </ul>

      <div class="code-playground" data-filename="zen_legibilidad.py">
        <textarea class="code-editor" spellcheck="false"># ❌ Código denso y críptico
p=100;t=0.19;print("T:"+str(p+p*t))

# ✅ Pythónico: bello, espaciado y explícito
precio = 100
tasa_iva = 0.19
total = precio * (1 + tasa_iva)
print(f"Total: {total:.2f}")</textarea>
      </div>

      <p>
        Fíjate en cómo la segunda versión separa cada idea, usa nombres con significado real y aprovecha una f-string para formatear la salida con dos decimales sin concatenaciones forzadas. Cuando otro desarrollador —o tú mismo dentro de tres meses— abra ese archivo, entenderá en medio segundo qué representa cada número sin tener que descifrar abreviaturas crípticas como <code>p</code> o <code>t</code>.
      </p>

      <h2>6.3 Simplicidad y estructura plana (Aforismos 3, 4, 5, 17 y 18)</h2>
      <p>
        Cuando un problema crece, estos aforismos te ayudan a mantener el control sin sobreingeniería:
      </p>
      <ul>
        <li><strong>3. Simple es mejor que complejo:</strong> no inventes tres capas si una función directa resuelve el problema.</li>
        <li><strong>4. Complejo es mejor que complicado:</strong> si el dominio es complejo, divídelo en piezas limpias en lugar de un enredo.</li>
        <li><strong>5. Plano es mejor que anidado:</strong> evita cuatro niveles de sangría uno dentro de otro.</li>
        <li><strong>17 y 18. Si la implementación es difícil de explicar, es mala idea; si es fácil de explicar, puede que sea buena idea.</strong></li>
      </ul>

      <div class="code-playground" data-filename="zen_simplicidad.py">
        <textarea class="code-editor" spellcheck="false"># ❌ Anidado innecesario
def puede_entrar_anidado(edad, entrada):
    if edad >= 18:
        if entrada:
            return True
    return False

# ✅ Plano, simple y fácil de explicar
def puede_entrar(edad, entrada):
    return edad >= 18 and entrada

print(puede_entrar(20, True), puede_entrar(16, True))</textarea>
      </div>

      <p>
        Reducir el anidamiento hace que puedas entender la condición de un solo vistazo y reduce la probabilidad de olvidar un caso en alguna rama intermedia.
      </p>

      <h2>6.4 Manejo de errores y ambigüedad (Aforismos 10, 11 y 12)</h2>
      <p>
        Python prefiere fallar ruidosamente antes que propagar datos corruptos en silencio:
      </p>
      <ul>
        <li><strong>10. Los errores nunca deberían pasar silenciosamente:</strong> deja que las excepciones avisen cuando algo falla.</li>
        <li><strong>11. A menos que se silencien explícitamente:</strong> solo ignora un error si lo capturas de forma consciente.</li>
        <li><strong>12. Ante la ambigüedad, rechaza la tentación de adivinar:</strong> por eso <code>"5" + 3</code> lanza <code>TypeError</code> en lugar de adivinar si querías <code>8</code> o <code>"53"</code>.</li>
      </ul>

      <div class="code-block">
        <div class="code-block-header"><span>ambiguedad.py (Traceback real)</span><span>TypeError</span></div>
        <pre><code>Traceback (most recent call last):
  File "ambiguedad.py", line 1, in &lt;module&gt;
    print("5" + 3)
          ~~~~^~~
TypeError: can only concatenate str (not "int") to str</code></pre>
      </div>

      <h2>6.5 Diseño práctico y espacios de nombres (Aforismos 8, 9, 14, 15, 16 y 19)</h2>
      <p>
        El último grupo equilibra pragmatismo y arquitectura:
      </p>
      <ul>
        <li><strong>8 y 9. Los casos especiales no rompen las reglas, aunque lo práctico le gana a lo puro:</strong> sigue las convenciones sin volverte dogmático.</li>
        <li><strong>14, 15 y 16. Aunque esa manera obvia cueste al principio (guiño a Guido van Rossum), ahora es mejor que nunca — aunque nunca es mejor que *ahora mismo*:</strong> empieza a construir hoy, pero piensa un minuto antes de teclear sin rumbo.</li>
        <li><strong>19. Los espacios de nombres son una gran idea — ¡hagamos más de eso!:</strong> organiza funciones en módulos (como <code>math.pi</code>) para evitar colisiones de nombres.</li>
      </ul>

      <div class="code-playground" data-filename="zen_namespaces.py">
        <textarea class="code-editor" spellcheck="false">import math

pi = "texto local"
print("Mi variable:", pi)
print("Constante en espacio de nombres math:", math.pi)</textarea>
      </div>

      <p>
        Gracias a los espacios de nombres, nuestra variable local <code>pi</code> convive sin conflicto alguno con <code>math.pi</code>. Cada módulo actúa como una habitación separada donde sus nombres no chocan con los de tu archivo principal, permitiéndote combinar decenas de librerías externas en un mismo proyecto con total seguridad.
      </p>
      <p>
        Si miras hacia atrás, los 19 aforismos del Zen forman una brújula coherente: escribe código claro antes que ingenioso, haz explícitas las conversiones y los errores, mantén las estructuras planas y organiza tus herramientas en espacios de nombres limpios. Aplicar estas ideas desde tus primeros scripts te ahorrará horas de depuración en los módulos siguientes.
      </p>

      <div class="callout">
        <div class="callout-title">Aplica el Zen con criterio, no como dogma</div>
        <p>
          Si una regla teórica vuelve tu código más difícil de leer que la alternativa directa, recuerda el aforismo 9: <em>lo práctico le gana a lo puro</em>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Usa los espacios de nombres a tu favor</div>
        <p>
          Prefiere <code>import math</code> y luego <code>math.sqrt(16)</code> antes que volcar todo con <code>from math import *</code>. Así siempre sabes de dónde viene cada función.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-2-11"></div>
    `
  },
  {
    id: "m1-resumen",
    title: "Resumen del Módulo 1",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 1</h1>
      <p>
        En este primer módulo sentaste las bases para escribir y entender programas sólidos en Python:
      </p>
      <ul>
        <li><strong>Ejecución:</strong> cómo CPython compila un archivo <code>.py</code> a bytecode (<code>.pyc</code> / <code>__pycache__</code>) y lo ejecuta en la PVM, más modo script vs. REPL.</li>
        <li><strong>Variables:</strong> modelo de objetos (<code>id()</code>, <code>type()</code>, valor), referencias compartidas, palabras reservadas (<code>keyword.kwlist</code>), <code>snake_case</code> y lectura de <code>NameError</code>.</li>
        <li><strong>Strings:</strong> inmutabilidad, slicing con paso (<code>[::-1]</code>), <code>split()</code>/<code>join()</code>, formato numérico en f-strings, escapes y raw strings <code>r"..."</code>.</li>
        <li><strong>Números y lógica básica:</strong> enteros de precisión arbitraria, <code>/</code>, <code>//</code>, <code>%</code>, IEEE 754 (<code>math.isclose</code> y <code>Decimal</code>), precedencia, <code>ZeroDivisionError</code>, <code>bool</code> y <code>None</code>.</li>
        <li><strong>Comentarios y docstrings:</strong> comentarios de intención ("por qué"), <code>TODO</code>/<code>FIXME</code>, docstrings e inspección con <code>help()</code>.</li>
        <li><strong>Zen de Python:</strong> los 19 aforismos organizados en legibilidad, simplicidad, errores y diseño.</li>
      </ul>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod1-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué hace el intérprete al ejecutar <code>hello_world.py</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="q1" value="a" /> Genera un archivo .exe independiente antes de correr.</label>
            <label class="quiz-option"><input type="radio" name="q1" value="b" /> Compila el código a bytecode y lo ejecuta en la Máquina Virtual de Python.</label>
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
