/**
 * Módulo 11 (Extra / Intermedio): Python Pythónico (Código idiomático).
 */
window.MOD11_DATA = [
  {
    id: "m11-leccion-1",
    title: "Lección 1. Recorrer con elegancia",
    isSub: true,
    html: `
      <h1>Módulo 11 · Lección 1: Recorrer con elegancia</h1>
      <p>
        Quien llega a Python desde C o Java suele escribir bucles como <code>i = 0; while i &lt; len(lista):</code> o
        <code>for i in range(len(estudiantes)):</code> para luego indexar manualmente <code>estudiantes[i]</code> y
        <code>notas[i]</code>. Ese estilo verboso obliga al lector a rastrear contadores numéricos, invita a cometer
        errores por uno (<em>off-by-one</em>) y rompe el programa con <code>IndexError</code> si dos listas tienen
        tamaños distintos.
      </p>
      <p>
        Escribir código <strong>pythónico</strong> significa aprovechar las herramientas integradas del lenguaje —como
        <code>enumerate()</code>, <code>zip()</code>, <code>reversed()</code> y <code>sorted()</code>— para expresar
        directamente la intención sin contadores manuales.
      </p>

      <h2>1.1 Por qué <code>range(len(...))</code> es un antipatrón y el uso de <code>enumerate()</code></h2>
      <p>
        Iterar sobre índices cuando solo quieres los elementos añade ruido visual innecesario. Incluso cuando sí necesitas
        la posición (por ejemplo para imprimir un ranking numerado desde 1), la solución idiomática es
        <code>enumerate(iterable, start=1)</code>, que entrega en cada vuelta la tupla <code>(indice, elemento)</code> en
        una sola línea limpia.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="enumerate_demo.py" spellcheck="false">lenguajes = ["python", "rust", "go"]

# Antipatrón estilo C:
# for i in range(len(lenguajes)):
#     print(i + 1, lenguajes[i])

# Pythónico con enumerate(start=1):
for puesto, lang in enumerate(lenguajes, start=1):
    print(f"#{puesto}: {lang.title()}")</textarea>
      </div>

      <p>
        En la línea 8, <code>enumerate(lenguajes, start=1)</code> envuelve la lista en un iterador perezoso que produce
        pares <code>(1, "python")</code>, <code>(2, "rust")</code> y <code>(3, "go")</code> bajo demanda sin duplicar la
        lista en memoria ni mantener variables acumuladoras externas.
      </p>
      <p>
        Desempaquetar directamente en <code>puesto, lang</code> elimina tanto el acceso por corchetes
        <code>lenguajes[i]</code> como la suma manual <code>i + 1</code>, haciendo imposible un desfase de índice. Además,
        funciona sobre cualquier iterable (generadores, archivos abiertos, conjuntos o tuplas), incluso sobre colecciones
        que ni siquiera admiten indexación por corchetes como <code>lista[i]</code>.
      </p>

      <h2>1.2 Emparejar listas con <code>zip()</code>, <code>strict=True</code> y <code>zip_longest</code></h2>
      <p>
        Cuando tienes listas paralelas como <code>estudiantes</code> y <code>notas</code>, <code>zip(a, b)</code> las
        recorre en paralelo entregando tuplas <code>(elem_a, elem_b)</code>, y además permite crear diccionarios en una
        línea con <code>dict(zip(claves, valores))</code>. Sin embargo, <code>zip()</code> esconde una trampa clásica: si
        las listas tienen distinta longitud, se detiene en silencio al acabar la más corta. Desde <strong>Python 3.10+</strong>
        puedes pasar <code>strict=True</code> para detectar desajustes con <code>ValueError</code>, o usar
        <code>itertools.zip_longest()</code> si deseas rellenar faltantes.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="zip_demo.py" spellcheck="false">from itertools import zip_longest

estudiantes = ["Ana", "Luis", "Eva"]
notas = [95, 88, 92]

for pos, (nombre, nota) in enumerate(zip(estudiantes, notas, strict=True), start=1):
    print(f"{pos}. {nombre}: {nota} puntos")

boletin = dict(zip(estudiantes, notas))
print("Diccionario:", boletin)

extra = list(zip_longest(["A", "B", "C"], [10, 20], fillvalue="Pendiente"))
print("Con zip_longest:", extra)</textarea>
      </div>

      <p>
        En la línea 6 combinamos <code>enumerate</code> con <code>zip(..., strict=True)</code>: nota los paréntesis
        internos en <code>for pos, (nombre, nota)</code> para desempaquetar la tupla anidada que entrega <code>zip</code>.
        En la línea 9, <code>dict(zip(estudiantes, notas))</code> construye el diccionario directamente desde los pares.
      </p>
      <p>
        En la línea 12, <code>zip_longest</code> continúa hasta agotar la lista más larga, rellenando el hueco de
        <code>"C"</code> con <code>"Pendiente"</code> en vez de descartarlo silenciosamente.
      </p>

      <h2>1.3 Error deliberado: desajuste de longitud con <code>zip(..., strict=True)</code></h2>
      <p>
        Si dos listas paralelas deberían medir lo mismo pero una perdió un elemento por un bug previo, usar
        <code>strict=True</code> detiene la ejecución de inmediato con un <code>ValueError</code> descriptivo en lugar de
        perder datos en silencio:
      </p>

      <div class="code-block"><pre><code>nombres = ["Ana", "Luis"]
notas = [95, 88, 70]
list(zip(nombres, notas, strict=True))

# Traceback (most recent call last):
#   File "zip_err.py", line 3, in &lt;module&gt;
#     list(zip(nombres, notas, strict=True))
# ValueError: zip() argument 2 is longer than argument 1</code></pre></div>

      <p>
        El mensaje señala exactamente qué argumento sobró o faltó, convirtiendo un bug silencioso en un fallo claro. Cuando
        no puedas garantizar que las listas tengan exactamente la misma longitud porque provienen de fuentes externas
        distintas, combina <code>strict=True</code> con un bloque <code>try / except ValueError:</code> o decide
        explícitamente un valor de relleno con <code>zip_longest</code>.
      </p>

      <h2>1.4 Iteración inversa segura con <code>reversed()</code> y ordenación con <code>key=</code></h2>
      <p>
        Para recorrer una secuencia al revés sin copiarla ni mutarla usa <code>reversed(secuencia)</code> (evaluación
        perezosa <code>O(1)</code> en memoria). Para ordenar sin mutar el original usa <code>sorted(datos, key=criterio,
        reverse=True)</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="sorted_reversed.py" spellcheck="false">palabras = ["python", "c", "javascript", "go"]
print("Por longitud:", sorted(palabras, key=len))
print("Al revés:", list(reversed(palabras)))

alumnos = [{"nombre": "Luis", "nota": 82}, {"nombre": "Ana", "nota": 96}]
top = sorted(alumnos, key=lambda a: a["nota"], reverse=True)
print("Mejor alumno:", top[0])</textarea>
      </div>

      <p>
        En la línea 2 pasamos la función <code>len</code> (sin paréntesis) como <code>key=len</code> para que
        <code>sorted</code> compare por tamaño de palabra. En la línea 6, la función anónima
        <code>lambda a: a["nota"]</code> extrae la clave numérica de cada diccionario para ordenar de mayor a menor.
        Observa que <code>sorted()</code> siempre crea una lista nueva ordenada y deja intactas las colecciones
        originales, mientras que <code>reversed()</code> entrega un iterador en sentido inverso en tiempo constante sin
        copiar los datos.
      </p>
      <p>
        Combinar <code>enumerate</code>, <code>zip</code>, <code>reversed</code> y <code>sorted</code> transforma bucles
        largos llenos de índices en código declarativo que describe <em>qué</em> quieres lograr en lugar de <em>cómo</em>
        mover un puntero numérico.
      </p>

      <h3>Demo interactiva: Antes y después (no pythónico vs. pythónico)</h3>
      <div id="m11-before-after" class="viz-card"></div>

      <div class="callout">
        <div class="callout-title">Un objeto <code>zip()</code> o <code>enumerate()</code> se agota tras recorrerlo una vez</div>
        <p>
          Tanto <code>zip</code> como <code>enumerate</code> y <code>reversed</code> devuelven iteradores de un solo uso
          en memoria. Si necesitas reutilizar los pares varias veces en distintos bucles, conviértelo primero con
          <code>list(...)</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>reversed()</code> exige una secuencia reversible, no funciona en <code>set</code></div>
        <p>
          Puedes aplicar <code>reversed()</code> a listas, tuplas, strings y rangos, pero no a un conjunto
          (<code>set</code>) ni a iteradores genéricos porque no tienen orden indexado; lanzará <code>TypeError</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No uses <code>lista[::-1]</code> en listas gigantes solo para iterar</div>
        <p>
          El slice <code>lista[::-1]</code> crea una copia completa de la lista en memoria (<code>O(n)</code>), mientras que
          <code>reversed(lista)</code> recorre los elementos hacia atrás en <code>O(1)</code> de memoria adicional.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>enumerate(lista, 1)</code> solo cambia el número mostrado, no el índice real</div>
        <p>
          Usar <code>start=1</code> es ideal para mostrar posiciones humanas (1.º, 2.º, 3.º), pero recuerda que si luego
          accedes a <code>lista[indice]</code>, los índices reales de Python siguen empezando siempre en <code>0</code>
          hasta <code>len(lista) - 1</code>.
        </p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e11-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-2"></div>
    `
  },
  {
    id: "m11-leccion-2",
    title: "Lección 2. Comprensiones y conjuntos",
    isSub: true,
    html: `
      <h1>Módulo 11 · Lección 2: Comprensiones y conjuntos</h1>
      <p>
        En código estilo Java o C antiguo, transformar una lista filtrando elementos y quitando duplicados requiere
        inicializar una lista vacía, abrir un bucle <code>for</code>, añadir un <code>if</code> indentado, llamar a
        <code>.append()</code> y luego escribir otro bucle para verificar si cada elemento ya estaba guardado. Son diez
        líneas ruidosas para expresar una idea simple que distrae al lector de la verdadera regla de negocio.
      </p>
      <p>
        Python condensa ese patrón en <strong>comprensiones</strong> (de lista, diccionario y conjunto) y ofrece el tipo
        <strong><code>set</code></strong> con álgebra matemática y membresía en tiempo constante <code>O(1)</code>, haciendo que el
        código sea más breve, más rápido en CPython y mucho más expresivo.
      </p>

      <h2>2.1 Comprensiones de lista, diccionario y conjunto</h2>
      <p>
        Todas las comprensiones siguen la misma anatomía: expresión a la izquierda, bucle <code>for</code> en medio y
        filtro opcional <code>if</code> al final. Si colocas <code>if</code> al final, <strong>filtras</strong>; si
        colocas <code>a if cond else b</code> al principio, <strong>transformas</strong> cada elemento. Cambiando
        corchetes <code>[]</code> por llaves <code>{k: v ...}</code> o <code>{x ...}</code> obtienes diccionarios o
        conjuntos respectivamente.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="comprensiones.py" spellcheck="false">numeros = [-3, 0, 2, 5, 8]
positivos = [n for n in numeros if n > 0]
etiquetas = ["par" if n % 2 == 0 else "impar" for n in positivos]
print("Positivos:", positivos)
print("Etiquetas:", etiquetas)

cuadrados_dict = {n: n ** 2 for n in positivos}
longitudes_unicas = {len(p) for p in ["sol", "luna", "mar", "estrella"]}
print("Dict:", cuadrados_dict, "| Longitudes únicas:", longitudes_unicas)</textarea>
      </div>

      <p>
        En la línea 2 filtramos los mayores que cero; en la línea 3 transformamos cada número en <code>"par"</code> o
        <code>"impar"</code>. En la línea 7 construimos un diccionario en una sola pasada y en la línea 8 el conjunto
        <code>{len(p) for ...}</code> descarta automáticamente longitudes repetidas (<code>"sol"</code> y
        <code>"mar"</code> miden 3, así que <code>3</code> aparece una única vez).
      </p>
      <p>
        Fíjate en la regla clave para no confundir el orden del <code>if</code>: cuando filtras elementos (decidiendo
        cuáles entran y cuáles quedan fuera), el <code>if</code> va siempre al final; cuando transformas todos los
        elementos eligiendo entre dos valores posibles, la expresión condicional <code>A if cond else B</code> va siempre
        al principio antes del <code>for</code>.
      </p>

      <h2>2.2 Cuándo una comprensión mejora vs. cuándo perjudica la legibilidad</h2>
      <p>
        Una comprensión de 1 nivel con una condición simple es más rápida y legible que un <code>for</code> con
        <code>.append()</code>. Pero cuando anidas dos o tres <code>for</code> seguidos con múltiples <code>if</code>,
        el código se vuelve un jeroglífico difícil de depurar. Regla práctica: máximo 1–2 niveles y condiciones cortas; si
        supera una línea cómoda, vuelve al bucle <code>for</code> tradicional.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="legibilidad_comp.py" spellcheck="false">matriz = [[1, 2], [3, 4], [5, 6]]
# Aceptable (2 niveles simples para aplanar):
plana = [x for fila in matriz for x in fila if x % 2 == 0]
print("Pares aplanados:", plana)

# Mejor usar bucle normal cuando hay lógica compleja o múltiples pasos</textarea>
      </div>

      <p>
        En una comprensión anidada, el orden de los <code>for</code> es idéntico al de los bucles normales de izquierda a
        derecha: primero <code>for fila in matriz</code>, luego <code>for x in fila</code> y al final el filtro
        <code>if x % 2 == 0</code>. Si además necesitases manejar excepciones con <code>try-except</code> o actualizar
        contadores complejos en cada vuelta, no fuerces una comprensión: un bucle <code>for</code> clásico será mucho más
        mantenible.
      </p>

      <h2>2.3 Conjuntos (<code>set</code>), operaciones matemáticas y error <code>unhashable type</code></h2>
      <p>
        Al igual que las claves de un diccionario, un <code>set</code> usa una tabla hash interna: elimina duplicados al
        instante y verifica <code>x in conjunto</code> en tiempo promedio <strong><code>O(1)</code></strong> (frente a <code>O(n)</code> en una
        lista). Puedes crear conjuntos usando llaves <code>{1, 2, 3}</code> o convirtiendo cualquier iterable con
        <code>set(lista)</code>. Pero esa tabla hash exige que todos sus elementos sean <strong>inmutables
        (hashables)</strong>; intentar meter una lista dentro de un <code>set</code> lanza <code>TypeError</code>:
      </p>

      <div class="code-block"><pre><code>s = {[1, 2], [3, 4]}

# Traceback (most recent call last):
#   File "set_err.py", line 1, in &lt;module&gt;
#     s = {[1, 2], [3, 4]}
# TypeError: unhashable type: 'list'</code></pre></div>

      <p>
        Además, los conjuntos soportan operadores matemáticos directos: unión (<code>|</code>), intersección
        (<code>&amp;</code>), diferencia (<code>-</code>) y diferencia simétrica (<code>^</code>), evitando escribir
        bucles anidados para cruzar dos colecciones de elementos:
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="conjuntos_ops.py" spellcheck="false">backend = {"Python", "SQL", "Docker"}
frontend = {"HTML", "CSS", "Python"}

print("Unión (|):", backend | frontend)
print("Intersección (&):", backend & frontend)
print("Solo backend (-):", backend - frontend)
print("Exclusivos (^):", backend ^ frontend)
print("¿'SQL' en backend?:", "SQL" in backend)</textarea>
      </div>

      <p>
        Cada operador crea un conjunto nuevo sin mutar <code>backend</code> ni <code>frontend</code>. En la línea 5,
        <code>backend &amp; frontend</code> encuentra los lenguajes compartidos (<code>{"Python"}</code>); en la línea 6,
        <code>backend - frontend</code> conserva únicamente las tecnologías exclusivas de servidor; y en la línea 7,
        <code>^</code> devuelve los que están en uno u otro grupo pero no en ambos. Finalmente, la línea 8 consulta
        <code>"SQL" in backend</code> en tiempo promedio <code>O(1)</code> gracias a la tabla hash subyacente.
      </p>

      <h3>Diagrama de Venn interactivo</h3>
      <div id="m11-venn-viz" class="viz-card"></div>

      <h3>Juego: Convierte el bucle</h3>
      <div id="m11-loop-game" class="viz-card"></div>

      <div class="callout">
        <div class="callout-title"><code>{}</code> vacío crea un diccionario, nunca un conjunto</div>
        <p>
          Si escribes <code>unicos = {}</code> y luego llamas a <code>unicos.add(1)</code>, fallará con
          <code>AttributeError: 'dict' object has no attribute 'add'</code>. Para un conjunto vacío escribe siempre
          <code>set()</code> explícitamente.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No uses list comprehensions para ejecutar <code>print()</code></div>
        <p>
          Escribir <code>[print(x) for x in lista]</code> crea y descarta una lista llena de <code>None</code> en memoria
          desperdiciando recursos. Usa siempre un <code>for</code> normal para efectos secundarios como imprimir o escribir
          en archivos.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>set</code> no conserva el orden ni permite indexar <code>s[0]</code></div>
        <p>
          Si necesitas eliminar duplicados de una lista <em>conservando el orden original</em> de aparición, usa
          <code>list(dict.fromkeys(lista))</code> en lugar de <code>list(set(lista))</code>, ya que los diccionarios sí
          garantizan orden de inserción desde Python 3.7.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Diferencia de rendimiento: <code>x in set</code> vs. <code>x in list</code></div>
        <p>
          Si vas a buscar pertenencia miles de veces dentro de un bucle sobre un catálogo grande, convierte el catálogo a
          <code>set</code> una vez afuera para pasar de <code>O(n · m)</code> a <code>O(n + m)</code>, reduciendo procesos que tardaban
          minutos a apenas unas pocas milésimas de segundo.
        </p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e11-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-5"></div>
    `
  },
  {
    id: "m11-leccion-3",
    title: "Lección 3. Funciones incorporadas y desempaquetado",
    isSub: true,
    html: `
      <h1>Módulo 11 · Lección 3: Funciones incorporadas y desempaquetado</h1>
      <p>
        En muchos lenguajes, comprobar si al menos un elemento cumple una condición o si todos la cumplen obliga a declarar
        una bandera <code>encontrado = False</code>, abrir un bucle <code>for</code>, usar un <code>if</code> y añadir
        un <code>break</code>. De forma similar, intercambiar dos variables suele exigir una variable temporal
        <code>temp = a; a = b; b = temp</code>.
      </p>
      <p>
        Python elimina toda esa ceremonia mediante funciones integradas de orden superior (<code>any</code>,
        <code>all</code>, <code>min</code>/<code>max</code> con <code>key=</code>, <code>map</code>/<code>filter</code>)
        y un sistema de <strong>desempaquetado extendido</strong> sumamente expresivo.
      </p>

      <h2>3.1 <code>any()</code>, <code>all()</code>, <code>min()</code>/<code>max()</code> y <code>map</code>/<code>filter</code></h2>
      <p>
        <code>any(iterable)</code> devuelve <code>True</code> en cuanto encuentra el primer elemento verdadero, y
        <code>all(iterable)</code> devuelve <code>True</code> solo si todos son verdaderos; ambos aplican
        <strong>evaluación en cortocircuito</strong> cuando reciben una expresión generadora (sin corchetes), ahorrando
        memoria y tiempo. Además, <code>min()</code> y <code>max()</code> aceptan <code>key=</code> igual que
        <code>sorted()</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="builtins_pro.py" spellcheck="false">nums = [4, 7, 2, 9]
print("¿Alguno > 8?", any(n > 8 for n in nums))
print("¿Todos > 0?", all(n > 0 for n in nums))
print("¿all([]) es True?", all([]))

nombres = ["Ana", "Alejandra", "Luis"]
print("Más largo:", max(nombres, key=len))
print("Más corto:", min(nombres, key=len))</textarea>
      </div>

      <p>
        En la línea 2, <code>any(n &gt; 8 for n in nums)</code> usa un generador perezoso: evalúa elemento a elemento y se
        detiene en el <code>9</code> sin construir ninguna lista intermedia. En la línea 3, <code>all(n &gt; 0 for n in
        nums)</code> se detendría inmediatamente si hallara el primer número negativo o cero. En la línea 4 observa un caso
        borde famoso: <code>all([])</code> devuelve <code>True</code> (verdad vacua: no existe ningún elemento falso en una
        lista vacía), mientras que <code>any([])</code> devuelve <code>False</code>.
      </p>
      <p>
        En las líneas 7 y 8, pasar <code>key=len</code> a <code>max()</code> y <code>min()</code> evita escribir un bucle
        manual rastreando el máximo y su string asociado. Ten presente que si la lista estuviera vacía, <code>min()</code>
        y <code>max()</code> lanzarían <code>ValueError</code> salvo que pases <code>default=""</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="map_filter_vs_comp.py" spellcheck="false">precios = [10, 25, 40, 5]

# Con map y filter (devuelven iteradores perezosos):
con_iva = list(map(lambda p: round(p * 1.19, 2), precios))
caros = list(filter(lambda p: p >= 20, precios))

# Equivalente pythónico preferido (comprensiones):
con_iva_py = [round(p * 1.19, 2) for p in precios]
caros_py = [p for p in precios if p >= 20]

print("IVA:", con_iva_py, "| Caros:", caros_py)</textarea>
      </div>

      <p>
        <code>map()</code> y <code>filter()</code> son útiles cuando ya tienes una función con nombre como
        <code>list(map(int, cadenas))</code> o <code>list(map(str.strip, lineas))</code> porque evitan crear una función
        anónima extra. Sin embargo, cuando requieren escribir una <code>lambda</code>, la comunidad Python prefiere las
        comprensiones por ser más directas, legibles y evitar llamadas repetidas a funciones Python en cada vuelta.
      </p>
      <p>
        Ten en cuenta además que tanto <code>map()</code> como <code>filter()</code> devuelven iteradores perezosos de un
        solo uso: si quieres imprimirlos o reutilizarlos varias veces, conviértelos con <code>list(...)</code>.
      </p>

      <h2>3.2 Desempaquetado extendido, intercambio <code>a, b = b, a</code> y operador morsa</h2>
      <p>
        El desempaquetado con asterisco captura un número variable de elementos en una lista (<code>primero, *medio, ultimo
        = datos</code>), puedes ignorar posiciones irrelevantes usando <code>_</code> por convención, e intercambiar
        variables en una sola línea con <code>a, b = b, a</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="desempaquetado_morsa.py" spellcheck="false">a, b = 10, 20
a, b = b, a
print("Intercambiados:", a, b)

primero, *medio, ultimo = [10, 20, 30, 40, 50]
print("Extremos y centro:", primero, medio, ultimo)

nombre, _, rol = ("Ada", 999, "admin")
print(f"{nombre} ({rol})")

texto = "Python 3.12"
if (n := len(texto)) > 5:
    print(f"Texto largo ({n} caracteres)")</textarea>
      </div>

      <p>
        En la línea 2, Python evalúa primero la tupla derecha <code>(b, a)</code> y luego la asigna a <code>a, b</code> sin
        variable auxiliar. En la línea 5, <code>primero</code> recibe <code>10</code>, <code>ultimo</code> recibe
        <code>50</code> y <code>*medio</code> empaqueta lo restante en la lista <code>[20, 30, 40]</code>. En la línea 8,
        la variable <code>_</code> actúa como convención para descartar el ID numérico <code>999</code> sin crear nombres
        innecesarios.
      </p>
      <p>
        Finalmente, en la línea 12, el operador morsa <code>:=</code> guarda <code>len(texto)</code> en <code>n</code>
        dentro del mismo <code>if</code>, evitando calcular la longitud dos veces o repetir una consulta costosa antes de
        comprobar la condición.
      </p>

      <div class="interactive-widget" id="m11-unpack-lab">
        <div class="widget-title">Desempaquetador visual con <code>*</code> sobre <code>[10, 20, 30, 40, 50]</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-copy" data-upk="mid">a, *b, c</button>
          <button type="button" class="code-btn btn-viz-add" data-upk="head">*inicio, ultimo</button>
          <button type="button" class="code-btn btn-viz-mod" data-upk="tail">primero, *resto</button>
        </div>
        <div class="demo-code-line" id="m11-upk-code"></div>
        <div class="list-visualizer" id="m11-upk-cells"></div>
        <div id="m11-upk-legend" style="font-size:0.86rem;margin-top:6px;"></div>
      </div>

      <h2>3.3 Error deliberado: <code>ValueError: too many values to unpack</code></h2>
      <p>
        Cuando desempaquetas sin asterisco, la cantidad de variables a la izquierda debe coincidir exactamente con la
        longitud del iterable; de lo contrario Python lanza <code>ValueError</code>:
      </p>

      <div class="code-block"><pre><code>x, y = [10, 20, 30]

# Traceback (most recent call last):
#   File "unpack_err.py", line 1, in &lt;module&gt;
#     x, y = [10, 20, 30]
# ValueError: too many values to unpack (expected 2)</code></pre></div>

      <p>
        Si sabes que la lista puede traer elementos extra y solo te interesan los dos primeros, usa
        <code>x, y, *_ = [10, 20, 30]</code> para capturar y descartar el resto limpiamente. De igual forma, si la lista
        tuviera menos elementos de los esperados, Python lanzaría <code>ValueError: not enough values to unpack</code>.
      </p>

      <div class="callout">
        <div class="callout-title">Solo puedes usar un asterisco <code>*</code> por asignación</div>
        <p>
          Escribir <code>*a, *b = [1, 2, 3]</code> es ambiguo porque Python no sabría cuántos elementos asignar a cada
          lista y provoca <code>SyntaxError: multiple starred expressions in assignment</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con pasar una lista a <code>any()</code>/<code>all()</code> en vez de un generador</div>
        <p>
          <code>any([x &gt; 8 for x in gigante])</code> construye toda la lista booleana en memoria antes de revisar el
          primero, anulando por completo el ahorro del cortocircuito. Omite los corchetes internos:
          <code>any(x &gt; 8 for x in gigante)</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>*medio</code> siempre produce una <code>list</code>, aunque quede vacía</div>
        <p>
          En <code>a, *medio, b = (10, 20)</code>, incluso cuando el origen es una tupla y no sobra ningún elemento en el
          centro, <code>a</code> vale <code>10</code>, <code>b</code> vale <code>20</code> y <code>medio</code> recibe
          siempre una lista vacía <code>[]</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">El operador morsa <code>:=</code> exige paréntesis dentro de comparaciones</div>
        <p>
          Si escribes <code>if n := len(texto) &gt; 5:</code> sin paréntesis, Python evaluará primero la comparación y
          asignará a <code>n</code> el booleano <code>True</code> en lugar de la longitud numérica. Escribe siempre
          <code>if (n := len(texto)) &gt; 5:</code>.
        </p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e11-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-7"></div>
    `
  },
  {
    id: "m11-leccion-4",
    title: "Lección 4. match / case (Python 3.10+)",
    isSub: true,
    html: `
      <h1>Módulo 11 · Lección 4: match / case (Python 3.10+)</h1>
      <p>
        Cuando tu programa recibe comandos de usuario, mensajes JSON de una API o tuplas con distintas formas, escribir
        cadenas largas de <code>if isinstance(msg, dict) and "tipo" in msg and len(...)</code> se vuelve tedioso y
        frágil. Tienes que verificar la forma del dato, comprobar claves o longitudes y luego extraer manualmente cada
        campo en variables separadas, duplicando comprobaciones en cada rama.
      </p>
      <p>
        Introducido en <strong>Python 3.10</strong>, <code>match / case</code> no es un simple <code>switch</code> de C o
        Java: es <strong>coincidencia de patrones estructurales</strong> (<em>structural pattern matching</em>), capaz de
        inspeccionar la forma exacta de un objeto, validar tipos y extraer valores en variables locales en un solo paso
        declarativo y muy fácil de leer.
      </p>

      <h2>4.1 Patrones literales, combinación <code>|</code>, secuencias y guardas <code>if</code></h2>
      <p>
        Un bloque <code>match sujeto:</code> prueba sus ramas <code>case</code> de arriba hacia abajo y ejecuta únicamente
        la primera que coincida (no existe caída involuntaria como en C, así que jamás necesitas escribir
        <code>break</code>). Puedes combinar literales con <code>|</code> (<code>case 401 | 403:</code>), desestructurar
        listas o tuplas por forma y longitud (<code>case ["mover", x, y]:</code>), añadir condiciones booleanas extra con
        guardas <code>if</code> y cerrar con el comodín universal <code>case _:</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="match_secuencias.py" spellcheck="false">def analizar_punto(punto):
    match punto:
        case (0, 0):
            return "Origen"
        case (x, 0) | (0, x):
            return f"Sobre un eje en {x}"
        case (x, y) if x == y:
            return f"Diagonal en ({x}, {y})"
        case (x, y):
            return f"Punto libre ({x}, {y})"
        case _:
            return "No es un punto 2D"

for p in [(0, 0), (5, 0), (3, 3), (2, 7)]:
    print(p, "->", analizar_punto(p))</textarea>
      </div>

      <p>
        En la línea 5, <code>case (x, 0) | (0, x):</code> coincide con cualquier par donde al menos un componente sea
        <code>0</code>, enlazando automáticamente el otro número en <code>x</code> (ambos lados del <code>|</code> deben
        enlazar exactamente las mismas variables). En la línea 7, la guarda <code>if x == y</code> evalúa una condición
        adicional solo después de que la forma <code>(x, y)</code> coincidió.
      </p>
      <p>
        Si fallan los dos primeros casos y la guarda de la línea 7 es falsa, Python cae a la línea 9 (<code>case (x, y):</code>)
        o al comodín final <code>case _:</code> en la línea 11 si el dato ni siquiera era un par de dos elementos.
      </p>

      <h2>4.2 Patrones de mapeo con diccionarios y códigos HTTP</h2>
      <p>
        Con diccionarios, <code>case {"tipo": "error", "codigo": c}:</code> verifica que el objeto sea un mapeo, que
        contenga esas claves con los valores literales indicados y extrae <code>c</code> en una variable local. Además,
        los patrones de diccionario permiten claves adicionales no mencionadas (coincidencia parcial).
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="match_diccionarios.py" spellcheck="false">def procesar_evento(evento):
    match evento:
        case {"tipo": "click", "x": x, "y": y}:
            print(f"Clic en ({x}, {y})")
        case {"tipo": "error", "codigo": 401 | 403}:
            print("Error de autorización")
        case {"tipo": "error", "codigo": codigo}:
            print(f"Error general HTTP {codigo}")
        case _:
            print("Evento no reconocido")

procesar_evento({"tipo": "click", "x": 120, "y": 45, "boton": "izq"})
procesar_evento({"tipo": "error", "codigo": 403})</textarea>
      </div>

      <p>
        Observa la línea 12: el diccionario trae una clave extra <code>"boton": "izq"</code> y aun así coincide con la
        línea 3 porque los patrones de diccionario solo exigen que existan las claves listadas (a diferencia de las listas
        y tuplas, que exigen coincidencia exacta de longitud a menos que uses <code>*resto</code>). En la línea 5,
        <code>401 | 403</code> captura específicamente fallos de permisos antes de caer en el caso general de la línea 7.
      </p>

      <h2>4.3 La trampa mortal: usar una variable suelta como patrón</h2>
      <p>
        Este es el bug silencioso más famoso de <code>match / case</code>. Si escribes un nombre simple sin punto dentro de
        un <code>case</code> (como <code>case ESTADO_OK:</code>), Python <strong>NO</strong> compara contra esa variable:
        la interpreta como un nombre comodín que <strong>captura cualquier valor y lo sobrescribe</strong>:
      </p>

      <div class="code-block"><pre><code>ESTADO_OK = 200
codigo = 404

match codigo:
    case ESTADO_OK:   # ¡TRAMPA! Captura 404 dentro de ESTADO_OK y siempre entra aquí
        print("Todo bien (¡FALSO!):", ESTADO_OK)
    case _:
        print("Error")</code></pre></div>

      <p>
        Para comparar contra constantes con nombre dentro de <code>match</code>, debes usar un atributo con punto (por
        ejemplo una clase o <code>Enum</code> como <code>case Estado.OK:</code>) para indicar consulta en lugar de
        asignación de variable. Veámoslo funcionando correctamente en la práctica:
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="match_enum_const.py" spellcheck="false">class Estado:
    OK = 200
    NO_ENCONTRADO = 404

def revisar(codigo):
    match codigo:
        case Estado.OK:
            return "Operación exitosa"
        case Estado.NO_ENCONTRADO:
            return "Recurso no encontrado"
        case otro:
            return f"Otro código: {otro}"

print(revisar(404))
print(revisar(500))</textarea>
      </div>

      <p>
        Gracias al punto en <code>Estado.OK</code>, Python sabe que debe consultar el valor de esa constante y compararlo
        con <code>codigo</code> en lugar de crear una variable de captura nueva. Y en la línea 11, <code>case otro:</code>
        funciona como comodín con nombre cuando sí quieres capturar y mostrar el valor desconocido recibido, a diferencia
        de <code>case _:</code> que lo descarta sin crear ninguna variable.
      </p>
      <p>
        También puedes combinar patrones de secuencia con el asterisco, igual que en el desempaquetado:
        <code>case ["log", nivel, *mensajes]:</code> captura los dos primeros elementos y agrupa todos los argumentos
        restantes en la lista <code>mensajes</code>, ideal para analizadores de comandos de consola o intérpretes simples.
      </p>

      <h3>Demo interactiva: Clasificador de comandos con <code>match</code></h3>
      <div id="m11-match-demo" class="viz-card"></div>

      <div class="callout">
        <div class="callout-title">No uses <code>match/case</code> para simples comparaciones numéricas</div>
        <p>
          Si solo evalúas rangos como <code>edad &gt;= 18</code> o dos valores simples, <code>if-elif-else</code> es más
          corto, claro y directo. Reserva <code>match</code> para formas estructurales complejas (tuplas, listas,
          diccionarios o clases).
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Ordena los <code>case</code> del más específico al más general</div>
        <p>
          Si pones <code>case (x, y):</code> arriba de <code>case (0, 0):</code>, el primero atrapará todos los pares de
          dos elementos y el segundo jamás se ejecutará (código muerto inalcanzable).
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>case _:</code> siempre debe ir al final</div>
        <p>
          Como <code>_</code> coincide con cualquier valor sin restricciones, colocar un <code>case</code> debajo de
          <code>case _:</code> lanza <code>SyntaxError: wildcard makes remaining patterns unreachable</code> antes de
          ejecutar el programa.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>match/case</code> requiere Python 3.10 o superior</div>
        <p>
          Si tu código debe correr en servidores antiguos con Python 3.8 o 3.9, <code>match</code> lanzará
          <code>SyntaxError</code> porque esas versiones no conocen esa palabra clave; usa <code>if-elif-else</code> o
          diccionarios de despacho en esos entornos.
        </p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e11-8"></div>
    `
  },
  {
    id: "m11-resumen",
    title: "Resumen del Módulo 11",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 11: Python Pythónico</h1>
      <h2>Insignias del Módulo 11</h2>
      <div id="m11-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m11-b1">
          <div class="mod-badge-title">🐍 Pythónico</div>
          <div class="mod-badge-desc">Completa las Lecciones 1 y 2 o los ejercicios E11.1 a E11.4.</div>
        </div>
        <div class="mod-badge" data-badge-id="m11-b2">
          <div class="mod-badge-title">⭕ Teórico de conjuntos</div>
          <div class="mod-badge-desc">Completa el ejercicio E11.5 (Amigos en común).</div>
        </div>
        <div class="mod-badge" data-badge-id="m11-b3">
          <div class="mod-badge-title">🎯 Coincidencia perfecta</div>
          <div class="mod-badge-desc">Completa la Lección 4 o el ejercicio E11.8 (<code>match/case</code>).</div>
        </div>
      </div>

      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m11-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m11-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h2>Quiz final del Módulo 11 (10 preguntas)</h2>
      <div id="mod11-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">1. ¿Qué hace <code>enumerate(lista, start=1)</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q1" value="a" /> Ordena la lista.</label><label class="quiz-option"><input type="radio" name="m11q1" value="b" /> Devuelve pares <code>(indice, valor)</code> empezando en 1.</label><label class="quiz-option"><input type="radio" name="m11q1" value="c" /> Elimina duplicados.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">2. ¿Qué ocurre con <code>zip(a, b)</code> si <code>a</code> tiene 5 elementos y <code>b</code> tiene 3?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q2" value="a" /> Se detiene al llegar a 3 pares.</label><label class="quiz-option"><input type="radio" name="m11q2" value="b" /> Lanza <code>IndexError</code>.</label><label class="quiz-option"><input type="radio" name="m11q2" value="c" /> Rellena con ceros.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿Cuál es una comprensión de diccionario válida?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q3" value="a" /> <code>[k: v for k, v in items]</code></label><label class="quiz-option"><input type="radio" name="m11q3" value="b" /> <code>{k for k in items}</code></label><label class="quiz-option"><input type="radio" name="m11q3" value="c" /> <code>{k: v for k, v in items}</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">4. ¿Qué operador calcula la intersección de dos conjuntos <code>A</code> y <code>B</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q4" value="a" /> <code>|</code></label><label class="quiz-option"><input type="radio" name="m11q4" value="b" /> <code>&amp;</code></label><label class="quiz-option"><input type="radio" name="m11q4" value="c" /> <code>^</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">5. ¿Qué devuelve <code>all([True, False, True])</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q5" value="a" /> <code>False</code></label><label class="quiz-option"><input type="radio" name="m11q5" value="b" /> <code>True</code></label><label class="quiz-option"><input type="radio" name="m11q5" value="c" /> <code>None</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. Tras <code>a, *b, c = [1, 2, 3, 4]</code>, ¿qué vale <code>b</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q6" value="a" /> <code>2</code></label><label class="quiz-option"><input type="radio" name="m11q6" value="b" /> <code>(2, 3)</code></label><label class="quiz-option"><input type="radio" name="m11q6" value="c" /> <code>[2, 3]</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">7. ¿Cómo fusionas dos diccionarios <code>d1</code> y <code>d2</code> en Python 3.9+?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q7" value="a" /> <code>d1 + d2</code></label><label class="quiz-option"><input type="radio" name="m11q7" value="b" /> <code>d1 | d2</code></label><label class="quiz-option"><input type="radio" name="m11q7" value="c" /> <code>d1 &amp; d2</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">8. ¿Para qué sirve el operador <code>:=</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q8" value="a" /> Asignar un valor a una variable dentro de una expresión.</label><label class="quiz-option"><input type="radio" name="m11q8" value="b" /> Comparar identidad.</label><label class="quiz-option"><input type="radio" name="m11q8" value="c" /> Crear una tupla.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. En <code>match x:</code>, ¿qué patrón actúa como comodín por defecto?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q9" value="a" /> <code>case default:</code></label><label class="quiz-option"><input type="radio" name="m11q9" value="b" /> <code>case else:</code></label><label class="quiz-option"><input type="radio" name="m11q9" value="c" /> <code>case _:</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">10. ¿Qué ventaja clave tiene un <code>set</code> sobre una <code>list</code> para comprobar <code>x in coleccion</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m11q10" value="a" /> Mantiene índices numéricos.</label><label class="quiz-option"><input type="radio" name="m11q10" value="b" /> Búsqueda casi instantánea (O(1)) y sin duplicados.</label><label class="quiz-option"><input type="radio" name="m11q10" value="c" /> Permite elementos mutables dentro.</label></div></div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
    `
  }
];
