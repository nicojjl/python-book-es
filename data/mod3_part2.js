window.MOD3_PART2 = [
  {
    id: "m3-leccion-4",
    title: "Lección 4. Trabajar con una parte de una lista (slices)",
    isSub: false,
    html: `
      <h1>Lección 4 — Trabajar con una parte de una lista (slices)</h1>
      <p>
        Imagina que estás construyendo la tabla de clasificación de un torneo con diez mil jugadores ordenados por
        puntaje. En la pantalla principal solo quieres mostrar el podio con los tres primeros lugares, o bien enviar una
        copia de la lista a otro módulo para filtrarla sin alterar la clasificación original. Si intentaras extraer esos
        elementos a mano o copiar la lista con un simple signo <code>=</code>, podrías terminar corrompiendo los datos
        maestros sin darte cuenta.
      </p>
      <p>
        Python resuelve ambos escenarios con una herramienta elegante llamada <strong>segmentación</strong>
        (<em>slicing</em>): la capacidad de recortar porciones exactas de cualquier secuencia y generar copias
        independientes en una sola expresión.
      </p>

      <h2>4.1 Regla del semi-intervalo <code>[inicio:fin)</code> y omisión de extremos</h2>
      <p>
        Al igual que <code>range(inicio, fin)</code>, un slice usa la sintaxis <code>lista[inicio:fin]</code> bajo la
        regla de <strong>semi-intervalo</strong>: incluye el elemento en la posición <code>inicio</code> y se detiene
        justo antes de <code>fin</code>. Si omites <code>inicio</code> (<code>lista[:3]</code>), Python asume
        <code>0</code>; si omites <code>fin</code> (<code>lista[2:]</code>), avanza hasta el final de la lista.
      </p>

      <div class="code-playground" data-filename="slices_basic.py">
        <textarea class="code-editor" spellcheck="false">jugadores = ["charles", "martina", "michael", "florence", "eli"]

print("Podio ([:3]):", jugadores[:3])
print("Desde el 3.º ([2:]):", jugadores[2:])
print("Últimos 2 ([-2:]):", jugadores[-2:])
print("Invertida ([::-1]):", jugadores[::-1])</textarea>
      </div>

      <p>
        En la línea 3, <code>jugadores[:3]</code> crea una <strong>lista nueva</strong> en memoria con las referencias de
        los índices <code>0</code>, <code>1</code> y <code>2</code> (<code>"charles"</code>, <code>"martina"</code>,
        <code>"michael"</code>). La lista original <code>jugadores</code> permanece intacta. En la línea 4,
        <code>jugadores[2:]</code> arranca en el índice <code>2</code> y recoge hasta el último elemento sin importar
        cuánto crezca la lista en el futuro.
      </p>
      <p>
        Las líneas 5 y 6 muestran el poder de los índices y pasos negativos. <code>jugadores[-2:]</code> comienza dos
        posiciones antes del final y llega hasta el término de la lista. Por su parte, <code>jugadores[::-1]</code>
        introduce el tercer parámetro opcional <code>[inicio:fin:paso]</code>: al dejar inicio y fin vacíos con paso
        <code>-1</code>, Python recorre la secuencia de atrás hacia adelante y devuelve una copia invertida.
      </p>

      <div class="interactive-widget" id="m3-slice-lab">
        <div class="widget-title">Visualizador interactivo de slicing en listas</div>
        <div class="slice-sliders">
          <label>inicio: <strong id="m3-sl-s-val">1</strong> <input type="range" id="m3-sl-s" min="0" max="5" value="1" /></label>
          <label>fin: <strong id="m3-sl-e-val">4</strong> <input type="range" id="m3-sl-e" min="0" max="5" value="4" /></label>
        </div>
        <div class="list-visualizer" id="m3-slice-cells"></div>
        <div class="demo-code-line" id="m3-slice-code"></div>
      </div>

      <h2>4.2 Por qué un slice nunca lanza <code>IndexError</code></h2>
      <p>
        Si pides un índice directo fuera de rango como <code>jugadores[99]</code>, Python aborta inmediatamente con un
        <code>IndexError</code>. Sin embargo, si pides un slice fuera de rango como <code>jugadores[2:99]</code> o
        <code>jugadores[99:120]</code>, el intérprete jamás falla: recorta silenciosamente los límites al tamaño real de la
        lista (<code>len(jugadores)</code>).
      </p>

      <div class="code-block"><pre><code>jugadores = ["charles", "martina", "michael"]
print(jugadores[1:99])   # ['martina', 'michael'] -> seguro, se ajusta al largo
print(jugadores[99:120]) # [] -> seguro, devuelve lista vacía
print(jugadores[99])     # ¡Error al indexar un solo elemento!

# Traceback (most recent call last):
#   File "slice_vs_index.py", line 4, in &lt;module&gt;
#     print(jugadores[99])
# IndexError: list index out of range</code></pre></div>

      <p>
        ¿A qué se debe esta diferencia? Un índice individual promete entregar exactamente un objeto existente; si no hay
        nada en esa casilla, es imposible inventar un valor. En cambio, un slice pide una subsecuencia dentro de un rango:
        si el rango supera el final o queda vacío, la subsecuencia resultante simplemente tiene menos elementos o ninguno
        (<code>[]</code>).
      </p>

      <h2>4.3 Recorrer un segmento con un bucle <code>for</code></h2>
      <p>
        Puedes combinar un slice directamente dentro de la cabecera de un bucle <code>for</code> para procesar solo una
        ventana de datos sin tener que crear contadores ni cortar la lista manualmente antes del bucle.
      </p>

      <div class="code-playground" data-filename="slice_loop.py">
        <textarea class="code-editor" spellcheck="false">jugadores = ["charles", "martina", "michael", "florence", "eli"]
print("Los tres primeros jugadores:")
for jugador in jugadores[:3]:
    print(f"- {jugador.title()}")</textarea>
      </div>

      <p>
        En la línea 3, Python evalúa primero la expresión <code>jugadores[:3]</code>, generando una lista temporal de tres
        elementos en memoria. Inmediatamente después, el bucle <code>for</code> solicita su iterador sobre esa sublista
        recién creada, evitando iterar sobre <code>"florence"</code> y <code>"eli"</code>.
      </p>

      <h2>4.4 Copia superficial (<code>b = a[:]</code>) vs. referencia compartida (<code>b = a</code>)</h2>
      <p>
        Este es uno de los errores más frecuentes en Python. Cuando escribes <code>b = a</code>, <strong>no estás copiando
        la lista</strong>: estás creando un <em>alias</em>, es decir, dos variables distintas apuntando exactamente al mismo
        objeto en memoria. Si modificas <code>b</code>, también mutas <code>a</code>. Para clonar la lista necesitas un
        slice completo <code>b = a[:]</code> (o <code>a.copy()</code>).
      </p>

      <div class="code-playground" data-filename="alias_vs_copy.py">
        <textarea class="code-editor" spellcheck="false">comidas_mias = ["pizza", "falafel", "pastel"]

# Error clásico: alias compartido
alias_amigo = comidas_mias
alias_amigo.append("helado")
print("Mías tras mutar alias:", comidas_mias)

# Copia real independiente con [:]
copia_real = comidas_mias[:]
copia_real.append("tacos")
print("Mías tras mutar copia:", comidas_mias)
print("Copia independiente:", copia_real)</textarea>
      </div>

      <p>
        Observa la línea 4: <code>alias_amigo = comidas_mias</code> solo copia la dirección de memoria de la lista. Cuando
        ejecutas <code>alias_amigo.append("helado")</code>, el objeto único en el <em>heap</em> crece a cuatro elementos,
        por lo que <code>comidas_mias</code> también muestra <code>"helado"</code>.
      </p>
      <p>
        En cambio, en la línea 9, <code>comidas_mias[:]</code> reserva una segunda lista completamente nueva en memoria y
        copia allí las referencias de los elementos actuales. A partir de ese instante, <code>copia_real.append("tacos")</code>
        solo afecta a la segunda caja sin tocar <code>comidas_mias</code>.
      </p>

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

      <div class="callout">
        <div class="callout-title">Cuidado: <code>a[:]</code> hace una copia superficial (<em>shallow copy</em>)</div>
        <p>
          Si tu lista contiene otras listas anidadas adentro (por ejemplo <code>[[1, 2], [3, 4]]</code>), <code>a[:]</code>
          crea una nueva lista externa, pero las sublistas internas siguen compartiéndose por referencia. Para clonar
          estructuras anidadas necesitarás <code>copy.deepcopy()</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Un slice siempre crea una lista nueva en memoria</div>
        <p>
          Aunque <code>jugadores[:3]</code> parece pequeño, recuerda que copia las referencias a una nueva lista en RAM.
          Si recortas millones de elementos dentro de un bucle muy frecuente, considera usar índices o iteradores como
          <code>itertools.islice</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Trampa al invertir con paso negativo y límites</div>
        <p>
          Si escribes <code>lista[1:4:-1]</code> obtendrás <code>[]</code> porque intentas ir del índice 1 al 4 retrocediendo
          de 1 en 1. Con paso negativo, el <code>inicio</code> debe ser mayor que el <code>fin</code> (por ejemplo
          <code>lista[4:1:-1]</code>), o bien omite ambos usando <code>lista[::-1]</code>.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-4-10"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-11"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-12"></div>
    `
  },
  {
    id: "m3-leccion-5",
    title: "Lección 5. Tuplas",
    isSub: false,
    html: `
      <h1>Lección 5 — Tuplas</h1>
      <p>
        En la mayoría de los programas trabajamos con datos que cambian todo el tiempo: carritos de compra, listas de
        tareas o puntajes. Pero también existen datos que <strong>jamás deberían mutar</strong> accidentalmente mientras
        corre la aplicación: las dimensiones fijas de una ventana gráfica, una coordenada GPS <code>(latitud, longitud)</code>
        o los colores RGB de un tema visual. Si los guardaras en una lista común, cualquier función podría hacerles
        <code>.append()</code> o sobrescribir una casilla por error.
      </p>
      <p>
        Para proteger esas colecciones fijas, Python ofrece la <strong>tupla</strong> (<code>tuple</code>): una secuencia
        ordenada e <strong>inmutable</strong>. Una vez creada en memoria, no puedes añadirle, borrarle ni reemplazarle
        elementos.
      </p>

      <h2>5.1 Por qué existe la inmutabilidad y la trampa de <code>(5,)</code></h2>
      <p>
        La inmutabilidad no es una limitación caprichosa; ofrece tres ventajas clave de ingeniería: garantiza integridad
        contra modificaciones accidentales, permite que las tuplas de valores inmutables se usen como <strong>claves en
        diccionarios</strong> (algo imposible con las listas) y sirve como mecanismo estándar para que una función devuelva
        múltiples valores empaquetados juntos.
      </p>

      <div class="code-playground" data-filename="dimensions.py">
        <textarea class="code-editor" spellcheck="false">dimensiones = (200, 50)
print("Ancho:", dimensiones[0], "| Alto:", dimensiones[1])

# Trampa clásica de 1 elemento: la coma manda, no los paréntesis
no_es_tupla = (5)
si_es_tupla = (5,)
print("Tipo de (5):", type(no_es_tupla))
print("Tipo de (5,):", type(si_es_tupla))</textarea>
      </div>

      <p>
        En la línea 1 definimos una tupla de dos enteros usando paréntesis y accedemos a sus posiciones con
        <code>[0]</code> y <code>[1]</code> exactamente igual que en una lista. Sin embargo, observa las líneas 5 y 6: en
        Python los paréntesis por sí solos agrupan operaciones matemáticas, como <code>(2 + 3) * 4</code>.
      </p>
      <p>
        Por esa razón, <code>(5)</code> se evalúa simplemente como el entero <code>5</code> (<code>&lt;class 'int'&gt;</code>).
        Lo que realmente fabrica una tupla de un solo elemento es la <strong>coma final</strong>: <code>(5,)</code> produce
        <code>&lt;class 'tuple'&gt;</code>. Incluso puedes crear tuplas sin paréntesis escribiendo <code>punto = 10, 20</code>,
        aunque usar paréntesis mejora la legibilidad.
      </p>

      <h2>5.2 Desempaquetado (<em>unpacking</em>) e intento deliberado de mutación</h2>
      <p>
        Leer una tupla por índices (<code>punto[0]</code>, <code>punto[1]</code>) funciona, pero Python permite asignar
        cada posición a una variable descriptiva en una sola línea mediante <strong>desempaquetado</strong>. Por otro lado,
        si intentas alterar una casilla individual, Python bloquea la operación con un <code>TypeError</code>.
      </p>

      <div class="code-playground" data-filename="tuple_unpack.py">
        <textarea class="code-editor" spellcheck="false">punto = (120, 45)
x, y = punto
print(f"Coordenada X={x}, Y={y}")

for valor in punto:
    print("Componente:", valor)</textarea>
      </div>

      <p>
        En la línea 2, <code>x, y = punto</code> extrae el primer elemento hacia <code>x</code> (<code>120</code>) y el
        segundo hacia <code>y</code> (<code>45</code>) en un paso atómico. La cantidad de variables a la izquierda debe
        coincidir exactamente con la longitud de la tupla; si no coincide, Python lanza <code>ValueError</code>. Ahora veamos
        qué sucede si alguien intenta mutar <code>punto[0]</code>:
      </p>

      <div class="code-block"><pre><code>dimensiones = (200, 50)
dimensiones[0] = 250

# Traceback (most recent call last):
#   File "tuple_err.py", line 2, in &lt;module&gt;
#     dimensiones[0] = 250
# TypeError: 'tuple' object does not support item assignment</code></pre></div>

      <p>
        El mensaje <code>'tuple' object does not support item assignment</code> confirma que el objeto tupla carece de
        métodos o permisos para reescribir sus punteros internos. Tampoco dispone de <code>.append()</code>,
        <code>.pop()</code> ni <code>.sort()</code>.
      </p>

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

      <h2>5.3 Mutar una tupla (prohibido) vs. reasignar la variable (permitido)</h2>
      <p>
        Que una tupla sea inmutable significa que <em>el objeto en memoria</em> no puede cambiar. Sin embargo, la variable
        <code>dimensiones</code> es solo una etiqueta que apunta a ese objeto. Nada impide despegar la etiqueta y hacerla
        apuntar a una tupla completamente nueva.
      </p>

      <div class="code-playground" data-filename="tuple_reassign.py">
        <textarea class="code-editor" spellcheck="false">dimensiones = (200, 50)
print("Original:", dimensiones, "| id:", id(dimensiones))

dimensiones = (400, 100)
print("Reasignada:", dimensiones, "| id:", id(dimensiones))</textarea>
      </div>

      <p>
        Al ejecutar este código, observa que el identificador de memoria <code>id(dimensiones)</code> cambia entre la
        línea 2 y la línea 4. No modificamos la tupla <code>(200, 50)</code>: creamos una segunda tupla <code>(400, 100)</code>
        y movimos el nombre <code>dimensiones</code> hacia ella.
      </p>
      <p>
        En cuanto ninguna otra variable apunte a la tupla original <code>(200, 50)</code>, el recolector de basura de
        Python libera automáticamente ese bloque de memoria. Esta distinción entre <em>mutar un objeto</em> (cambiar su
        contenido interno) y <em>reasignar un nombre</em> (apuntarlo a un objeto nuevo) es fundamental en Python: las
        tuplas, los strings y los números prohíben lo primero, pero cualquier variable puede reasignarse en cualquier
        momento para reflejar un nuevo estado del programa, como cuando el usuario redimensiona la ventana de una
        aplicación.
      </p>

      <table>
        <thead>
          <tr><th>Característica</th><th>Lista (<code>list</code>)</th><th>Tupla (<code>tuple</code>)</th></tr>
        </thead>
        <tbody>
          <tr><td>Sintaxis</td><td>Corchetes <code>[1, 2]</code></td><td>Paréntesis <code>(1, 2)</code></td></tr>
          <tr><td>¿Se puede modificar?</td><td>Sí (mutable)</td><td>No (inmutable)</td></tr>
          <tr><td>Uso como clave de <code>dict</code></td><td>No (no es <em>hashable</em>)</td><td>Sí (si sus elementos son inmutables)</td></tr>
          <tr><td>Cuándo usarla</td><td>Colecciones dinámicas</td><td>Registros fijos y retornos múltiples</td></tr>
        </tbody>
      </table>

      <div class="callout">
        <div class="callout-title">Cuidado con listas dentro de una tupla</div>
        <p>
          La inmutabilidad de una tupla protege <em>qué referencias</em> guarda, no el interior de objetos mutables que
          contenga. Si creas <code>caja = ([1, 2], "ok")</code>, no puedes hacer <code>caja[0] = [9]</code>, pero
          <code>caja[0].append(3)</code> sí funcionará y alterará la lista interna.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Comas accidentales convierten strings en tuplas</div>
        <p>
          Si por error de tipeo dejas una coma suelta al final de una asignación, como <code>nombre = "Ana",</code>, Python
          creará una tupla de un elemento <code>('Ana',)</code> en lugar de un string, provocando errores extraños más
          adelante.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Ventaja en memoria y velocidad</div>
        <p>
          Como una tupla nunca crecerá ni necesitará espacio extra de reserva para futuras inserciones, Python asigna para
          ella exactamente la memoria justa en un bloque contiguo, haciéndola más compacta y rápida de instanciar que una
          lista equivalente cuando trabajas con miles de coordenadas o registros.
        </p>
      </div>

      <div class="exercise-judge" data-exercise-id="ej-4-13"></div>
    `
  },
  {
    id: "m3-leccion-6",
    title: "Lección 6. Dar estilo a tu código (PEP 8)",
    isSub: false,
    html: `
      <h1>Lección 6 — Dar estilo a tu código (PEP 8)</h1>
      <p>
        Escribir código que pase las pruebas automáticas es solo la mitad del trabajo profesional. En cualquier proyecto real,
        el código se lee diez veces más de lo que se escribe: meses después tendrás que depurarlo tú mismo, o lo revisará
        un compañero de equipo durante un <em>code review</em>. Si cada desarrollador inventara su propia forma de indentar,
        nombrar variables o espaciar operadores, leer un repositorio compartido sería agotador.
      </p>
      <p>
        Para evitar ese caos, la comunidad de Python publicó en 2001 el documento <strong>PEP 8</strong> (<em>Python
        Enhancement Proposal 8</em>), la guía oficial de estilo que define cómo debe verse el código Python idiomático.
      </p>

      <h2>6.1 Reglas fundamentales: indentación, longitud de línea y espacios</h2>
      <p>
        PEP 8 establece pilares sencillos pero estrictos: usa siempre <strong>4 espacios</strong> por nivel de indentación
        (nunca tabulaciones crudas), mantén las líneas de código por debajo de <strong>79 caracteres</strong> (o 88 en
        equipos modernos), deja líneas en blanco para separar bloques lógicos y rodea los operadores binarios
        (<code>=</code>, <code>+</code>, <code>==</code>) con un espacio a cada lado.
      </p>
      <p>
        Compara ahora dos versiones del mismo programa. Primero ejecuta este ejemplo funcional pero descuidado y difícil de
        escanear visualmente:
      </p>

      <div class="code-playground" data-filename="bad_style.py">
        <textarea class="code-editor" spellcheck="false">L=["ana","luis","sofia","mateo"]
for X in L:
  m=f"Hola {X.title()}, bienvenido al sistema de reportes automatizados del equipo."
  print(m)</textarea>
      </div>

      <p>
        Aunque este bloque corre sin errores, viola cuatro reglas de PEP 8 a la vez: usa nombres crípticos en mayúscula
        (<code>L</code>, <code>X</code>, <code>m</code>) en lugar de <code>snake_case</code> descriptivo, pega los signos
        <code>=</code> y las comas sin respiración visual, indenta con 2 espacios en lugar de 4 y excede el ancho cómodo
        de lectura en la línea 3.
      </p>
      <p>
        Ahora observa la versión refactorizada aplicando PEP 8 de principio a fin:
      </p>

      <div class="code-playground" data-filename="good_style_pep8.py">
        <textarea class="code-editor" spellcheck="false">usuarios = ["ana", "luis", "sofia", "mateo"]

for usuario in usuarios:
    mensaje = (
        f"Hola {usuario.title()}, bienvenido al sistema "
        "de reportes automatizados del equipo."
    )
    print(mensaje)</textarea>
      </div>

      <p>
        Nota cuánto mejora la claridad inmediata: las variables <code>usuarios</code>, <code>usuario</code> y
        <code>mensaje</code> explican su propósito sin comentarios adicionales, una línea en blanco separa la definición de
        datos del bucle, la sangría es de exactamente 4 espacios y los paréntesis dividen el texto largo en dos líneas por
        debajo de los 79 caracteres.
      </p>

      <h2>6.2 Qué pasa cuando se mezclan tabulaciones y espacios</h2>
      <p>
        El peligro técnico de ignorar la regla de los 4 espacios aparece cuando editas un archivo antiguo que usaba
        tabuladores reales (<code>\\t</code>) y agregas líneas con la barra espaciadora. En pantalla pueden verse alineadas,
        pero Python 3 rechaza el archivo de plano con un <code>TabError</code>:
      </p>

      <div class="code-block"><pre><code>for usuario in ["ana", "luis"]:
\tprint(usuario)     # línea con carácter Tab
    print("listo")   # línea con 4 espacios

# File "mixed_tabs.py", line 3
#     print("listo")
# TabError: inconsistent use of tabs and spaces in indentation</code></pre></div>

      <p>
        El mensaje <code>inconsistent use of tabs and spaces</code> te obliga a unificar todo el archivo a espacios antes de
        poder ejecutarlo. Todos los editores modernos (VS Code, PyCharm, Neovim) convierten automáticamente la tecla Tab en
        4 espacios cuando editan archivos <code>.py</code>.
      </p>

      <h2>6.3 Automatizar el estilo en equipos reales: <code>black</code> y <code>ruff</code></h2>
      <p>
        En la industria actual nadie pierde tiempo discutiendo espacios en revisiones de código. Los equipos delegan el
        formato a herramientas automáticas: <strong><code>black</code></strong> (el formateador automático estándar, famoso
        por usar líneas de 88 caracteres) y <strong><code>ruff</code></strong> (un linter y formateador ultrarrápido
        escrito en Rust que detecta errores de estilo, imports sin usar y bugs comunes en milisegundos).
      </p>

      <div class="code-playground" data-filename="clean_report.py">
        <textarea class="code-editor" spellcheck="false">puntajes_equipo = [88, 94, 79, 91, 85]

total_puntos = sum(puntajes_equipo)
promedio = total_puntos / len(puntajes_equipo)

print(f"Total: {total_puntos}")
print(f"Promedio: {promedio:.1f}")</textarea>
      </div>

      <p>
        Este último archivo sigue el formato exacto que producirían <code>black</code> o <code>ruff format</code>: nombres
        en <code>snake_case</code>, espacios simétricos alrededor de <code>=</code> y <code>/</code>, agrupación lógica con
        líneas en blanco entre entrada, cálculo y salida, y líneas cortas fáciles de comparar en un historial de Git.
      </p>
      <p>
        Cuando activas estos formateadores al guardar en tu editor o dentro de un flujo de integración continua (CI), cada
        archivo del repositorio queda con un estilo uniforme sin esfuerzo manual. Así, los cambios en Git muestran
        únicamente la lógica modificada y nunca ruido visual por espacios o saltos de línea arbitrarios. Dedicar unos
        segundos a cuidar el estilo desde tus primeros ejercicios te prepara para colaborar de inmediato en proyectos
        reales de código abierto o equipos profesionales.
      </p>

      <div class="callout">
        <div class="callout-title">La coherencia interna siempre gana a la rigidez</div>
        <p>
          La propia guía PEP 8 recuerda una regla de oro: si mantienes un proyecto legado que ya usa otro ancho de línea o
          convención, respetar la consistencia del archivo existente es más importante que aplicar PEP 8 a medias en tres
          líneas nuevas. La legibilidad nace de la uniformidad compartida por todo el equipo y facilita que cualquier
          integrante entienda el módulo completo de un vistazo.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Espacios dentro de paréntesis y llamadas a función</div>
        <p>
          PEP 8 pide espacios alrededor de operadores (<code>x = 1 + 2</code>), pero <strong>prohíbe</strong> espacios
          inmediatamente dentro de paréntesis o antes de una coma: escribe <code>print(lista[0], total)</code>, nunca
          <code>print( lista[ 0 ] , total )</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Excepción: argumentos por defecto en funciones</div>
        <p>
          Aunque normalmente rodeas el <code>=</code> con espacios en asignaciones (<code>edad = 20</code>), cuando definas o
          pases parámetros con nombre en una función (como <code>range(1, 10)</code> o <code>sep=", "</code>) no pongas
          espacios alrededor del <code>=</code>, ya que así se distinguen visualmente de las variables locales del bloque.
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

      <div class="exercise-judge" data-exercise-id="ej-4-14"></div>
      <div class="exercise-judge" data-exercise-id="ej-4-15"></div>
    `
  },
  {
    id: "m3-resumen",
    title: "Resumen del Módulo 3",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 3</h1>
      <p>
        En este módulo dominaste cómo recorrer listas con <code>for</code>, generar rangos numéricos, usar
        comprensiones, extraer segmentos, proteger datos con tuplas y escribir código limpio según PEP 8.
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
          <tr><th>Herramienta</th><th>Sintaxis</th><th>Uso principal</th></tr>
        </thead>
        <tbody>
          <tr><td>Bucle <code>for</code></td><td><code>for x in lista:</code></td><td>Recorrer cada elemento uno por uno.</td></tr>
          <tr><td><code>range()</code></td><td><code>range(1, 6)</code> / <code>range(2, 11, 2)</code></td><td>Secuencias numéricas (límite superior excluido).</td></tr>
          <tr><td>Estadísticas</td><td><code>min(l)</code>, <code>max(l)</code>, <code>sum(l)</code></td><td>Mínimo, máximo y suma de una lista numérica.</td></tr>
          <tr><td>Comprensión</td><td><code>[x ** 2 for x in range(1, 6)]</code></td><td>Construir listas en una línea.</td></tr>
          <tr><td>Slices</td><td><code>lista[1:4]</code>, <code>lista[:3]</code>, <code>lista[-3:]</code></td><td>Extraer segmentos de una lista.</td></tr>
          <tr><td>Copia real</td><td><code>copia = original[:]</code></td><td>Crear lista independiente (no alias).</td></tr>
          <tr><td>Tuplas</td><td><code>dims = (200, 50)</code>, <code>(3,)</code></td><td>Colecciones inmutables con paréntesis.</td></tr>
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
            <label class="quiz-option"><input type="radio" name="m3q1" value="b" /> Singular para el elemento y plural para la lista (<code>for gato in gatos:</code>).</label>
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
          <div class="quiz-question-title">5. ¿Cuál es la sintaxis correcta de una list comprehension?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m3q5" value="a" /> <code>[n ** 2 for n in range(1, 6)]</code></label>
            <label class="quiz-option"><input type="radio" name="m3q5" value="b" /> <code>(for n in range(1, 6): n ** 2)</code></label>
            <label class="quiz-option"><input type="radio" name="m3q5" value="c" /> <code>{n ** 2; n in range(1, 6)}</code></label>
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
  }
];
