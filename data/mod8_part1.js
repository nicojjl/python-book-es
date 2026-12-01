window.MOD8_PART1 = [
  {
    id: "m8-leccion-1",
    v: 2,
    title: "Lección 1. Crear y usar una clase",
    isSub: false,
    html: `
      <h1>Módulo 8 · Lección 1: Crear y usar una clase</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m7-leccion-1">Definir funciones</a> y <a href="#m5-leccion-1">Diccionarios</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Explicar el modelo mental de <strong>clase</strong> (molde o plano) frente a <strong>instancia</strong> (objeto concreto).</li>
            <li>Definir una clase en <code>PascalCase</code> con constructor <code>__init__(self, ...)</code> y atributos propios.</li>
            <li>Escribir métodos que reciban <code>self</code> y llamarlos con notación de punto sobre cada instancia.</li>
            <li>Diagnosticar errores reales de Python 3.12 al olvidar <code>self</code> o acceder a un atributo inexistente.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        En el Módulo 5 guardaste datos de clientes o mascotas en diccionarios sueltos, y en el Módulo 7 escribiste
        funciones aparte para operarlos. Pero cuando un sistema maneja decenas de cuentas bancarias, pedidos o locales,
        mantener los datos en una esquina y las funciones en otra se vuelve frágil. La <strong>Programación Orientada a
        Objetos (POO)</strong> une datos y comportamientos dentro de una sola unidad: la <strong>clase</strong>.
      </p>

      <h2>1. El molde y las piezas: clase frente a instancia</h2>
      <p>
        Piensa en una <strong>clase</strong> como el plano arquitectónico de una casa o el molde de una empanada:
        describe qué datos tendrá cada objeto (sus <strong>atributos</strong>) y qué acciones sabrá realizar (sus
        <strong>métodos</strong>). Cuando llamas a la clase como si fuera una función —por ejemplo
        <code>Mascota("Toby", 4)</code>— Python fabrica un objeto independiente en memoria llamado
        <strong>instancia</strong>.
      </p>
      <p>
        Por convención PEP 8, los nombres de clases siempre se escriben en <code>PascalCase</code> (cada palabra con
        inicial mayúscula, sin guiones bajos: <code>CuentaBip</code>, <code>LocalComida</code>). Esto permite
        distinguir a simple vista una clase de una función o variable normal en <code>snake_case</code>.
      </p>

      <div id="m8-mold-diagram" class="viz-card"></div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m8-1-a">Si creas dos instancias distintas de <code>Mascota</code> (<code>m1</code> y <code>m2</code>), ¿el nombre de <code>m2</code> sobrescribe al de <code>m1</code>?</label>
          <textarea id="pred-m8-1-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> No se sobrescriben. Cada instancia posee su propio diccionario interno de atributos ligado a su propio <code>self</code>.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="clase_mascota.py">
        <textarea class="code-editor" spellcheck="false">class Mascota:
    """Modela una mascota registrada en una veterinaria."""

    def __init__(self, nombre, edad):
        self.nombre = nombre
        self.edad = edad

    def presentarse(self):
        return f"{self.nombre} tiene {self.edad} años."


m1 = Mascota("Toby", 4)
m2 = Mascota("Luna", 2)
print(m1.presentarse())
print(m2.presentarse())</textarea>
      </div>

      <div id="m8-factory-viz" class="viz-card"></div>

      <h2>2. ¿Qué es exactamente <code>__init__</code> y por qué existe <code>self</code>?</h2>
      <p>
        El método especial <code>__init__</code> (con doble guion bajo a cada lado) se ejecuta automáticamente en el
        instante en que creas una instancia. Su misión es inicializar los atributos de ese objeto recién nacido. El primer
        parámetro se llama <code>self</code> por convención universal y representa <strong>la instancia concreta que está
        ejecutando el método en ese momento</strong>.
      </p>
      <p>
        Cuando escribes <code>m1.presentarse()</code>, Python traduce internamente esa llamada a
        <code>Mascota.presentarse(m1)</code>: pasa <code>m1</code> de forma automática como primer argumento hacia
        <code>self</code>. Por eso al definir un método siempre declaras <code>self</code> primero, pero al llamarlo
        sobre la instancia nunca lo pasas a mano.
      </p>

      <div class="code-playground" data-filename="cuenta_kiosco.py">
        <textarea class="code-editor" spellcheck="false">class CuentaKiosco:
    """Lleva el saldo de un cliente frecuente."""

    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def cargar(self, monto):
        self.saldo += monto
        return self.saldo

    def resumen(self):
        return f"{self.titular}: \${self.saldo}"


c1 = CuentaKiosco("Camila", 2000)
c1.cargar(1500)
print(c1.resumen())</textarea>
      </div>

      <p>
        Fíjate en cómo la clase <code>CuentaKiosco</code> mejora radicalmente la organización frente a un diccionario
        suelto. Si usaras un diccionario común, cualquiera podría escribir por error una clave mal escrita como
        <code>cuenta["saldoo"] = 500</code> sin enterarse hasta mucho después, y cada vez que quisieras cargar saldo o
        imprimir un comprobante tendrías que buscar la función suelta correspondiente y pasarle el diccionario a mano.
        Con una clase, tanto el estado interno como las operaciones válidas viven juntos bajo un contrato claro y
        predecible.
      </p>
      <p>
        Además, puedes crear cien instancias distintas de <code>CuentaKiosco</code> en una lista o diccionario y cada
        una conservará su propio titular y saldo en memoria sin mezclar datos. Cuando llamas a <code>c1.cargar(1500)</code>,
        Python busca el método <code>cargar</code> en la clase <code>CuentaKiosco</code>, enlaza <code>self</code> con
        <code>c1</code> y actualiza únicamente <code>c1.saldo</code>. Ese mecanismo uniforme es la base sobre la que se
        construyen bibliotecas enteras de Python, desde manejo de archivos hasta interfaces gráficas y ciencia de datos.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Crea una segunda instancia <code>c2 = CuentaKiosco("Mateo")</code> sin pasar el saldo inicial y comprueba que
          arranca en <code>0</code> mientras <code>c1</code> conserva sus <code>3500</code> sin interferirse.
        </p>
      </div>

      <h2>3. Errores reales al definir y usar clases</h2>
      <p>
        Los dos tropiezos más frecuentes al comenzar con POO son olvidar escribir <code>self</code> en la firma de un
        método y consultar un atributo con un nombre distinto al que guardaste en <code>__init__</code>. Ejecuta el
        siguiente bloque para ver el mensaje exacto de <code>TypeError</code> que entrega Python 3.12 cuando falta
        <code>self</code>.
      </p>

      <p>
        Leer con atención estos dos mensajes de error te dará velocidad al programar objetos reales: siempre que veas
        que un método recibió un argumento de más respecto a su firma, revisa si olvidaste declarar <code>self</code>; y
        siempre que aparezca un error de atributo faltante, vuelve al constructor y verifica que hayas escrito el prefijo
        <code>self.</code> delante del nombre correcto.
      </p>

      <div class="code-playground" data-filename="error_falta_self.py" data-expected-error="TypeError">
        <textarea class="code-editor" spellcheck="false">class Perro:
    def ladrar():
        print("¡Guau!")

p = Perro()
p.ladrar()</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar <code>self</code> en la firma de un método</div>
        <p>
          Al llamar a <code>p.ladrar()</code> sin <code>self</code> en la definición, Python envía <code>p</code>
          automáticamente y lanza en Python 3.12:
        </p>
        <pre><code>TypeError: Perro.ladrar() takes 0 positional arguments but 1 was given</code></pre>
        <p>
          Ese argumento "extra" que menciona el error es precisamente la instancia <code>p</code>. Agrega siempre
          <code>self</code> como primer parámetro de cada método de instancia.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: leer un atributo inexistente u olvidar un argumento de <code>__init__</code></div>
        <p>
          Si olvidas escribir <code>self.edad = edad</code> y luego lees <code>p.edad</code>, Python 3.12 detiene la
          ejecución con:
        </p>
        <pre><code>AttributeError: 'Perro' object has no attribute 'edad'</code></pre>
        <p>
          Y si instancias <code>Perro()</code> omitiendo un argumento obligatorio de <code>__init__</code>, verás:
        </p>
        <pre><code>TypeError: Perro.__init__() missing 1 required positional argument: 'nombre'</code></pre>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. En una clase Python, ¿qué representa el parámetro <code>self</code> dentro de <code>__init__</code> y los métodos?</p>
          <label class="quiz-option" data-feedback="Incorrecto: self no es una palabra reservada fija del lenguaje ni un número; apunta al objeto actual.">
            <input type="radio" name="q-m8-1-1" value="a" /> El nombre del archivo <code>.py</code> actual
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! self referencia a la instancia concreta sobre la cual se invocó el método.">
            <input type="radio" name="q-m8-1-1" value="b" /> La instancia concreta que está ejecutando el método
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: no es una copia de todas las instancias creadas.">
            <input type="radio" name="q-m8-1-1" value="c" /> Una lista global con todos los objetos de la clase
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M7) ¿Qué devuelve un método o función en Python si termina sin ejecutar un <code>return</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Toda función o método sin return devuelve implícitamente None.">
            <input type="radio" name="q-m8-1-2" value="a" /> <code>None</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: no devuelve self automáticamente salvo que tú escribas return self.">
            <input type="radio" name="q-m8-1-2" value="b" /> <code>self</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: no lanza error; simplemente entrega None.">
            <input type="radio" name="q-m8-1-2" value="c" /> Lanza <code>AttributeError</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. Escribes <code>def saludar():</code> dentro de <code>class Cliente:</code> y llamas a <code>c.saludar()</code>. ¿Qué error aparece?</p>
          <label class="quiz-option" data-feedback="Incorrecto: SyntaxError ocurre al escribir mal la gramática, no al omitir self.">
            <input type="radio" name="q-m8-1-3" value="a" /> <code>SyntaxError</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el método sí existe como atributo, así que no es AttributeError.">
            <input type="radio" name="q-m8-1-3" value="b" /> <code>AttributeError</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Python pasa la instancia c automáticamente y lanza TypeError porque el método declara 0 parámetros.">
            <input type="radio" name="q-m8-1-3" value="c" /> <code>TypeError</code> por recibir 1 argumento posicional inesperado
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-2"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-3"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Una clase (<code>PascalCase</code>) es el plano; cada instancia creada al llamarla es un objeto independiente.</li>
          <li><code>__init__(self, ...)</code> inicializa los atributos propios de cada nueva instancia.</li>
          <li><code>self</code> siempre va primero en la definición de métodos, pero Python lo pasa automáticamente al llamar.</li>
          <li>Omitir <code>self</code> dispara <code>TypeError</code>; leer un atributo no guardado dispara <code>AttributeError</code>.</li>
          <li>Unir datos y métodos en una clase evita pasar diccionarios sueltos de una función a otra.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m8-leccion-2">Lección 2: Trabajar con clases e instancias</a>
          aprenderás a dar valores iniciales por defecto, validar cambios de estado con métodos y distinguir atributos de
          instancia frente a atributos de clase.
        </p>
      </section>
`
  },
  {
    id: "m8-leccion-2",
    v: 2,
    title: "Lección 2. Trabajar con clases e instancias",
    isSub: false,
    html: `
      <h1>Módulo 8 · Lección 2: Trabajar con clases e instancias</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m8-leccion-1">Crear y usar una clase</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Definir atributos con valor inicial por defecto dentro de <code>__init__</code> sin exigirlos como parámetro.</li>
            <li>Actualizar e incrementar atributos a través de métodos validadores que protejan reglas del negocio.</li>
            <li>Distinguir entre <strong>atributos de instancia</strong> (únicos por objeto) y <strong>atributos de clase</strong> (compartidos).</li>
            <li>Evitar el error de declarar listas o diccionarios mutables directamente a nivel de clase.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Un vehículo recién salido de la automotora siempre parte con <code>0</code> kilómetros en el odómetro, y una
        tarjeta de transporte no debería aceptar que alguien le asigne saldo negativo por error. En esta lección verás
        cómo controlar el estado interno de tus instancias mediante valores iniciales, métodos con validación y una
        separación clara entre atributos de clase y de instancia.
      </p>

      <h2>1. Atributos con valor inicial y métodos que validan cambios</h2>
      <p>
        No todos los atributos tienen que recibirse como parámetros en <code>__init__</code>. Si todo bus o automóvil
        comienza con <code>self.kilometraje = 0</code>, basta asignarlo directamente dentro del constructor. Luego, en
        lugar de modificar <code>bus.kilometraje = -50</code> a mano desde afuera, ofreces métodos dedicados como
        <code>actualizar_kilometraje(nuevo_km)</code> e <code>incrementar_kilometraje(km)</code> que rechazan retrocesos
        o valores negativos.
      </p>
      <p>
        Este principio se conoce como <strong>encapsulamiento de reglas</strong>: la propia clase cuida que su estado
        permanezca siempre coherente, sin depender de que cada parte del programa recuerde repetir el mismo
        <code>if</code> antes de tocar un atributo.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m8-2-a">Si el odómetro está en <code>120</code> km e intentas llamar a <code>actualizar_odometro(80)</code>, ¿qué valor quedará guardado al final?</label>
          <textarea id="pred-m8-2-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Queda en <code>120</code> km porque la validación impide retroceder el odómetro.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="odometro_validado.py">
        <textarea class="code-editor" spellcheck="false">class BusInterurbano:
    """Representa un bus con control seguro de kilometraje."""

    def __init__(self, marca, modelo, anio):
        self.marca = marca
        self.modelo = modelo
        self.anio = anio
        self.odometro = 0

    def actualizar_odometro(self, km):
        if km >= self.odometro:
            self.odometro = km
            return True
        return False

    def sumar_viaje(self, km):
        if km > 0:
            self.odometro += km


bus = BusInterurbano("Marcopolo", "Paradiso", 2024)
bus.actualizar_odometro(120)
print("¿Permitió retroceder a 80?:", bus.actualizar_odometro(80))
bus.sumar_viaje(45)
print("Kilometraje final:", bus.odometro)</textarea>
      </div>

      <div id="m8-car-live" class="viz-card"></div>

      <h2>2. Atributos de instancia frente a atributos de clase</h2>
      <p>
        Un <strong>atributo de instancia</strong> se crea dentro de <code>__init__</code> usando <code>self.nombre</code>
        y pertenece exclusivamente a ese objeto. Un <strong>atributo de clase</strong>, en cambio, se declara directamente
        en el cuerpo de la clase (fuera de <code>__init__</code>) y es <strong>compartido por todas las instancias</strong>.
      </p>
      <p>
        Los atributos de clase son ideales para constantes comunes como <code>IVA = 0.19</code> o
        <code>MONEDA = "CLP"</code>, o para un contador compartido de objetos creados. Sin embargo, si colocas una lista
        mutable como <code>pedidos = []</code> a nivel de clase y haces <code>self.pedidos.append(...)</code>, todas las
        instancias escribirán sobre la misma lista compartida.
      </p>

      <div class="code-playground" data-filename="atributos_clase_vs_instancia.py">
        <textarea class="code-editor" spellcheck="false">class ProductoFeria:
    moneda = "CLP"  # Atributo de clase (constante compartida)

    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio
        self.etiquetas = []  # Atributo de instancia (propio de cada objeto)

    def agregar_etiqueta(self, texto):
        self.etiquetas.append(texto)


p1 = ProductoFeria("Palta Hass", 3800)
p2 = ProductoFeria("Tomate Limachino", 1600)
p1.agregar_etiqueta("oferta")
print(p1.nombre, p1.etiquetas, p1.moneda)
print(p2.nombre, p2.etiquetas, p2.moneda)</textarea>
      </div>

      <div class="interactive-widget" id="m8-class-vs-inst-lab">
        <div class="widget-title">Atributo de clase mutable vs. atributo de instancia</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-del" id="m8-cvi-bad">Modo Trampa (atributo de clase)</button>
          <button type="button" class="code-btn btn-viz-add" id="m8-cvi-good">Modo Correcto (self.trucos = [])</button>
          <button type="button" class="code-btn btn-viz-copy" id="m8-cvi-add">Agregar truco a perro1</button>
          <button type="button" class="code-btn" id="m8-cvi-reset">↺ Reiniciar</button>
        </div>
        <div class="demo-code-line" id="m8-cvi-code"></div>
        <div class="div-cards" id="m8-cvi-cards" style="margin-top:8px;"></div>
      </div>

      <h2>3. Métodos especiales útiles: <code>__str__</code> para imprimir limpio</h2>
      <p>
        Si imprimes directamente una instancia sin definir <code>__str__(self)</code>, Python muestra una cadena técnica
        poco legible con la dirección de memoria (como <code>&lt;__main__.Bus object at 0x...&gt;</code>). Al definir
        <code>__str__(self)</code> devolviendo una cadena descriptiva, cualquier <code>print(instancia)</code> o
        <span lang="en">f-string</span> mostrará un resumen claro y determinista.
      </p>

      <p>
        Además de facilitar la depuración en consola, implementar este método convierte tus instancias en salidas claras
        para boletas, registros de eventos y pruebas automáticas, sin depender nunca de direcciones de memoria variables.
      </p>

      <div class="code-playground" data-filename="metodo_str.py">
        <textarea class="code-editor" spellcheck="false">class TarjetaTransporte:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def __str__(self):
        return f"Tarjeta({self.titular}, saldo=\${self.saldo})"


t = TarjetaTransporte("Sofía", 4200)
print(t)</textarea>
      </div>

      <p>
        Pensar en los métodos como guardianes del estado cambia por completo la manera en que diseñas programas medianos.
        En lugar de repartir validaciones repetidas por todo tu archivo principal cada vez que un usuario recarga una
        tarjeta o registra un viaje en bus, concentras la regla una sola vez dentro del método de la clase. Si mañana la
        empresa decide prohibir recargas mayores a un límite diario o exigir un mínimo de saldo, editas un único método y
        todas las instancias del sistema heredan la regla nueva al instante.
      </p>
      <p>
        También conviene distinguir bien cuándo un dato merece ser atributo de clase y cuándo pertenece a la instancia.
        Pregúntate siempre si ese valor puede variar de un objeto a otro o si podría modificarse en plena ejecución. Una
        moneda oficial o una tasa fija compartida encaja bien como atributo de clase; en cambio, un saldo, un odómetro,
        un carrito de compras o una lista de etiquetas siempre deben crearse en <code>__init__</code> sobre
        <code>self</code> para garantizar aislamiento completo entre objetos.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega un método <code>pagar_pasaje(self, tarifa)</code> que solo descuente si <code>self.saldo &gt;= tarifa</code>
          y devuelva <code>True</code> o <code>False</code>. Prueba llamarlo dos veces seguidas y luego imprime
          <code>t</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: lista mutable declarada como atributo de clase</div>
        <p>
          Si declaras <code>etiquetas = []</code> directamente bajo <code>class Producto:</code> en vez de
          <code>self.etiquetas = []</code> dentro de <code>__init__</code>, llamar a <code>p1.etiquetas.append("oferta")</code>
          también hace aparecer <code>"oferta"</code> dentro de <code>p2.etiquetas</code>. Inicializa siempre las
          colecciones mutables dentro de <code>__init__</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: devolver algo que no sea <code>str</code> desde <code>__str__</code></div>
        <p>
          Si escribes <code>def __str__(self): return self.saldo</code> devolviendo un entero en lugar de una cadena,
          al hacer <code>print(t)</code> Python 3.12 lanza:
        </p>
        <pre><code>TypeError: __str__ returned non-string (type int)</code></pre>
        <p>
          Asegúrate de que <code>__str__</code> devuelva siempre una cadena (<code>str</code>), por ejemplo usando una <span lang="en">f-string</span>.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">1. ¿Dónde debes inicializar una lista propia de cada instancia (por ejemplo el historial de compras de un cliente)?</p>
          <label class="quiz-option" data-feedback="Incorrecto: fuera de __init__ se vuelve atributo de clase compartido por todos los clientes.">
            <input type="radio" name="q-m8-2-1" value="a" /> Directamente en el cuerpo de la clase como <code>historial = []</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: como valor por defecto mutable en __init__ también se comparte entre instancias.">
            <input type="radio" name="q-m8-2-1" value="b" /> Como valor por defecto <code>def __init__(self, historial=[]):</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Asignar self.historial = [] dentro de __init__ crea una lista nueva e independiente para cada instancia.">
            <input type="radio" name="q-m8-2-1" value="c" /> Dentro de <code>__init__</code> con <code>self.historial = []</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">2. (Repaso M7) ¿Qué patrón evita el bug del valor por defecto mutable cuando un parámetro opcional recibe una lista?</p>
          <label class="quiz-option" data-feedback="Incorrecto: pasar lista=[] en la firma crea una única lista compartida.">
            <input type="radio" name="q-m8-2-2" value="a" /> Usar <code>lista=[]</code> directamente en la firma
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Usar lista=None e inicializar [] dentro si es None garantiza aislamiento entre llamadas.">
            <input type="radio" name="q-m8-2-2" value="b" /> Usar <code>lista=None</code> y crear <code>[]</code> dentro si es <code>None</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: usar *args cambia la firma a tupla de argumentos variables.">
            <input type="radio" name="q-m8-2-2" value="c" /> Reemplazarlo siempre por <code>*args</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">3. ¿Por qué conviene actualizar el odómetro con un método en lugar de asignarlo directo desde afuera?</p>
          <label class="quiz-option" data-feedback="¡Correcto! Un método permite validar reglas como rechazar retrocesos o montos negativos en un solo lugar.">
            <input type="radio" name="q-m8-2-3" value="a" /> Porque el método puede validar reglas y rechazar valores inválidos
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: Python permite asignar atributos directamente, aunque saltarse la validación sea riesgoso.">
            <input type="radio" name="q-m8-2-3" value="b" /> Porque Python prohíbe modificar atributos con el operador <code>=</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los atributos de instancia no desaparecen al asignarlos.">
            <input type="radio" name="q-m8-2-3" value="c" /> Porque asignar un atributo directo borra la instancia
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-4"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-5"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Los atributos con valor inicial fijo (como <code>self.odometro = 0</code>) se asignan dentro de <code>__init__</code>.</li>
          <li>Usa métodos validadores para proteger las reglas del estado y evitar datos inconsistentes.</li>
          <li>Los atributos de instancia viven en <code>self</code>; los atributos de clase se comparten entre todos los objetos.</li>
          <li>Nunca declares listas o diccionarios mutables a nivel de clase si deben ser propios de cada instancia.</li>
          <li>Define <code>__str__(self)</code> devolviendo una cadena para que <code>print(objeto)</code> sea claro y determinista.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m8-leccion-3">Lección 3: Herencia</a> aprenderás a crear clases
          especializadas a partir de una clase base usando <code>super()</code>, sobrescritura y composición.
        </p>
      </section>
`
  },
  {
    id: "m8-leccion-3",
    v: 2,
    title: "Lección 3. Herencia",
    isSub: false,
    html: `
      <h1>Módulo 8 · Lección 3: Herencia</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m8-leccion-2">Clases e instancias</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Crear una subclase con <code>class Hija(Padre):</code> e inicializar la clase base mediante <code>super().__init__(...)</code>.</li>
            <li>Sobrescribir métodos heredados para adaptar el comportamiento en la clase hija.</li>
            <li>Usar <strong>composición</strong> (instancias como atributos) cuando un objeto "tiene un" componente complejo.</li>
            <li>Verificar relaciones de herencia con <code>isinstance()</code> y decidir entre herencia y composición.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Supón que ya tienes una clase <code>Vehiculo</code> probada con marca, modelo y kilometraje, y ahora necesitas
        modelar un <code>BusElectrico</code> que además tenga batería y autonomía. Copiar y pegar toda la clase original
        duplicaría errores. Con la <strong>herencia</strong>, una clase hija hereda automáticamente todos los atributos y
        métodos de su clase padre y solo agrega o ajusta lo que la hace diferente.
      </p>

      <h2>1. Heredar con <code>super().__init__()</code> y sobrescribir métodos</h2>
      <p>
        Al escribir <code>class BusElectrico(Vehiculo):</code> indicas que todo bus eléctrico <strong>es un</strong>
        vehículo. Dentro del <code>__init__</code> de la clase hija, llamas a <code>super().__init__(marca, modelo)</code>
        para delegar la inicialización de los atributos heredados a la clase padre sin repetir código. Después, puedes
        añadir atributos exclusivos (como <code>self.kwh</code>) o redefinir (<strong>sobrescribir</strong>) un método
        del padre con el mismo nombre para cambiar su respuesta en la hija.
      </p>

      <div id="m8-inherit-tree" class="viz-card"></div>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m8-3-a">Al llamar a <code>ev.describir()</code>, ¿se ejecuta la versión de <code>Vehiculo</code> o la sobrescrita en <code>BusElectrico</code>?</label>
          <textarea id="pred-m8-3-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Python busca primero el método en la clase hija (<code>BusElectrico</code>), por lo que ejecuta la versión sobrescrita e incluye la capacidad en kWh.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="herencia_super.py">
        <textarea class="code-editor" spellcheck="false">class Vehiculo:
    def __init__(self, marca, modelo):
        self.marca = marca
        self.modelo = modelo

    def describir(self):
        return f"{self.marca} {self.modelo}"


class BusElectrico(Vehiculo):
    def __init__(self, marca, modelo, kwh=120):
        super().__init__(marca, modelo)
        self.kwh = kwh

    def describir(self):
        return f"{super().describir()} (eléctrico {self.kwh} kWh)"


ev = BusElectrico("BYD", "K9", 250)
print(ev.describir())
print("¿Es Vehiculo?:", isinstance(ev, Vehiculo))</textarea>
      </div>

      <div id="m8-who-responds" class="viz-card"></div>

      <h2>2. Composición: instancias como atributos ("tiene un")</h2>
      <p>
        Cuando una clase empieza a acumular demasiados detalles de un subcomponente —por ejemplo, voltaje, ciclos de
        carga, temperatura y autonomía de una batería— conviene extraer ese componente a su propia clase
        <code>Bateria</code> y guardar una instancia dentro de <code>BusElectrico</code> (<code>self.bateria = Bateria(kwh)</code>).
      </p>
      <p>
        Esa técnica se llama <strong>composición</strong> y responde a la regla de diseño: usa herencia para relaciones
        <strong>"es un"</strong> (un <code>BusElectrico</code> es un <code>Vehiculo</code>) y composición para
        relaciones <strong>"tiene un"</strong> (un <code>BusElectrico</code> tiene una <code>Bateria</code>).
      </p>

      <div class="code-playground" data-filename="composicion_bateria.py">
        <textarea class="code-editor" spellcheck="false">class Bateria:
    def __init__(self, kwh=120):
        self.kwh = kwh

    def autonomia_km(self):
        return self.kwh * 2


class BusElectrico:
    def __init__(self, marca, kwh=120):
        self.marca = marca
        self.bateria = Bateria(kwh)


bus = BusElectrico("Yutong", 200)
print(f"{bus.marca} -> autonomía: {bus.bateria.autonomia_km()} km")</textarea>
      </div>

      <p>
        Comprender cómo Python resuelve un método en una jerarquía de herencia te ahorrará confusiones cuando depures
        clases grandes. Cada vez que invocas <code>ev.describir()</code>, el intérprete sigue un orden de búsqueda claro:
        primero revisa si el método está definido en la clase exacta del objeto (<code>BusElectrico</code>); si no lo
        encuentra allí, sube hacia su clase padre (<code>Vehiculo</code>) y así sucesivamente hasta llegar a la clase
        raíz <code>object</code>. Por eso, sobrescribir un método en la hija reemplaza el comportamiento únicamente para
        las instancias hijas, dejando intactas a las instancias creadas directamente desde la clase padre.
      </p>
      <p>
        Por otra parte, la composición se vuelve indispensable apenas notas que una clase empieza a crecer demasiado o a
        mezclar responsabilidades distintas. Si un vehículo tiene motor, batería y registro de mantenciones, modelar cada
        subsistema como una clase pequeña e independiente permite probar la batería por separado, reutilizarla en una
        bicicleta eléctrica o un camión y mantener cada archivo corto y fácil de leer. En la práctica profesional, muchos
        equipos prefieren la composición por defecto y reservan la herencia para especializaciones genuinas donde la
        relación "es un" se cumple sin excepciones.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega un método <code>mejorar_bateria(self)</code> en <code>Bateria</code> que suba <code>self.kwh</code> a
          <code>300</code> si es menor, llámalo con <code>bus.bateria.mejorar_bateria()</code> y vuelve a consultar
          <code>autonomia_km()</code>.
        </p>
      </div>

      <h2>3. Herencia vs. composición en la práctica</h2>
      <table>
        <thead>
          <tr><th scope="col">Criterio</th><th scope="col">Herencia (<code>es un</code>)</th><th scope="col">Composición (<code>tiene un</code>)</th></tr>
        </thead>
        <tbody>
          <tr><td>Relación natural</td><td><code>Admin</code> es un <code>Usuario</code>.</td><td><code>BusElectrico</code> tiene una <code>Bateria</code>.</td></tr>
          <tr><td>Reutilización</td><td>Hereda interfaz y atributos del padre.</td><td>Delega trabajo a una instancia interna.</td></tr>
          <tr><td>Flexibilidad</td><td>Acopla hija y padre en jerarquía fija.</td><td>Permite cambiar o combinar piezas fácilmente.</td></tr>
        </tbody>
      </table>

      <p>
        Una pregunta práctica muy útil antes de elegir herencia es comprobar si la frase "todo X es siempre un Y" tiene
        sentido real en tu problema. Un bus eléctrico siempre es un vehículo y un administrador siempre es un usuario,
        por lo que heredar atributos y métodos base simplifica el diseño y evita duplicación. En cambio, una cafetería
        contiene una máquina de café y un pedido contiene productos: ahí la composición mantiene cada clase pequeña,
        intercambiable y mucho más fácil de mantener cuando cambian los requisitos del sistema.
      </p>
      <p>
        Al escribir subclases, acostúmbrate también a verificar siempre que el constructor hijo invoque al constructor del
        padre al comienzo de su cuerpo, antes de inicializar los atributos propios de la subclase.
      </p>

      <div class="code-playground" data-filename="error_olvido_super.py" data-expected-error="AttributeError">
        <textarea class="code-editor" spellcheck="false">class Usuario:
    def __init__(self, nombre):
        self.nombre = nombre

class Admin(Usuario):
    def __init__(self, nombre, nivel):
        self.nivel = nivel  # Faltó super().__init__(nombre)

a = Admin("Camila", 1)
print(a.nombre)</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: olvidar <code>super().__init__(...)</code> en la subclase</div>
        <p>
          Si defines <code>__init__</code> en la clase hija y olvidas llamar a <code>super().__init__(...)</code>, el
          constructor del padre nunca se ejecuta y al leer un atributo heredado Python 3.12 lanza:
        </p>
        <pre><code>AttributeError: 'Admin' object has no attribute 'nombre'</code></pre>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: forzar herencia cuando la relación es "tiene un"</div>
        <p>
          Hacer <code>class Bus(Bateria):</code> solo para reutilizar <code>autonomia_km()</code> confunde el modelo:
          un bus <em>no es</em> una batería. Usa composición (<code>self.bateria = Bateria(...)</code>) siempre que un
          objeto contenga a otro como componente.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. Si una subclase define su propio <code>__init__</code>, ¿qué debe hacer para inicializar los atributos heredados?</p>
          <label class="quiz-option" data-feedback="¡Correcto! super().__init__(...) ejecuta el constructor de la clase padre sobre la misma instancia.">
            <input type="radio" name="q-m8-3-1" value="a" /> Llamar a <code>super().__init__(...)</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: cuando la hija define __init__, reemplaza al del padre salvo que llame a super().">
            <input type="radio" name="q-m8-3-1" value="b" /> Nada, Python ejecuta ambos constructores solos
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: del no inicializa atributos heredados.">
            <input type="radio" name="q-m8-3-1" value="c" /> Usar <code>del self</code> al principio
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M7) ¿Qué sucede si pasas una lista a un método sin copiarla y el método llama a <code>.pop()</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: Python pasa una referencia al mismo objeto lista, no una copia.">
            <input type="radio" name="q-m8-3-2" value="a" /> La lista original afuera queda intacta
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: mutar una lista recibida es completamente válido y no lanza TypeError.">
            <input type="radio" name="q-m8-3-2" value="b" /> Lanza <code>TypeError</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! La lista original también pierde el elemento porque ambas referencias apuntan al mismo objeto.">
            <input type="radio" name="q-m8-3-2" value="c" /> La lista original afuera también se modifica
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. Quieres modelar que una <code>Cafeteria</code> tiene una <code>MaquinaCafe</code>. ¿Qué diseño encaja mejor?</p>
          <label class="quiz-option" data-feedback="Incorrecto: una cafetería no es una máquina de café; forzar herencia ensucia la jerarquía.">
            <input type="radio" name="q-m8-3-3" value="a" /> Herencia: <code>class Cafeteria(MaquinaCafe):</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Es una relación 'tiene un', ideal para composición (self.maquina = MaquinaCafe()).">
            <input type="radio" name="q-m8-3-3" value="b" /> Composición: guardar una instancia de <code>MaquinaCafe</code> como atributo
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: las variables globales rompen el aislamiento entre distintas cafeterías.">
            <input type="radio" name="q-m8-3-3" value="c" /> Usar variables globales fuera de toda clase
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-6"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-7"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-8"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-9"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li><code>class Hija(Padre):</code> hereda los atributos y métodos de la clase base sin duplicar código.</li>
          <li>Llama a <code>super().__init__(...)</code> dentro del constructor de la hija para inicializar la parte heredada.</li>
          <li>Redefinir un método con el mismo nombre en la hija sobrescribe el comportamiento heredado.</li>
          <li>Usa herencia para relaciones "es un" y composición (instancias como atributos) para relaciones "tiene un".</li>
          <li><code>isinstance(obj, Clase)</code> comprueba si un objeto pertenece a una clase o a cualquiera de sus subclases.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m8-leccion-4">Lección 4: Importar clases</a> aprenderás a separar tus
          clases en módulos <code>.py</code> limpios y conectar módulos que dependen entre sí.
        </p>
      </section>
`
  }
];
