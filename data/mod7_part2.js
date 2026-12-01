window.MOD7_PART2 = [
  {
    id: "m7-leccion-5",
    v: 2,
    title: "Lección 5. Número arbitrario de argumentos (*args / **kwargs)",
    isSub: false,
    html: `
      <h1>Módulo 7 · Lección 5: Número arbitrario de argumentos (*args / **kwargs)</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-2">Pasar argumentos</a> y <a href="#m5-leccion-1">Diccionarios</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Recibir una cantidad variable de argumentos posicionales en una tupla mediante <code>*args</code>.</li>
            <li>Recibir pares <code>clave=valor</code> arbitrarios en un diccionario mediante <code>**kwargs</code>.</li>
            <li>Respetar el orden estricto de firma en Python (posicionales, <code>*args</code>, keyword-only, <code>**kwargs</code>).</li>
            <li>Desempaquetar listas y diccionarios al llamar una función usando <code>*lista</code> y <code>**diccionario</code>.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Piensa en la función integrada <code>print()</code>: funciona igual si le pasas cero valores, uno solo o diez
        textos separados por comas, y además acepta opciones con nombre como <code>sep=" - "</code>. En una picada o en
        un sistema de fichas de clientes tampoco sabes de antemano cuántos acompañamientos pedirá una mesa ni cuántos
        datos opcionales traerá un perfil. Python resuelve esa flexibilidad con <code>*args</code> y <code>**kwargs</code>.
      </p>

      <h2>1. Empaquetar argumentos con <code>*args</code> (tupla) y <code>**kwargs</code> (diccionario)</h2>
      <p>
        Un asterisco delante de un parámetro —por convención <code>*args</code>, o un nombre descriptivo como
        <code>*ingredientes</code>— recoge todos los argumentos posicionales sobrantes y los guarda en una
        <strong>tupla</strong>. Si el llamador no pasa argumentos extra, la tupla simplemente llega vacía (<code>()</code>),
        sin lanzar errores y lista para recorrerse con <code>for</code> o medirse con <code>len()</code>.
      </p>
      <p>
        Dos asteriscos delante de un parámetro —como <code>**kwargs</code> o <code>**extras</code>— recogen todos los
        argumentos con nombre sobrantes en un <strong>diccionario</strong>. Así puedes aceptar campos opcionales como
        <code>ciudad="Valdivia"</code> o <code>plan="estudiante"</code> sin tener que listar veinte parámetros en la firma.
        Lo que importa para Python son los asteriscos (<code>*</code> y <code>**</code>), no la palabra exacta que elijas
        como nombre.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m7-5-a">Al llamar a <code>armar_completos("italiano", "palta", "tomate", "mayo")</code>, ¿qué tipo de colección recibirá <code>*agregados</code>?</label>
          <textarea id="pred-m7-5-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>base</code> recibe <code>"italiano"</code> y <code>agregados</code> recibe la tupla <code>('palta', 'tomate', 'mayo')</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="args_kwargs_demo.py">
        <textarea class="code-editor" spellcheck="false">def armar_completos(base, *agregados):
    """Muestra un completo con cualquier cantidad de agregados."""
    print(f"Base: {base} | Tupla:", agregados)
    for item in agregados:
        print(f" - {item}")

def crear_ficha(nombre, ciudad, **extras):
    """Construye un diccionario de ficha con campos opcionales."""
    ficha = {"nombre": nombre, "ciudad": ciudad}
    ficha.update(extras)
    return ficha

armar_completos("italiano", "palta", "tomate", "mayo")
print(crear_ficha("Camila", "Valparaíso", carrera="Informática", beca=True))</textarea>
      </div>

      <div class="interactive-widget" id="m7-varargs-demo">
        <div class="widget-title">Demo interactiva: cómo se llenan <code>*args</code> y <code>**kwargs</code></div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-add" data-va="1">1 argumento</button>
          <button type="button" class="code-btn btn-viz-copy" data-va="3">3 ingredientes (*args)</button>
          <button type="button" class="code-btn btn-viz-mod" data-va="kw">Pares clave=valor (**kwargs)</button>
        </div>
        <div class="demo-code-line" id="m7-va-call"></div>
        <div class="demo-code-line" id="m7-va-res" style="margin-top: 8px;"></div>
      </div>

      <h2>2. Orden estricto de firma y parámetros solo por nombre</h2>
      <p>
        Cuando combinas varios tipos de parámetros en una misma función, Python impone un orden único de izquierda a
        derecha: primero <strong>posicionales</strong>, luego <strong><code>*args</code></strong>, luego parámetros
        <strong>solo por nombre</strong> (<em>keyword-only</em>) y por último <strong><code>**kwargs</code></strong>.
        Todo parámetro escrito después de <code>*args</code> obliga al llamador a pasarlo explícitamente por nombre
        (por ejemplo <code>urgente=True</code>), evitando confusiones con los argumentos posicionales sobrantes.
      </p>
      <p>
        Esta disciplina hace tus funciones mucho más seguras en equipos grandes: si alguien intenta pasar una bandera
        booleana sin escribir su nombre, queda atrapada en la tupla de <code>*args</code> y nunca activa por accidente
        una opción crítica del sistema.
      </p>

      <p>
        Fíjate además en cómo se lee la llamada cuando combinas argumentos posicionales, tuplas variables y metadatos
        con nombre: el destino inicial queda siempre en la primera posición, las paradas intermedias se agrupan sin
        importar si son una o cinco, la bandera de urgencia obliga a escribir su nombre para evitar errores y los
        detalles adicionales quedan organizados en un diccionario fácil de recorrer o serializar más adelante.
      </p>

      <div class="code-playground" data-filename="signature_order.py">
        <textarea class="code-editor" spellcheck="false">def registrar_envio(origen, *paradas, urgente=False, **detalles):
    print("Origen:", origen, "| Urgente:", urgente)
    print("Paradas (*args):", paradas)
    print("Detalles (**kwargs):", detalles)

registrar_envio("Santiago", "Rancagua", "Talca", urgente=True, peso_kg=4)</textarea>
      </div>

      <h2>3. Desempaquetar colecciones en la llamada (<code>*lista</code> y <code>**dict</code>)</h2>
      <p>
        Los mismos asteriscos funcionan en sentido contrario al invocar una función: escribir <code>f(*lista)</code>
        desempaqueta cada elemento de una lista o tupla como argumento posicional individual, y escribir
        <code>f(**diccionario)</code> desempaqueta cada par clave-valor como argumento con nombre. Esto resulta muy
        práctico cuando los datos ya vienen guardados en colecciones y quieres pasarlos a una función que espera
        parámetros separados.
      </p>

      <div class="code-playground" data-filename="desempaquetar_llamada.py">
        <textarea class="code-editor" spellcheck="false">def calcular_total(precio, cantidad, descuento=0):
    return precio * cantidad - descuento

datos_pos = [1800, 3]
opciones = {"descuento": 400}
print("Total desempaquetado:", calcular_total(*datos_pos, **opciones))</textarea>
      </div>

      <p>
        Pensar en los asteriscos como una pareja de cremalleras te ayudará a recordar ambos usos sin confundirlos nunca.
        En la definición de la función, el asterisco simple y el doble asterisco cierran la cremallera: juntan argumentos
        sueltos que vienen desde afuera dentro de una tupla o un diccionario para procesarlos cómodamente con bucles. En
        la llamada, en cambio, esos mismos símbolos abren la cremallera: toman una lista o un diccionario que ya tienes en
        memoria y reparten cada elemento hacia los parámetros correspondientes de la función receptora.
      </p>
      <p>
        Un patrón muy común en programas reales consiste en escribir funciones intermediarias o envoltorios que reciben
        argumentos arbitrarios y los reenvían hacia otra función interna. También resulta útil cuando construyes registros
        de eventos, fichas de clientes o pedidos gastronómicos donde siempre existen uno o dos campos fijos obligatorios
        y un número cambiante de detalles opcionales. Mantener esos campos fijos al principio de la firma y dejar los
        parámetros flexibles al final garantiza que quien lea tu código entienda de inmediato qué datos son mínimos
        indispensables y cuáles son completamente opcionales.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega una clave desconocida como <code>"propina": 500</code> dentro de <code>opciones</code> y ejecuta de nuevo
          para ver cómo <code>**opciones</code> dispara un <code>TypeError</code> si la función no declara <code>**kwargs</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: invertir el orden de <code>*args</code> y <code>**kwargs</code></div>
        <p>
          Escribir <code>def mal(**kwargs, *args):</code> falla antes de ejecutarse con un error de sintaxis de Python 3.12:
        </p>
        <pre><code>SyntaxError: arguments cannot follow var-keyword argument</code></pre>
        <p>
          Recuerda siempre la secuencia: posicionales → <code>*args</code> → keyword-only → <code>**kwargs</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: abusar de <code>*args</code> y <code>**kwargs</code> cuando la firma es fija</div>
        <p>
          Si tu función siempre necesita exactamente <code>precio</code> y <code>cantidad</code>, declara ambos parámetros
          explícitamente en lugar de esconderlos tras <code>*args</code>. Los parámetros explícitos documentan el contrato
          y permiten que Python te avise con <code>TypeError</code> apenas falte un dato obligatorio.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. Dentro de <code>def sumar(*numeros):</code>, ¿de qué tipo es la variable <code>numeros</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! *args siempre empaqueta los argumentos posicionales sobrantes en una tupla.">
            <input type="radio" name="q-m7-5-1" value="a" /> Una tupla (<code>tuple</code>)
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: *args crea una tupla inmutable, no una lista mutable.">
            <input type="radio" name="q-m7-5-1" value="b" /> Una lista (<code>list</code>)
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el diccionario corresponde a **kwargs (doble asterisco).">
            <input type="radio" name="q-m7-5-1" value="c" /> Un diccionario (<code>dict</code>)
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M6) ¿Cuál es la regla de oro sobre el tipo que devuelve <code>input()</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: input() nunca convierte automáticamente a entero.">
            <input type="radio" name="q-m7-5-2" value="a" /> Devuelve <code>int</code> si el usuario escribe dígitos
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: devuelve None solo las funciones sin return, no input().">
            <input type="radio" name="q-m7-5-2" value="b" /> Devuelve <code>None</code> si está vacío
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! input() devuelve siempre str sin importar qué teclee el usuario.">
            <input type="radio" name="q-m7-5-2" value="c" /> Devuelve siempre una cadena de texto (<code>str</code>)
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. Si tienes <code>datos = {"precio": 2000, "cantidad": 4}</code>, ¿cómo lo pasas a <code>calcular_total(precio, cantidad)</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: un solo asterisco desempaqueta solo las claves como argumentos posicionales.">
            <input type="radio" name="q-m7-5-3" value="a" /> <code>calcular_total(*datos)</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Doble asterisco ** desempaqueta los pares clave=valor hacia los parámetros con nombre.">
            <input type="radio" name="q-m7-5-3" value="b" /> <code>calcular_total(**datos)</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: pasar el diccionario sin ** lo envía completo como primer argumento precio.">
            <input type="radio" name="q-m7-5-3" value="c" /> <code>calcular_total(datos)</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-12"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-13"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-14"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li><code>*args</code> recoge argumentos posicionales variables en una tupla; <code>**kwargs</code> recoge pares <code>clave=valor</code> en un diccionario.</li>
          <li>Si no se envían argumentos extra, <code>*args</code> llega como <code>()</code> y <code>**kwargs</code> como <code>{}</code>.</li>
          <li>El orden obligatorio de firma es: posicionales, <code>*args</code>, keyword-only y <code>**kwargs</code>.</li>
          <li>Al llamar una función, <code>*lista</code> y <code>**diccionario</code> desempaquetan colecciones en argumentos individuales.</li>
          <li>Usa <code>*args</code>/<code>**kwargs</code> solo cuando la variabilidad aporte valor; prefiere parámetros explícitos para firmas fijas.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m7-leccion-6">Lección 6: Guardar funciones en módulos</a> aprenderás a
          organizar tus funciones en archivos <code>.py</code> separados e importarlos limpiamente.
        </p>
      </section>
`
  },
  {
    id: "m7-leccion-6",
    v: 2,
    title: "Lección 6. Guardar funciones en módulos",
    isSub: false,
    html: `
      <h1>Módulo 7 · Lección 6: Guardar funciones en módulos</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-5">Argumentos arbitrarios</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Separar funciones reutilizables en archivos <code>.py</code> propios (módulos) e importarlos desde <code>main.py</code>.</li>
            <li>Elegir entre <code>import modulo</code>, <code>from modulo import fn</code> y alias con <code>as</code> evitando colisiones.</li>
            <li>Explicar para qué sirve el guardia <code>if __name__ == "__main__":</code> al importar un módulo.</li>
            <li>Consultar firmas y documentación de funciones de la biblioteca estándar con <code>help()</code>.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Cuando un proyecto crece y acumula veinte funciones de cálculo, formato y validación dentro de un solo archivo,
        encontrar un fallo se vuelve lento y reutilizar una función en otro programa te obliga a copiar y pegar. La
        solución profesional en Python es guardar grupos de funciones afines en archivos <code>.py</code> separados
        llamados <strong>módulos</strong> e importarlos donde los necesites.
      </p>

      <h2>1. Crear un módulo propio y las formas de importarlo</h2>
      <p>
        Cualquier archivo terminado en <code>.py</code> es un módulo. Al escribir <code>import tarifas</code> en
        <code>main.py</code>, Python busca <code>tarifas.py</code> en la misma carpeta, ejecuta sus definiciones una sola
        vez y expone sus funciones bajo el prefijo <code>tarifas.nombre_funcion()</code>. Si solo necesitas una función
        específica, puedes importarla con <code>from tarifas import calcular_pasaje</code> o darle un alias corto con
        <code>as</code> para evitar choques de nombres.
      </p>
      <p>
        En este libro interactivo, el sistema de archivos virtual de Pyodide te permite editar y ejecutar múltiples
        pestañas reales al mismo tiempo. Revisa las pestañas <code>tarifas.py</code> y <code>main.py</code> en el
        siguiente editor.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m7-6-a">En el siguiente ejemplo multipestaña, ¿qué diferencia hay entre llamar a <code>tarifas.calcular_pasaje(800, 2)</code> y a <code>cp(800, 1)</code>?</label>
          <textarea id="pred-m7-6-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Ambas ejecutan exactamente la misma función definida en <code>tarifas.py</code>; <code>cp</code> es simplemente un alias local creado con <code>as</code>.</p>
        </div>
      </details>

      <div class="code-playground">
        <textarea class="code-editor" data-file="tarifas.py" spellcheck="false">def calcular_pasaje(base, tramos=1):
    """Calcula el valor total de un pasaje según cantidad de tramos."""
    return base * tramos</textarea>
        <textarea class="code-editor" data-file="main.py" data-main="true" spellcheck="false">import tarifas
from tarifas import calcular_pasaje as cp

print("Con módulo:", tarifas.calcular_pasaje(800, 2))
print("Con alias:", cp(800, 1))</textarea>
      </div>

      <div class="interactive-widget" id="m7-import-game">
        <div class="widget-title">Juego: ¿Cómo se llama la función después de este import? (<span id="m7-ig-count">1/3</span>)</div>
        <div class="demo-code-line" id="m7-ig-code"></div>
        <div class="demo-controls" style="margin-top: 10px;">
          <input type="text" class="judge-inputs-field" id="m7-ig-in" placeholder="Ej: p.hacer_pizza()" aria-label="Llamada" />
          <button type="button" class="code-btn btn-viz-add" id="m7-ig-chk">Comprobar</button>
          <button type="button" class="code-btn btn-viz-copy" id="m7-ig-next">Siguiente →</button>
        </div>
        <div id="m7-ig-fb" style="font-size: 0.9rem; margin-top: 6px;"></div>
      </div>

      <h2>2. Alias de módulo y leer documentación oficial con <code>help()</code></h2>
      <p>
        Además de tus propios archivos, Python trae una enorme <strong>biblioteca estándar</strong> (como <code>math</code>
        o <code>statistics</code>). Dar un alias corto a un módulo con <code>import statistics as st</code> mantiene el
        código limpio sin perder claridad sobre el origen de cada función. Cuando no recuerdes el orden exacto de los
        parámetros de una función estándar, puedes inspeccionar su firma y <span lang="en">docstring</span> directamente con <code>help()</code>
        o revisar la documentación oficial en <code>docs.python.org/es/3/</code>.
      </p>

      <p>
        Aprender a leer la firma de una función estándar te ahorra memorizar decenas de nombres de memoria. Cuando
        inspeccionas la ayuda de una función, fíjate en tres pistas rápidas: qué parámetros son obligatorios, cuáles
        traen un valor por defecto y qué tipo de dato devuelve la función. Con esas tres respuestas ya puedes probarla
        en un ejemplo mínimo y comprobar su comportamiento antes de integrarla en tu programa principal.
      </p>

      <div class="code-playground" data-filename="alias_modulo.py">
        <textarea class="code-editor" spellcheck="false">import math as m

radios = [2, 5]
for r in radios:
    area = round(m.pi * m.pow(r, 2), 2)
    print(f"Radio {r} -> Área {area}")

print("Docstring de math.sqrt:", m.sqrt.__doc__)</textarea>
      </div>

      <h2>3. El guardia <code>if __name__ == "__main__":</code></h2>
      <p>
        Cuando importas un archivo, Python ejecuta todas las instrucciones que estén al nivel superior de ese archivo.
        Si dejaste pruebas con <code>print()</code> sueltas en tu módulo, se imprimirán cada vez que otro archivo lo
        importe. Para evitarlo, envuelve las pruebas locales dentro de <code>if __name__ == "__main__":</code>: ese
        bloque corre únicamente cuando ejecutas el archivo directamente, pero se salta cuando es importado desde otro
        programa.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="utilidades.py" spellcheck="false">def formatear_peso(monto):
    """Formatea un entero como monto en pesos."""
    return f"\${monto}"

if __name__ == "__main__":
    print("Prueba interna:", formatear_peso(1000))</textarea>
        <textarea class="code-editor" data-file="app_tienda.py" data-main="true" spellcheck="false">from utilidades import formatear_peso

print("Total boleta:", formatear_peso(4500))</textarea>
      </div>

      <p>
        Organizar un proyecto en módulos también te prepara para leer y aprovechar la biblioteca estándar de Python con
        autonomía. Cada módulo oficial —desde matemáticas y estadística hasta fechas, rutas de archivos o formatos de
        datos— sigue exactamente las mismas reglas que tus archivos locales: define funciones bien nombradas, incluye
        docstrings claros y agrupa herramientas afines bajo un espacio de nombres ordenado. Antes de programar desde cero
        una operación matemática o un cálculo de promedio, tómate un minuto para explorar qué ofrece la biblioteca
        estándar usando la función de ayuda interactiva o consultando la documentación oficial en español.
      </p>
      <p>
        Cuando elijas entre importar el módulo completo o traer una sola función por nombre, prioriza siempre la claridad
        de lectura. En archivos grandes con varias dependencias, escribir el prefijo del módulo delante de cada llamada
        deja rastro inmediato de dónde viene cada función y evita que dos módulos distintos con una función llamada
        <code>calcular</code> se pisen entre sí. Reservar los alias cortos para nombres largos o repetidos te dará el
        equilibrio ideal entre concisión y legibilidad.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Quita el <code>if __name__ == "__main__":</code> en <code>utilidades.py</code> dejando el <code>print</code> al
          margen izquierdo, vuelve a ejecutar <code>app_tienda.py</code> y observa cómo aparece la línea de prueba interna
          sin que nadie la haya pedido.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: usar <code>from modulo import *</code></div>
        <p>
          Importar con asterisco vuelca todos los nombres del módulo en tu archivo actual y puede sobrescribir en silencio
          funciones o variables con el mismo nombre sin lanzar ningún error. Importa siempre el módulo completo
          (<code>import modulo</code>) o lista explícitamente las funciones que vas a usar.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: nombrar tu archivo igual que un módulo estándar</div>
        <p>
          Si guardas un script propio llamado <code>math.py</code> o <code>random.py</code> en tu carpeta de trabajo y
          luego haces <code>import math</code>, Python importará tu propio archivo vacío en lugar del módulo oficial,
          provocando <code>AttributeError</code>. Usa siempre nombres descriptivos de tu dominio (<code>tarifas.py</code>,
          <code>boletas.py</code>).
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Para qué sirve el bloque <code>if __name__ == "__main__":</code> dentro de un módulo?</p>
          <label class="quiz-option" data-feedback="Incorrecto: las funciones del módulo se importan igual con o sin ese bloque.">
            <input type="radio" name="q-m7-6-1" value="a" /> Es obligatorio para poder usar <code>import</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Permite ejecutar pruebas solo al correr el archivo directamente, sin dispararlas al importarlo.">
            <input type="radio" name="q-m7-6-1" value="b" /> Evita que el código de prueba se ejecute cuando otro archivo importa el módulo
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: no cambia el rendimiento de las funciones importadas.">
            <input type="radio" name="q-m7-6-1" value="c" /> Acelera el tiempo de ejecución de los bucles <code>for</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M6) Si una función recibe una entrada por teclado y espera un entero, ¿qué error lanza <code>int("hola")</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! int() lanza ValueError cuando el texto no representa un entero válido.">
            <input type="radio" name="q-m7-6-2" value="a" /> <code>ValueError</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: NameError ocurre cuando usas una variable no definida.">
            <input type="radio" name="q-m7-6-2" value="b" /> <code>NameError</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: KeyError ocurre al buscar una clave inexistente en un diccionario.">
            <input type="radio" name="q-m7-6-2" value="c" /> <code>KeyError</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Escribes <code>from boletas import calcular_iva as iva</code>. ¿Cómo debes llamar a la función en tu código?</p>
          <label class="quiz-option" data-feedback="Incorrecto: boletas no fue importado como nombre de módulo en este archivo.">
            <input type="radio" name="q-m7-6-3" value="a" /> <code>boletas.calcular_iva(1000)</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: al asignar el alias 'iva', el nombre original calcular_iva no se enlaza localmente.">
            <input type="radio" name="q-m7-6-3" value="b" /> <code>calcular_iva(1000)</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Se invoca directamente mediante el alias corto iva(1000).">
            <input type="radio" name="q-m7-6-3" value="c" /> <code>iva(1000)</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-15"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-16"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Un módulo es cualquier archivo <code>.py</code> cuyas funciones puedes importar desde otros programas.</li>
          <li>Usa <code>import modulo</code> o <code>from modulo import funcion</code> (con <code>as</code> si conviene un alias claro).</li>
          <li>Evita <code>from modulo import *</code> para prevenir colisiones silenciosas de nombres.</li>
          <li>Protege el código de prueba dentro de un módulo con <code>if __name__ == "__main__":</code>.</li>
          <li>Nunca llames a tus archivos igual que módulos estándar como <code>math.py</code> o <code>random.py</code>.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m7-leccion-7">Lección 7: Dar estilo a las funciones (PEP 8)</a>
          cerrarás el módulo afinando nombres, espaciado, firmas largas y principio de responsabilidad única.
        </p>
      </section>
`
  },
  {
    id: "m7-leccion-7",
    v: 2,
    title: "Lección 7. Dar estilo a las funciones (PEP 8)",
    isSub: false,
    html: `
      <h1>Módulo 7 · Lección 7: Dar estilo a las funciones (PEP 8)</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-6">Módulos</a> y <a href="#m3-leccion-6">Estilo PEP 8 básico</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Aplicar las convenciones PEP 8 para funciones: <code>snake_case</code>, sin espacios en <code>param=defecto</code> y dos líneas en blanco entre definiciones.</li>
            <li>Dividir firmas largas de más de 79 caracteres con sangría colgante legible.</li>
            <li>Aplicar el principio de responsabilidad única dividiendo funciones extensas en pasos pequeños y claros.</li>
            <li>Refactorizar una función desordenada en una versión limpia, documentada y verificable.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Un programa se escribe una vez pero se lee decenas de veces: por ti mismo al mes siguiente o por tus compañeros
        de equipo. Dos funciones pueden devolver exactamente el mismo número y, sin embargo, una resulta cristalina al
        primer vistazo mientras la otra esconde errores entre nombres crípticos y bloques gigantes. En esta última lección
        del Módulo 7 aplicarás PEP 8 específicamente al diseño de funciones limpias.
      </p>

      <h2>1. Nombres en <code>snake_case</code>, docstrings y espaciado PEP 8</h2>
      <p>
        La guía oficial <strong>PEP 8</strong> establece cuatro reglas de oro para escribir funciones en Python: los
        nombres usan minúsculas y guiones bajos (<code>calcular_descuento</code>, nunca <code>CalcularDescuento</code>);
        los valores por defecto y argumentos con nombre se escriben <strong>sin espacios alrededor del signo
        <code>=</code></strong> (<code>tasa=0.19</code>); cada función pública lleva un <span lang="en">docstring</span> conciso en imperativo;
        y las funciones al nivel superior del archivo se separan con <strong>dos líneas en blanco</strong> para que el ojo
        distinga rápido dónde empieza cada pieza.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m7-7-a">¿Cambiaría la salida del siguiente programa si quitáramos el <span lang="en">docstring</span> y escribiéramos <code>tasa = 0.19</code> con espacios?</label>
          <textarea id="pred-m7-7-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> La salida numérica sería idéntica, pero el código violaría PEP 8 y perdería su documentación accesible con <code>help()</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="pep8_funciones.py">
        <textarea class="code-editor" spellcheck="false">def calcular_precio_final(monto, tasa=0.19):
    """Devuelve el monto con IVA aplicado y redondeado a entero."""
    return round(monto * (1 + tasa))


def formatear_boleta(cliente, total):
    """Construye una línea legible de resumen para la boleta."""
    return f"{cliente.title()} -> Total: \${total}"


total = calcular_precio_final(5000, tasa=0.19)
print(formatear_boleta("lucía", total))</textarea>
      </div>

      <div class="interactive-widget" id="m7-pep8-fn-game">
        <div class="widget-title">Mini juego: ¿Cuál función cumple PEP 8?</div>
        <div class="div-cards">
          <div class="div-card">
            <strong>Versión A</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>def CrearPerfil(nombre, rol = "invitado"):
  return {"nombre": nombre, "rol": rol}</code></pre>
          </div>
          <div class="div-card">
            <strong>Versión B</strong>
            <pre style="margin:6px 0 0; font-size:0.78rem;"><code>def crear_perfil(nombre, rol="invitado"):
    """Devuelve un diccionario con el perfil."""
    return {"nombre": nombre, "rol": rol}</code></pre>
          </div>
        </div>
        <div class="demo-controls" style="margin-top: 10px;">
          <button type="button" class="code-btn" data-pep7="a">Elegir Versión A</button>
          <button type="button" class="code-btn btn-viz-add" data-pep7="b">Elegir Versión B</button>
        </div>
        <div id="m7-pep8-fn-fb" style="font-size: 0.9rem;"></div>
      </div>

      <h2>2. Firmas largas y sangría colgante (≤ 79 caracteres)</h2>
      <p>
        Cuando una función necesita cuatro o cinco parámetros con valores por defecto, escribirlos todos en una sola línea
        obliga a desplazar la pantalla hacia la derecha. PEP 8 recomienda mantener las líneas en un máximo de
        <strong>79 caracteres</strong> y partir la firma en varias líneas con sangría colgante clara, dejando el cierre
        de paréntesis <code>):</code> alineado antes del cuerpo de la función.
      </p>

      <p>
        Observa también la coma final después del último parámetro en el ejemplo de abajo: es un detalle muy apreciado
        en proyectos colaborativos porque permite agregar un parámetro nuevo en una línea adicional sin modificar la
        línea anterior en el historial de cambios de tu repositorio.
      </p>

      <div class="code-playground" data-filename="long_signature.py">
        <textarea class="code-editor" spellcheck="false">def registrar_encomienda(
    remitente,
    destinatario,
    ciudad_destino,
    peso_kg=1.0,
    fragil=False,
):
    """Devuelve un resumen estructurado de la encomienda."""
    return {
        "de": remitente,
        "para": destinatario,
        "ciudad": ciudad_destino,
        "peso_kg": peso_kg,
        "fragil": fragil,
    }


print(registrar_encomienda("Ana", "Diego", "Temuco", fragil=True))</textarea>
      </div>

      <h2>3. Responsabilidad única: funciones pequeñas que hacen una sola cosa</h2>
      <p>
        Más allá de los espacios y las comillas, el verdadero secreto del código mantenible es el <strong>principio de
        responsabilidad única</strong>: cada función debe encargarse de una tarea concreta y bien definida. Si una misma
        función valida datos, calcula descuentos, aplica impuestos e imprime el recibo completo, cualquier cambio mínimo
        obliga a tocar un bloque frágil de cincuenta líneas.
      </p>
      <p>
        Al dividir ese flujo en funciones cortas —una para calcular el descuento y otra para armar el texto del resumen—
        puedes reutilizar el cálculo en una planilla, en una web o en un script de consola sin tocar una sola coma de la
        lógica matemática.
      </p>

      <div class="code-playground" data-filename="single_responsibility.py">
        <textarea class="code-editor" spellcheck="false">def calcular_descuento(subtotal, porcentaje=10):
    """Devuelve el monto entero de descuento."""
    return subtotal * porcentaje // 100


def resumir_compra(subtotal, porcentaje=10):
    """Combina cálculo y formato en un resumen legible."""
    descuento = calcular_descuento(subtotal, porcentaje)
    total = subtotal - descuento
    return f"Subtotal: \${subtotal} | Desc: \${descuento} | Total: \${total}"


print(resumir_compra(8000, porcentaje=15))</textarea>
      </div>

      <p>
        Adoptar estas convenciones desde tus primeros proyectos convierte el estilo limpio en memoria muscular. Cuando
        todas tus funciones respetan nombres descriptivos, límites de ancho de línea y separación visual uniforme, tu
        atención deja de gastarse en descifrar la forma del texto y se concentra por completo en la lógica del problema.
        Además, las funciones pequeñas de responsabilidad única son las más sencillas de probar: puedes verificar cada
        cálculo con casos típicos, valores en el límite y casos inesperados sin tener que montar todo el sistema cada
        vez.
      </p>
      <p>
        Antes de dar por terminada una función nueva, haz una revisión rápida de diez segundos: comprueba si su nombre
        describe exactamente lo que devuelve, si sus parámetros tienen nombres claros sin abreviaturas crípticas, si
        incluye una frase breve de documentación y si podrías explicarle a otra persona qué hace sin usar la palabra
        <em>y</em> tres veces seguidas.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega una tercera función pequeña <code>es_envio_gratis(total)</code> que devuelva <code>True</code> si
          <code>total &gt;= 10000</code> y pruébala con dos montos distintos sin modificar <code>calcular_descuento</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: mezclar espacios alrededor de <code>=</code> en firmas y llamadas</div>
        <p>
          En asignaciones de variables sí se usan espacios (<code>tasa = 0.19</code>), pero dentro de paréntesis para
          valores por defecto y argumentos con nombre PEP 8 pide <strong>no poner espacios</strong>:
          <code>def f(tasa=0.19):</code> y <code>f(tasa=0.10)</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: nombres genéricos como <code>hacer()</code> o <code>procesar_todo()</code></div>
        <p>
          Si necesitas un verbo tan vago como <code>procesar_todo</code>, suele ser señal de que la función está haciendo
          demasiadas cosas a la vez. Nombra cada función con un verbo específico de su acción real
          (<code>calcular_tarifa</code>, <code>validar_rut</code>, <code>formatear_nombre</code>) y divide cualquier
          bloque que haga más de una tarea.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Cuál de estas firmas cumple estrictamente las reglas de PEP 8?</p>
          <label class="quiz-option" data-feedback="Incorrecto: usa CamelCase y espacios alrededor de = en el parámetro por defecto.">
            <input type="radio" name="q-m7-7-1" value="a" /> <code>def CalcularTotal(monto, iva = 0.19):</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Usa snake_case para el nombre y sin espacios alrededor de = en el valor por defecto.">
            <input type="radio" name="q-m7-7-1" value="b" /> <code>def calcular_total(monto, iva=0.19):</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: en Python las constantes van en MAYÚSCULAS, no los nombres de funciones.">
            <input type="radio" name="q-m7-7-1" value="c" /> <code>def CALCULAR_TOTAL(monto, iva=0.19):</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M6) ¿Qué riesgo existe al escribir <code>while True:</code> sin un <code>break</code> alcanzable?</p>
          <label class="quiz-option" data-feedback="Incorrecto: while True: es sintácticamente válido; no lanza SyntaxError.">
            <input type="radio" name="q-m7-7-2" value="a" /> Lanza <code>SyntaxError</code> antes de correr
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: un bucle sin salida no se detiene solo en 0 vueltas.">
            <input type="radio" name="q-m7-7-2" value="b" /> Ejecuta el cuerpo exactamente una vez
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Produce un bucle infinito que debe cortarse manualmente o por timeout.">
            <input type="radio" name="q-m7-7-2" value="c" /> Crea un bucle infinito
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. ¿Cuántas líneas en blanco recomienda PEP 8 entre dos funciones definidas al nivel superior de un módulo?</p>
          <label class="quiz-option" data-feedback="¡Correcto! PEP 8 especifica exactamente dos líneas en blanco entre funciones top-level.">
            <input type="radio" name="q-m7-7-3" value="a" /> Dos líneas en blanco
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: una sola línea en blanco se usa para métodos dentro de una clase, no funciones top-level.">
            <input type="radio" name="q-m7-7-3" value="b" /> Ninguna línea en blanco
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: cinco líneas desperdician espacio vertical y rompen la convención.">
            <input type="radio" name="q-m7-7-3" value="c" /> Cinco líneas en blanco
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-8-17"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m7-7-2"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Nombra funciones en <code>snake_case</code> usando verbos claros y descriptivos.</li>
          <li>No pongas espacios alrededor de <code>=</code> en parámetros por defecto ni en argumentos con nombre.</li>
          <li>Separa las funciones de nivel superior con dos líneas en blanco e incluye un <span lang="en">docstring</span> breve.</li>
          <li>Divide firmas que superen los 79 caracteres con sangría colgante limpia.</li>
          <li>Aplica responsabilidad única: una función pequeña y clara por tarea.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> Repasa tus insignias y hoja de trucos en el
          <a href="#m7-resumen">Resumen del Módulo 7</a> antes de dar el salto a la Programación Orientada a Objetos en el
          <a href="#m8-leccion-1">Módulo 8 · Lección 1</a>.
        </p>
      </section>
`
  },
  {
    id: "m7-resumen",
    title: "Resumen del Módulo 7",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 7</h1>
      <p>
        En este módulo aprendiste a estructurar programas reales en bloques reutilizables mediante funciones
        (<code>def</code>). Ahora distingues con claridad entre parámetros y argumentos, sabes devolver datos útiles
        con <code>return</code> en lugar de quedarte atrapado en <code>print()</code>, comprendes cómo funciona el alcance
        local frente al global y sabes proteger listas originales enviando copias con <code>lista[:]</code> o diseñando
        funciones puras.
      </p>
      <p>
        También dominaste la flexibilidad de <code>*args</code> y <code>**kwargs</code> respetando el orden estricto de
        firma, organizaste funciones en módulos <code>.py</code> propios protegidos con
        <code>if __name__ == "__main__":</code>, y aplicaste las convenciones de estilo PEP 8 y el principio de
        responsabilidad única para mantener tu código limpio, legible y fácil de probar.
      </p>

      <h2>Insignias del Módulo 7</h2>
      <div class="badge-grid" id="m7-badges">
        <div class="mod-badge" data-badge="creador">
          <div class="mod-badge-title">🛠️ Creador de funciones</div>
          <div class="mod-badge-desc">Completa las Lecciones 1 y 2 del Módulo 7.</div>
        </div>
        <div class="mod-badge" data-badge="devolvedor">
          <div class="mod-badge-title">🎁 Devolvedor</div>
          <div class="mod-badge-desc">Completa la Lección 3 del Módulo 7.</div>
        </div>
        <div class="mod-badge" data-badge="guardian2">
          <div class="mod-badge-title">🛡️ Guardián de listas 2</div>
          <div class="mod-badge-desc">Resuelve el Ejercicio 8-11 (copia en función).</div>
        </div>
        <div class="mod-badge" data-badge="infinitos">
          <div class="mod-badge-title">♾️ Argumentos infinitos</div>
          <div class="mod-badge-desc">Completa la Lección 5 (<code>*args</code> y <code>**kwargs</code>).</div>
        </div>
        <div class="mod-badge" data-badge="modularizador">
          <div class="mod-badge-title">📦 Modularizador</div>
          <div class="mod-badge-desc">Completa la Lección 6 (módulos e imports).</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 7</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m7-print-cheat">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m7-download-cheat">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th scope="col">Herramienta</th><th scope="col">Sintaxis</th><th scope="col">Uso principal</th></tr>
        </thead>
        <tbody>
          <tr><td>Definir función</td><td><code>def f(a, b=1):</code></td><td>Declara receta con parámetro obligatorio y opcional.</td></tr>
          <tr><td>Devolver valor</td><td><code>return resultado</code></td><td>Entrega el resultado al llamador (sin <code>return</code> devuelve <code>None</code>).</td></tr>
          <tr><td>Default seguro</td><td><code>def f(x, lista=None):</code></td><td>Evita compartir una lista mutable entre llamadas distintas.</td></tr>
          <tr><td>Proteger lista</td><td><code>procesar(mi_lista[:])</code></td><td>Envía una copia superficial para mantener intacto el original.</td></tr>
          <tr><td><code>*args</code> / <code>**kwargs</code></td><td><code>def f(*args, **kwargs):</code></td><td>Recoge posicionales en tupla y pares clave-valor en diccionario.</td></tr>
          <tr><td>Importar módulo</td><td><code>from mod import fn as alias</code></td><td>Reutiliza funciones de otro archivo <code>.py</code> sin colisiones.</td></tr>
          <tr><td>Guardia principal</td><td><code>if __name__ == "__main__":</code></td><td>Ejecuta pruebas solo al correr el archivo directamente.</td></tr>
          <tr><td>PEP 8 funciones</td><td><code>snake_case</code>, 2 líneas</td><td>Nombres claros, sin espacios en <code>k=v</code> y docstrings.</td></tr>
        </tbody>
      </table>

      <h2>Errores típicos para recordar</h2>
      <ul>
        <li>Usar <code>print()</code> en lugar de <code>return</code> y recibir <code>None</code> (<code>TypeError</code> con <code>NoneType</code> al operar después).</li>
        <li>Declarar <code>lista=[]</code> como valor por defecto y contaminar llamadas futuras en lugar de usar <code>None</code>.</li>
        <li>Intentar leer una variable local fuera de la función (<code>NameError</code>) o mutar una global con <code>+=</code> adentro (<code>UnboundLocalError</code>).</li>
        <li>Usar <code>from modulo import *</code> o nombrar archivos propios igual que módulos estándar (<code>math.py</code>).</li>
      </ul>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final antes de pasar al Módulo 8.</p>

      <div class="quiz-container" id="mod7-quiz">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué palabra clave define una función en Python?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q1" value="a" /> <code>function</code></label>
            <label class="quiz-option"><input type="radio" name="m7q1" value="b" /> <code>def</code></label>
            <label class="quiz-option"><input type="radio" name="m7q1" value="c" /> <code>fn</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Cuál es la diferencia entre parámetro y argumento?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q2" value="a" /> El parámetro es la variable en <code>def</code>; el argumento es el valor pasado al llamar.</label>
            <label class="quiz-option"><input type="radio" name="m7q2" value="b" /> Son exactamente lo mismo.</label>
            <label class="quiz-option"><input type="radio" name="m7q2" value="c" /> El parámetro solo existe en módulos.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Dónde deben colocarse los parámetros con valor por defecto en <code>def</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q3" value="a" /> Siempre al principio.</label>
            <label class="quiz-option"><input type="radio" name="m7q3" value="b" /> En cualquier posición.</label>
            <label class="quiz-option"><input type="radio" name="m7q3" value="c" /> Después de todos los parámetros sin valor por defecto.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Qué devuelve una función si no tiene sentencia <code>return</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q4" value="a" /> <code>0</code></label>
            <label class="quiz-option"><input type="radio" name="m7q4" value="b" /> <code>None</code></label>
            <label class="quiz-option"><input type="radio" name="m7q4" value="c" /> <code>False</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. ¿Cómo pasas una lista a una función evitando que modifique la original?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q5" value="a" /> <code>mi_funcion(lista[:])</code></label>
            <label class="quiz-option"><input type="radio" name="m7q5" value="b" /> <code>mi_funcion(lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m7q5" value="c" /> <code>mi_funcion(*lista)</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿En qué tipo de dato agrupa Python los argumentos recibidos por <code>*args</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q6" value="a" /> Una lista.</label>
            <label class="quiz-option"><input type="radio" name="m7q6" value="b" /> Un diccionario.</label>
            <label class="quiz-option"><input type="radio" name="m7q6" value="c" /> Una tupla.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿En qué tipo de dato agrupa Python los pares recibidos por <code>**kwargs</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q7" value="a" /> Una tupla.</label>
            <label class="quiz-option"><input type="radio" name="m7q7" value="b" /> Un diccionario.</label>
            <label class="quiz-option"><input type="radio" name="m7q7" value="c" /> Un conjunto.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. Tras <code>from pizza import hacer_pizza as hp</code>, ¿cómo llamas a la función?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q8" value="a" /> <code>hp()</code></label>
            <label class="quiz-option"><input type="radio" name="m7q8" value="b" /> <code>pizza.hp()</code></label>
            <label class="quiz-option"><input type="radio" name="m7q8" value="c" /> <code>hacer_pizza()</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Por qué no se recomienda <code>from modulo import *</code> en proyectos reales?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q9" value="a" /> Porque no funciona en Python 3.</label>
            <label class="quiz-option"><input type="radio" name="m7q9" value="b" /> Porque borra el módulo original.</label>
            <label class="quiz-option"><input type="radio" name="m7q9" value="c" /> Porque puede provocar conflictos de nombres y hace el código menos legible.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. Según PEP 8, ¿cómo se escribe un parámetro con valor por defecto?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m7q10" value="a" /> <code>def fn(color = "rojo"):</code></label>
            <label class="quiz-option"><input type="radio" name="m7q10" value="b" /> <code>def fn(color="rojo"):</code></label>
            <label class="quiz-option"><input type="radio" name="m7q10" value="c" /> <code>def Fn(Color="rojo"):</code></label>
          </div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <p class="lesson-next">
        <strong>Siguiente paso:</strong> Ya dominas funciones y módulos. En el
        <a href="#m8-leccion-1">Módulo 8 · Lección 1: Crear y usar una clase</a> aprenderás a agrupar datos y funciones
        relacionadas dentro de objetos propios.
      </p>
`
  }
];
