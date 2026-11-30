/**
 * Módulo 10 (Parte 2): Probar tu código — Lecciones 2, 3 y Resumen.
 */
window.MOD10_PART2 = [
  {
    id: "m10-leccion-2",
    title: "Lección 2. Probar una clase",
    isSub: true,
    html: `
      <h1>Módulo 10 · Lección 2: Probar una clase</h1>
      <p>
        Probar una función pura suele consistir en pasarle entradas y comprobar su valor de retorno. Pero cuando trabajas
        con clases del Módulo 8, los objetos tienen <strong>estado interno</strong> que evoluciona a lo largo de múltiples
        llamadas a métodos: creas una instancia, llamas a un método que muta una lista o un saldo interno y luego verificas
        que el estado cambió exactamente como esperabas —sin contaminar las demás pruebas de la suite—.
      </p>
      <p>
        Para dominar las pruebas de clases en <code>unittest</code> necesitas dos herramientas clave: el repertorio completo
        de aserciones (<code>assert*</code>, incluyendo <code>assertRaises</code> para validar errores esperados ante
        entradas inválidas) y el método de ciclo de vida <code>setUp(self)</code> para aislar cada prueba.
      </p>

      <h2>2.1 Variedad de métodos <code>assert*</code> y <code>assertRaises</code></h2>
      <p>
        Aunque <code>assertEqual</code> cubre comparaciones exactas, <code>unittest.TestCase</code> ofrece métodos
        expresivos para cada tipo de verificación, produciendo mensajes de fallo mucho más claros cuando algo sale mal:
      </p>

      <table>
        <thead>
          <tr><th>Método</th><th>Verifica que...</th><th>Ejemplo</th></tr>
        </thead>
        <tbody>
          <tr><td><code>assertEqual(a, b)</code></td><td><code>a == b</code></td><td><code>self.assertEqual(res, 10)</code></td></tr>
          <tr><td><code>assertNotEqual(a, b)</code></td><td><code>a != b</code></td><td><code>self.assertNotEqual(a, b)</code></td></tr>
          <tr><td><code>assertTrue(x)</code></td><td><code>bool(x) is True</code></td><td><code>self.assertTrue(activo)</code></td></tr>
          <tr><td><code>assertFalse(x)</code></td><td><code>bool(x) is False</code></td><td><code>self.assertFalse(vacio)</code></td></tr>
          <tr><td><code>assertIn(item, col)</code></td><td><code>item in col</code></td><td><code>self.assertIn("Python", langs)</code></td></tr>
          <tr><td><code>assertNotIn(item, col)</code></td><td><code>item not in col</code></td><td><code>self.assertNotIn("x", langs)</code></td></tr>
          <tr><td><code>assertRaises(Err)</code></td><td>El bloque lanza <code>Err</code></td><td><code>with self.assertRaises(ValueError): ...</code></td></tr>
        </tbody>
      </table>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="cuenta.py" spellcheck="false">class Cuenta:
    def __init__(self, saldo=0):
        self.saldo = saldo

    def retirar(self, monto):
        if monto <= 0 or monto > self.saldo:
            raise ValueError("Monto de retiro inválido")
        self.saldo -= monto</textarea>
        <textarea class="code-editor" data-file="test_cuenta.py" data-main="true" spellcheck="false">import unittest
from cuenta import Cuenta


class TestCuenta(unittest.TestCase):
    def test_retiro_valido(self):
        c = Cuenta(100)
        c.retirar(40)
        self.assertEqual(c.saldo, 60)
        self.assertTrue(c.saldo > 0)

    def test_retiro_excesivo_lanza_value_error(self):
        c = Cuenta(50)
        with self.assertRaises(ValueError):
            c.retirar(200)


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <p>
        Fíjate en las líneas 14 y 15 de <code>test_cuenta.py</code>: cuando quieres comprobar que tu clase <em>sí rechaza</em>
        una operación ilegal lanzando una excepción, envuelves la llamada peligrosa dentro de
        <code>with self.assertRaises(ValueError):</code>. Si <code>c.retirar(200)</code> lanza <code>ValueError</code>, la
        prueba pasa; si por algún bug dejara retirar más dinero del disponible sin lanzar error, <code>assertRaises</code>
        marcará un fallo <code>F</code>.
      </p>
      <p>
        De manera complementaria, en las líneas 7 a 10 creamos una instancia con <code>Cuenta(100)</code>, ejecutamos
        <code>c.retirar(40)</code> y verificamos tanto el saldo numérico exacto con <code>assertEqual(c.saldo, 60)</code>
        como la condición positiva con <code>assertTrue(c.saldo &gt; 0)</code>. Probar el caso válido y el caso de error
        juntos garantiza que las reglas de negocio de tu clase no puedan eludirse.
      </p>

      <h2>2.2 Ciclo de vida de <code>setUp(self)</code> y aislamiento entre pruebas</h2>
      <p>
        Si creas una instancia de <code>EncuestaAnonima</code> dentro de cada test, duplicarás código de preparación. Y si
        compartieras una sola instancia global entre varios tests, un test contaminaría el estado del siguiente. La
        solución es <code>setUp(self)</code>: Python ejecuta <code>setUp</code> <strong>automáticamente antes de cada
        método <code>test_*</code></strong>, entregando objetos frescos y aislados en <code>self</code>.
      </p>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="encuesta.py" spellcheck="false">class EncuestaAnonima:
    """Recoge respuestas anónimas a una pregunta de encuesta."""

    def __init__(self, pregunta):
        self.pregunta = pregunta
        self.respuestas = []

    def almacenar_respuesta(self, nueva_respuesta):
        self.respuestas.append(nueva_respuesta)</textarea>
        <textarea class="code-editor" data-file="test_encuesta.py" data-main="true" spellcheck="false">import unittest
from encuesta import EncuestaAnonima


class TestEncuestaAnonima(unittest.TestCase):
    """Pruebas para EncuestaAnonima usando setUp()."""

    def setUp(self):
        pregunta = "¿Qué idioma aprendiste primero?"
        self.mi_encuesta = EncuestaAnonima(pregunta)
        self.respuestas = ["Inglés", "Español", "Mandarín"]

    def test_almacenar_una_respuesta(self):
        self.mi_encuesta.almacenar_respuesta(self.respuestas[0])
        self.assertIn(self.respuestas[0], self.mi_encuesta.respuestas)
        self.assertEqual(len(self.mi_encuesta.respuestas), 1)

    def test_almacenar_tres_respuestas(self):
        for r in self.respuestas:
            self.mi_encuesta.almacenar_respuesta(r)
        for r in self.respuestas:
            self.assertIn(r, self.mi_encuesta.respuestas)
        self.assertEqual(len(self.mi_encuesta.respuestas), 3)


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <p>
        Observa la secuencia real de ejecución: primero corre <code>setUp()</code> creando <code>self.mi_encuesta</code>
        vacía, luego corre <code>test_almacenar_una_respuesta()</code> dejando 1 elemento. Al terminar ese método, se
        descarta la instancia y vuelve a ejecutarse <code>setUp()</code> desde cero antes de
        <code>test_almacenar_tres_respuestas()</code>, por lo que su lista arranca limpia con 0 elementos y termina con
        exactamente 3 respuestas registradas de forma independiente.
      </p>

      <h3>Ciclo de vida de <code>setUp()</code> paso a paso</h3>
      <div id="m10-setup-lifecycle" class="viz-card"></div>

      <h2>2.3 Error deliberado: olvidar reiniciar estado sin <code>setUp()</code></h2>
      <p>
        Si alguien declara atributos mutables a nivel de la clase de test en lugar de inicializarlos dentro de
        <code>setUp(self)</code>, las pruebas se acoplan entre sí y fallan según el orden de ejecución:
      </p>

      <div class="code-block"><pre><code># Anti-patrón: estado compartido a nivel de clase de test
class TestMalo(unittest.TestCase):
    encuesta = EncuestaAnonima("¿Idioma?")   # ¡Se crea UNA sola vez!

    def test_a(self):
        self.encuesta.almacenar_respuesta("Python")
        self.assertEqual(len(self.encuesta.respuestas), 1)

    def test_b(self):
        self.encuesta.almacenar_respuesta("Rust")
        self.assertEqual(len(self.encuesta.respuestas), 1)  # FAIL: 2 != 1</code></pre></div>

      <p>
        El segundo test falla con <code>AssertionError: 2 != 1</code> porque heredó la respuesta dejada por
        <code>test_a</code>. Peor aún: si alguien ejecuta solo <code>test_b</code> de forma aislada, el test pasa en
        verde, pero al correr toda la suite junta falla de manera intermitente. Usar <code>setUp(self)</code> elimina este
        acoplamiento oculto por completo y garantiza que cada prueba sea reproducible en cualquier orden.
      </p>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="carrito.py" spellcheck="false">class Carrito:
    def __init__(self):
        self.items = []

    def agregar(self, nombre):
        self.items.append(nombre)

    def esta_vacio(self):
        return len(self.items) == 0</textarea>
        <textarea class="code-editor" data-file="test_carrito.py" data-main="true" spellcheck="false">import unittest
from carrito import Carrito


class TestCarrito(unittest.TestCase):
    def setUp(self):
        self.carrito = Carrito()

    def test_inicia_vacio(self):
        self.assertTrue(self.carrito.esta_vacio())

    def test_no_vacio_tras_agregar(self):
        self.carrito.agregar("teclado")
        self.assertFalse(self.carrito.esta_vacio())
        self.assertNotIn("ratón", self.carrito.items)


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <p>
        Aquí combinamos <code>assertTrue</code>, <code>assertFalse</code> y <code>assertNotIn</code> sobre una instancia
        limpia provista por <code>setUp(self)</code> en cada prueba. En la línea 9, <code>test_inicia_vacio</code>
        confirma el estado inicial recién construido; en la línea 12, <code>test_no_vacio_tras_agregar</code> agrega
        <code>"teclado"</code>, verifica que <code>esta_vacio()</code> ahora devuelve <code>False</code> y además
        confirma con <code>assertNotIn</code> que ningún otro producto fantasma se coló en el carrito.
      </p>

      <div class="callout">
        <div class="callout-title">Prefiere <code>assertEqual(a, b)</code> frente a <code>assertTrue(a == b)</code></div>
        <p>
          Cuando <code>assertTrue(a == b)</code> falla, solo te dice <code>False is not true</code> sin mostrar qué valían
          <code>a</code> y <code>b</code>. En cambio, <code>assertEqual(a, b)</code> imprime ambos valores para diagnosticar
          el fallo al instante sin tener que agregar sentencias <code>print()</code> temporales.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con la ortografía exacta de <code>setUp</code> (con U mayúscula)</div>
        <p>
          El método se llama <code>setUp</code> en camelCase por razones históricas de <code>unittest</code>. Si escribes
          <code>setup</code> en minúsculas, Python lo ignorará silenciosamente como un método auxiliar cualquiera y lanzará
          <code>AttributeError</code> al buscar tus atributos en <code>self</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Usa <code>tearDown(self)</code> si abres archivos o conexiones en <code>setUp</code></div>
        <p>
          Si tus pruebas crean archivos temporales o abren conexiones en <code>setUp</code>, implementa
          <code>tearDown(self)</code> para borrarlos y cerrar recursos después de cada prueba, incluso si el test falló
          con una excepción.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Pon solo la llamada que debe fallar dentro de <code>with self.assertRaises(...)</code></div>
        <p>
          Si metes la creación de objetos o líneas previas dentro del bloque <code>with</code>, una excepción accidental en
          la preparación hará pasar el test falsamente creyendo que falló el método bajo prueba. Prepara el objeto fuera
          del <code>with</code> y deja dentro únicamente la llamada específica.
        </p>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-11-3"></div>
    `
  },
  {
    id: "m10-leccion-3",
    title: "Lección 3. Buenas prácticas y TDD",
    isSub: true,
    html: `
      <h1>Módulo 10 · Lección 3: Buenas prácticas y TDD</h1>
      <p>
        Escribir pruebas que solo comprueban el "camino feliz" (por ejemplo <code>aplicar_descuento(100, 20) == 80</code>)
        da una falsa sensación de seguridad. En producción, los bugs reales aparecen en los extremos: alguien envía una
        lista vacía <code>[]</code>, un precio negativo <code>-50</code>, un porcentaje mayor a <code>100</code> o un
        texto lleno de espacios en blanco.
      </p>
      <p>
        En esta lección aprenderás a estructurar cada prueba con el patrón profesional <strong>AAA</strong>, a diseñar casos
        borde sistemáticamente, a aplicar el ciclo completo de <strong>TDD (Rojo → Verde → Refactor)</strong> en tres pasos
        prácticos y darás el salto hacia <code>pytest</code> en el bloque Python Intermedio.
      </p>

      <h2>3.1 Patrón AAA (Arrange – Act – Assert) y casos borde</h2>
      <p>
        Todo test limpio se organiza mental y visualmente en tres pasos: <strong>Arrange</strong> (preparar los datos y el
        estado inicial), <strong>Act</strong> (ejecutar la función o método que estás probando) y <strong>Assert</strong>
        (verificar el resultado obtenido). Además, cada escenario clave —normal, límite (<em>edge case</em>) y error— debe
        tener su propio método con un nombre descriptivo como <code>test_precio_negativo_devuelve_cero</code>.
      </p>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="estadisticas.py" spellcheck="false">def promedio_seguro(valores):
    """Devuelve el promedio o 0.0 si la lista está vacía."""
    if not valores:
        return 0.0
    return round(sum(valores) / len(valores), 2)</textarea>
        <textarea class="code-editor" data-file="test_estadisticas.py" data-main="true" spellcheck="false">import unittest
from estadisticas import promedio_seguro


class TestPromedio(unittest.TestCase):
    def test_valores_normales(self):
        # Arrange
        datos = [10, 20, 30]
        # Act
        res = promedio_seguro(datos)
        # Assert
        self.assertEqual(res, 20.0)

    def test_lista_vacia_devuelve_cero(self):
        self.assertEqual(promedio_seguro([]), 0.0)

    def test_valores_negativos_y_cero(self):
        self.assertEqual(promedio_seguro([-10, 0, 10]), 0.0)


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <p>
        Observa cómo el primer método separa claramente preparación (<code>Arrange</code>), acción (<code>Act</code>) y
        verificación (<code>Assert</code>), haciendo obvio a primera vista qué se está probando. Por su parte, el segundo
        y tercer método cubren casos borde clásicos: una lista vacía (que sin la guarda <code>if not valores:</code>
        lanzaría <code>ZeroDivisionError</code> al dividir por <code>len(valores)</code>) y una combinación de negativos
        y cero que verifica que la suma algebraica funciona bien bajo cero.
      </p>

      <h2>3.2 El ciclo completo de TDD: Rojo → Verde → Refactor</h2>
      <p>
        En el desarrollo guiado por pruebas (<strong>TDD</strong>, <em>Test-Driven Development</em>), inviertes el orden
        tradicional. Primero escribes la prueba para un requisito nuevo y confirmas que falla (<strong>Fase Roja</strong>);
        luego escribes la implementación mínima para que pase (<strong>Fase Verde</strong>); finalmente limpias, nombras
        mejor y mejoras el diseño del código manteniendo todas las pruebas pasando en verde (<strong>Fase Refactor</strong>).
      </p>

      <div class="code-block"><pre><code># 1. FASE ROJA: escribimos el test antes de implementar la validación
# F
# ======================================================================
# FAIL: test_casos_borde_negativos (test_precio_tdd.TestDescuento)
# AssertionError: -45.0 != 0</code></pre></div>

      <p>
        Esa salida roja en <code>unittest</code> confirma que el test realmente detecta el bug (un precio negativo devolvía
        <code>-45.0</code> en lugar de <code>0</code>). Ahora pasamos a la <strong>Fase Verde</strong> implementando la
        guarda necesaria y luego a <strong>Refactor</strong> dejando la lógica limpia y legible:
      </p>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="precio_tdd.py" spellcheck="false">def aplicar_descuento(precio, porcentaje):
    """Aplica un descuento válido (0 a 100) sin permitir negativos."""
    if precio < 0 or not (0 <= porcentaje <= 100):
        return 0
    return round(precio * (1 - porcentaje / 100), 2)</textarea>
        <textarea class="code-editor" data-file="test_precio_tdd.py" data-main="true" spellcheck="false">import unittest
from precio_tdd import aplicar_descuento


class TestDescuento(unittest.TestCase):
    def test_descuento_normal(self):
        self.assertEqual(aplicar_descuento(100, 20), 80.0)

    def test_casos_borde_negativos(self):
        self.assertEqual(aplicar_descuento(-50, 10), 0)
        self.assertEqual(aplicar_descuento(100, 150), 0)

    def test_descuento_cero_y_cien(self):
        self.assertEqual(aplicar_descuento(100, 0), 100.0)
        self.assertEqual(aplicar_descuento(100, 100), 0.0)


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <p>
        Con los cinco casos cubiertos (normal, precio negativo, porcentaje mayor a 100, 0% y 100%), podemos refactorizar la
        fórmula interna o extraer constantes con total confianza: si rompemos algo durante la limpieza, el semáforo rojo
        nos avisará al instante en menos de una décima de segundo.
      </p>
      <p>
        Nota también los nombres descriptivos de cada método de prueba (<code>test_descuento_cero_y_cien</code>): cuando
        una suite tiene cien pruebas y una falla en un servidor de integración continua, leer el nombre del método fallido
        te dice exactamente qué regla de negocio se rompió sin abrir el código.
      </p>

      <div class="interactive-widget" id="m10-tdd-cycle">
        <div class="widget-title">Simulador del ciclo TDD: Rojo → Verde → Refactor</div>
        <div class="demo-controls">
          <button type="button" class="code-btn btn-viz-del" id="m10-tdd-red">1. Rojo (Test falla)</button>
          <button type="button" class="code-btn btn-viz-add" id="m10-tdd-green">2. Verde (Mínimo que pasa)</button>
          <button type="button" class="code-btn btn-viz-copy" id="m10-tdd-ref">3. Refactor (Código limpio)</button>
        </div>
        <div class="demo-code-line" id="m10-tdd-code"></div>
        <div id="m10-tdd-status" style="font-size:0.88rem;margin-top:6px;"></div>
      </div>

      <h3>Mini ejemplo interactivo de TDD (3 pasos guiados)</h3>
      <div id="m10-tdd-demo" class="viz-card"></div>

      <h2>3.3 Puente hacia <code>pytest</code> y Python Intermedio</h2>
      <p>
        <code>unittest</code> viene incluido en Python y es ideal para comprender los fundamentos, pero en proyectos
        modernos también encontrarás <strong><code>pytest</code></strong> (que veremos en profundidad en el Módulo 15 del
        bloque Intermedio). En <code>pytest</code> ya no necesitas heredar de <code>TestCase</code> ni usar
        <code>self.assertEqual</code>: basta escribir funciones <code>def test_...():</code> con simples sentencias
        <code>assert</code> de Python:
      </p>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="normalizar.py" spellcheck="false">def limpiar_etiqueta(texto):
    """Quita espacios extremos y convierte a minúsculas."""
    return texto.strip().lower()</textarea>
        <textarea class="code-editor" data-file="test_normalizar.py" data-main="true" spellcheck="false">import unittest
from normalizar import limpiar_etiqueta


class TestNormalizar(unittest.TestCase):
    def test_espacios_y_mayusculas(self):
        self.assertEqual(limpiar_etiqueta("  PyThOn  "), "python")

    def test_cadena_vacia(self):
        self.assertEqual(limpiar_etiqueta("   "), "")


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <p>
        Dominar el patrón AAA, el diseño de casos borde y el ciclo TDD te servirá exactamente igual tanto en
        <code>unittest</code> como en <code>pytest</code> o en cualquier otro lenguaje de programación. Al completar este
        Módulo 10 cierras la base fundamental de Python y quedas listo para explorar técnicas idiomáticas, estructuras de
        datos avanzadas y herramientas profesionales en el bloque de Python Intermedio.
      </p>

      <div class="callout">
        <div class="callout-title">Prueba un solo concepto lógico por cada método <code>test_*</code></div>
        <p>
          Si un test verifica cinco funciones distintas seguidas y falla en la segunda, nunca sabrás si las otras tres
          funcionaban o no. Mantén cada método enfocado en un único comportamiento para obtener diagnósticos precisos.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Nunca hagas que tus pruebas dependan de internet o relojes reales sin controlarlos</div>
        <p>
          Las pruebas unitarias deben ser rápidas y deterministas: siempre deben dar el mismo resultado hoy y dentro de un
          año, sin depender de que una API externa esté en línea ni de la hora del sistema.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Cuidado con probar la implementación interna en lugar del resultado</div>
        <p>
          Verifica <em>qué</em> devuelve tu función o cómo cambia su estado público, no detalles privados internos; así
          podrás refactorizar el algoritmo con libertad sin tener que reescribir tus pruebas cada semana.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Un bug reportado en producción siempre merece un test nuevo</div>
        <p>
          Antes de corregir un fallo reportado por un usuario, escribe primero una prueba que reproduzca exactamente ese
          bug en rojo (test de regresión); una vez que el arreglo lo ponga en verde, ese error jamás volverá a colarse en
          futuras versiones del proyecto.
        </p>
      </div>
    `
  },
  {
    id: "m10-resumen",
    title: "Resumen del Módulo 10",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 10: Probar tu código</h1>
      <p>
        ¡Felicidades por llegar al final del curso básico! Ahora sabes cómo proteger tus funciones y clases con pruebas automatizadas usando <code>unittest</code>.
      </p>

      <h2>Insignias del Módulo 10</h2>
      <div id="m10-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m10-b1">
          <div class="mod-badge-title">🧪 Primer test</div>
          <div class="mod-badge-desc">Completa los ejercicios 11-1 y 11-2 o la Lección 1.</div>
        </div>
        <div class="mod-badge" data-badge-id="m10-b2">
          <div class="mod-badge-title">🏛️ Probador de clases</div>
          <div class="mod-badge-desc">Completa el ejercicio 11-3 o la Lección 2.</div>
        </div>
        <div class="mod-badge" data-badge-id="m10-b3">
          <div class="mod-badge-title">🟢 Semáforo verde</div>
          <div class="mod-badge-desc">Completa 11-1, 11-2 y 11-3 con todas las pruebas en verde.</div>
        </div>
        <div class="mod-badge" data-badge-id="m10-b4">
          <div class="mod-badge-title">🔁 Amante del TDD</div>
          <div class="mod-badge-desc">Completa los 3 pasos del mini ejemplo de TDD en la Lección 3.</div>
        </div>
      </div>

      <h2>Hoja de trucos (Cheat Sheet)</h2>
      <div class="demo-controls">
        <button type="button" id="m10-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m10-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>
      <table>
        <thead>
          <tr><th>Concepto</th><th>Sintaxis</th><th>Nota clave</th></tr>
        </thead>
        <tbody>
          <tr><td>Clase de prueba</td><td><code>class MiTest(unittest.TestCase):</code></td><td>Métodos deben empezar con <code>test_</code>.</td></tr>
          <tr><td>Ejecutar en navegador</td><td><code>unittest.main(argv=[""], exit=False)</code></td><td>Evita <code>SystemExit</code> en Pyodide.</td></tr>
          <tr><td>Aserciones</td><td><code>assertEqual</code>, <code>assertNotEqual</code>, <code>assertTrue</code>, <code>assertFalse</code>, <code>assertIn</code>, <code>assertNotIn</code></td><td><code>assertEqual</code> muestra ambos valores si falla.</td></tr>
          <tr><td><code>setUp()</code></td><td><code>def setUp(self):</code></td><td>Corre antes de cada método <code>test_*</code>.</td></tr>
          <tr><td><code>F</code> vs <code>E</code></td><td><code>F</code> = aserción fallida; <code>E</code> = excepción</td><td>Arregla el código, no la prueba.</td></tr>
          <tr><td>Convención</td><td><code>test_modulo.py</code> / <code>test_accion_esperada</code></td><td>Incluye casos normales, límite y de error.</td></tr>
        </tbody>
      </table>

      <h2>Quiz final del Módulo 10 (10 preguntas)</h2>
      <div id="mod10-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">1. ¿Con qué prefijo deben empezar los métodos dentro de <code>unittest.TestCase</code> para ejecutarse automáticamente?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q1" value="a" /> <code>check_</code></label>
            <label class="quiz-option"><input type="radio" name="m10q1" value="b" /> <code>test_</code></label>
            <label class="quiz-option"><input type="radio" name="m10q1" value="c" /> <code>run_</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">2. ¿Qué significa un punto (<code>.</code>) en la salida de <code>unittest</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q2" value="a" /> Que una prueba unitaria pasó correctamente.</label>
            <label class="quiz-option"><input type="radio" name="m10q2" value="b" /> Que la prueba fue omitida.</label>
            <label class="quiz-option"><input type="radio" name="m10q2" value="c" /> Que ocurrió un error de sintaxis.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">3. ¿Cuál es la diferencia entre <code>F</code> y <code>E</code> en <code>unittest</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q3" value="a" /> Son sinónimos.</label>
            <label class="quiz-option"><input type="radio" name="m10q3" value="b" /> <code>F</code> es error de sintaxis y <code>E</code> es éxito.</label>
            <label class="quiz-option"><input type="radio" name="m10q3" value="c" /> <code>F</code> indica que falló una aserción (<code>assert*</code>); <code>E</code> indica que el código lanzó una excepción no capturada.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">4. Si una prueba que representa un requisito correcto falla al cambiar tu función, ¿qué debes hacer?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q4" value="a" /> Borrar la prueba.</label>
            <label class="quiz-option"><input type="radio" name="m10q4" value="b" /> Corregir el código de la función para que cumpla el requisito.</label>
            <label class="quiz-option"><input type="radio" name="m10q4" value="c" /> Cambiar el valor esperado en la prueba para que coincida con el bug.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">5. ¿Qué método usas para comprobar que un elemento está dentro de una lista?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q5" value="a" /> <code>self.assertIn(elemento, lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m10q5" value="b" /> <code>self.assertEqual(elemento, lista)</code></label>
            <label class="quiz-option"><input type="radio" name="m10q5" value="c" /> <code>self.assertFalse(elemento)</code></label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">6. ¿Cuándo se ejecuta el método <code>setUp(self)</code>?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q6" value="a" /> Solo una vez al final de todas las pruebas.</label>
            <label class="quiz-option"><input type="radio" name="m10q6" value="b" /> Únicamente si una prueba falla.</label>
            <label class="quiz-option"><input type="radio" name="m10q6" value="c" /> Antes de cada método <code>test_*</code>, creando objetos limpios e independientes.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">7. ¿Por qué añadimos <code>argv=[""], exit=False</code> en <code>unittest.main(...)</code> en Pyodide?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q7" value="a" /> Para desactivar las aserciones.</label>
            <label class="quiz-option"><input type="radio" name="m10q7" value="b" /> Para que <code>unittest</code> no intente leer argumentos CLI ni cerrar el intérprete con <code>SystemExit</code>.</label>
            <label class="quiz-option"><input type="radio" name="m10q7" value="c" /> Para ejecutar solo la primera prueba.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="a">
          <div class="quiz-question-title">8. ¿Qué son los "casos límite" al diseñar pruebas?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q8" value="a" /> Entradas extremas o especiales como cadenas vacías, cero o números negativos.</label>
            <label class="quiz-option"><input type="radio" name="m10q8" value="b" /> Pruebas que siempre deben fallar.</label>
            <label class="quiz-option"><input type="radio" name="m10q8" value="c" /> Comentarios al final del archivo.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="c">
          <div class="quiz-question-title">9. ¿Cuál es el ciclo clásico de TDD?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q9" value="a" /> Escribir todo el programa y probarlo al mes siguiente.</label>
            <label class="quiz-option"><input type="radio" name="m10q9" value="b" /> Borrar pruebas → Escribir código → Imprimir.</label>
            <label class="quiz-option"><input type="radio" name="m10q9" value="c" /> Prueba que falla (Rojo) → Código mínimo que pasa (Verde) → Refactorizar.</label>
          </div>
        </div>

        <div class="quiz-question" data-answer="b">
          <div class="quiz-question-title">10. ¿Qué método de <code>unittest</code> permite verificar que una función lanza una excepción concreta?</div>
          <div class="quiz-options">
            <label class="quiz-option"><input type="radio" name="m10q10" value="a" /> <code>self.assertError()</code></label>
            <label class="quiz-option"><input type="radio" name="m10q10" value="b" /> <code>self.assertRaises()</code></label>
            <label class="quiz-option"><input type="radio" name="m10q10" value="c" /> <code>self.assertExcept()</code></label>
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
