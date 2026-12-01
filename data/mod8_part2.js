window.MOD8_PART2 = [
  {
    id: "m8-leccion-4",
    v: 2,
    title: "Lección 4. Importar clases",
    isSub: false,
    html: `
      <h1>Módulo 8 · Lección 4: Importar clases</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m8-leccion-3">Herencia</a> y <a href="#m7-leccion-6">Módulos</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Guardar clases relacionadas en módulos <code>.py</code> propios e importarlas desde un archivo principal.</li>
            <li>Importar una clase específica, múltiples clases o un módulo completo con alias claros.</li>
            <li>Conectar un módulo que importa una clase padre desde otro módulo (dependencias entre archivos).</li>
            <li>Evitar importaciones circulares y mantener cada archivo enfocado en un dominio claro.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        A medida que agregas métodos, subclases y componentes a tus clases, mantener todo en un solo archivo de cientos
        de líneas hace que el programa principal pierda claridad. Igual que hiciste con las funciones en el Módulo 7, en
        Python organizas tus clases en módulos <code>.py</code> separados para que tu archivo principal quede limpio,
        legible y enfocado en coordinar el flujo del programa.
      </p>

      <h2>1. Importar una o varias clases desde un módulo propio</h2>
      <p>
        Cuando guardas tu clase <code>Vehiculo</code> y sus clases auxiliares en <code>flota.py</code>, puedes traer
        únicamente las clases que necesitas en <code>main.py</code> usando <code>from flota import Vehiculo, Bateria</code>.
        Esta sintaxis deja el código de <code>main.py</code> breve y expresivo, mientras toda la lógica detallada de
        implementación permanece encapsulada en <code>flota.py</code>.
      </p>
      <p>
        También puedes importar el módulo completo (<code>import flota</code>) y crear instancias escribiendo
        <code>flota.Vehiculo(...)</code>. Esa segunda forma resulta muy valiosa en proyectos grandes donde conviven
        varios módulos y quieres saber al primer vistazo de qué archivo proviene cada clase, evitando colisiones si dos
        módulos distintos definen una clase con el mismo nombre.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m8-4-a">En el editor multipestaña de abajo, ¿desde qué archivo se ejecuta el programa principal y qué imprimirá?</label>
          <textarea id="pred-m8-4-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Se ejecuta <code>main.py</code>, que importa <code>Vehiculo</code> desde <code>coche.py</code>, actualiza su kilometraje a <code>150</code> e imprime el resumen.</p>
        </div>
      </details>

      <div class="code-playground">
        <textarea class="code-editor" data-file="coche.py" spellcheck="false">class Vehiculo:
    """Modela un vehículo con control básico de kilometraje."""

    def __init__(self, marca, modelo, anio):
        self.marca = marca
        self.modelo = modelo
        self.anio = anio
        self.odometro = 0

    def describir(self):
        return f"{self.anio} {self.marca} {self.modelo} ({self.odometro} km)"</textarea>
        <textarea class="code-editor" data-file="main.py" data-main="true" spellcheck="false">from coche import Vehiculo

auto = Vehiculo("Toyota", "Yaris", 2024)
auto.odometro = 150
print(auto.describir())</textarea>
      </div>

      <h2>2. Importar un módulo dentro de otro módulo</h2>
      <p>
        En aplicaciones reales, un módulo de subclases suele depender de otro módulo donde vive la clase base. Por
        ejemplo, puedes guardar <code>Vehiculo</code> en <code>base_coche.py</code>, importar <code>Vehiculo</code>
        dentro de <code>ev.py</code> para definir <code>BusElectrico(Vehiculo)</code> y finalmente importar ambas desde
        <code>app.py</code>.
      </p>
      <p>
        Esta separación por capas facilita enormemente el trabajo en equipo: una persona puede mejorar los métodos de
        <code>base_coche.py</code> mientras otra agrega tipos de baterías en <code>ev.py</code>, siempre respetando la
        interfaz pública de las clases. Además, si usas alias con <code>as</code> —por ejemplo
        <code>from ev import BusElectrico as BE</code>— reduces la repetición de nombres largos en el código cliente sin
        perder legibilidad.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="base_coche.py" spellcheck="false">class Vehiculo:
    def __init__(self, marca, modelo):
        self.marca = marca
        self.modelo = modelo

    def describir(self):
        return f"{self.marca} {self.modelo}"</textarea>
        <textarea class="code-editor" data-file="ev.py" spellcheck="false">from base_coche import Vehiculo


class BusElectrico(Vehiculo):
    def __init__(self, marca, modelo, kwh=200):
        super().__init__(marca, modelo)
        self.kwh = kwh

    def describir(self):
        return f"{super().describir()} [{self.kwh} kWh]"</textarea>
        <textarea class="code-editor" data-file="app.py" data-main="true" spellcheck="false">from base_coche import Vehiculo
from ev import BusElectrico as BE

v1 = Vehiculo("Hyundai", "Accent")
v2 = BE("BYD", "K9", 250)
print(v1.describir())
print(v2.describir())</textarea>
      </div>

      <p>
        Cuando tu proyecto crezca a cinco o diez archivos distintos, también te conviene mantener un archivo de entrada
        único (como <code>app.py</code> o <code>main.py</code>) encargado únicamente de coordinar las instancias, dejando
        toda la lógica de negocio repartida en módulos pequeños con nombres claros en minúsculas. Esa disciplina hace que encontrar una clase o reutilizarla en otro programa tome apenas unos segundos.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Cambia en <code>app.py</code> el alias <code>BE</code> por <code>import ev</code> y ajusta la instanciación a
          <code>ev.BusElectrico("BYD", "K9", 250)</code> para comprobar ambas formas de importación en acción.
        </p>
      </div>

      <h2>3. Comparativa rápida de estrategias de importación de clases</h2>
      <table>
        <thead>
          <tr><th scope="col">Sintaxis</th><th scope="col">Uso recomendado</th><th scope="col">Riesgo principal</th></tr>
        </thead>
        <tbody>
          <tr><td><code>from mod import Clase</code></td><td>Cuando usas 1–3 clases concretas en el archivo.</td><td>Puede chocar si ya existe otra clase con el mismo nombre.</td></tr>
          <tr><td><code>import mod</code></td><td>Proyectos medianos/grandes con varios dominios.</td><td>Llamadas ligeramente más largas (<code>mod.Clase()</code>).</td></tr>
          <tr><td><code>from mod import Clase as C</code></td><td>Nombres muy largos o para resolver una colisión puntual.</td><td>Abusar de siglas crípticas dificulta la lectura.</td></tr>
        </tbody>
      </table>

      <p>
        Organizar tus clases en archivos separados también mejora radicalmente cómo pruebas y mantienes el proyecto a lo
        largo del tiempo. Imagina una aplicación de transporte escolar con un módulo para vehículos, otro para rutas y un
        tercero para tarifas: si necesitas ajustar el cálculo de autonomía de los buses eléctricos, abres directamente el
        módulo correspondiente sin tocar las rutas ni las boletas. Además, cualquier compañero puede importar la clase
        <code>Vehiculo</code> en un script de reportes distinto sin copiar ni una sola línea de código.
      </p>
      <p>
        Un hábito clave al dividir módulos es dibujar mentalmente las flechas de dependencia antes de crear nuevos
        archivos: el archivo principal importa los módulos especializados, y los módulos especializados importan las
        clases base, pero las clases base nunca deberían importar hacia arriba. Así eliminas de raíz el riesgo de
        importaciones circulares y haces que cada módulo pueda probarse de forma aislada. Cuando aparezca un error al
        importar, revisa primero el nombre exacto del archivo, su extensión y las mayúsculas de la clase buscada.
      </p>

      <div class="code-playground" data-filename="error_import_inexistente.py" data-expected-error="ModuleNotFoundError">
        <textarea class="code-editor" spellcheck="false">import modulo_que_no_existe</textarea>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: escribir mal el nombre del módulo o de la clase</div>
        <p>
          Si el archivo no existe en la ruta de búsqueda, Python 3.12 detiene la ejecución con:
        </p>
        <pre><code>ModuleNotFoundError: No module named 'modulo_que_no_existe'</code></pre>
        <p>
          Y si el módulo existe pero la clase fue escrita con otra capitalización (por ejemplo <code>vehiculo</code> en
          vez de <code>Vehiculo</code>), obtendrás un <code>ImportError</code>. Recuerda que Python distingue mayúsculas
          y minúsculas tanto en nombres de archivo como en nombres de clases.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: importación circular entre dos módulos</div>
        <p>
          Si <code>a.py</code> hace <code>from b import ClaseB</code> y al mismo tiempo <code>b.py</code> hace
          <code>from a import ClaseA</code> en el nivel superior, Python entra en un ciclo y lanza <code>ImportError</code>.
          Diseña siempre una jerarquía en una sola dirección: los módulos base no deben importar a los módulos hijos.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. Tienes <code>class Cafeteria:</code> en <code>locales.py</code> y escribes <code>import locales</code> en <code>main.py</code>. ¿Cómo creas una instancia?</p>
          <label class="quiz-option" data-feedback="Incorrecto: al usar import locales, Cafeteria vive bajo el prefijo locales.">
            <input type="radio" name="q-m8-4-1" value="a" /> <code>Cafeteria("Sur")</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Debes calificar la clase con el nombre del módulo: locales.Cafeteria('Sur').">
            <input type="radio" name="q-m8-4-1" value="b" /> <code>locales.Cafeteria("Sur")</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los módulos no se llaman como funciones.">
            <input type="radio" name="q-m8-4-1" value="c" /> <code>locales("Sur")</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M7) ¿Qué bloque evita que los <code>print()</code> de prueba dentro de un módulo se ejecuten al importarlo?</p>
          <label class="quiz-option" data-feedback="¡Correcto! El bloque if __name__ == '__main__': solo corre cuando ejecutas ese archivo directamente.">
            <input type="radio" name="q-m8-4-2" value="a" /> <code>if __name__ == "__main__":</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: pass no evita que corran las líneas siguientes.">
            <input type="radio" name="q-m8-4-2" value="b" /> <code>pass</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: break solo funciona dentro de bucles.">
            <input type="radio" name="q-m8-4-2" value="c" /> <code>break</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Qué error lanza Python si intentas importar un módulo cuyo archivo no existe?</p>
          <label class="quiz-option" data-feedback="Incorrecto: AttributeError ocurre al acceder a un atributo inexistente en un objeto ya creado.">
            <input type="radio" name="q-m8-4-3" value="a" /> <code>AttributeError</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: TypeError ocurre por tipos incompatibles o cantidad errónea de argumentos.">
            <input type="radio" name="q-m8-4-3" value="b" /> <code>TypeError</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Python lanza ModuleNotFoundError indicando el nombre del módulo faltante.">
            <input type="radio" name="q-m8-4-3" value="c" /> <code>ModuleNotFoundError</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-10"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-11"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-12"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Agrupa clases relacionadas en módulos <code>.py</code> para mantener limpio tu archivo principal.</li>
          <li>Usa <code>from modulo import Clase</code> o <code>import modulo</code> según el tamaño del proyecto.</li>
          <li>Un módulo de subclases puede importar la clase padre desde otro módulo base en una sola dirección.</li>
          <li>Evita <code>from modulo import *</code> y las importaciones circulares entre dos archivos.</li>
          <li><code>ModuleNotFoundError</code> avisa cuando el nombre del archivo no coincide o no está en la ruta.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m8-leccion-5">Lección 5: La biblioteca estándar de Python</a>
          aprenderás a aprovechar módulos listos como <code>random</code>, <code>datetime</code> y <code>collections</code>
          junto con tus propias clases.
        </p>
      </section>
`
  },
  {
    id: "m8-leccion-5",
    v: 2,
    title: "Lección 5. La biblioteca estándar de Python",
    isSub: false,
    html: `
      <h1>Módulo 8 · Lección 5: La biblioteca estándar de Python</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 25 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m8-leccion-4">Importar clases</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Usar <code>random.randint()</code> y <code>random.choice()</code> con semillas reproducibles (<code>random.seed()</code>).</li>
            <li>Aprovechar clases listas de la biblioteca estándar como <code>datetime.date</code> y <code>collections.Counter</code>.</li>
            <li>Leer la documentación oficial y usar <code>dir()</code> / <code>__doc__</code> para descubrir métodos estándar sin adivinar.</li>
            <li>Combinar herramientas estándar dentro de los métodos de tus propias clases.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Uno de los lemas más famosos de Python es <em>"baterías incluidas"</em>: antes de programar desde cero un
        generador de sorteos, un contador de frecuencias o un cálculo de días entre fechas, vale la pena revisar la
        <strong>biblioteca estándar</strong>. En esta lección aprenderás a usar sus módulos más útiles y a consultar su
        documentación oficial con criterio.
      </p>

      <h2>1. Simulaciones y sorteos reproducibles con <code>random</code></h2>
      <p>
        El módulo <code>random</code> ofrece funciones listas para generar números pseudoaleatorios y seleccionar
        elementos al azar: <code>randint(a, b)</code> devuelve un entero incluyendo ambos extremos <code>a</code> y
        <code>b</code>, mientras que <code>choice(secuencia)</code> elige un elemento al azar de una lista o tupla.
      </p>
      <p>
        Un detalle clave al probar programas con azar es la <strong>reproducibilidad</strong>: si fijas una semilla con
        <code>random.seed(42)</code> antes de sortear, obtendrás exactamente la misma secuencia cada vez que ejecutes el
        programa. Eso te permite depurar fallos y escribir pruebas automáticas deterministas sin que el resultado cambie
        al azar entre una ejecución y otra.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m8-5-a">Si ejecutas dos veces el siguiente código que fija <code>random.seed(42)</code>, ¿saldrán los mismos números o cambiarán en cada ejecución?</label>
          <textarea id="pred-m8-5-a" class="predict-input" rows="2" placeholder="Escribe tu predicción antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> Saldrán exactamente los mismos resultados en cada ejecución porque la semilla <code>42</code> fija el estado inicial del generador.</p>
        </div>
      </details>

      <div class="code-playground" data-filename="sorteo_determinista.py">
        <textarea class="code-editor" spellcheck="false">import random

random.seed(42)
dado = random.randint(1, 6)
premios = ["empanada", "café", "jugo", "kuchen"]
ganador = random.choice(premios)

print("Dado:", dado)
print("Premio sorteado:", ganador)</textarea>
      </div>

      <h2>2. Fechas con <code>datetime</code> y conteos con <code>collections.Counter</code></h2>
      <p>
        La biblioteca estándar está repleta de clases bien diseñadas que puedes instanciar de inmediato. Por ejemplo,
        <code>datetime.date(anio, mes, dia)</code> representa una fecha real de calendario y te permite restar dos
        fechas para saber exactamente cuántos días faltan para un evento. Por su parte, <code>collections.Counter</code>
        recibe cualquier lista o texto y cuenta automáticamente cuántas veces aparece cada elemento, con un método
        <code>.most_common(n)</code> listo para obtener los más frecuentes.
      </p>

      <div class="code-playground" data-filename="stdlib_clases.py">
        <textarea class="code-editor" spellcheck="false">from datetime import date
from collections import Counter

inicio = date(2026, 3, 2)
examen = date(2026, 6, 15)
dias = (examen - inicio).days
print("Días entre inicio y examen:", dias)

ventas = ["café", "empanada", "café", "jugo", "café", "empanada"]
conteo = Counter(ventas)
print("Top 2 ventas:", conteo.most_common(2))</textarea>
      </div>

      <div id="m8-stdlib-explorer" class="viz-card"></div>

      <h2>3. Cómo leer la documentación oficial de la biblioteca estándar</h2>
      <p>
        Nadie memoriza todos los módulos de Python. La habilidad profesional real consiste en saber leer la documentación
        oficial (<code>docs.python.org/es/3/library/</code>) e inspeccionar objetos directamente desde Python. Cuando
        abras la página de un módulo o revises el <code>__doc__</code> de una función, busca siempre cuatro datos: qué
        argumentos acepta, si algún extremo es inclusivo o exclusivo (como <code>randint(1, 6)</code> que incluye el
        <code>6</code> frente a <code>range(1, 6)</code> que se detiene en <code>5</code>), qué tipo devuelve y qué
        excepciones puede lanzar en casos borde.
      </p>

      <table>
        <thead>
          <tr><th scope="col">Módulo estándar</th><th scope="col">Clase / función clave</th><th scope="col">Para qué sirve</th></tr>
        </thead>
        <tbody>
          <tr><td><code>random</code></td><td><code>randint(a, b)</code>, <code>choice(seq)</code></td><td>Simulaciones, dados y sorteos (no criptográficos).</td></tr>
          <tr><td><code>datetime</code></td><td><code>date(y, m, d)</code></td><td>Cálculos exactos de calendario y diferencias de días.</td></tr>
          <tr><td><code>collections</code></td><td><code>Counter(iterable)</code></td><td>Conteo rápido de frecuencias y top-N elementos.</td></tr>
          <tr><td><code>statistics</code></td><td><code>mean()</code>, <code>median()</code></td><td>Promedios y medianas sin escribir bucles manuales.</td></tr>
        </tbody>
      </table>

      <p>
        Aprovechar la biblioteca estándar dentro de tus propias clases te ahorra cientos de líneas de código repetitivo y
        reduce la probabilidad de cometer errores en casos borde como años bisiestos, ordenamientos de frecuencias o
        selecciones aleatorias. Por ejemplo, una clase <code>Dado</code> puede encapsular el número de caras y delegar el
        lanzamiento a <code>random.randint(1, self.caras)</code>; una clase <code>Rifa</code> puede almacenar los
        participantes y sortear al ganador con <code>random.choice()</code>; y un registro de ventas puede usar
        <code>Counter</code> para entregar en una sola línea los productos más vendidos de la jornada.
      </p>
      <p>
        Recuerda además el valor de separar la fuente de azar de la lógica de negocio cuando escribes programas serios.
        Fijar una semilla en tus pruebas garantiza que cualquier error detectado hoy pueda reproducirse exactamente igual
        mañana en cualquier computador. Antes de instalar paquetes externos o programar algoritmos complejos desde cero,
        revisa siempre qué herramientas probadas ya vienen incluidas con Python y verifica en su documentación oficial si
        los límites son inclusivos y qué excepciones pueden disparar con entradas vacías.
      </p>

      <div class="code-playground" data-filename="error_choice_vacio.py" data-expected-error="IndexError">
        <textarea class="code-editor" spellcheck="false">import random

vacia = []
print(random.choice(vacia))</textarea>
      </div>

      <p>
        Un truco rápido para explorar cualquier objeto de la biblioteca estándar directamente desde tu consola consiste
        en imprimir sus métodos disponibles o consultar su documentación integrada. Así puedes comprobar en segundos qué
        operaciones ofrece una fecha, un contador o un módulo matemático sin abandonar tu flujo de trabajo ni memorizar
        listas interminables de nombres. Cuanto antes te habitúes a consultar la biblioteca estándar y probar ejemplos pequeños con semilla fija, más limpio y confiable será tu código.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          En el bloque <code>stdlib_clases.py</code>, importa <code>mean</code> y <code>median</code> desde
          <code>statistics</code> y calcula el promedio y la mediana de <code>[4.5, 5.2, 6.0, 6.8]</code> en dos líneas.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: llamar a <code>random.choice([])</code> sobre una lista vacía</div>
        <p>
          Si intentas elegir un elemento al azar de una colección vacía, Python 3.12 detiene el programa con:
        </p>
        <pre><code>IndexError: Cannot choose from an empty sequence</code></pre>
        <p>
          Verifica siempre <code>if secuencia:</code> antes de invocar <code>random.choice(secuencia)</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: confundir los límites de <code>randint(1, 6)</code> con <code>range(1, 6)</code></div>
        <p>
          A diferencia de <code>range(1, 6)</code> (que genera <code>1, 2, 3, 4, 5</code> y excluye el <code>6</code>),
          <code>random.randint(1, 6)</code> <strong>sí incluye ambos extremos</strong> (<code>1</code> y <code>6</code>).
          Además, nunca uses <code>random</code> para generar contraseñas reales: para seguridad existe el módulo
          <code>secrets</code>.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">1. ¿Qué valores posibles puede devolver <code>random.randint(1, 4)</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! randint(a, b) incluye tanto el límite inferior a como el superior b.">
            <input type="radio" name="q-m8-5-1" value="a" /> <code>1, 2, 3</code> o <code>4</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: eso ocurre con range(1, 4), no con randint(1, 4).">
            <input type="radio" name="q-m8-5-1" value="b" /> Solo <code>1, 2</code> o <code>3</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: randint siempre devuelve un entero (int), no decimales.">
            <input type="radio" name="q-m8-5-1" value="c" /> Cualquier decimal entre <code>1.0</code> y <code>4.0</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">2. (Repaso M7) ¿Qué asteriscos usarías en una firma para recibir pares <code>clave=valor</code> arbitrarios como diccionario?</p>
          <label class="quiz-option" data-feedback="Incorrecto: un solo asterisco *args empaqueta argumentos posicionales en una tupla.">
            <input type="radio" name="q-m8-5-2" value="a" /> <code>*args</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los corchetes no son sintaxis válida en la definición de parámetros.">
            <input type="radio" name="q-m8-5-2" value="b" /> <code>[kwargs]</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Doble asterisco **kwargs recoge argumentos con nombre adicionales en un diccionario.">
            <input type="radio" name="q-m8-5-2" value="c" /> <code>**kwargs</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">3. ¿Para qué sirve llamar a <code>random.seed(42)</code> antes de ejecutar pruebas con <code>random</code>?</p>
          <label class="quiz-option" data-feedback="Incorrecto: random.seed() no hace más seguro el generador; para criptografía se usa secrets.">
            <input type="radio" name="q-m8-5-3" value="a" /> Para encriptar contraseñas de usuarios
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Fija el estado inicial para obtener resultados reproducibles y verificables.">
            <input type="radio" name="q-m8-5-3" value="b" /> Para que la secuencia pseudoaleatoria sea reproducible en cada ejecución
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: no limita el número máximo de llamadas.">
            <input type="radio" name="q-m8-5-3" value="c" /> Para limitar el generador a 42 números como máximo
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-13"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-14"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-9-15"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>La biblioteca estándar trae módulos listos (<code>random</code>, <code>datetime</code>, <code>collections</code>, <code>statistics</code>).</li>
          <li><code>random.randint(a, b)</code> incluye ambos extremos; usa <code>random.seed()</code> para pruebas deterministas.</li>
          <li><code>Counter</code> cuenta frecuencias en una línea y <code>date</code> calcula diferencias exactas entre fechas.</li>
          <li>Verifica siempre si una secuencia está vacía antes de llamar a <code>random.choice()</code> para evitar <code>IndexError</code>.</li>
          <li>Consulta la documentación oficial y <code>__doc__</code> antes de reinventar herramientas que Python ya incluye.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> En la <a href="#m8-leccion-6">Lección 6: Dar estilo a las clases (PEP 8)</a> cerrarás
          el módulo afinando convenciones de nombres, líneas en blanco, docstrings y orden de importaciones.
        </p>
      </section>
`
  },
  {
    id: "m8-leccion-6",
    v: 2,
    title: "Lección 6. Dar estilo a las clases (PEP 8)",
    isSub: false,
    html: `
      <h1>Módulo 8 · Lección 6: Dar estilo a las clases (PEP 8)</h1>

      <section class="lesson-meta" aria-label="Metadatos de la lección">
        <div class="lesson-meta-row">
          <span class="lesson-meta-pill">⏱ Tiempo estimado: 20 min</span>
          <span class="lesson-meta-pill">📌 Prerrequisitos: <a href="#m8-leccion-5">Biblioteca estándar</a> y <a href="#m7-leccion-7">PEP 8 en funciones</a></span>
        </div>
        <div class="lesson-meta-objectives">
          <strong>Al terminar esta lección podrás:</strong>
          <ul>
            <li>Nombrar clases en <code>PascalCase</code> y módulos, atributos y métodos en <code>snake_case</code>.</li>
            <li>Aplicar el espaciado vertical oficial: 1 línea en blanco entre métodos y 2 líneas en blanco entre clases.</li>
            <li>Ordenar las importaciones en grupos estándar (biblioteca estándar primero, módulos propios después).</li>
            <li>Refactorizar clases desordenadas para que sean legibles, documentadas y conformes a PEP 8.</li>
          </ul>
        </div>
      </section>

      <p class="lesson-hook">
        Cuando un proyecto reúne cinco módulos y veinte clases, las convenciones visuales dejan de ser un capricho
        estético: son la brújula que te permite distinguir al instante qué es una clase, qué es una instancia, qué viene
        de la biblioteca estándar y dónde empieza cada método. En esta lección cerrarás el Módulo 8 dominando las reglas
        PEP 8 específicas para clases.
      </p>

      <h2>1. <code>PascalCase</code> para clases y <code>snake_case</code> para todo lo demás</h2>
      <p>
        La regla de nomenclatura más importante de PEP 8 en POO separa visualmente el molde de sus instancias: los
        nombres de <strong>clases</strong> se escriben en <code>PascalCase</code> (sin guiones bajos:
        <code>CuentaAhorro</code>, <code>BusElectrico</code>), mientras que las <strong>instancias</strong>, los
        <strong>atributos</strong>, los <strong>métodos</strong> y los <strong>módulos</strong> se escriben siempre en
        <code>snake_case</code> (<code>mi_cuenta</code>, <code>calcular_saldo()</code>, <code>flota_buses.py</code>).
      </p>
      <p>
        Además, toda clase pública debe comenzar con un <strong><span lang="en">docstring</span></strong> conciso que resuma qué entidad modela,
        seguido de una línea en blanco antes de <code>__init__</code>. Esta disciplina hace que herramientas de
        documentación y editores de código muestren descripciones útiles automáticamente.
      </p>

      <details class="predict-box">
        <summary>🔮 Predice antes de ejecutar</summary>
        <div class="predict-body">
          <label for="pred-m8-6-a">En el ejemplo de abajo, ¿qué convenciones visuales te permiten identificar al instante cuál identificador es la clase, cuál es el método y cuál es la instancia?</label>
          <textarea id="pred-m8-6-a" class="predict-input" rows="2" placeholder="Anota tus observaciones antes de ejecutar..."></textarea>
          <p class="predict-reveal"><strong>Qué ocurre en realidad:</strong> <code>LibroBiblioteca</code> usa <code>PascalCase</code> (clase), <code>describir</code> usa <code>snake_case</code> (método) y <code>mi_libro</code> usa <code>snake_case</code> (instancia).</p>
        </div>
      </details>

      <div class="code-playground" data-filename="pep8_clases.py">
        <textarea class="code-editor" spellcheck="false">class LibroBiblioteca:
    """Representa un libro disponible para préstamo."""

    def __init__(self, titulo, autor):
        self.titulo = titulo
        self.autor = autor
        self.disponible = True

    def describir(self):
        """Devuelve el título y autor formateados."""
        estado = "disponible" if self.disponible else "prestado"
        return f"{self.titulo} — {self.autor} ({estado})"


mi_libro = LibroBiblioteca("Papelucho", "Marcela Paz")
print(mi_libro.describir())</textarea>
      </div>

      <div id="m8-pep8-game" class="viz-card"></div>

      <h2>2. Espaciado vertical y orden de importaciones</h2>
      <p>
        Dentro de una clase, los métodos se separan con <strong>una sola línea en blanco</strong>; entre dos clases
        distintas (o entre una clase y el código principal al nivel superior del módulo) se dejan <strong>dos líneas en
        blanco</strong>. Esta jerarquía visual permite escanear un archivo largo en segundos y reconocer dónde termina
        una clase y comienza la siguiente.
      </p>
      <p>
        En cuanto a las importaciones al inicio del archivo, PEP 8 establece un orden fijo separado por una línea en
        blanco: primero los módulos de la <strong>biblioteca estándar</strong> (como <code>datetime</code> o
        <code>random</code>), luego bibliotecas de terceros (si las hubiera) y al final tus <strong>módulos
        propios</strong>.
      </p>

      <p>
        Separar visualmente las importaciones estándar de tus archivos locales también ayuda a quien revisa tu código a
        identificar al instante qué piezas vienen incluidas con Python y qué archivos deberá abrir dentro del proyecto
        para entender una clase personalizada, ahorrando tiempo valioso en revisiones de código y mantenimiento futuro.
      </p>

      <div class="code-playground" data-filename="orden_imports_clases.py">
        <textarea class="code-editor" spellcheck="false">from datetime import date


class Prestamo:
    """Registra la fecha de préstamo de un ejemplar."""

    def __init__(self, libro, fecha_prestamo):
        self.libro = libro
        self.fecha_prestamo = fecha_prestamo

    def resumen(self):
        return f"{self.libro} prestado el {self.fecha_prestamo}"


class Socio:
    """Modela un socio de la biblioteca."""

    def __init__(self, nombre):
        self.nombre = nombre


p = Prestamo("Sub Terra", date(2026, 4, 10))
s = Socio("Camila")
print(s.nombre, "->", p.resumen())</textarea>
      </div>

      <h2>3. Clases cohesivas y métodos cortos</h2>
      <p>
        Igual que en las funciones del Módulo 7, una buena clase mantiene una <strong>responsabilidad clara</strong>: sus
        atributos y métodos pertenecen al mismo concepto del dominio. Si notas que una clase acumula quince métodos que
        hacen tareas desconectadas, divídela usando composición en dos o más clases pequeñas y cohesivas.
      </p>

      <div class="code-playground" data-filename="clases_cohesivas.py">
        <textarea class="code-editor" spellcheck="false">class Direccion:
    """Agrupa los datos de despacho de un cliente."""

    def __init__(self, calle, ciudad):
        self.calle = calle
        self.ciudad = ciudad

    def etiqueta(self):
        return f"{self.calle}, {self.ciudad}"


class Cliente:
    """Representa a un cliente con su dirección de entrega."""

    def __init__(self, nombre, direccion):
        self.nombre = nombre
        self.direccion = direccion

    def ficha(self):
        return f"{self.nombre} ({self.direccion.etiqueta()})"


dir_cli = Direccion("Av. Argentina 120", "Valparaíso")
cli = Cliente("Mateo", dir_cli)
print(cli.ficha())</textarea>
      </div>

      <p>
        Fíjate en cómo la separación entre <code>Direccion</code> y <code>Cliente</code> hace que cada clase sea corta,
        clara y fácil de leer de principio a fin sin desplazarte por varias pantallas. Si el día de mañana una tienda
        necesita almacenar dos direcciones distintas para el mismo cliente —por ejemplo una dirección de domicilio y otra
        de trabajo— puedes reutilizar la misma clase <code>Direccion</code> sin duplicar campos ni métodos de formato.
      </p>
      <p>
        Antes de cerrar cualquier archivo con clases nuevas, haz una pasada rápida de calidad con cuatro preguntas
        concretas: todas las clases están en <code>PascalCase</code> con <span lang="en">docstring</span>; todos los métodos, atributos e
        instancias están en <code>snake_case</code>; dejaste una línea en blanco entre métodos y dos entre clases; y las
        importaciones estándar aparecen separadas arriba de tus módulos locales. Convertir esa lista breve en rutina
        hará que tu código Python se sienta profesional desde el primer vistazo.
      </p>

      <div class="callout">
        <div class="callout-title">🔍 Investiga y modifica</div>
        <p>
          Agrega un atributo opcional <code>region="Valparaíso"</code> a <code>Direccion</code> respetando PEP 8 (sin
          espacios alrededor de <code>=</code>) e inclúyelo en el retorno de <code>etiqueta()</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: nombrar clases en <code>snake_case</code> o instancias en <code>PascalCase</code></div>
        <p>
          Si escribes <code>class cuenta_banco:</code> o <code>Cuenta = cuenta_banco()</code>, quien lea tu código creerá
          que <code>cuenta_banco</code> es una función y que <code>Cuenta</code> es una clase. Respeta siempre
          <code>class CuentaBanco:</code> y <code>mi_cuenta = CuentaBanco()</code>.
        </p>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Trampa común: mezclar importaciones estándar y propias sin orden</div>
        <p>
          Intercalar <code>from mi_modulo import X</code> antes de <code>import random</code> dificulta detectar qué
          dependencias vienen con Python y cuáles pertenecen a tu proyecto. Pon siempre la biblioteca estándar arriba,
          una línea en blanco y luego tus módulos locales.
        </p>
      </div>

      <section class="quiz-container" aria-label="Comprueba lo aprendido">
        <h2>Comprueba lo aprendido</h2>

        <div class="quiz-question" data-answer="b">
          <p class="quiz-prompt">1. ¿Cuál combinación cumple exactamente las convenciones de nombres de PEP 8?</p>
          <label class="quiz-option" data-feedback="Incorrecto: las clases van en PascalCase y los módulos en snake_case.">
            <input type="radio" name="q-m8-6-1" value="a" /> Clase <code>bus_urbano</code>, módulo <code>FlotaBuses.py</code>
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! Clases en PascalCase; módulos, atributos, métodos e instancias en snake_case.">
            <input type="radio" name="q-m8-6-1" value="b" /> Clase <code>BusUrbano</code>, módulo <code>flota_buses.py</code>, método <code>calcular_tarifa()</code>
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los métodos no se escriben en PascalCase.">
            <input type="radio" name="q-m8-6-1" value="c" /> Clase <code>BusUrbano</code>, método <code>CalcularTarifa()</code>
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="a">
          <p class="quiz-prompt">2. (Repaso M7) En un método con parámetro por defecto <code>def cargar(self, monto=1000):</code>, ¿deben ir espacios alrededor de <code>=</code>?</p>
          <label class="quiz-option" data-feedback="¡Correcto! En parámetros por defecto y argumentos con nombre no van espacios alrededor de =.">
            <input type="radio" name="q-m8-6-2" value="a" /> No, se escribe <code>monto=1000</code> sin espacios
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: los espacios alrededor de = se usan en asignaciones, no en valores por defecto.">
            <input type="radio" name="q-m8-6-2" value="b" /> Sí, <code>monto = 1000</code> es obligatorio
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: el espaciado es convención de estilo PEP 8, no afecta la ejecución.">
            <input type="radio" name="q-m8-6-2" value="c" /> Solo si el valor es un string
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <div class="quiz-question" data-answer="c">
          <p class="quiz-prompt">3. ¿Cuántas líneas en blanco recomienda PEP 8 entre métodos dentro de una clase y entre dos clases distintas?</p>
          <label class="quiz-option" data-feedback="Incorrecto: dejar cero líneas pega visualmente todos los métodos.">
            <input type="radio" name="q-m8-6-3" value="a" /> 0 entre métodos y 1 entre clases
          </label>
          <label class="quiz-option" data-feedback="Incorrecto: entre métodos es 1 línea en blanco, no 2.">
            <input type="radio" name="q-m8-6-3" value="b" /> 2 entre métodos y 1 entre clases
          </label>
          <label class="quiz-option" data-feedback="¡Correcto! 1 línea en blanco entre métodos de una misma clase y 2 líneas en blanco entre clases.">
            <input type="radio" name="q-m8-6-3" value="c" /> 1 entre métodos y 2 entre clases
          </label>
          <div class="quiz-feedback" role="status" aria-live="polite"></div>
        </div>

        <button type="button" class="code-btn quiz-submit-btn">Comprobar respuestas</button>
        <span class="quiz-result" role="status" aria-live="polite"></span>
      </section>

      <h2>Practica lo aprendido</h2>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m8-6-1"></div>
      <div class="exercise-judge exercise-mount" data-exercise-id="ej-m8-6-2"></div>

      <section class="lesson-summary-box">
        <h2>Resumen en 5 líneas</h2>
        <ul>
          <li>Usa <code>PascalCase</code> para clases y <code>snake_case</code> para módulos, atributos, métodos e instancias.</li>
          <li>Documenta cada clase y método público con un <span lang="en">docstring</span> breve entre triples comillas.</li>
          <li>Deja 1 línea en blanco entre métodos dentro de una clase y 2 líneas en blanco entre clases.</li>
          <li>Ordena las importaciones: biblioteca estándar primero, línea en blanco, luego módulos propios.</li>
          <li>Mantén cada clase enfocada en una responsabilidad clara usando composición cuando crezca.</li>
        </ul>
        <p class="lesson-next">
          <strong>Qué sigue:</strong> Repasa tus insignias y hoja de trucos en el
          <a href="#m8-resumen">Resumen del Módulo 8</a> antes de aprender a leer archivos y manejar errores en el
          <a href="#m9-leccion-1">Módulo 9 · Lección 1</a>.
        </p>
      </section>
`
  },
  {
    id: "m8-resumen",
    title: "Resumen del Módulo 8",
    isSub: false,
    html: `
      <h1>Resumen del Módulo 8</h1>
      <p>
        En este módulo diste el paso a la <strong>Programación Orientada a Objetos (POO)</strong> en Python. Aprendiste
        a modelar entidades reales mediante clases (<code>PascalCase</code>), inicializar atributos propios en
        <code>__init__(self, ...)</code>, encapsular reglas de validación dentro de métodos y distinguir con claridad los
        atributos de instancia frente a los atributos de clase compartidos.
      </p>
      <p>
        También dominaste la herencia con <code>super().__init__(...)</code> y la sobrescritura de métodos, aprendiste a
        elegir composición cuando una entidad "tiene un" componente complejo, organizaste clases en módulos
        <code>.py</code> separados, aprovechaste herramientas de la biblioteca estándar (<code>random</code>,
        <code>datetime</code>, <code>collections</code>) con pruebas deterministas y aplicaste el estilo PEP 8 para
        clases limpias y mantenibles.
      </p>

      <h2>Insignias del Módulo 8</h2>
      <div id="m8-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m8-b1">
          <div class="mod-badge-title">🏗️ Constructor de objetos</div>
          <div class="mod-badge-desc">Completa los ejercicios 9-1 a 9-3 o la Lección 1.</div>
        </div>
        <div class="mod-badge" data-badge-id="m8-b2">
          <div class="mod-badge-title">🚗 Dueño de instancias</div>
          <div class="mod-badge-desc">Completa los ejercicios 9-4 y 9-5 o la Lección 2.</div>
        </div>
        <div class="mod-badge" data-badge-id="m8-b3">
          <div class="mod-badge-title">🧬 Heredero</div>
          <div class="mod-badge-desc">Completa los ejercicios 9-6 a 9-9 o la Lección 3.</div>
        </div>
        <div class="mod-badge" data-badge-id="m8-b4">
          <div class="mod-badge-title">🗂️ Organizador de módulos</div>
          <div class="mod-badge-desc">Completa los ejercicios 9-10 a 9-12 o la Lección 4.</div>
        </div>
        <div class="mod-badge" data-badge-id="m8-b5">
          <div class="mod-badge-title">🧰 Explorador de la biblioteca</div>
          <div class="mod-badge-desc">Completa los ejercicios 9-13 a 9-15 o la Lección 5.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet) del Módulo 8</h2>
      <div class="demo-controls">
        <button type="button" class="code-btn" id="m8-cheatsheet-print">🖨️ Imprimir / Guardar PDF</button>
        <button type="button" class="code-btn" id="m8-cheatsheet-download">⬇ Descargar resumen (.txt)</button>
      </div>

      <table>
        <thead>
          <tr><th scope="col">Herramienta</th><th scope="col">Sintaxis</th><th scope="col">Uso principal</th></tr>
        </thead>
        <tbody>
          <tr><td>Definir clase</td><td><code>class CuentaBip:</code></td><td>Crea un molde en <code>PascalCase</code>.</td></tr>
          <tr><td>Constructor</td><td><code>def __init__(self, titular):</code></td><td>Inicializa los atributos propios de cada instancia.</td></tr>
          <tr><td>Método <code>__str__</code></td><td><code>def __str__(self): return "..."</code></td><td>Define la representación legible al usar <code>print(obj)</code>.</td></tr>
          <tr><td>Herencia</td><td><code>class Hija(Padre):</code></td><td>Especializa una clase base (relación "es un").</td></tr>
          <tr><td>Llamar al padre</td><td><code>super().__init__(...)</code></td><td>Inicializa atributos heredados sin duplicar código.</td></tr>
          <tr><td>Composición</td><td><code>self.bateria = Bateria(kwh)</code></td><td>Guarda una instancia como atributo (relación "tiene un").</td></tr>
          <tr><td>Importar clase</td><td><code>from flota import Vehiculo</code></td><td>Separa clases en módulos <code>.py</code> reutilizables.</td></tr>
          <tr><td>Biblioteca estándar</td><td><code>random</code>, <code>datetime</code>, <code>Counter</code></td><td>Soluciones probadas listas para usar con Python.</td></tr>
        </tbody>
      </table>

      <h2>Errores típicos para recordar</h2>
      <ul>
        <li>Olvidar <code>self</code> en un método (<code>TypeError: ... takes 0 positional arguments but 1 was given</code>).</li>
        <li>Olvidar <code>super().__init__(...)</code> en una subclase o leer un atributo inexistente (<code>AttributeError</code>).</li>
        <li>Declarar una lista mutable <code>[]</code> a nivel de clase en vez de <code>self.lista = []</code> en <code>__init__</code>.</li>
        <li>Llamar a <code>random.choice([])</code> sobre una secuencia vacía (<code>IndexError</code>).</li>
      </ul>

      <h2>Mini quiz final (10 preguntas)</h2>
      <p>Selecciona la respuesta correcta para cada pregunta y comprueba tu puntuación al final antes de avanzar al Módulo 9.</p>

      <div id="mod8-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Qué convención de nombres recomienda PEP 8 para las clases?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m8q1" value="a" /> <code>snake_case</code></label>
            <label class="quiz-option"><input type="radio" name="m8q1" value="b" /> <code>CamelCase</code></label>
            <label class="quiz-option"><input type="radio" name="m8q1" value="c" /> <code>MAYUSCULAS</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Cuándo se ejecuta el método <code>__init__()</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m8q2" value="a" /> Automáticamente cada vez que creas una nueva instancia de la clase.</label>
            <label class="quiz-option"><input type="radio" name="m8q2" value="b" /> Solo cuando lo llamas manualmente con <code>obj.__init__()</code>.</label>
            <label class="quiz-option"><input type="radio" name="m8q2" value="c" /> Únicamente al importar el módulo.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Qué representa el parámetro <code>self</code> en un método de instancia?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m8q3" value="a" /> El nombre del archivo actual.</label>
            <label class="quiz-option"><input type="radio" name="m8q3" value="b" /> Una palabra reservada obligatoria para importar módulos.</label>
            <label class="quiz-option"><input type="radio" name="m8q3" value="c" /> La referencia a la instancia concreta sobre la que se llama el método.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. ¿Cuál es la ventaja principal de modificar un atributo mediante un método en lugar de hacerlo directamente?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m8q4" value="a" /> Hace que el atributo sea invisible.</label>
            <label class="quiz-option"><input type="radio" name="m8q4" value="b" /> Permite añadir lógica de validación (por ejemplo, impedir valores inválidos).</label>
            <label class="quiz-option"><input type="radio" name="m8q4" value="c" /> Es la única forma permitida en Python 3.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. En una clase hija <code>class Hija(Padre):</code>, ¿para qué sirve <code>super().__init__(...)</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m8q5" value="a" /> Para llamar al <code>__init__()</code> de la clase padre y reutilizar su inicialización.</label>
            <label class="quiz-option"><input type="radio" name="m8q5" value="b" /> Para borrar los atributos heredados.</label>
            <label class="quiz-option"><input type="radio" name="m8q5" value="c" /> Para convertir la clase en un módulo.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿Qué ocurre cuando una clase hija define un método con el mismo nombre que uno de su clase padre?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m8q6" value="a" /> Python lanza un <code>SyntaxError</code>.</label>
            <label class="quiz-option"><input type="radio" name="m8q6" value="b" /> Se ejecutan ambos métodos automáticamente.</label>
            <label class="quiz-option"><input type="radio" name="m8q6" value="c" /> La clase hija sobrescribe el método para sus instancias, sin alterar al padre.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. Guardar <code>self.bateria = Bateria()</code> dentro de <code>CocheElectrico</code> es un ejemplo de:</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m8q7" value="a" /> Sobrescritura múltiple.</label>
            <label class="quiz-option"><input type="radio" name="m8q7" value="b" /> Composición (instancias como atributos).</label>
            <label class="quiz-option"><input type="radio" name="m8q7" value="c" /> Importación circular.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. Si importas <code>import coche</code>, ¿cómo creas una instancia de <code>Coche</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m8q8" value="a" /> <code>coche.Coche("audi", "a4", 2024)</code></label>
            <label class="quiz-option"><input type="radio" name="m8q8" value="b" /> <code>Coche("audi", "a4", 2024)</code></label>
            <label class="quiz-option"><input type="radio" name="m8q8" value="c" /> <code>coche::Coche("audi", "a4", 2024)</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Qué afirmación sobre la biblioteca estándar de Python es correcta?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m8q9" value="a" /> Requiere instalar cada módulo con <code>pip</code> antes de importarlo.</label>
            <label class="quiz-option"><input type="radio" name="m8q9" value="b" /> Solo contiene funciones matemáticas.</label>
            <label class="quiz-option"><input type="radio" name="m8q9" value="c" /> Viene incluida con Python y ofrece módulos como <code>random</code>, <code>collections</code> o <code>datetime</code>.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. Según PEP 8, ¿en qué orden se colocan las importaciones al inicio de un archivo?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m8q10" value="a" /> Primero los módulos propios y luego la biblioteca estándar.</label>
            <label class="quiz-option"><input type="radio" name="m8q10" value="b" /> Primero la biblioteca estándar, una línea en blanco y luego los módulos propios.</label>
            <label class="quiz-option"><input type="radio" name="m8q10" value="c" /> Debajo de las definiciones de clase.</label>
          </div>
        </div>

        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>

      <p class="lesson-next">
        <strong>Siguiente paso:</strong> En el <a href="#m9-leccion-1">Módulo 9 · Lección 1: Leer desde un archivo</a>
        aprenderás a guardar datos en disco y capturar excepciones sin que tus programas se detengan.
      </p>
`
  }
];
