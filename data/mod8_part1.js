/**
 * Módulo 8 (Parte 1): Clases — Lecciones 1 a 3.
 */
window.MOD8_PART1 = [
  {
    id: "m8-leccion-1",
    title: "Lección 1. Crear y usar una clase",
    isSub: true,
    html: `
      <h1>Módulo 8 · Lección 1: Crear y usar una clase</h1>
      <p>
        Imagina que estás programando un juego de simulación con cientos de mascotas virtuales. Con lo que sabes hasta
        ahora, podrías representar cada perro mediante un diccionario suelto (<code>{"nombre": "Willie", "edad": 6}</code>)
        y escribir funciones externas como <code>sentar_perro(perro_dict)</code> o <code>rodar_perro(perro_dict)</code>.
        El problema aparece cuando el proyecto crece: nada garantiza que todos los diccionarios tengan las mismas claves,
        las funciones quedan dispersas por todo el archivo y cualquier error de tipeo en una clave rompe el programa en
        silencio.
      </p>
      <p>
        La <strong>Programación Orientada a Objetos (POO)</strong> nace precisamente para resolver este desorden: agrupa en
        una sola unidad —llamada <strong>clase</strong>— tanto el <strong>estado</strong> (los datos o atributos) como el
        <strong>comportamiento</strong> (las funciones o métodos) que operan sobre esos datos.
      </p>

      <h2>1.1 Clase (molde) vs. instancia (objeto en memoria) y anatomía de <code>__init__</code></h2>
      <p>
        Piensa en una <strong>clase</strong> como el plano arquitectónico de una casa o un molde de galletas: define qué
        datos tendrá cada entidad y qué acciones sabrá realizar, pero no es todavía un objeto concreto. Una
        <strong>instancia</strong> (u objeto) es cada ejemplar real fabricado en memoria a partir de ese molde. Por
        convención PEP 8, los nombres de clases se escriben en <code>PascalCase</code> (como <code>Perro</code> o
        <code>CuentaBancaria</code>).
      </p>

      <div id="m8-mold-diagram" class="viz-card"></div>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">perro.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Perro:
    """Modela un perro con nombre, edad y acciones básicas."""

    def __init__(self, nombre, edad):
        """Inicializa los atributos nombre y edad de la nueva instancia."""
        self.nombre = nombre
        self.edad = edad

    def sentarse(self):
        """Simula un perro sentándose en respuesta a una orden."""
        print(f"{self.nombre} ahora está sentado.")


mi_perro = Perro("Willie", 6)
print(f"Mi perro se llama {mi_perro.nombre} y tiene {mi_perro.edad} años.")
mi_perro.sentarse()</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Observa qué ocurre en memoria cuando Python ejecuta la línea 14 (<code>mi_perro = Perro("Willie", 6)</code>).
        Primero reserva un espacio nuevo en el <em>heap</em> para el objeto vacío y acto seguido invoca automáticamente al
        método especial <code>__init__</code> (constructor/inicializador), pasándole de forma invisible ese objeto recién
        creado como primer argumento en el parámetro <code>self</code>.
      </p>
      <p>
        Dentro de <code>__init__</code>, las líneas 6 y 7 (<code>self.nombre = nombre</code> y <code>self.edad = edad</code>)
        adhieren esos dos valores al diccionario interno de atributos de esa instancia concreta. Cuando en la línea 16
        llamas a <code>mi_perro.sentarse()</code>, Python traduce esa expresión por debajo a
        <code>Perro.sentarse(mi_perro)</code>, entregando nuevamente el objeto en <code>self</code> para que el método
        sepa exactamente qué <code>self.nombre</code> imprimir.
      </p>

      <h2>1.2 Error deliberado: olvidar el parámetro <code>self</code> en un método</h2>
      <p>
        Como Python siempre inyecta la instancia como primer argumento implícito al llamar un método con notación de punto,
        olvidar escribir <code>self</code> en la definición provoca de inmediato un <code>TypeError</code> desconcertante
        para principiantes:
      </p>

      <div class="code-block"><pre><code>class Perro:
    def __init__(self, nombre):
        self.nombre = nombre

    def sentarse():   # ¡Falta self!
        print("Sentado")

p = Perro("Willie")
p.sentarse()

# Traceback (most recent call last):
#   File "self_err.py", line 9, in &lt;module&gt;
#     p.sentarse()
# TypeError: Perro.sentarse() takes 0 positional arguments but 1 was given</code></pre></div>

      <p>
        Aunque escribiste <code>p.sentarse()</code> con los paréntesis vacíos, el traceback dice <em>"se dio 1 argumento
        posicional"</em>: ese argumento fantasma es la propia instancia <code>p</code> que Python intentó pasar como
        <code>self</code>. Añadir <code>self</code> como primer parámetro soluciona el error al instante.
      </p>

      <h2>1.3 Múltiples instancias independientes con estado propio</h2>
      <p>
        La verdadera potencia de una clase aparece al instanciar múltiples objetos desde el mismo molde: cada objeto
        conserva su propio bloque de atributos en memoria, de modo que modificar o consultar a uno jamás altera al otro.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">varios_perros.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Perro:
    def __init__(self, nombre, edad):
        self.nombre = nombre
        self.edad = edad

    def cumplir_anios(self):
        self.edad += 1
        print(f"¡Feliz cumpleaños, {self.nombre}! Ahora tienes {self.edad}.")


mi_perro = Perro("Willie", 6)
tu_perro = Perro("Lucy", 3)

mi_perro.cumplir_anios()
print(f"Edad de Willie: {mi_perro.edad} | Edad de Lucy: {tu_perro.edad}")</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        En las líneas 11 y 12 se crean dos objetos separados en memoria: <code>mi_perro</code> (con <code>nombre="Willie"</code>
        y <code>edad=6</code>) y <code>tu_perro</code> (con <code>nombre="Lucy"</code> y <code>edad=3</code>). Al ejecutar
        <code>mi_perro.cumplir_anios()</code>, <code>self</code> apunta exclusivamente al bloque de Willie; su atributo
        <code>self.edad</code> sube a <code>7</code>, mientras Lucy sigue intacta con <code>3</code> años.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">identidad_objetos.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Perro:
    def __init__(self, nombre):
        self.nombre = nombre

a = Perro("Max")
b = Perro("Max")
print("¿Mismo objeto en memoria?:", a is b)
print("ID de a:", id(a), "| ID de b:", id(b))</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Incluso cuando dos instancias reciben exactamente los mismos argumentos (<code>Perro("Max")</code>), Python crea
        dos objetos independientes en direcciones de memoria distintas, como confirma <code>a is b</code> devolviendo
        <code>False</code>. Cada objeto conserva su propio espacio de atributos y su propio ciclo de vida en memoria.
      </p>
      <p>
        Esta separación es la base de los sistemas orientados a objetos: puedes tener mil usuarios conectados, diez mil
        productos en un catálogo o cien enemigos en pantalla usando exactamente la misma definición de clase, sin que
        el estado de un objeto interfiera jamás con el de otro.
      </p>

      <h3>Fábrica interactiva de objetos</h3>
      <p>
        Prueba el molde <code>Perro</code> en vivo: escribe un nombre y una edad, crea varias instancias y llama a sus métodos para ver cómo cada tarjeta mantiene su propio estado.
      </p>
      <div id="m8-factory-viz" class="viz-card"></div>

      <div class="callout">
        <div class="callout-title">No pongas <code>return</code> con un valor dentro de <code>__init__</code></div>
        <p>
          El método <code>__init__</code> solo inicializa <code>self</code> y debe devolver implícitamente <code>None</code>.
          Si intentas hacer <code>return self.nombre</code> dentro de <code>__init__</code>, Python lanzará
          <code>TypeError: __init__() should return None</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Olvidar los paréntesis al instanciar: <code>Perro</code> vs. <code>Perro(...)</code></div>
        <p>
          Si escribes <code>p = Perro</code> sin paréntesis, no creas ningún perro; solo guardas una referencia a la clase
          misma y luego fallará al intentar acceder a <code>p.nombre</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Sin <code>self.</code>, las variables dentro de <code>__init__</code> desaparecen</div>
        <p>
          Si escribes <code>nombre = nombre</code> en vez de <code>self.nombre = nombre</code>, estarás creando una variable
          local temporal que muere al terminar <code>__init__</code>, lanzando <code>AttributeError</code> en cuanto
          intentes leer ese atributo desde otro método o desde fuera.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>self</code> es una convención universal, no una palabra reservada</div>
        <p>
          Aunque técnicamente Python aceptaría otro nombre para el primer parámetro, toda la comunidad y las herramientas
          de análisis exigen usar siempre <code>self</code> en métodos de instancia para mantener el código legible por
          cualquier desarrollador.
        </p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-9-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-2"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-3"></div>
    `
  },
  {
    id: "m8-leccion-2",
    title: "Lección 2. Trabajar con clases e instancias",
    isSub: true,
    html: `
      <h1>Módulo 8 · Lección 2: Trabajar con clases e instancias</h1>
      <p>
        Una vez que creas una clase para modelar una entidad real —por ejemplo un automóvil en una agencia o una cuenta
        bancaria—, el objeto no permanece congelado para siempre. El kilometraje aumenta con cada viaje, el saldo sube y
        baja, y algunas reglas de negocio nunca deben romperse: ningún cuentakilómetros legítimo puede retroceder ni una
        cuenta estándar quedar con saldo negativo por error.
      </p>
      <p>
        En esta lección aprenderás a definir atributos con valores iniciales predeterminados, las tres formas de
        modificar atributos protegiendo invariantes de negocio y cómo evitar una de las trampas más peligrosas de la POO
        en Python: los atributos de clase mutables.
      </p>

      <h2>2.1 Atributos con valor por defecto en <code>__init__</code></h2>
      <p>
        No todos los atributos de una instancia deben pedirse como argumentos al usuario al crearla. Si todo automóvil
        nuevo sale de fábrica con cero kilómetros, puedes inicializar <code>self.cuentakilometros = 0</code> directamente
        en <code>__init__</code> sin incluirlo en la lista de parámetros.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">coche.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Coche:
    """Representa un coche con kilometraje inicializado en cero."""

    def __init__(self, fabricante, modelo, anio):
        self.fabricante = fabricante
        self.modelo = modelo
        self.anio = anio
        self.cuentakilometros = 0

    def obtener_nombre_descriptivo(self):
        return f"{self.anio} {self.fabricante} {self.modelo}".title()

    def leer_cuentakilometros(self):
        print(f"Este coche tiene {self.cuentakilometros} kilómetros.")


mi_coche = Coche("audi", "a4", 2024)
print(mi_coche.obtener_nombre_descriptivo())
mi_coche.leer_cuentakilometros()</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        En la línea 8, Python crea el atributo <code>cuentakilometros</code> dentro de cada instancia nueva con valor
        <code>0</code>. Este patrón evita obligar a quien instancia la clase a pasar un argumento obvio cada vez que crea
        un objeto recién salido de fábrica.
      </p>
      <p>
        En la línea 11, el método <code>obtener_nombre_descriptivo</code> lee los atributos de <code>self</code> y retorna
        un string formateado en lugar de imprimirlo directamente, permitiendo al código llamador decidir si desea
        mostrarlo en consola, guardarlo en un archivo de registro o enviarlo a una interfaz web.
      </p>

      <h2>2.2 Las 3 formas de modificar un atributo y proteger invariantes</h2>
      <p>
        A medida que el programa avanza, puedes cambiar el estado de una instancia de tres maneras: directamente desde
        afuera con notación de punto, mediante un método que reemplaza el valor validando reglas (<strong>invariantes</strong>),
        o mediante un método incremental que suma una cantidad positiva al valor actual.
      </p>

      <table>
        <thead>
          <tr>
            <th>Forma</th>
            <th>Ejemplo</th>
            <th>Cuándo usarla</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Directamente en la instancia</strong></td>
            <td><code>mi_coche.cuentakilometros = 23</code></td>
            <td>Cambios simples cuando no hay reglas que validar.</td>
          </tr>
          <tr>
            <td><strong>2. Mediante método con validación</strong></td>
            <td><code>mi_coche.actualizar_cuentakilometros(23)</code></td>
            <td>Protege invariantes (impedir que el kilometraje retroceda).</td>
          </tr>
          <tr>
            <td><strong>3. Incremento mediante método</strong></td>
            <td><code>mi_coche.incrementar_cuentakilometros(100)</code></td>
            <td>Suma un delta verificado al estado actual.</td>
          </tr>
        </tbody>
      </table>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">coche_metodos.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Coche:
    def __init__(self, fabricante, modelo, anio):
        self.fabricante = fabricante
        self.modelo = modelo
        self.anio = anio
        self.cuentakilometros = 0

    def actualizar_cuentakilometros(self, kilometraje):
        if kilometraje >= self.cuentakilometros:
            self.cuentakilometros = kilometraje
        else:
            print("¡No puedes hacer retroceder el cuentakilómetros!")

    def incrementar_cuentakilometros(self, kms):
        if kms >= 0:
            self.cuentakilometros += kms

    def leer_cuentakilometros(self):
        print(f"Este coche tiene {self.cuentakilometros} kilómetros.")


mi_coche = Coche("subaru", "outback", 2021)
mi_coche.actualizar_cuentakilometros(23500)
mi_coche.actualizar_cuentakilometros(15000)
mi_coche.incrementar_cuentakilometros(100)
mi_coche.leer_cuentakilometros()</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        En la línea 23, <code>23500 &gt;= 0</code> se cumple y actualiza <code>self.cuentakilometros</code>. En la línea
        24, el intento de bajar el marcador a <code>15000</code> falla la condición <code>15000 &gt;= 23500</code> y es
        rechazado por el método, preservando la integridad del objeto. En la línea 25 sumamos <code>100</code> km de forma
        segura.
      </p>

      <h3>Demo interactiva: Coche en vivo</h3>
      <p>
        Crea un coche y prueba las tres formas de actualizar el kilometraje. Si intentas retroceder con <code>actualizar_cuentakilometros()</code>, verás la validación en acción.
      </p>
      <div id="m8-car-live" class="viz-card"></div>

      <h2>2.3 Trampa clásica: atributo de clase mutable compartido entre instancias</h2>
      <p>
        Un error muy frecuente consiste en declarar una lista <code>trucos = []</code> directamente debajo de
        <code>class Perro:</code> (a nivel de clase) en vez de inicializar <code>self.trucos = []</code> dentro de
        <code>__init__</code>. Todo atributo definido en el cuerpo de la clase pertenece a la <strong>clase</strong> y se
        comparte entre todas las instancias:
      </p>

      <div class="code-block"><pre><code>class Perro:
    trucos = []   # ¡TRAMPA! Atributo de clase compartido

    def __init__(self, nombre):
        self.nombre = nombre

p1 = Perro("Willie")
p2 = Perro("Lucy")
p1.trucos.append("sentarse")

print(p2.trucos)   # ¡Imprime ['sentarse'] aunque Lucy nunca aprendió nada!</code></pre></div>

      <p>
        Al llamar <code>p1.trucos.append(...)</code>, Python no encuentra <code>trucos</code> en <code>p1</code>, sube a
        la clase <code>Perro</code> y muta esa única lista compartida entre todas las instancias existentes y futuras.
        Veamos la versión correcta inicializando el atributo por instancia dentro de <code>__init__</code> para mantener
        el estado de cada perro aislado:
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">atributos_instancia_seguros.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Perro:
    especie = "Canis familiaris"  # Inmutable compartido (seguro)

    def __init__(self, nombre):
        self.nombre = nombre
        self.trucos = []          # Lista propia por cada instancia

p1 = Perro("Willie")
p2 = Perro("Lucy")
p1.trucos.append("sentarse")

print("Trucos de Willie:", p1.trucos)
print("Trucos de Lucy:", p2.trucos)</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Aquí <code>especie</code> es un string inmutable igual para todos los perros (buen uso de atributo de clase),
        mientras que <code>self.trucos = []</code> dentro de <code>__init__</code> crea una lista independiente en memoria
        para cada perro. Cuando llamas a <code>p1.trucos.append("sentarse")</code>, únicamente se modifica la lista
        alojada en <code>p1</code>, mientras que <code>p2.trucos</code> permanece intacta como <code>[]</code>.
      </p>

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

      <div class="callout">
        <div class="callout-title">Atributos de clase solo para constantes o datos inmutables compartidos</div>
        <p>
          Nunca definas listas, diccionarios ni conjuntos mutables como atributos de clase si cada instancia va a
          modificarlos por su cuenta; muévelos siempre a <code>self.campo = ...</code> dentro de <code>__init__</code>
          para garantizar que cada objeto mantenga su estado aislado.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con leer un atributo inexistente (<code>AttributeError</code>)</div>
        <p>
          Si intentas acceder a <code>mi_coche.color</code> sin haberlo definido en <code>__init__</code> ni asignado
          antes, Python lanza <code>AttributeError: 'Coche' object has no attribute 'color'</code> inmediatamente en
          tiempo de ejecución.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">No crees atributos nuevos "al vuelo" fuera de <code>__init__</code></div>
        <p>
          Aunque Python permite hacer <code>mi_coche.apodo = "Rayo"</code> desde fuera, declarar todos los atributos
          posibles dentro de <code>__init__</code> documenta la estructura completa del objeto en un solo lugar y evita
          que algunas instancias tengan atributos distintos a otras.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Protege los incrementos negativos en métodos de acumulación</div>
        <p>
          Si tu método <code>incrementar_cuentakilometros(kms)</code> no verifica <code>if kms &gt;= 0:</code>, alguien
          podría pasar <code>-5000</code> y burlar la protección de retroceso del odómetro, corrompiendo el historial
          del vehículo.
        </p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-9-4"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-5"></div>
    `
  },
  {
    id: "m8-leccion-3",
    title: "Lección 3. Herencia",
    isSub: true,
    html: `
      <h1>Módulo 8 · Lección 3: Herencia</h1>
      <p>
        Supongamos que ya tienes una clase <code>Coche</code> probada y funcionando en producción, y ahora necesitas
        modelar autos eléctricos. Podrías copiar y pegar todo el código de <code>Coche</code> dentro de una nueva clase
        <code>CocheElectrico</code>, pero duplicarías docenas de líneas y cualquier corrección futura tendría que aplicarse
        en ambos archivos.
      </p>
      <p>
        Para reutilizar y especializar clases existentes sin duplicación, Python ofrece dos herramientas complementarias de
        diseño orientado a objetos: la <strong>herencia</strong> (relación <em>"es-un"</em>) y la
        <strong>composición</strong> (relación <em>"tiene-un"</em>).
      </p>

      <h2>3.1 Clase padre vs. clase hija, <code>super().__init__</code> y error por olvidarlo</h2>
      <p>
        Cuando una clase es una versión especializada de otra —un <code>CocheElectrico</code> <strong>es un</strong>
        <code>Coche</code>—, escribimos el nombre de la clase padre entre paréntesis:
        <code>class CocheElectrico(Coche):</code>. La hija hereda todos los métodos y atributos del padre, y dentro de su
        propio <code>__init__</code> debe invocar a <code>super().__init__(...)</code> para ejecutar primero la
        inicialización del padre.
      </p>

      <div class="code-block"><pre><code>class CocheElectrico(Coche):
    def __init__(self, fabricante, modelo, anio):
        # ¡Olvidamos llamar a super().__init__(fabricante, modelo, anio)!
        self.bateria = 40

mi_ev = CocheElectrico("nissan", "leaf", 2024)
print(mi_ev.obtener_nombre_descriptivo())

# Traceback (most recent call last):
#   File "super_err.py", line 7, in &lt;module&gt;
#     print(mi_ev.obtener_nombre_descriptivo())
# AttributeError: 'CocheElectrico' object has no attribute 'anio'</code></pre></div>

      <p>
        Como <code>CocheElectrico</code> definió su propio <code>__init__</code> sin llamar a <code>super().__init__</code>,
        el constructor de <code>Coche</code> nunca corrió, dejando al objeto sin <code>self.anio</code>,
        <code>self.fabricante</code> ni <code>self.modelo</code> y provocando el <code>AttributeError</code> al llamar
        al método heredado <code>obtener_nombre_descriptivo()</code> sobre una instancia incompleta en memoria.
      </p>

      <h2>3.2 Sobrescritura de métodos (<em>overriding</em>) y composición ("tiene-un")</h2>
      <p>
        Si un método del padre no encaja en la hija (por ejemplo <code>llenar_tanque()</code> en un auto eléctrico),
        basta definir un método con el mismo nombre en la clase hija para <strong>sobrescribirlo</strong>. Además, cuando
        un subsistema crece demasiado (como los detalles de la batería), conviene extraerlo a su propia clase
        <code>Bateria</code> y guardar una instancia en <code>self.bateria = Bateria()</code>: eso es
        <strong>composición</strong> (un coche eléctrico <strong>tiene una</strong> batería).
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">coche_electrico.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Coche:
    def __init__(self, fabricante, modelo, anio):
        self.fabricante = fabricante
        self.modelo = modelo
        self.anio = anio

    def obtener_nombre_descriptivo(self):
        return f"{self.anio} {self.fabricante} {self.modelo}".title()

    def llenar_tanque(self):
        print("Llenando el tanque de gasolina.")


class Bateria:
    def __init__(self, tamano_bateria=40):
        self.tamano_bateria = tamano_bateria

    def describir_bateria(self):
        print(f"Este coche tiene una batería de {self.tamano_bateria} kWh.")


class CocheElectrico(Coche):
    def __init__(self, fabricante, modelo, anio):
        super().__init__(fabricante, modelo, anio)
        self.bateria = Bateria()

    def llenar_tanque(self):
        print("¡Este coche no necesita tanque de gasolina!")


mi_tesla = CocheElectrico("nissan", "leaf", 2024)
print(mi_tesla.obtener_nombre_descriptivo())
mi_tesla.bateria.describir_bateria()
mi_tesla.llenar_tanque()</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        En la línea 24, <code>super().__init__(...)</code> delega al padre la creación de <code>fabricante</code>,
        <code>modelo</code> y <code>anio</code>. Acto seguido, la línea 25 crea una instancia de <code>Bateria</code> y la
        asigna a <code>self.bateria</code>. Así, en la línea 33 accedemos en cadena: primero <code>mi_tesla.bateria</code>
        devuelve el objeto <code>Bateria</code> y sobre él llamamos a <code>.describir_bateria()</code>.
      </p>
      <p>
        En la línea 34, Python busca <code>llenar_tanque</code> primero en <code>CocheElectrico</code>; al encontrarlo allí,
        ejecuta la versión sobrescrita sin subir a <code>Coche</code>, mientras que cualquier instancia directa de
        <code>Coche</code> sigue usando su método original.
      </p>

      <h2>3.3 Cuándo preferir composición sobre herencia profunda</h2>
      <p>
        La herencia es excelente para jerarquías claras de 1 o 2 niveles, pero encadenar cuatro o cinco niveles de
        herencia vuelve frágil el diseño porque cualquier cambio en una clase base afecta en cascada a todas las hijas.
        La composición permite armar objetos complejos combinando piezas pequeñas independientes y fáciles de probar.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">composicion_flexible.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Motor:
    def __init__(self, potencia_hp):
        self.potencia_hp = potencia_hp

class Vehiculo:
    def __init__(self, modelo, motor):
        self.modelo = modelo
        self.motor = motor

auto = Vehiculo("Sedan", Motor(180))
print(f"{auto.modelo} con motor de {auto.motor.potencia_hp} HP")</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Al recibir <code>Motor(180)</code> por composición en <code>Vehiculo</code>, puedes intercambiar motores distintos
        sin crear subclases nuevas como <code>SedanMotor180</code> o <code>SedanMotor220</code>. Cada componente se
        mantiene pequeño, enfocado en su única responsabilidad y fácil de probar de forma aislada antes de ensamblarlo en
        el objeto principal.
      </p>
      <p>
        Como regla práctica de arquitectura: usa herencia cuando una clase sea genuinamente un subtipo especializado de otra
        (<em>"es-un"</em>) y prefiera compartir la mayoría de su interfaz, y usa composición cuando un objeto simplemente
        necesite delegar trabajo en una pieza auxiliar (<em>"tiene-un"</em>).
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">isinstance_check.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class Animal:
    pass

class Perro(Animal):
    pass

p = Perro()
print("¿Es Perro?:", isinstance(p, Perro))
print("¿También es Animal?:", isinstance(p, Animal))</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Con <code>isinstance(p, Animal)</code> confirmamos la relación <em>"es-un"</em>: toda instancia de la clase hija
        es reconocida automáticamente también como instancia de su clase padre. También existe la función complementaria
        <code>issubclass(Perro, Animal)</code>, que comprueba directamente en memoria si una clase hereda de otra sin
        necesidad de crear instancias previas.
      </p>

      <h3>Visualizador interactivo de herencia</h3>
      <p>
        Haz clic en cualquier método del árbol para ver si se hereda del padre, si fue sobrescrito en la hija o si pertenece a un atributo compuesto.
      </p>
      <div id="m8-inherit-tree" class="viz-card"></div>

      <h3>Juego: ¿Quién responde?</h3>
      <p>
        Observa la jerarquía y la llamada al método. Elige qué versión se ejecutará.
      </p>
      <div id="m8-who-responds" class="viz-card"></div>

      <div class="callout">
        <div class="callout-title">No pases <code>self</code> dentro de <code>super().__init__(...)</code></div>
        <p>
          En Python 3, <code>super()</code> ya vincula la instancia automáticamente. Escribir
          <code>super().__init__(self, fabricante)</code> provoca un <code>TypeError</code> por exceso de argumentos.
          Además, a diferencia de Python 2.7 donde se escribía <code>super(ClaseHija, self)</code>, en Python 3 moderno
          basta con <code>super()</code> sin argumentos.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">La clase padre debe estar definida antes que la hija</div>
        <p>
          Si declaras <code>class CocheElectrico(Coche):</code> líneas arriba de <code>class Coche:</code> dentro del
          mismo archivo, Python lanzará <code>NameError: name 'Coche' is not defined</code> porque evalúa las clases de
          arriba hacia abajo.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Llama a <code>super()</code> primero dentro de <code>__init__</code></div>
        <p>
          Inicializa primero los atributos heredados con <code>super().__init__(...)</code> antes de añadir o modificar
          atributos propios de la subclase, evitando sobrescribir cambios por accidente o leer atributos del padre aún
          no creados.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado al sobrescribir métodos cambiando sus parámetros</div>
        <p>
          Si el padre define <code>mover(self, distancia)</code> y la hija lo sobrescribe como <code>mover(self)</code> sin
          parámetro, romperás el código que esperaba tratar a ambos objetos de forma uniforme (principio de sustitución de
          Liskov). Procura mantener firmas compatibles en los métodos sobrescritos, o usa parámetros opcionales con valor
          por defecto si la subclase necesita un dato extra.
        </p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-9-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-9"></div>
    `
  }
];
