/**
 * Módulo 11 (Extra / Intermedio): Python Pythónico (Migrado a plantilla v2).
 */
window.MOD11_DATA = [
  {
    id: "m11-leccion-1",
    title: "Lección 1. Recorrer con elegancia",
    isSub: true,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m5-leccion-1">Listas (M5-L1)</a>, <a href="#m6-leccion-1">Bucles for (M6-L1)</a> y <a href="#m7-leccion-1">Funciones (M7-L1)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Recorrer secuencias con índices claros usando <code>enumerate(..., start=1)</code> sin contadores manuales.</li>
            <li>Combinar varias colecciones en paralelo con <code>zip()</code> y detectar desajustes con <code>strict=True</code>.</li>
            <li>Ordenar e invertir secuencias sin mutar la colección original mediante <code>sorted()</code> y <code>reversed()</code>.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 11 · Lección 1: Recorrer con elegancia</h1>

      <p>Imagina que cronometras la llegada de los atletas en la Maratón de Buenos Aires y guardas dos listas separadas: los nombres de quienes cruzan la meta y sus tiempos en minutos. Si aprendiste a programar en otro lenguaje, tu primer impulso será declarar un contador <code>i = 0</code>, recorrer <code>range(len(corredores))</code> y consultar <code>corredores[i]</code> y <code>tiempos[i]</code> en cada vuelta. Ese código funciona, pero llena la pantalla de mecánica innecesaria y facilita errores de índice fuera de rango. En Python existe una forma más directa y expresiva de escribir la misma intención: el estilo <strong>pythónico</strong>.</p>

      <h2>1. Índices sin contadores manuales con <code>enumerate()</code></h2>
      <p>Antes de adoptar el atajo, conviene ver la versión larga para apreciar qué problema resuelve. Cuando necesitas mostrar la posición de cada elemento junto a su valor, el patrón clásico construye un rango de enteros y accede a la lista mediante corchetes:</p>
      <pre><code># Forma larga (clásica con range + len)
corredores = ["Camila", "Mateo", "Valentina"]
for i in range(len(corredores)):
    print(f"{i + 1}. {corredores[i]}")</code></pre>
      <p>Con <code>enumerate(iterable, start=1)</code>, Python produce directamente pares <code>(posicion, elemento)</code> en cada vuelta del bucle. Desaparece la variable contador, no llamas a <code>len()</code> y lees la intención de inmediato. El parámetro opcional <code>start</code> fija el número inicial: por defecto vale <code>0</code>, pero para listados dirigidos a personas pasar <code>start=1</code> elimina los <code>i + 1</code> repartidos por el cuerpo. Ten presente que <code>start</code> solo ajusta el número que entrega el iterador; los índices internos de la lista original no cambian.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente pasamos <code>start=1</code> a <code>enumerate(corredores, start=1)</code>. ¿Qué puesto aparecerá junto a <code>"Valentina"</code>? ¿Se habrá modificado la lista <code>corredores</code> al terminar el bucle?</p>
      </details>

      <div class="code-playground" data-filename="enumerate_demo.py">
        <textarea class="code-editor" spellcheck="false">corredores = ["Camila", "Mateo", "Valentina"]

for puesto, nombre in enumerate(corredores, start=1):
    print(f"Puesto {puesto}: {nombre}")

print("Lista intacta:", corredores)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Cambia <code>start=1</code> por <code>start=101</code> para simular dorsales oficiales de carrera y comprueba que la lista <code>corredores</code> permanece idéntica. Luego prueba recorrer <code>for par in enumerate(corredores, start=1):</code> sin desempaquetar para inspeccionar las tuplas que entrega <code>enumerate()</code> en cada iteración.</p>
      </div>

      <h2>2. Recorrer colecciones en paralelo con <code>zip()</code></h2>
      <p>Cuando dos o más listas almacenan columnas relacionadas por posición —por ejemplo, ciudades sudamericanas y sus temperaturas máximas del día—, la forma larga vuelve a depender de índices manuales y se rompe con <code>IndexError</code> si la segunda lista es más corta:</p>
      <pre><code># Forma larga (frágil si cambian las longitudes)
ciudades = ["Quito", "Bogotá", "Lima"]
temperaturas = [19, 18, 24]
for i in range(len(ciudades)):
    print(ciudades[i], temperaturas[i])</code></pre>
      <p>La función incorporada <code>zip(a, b)</code> empareja los elementos correspondientes de ambos iterables como el cierre de una chaqueta, y funciona igual con tres o más colecciones. Por defecto, si una lista es más corta, <code>zip()</code> se detiene en silencio al agotar la más corta. Desde Python 3.10 puedes pasar <code>strict=True</code> para exigir que todas tengan exactamente el mismo largo y descubrir datos faltantes al instante en lugar de perder registros sin aviso.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>La lista <code>ciudades</code> tiene cuatro elementos y <code>temperaturas</code> solo tres. ¿Cuántas líneas imprimirá el bucle con <code>zip(ciudades, temperaturas)</code> sin <code>strict=True</code>?</p>
      </details>

      <div class="code-playground" data-filename="zip_demo.py">
        <textarea class="code-editor" spellcheck="false">ciudades = ["Quito", "Bogotá", "Lima", "La Paz"]
temperaturas = [19, 18, 24]

for ciudad, temp in zip(ciudades, temperaturas):
    print(f"{ciudad}: {temp} °C")</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: truncamiento silencioso en <code>zip()</code></div>
        <p>Si una columna pierde un registro por error, <code>zip()</code> sin <code>strict=True</code> descarta los elementos sobrantes en silencio. Cuando esperes colecciones emparejadas uno a uno, usa <code>zip(a, b, strict=True)</code>: en Python 3.12 el intérprete avisa de inmediato con <code>ValueError: zip() argument 2 is shorter than argument 1</code>. Recuerda además que tanto <code>zip()</code> como <code>enumerate()</code> devuelven iteradores de un solo uso: una vez recorridos se agotan.</p>
      </div>

      <div class="code-playground" data-filename="zip_strict_error.py" data-expected-error="ValueError">
        <textarea class="code-editor" spellcheck="false">ciudades = ["Quito", "Bogotá", "Lima", "La Paz"]
temperaturas = [19, 18, 24]

for ciudad, temp in zip(ciudades, temperaturas, strict=True):
    print(ciudad, temp)</textarea>
      </div>

      <h2>3. Ordenar sin mutar con <code>sorted()</code> y <code>reversed()</code></h2>
      <p>El método <code>lista.sort()</code> reordena la lista en el mismo espacio de memoria y devuelve <code>None</code>. Cuando necesitas conservar el orden original —por ejemplo, una bitácora de despachos ordenada por hora de llegada— conviene usar <code>sorted(iterable, key=..., reverse=...)</code>, que acepta cualquier iterable y devuelve siempre una <strong>lista nueva</strong>. El parámetro <code>key</code> recibe una función que extrae la clave de comparación de cada elemento.</p>
      <p>De manera parecida, <code>reversed(secuencia)</code> permite recorrer una lista o tupla del final hacia el principio sin crear una copia completa con <code>lista[::-1]</code>, lo que ahorra memoria en colecciones grandes. Además, el algoritmo de ordenamiento de Python (<em>Timsort</em>) es <strong>estable</strong>: si dos envíos tienen exactamente el mismo peso, conservan su orden relativo original. Conviene recordar también que <code>reversed()</code> requiere una secuencia con tamaño y orden definidos, por lo que funciona con listas, tuplas y cadenas, pero no con conjuntos (<code>set</code>). Si necesitas recorrer un resultado de <code>zip()</code> o <code>enumerate()</code> más de una vez, conviértelo primero con <code>list(...)</code> antes de iterar.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Ordenamos <code>envios</code> por <code>"peso_kg"</code> con <code>reverse=True</code>. ¿Qué ciudad saldrá en el puesto 1 y cuál seguirá siendo el primer elemento de <code>envios</code> al final del programa?</p>
      </details>

      <div class="code-playground" data-filename="sorted_reversed.py">
        <textarea class="code-editor" spellcheck="false">envios = [
    {"destino": "Valparaíso", "peso_kg": 4.2},
    {"destino": "Mendoza", "peso_kg": 1.8},
    {"destino": "Córdoba", "peso_kg": 7.5},
]

def obtener_peso(envio):
    return envio["peso_kg"]

por_peso = sorted(envios, key=obtener_peso, reverse=True)
for pos, e in enumerate(por_peso, start=1):
    print(f"{pos}. {e['destino']} ({e['peso_kg']} kg)")

print("Original intacto:", envios[0]["destino"])
inverso = []
for e in reversed(envios):
    inverso.append(e["destino"])
print("En orden inverso:", inverso)</textarea>
      </div>

      <details class="under-the-hood">
        <summary>¿Y las funciones anónimas <code>lambda</code> dentro de <code>key=</code>?</summary>
        <p>En código profesional verás con frecuencia expresiones cortas con <code>lambda</code> pasadas a <code>key=</code>. Aquí usamos funciones nombradas con <code>def</code> para que la regla de ordenamiento sea explícita y fácil de probar; aprenderás <code>lambda</code> a fondo en <a href="#m12-leccion-1">Programación funcional (M12-L1)</a>.</p>
      </details>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: asignar el retorno de <code>lista.sort()</code></div>
        <p>Escribir <code>ordenadas = notas.sort()</code> guarda <code>None</code> en <code>ordenadas</code> porque <code>.sort()</code> muta la lista original y no devuelve nada. Cuando quieras una nueva lista ordenada sin alterar la original, utiliza siempre <code>sorted(notas)</code>.</p>
      </div>

      <h3>Comparador interactivo: antes y después</h3>
      <p>Compara en el panel cómo se reduce el ruido visual al reemplazar contadores manuales por herramientas idiomáticas:</p>
      <div id="m11-before-after" class="viz-card"></div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué ventaja directa aporta <code>enumerate(lista, start=1)</code> frente a <code>range(len(lista))</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: enumerate() nunca ordena la secuencia; para eso está sorted()."><input type="radio" name="m11l1q1" value="a" /> Ordena la lista automáticamente.</label>
          <label class="quiz-option" data-feedback="¡Correcto! enumerate() entrega pares (posicion, valor) y start=1 evita sumar 1 a mano en cada iteración."><input type="radio" name="m11l1q1" value="b" /> Entrega directamente el número de posición y el valor sin indexar manualmente.</label>
          <label class="quiz-option" data-feedback="Incorrecto: enumerate() no elimina duplicados; para unicidad se usa set()."><input type="radio" name="m11l1q1" value="c" /> Elimina elementos repetidos mientras recorre.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M10) Al escribir una prueba en <code>unittest.TestCase</code> para verificar la lista devuelta por <code>sorted()</code>, ¿qué aserción conviene usar?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M10: assertEqual(actual, esperado) verifica igualdad exacta y muestra una diferencia clara cuando falla."><input type="radio" name="m11l1q2" value="a" /> <code>self.assertEqual(resultado, esperado)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: print() solo imprime texto y no hace fallar la prueba unitaria."><input type="radio" name="m11l1q2" value="b" /> <code>print(resultado == esperado)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: sorted() devuelve una lista nueva, no None (quien devuelve None es lista.sort())."><input type="radio" name="m11l1q2" value="c" /> <code>self.assertIsNone(resultado)</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Tienes dos listas de precios y productos que deberían tener el mismo largo. ¿Cómo detectas inmediatamente si falta un dato?</p>
          <label class="quiz-option" data-feedback="Incorrecto: sin strict=True, zip() descarta en silencio los elementos sobrantes."><input type="radio" name="m11l1q3" value="a" /> Usando <code>zip(productos, precios)</code> sin argumentos extra.</label>
          <label class="quiz-option" data-feedback="Incorrecto: reversed() solo recorre una secuencia al revés; no compara dos longitudes."><input type="radio" name="m11l1q3" value="b" /> Usando <code>reversed(productos)</code>.</label>
          <label class="quiz-option" data-feedback="¡Correcto! zip(..., strict=True) exige que todos los iterables midan lo mismo y lanza ValueError si difieren."><input type="radio" name="m11l1q3" value="c" /> Usando <code>zip(productos, precios, strict=True)</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li><code>enumerate(seq, start=1)</code> reemplaza el patrón ruidoso <code>for i in range(len(seq))</code>.</li>
          <li><code>zip(a, b)</code> recorre varias secuencias en paralelo; añade <code>strict=True</code> si deben medir lo mismo.</li>
          <li><code>sorted(iterable, key=fn)</code> devuelve una nueva lista sin mutar la colección original.</li>
          <li><code>reversed(seq)</code> recorre en sentido inverso sin copiar toda la lista en memoria.</li>
          <li>Usar funciones nombradas en <code>key=</code> mantiene las reglas de orden fáciles de leer y probar.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m11-leccion-2">Lección 2</a> pasarás de bucles que construyen colecciones a comprensiones de listas, diccionarios y conjuntos (<code>set</code>).</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e11-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-2"></div>
`
  },
  {
    id: "m11-leccion-2",
    title: "Lección 2. Comprensiones y conjuntos",
    isSub: true,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 30 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m5-leccion-1">Listas (M5-L1)</a>, <a href="#m5-leccion-4">Diccionarios (M5-L4)</a> y <a href="#m11-leccion-1">Lección 1 (M11-L1)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Convertir bucles de acumulación simples en comprensiones de listas, diccionarios y conjuntos.</li>
            <li>Evaluar cuándo una comprensión empeora la legibilidad y conviene volver al bucle <code>for</code> clásico.</li>
            <li>Usar conjuntos (<code>set</code>) y sus operadores algebraicos (<code>|</code>, <code>&amp;</code>, <code>-</code>, <code>^</code>) evitando errores de hashabilidad e indexado.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 11 · Lección 2: Comprensiones y conjuntos</h1>

      <p>En una cafetería de especialidad en Bogotá revisas los pedidos del turno de la mañana: quieres filtrar solo las bebidas con precio igual o superior a 10 000 pesos, aplicarles un diez por ciento de descuento y saber qué clientes compraron en ambas sucursales sin repetir nombres. Con bucles clásicos declaras listas vacías, encadenas llamadas a <code>.append()</code> y haces búsquedas lineales lentas. Las <strong>comprensiones</strong> describen la transformación como una fórmula declarativa, y los <strong>conjuntos</strong> (<code>set</code>) eliminan duplicados y responden consultas de pertenencia casi al instante.</p>

      <h2>1. Comprensiones de listas: de bucle <code>for</code> a una expresión</h2>
      <p>Mira primero la forma larga para filtrar y transformar una lista. Declaras una lista vacía, recorres los elementos, evalúas una condición y llamas a <code>append()</code> en cada coincidencia:</p>
      <pre><code># Forma larga (bucle de acumulación)
precios = [8500, 12000, 15500, 9000]
con_descuento = []
for p in precios:
    if p &gt;= 10000:
        con_descuento.append(int(p * 0.9))</code></pre>
      <p>La comprensión de lista condensa exactamente esa receta en una sola expresión: <code>[expresion for elemento in iterable if condicion]</code>. Se lee de izquierda a derecha: primero qué valor quieres construir, después de qué iterable proviene cada elemento y por último el filtro opcional. Además de ser más concisa, suele ejecutarse más rápido porque Python optimiza la construcción interna de la lista sin buscar el método <code>.append</code> en cada vuelta.</p>
      <p>Conviene distinguir dos posiciones del <code>if</code> dentro de una comprensión. Cuando el <code>if</code> va al <strong>final</strong>, decide qué elementos entran y cuáles se descartan. Cuando necesitas transformar <em>todos</em> los elementos eligiendo entre dos valores distintos, usas una expresión condicional al <strong>principio</strong>: <code>["caro" if p &gt;= 10000 else "normal" for p in precios]</code>. Mantener esa diferencia clara evita errores de sintaxis muy frecuentes al empezar.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente recorremos <code>range(1, 9)</code> filtrando los números pares y elevándolos al cuadrado. ¿Cuántos valores tendrá <code>cuadrados_pares</code> y cuál será el último?</p>
      </details>

      <div class="code-playground" data-filename="comprensiones.py">
        <textarea class="code-editor" spellcheck="false">precios = [8500, 12000, 15500, 9000]
con_descuento = [int(p * 0.9) for p in precios if p >= 10000]
print("Con descuento:", con_descuento)

cuadrados_pares = [n ** 2 for n in range(1, 9) if n % 2 == 0]
print("Cuadrados pares:", cuadrados_pares)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Agrega una comprensión nueva llamada <code>economicos</code> que conserve los precios menores a <code>10000</code> sumándoles <code>500</code> pesos de empaque, e imprímela. Luego prueba quitar la cláusula <code>if</code> para observar que el filtro es completamente opcional.</p>
      </div>

      <h2>2. Comprensiones de diccionarios y límite de legibilidad</h2>
      <p>La misma idea funciona con llaves y dos puntos para construir diccionarios: <code>{clave: valor for ...}</code>. Resulta ideal para convertir monedas, normalizar claves o invertir mapas uno a uno. Sin embargo, una comprensión <em>no</em> es un concurso para meter cinco responsabilidades en una línea. Regla práctica: si necesitas más de dos filtros, lógica con efectos secundarios como <code>print()</code> o bucles anidados difíciles de leer en voz alta, la solución más pythónica sigue siendo el bucle <code>for</code> tradicional.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Al invertir <code>monedas = {"CL": "peso", "PE": "sol", "UY": "peso"}</code> con <code>{v: k for k, v in monedas.items()}</code>, ¿cuántas claves quedarán en el diccionario invertido y qué país conservará <code>"peso"</code>?</p>
      </details>

      <div class="code-playground" data-filename="legibilidad_comp.py">
        <textarea class="code-editor" spellcheck="false">tarifas_usd = {"cafe": 3.5, "te": 2.0, "pastel": 4.5}
tarifas_clp = {prod: round(usd * 950) for prod, usd in tarifas_usd.items()}
print("Tarifas CLP:", tarifas_clp)

monedas = {"CL": "peso", "PE": "sol", "UY": "peso"}
invertido = {v: k for k, v in monedas.items()}
print("Invertido (colisión de valor):", invertido)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: colisión de valores y efectos secundarios</div>
        <p>Las claves de un diccionario son únicas: al invertir <code>monedas</code>, <code>"UY"</code> sobrescribe en silencio a <code>"CL"</code> porque ambas tenían el valor <code>"peso"</code>. Evita también escribir <code>[print(x) for x in lista]</code>: crea una lista inútil llena de <code>None</code> solo para ejecutar un efecto secundario.</p>
      </div>

      <p>También puedes combinar <code>zip()</code> con una comprensión de diccionario para emparejar encabezados y valores en una línea: <code>{clave: valor for clave, valor in zip(productos, precios, strict=True)}</code>. Si el resultado supera los 80 o 90 caracteres, pártelo en varias líneas indentadas o vuelve a un bucle clásico; el objetivo siempre es que otra persona del equipo comprenda el código en la primera lectura.</p>

      <h3>Juego interactivo: elige la forma más pythónica</h3>
      <div id="m11-loop-game" class="viz-card"></div>

      <h2>3. Conjuntos (<code>set</code>), operaciones algebraicas y errores reales</h2>
      <p>Un <code>set</code> almacena elementos únicos, sin índice numérico y con comprobación de pertenencia <code>x in conjunto</code> en tiempo promedio <strong>O(1)</strong> (en una lista, buscar recorre elemento por elemento en O(n)). Puedes crearlo con <code>set(lista)</code>, con literales <code>{"rojo", "azul"}</code> o con una <strong>comprensión de conjunto</strong> <code>{nombre[0] for nombre in nombres}</code>. Además soporta directamente los operadores de teoría de conjuntos: unión (<code>|</code>), intersección (<code>&amp;</code>), diferencia (<code>-</code>) y diferencia simétrica (<code>^</code>).</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Dados los clubes de lectura <code>club_norte</code> y <code>club_sur</code>, ¿qué nombres devuelve la diferencia simétrica <code>club_norte ^ club_sur</code> y por qué llamamos a <code>sorted(...)</code> antes de imprimir?</p>
      </details>

      <div class="code-playground" data-filename="conjuntos_ops.py">
        <textarea class="code-editor" spellcheck="false">club_norte = {"Ana", "Diego", "Sofía"}
club_sur = {"Sofía", "Mateo", "Diego"}

print("Unión (|):", sorted(club_norte | club_sur))
print("Intersección (&):", sorted(club_norte & club_sur))
print("Solo norte (-):", sorted(club_norte - club_sur))
print("Exclusivos (^):", sorted(club_norte ^ club_sur))

iniciales = {nombre[0] for nombre in (club_norte | club_sur)}
print("Iniciales únicas:", sorted(iniciales))</textarea>
      </div>

      <p>¿Por qué llamamos a <code>sorted(...)</code> antes de imprimir un conjunto en el ejemplo anterior? Porque un <code>set</code> almacena sus elementos en una tabla hash interna y el orden de recorrido puede cambiar entre ejecuciones de Python. En tu lógica de negocio aprovechas la búsqueda instantánea <code>cliente in vip</code>, y cuando necesitas mostrar resultados reproducibles en pantalla o en pruebas unitarias, ordenas la salida explícitamente con <code>sorted()</code>.</p>

      <h3>Explorador interactivo de diagramas de Venn</h3>
      <div id="m11-venn-viz" class="viz-card"></div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: <code>{}</code> es un <code>dict</code> y un <code>set</code> no admite listas ni índices</div>
        <p>Un par de llaves vacías <code>{}</code> siempre crea un diccionario, nunca un conjunto; escribe <code>set()</code> para un conjunto vacío. Además, un <code>set</code> solo acepta elementos inmutables (hashables): intentar guardar una lista lanza <code>TypeError: unhashable type: 'list'</code>, e intentar indexar <code>s[0]</code> lanza <code>TypeError: 'set' object is not subscriptable</code>.</p>
      </div>

      <div class="code-playground" data-filename="set_errores.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">coordenadas = {[10, 20], [30, 40]}
print(coordenadas)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>En el playground anterior, cambia las listas <code>[10, 20]</code> y <code>[30, 40]</code> por tuplas <code>(10, 20)</code> y <code>(30, 40)</code> y vuelve a ejecutarlo: como las tuplas de enteros son inmutables y hashables, Python construye el conjunto sin lanzar <code>TypeError</code>.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">1. ¿Cómo se crea un conjunto vacío en Python?</p>
          <label class="quiz-option" data-feedback="Incorrecto: {} vacío siempre crea un diccionario (dict), nunca un conjunto."><input type="radio" name="m11l2q1" value="a" /> <code>{}</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: [] crea una lista vacía, no un conjunto."><input type="radio" name="m11l2q1" value="b" /> <code>[]</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Para un conjunto vacío debes llamar siempre a set()."><input type="radio" name="m11l2q1" value="c" /> <code>set()</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M10) ¿Qué herramienta de <code>unittest</code> usarías para verificar que intentar meter una lista en un <code>set</code> lanza <code>TypeError</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: assertTrue no captura excepciones; la prueba abortaría con error."><input type="radio" name="m11l2q2" value="a" /> <code>self.assertTrue(...)</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M10: with self.assertRaises(TypeError): comprueba que se lance exactamente esa excepción."><input type="radio" name="m11l2q2" value="b" /> <code>with self.assertRaises(TypeError):</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: assertAlmostEqual sirve para comparar flotantes con tolerancia."><input type="radio" name="m11l2q2" value="c" /> <code>self.assertAlmostEqual(...)</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. Si quieres los clientes que compraron en la tienda A o en la tienda B, pero NO en ambas, ¿qué operador de conjuntos aplicas?</p>
          <label class="quiz-option" data-feedback="¡Correcto! El operador ^ (diferencia simétrica) devuelve los elementos exclusivos de uno solo de los conjuntos."><input type="radio" name="m11l2q3" value="a" /> <code>a ^ b</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: &amp; calcula la intersección (solo quienes compraron en ambas tiendas)."><input type="radio" name="m11l2q3" value="b" /> <code>a &amp; b</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: | calcula la unión completa, incluyendo a quienes compraron en ambas."><input type="radio" name="m11l2q3" value="c" /> <code>a | b</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li>Una comprensión de lista <code>[expr for x in seq if cond]</code> sustituye bucles sencillos de filtrado y transformación.</li>
          <li>Las comprensiones de diccionario <code>{k: v for ...}</code> y de conjunto <code>{x for ...}</code> siguen la misma estructura.</li>
          <li>Si una comprensión pierde claridad o tiene efectos secundarios, vuelve al bucle <code>for</code> clásico.</li>
          <li>Los conjuntos (<code>set</code>) eliminan duplicados, ofrecen pertenencia en O(1) y soportan <code>|</code>, <code>&amp;</code>, <code>-</code> y <code>^</code>.</li>
          <li>Solo los tipos inmutables y hashables pueden guardarse en un <code>set</code>; usa <code>set()</code> para crear uno vacío.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m11-leccion-3">Lección 3</a> combinarás funciones incorporadas como <code>any()</code> y <code>all()</code> con desempaquetado con estrella y el operador morsa <code>:=</code>.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e11-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-5"></div>
`
  },
  {
    id: "m11-leccion-3",
    title: "Lección 3. Funciones incorporadas y desempaquetado",
    isSub: true,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-1">Funciones (M7-L1)</a> y <a href="#m11-leccion-2">Comprensiones y conjuntos (M11-L2)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Resumir condiciones sobre colecciones con cortocircuito mediante <code>any()</code> y <code>all()</code>.</li>
            <li>Desempaquetar secuencias de largo variable con <code>*</code> y fusionar diccionarios sin mutarlos con <code>|</code>.</li>
            <li>Aplicar el operador morsa <code>:=</code> cuando evita cálculos repetidos sin sacrificar claridad.</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 11 · Lección 3: Funciones incorporadas y desempaquetado</h1>

      <p>Una red de estaciones meteorológicas en Lima registra lecturas cada hora: necesitas saber al instante si alguna estación superó los 30 °C, comprobar que todas marcaron humedad válida, separar el encabezado y el pie de cada paquete de datos sin rebanar índices a mano y combinar ajustes generales con parámetros locales de cada estación. Python trae funciones y operadores pensados justo para estas tareas frecuentes, eliminando variables temporales y evitando recorrer más elementos de los necesarios.</p>

      <h2>1. Evaluar colecciones con <code>any()</code>, <code>all()</code> y expresiones generadoras</h2>
      <p>En la forma larga, averiguar si existe al menos un valor que supera un umbral obliga a mantener una bandera booleana y salir manualmente con <code>break</code>:</p>
      <pre><code># Forma larga (bandera booleana manual)
lecturas = [22, 26, 31, 24]
hay_alerta = False
for temp in lecturas:
    if temp &gt;= 30:
        hay_alerta = True
        break</code></pre>
      <p>Con <code>any(t &gt;= 30 for t in lecturas)</code> escribes la intención directamente y obtienes <strong>cortocircuito</strong>: la expresión generadora entre paréntesis calcula los valores uno por uno sin construir una lista intermedia en memoria, y <code>any()</code> devuelve <code>True</code> apenas encuentra la primera coincidencia. Su complemento <code>all(...)</code> exige que todos los elementos sean verdaderos y se detiene en el primer <code>False</code>. Junto con <code>sum()</code>, <code>min()</code> y <code>max()</code>, resuelven la mayoría de los resúmenes numéricos en una línea limpia.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Con <code>lecturas = [22, 26, 31, 24]</code>, ¿qué devolverán <code>any(t &gt;= 30 for t in lecturas)</code> y <code>all(t &gt; 20 for t in lecturas)</code>? ¿Qué pasaría si cambiáramos <code>22</code> por <code>18</code>?</p>
      </details>

      <div class="code-playground" data-filename="builtins_pro.py">
        <textarea class="code-editor" spellcheck="false">lecturas = [22, 26, 31, 24]

print("¿Alguna alerta (>=30)?:", any(t >= 30 for t in lecturas))
print("¿Todas sobre 20 °C?:", all(t > 20 for t in lecturas))
print("Total acumulado:", sum(lecturas))
print("Rango:", min(lecturas), "a", max(lecturas))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: colecciones vacías en <code>all([])</code> y <code>any([])</code></div>
        <p>En lógica formal, <code>all([])</code> devuelve <code>True</code> porque no existe ningún elemento falso que lo contradiga, mientras que <code>any([])</code> devuelve <code>False</code>. Si una lista vacía debe rechazarse como inválida en tu programa, verifica primero <code>bool(datos) and all(...)</code>.</p>
      </div>

      <h2>2. Desempaquetado con estrella (<code>*</code>) y fusión de diccionarios (<code>|</code>)</h2>
      <p>Para extraer el primero, el último y los elementos intermedios de una lista, la forma larga recurre a índices y rebanadas: <code>datos[0]</code>, <code>datos[1:-1]</code> y <code>datos[-1]</code>. El desempaquetado extendido escribe <code>primero, *medio, ultimo = datos</code>: la variable precedida por <code>*</code> recibe siempre una <strong>lista</strong> con todos los elementos sobrantes (incluso una lista vacía <code>[]</code> si solo había dos valores). También puedes intercambiar dos variables sin auxiliar con <code>a, b = b, a</code> y fusionar diccionarios sin mutarlos en Python 3.9+ con <code>base | local</code>, donde prevalecen las claves del operando derecho.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Si <code>registro = ["LIMA", 22, 25, 28, "OK"]</code> y hacemos <code>ciudad, *valores, estado = registro</code>, ¿qué contendrá <code>valores</code>? ¿Y qué valor tendrá la clave <code>"timeout"</code> en <code>base | local</code>?</p>
      </details>

      <div class="code-playground" data-filename="desempaquetado_morsa.py">
        <textarea class="code-editor" spellcheck="false">registro = ["LIMA", 22, 25, 28, "OK"]
ciudad, *valores, estado = registro
print(ciudad, valores, estado)

# Intercambio sin variable temporal
a, b = "sur", "norte"
a, b = b, a
print("Intercambiados:", a, b)

# Fusión de diccionarios sin mutar (Python 3.9+)
base = {"unidad": "C", "timeout": 10}
local = {"timeout": 3, "ciudad": "Lima"}
config = base | local
print("Config final:", config)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>En el playground anterior, reduce <code>registro</code> a solo dos elementos <code>["LIMA", "OK"]</code> y vuelve a ejecutarlo: comprobarás que <code>*valores</code> recibe una lista vacía <code>[]</code> sin lanzar error. Después cambia el orden a <code>local | base</code> para observar cómo prevalecen las claves del diccionario que aparece a la derecha del operador <code>|</code>.</p>
      </div>

      <p>Una regla importante del desempaquetado extendido es que solo puede aparecer <strong>un</strong> objetivo con estrella por asignación: escribir <code>*a, *b = datos</code> produce un <code>SyntaxError</code> porque Python no puede adivinar dónde termina la primera lista y dónde empieza la segunda. Cuando trabajes con registros provenientes de archivos o tablas, combina el desempaquetado con nombres descriptivos como <code>cabecera, *filas, pie = lineas</code> para que el formato del archivo quede documentado en el propio código.</p>

      <h3>Laboratorio interactivo de desempaquetado</h3>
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

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: sobran valores al desempaquetar sin <code>*</code></div>
        <p>Si escribes <code>a, b = [10, 20, 30]</code> esperando que Python ignore el tercer elemento, Python 3.12 lanza <code>ValueError: too many values to unpack (expected 2)</code>. Usa <code>a, b, *_ = [10, 20, 30]</code> cuando quieras descartar explícitamente el resto.</p>
      </div>

      <div class="code-playground" data-filename="desempaquetado_error.py" data-expected-error="ValueError">
        <textarea class="code-editor" spellcheck="false">a, b = [10, 20, 30]
print(a, b)</textarea>
      </div>

      <h2>3. Operador morsa (<code>:=</code>) y cuándo preferir comprensiones a <code>map</code>/<code>filter</code></h2>
      <p>El operador morsa <code>:=</code> (introducido en Python 3.8) asigna un valor a una variable <strong>dentro de una expresión</strong>. Su uso más provechoso evita calcular dos veces una misma transformación dentro de un <code>if</code> o de una comprensión: en lugar de llamar a <code>raw.strip()</code> tanto en el filtro como en el resultado, escribes <code>len(limpia := raw.strip()) &gt;= 5</code> y reutilizas <code>limpia</code> enseguida. Úsalo solo cuando elimina repetición real y la línea sigue leyéndose sin esfuerzo.</p>
      <p>Respecto a <code>map(func, seq)</code> y <code>filter(func, seq)</code>, resultan muy limpios cuando pasas directamente una función ya existente como <code>str.strip</code> o <code>int</code>; si además necesitas filtrar o combinar operaciones, una comprensión suele ser más legible. Recuerda también el límite del operador morsa: úsalo cuando evita repetir una llamada o simplifica un bucle de lectura, pero nunca encadenes varios <code>:=</code> en la misma línea. En el desempaquetado con estrella, la convención <code>*_</code> comunica a cualquier lector que esos valores intermedios o sobrantes se ignoran de forma intencional y no por descuido.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el bloque siguiente limpiamos espacios y exigimos <code>len(limpia) &gt;= 5</code> con <code>:=</code>. ¿Qué ciudades quedarán en la lista <code>largas</code>?</p>
      </details>

      <div class="code-playground" data-filename="map_filter_vs_comp.py">
        <textarea class="code-editor" spellcheck="false">entradas = ["  sol ", " montevideo ", " río", " santiago "]

# map() brilla cuando ya existe una función directa
limpias = list(map(str.strip, entradas))
print("Limpias:", limpias)

# Operador morsa (:=) evita llamar a .strip() dos veces
largas = [limpia.upper() for raw in entradas if len(limpia := raw.strip()) >= 5]
print("Largas (>=5):", largas)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Cambia el umbral <code>5</code> por <code>9</code> en la comprensión con <code>:=</code> y añade <code>"  bogotá  "</code> a <code>entradas</code> para observar qué elementos pasan el filtro. Comprueba también que la variable <code>limpia</code> sigue existiendo tras la comprensión con el último valor evaluado.</p>
      </div>

      <details class="under-the-hood">
        <summary>¿Cuándo se combinan <code>map</code> y <code>filter</code> con <code>lambda</code>?</summary>
        <p>En programación funcional es habitual pasar funciones anónimas <code>lambda</code> a <code>map</code> y <code>filter</code>. Exploraremos esa técnica en detalle en <a href="#m12-leccion-1">Programación funcional (M12-L1)</a>.</p>
      </details>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Qué devuelve <code>all([])</code> en Python?</p>
          <label class="quiz-option" data-feedback="Incorrecto: quien devuelve False con una lista vacía es any([])."><input type="radio" name="m11l3q1" value="a" /> <code>False</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! all([]) es True por vacuidad porque no hay ningún elemento falso; valida si la lista está vacía cuando haga falta."><input type="radio" name="m11l3q1" value="b" /> <code>True</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: all() acepta iterables vacíos sin lanzar excepciones."><input type="radio" name="m11l3q1" value="c" /> Lanza <code>ValueError</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M10) Si varias pruebas unitarias necesitan el mismo diccionario de configuración inicial sin contaminarse entre sí, ¿dónde conviene crearlo?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M10: setUp() prepara datos frescos antes de cada método test_ para aislar las pruebas."><input type="radio" name="m11l3q2" value="a" /> Dentro de <code>setUp(self)</code> en tu clase de pruebas.</label>
          <label class="quiz-option" data-feedback="Incorrecto: mutar una variable global acopla los tests y provoca fallos dependientes del orden."><input type="radio" name="m11l3q2" value="b" /> Como variable global mutada por cada test.</label>
          <label class="quiz-option" data-feedback="Incorrecto: los comentarios no crean objetos en tiempo de ejecución."><input type="radio" name="m11l3q2" value="c" /> Dentro de un comentario en la primera línea.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Tras ejecutar <code>primero, *medio, ultimo = [10, 20, 30, 40]</code>, ¿qué valor tiene <code>medio</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: el desempaquetado con * siempre devuelve una list, nunca una tupla."><input type="radio" name="m11l3q3" value="a" /> <code>(20, 30)</code></label>
          <label class="quiz-option" data-feedback="Incorrecto: *medio agrupa todos los elementos intermedios en una lista."><input type="radio" name="m11l3q3" value="b" /> <code>20</code></label>
          <label class="quiz-option" data-feedback="¡Correcto! primero recibe 10, ultimo recibe 40 y *medio recibe la lista [20, 30]."><input type="radio" name="m11l3q3" value="c" /> <code>[20, 30]</code></label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li><code>any()</code> y <code>all()</code> evalúan expresiones generadoras con cortocircuito sin construir listas intermedias.</li>
          <li>Recuerda comprobar secuencias vacías antes de llamar a <code>all()</code> si una entrada vacía debe dar <code>False</code>.</li>
          <li>El desempaquetado con <code>*</code> extrae extremos y agrupa el resto en una lista sin índices frágiles.</li>
          <li><code>d1 | d2</code> fusiona dos diccionarios en uno nuevo donde prevalecen las claves del operando derecho.</li>
          <li>El operador morsa <code>:=</code> asigna dentro de una expresión para evitar cálculos repetidos cuando mejora la claridad.</li>
        </ul>
        <p><strong>Qué sigue:</strong> en la <a href="#m11-leccion-4">Lección 4</a> aprenderás coincidencia estructural de patrones con <code>match / case</code> (Python 3.10+).</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e11-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e11-7"></div>
`
  },
  {
    id: "m11-leccion-4",
    title: "Lección 4. match / case (Python 3.10+)",
    isSub: true,
    v: 2,
    html: `
      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m4-leccion-2">Condicionales (M4-L2)</a>, <a href="#m5-leccion-3">Tuplas (M5-L3)</a> y <a href="#m11-leccion-3">Desempaquetado (M11-L3)</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Desestructurar comandos en forma de secuencias y diccionarios con <code>match / case</code>.</li>
            <li>Restringir patrones mediante guardas <code>if</code> sin anidar condicionales innecesarios.</li>
            <li>Evitar la captura accidental de constantes usando literales o atributos con punto (<code>Enum</code>).</li>
          </ul>
        </div>
      </section>

      <h1>Módulo 11 · Lección 4: match / case (Python 3.10+)</h1>

      <p>Piensa en la consola de una terminal de buses interurbanos en Santiago: recibe órdenes con formas muy distintas, como <code>("salir",)</code>, <code>("boleto", "Valdivia", 2)</code> o un diccionario <code>{"tipo": "pago", "monto": 12500}</code>. Verificar cada mensaje con cadenas de <code>if isinstance(...) and len(...)</code> se vuelve enseguida un laberinto difícil de leer y propenso a olvidos. Desde Python 3.10, la sentencia <code>match / case</code> inspecciona la <strong>forma</strong> de los datos y desempaqueta sus piezas en un solo paso, haciendo que cada regla parezca una especificación legible.</p>

      <h2>1. Patrones de secuencias y captura de variables</h2>
      <p>Observa primero la forma larga con <code>if / elif</code> para reconocer una tupla de tres elementos que representa un boleto:</p>
      <pre><code># Forma larga (comprobaciones manuales de tipo y longitud)
if isinstance(cmd, tuple) and len(cmd) == 3 and cmd[0] == "boleto":
    destino, cantidad = cmd[1], cmd[2]
    print(f"{cantidad} boleto(s) a {destino}")</code></pre>
      <p>Con <code>match / case</code> declaras directamente el molde que esperas. Los literales como <code>"boleto"</code> o <code>"salir"</code> se comparan por igualdad exacta, mientras que los nombres libres como <code>destino</code> y <code>cantidad</code> capturan los valores de esas posiciones. Igual que en el desempaquetado de la lección anterior, puedes usar <code>*escalas</code> para capturar una cantidad variable de elementos intermedios o finales. Además, puedes combinar varias alternativas equivalentes en un solo caso mediante el operador <code>|</code> (por ejemplo <code>case ("salir",) | ("q",):</code>) sin duplicar el cuerpo de la rama. El comodín <code>case _:</code> coincide con cualquier valor no reconocido y siempre va al final.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>En el playground siguiente, ¿qué cadena devolverá <code>interpretar(("ruta", "Arica", "Iquique", "Antofagasta"))</code> gracias al patrón con <code>*escalas</code>? ¿Y qué devolverá <code>("ayuda",)</code>?</p>
      </details>

      <div class="code-playground" data-filename="match_secuencias.py">
        <textarea class="code-editor" spellcheck="false">def interpretar(cmd):
    match cmd:
        case ("salir",):
            return "Cerrando sesión"
        case ("boleto", destino, cantidad):
            return f"{cantidad} boleto(s) a {destino}"
        case ("ruta", origen, *escalas):
            return f"Desde {origen} con {len(escalas)} parada(s)"
        case _:
            return "Comando desconocido"

print(interpretar(("boleto", "Valdivia", 2)))
print(interpretar(("ruta", "Arica", "Iquique", "Antofagasta")))
print(interpretar(("ayuda",)))</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Añade una nueva rama <code>case ("cancelar", codigo):</code> antes de <code>case _:</code> que devuelva <code>f"Reserva {codigo} cancelada"</code> y pruébala llamando a <code>interpretar(("cancelar", "BUS-402"))</code>. Después verifica qué ocurre si pasas una tupla con un argumento adicional inesperado: comprobarás que cae limpiamente en la rama comodín <code>case _:</code> sin lanzar errores de índice.</p>
      </div>

      <h2>2. Patrones de diccionarios y guardas (<code>if</code>)</h2>
      <p>Los patrones de diccionarios comprueban que existan determinadas claves con valores o moldes compatibles e ignoran cualquier clave adicional presente en el diccionario (como <code>"moneda"</code> o <code>"hora"</code>). Eso encaja muy bien con mensajes JSON recibidos desde APIs o formularios. Además, puedes añadir una <strong>guarda</strong> <code>if condicion</code> después del patrón: Python primero verifica que la forma coincida, liga las variables capturadas y solo entra a la rama si la guarda resulta verdadera; si es falsa, continúa probando los casos siguientes.</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>¿Qué rama atenderá el evento <code>{"tipo": "pago", "monto": -500}</code> cuando la primera rama exige la guarda <code>if monto &gt; 0</code>? ¿Importa que el primer evento tenga la clave extra <code>"moneda"</code>?</p>
      </details>

      <div class="code-playground" data-filename="match_diccionarios.py">
        <textarea class="code-editor" spellcheck="false">def procesar_evento(evento):
    match evento:
        case {"tipo": "pago", "monto": monto} if monto > 0:
            return f"Pago aprobado por \${monto}"
        case {"tipo": "pago", "monto": monto}:
            return f"Monto inválido: {monto}"
        case {"tipo": "aviso", "texto": msg}:
            return f"Aviso: {msg}"
        case _:
            return "Evento ignorado"

print(procesar_evento({"tipo": "pago", "monto": 12500, "moneda": "CLP"}))
print(procesar_evento({"tipo": "pago", "monto": -500}))
print(procesar_evento({"tipo": "aviso", "texto": "Andén 4 habilitado"}))</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>Prueba pasar a <code>procesar_evento</code> un pago con <code>"monto": 0</code> y observa qué rama lo captura. Luego añade una rama nueva <code>case {"tipo": "reembolso", "monto": m} if m &gt; 0:</code> antes de <code>case _:</code> para comprobar que el orden de los patrones define la prioridad de evaluación.</p>
      </div>

      <p>También puedes restringir el tipo esperado directamente en el patrón usando clases incorporadas como <code>int(n)</code> o <code>str(texto)</code>: por ejemplo, <code>case {"tipo": "pago", "monto": int(monto)} if monto &gt; 0:</code> rechaza automáticamente cadenas como <code>"12500"</code> sin tener que escribir llamadas separadas a <code>isinstance()</code>. Esta combinación de molde, verificación de tipo y guarda es lo que convierte a <code>match / case</code> en una herramienta tan clara para validar mensajes externos.</p>

      <h3>Simulador interactivo de <code>match / case</code></h3>
      <div id="m11-match-demo" class="viz-card"></div>

      <h2>3. Constantes con punto y la trampa de la captura de nombres</h2>
      <p>Esta es la sutileza que más sorprende a quien viene de <code>switch</code> en otros lenguajes: en <code>match / case</code>, un identificador simple sin punto —como <code>case OK:</code>— <strong>NO</strong> compara contra la variable <code>OK</code>, sino que actúa como patrón de captura que coincide con cualquier valor y sobrescribe <code>OK</code>. Para comparar por valor contra una constante debes usar un <strong>nombre con punto</strong>, como un atributo de una enumeración <code>Enum</code> (por ejemplo <code>Estado.OK</code>).</p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <p>Como <code>Estado.OK</code> y <code>Estado.PENDIENTE</code> llevan punto, Python los compara por valor. ¿Qué imprime <code>describir(Estado.PENDIENTE)</code>?</p>
      </details>

      <div class="code-playground" data-filename="match_enum_const.py">
        <textarea class="code-editor" spellcheck="false">from enum import Enum

class Estado(Enum):
    OK = 200
    PENDIENTE = 202
    ERROR = 500

def describir(estado):
    match estado:
        case Estado.OK:
            return "Operación completada"
        case Estado.PENDIENTE:
            return "En cola de proceso"
        case Estado.ERROR:
            return "Fallo del servicio"
        case _:
            return "Estado no catalogado"

print(describir(Estado.OK))
print(describir(Estado.PENDIENTE))</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: escribir <code>case CONSTANTE:</code> sin punto</div>
        <p>Si escribes <code>case OK:</code> antes de otros casos pensando que comparará con <code>OK = 200</code>, Python 3.12 ni siquiera ejecuta el programa y lanza <code>SyntaxError: name capture 'OK' makes remaining patterns unreachable</code>. Usa siempre literales (<code>200</code>, <code>"ok"</code>) o atributos con punto (<code>Estado.OK</code>).</p>
      </div>

      <p>Por último, conviene saber cuándo <strong>no</strong> necesitas <code>match / case</code>. Si solo comparas una variable contra dos valores simples (<code>if edad &gt;= 18:</code>), un <code>if / else</code> tradicional sigue siendo más directo. Y si solo traduces una clave exacta a un resultado fijo sin desestructurar tuplas ni diccionarios, un diccionario de búsqueda (como verás con funciones en el Módulo 12) resulta igual de claro y más compacto. Reserva <code>match / case</code> para cuando realmente inspeccionas la forma de datos compuestos, etiquetas de comandos o mensajes heterogéneos.</p>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: colocar <code>case _:</code> antes de los casos específicos</div>
        <p>Como <code>match</code> evalúa de arriba hacia abajo y <code>_</code> captura cualquier entrada, poner <code>case _:</code> antes de otras ramas las vuelve inalcanzables y también provoca un <code>SyntaxError</code>. Déjalo siempre como último recurso.</p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>
        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Por qué conviene usar <code>Estado.OK</code> (con punto) en lugar de una variable suelta <code>OK</code> dentro de un <code>case</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: las mayúsculas son completamente válidas en Python; el detalle es la regla de captura de match."><input type="radio" name="m11l4q1" value="a" /> Porque las variables en mayúsculas están prohibidas en Python.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Un nombre con punto como Estado.OK se compara por valor; un nombre sin punto captura cualquier entrada."><input type="radio" name="m11l4q1" value="b" /> Porque un nombre sin punto captura cualquier valor en lugar de compararlo.</label>
          <label class="quiz-option" data-feedback="Incorrecto: match funciona con literales, secuencias, diccionarios y clases, no solo con Enum."><input type="radio" name="m11l4q1" value="c" /> Porque <code>match</code> solo acepta clases <code>Enum</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M10) Al diseñar pruebas unitarias para una función con <code>match / case</code>, ¿qué caso borde debes incluir siempre además de los comandos válidos?</p>
          <label class="quiz-option" data-feedback="Incorrecto: repetir el mismo comando válido no ejercita las demás ramas ni el comodín."><input type="radio" name="m11l4q2" value="a" /> Solo repetir el primer comando válido tres veces.</label>
          <label class="quiz-option" data-feedback="Incorrecto: match / case requiere pruebas como cualquier otra estructura de control."><input type="radio" name="m11l4q2" value="b" /> Ninguno: el bloque <code>match</code> se verifica solo.</label>
          <label class="quiz-option" data-feedback="¡Correcto! Repaso de M10: probar un comando desconocido verifica la rama comodín case _: y evita regresiones."><input type="radio" name="m11l4q2" value="c" /> Un comando desconocido o mal formado para ejercitar la rama <code>case _:</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. ¿Coincide <code>{"tipo": "pago", "monto": 50, "moneda": "USD"}</code> con <code>case {"tipo": "pago", "monto": m}:</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Los patrones de diccionario comprueban las claves declaradas e ignoran claves extra como 'moneda'."><input type="radio" name="m11l4q3" value="a" /> Sí, captura <code>m = 50</code> e ignora <code>"moneda"</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: en Python, los patrones de diccionario son parciales y permiten claves adicionales."><input type="radio" name="m11l4q3" value="b" /> No, porque sobra la clave <code>"moneda"</code>.</label>
          <label class="quiz-option" data-feedback="Incorrecto: si una clave no coincide o falta, el patrón simplemente no hace match y pasa al siguiente case."><input type="radio" name="m11l4q3" value="c" /> Lanza <code>KeyError</code>.</label>
          <div class="quiz-feedback" aria-live="polite"></div>
        </div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar respuestas</button>
          <span class="quiz-result"></span>
        </div>
      </section>

      <div class="lesson-summary">
        <h3>Resumen en 5 puntos</h3>
        <ul>
          <li><code>match / case</code> inspecciona la estructura de secuencias y diccionarios mientras desempaqueta sus valores.</li>
          <li>Las guardas <code>if condicion</code> filtran un patrón solo después de que la forma haya coincidido.</li>
          <li>Los patrones de diccionario verifican las claves nombradas e ignoran las adicionales.</li>
          <li>Usa literales o nombres con punto (<code>Enum</code>) para comparar constantes; un nombre sin punto captura todo.</li>
          <li>Coloca siempre el comodín <code>case _:</code> al final para manejar entradas no previstas.</li>
        </ul>
        <p><strong>Qué sigue:</strong> consolida todo el estilo idiomático en el <a href="#m11-resumen">Resumen del Módulo 11</a> antes de pasar a programación funcional en el Módulo 12.</p>
      </div>

      <h2>Práctica</h2>
      <div class="exercise-mount" data-exercise-id="ej-e11-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-m11-4-2"></div>
`
  },
  {
    id: "m11-resumen",
    title: "Resumen del Módulo 11",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 11: Python Pythónico</h1>

      <h2>Mapa del módulo</h2>
      <p>Escribir código <strong>pythónico</strong> no consiste en acortar líneas a cualquier precio, sino en expresar la intención del algoritmo con las herramientas que Python diseñó para ello. A lo largo de estas cuatro lecciones recorriste la transición desde bucles mecánicos basados en índices hasta construcciones declarativas más claras, seguras y fáciles de probar:</p>
      <ul>
        <li><strong><a href="#m11-leccion-1">Lección 1 — Recorrer con elegancia</a>:</strong> reemplazaste contadores manuales con <code>enumerate(..., start=1)</code>, emparejaste listas en paralelo con <code>zip(..., strict=True)</code> y ordenaste sin mutar los datos originales gracias a <code>sorted(..., key=...)</code> y <code>reversed()</code>.</li>
        <li><strong><a href="#m11-leccion-2">Lección 2 — Comprensiones y conjuntos</a>:</strong> convertiste bucles de acumulación en comprensiones de listas, diccionarios y conjuntos, definiste cuándo conviene volver a un <code>for</code> clásico por legibilidad y resolviste problemas de unicidad y pertenencia rápida O(1) con <code>set</code> y sus operadores <code>|</code>, <code>&amp;</code>, <code>-</code> y <code>^</code>.</li>
        <li><strong><a href="#m11-leccion-3">Lección 3 — Funciones incorporadas y desempaquetado</a>:</strong> aprovechaste el cortocircuito de <code>any()</code> y <code>all()</code> con expresiones generadoras, separaste secuencias con <code>*</code> sin rebanadas frágiles, fusionaste diccionarios con <code>d1 | d2</code> y usaste el operador morsa <code>:=</code> para evitar cálculos duplicados.</li>
        <li><strong><a href="#m11-leccion-4">Lección 4 — Coincidencia estructural (<code>match / case</code>)</a>:</strong> sustituiste cadenas largas de <code>isinstance</code> y comprobaciones de longitud por patrones de secuencias, diccionarios, guardas <code>if</code> y constantes seguras con <code>Enum</code>.</li>
      </ul>

      <h2>Comparativa rápida: forma clásica frente a forma pythónica</h2>
      <table>
        <thead>
          <tr><th scope="col">Objetivo</th><th scope="col">Forma clásica (más ruido)</th><th scope="col">Forma pythónica (más clara)</th></tr>
        </thead>
        <tbody>
          <tr><td>Índice + elemento</td><td><code>for i in range(len(xs)):</code></td><td><code>for pos, x in enumerate(xs, start=1):</code></td></tr>
          <tr><td>Dos listas en paralelo</td><td><code>for i in range(len(a)): a[i], b[i]</code></td><td><code>for x, y in zip(a, b, strict=True):</code></td></tr>
          <tr><td>Filtrar y transformar</td><td>Lista vacía + bucle + <code>.append()</code></td><td><code>[f(x) for x in xs if cond(x)]</code></td></tr>
          <tr><td>Comprobar si existe alguno</td><td>Bandera <code>False</code> + <code>if</code> + <code>break</code></td><td><code>any(cond(x) for x in xs)</code></td></tr>
          <tr><td>Extremos y resto</td><td><code>xs[0], xs[1:-1], xs[-1]</code></td><td><code>primero, *medio, ultimo = xs</code></td></tr>
          <tr><td>Despachar comandos</td><td>Cadena de <code>isinstance</code> y <code>len</code></td><td><code>match cmd: case ("op", a, b):</code></td></tr>
        </tbody>
      </table>

      <h2>Errores frecuentes de Python 3.12 para recordar</h2>
      <ul>
        <li><code>zip()</code> sin <code>strict=True</code> descarta en silencio elementos sobrantes si una lista es más corta.</li>
        <li><code>lista.sort()</code> modifica en el sitio y devuelve <code>None</code>; usa <code>sorted(lista)</code> para obtener una lista nueva.</li>
        <li><code>{}</code> crea un diccionario vacío, nunca un conjunto; un <code>set</code> vacío siempre se escribe <code>set()</code> y no admite listas mutables (<code>TypeError: unhashable type: 'list'</code>) ni indexación (<code>TypeError: 'set' object is not subscriptable</code>).</li>
        <li><code>all([])</code> devuelve <code>True</code> por vacuidad; valida que la secuencia no esté vacía cuando corresponda.</li>
        <li>Desempaquetar sin <code>*</code> una secuencia con más elementos de los esperados lanza <code>ValueError: too many values to unpack</code>.</li>
        <li>En <code>match / case</code>, un nombre sin punto captura cualquier valor; usa literales o atributos con punto como <code>Estado.OK</code> y deja <code>case _:</code> siempre al final.</li>
      </ul>

      <h2>Siguiente paso</h2>
      <p>Con este repertorio idiomático ya listo, en el <a href="#m12-leccion-1">Módulo 12: Programación funcional</a> descubrirás cómo tratar funciones como valores, escribir <code>lambda</code> limpias, construir cierres, generadores con <code>yield</code> y decoradores.</p>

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
  },
];
