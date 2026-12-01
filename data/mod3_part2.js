window.MOD3_PART2 = [
  {
    id: "m3-leccion-4",
    title: "Lección 4. Trabajar con una parte de una lista (slices)",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 3 · Lección 4: Trabajar con una parte de una lista (<em>slices</em>)</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m3-leccion-3">M3-L3 (range)</a> y <a href="#m2-leccion-1">M2-L1 (Índices)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Extraer porciones de una lista usando <code>lista[inicio:fin]</code> y omitir extremos (<code>[:3]</code>, <code>[2:]</code>, <code>[-2:]</code>).</li>
            <li>Usar el tercer parámetro de paso (<code>[::-1]</code>, <code>[::2]</code>) para saltar elementos o invertir sin mutar.</li>
            <li>Recorrer únicamente un segmento de una lista dentro de un bucle <code>for</code>.</li>
            <li>Crear una copia independiente básica con <code>lista[:]</code> sin alterar la lista original.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Imagina que tienes la tabla ordenada de un campeonato escolar con cincuenta participantes, pero en la portada solo quieres mostrar el podio con los tres primeros lugares. Extraer posiciones una por una es lento y frágil. Con la <strong>segmentación</strong> (<em><span lang="en">slicing</span></em>) recortas porciones exactas de cualquier lista en una sola expresión y sin modificar los datos originales.
      </p>

      <h2>1. El semi-intervalo <code>[inicio:fin)</code>, extremos omitidos y paso</h2>
      <p>
        Igual que <code>range(inicio, fin)</code>, un <em>slice</em> <code>lista[inicio:fin]</code> incluye el índice <code>inicio</code> y se detiene justo antes de <code>fin</code>. Si omites <code>inicio</code> (<code>lista[:3]</code>), Python arranca en <code>0</code>; si omites <code>fin</code> (<code>lista[2:]</code>), llega hasta el final. Un tercer valor opcional (<code>[inicio:fin:paso]</code>) controla el salto: con paso <code>-1</code> (<code>lista[::-1]</code>) obtienes una nueva lista invertida.
      </p>
      <p>
        Además, recuerda una propiedad valiosa que adelantamos en el Módulo 2: mientras <code>lista[99]</code> lanza <code>IndexError: list index out of range</code>, un slice fuera de rango como <code>lista[2:99]</code> o <code>lista[99:120]</code> nunca falla; simplemente se ajusta al tamaño disponible y devuelve <code>[]</code> si no hay elementos.
      </p>

      <div class="code-playground" data-filename="slices_podio.py">
        <textarea class="code-editor" spellcheck="false">corredores = ["Camila", "Matías", "Sofía", "Diego", "Valentina"]

print("Podio ([:3]):", corredores[:3])
print("Desde el 3.º ([2:]):", corredores[2:])
print("Últimos 2 ([-2:]):", corredores[-2:])
print("Invertida ([::-1]):", corredores[::-1])</textarea>
      </div>

      <p>
        Cada slice crea una <strong>lista nueva</strong> en memoria con las referencias seleccionadas, de modo que la lista <code>corredores</code> original mantiene sus cinco nombres en el mismo orden de partida. En la línea 3, <code>corredores[:3]</code> toma los índices <code>0</code>, <code>1</code> y <code>2</code>; en la línea 4, <code>corredores[2:]</code> arranca en el tercer puesto (índice <code>2</code>) y llega hasta el final sin importar cuántos corredores se agreguen después.</p>
      <p>
        Las líneas 5 y 6 muestran cómo los índices negativos y el paso se combinan en expresiones muy expresivas: <code>corredores[-2:]</code> extrae siempre los dos últimos elementos aunque el tamaño de la lista cambie, y <code>corredores[::-1]</code> recorre la lista de atrás hacia adelante devolviendo una copia invertida sin mutar el original (a diferencia de <code>corredores.reverse()</code>, que sí alteraba la lista original y devolvía <code>None</code>).
      </p>
      <p>
        Recuerda además que la fórmula del largo de un segmento con paso 1 es muy sencilla: <code>lista[inicio:fin]</code> siempre entrega a lo sumo <code>fin - inicio</code> elementos. Por ejemplo, <code>corredores[1:4]</code> devuelve exactamente <code>4 - 1 = 3</code> elementos (índices <code>1</code>, <code>2</code> y <code>3</code>). Practica moviendo los deslizadores del visualizador de abajo para ver qué casillas se iluminan en cada combinación.
      </p>

      <div class="interactive-widget" id="m3-slice-lab">
        <div class="widget-title">Visualizador interactivo de <span lang="en">slicing</span> en listas</div>
        <div class="slice-sliders">
          <label>inicio: <strong id="m3-sl-s-val">1</strong> <input type="range" id="m3-sl-s" min="0" max="5" value="1" /></label>
          <label>fin: <strong id="m3-sl-e-val">4</strong> <input type="range" id="m3-sl-e" min="0" max="5" value="4" /></label>
        </div>
        <div class="list-visualizer" id="m3-slice-cells"></div>
        <div class="demo-code-line" id="m3-slice-code"></div>
      </div>

      <h2>2. Recorrer un segmento dentro de un bucle <code>for</code></h2>
      <p>
        Puedes colocar un slice directamente en la cabecera de un bucle <code>for</code> para procesar solo una ventana de la lista (por ejemplo, los tres primeros puestos de un torneo, las últimas cinco ventas del día o la primera mitad de una semana laboral) sin crear variables intermedias innecesarias. Al evaluar <code>for corredor in corredores[:3]:</code>, Python construye primero la sublista de tres elementos y luego el bucle itera únicamente sobre ese recorte, evitando recorrer el resto de la colección. Este patrón mantiene tu código compacto y expresivo, y además funciona sin lanzar errores incluso si la lista tiene menos de tres elementos.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m3-4-a">En <code>bucle_podio.py</code>, la lista tiene 5 corredores y el bucle recorre <code>corredores[:3]</code>. ¿Qué nombres se imprimirán y cuál quedará fuera?</label>
          <textarea id="pred-m3-4-a" class="predict-input" rows="2" placeholder="Anota los nombres que aparecerán en pantalla..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> se imprimen Camila, Matías y Sofía (índices 0, 1 y 2); Diego y Valentina no entran al bucle.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="bucle_podio.py">
        <textarea class="code-editor" spellcheck="false">corredores = ["camila", "matías", "sofía", "diego", "valentina"]
print("Podio oficial:")
for corredor in corredores[:3]:
    print(f"- {corredor.title()}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia <code>corredores[:3]</code> por <code>corredores[-2:]</code> en <code>bucle_podio.py</code> y ejecuta de nuevo. Comprueba que ahora el bucle recorre únicamente los dos últimos puestos de la lista. Después intenta también con <code>corredores[::2]</code> para tomar puestos alternos (primero, tercero y quinto) y observa cómo el tercer parámetro de paso funciona igual que en <code>range()</code>.
        </p>
      </div>

      <h2>3. Copiar una lista con <code>[:]</code> sin compartir cambios</h2>
      <p>
        Cuando escribes <code>b = a</code> con listas, ambas etiquetas apuntan exactamente a la misma lista en memoria: no se crea ningún contenedor nuevo, así que cualquier <code>b.append(...)</code> o <code>b.pop()</code> también modifica a <code>a</code> sin previo aviso. En cambio, un slice completo <code>b = a[:]</code> reserva una lista nueva independiente y copia las referencias de los elementos actuales para que puedas experimentar o agregar productos en una lista dejando intacta la original. Usa la demo interactiva de abajo para alternar entre asignación directa y copia con <code>[:]</code> y ver en vivo cómo reaccionan ambas cajas al pulsar <code>append</code>.
      </p>
      <p>
        Si quieres profundizar en cómo funcionan las referencias en memoria, el operador <code>is</code> frente a <code>==</code> y la diferencia entre copia superficial y copia profunda (<code>deepcopy</code>), tienes una lección completa dedicada a ello en el <a href="#m5-leccion-4">Módulo 5 · Lección 4</a>.
      </p>

      <div class="code-playground" data-filename="copia_con_slice.py">
        <textarea class="code-editor" spellcheck="false">lista_base = ["pan", "queso", "palta"]
copia_feria = lista_base[:]

lista_base.append("tomate")
copia_feria.append("huevo")
print("Base:", lista_base)
print("Copia independiente:", copia_feria)</textarea>
      </div>

      <div class="interactive-widget" id="m3-copy-demo">
        <div class="widget-title">Demo interactiva: asignación directa (<code>=</code>) vs. copia real (<code>[:]</code>)</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-mod" data-copy-mode="alias">Probar nueva = original</button>
          <button type="button" class="code-btn btn-viz-copy" data-copy-mode="slice">Probar nueva = original[:]</button>
          <button type="button" class="code-btn btn-viz-add" id="m3-copy-append">nueva.append("helado")</button>
        </div>
        <div class="demo-code-line" id="m3-copy-code"></div>
        <div class="sort-row-label">Lista <code>original</code>:</div>
        <div class="list-visualizer" id="m3-copy-orig"></div>
        <div class="sort-row-label">Lista <code>nueva</code>:</div>
        <div class="list-visualizer" id="m3-copy-new"></div>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: invertir con límites al revés (<code>lista[1:4:-1]</code>)</div>
        <p>
          Con paso negativo (<code>-1</code>), <code>inicio</code> debe ser mayor que <code>fin</code> (por ejemplo <code>lista[4:1:-1]</code>). Escribir <code>lista[1:4:-1]</code> devuelve <code>[]</code> en silencio porque intenta avanzar de 1 a 4 retrocediendo.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: creer que <code>copia = original</code> duplica la lista</div>
        <p>
          Sin los corchetes <code>[:]</code> (o <code>.copy()</code>), ambas variables apuntan al mismo objeto y cualquier <code>append()</code> o <code>pop()</code> en una altera a la otra.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m3-l4">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. (Esta lección) Dada <code>letras = ["a", "b", "c", "d", "e"]</code>, ¿qué devuelve <code>letras[1:4]</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: el índice 4 no se incluye porque el slice es semi-abierto [1:4)."><input type="radio" name="qm3l4_1" value="a" /> <code>["b", "c", "d", "e"]</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Toma los índices 1, 2 y 3 ('b', 'c', 'd') y se detiene antes del 4."><input type="radio" name="qm3l4_1" value="b" /> <code>["b", "c", "d"]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: el índice 0 ('a') queda fuera porque el inicio es 1."><input type="radio" name="qm3l4_1" value="c" /> <code>["a", "b", "c"]</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">2. (Repaso M2) ¿Qué ocurre si pides <code>letras[10]</code> frente a <code>letras[10:20]</code> en una lista de 5 elementos?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: un slice fuera de rango nunca lanza IndexError."><input type="radio" name="qm3l4_2" value="a" /> Ambos lanzan <code>IndexError: list index out of range</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: letras[10] sí lanza IndexError porque pide un único elemento inexistente."><input type="radio" name="qm3l4_2" value="b" /> Ambos devuelven <code>[]</code> sin error.</label>
            <label class="quiz-option" data-feedback="¡Correcto! El índice directo falla con IndexError, mientras el slice devuelve [] de forma segura."><input type="radio" name="qm3l4_2" value="c" /> <code>letras[10]</code> lanza <code>IndexError</code> y <code>letras[10:20]</code> devuelve <code>[]</code>.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">3. (Aplicación) Si haces <code>a = [1, 2]; b = a[:]; b.append(3)</code>, ¿qué contiene <code>a</code> al final?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! a[:] creó una lista independiente, así que modificar b no cambia a."><input type="radio" name="qm3l4_3" value="a" /> <code>[1, 2]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: eso solo ocurriría si hubieras escrito b = a sin [:]."><input type="radio" name="qm3l4_3" value="b" /> <code>[1, 2, 3]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: a[:] devuelve una lista nueva con los mismos elementos, nunca vacía."><input type="radio" name="qm3l4_3" value="c" /> <code>[]</code></label>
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
        <li><code>lista[inicio:fin]</code> crea una nueva lista desde <code>inicio</code> hasta <code>fin - 1</code>.</li>
        <li>Omitir extremos (<code>[:3]</code>, <code>[2:]</code>, <code>[-2:]</code>) facilita leer comienzos y finales.</li>
        <li><code>lista[::-1]</code> devuelve una copia invertida sin alterar la lista original.</li>
        <li>Un slice nunca lanza <code>IndexError</code>; recorta los extremos al tamaño real.</li>
        <li><code>copia = original[:]</code> crea una copia independiente para modificarla sin afectar el original.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m3-leccion-5">Lección 5 (Tuplas)</a> conocerás colecciones ordenadas e inmutables ideales para coordenadas, tarifas fijas y registros que no deben cambiar.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-4-10"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-11"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-12"></div>
    `
  },
  {
    id: "m3-leccion-5",
    title: "Lección 5. Tuplas",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 3 · Lección 5: Tuplas</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m3-leccion-1">M3-L1 (Bucle for)</a> y <a href="#m2-leccion-2">M2-L2 (Mutabilidad)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Crear tuplas inmutables (<code>tuple</code>), incluida la sintaxis con coma final para tuplas de un elemento <code>(5,)</code>.</li>
            <li>Desempaquetar una tupla en variables descriptivas (<code>ancho, alto = dims</code>) y recorrerla con <code>for</code>.</li>
            <li>Distinguir entre intentar mutar una tupla (<code>TypeError</code>) y reasignar la variable a una tupla nueva.</li>
            <li>Decidir cuándo conviene una tupla frente a una lista en un programa real.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        No todos los datos de un programa deben cambiar sobre la marcha: las coordenadas GPS de Valparaíso, el tamaño fijo de una boleta impresa o los precios de un menú del día no deberían sufrir un <code>.append()</code> por descuido. Para proteger colecciones fijas, Python ofrece la <strong>tupla</strong> (<code>tuple</code>): ordenada como una lista, pero <strong>inmutable</strong>.
      </p>

      <h2>1. Crear tuplas y la trampa de un solo elemento <code>(5,)</code></h2>
      <p>
        Una tupla se escribe normalmente con paréntesis y comas: <code>tarifas = (800, 1200)</code>. Puedes indexarla (<code>tarifas[0]</code>), medirla con <code>len()</code> y recorrerla con <code>for</code> igual que una lista. Sin embargo, para crear una tupla de <strong>un solo elemento</strong> es obligatoria la coma final: <code>(5,)</code> es una <code>tuple</code>, mientras que <code>(5)</code> son simples paréntesis matemáticos alrededor del entero <code>5</code>.
      </p>

      <div class="code-playground" data-filename="tuplas_basico.py">
        <textarea class="code-editor" spellcheck="false">coordenada_valpo = (-33.0472, -71.6127)
print("Latitud:", coordenada_valpo[0], "| Longitud:", coordenada_valpo[1])

no_es_tupla = (5)
si_es_tupla = (5,)
print("Tipo de (5):", type(no_es_tupla))
print("Tipo de (5,):", type(si_es_tupla))</textarea>
      </div>

      <p>
        Observa la salida de las dos últimas líneas: es la coma —no los paréntesis— lo que le indica a Python que construya una tupla. Cuando escribes <code>(5)</code>, los paréntesis actúan igual que en aritmética (<code>(2 + 3) * 4</code>) y el resultado sigue siendo <code>&lt;class 'int'&gt;</code>; al agregar la coma final en <code>(5,)</code>, Python crea una <code>&lt;class 'tuple'&gt;</code> de longitud 1. Incluso puedes definir una tupla sin paréntesis escribiendo <code>par = 10, 20</code>, aunque los paréntesis hacen el código mucho más legible.</p>
      <p>
        ¿Por qué existen las tuplas si ya tenemos listas? Primero, por <strong>seguridad de diseño</strong>: una tupla comunica a cualquier persona que lea tu código (y al propio intérprete) que ese conjunto de valores representa un registro fijo que no debe alterarse durante la ejecución. Segundo, por <strong>eficiencia</strong>: al no necesitar espacio extra para crecer con <code>append()</code>, una tupla ocupa menos memoria que una lista equivalente. Tercero, porque más adelante verás que las tuplas de valores inmutables pueden servir como claves de diccionarios (algo prohibido para las listas).
      </p>

      <h2>2. Desempaquetado y por qué mutar lanza <code>TypeError</code></h2>
      <p>
        En lugar de recordar qué significa <code>registro[0]</code> y <code>registro[1]</code>, Python permite <strong>desempaquetar</strong> una tupla directamente en variables con nombre en una sola línea: <code>producto, precio = ("palta", 3800)</code>. Esa misma técnica funciona dentro de un bucle <code>for</code> cuando tienes una lista de tuplas del mismo tamaño, como una boleta con pares <code>(producto, precio)</code> o un registro de coordenadas <code>(latitud, longitud)</code>. Eso sí, la cantidad de variables a la izquierda debe coincidir exactamente con el largo de cada tupla; si sobran valores, Python 3.12 lanza <code>ValueError: too many values to unpack</code>, y si faltan, lanza <code>ValueError: not enough values to unpack</code>.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m3-5-a">En <code>desempaquetar_tupla.py</code>, cada elemento de <code>boleta</code> es una tupla <code>(producto, precio)</code>. ¿Qué hará <code>for producto, precio in boleta:</code> en cada vuelta?</label>
          <textarea id="pred-m3-5-a" class="predict-input" rows="2" placeholder="Describe qué valores toman producto y precio en cada vuelta..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> en cada vuelta desempaqueta automáticamente el par en <code>producto</code> y <code>precio</code>, permitiendo imprimir y sumar sin usar índices numéricos.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="desempaquetar_tupla.py">
        <textarea class="code-editor" spellcheck="false">boleta = [("pan", 1400), ("queso", 2600), ("palta", 3200)]
total = 0

for producto, precio in boleta:
    total += precio
    print(f"{producto.title()}: \${precio}")

print(f"Total boleta: \${total}")</textarea>
      </div>

      <p>
        Si intentas modificar una posición de una tupla ya creada, Python 3.12 bloquea el cambio con el error real <code>TypeError: 'tuple' object does not support item assignment</code>. Tampoco existen métodos mutadores como <code>.append()</code>, <code>.remove()</code>, <code>.pop()</code> ni <code>.sort()</code> sobre una tupla (si necesitas una vista ordenada de sus elementos, siempre puedes usar la función integrada <code>sorted(tupla)</code>, que devuelve una nueva lista ordenada sin tocar la tupla original). Prueba el error real en este editor y luego compáralo en el candado interactivo:
      </p>

      <div class="code-playground" data-filename="error_mutar_tupla.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">dimensiones = (200, 50)
dimensiones[0] = 250</textarea>
      </div>

      <div class="interactive-widget" id="m3-tuple-lock">
        <div class="widget-title">Candado de Tupla vs. Lista</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" id="m3-tl-mode-list">Modo Lista [200, 50]</button>
          <button type="button" class="code-btn btn-viz-copy" id="m3-tl-mode-tuple">Modo Tupla (200, 50)</button>
          <button type="button" class="code-btn btn-viz-mod" id="m3-tl-mutate">Intentar dims[0] = 250</button>
          <button type="button" class="code-btn" id="m3-tl-reassign">Reasignar dims = (250, 50)</button>
        </div>
        <div class="demo-code-line" id="m3-tl-code"></div>
        <div class="list-visualizer" id="m3-tl-cells"></div>
        <div id="m3-tl-msg" style="font-size:0.88rem;margin-top:6px;"></div>
      </div>

      <h2>3. Mutar (prohibido) frente a reasignar la variable (permitido)</h2>
      <p>
        Que la tupla en memoria sea inmutable no significa que la variable quede congelada para siempre. Recuerda la distinción clave entre <em>mutar un objeto</em> (cambiar una casilla interna, prohibido en tuplas, strings y números) y <em>reasignar un nombre</em> (despegar la etiqueta de la variable y apuntarla a una tupla completamente nueva). Cuando actualizas el menú del día completo, reasignas la variable a otra tupla y Python libera automáticamente la anterior si nadie más la usa:
      </p>

      <div class="code-playground" data-filename="reasignar_tupla.py">
        <textarea class="code-editor" spellcheck="false">menu = ("cazuela", "humita", "empanada")
print("Menú lunes:", menu)

menu = ("cazuela", "pastel de choclo", "empanada")
print("Menú martes:", menu)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En <code>reasignar_tupla.py</code>, imprime <code>len(menu)</code> después de reasignar y agrega un bucle <code>for plato in menu:</code> para listar el menú del martes uno debajo del otro. Prueba también desempaquetar la tupla en tres variables (<code>plato1, plato2, plato3 = menu</code>) e imprimirlas en una sola <span lang="en">f-string</span> para comprobar lo limpio que resulta leer registros fijos sin índices numéricos.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: olvidar la coma en una tupla de 1 elemento</div>
        <p>
          Escribir <code>tarifa = (850)</code> guarda un <code>int</code>, no una tupla. Si necesitas una tupla de un único dato, escribe siempre <code>tarifa = (850,)</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: dejar una coma accidental al final de un string</div>
        <p>
          El descuido inverso también ocurre: escribir <code>ciudad = "Valparaíso",</code> crea la tupla <code>('Valparaíso',)</code> en vez de un string, lo que después provoca errores al llamar métodos de texto como <code>.upper()</code>.
        </p>
      </div>

      <h2>4. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m3-l5">
        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">1. (Esta lección) ¿Cuál de las siguientes expresiones crea realmente una tupla de un elemento?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: sin coma, (42) se evalúa simplemente como el entero 42."><input type="radio" name="qm3l5_1" value="a" /> <code>(42)</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: los corchetes crean una lista, no una tupla."><input type="radio" name="qm3l5_1" value="b" /> <code>[42,]</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! La coma final le indica a Python que construya una tuple de un elemento."><input type="radio" name="qm3l5_1" value="c" /> <code>(42,)</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M2) Si una colección necesita crecer con <code>append()</code> y quitar elementos con <code>pop()</code>, ¿qué estructura debes elegir?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! Las listas son mutables y ofrecen append(), pop(), insert() y remove()."><input type="radio" name="qm3l5_2" value="a" /> Una lista (<code>list</code>).</label>
            <label class="quiz-option" data-feedback="Incorrecto: las tuplas son inmutables y no tienen append() ni pop()."><input type="radio" name="qm3l5_2" value="b" /> Una tupla (<code>tuple</code>).</label>
            <label class="quiz-option" data-feedback="Incorrecto: los strings son inmutables y solo guardan texto."><input type="radio" name="qm3l5_2" value="c" /> Un string (<code>str</code>).</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">3. (Aplicación) Ejecutas <code>t = (10, 20)</code> y luego <code>t[0] = 99</code>. ¿Qué mensaje exacto entrega Python 3.12?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: el índice 0 sí existe; el problema es que la tupla no permite reasignar casillas."><input type="radio" name="qm3l5_3" value="a" /> <code>IndexError: tuple index out of range</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Las tuplas bloquean la asignación por índice con TypeError: 'tuple' object does not support item assignment."><input type="radio" name="qm3l5_3" value="b" /> <code>TypeError: 'tuple' object does not support item assignment</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: es un TypeError de ejecución, no un error de sintaxis."><input type="radio" name="qm3l5_3" value="c" /> <code>SyntaxError</code></label>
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
        <li>Una tupla (<code>tuple</code>) es una secuencia ordenada e inmutable escrita con paréntesis <code>(...)</code>.</li>
        <li>Para tuplas de un elemento la coma es obligatoria: <code>(5,)</code>.</li>
        <li>Desempaquetar (<code>a, b = tupla</code>) vuelve el código mucho más legible que usar <code>[0]</code> y <code>[1]</code>.</li>
        <li>Intentar mutar una casilla lanza <code>TypeError: 'tuple' object does not support item assignment</code>.</li>
        <li>Puedes reasignar la variable a una tupla nueva cuando necesites actualizar el conjunto completo sin romper la inmutabilidad del objeto previo. Si una tupla guarda una lista adentro, recuerda que la lista interna sigue siendo mutable.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> en la <a href="#m3-leccion-6">Lección 6 (Dar estilo a tu código con PEP 8)</a> aprenderás las reglas oficiales de legibilidad que usan los equipos profesionales de Python.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-4-13"></div>
      <div class="exercise-judge" data-exercise-id="ej-m3-5-2"></div>
    `
  },
  {
    id: "m3-leccion-6",
    title: "Lección 6. Dar estilo a tu código (PEP 8)",
    isSub: false,
    v: 2,
    html: `
      <h1>Módulo 3 · Lección 6: Dar estilo a tu código (PEP 8)</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20–25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m3-leccion-2">M3-L2 (Indentación)</a> y <a href="#m1-leccion-6">M1-L6 (Zen de Python)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Aplicar las reglas esenciales de PEP 8: 4 espacios por nivel, nombres en <code>snake_case</code> y líneas cortas (≤ 79 caracteres).</li>
            <li>Espaciar correctamente operadores binarios, comas y llamadas a función para facilitar la lectura.</li>
            <li>Refactorizar un script desordenado a código limpio sin alterar su salida.</li>
            <li>Reconocer el rol de herramientas modernas como <code>ruff</code> y <code>black</code> en proyectos reales.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Un programa se lee diez veces más de lo que se escribe: en un mes volverás a abrir tu propio archivo para corregir un bug, o un compañero tendrá que revisarlo. Si cada persona inventara su propia sangría y abreviaturas crípticas, leer código ajeno sería agotador. Por eso existe <strong>PEP 8</strong>, la guía oficial de estilo de Python.
      </p>

      <h2>1. Cuatro pilares de PEP 8: sangría, nombres, espacios y largo de línea</h2>
      <p>
        PEP 8 resume acuerdos sencillos que cualquier desarrollador de Python reconoce de inmediato: usa siempre <strong>4 espacios</strong> por nivel de indentación, nombra variables en <code>snake_case</code> descriptivo, mantén las líneas por debajo de <strong>79 caracteres</strong> (o 88 en equipos que usan <code>black</code>) y deja un espacio a cada lado de operadores como <code>=</code>, <code>+</code> o <code>/</code>, y un espacio después de cada coma.
      </p>

      <div class="code-playground" data-filename="estilo_desordenado.py">
        <textarea class="code-editor" spellcheck="false">L=["valpo","vina","quilpue"]
for X in L:
  m=f"Servicio hacia {X.title()} confirmado para el turno de hoy."
  print(m)</textarea>
      </div>

      <p>
        Aunque <code>estilo_desordenado.py</code> corre sin errores y produce el resultado esperado, acumula cuatro malos hábitos que encarecen el mantenimiento: usa nombres crípticos de una sola letra en mayúscula (<code>L</code>, <code>X</code>, <code>m</code>) en lugar de sustantivos claros en <code>snake_case</code>, pega los signos <code>=</code> y las comas sin aire visual, indenta con 2 espacios en vez del estándar de 4 y omite líneas en blanco entre bloques lógicos. Cuando un archivo crece de cuatro líneas a cuatrocientas, esa falta de orden convierte cualquier corrección pequeña en una búsqueda agotadora. Observa en la versión refactorizada cómo envolver cadenas largas entre paréntesis permite dividir una frase en dos líneas limpias sin superar los 79 caracteres ni agregar barras invertidas frágiles.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m3-6-a">Compara <code>estilo_desordenado.py</code> con <code>estilo_pep8.py</code> de abajo. ¿Cambiará en algo la salida impresa al refactorizar siguiendo PEP 8?</label>
          <textarea id="pred-m3-6-a" class="predict-input" rows="2" placeholder="Anota si la salida cambia o permanece idéntica..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> la salida es idéntica carácter por carácter, pero ahora el código se entiende en un segundo y respeta la regla de 4 espacios y líneas cortas.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="estilo_pep8.py">
        <textarea class="code-editor" spellcheck="false">destinos = ["valpo", "vina", "quilpue"]

for destino in destinos:
    mensaje = (
        f"Servicio hacia {destino.title()} confirmado "
        "para el turno de hoy."
    )
    print(mensaje)</textarea>
      </div>

      <h2>2. Espacios permitidos, prohibidos y formato en proyectos reales</h2>
      <p>
        PEP 8 pide exactamente un espacio a cada lado de operadores binarios y asignaciones (<code>total = 0</code>, <code>promedio = total / cantidad</code>), pero <strong>prohíbe</strong> espacios pegados por dentro de paréntesis, corchetes o antes de una coma: escribe siempre <code>print(notas[0], total)</code>, nunca <code>print( notas[ 0 ] , total )</code>. Además, al pasar argumentos con nombre dentro de una llamada a función —como <code>sorted(precios, reverse=True)</code> o <code>print(a, b, sep=", ")</code>—, no se ponen espacios alrededor del signo <code>=</code> para distinguir visualmente un parámetro de una asignación de variable.
      </p>
      <p>
        En equipos profesionales, herramientas automáticas como <strong><code>ruff</code></strong> y <strong><code>black</code></strong> revisan y formatean el código al guardar para que las revisiones se centren en la lógica y nunca en discusiones de espacios. <code>black</code> impone un formato uniforme (con líneas de hasta 88 caracteres) y <code>ruff</code> combina linting ultrarrápido y formateo para detectar variables sin usar, sangrías inconsistentes o malos hábitos en milisegundos.</p>
      <p>
        Adoptar PEP 8 desde tus primeros scripts trae un beneficio inmediato: cuando buscas ayuda, lees documentación oficial o comparas cambios en Git, el código tiene siempre la misma silueta visual. Separar con una línea en blanco la definición de datos, el bloque de procesamiento y la salida final permite escanear un archivo entero en pocos segundos y localizar bugs mucho más rápido. Recuerda también la regla de oro del propio PEP 8: cuando mantienes un archivo antiguo de un equipo, la coherencia interna con ese proyecto vale más que aplicar reglas parciales en dos líneas sueltas.
      </p>

      <div class="code-playground" data-filename="reporte_limpio.py">
        <textarea class="code-editor" spellcheck="false">notas_curso = [5.8, 6.4, 5.2, 6.7, 6.1]

total_notas = sum(notas_curso)
promedio = total_notas / len(notas_curso)

print(f"Cantidad de notas: {len(notas_curso)}")
print(f"Promedio final: {promedio:.1f}")</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega una nota más a <code>notas_curso</code> en <code>reporte_limpio.py</code> e imprime también <code>max(notas_curso)</code> y <code>min(notas_curso)</code> manteniendo 4 espacios, nombres en <code>snake_case</code> y una línea en blanco antes de la salida. Cuando termines, prueba el mini juego interactivo de abajo para entrenar el ojo y detectar violaciones de PEP 8 en menos de tres segundos.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: mezclar tabs y espacios al editar código ajeno</div>
        <p>
          Si copias código con tabulaciones y escribes líneas nuevas con espacios, Python 3 detiene la ejecución con <code>TabError: inconsistent use of tabs and spaces in indentation</code>. Convierte siempre la sangría a 4 espacios.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: poner espacios en argumentos con nombre</div>
        <p>
          Escribe <code>sorted(precios, reverse=True)</code> sin espacios alrededor de <code>=</code> dentro de la llamada, y reserva <code>x = 10</code> con espacios para asignaciones de variables.
        </p>
      </div>

      <div class="interactive-widget" id="m3-pep8-game">
        <div class="widget-title">Mini juego: ¿Cuál versión sigue PEP 8?</div>
        <div class="div-cards">
          <div class="div-card">
            <strong>Versión A</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>Nombres=["ana","luis"]
for N in Nombres:
  print(N)</code></pre>
          </div>
          <div class="div-card">
            <strong>Versión B</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>nombres = ["ana", "luis"]

for nombre in nombres:
    print(nombre)</code></pre>
          </div>
        </div>
        <div class="demo-controls" style="margin-top: 10px;">
          <button type="button" class="code-btn" data-pep="a">Elegir Versión A</button>
          <button type="button" class="code-btn btn-viz-add" data-pep="b">Elegir Versión B</button>
        </div>
        <div id="m3-pep8-feedback" style="font-size: 0.9rem;"></div>
      </div>

      <h2>3. Comprueba lo que aprendiste</h2>
      <div class="quiz-container" id="quiz-m3-l6">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. (Esta lección) ¿Cuál de estas líneas respeta PEP 8?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: sobran espacios dentro de paréntesis y antes de la coma."><input type="radio" name="qm3l6_1" value="a" /> <code>print( total , promedio )</code></label>
            <label class="quiz-option" data-feedback="¡Correcto! Sin espacios pegados por dentro de paréntesis y con un espacio después de la coma."><input type="radio" name="qm3l6_1" value="b" /> <code>print(total, promedio)</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: falta el espacio después de la coma."><input type="radio" name="qm3l6_1" value="c" /> <code>print(total,promedio)</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M2) ¿Qué forma de llamar a <code>sorted()</code> en orden descendente sigue PEP 8?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! Los argumentos con nombre dentro de una llamada van sin espacios alrededor del =."><input type="radio" name="qm3l6_2" value="a" /> <code>sorted(precios, reverse=True)</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: PEP 8 evita espacios alrededor de = en parámetros con nombre."><input type="radio" name="qm3l6_2" value="b" /> <code>sorted(precios, reverse = True)</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: falta espacio tras la coma y sobran espacios dentro de paréntesis."><input type="radio" name="qm3l6_2" value="c" /> <code>sorted( precios,reverse=True )</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. (Aplicación) ¿Cuántos espacios por nivel de indentación y qué límite clásico de ancho recomienda PEP 8?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: 2 espacios no es el estándar de Python."><input type="radio" name="qm3l6_3" value="a" /> 2 espacios y 120 caracteres.</label>
            <label class="quiz-option" data-feedback="Incorrecto: 8 espacios consume demasiado ancho horizontal."><input type="radio" name="qm3l6_3" value="b" /> 8 espacios y 60 caracteres.</label>
            <label class="quiz-option" data-feedback="¡Correcto! PEP 8 recomienda 4 espacios por nivel y un máximo clásico de 79 caracteres por línea."><input type="radio" name="qm3l6_3" value="c" /> 4 espacios y 79 caracteres.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>4. Resumen en 5 líneas y qué sigue</h2>
      <ul>
        <li>PEP 8 es la guía oficial de estilo para que cualquier persona lea tu Python sin fricción.</li>
        <li>Usa 4 espacios por nivel de indentación y nunca mezcles tabs con espacios (evita <code>TabError</code>).</li>
        <li>Nombra variables en <code>snake_case</code> descriptivo y limita las líneas a 79 caracteres.</li>
        <li>Deja espacios alrededor de operadores (<code>x = a + b</code>), pero no dentro de paréntesis ni en <code>reverse=True</code>.</li>
        <li>En equipos reales, <code>ruff</code> y <code>black</code> automatizan este formato al guardar para que cada revisión de código se enfoque en la lógica, la claridad y los casos borde en lugar de discutir espacios.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> repasa todo el módulo en el <a href="#m3-resumen">Resumen del Módulo 3</a> y luego pon en práctica M0–M3 juntos en el <a href="#m3-proyecto-1">Proyecto Integrador 1 (Mini-libreta semanal de gastos)</a>.
      </p>

      <div class="exercise-judge" data-exercise-id="ej-4-14"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-15"></div>
    `
  },
  {
    id: "m3-resumen",
    title: "Resumen del Módulo 3",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 3 — Bucles, Rangos y Tuplas</h1>
      <p>
        En este módulo diste un salto fundamental: dejaste de repetir instrucciones una por una y aprendiste a automatizar recorridos completos con bucles <code>for</code>. Dominaste cómo distinguir errores sintácticos de indentación (<code>IndentationError</code>, <code>SyntaxError: expected ':'</code>, <code>TabError</code>) de los errores lógicos silenciosos que ocurren al dejar una línea dentro o fuera del bloque equivocado.
      </p>
      <p>
        También aprendiste a generar secuencias numéricas eficientes con <code>range(inicio, fin, paso)</code>, calcular métricas al instante con <code>min()</code>, <code>max()</code> y <code>sum()</code>, recortar subconjuntos y copias independientes con <em><span lang="en">slicing</span></em> (<code>[:3]</code>, <code>[-2:]</code>, <code>[:]</code>), proteger datos fijos mediante tuplas inmutables (<code>(a, b)</code> y <code>(5,)</code>) y presentar todo tu código siguiendo el estándar profesional <strong>PEP 8</strong>.
      </p>
      <p>
        Antes de pasar a las decisiones con <code>if</code> en el Módulo 4, cierra esta primera etapa resolviendo el <a href="#m3-proyecto-1">Proyecto Integrador 1: Mini-libreta semanal de gastos</a>, donde combinarás variables, <span lang="en">f-strings</span>, listas, bucles <code>for</code>, <code>range()</code>, slices y tuplas en un caso real sin conceptos nuevos.
      </p>

      <h2>Insignias del Módulo 3</h2>
      <div class="badge-grid" id="m3-badges">
        <div class="mod-badge" data-badge="rey-bucle">
          <div class="mod-badge-title">👑 Rey del bucle</div>
          <div class="mod-badge-desc">Completa las Lecciones 1 y 2 del Módulo 3.</div>
        </div>
        <div class="mod-badge" data-badge="maestro-range">
          <div class="mod-badge-title">🔢 Maestro de range</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 3.</div>
        </div>
        <div class="mod-badge" data-badge="cortador">
          <div class="mod-badge-title">✂️ Cortador de listas</div>
          <div class="mod-badge-desc">Completa la Lección 4 del Módulo 3.</div>
        </div>
        <div class="mod-badge" data-badge="inmutable">
          <div class="mod-badge-title">🔒 Inmutable</div>
          <div class="mod-badge-desc">Resuelve el Ejercicio 4-13 (Tuplas).</div>
        </div>
        <div class="mod-badge" data-badge="codigo-limpio">
          <div class="mod-badge-title">✨ Código limpio</div>
          <div class="mod-badge-desc">Resuelve los Ejercicios 4-14 y 4-15 (PEP 8).</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 3</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m3-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m3-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th scope="col">Herramienta</th><th scope="col">Sintaxis</th><th scope="col">Uso principal</th></tr>
        </thead>
        <tbody>
          <tr><td>Bucle <code>for</code></td><td><code>for x in lista:</code></td><td>Recorrer cada elemento uno por uno.</td></tr>
          <tr><td><code>range()</code></td><td><code>range(1, 6)</code> / <code>range(2, 11, 2)</code></td><td>Secuencias numéricas (límite superior excluido).</td></tr>
          <tr><td>Estadísticas</td><td><code>min(l)</code>, <code>max(l)</code>, <code>sum(l)</code></td><td>Mínimo, máximo y suma de una lista numérica.</td></tr>
          <tr><td>Slices</td><td><code>lista[1:4]</code>, <code>lista[:3]</code>, <code>lista[-3:]</code></td><td>Extraer segmentos de una lista sin <code>IndexError</code>.</td></tr>
          <tr><td>Copia independiente</td><td><code>copia = original[:]</code></td><td>Crear una lista nueva (no alias compartido).</td></tr>
          <tr><td>Tuplas</td><td><code>dims = (200, 50)</code>, <code>(3,)</code></td><td>Colecciones ordenadas e inmutables con paréntesis.</td></tr>
          <tr><td>Desempaquetado</td><td><code>prod, precio = item</code></td><td>Asignar cada posición de una tupla a su variable.</td></tr>
          <tr><td>PEP 8</td><td>4 espacios, &le; 79 chars, <code>snake_case</code></td><td>Mantener el código legible y uniforme.</td></tr>
        </tbody>
      </table>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final.</p>

      <div class="quiz-container" id="mod3-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué convención de nombres se recomienda en <code>for ... in ...:</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q1" value="a" /> Todo en mayúsculas.</label>
            <label class="quiz-option"><input type="radio" name="m3q1" value="b" /> Singular para el elemento y plural para la lista (<code>for bus in buses:</code>).</label>
            <label class="quiz-option"><input type="radio" name="m3q1" value="c" /> Usar siempre <code>x</code> e <code>y</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Cuándo ocurre un error lógico de indentación después de un bucle <code>for</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q2" value="a" /> Cuando dejas indentada una línea que debía ejecutarse una sola vez al final.</label>
            <label class="quiz-option"><input type="radio" name="m3q2" value="b" /> Cuando olvidas los dos puntos <code>:</code>.</label>
            <label class="quiz-option"><input type="radio" name="m3q2" value="c" /> Cuando no indentas la primera línea del bucle.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Qué números genera <code>list(range(1, 5))</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q3" value="a" /> <code>[1, 2, 3, 4, 5]</code></label>
            <label class="quiz-option"><input type="radio" name="m3q3" value="b" /> <code>[0, 1, 2, 3, 4]</code></label>
            <label class="quiz-option"><input type="radio" name="m3q3" value="c" /> <code>[1, 2, 3, 4]</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Qué hace el tercer argumento de <code>range(2, 11, 2)</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q4" value="a" /> Repite la lista 2 veces.</label>
            <label class="quiz-option"><input type="radio" name="m3q4" value="b" /> Indica el incremento o paso entre cada número.</label>
            <label class="quiz-option"><input type="radio" name="m3q4" value="c" /> Limita la lista a 2 elementos.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. ¿Qué función integrada devuelve la suma de todos los números de una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q5" value="a" /> <code>sum(lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m3q5" value="b" /> <code>len(lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m3q5" value="c" /> <code>max(lista)</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿Qué devuelve <code>items[-3:]</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q6" value="a" /> Los primeros 3 elementos.</label>
            <label class="quiz-option"><input type="radio" name="m3q6" value="b" /> Solo el tercer elemento desde el final.</label>
            <label class="quiz-option"><input type="radio" name="m3q6" value="c" /> Los últimos 3 elementos de la lista.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Cómo copias correctamente una lista para que sea independiente?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q7" value="a" /> <code>copia = original</code></label>
            <label class="quiz-option"><input type="radio" name="m3q7" value="b" /> <code>copia = original[:]</code></label>
            <label class="quiz-option"><input type="radio" name="m3q7" value="c" /> <code>copia = original[0]</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. ¿Cómo se define una tupla de un solo elemento?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q8" value="a" /> <code>(3,)</code></label>
            <label class="quiz-option"><input type="radio" name="m3q8" value="b" /> <code>(3)</code></label>
            <label class="quiz-option"><input type="radio" name="m3q8" value="c" /> <code>[3,]</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Qué ocurre si intentas cambiar <code>tupla[0] = 99</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q9" value="a" /> Se actualiza sin problemas.</label>
            <label class="quiz-option"><input type="radio" name="m3q9" value="b" /> Crea una copia nueva automáticamente.</label>
            <label class="quiz-option"><input type="radio" name="m3q9" value="c" /> Lanza <code>TypeError</code> porque las tuplas son inmutables.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. Según PEP 8, ¿cuántos espacios se usan por nivel de indentación y cuál es el límite clásico de caracteres por línea?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q10" value="a" /> 2 espacios y 120 caracteres.</label>
            <label class="quiz-option"><input type="radio" name="m3q10" value="b" /> 4 espacios y 79 caracteres.</label>
            <label class="quiz-option"><input type="radio" name="m3q10" value="c" /> 8 espacios y 60 caracteres.</label>
          </div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
    `
  },
  {
    id: "m3-proyecto-1",
    title: "Proyecto Integrador 1. Mini-libreta semanal de gastos",
    isSub: false,
    v: 2,
    html: `
      <h1>Proyecto Integrador 1. Mini-libreta semanal de gastos</h1>

      <section class="lesson-meta" aria-label="Metadatos del proyecto">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 35–45 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m1-resumen">Módulo 1</a>, <a href="#m2-resumen">Módulo 2</a> y <a href="#m3-resumen">Módulo 3</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al completar este proyecto integrador podrás:</strong>
          <ul>
            <li>Modelar gastos diarios como tuplas inmutables <code>(concepto, monto)</code> dentro de una lista mutable.</li>
            <li>Recorrer registros con <code>for</code>, desempaquetar pares y acumular totales sin errores de indentación.</li>
            <li>Calcular estadísticas (<code>sum()</code>, <code>min()</code>, <code>max()</code>, promedio) y extraer el top 3 con <code>sorted()</code> y <em><span lang="en">slicing</span></em>.</li>
            <li>Entregar un reporte semanal limpio siguiendo PEP 8 y verificable contra criterios objetivos.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Llegó el momento de unir todo lo que aprendiste desde el Módulo 0 hasta el Módulo 3 sin agregar ni un solo concepto nuevo. Vas a construir una <strong>mini-libreta semanal de gastos</strong> (feria, micro y almacén) dividida en tres etapas progresivas: primero una versión guiada, luego un panel de estadísticas y finalmente un cierre semanal completo con comparación por mitades.
      </p>

      <h2>1. Etapa 1 (Guiada): modelar y listar los gastos con tuplas y <code>for</code></h2>
      <p>
        Cada gasto de tu libreta tiene dos piezas fijas que no deberían alterarse por accidente: su descripción y su monto en pesos. Por eso representamos cada movimiento como una <strong>tupla inmutable</strong> <code>(concepto, monto)</code> (M3-L5) y agrupamos toda la semana dentro de una <strong>lista</strong> (M2-L1). Al recorrer la lista con <code>for concepto, monto in gastos:</code> (M3-L1), desempaquetamos ambos datos de forma limpia en variables con nombre y vamos sumando en un acumulador externo <code>total</code> junto con un contador <code>numero</code> para enumerar cada línea de la libreta. Este diseño evita índices mágicos como <code>gasto[0]</code> o <code>gasto[1]</code> y facilita detectar de inmediato cualquier fallo de indentación antes de avanzar a la segunda etapa.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m3-p1-a">En el ejemplo <code>modelo_libreta.py</code> de abajo, ¿qué pasaría si la última línea <code>print(f"Total: ...")</code> quedara indentada con 4 espacios dentro del bucle?</label>
          <textarea id="pred-m3-p1-a" class="predict-input" rows="2" placeholder="Anota cómo cambiaría la salida..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> imprimiría un total parcial después de cada gasto en lugar de mostrar una única suma al final del reporte.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="modelo_libreta.py">
        <textarea class="code-editor" spellcheck="false">gastos = [("feria", 4200), ("micro", 1600), ("panaderia", 2100)]
total = 0

for concepto, monto in gastos:
    total += monto
    print(f"- {concepto.title()}: \${monto}")

print(f"Total acumulado: \${total}")</textarea>
      </div>

      <p>
        Ahora resuelve la <strong>Etapa 1</strong> completando los huecos del registro de cuatro movimientos:
      </p>
      <div class="exercise-judge" data-exercise-id="ej-m3-p1-1"></div>

      <h2>2. Etapa 2 (Aplicada): estadísticas y top 3 sin destruir el orden original</h2>
      <p>
        En la segunda etapa ampliarás la libreta para extraer métricas útiles: el total gastado, el gasto menor, el gasto mayor, el promedio diario y los <strong>tres montos más altos</strong> de la semana. Para lograrlo usando únicamente herramientas de M0–M3, construimos una lista auxiliar <code>montos = []</code> mediante <code>for</code> y <code>.append()</code> (M2-L2), aplicamos <code>sum()</code>, <code>min()</code>, <code>max()</code> y <code>len()</code> (M3-L3), y encadenamos <code>sorted(montos, reverse=True)[:3]</code> (M2-L3 + M3-L4) para obtener el podio de gastos sin alterar el orden cronológico original de los días. Fíjate en que separar la extracción de datos en <code>montos</code> te permite reutilizar todas las funciones estadísticas integradas de Python sin repetir bucles.
      </p>

      <div class="code-playground" data-filename="resumen_gastos.py">
        <textarea class="code-editor" spellcheck="false">gastos = [("feria", 4500), ("micro", 1600), ("almacen", 3200), ("cafe", 2400)]
montos = []
for concepto, monto in gastos:
    montos.append(monto)

top_dos = sorted(montos, reverse=True)[:2]
print("Montos:", montos)
print("Top 2:", top_dos, "| Máximo:", max(montos))</textarea>
      </div>

      <p>
        Pon en práctica esta ampliación en la <strong>Etapa 2</strong> con seis gastos semanales:
      </p>
      <div class="exercise-judge" data-exercise-id="ej-m3-p1-2"></div>

      <h2>3. Etapa 3 (Reto): copia segura, mitades de semana y presupuesto fijo</h2>
      <p>
        En el cierre semanal necesitas conservar la lista base intacta creando una copia independiente con <code>[:]</code> (M3-L4), agregar un gasto olvidado del domingo con <code>append()</code> (M2-L2), dividir los montos en primera mitad (<code>[:3]</code>) y segunda mitad (<code>[3:]</code>) para comparar cuánto gastaste al inicio frente al cierre, y contrastar el total contra una tupla inmutable de metas <code>presupuesto = (15000, 10000)</code> (M3-L5).</p>
      <p>
        Fíjate en cómo cada pieza de este cierre resuelve un problema concreto sin recurrir todavía a condicionales ni diccionarios: la copia con <code>[:]</code> te garantiza que el registro original de cinco días nunca se pierde; los dos slices dividen la semana de forma limpia sin contar índices a mano; y la resta <code>meta_semanal - total_semana</code> te entrega de inmediato el saldo positivo o negativo respecto a tu objetivo semanal. En el Módulo 4 usarás ese mismo saldo para imprimir alertas automáticas con <code>if</code> y <code>else</code>.
      </p>

      <div class="code-playground" data-filename="cierre_semanal.py">
        <textarea class="code-editor" spellcheck="false">montos_base = [3000, 1500, 2500, 4000, 2000]
montos_semana = montos_base[:]
montos_semana.append(3500)

primera_mitad = sum(montos_semana[:3])
segunda_mitad = sum(montos_semana[3:])
print("Base intacta:", len(montos_base), "| Semana:", len(montos_semana))
print("Mitad 1:", primera_mitad, "| Mitad 2:", segunda_mitad)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 1: intentar mutar una tupla de gasto o presupuesto</div>
        <p>
          Si intentas cambiar el monto dentro de una tupla con <code>gastos[0][1] = 5000</code>, Python 3.12 detiene el programa con <code>TypeError: 'tuple' object does not support item assignment</code>. Para cambiar un registro, reemplaza la tupla completa en la lista.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común 2: usar <code>montos.sort()</code> antes de cortar las mitades</div>
        <p>
          Si ordenas <code>montos</code> en su sitio con <code>.sort()</code>, destruyes el orden cronológico de lunes a sábado y los slices <code>[:3]</code> y <code>[3:]</code> dejarán de representar las dos mitades de la semana. Usa siempre <code>sorted()</code> para rankings temporales.
        </p>
      </div>

      <p>
        Antes de enviar tu solución, comprueba que el nombre de cada variable esté en <code>snake_case</code>, que ningún total esté escrito a mano y que <code>montos_base</code> siga teniendo exactamente 5 registros al terminar. Completa ahora el reto integrador de la <strong>Etapa 3</strong>:
      </p>
      <div class="exercise-judge" data-exercise-id="ej-m3-p1-3"></div>

      <h2>4. Verificación rápida y rúbrica de autoevaluación</h2>
      <div class="quiz-container" id="quiz-m3-p1">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Por qué guardamos cada gasto como tupla <code>(concepto, monto)</code> dentro de una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: las tuplas no permiten append(); es la lista exterior la que crece."><input type="radio" name="qm3p1_1" value="a" /> Porque las tuplas permiten agregar más columnas con <code>append()</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! La lista permite agregar nuevos gastos y cada tupla protege su par fijo contra mutaciones accidentales."><input type="radio" name="qm3p1_1" value="b" /> Para poder agregar gastos a la lista protegiendo cada registro fijo como inmutable.</label>
            <label class="quiz-option" data-feedback="Incorrecto: las listas también se pueden recorrer con for sin problema."><input type="radio" name="qm3p1_1" value="c" /> Porque un bucle <code>for</code> solo puede recorrer tuplas.</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. (Repaso M2–M3) Quieres obtener los 3 mayores montos sin perder el orden cronológico de <code>montos</code>. ¿Qué expresión es correcta?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="¡Correcto! sorted(..., reverse=True) crea una copia ordenada de mayor a menor y [:3] recorta los tres primeros."><input type="radio" name="qm3p1_2" value="a" /> <code>sorted(montos, reverse=True)[:3]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: sort() muta montos permanentemente y devuelve None, así que None[:3] lanza TypeError."><input type="radio" name="qm3p1_2" value="b" /> <code>montos.sort(reverse=True)[:3]</code></label>
            <label class="quiz-option" data-feedback="Incorrecto: reverse() solo invierte el orden actual sin ordenar por valor."><input type="radio" name="qm3p1_2" value="c" /> <code>montos.reverse()[:3]</code></label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. Si <code>montos</code> tiene 6 elementos, ¿qué índices toma <code>montos[3:]</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option" data-feedback="Incorrecto: los índices 0, 1 y 2 pertenecen a montos[:3]."><input type="radio" name="qm3p1_3" value="a" /> Los índices <code>0, 1, 2</code>.</label>
            <label class="quiz-option" data-feedback="Incorrecto: 3 es el inicio incluido; no salta al 4."><input type="radio" name="qm3p1_3" value="b" /> Solo los índices <code>4, 5</code>.</label>
            <label class="quiz-option" data-feedback="¡Correcto! Empieza en el índice 3 y avanza hasta el final (índices 3, 4 y 5)."><input type="radio" name="qm3p1_3" value="c" /> Los índices <code>3, 4, 5</code> (la segunda mitad).</label>
          </div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <h2>5. Checklist de autoevaluación (5 ítems) y qué sigue</h2>
      <ul>
        <li>☐ Usé nombres claros en <code>snake_case</code> sin tildes ni <code>ñ</code> en los identificadores de código.</li>
        <li>☐ Todos los totales, mínimos, máximos y promedios se calculan con código (nada escrito a mano).</li>
        <li>☐ Los <code>print()</code> de cierre quedan al margen izquierdo, fuera de la sangría de los bucles <code>for</code>.</li>
        <li>☐ Conservé intactas las listas base usando <code>[:]</code> y <code>sorted()</code> en lugar de mutarlas por error.</li>
        <li>☐ Mantuve 4 espacios por nivel y líneas limpias según PEP 8.</li>
      </ul>
      <p>
        <strong>Qué sigue:</strong> ahora que dominas secuencias, bucles y tuplas, da el paso al <a href="#m4-leccion-1">Módulo 4 · Lección 1 (Sentencias <code>if</code>)</a> para que tus programas tomen decisiones automáticas (por ejemplo, avisarte si tus gastos superan el presupuesto semanal, clasificar montos altos o bajos y mostrar mensajes distintos según el saldo final de tu libreta).
      </p>
    `
  }
];
