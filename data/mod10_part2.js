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
        Probar clases es muy parecido a probar funciones, pero además necesitas crear instancias y comprobar que sus atributos y métodos cambian de estado correctamente.
      </p>

      <h2>2.1 Variedad de métodos <code>assert</code></h2>
      <table>
        <thead>
          <tr><th>Método</th><th>Verifica que...</th><th>Ejemplo</th></tr>
        </thead>
        <tbody>
          <tr><td><code>assertEqual(a, b)</code></td><td><code>a == b</code></td><td><code>self.assertEqual(res, 10)</code></td></tr>
          <tr><td><code>assertNotEqual(a, b)</code></td><td><code>a != b</code></td><td><code>self.assertNotEqual(a, b)</code></td></tr>
          <tr><td><code>assertTrue(x)</code></td><td><code>bool(x) is True</code></td><td><code>self.assertTrue(activo)</code></td></tr>
          <tr><td><code>assertFalse(x)</code></td><td><code>bool(x) is False</code></td><td><code>self.assertFalse(vacio)</code></td></tr>
          <tr><td><code>assertIn(item, lista)</code></td><td><code>item in lista</code></td><td><code>self.assertIn("Python", langs)</code></td></tr>
          <tr><td><code>assertNotIn(item, lista)</code></td><td><code>item not in lista</code></td><td><code>self.assertNotIn("x", langs)</code></td></tr>
        </tbody>
      </table>
      <p>
        <em>Curiosidad avanzada:</em> también existe <code>with self.assertRaises(ValueError):</code> para comprobar que una función lanza la excepción esperada cuando recibe datos inválidos.
      </p>

      <h2>2.2 La clase <code>EncuestaAnonima</code> y 2.4 El método <code>setUp()</code></h2>
      <p>
        Si creas una instancia de <code>EncuestaAnonima</code> dentro de cada método de prueba, terminarás repitiendo código.
        El método especial <code>setUp(self)</code> se ejecuta <strong>automáticamente antes de cada <code>test_*</code></strong> para preparar objetos limpios e independientes en <code>self</code> (como <code>self.mi_encuesta</code>): si <code>test_1</code> modifica la lista, <code>test_2</code> recibe una instancia recién creada por <code>setUp()</code> sin contaminación cruzada.
        También existe <code>tearDown(self)</code> si alguna vez necesitas limpiar recursos al terminar cada test.
      </p>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="encuesta.py" spellcheck="false">class EncuestaAnonima:
    """Recoge respuestas anónimas a una pregunta de encuesta."""

    def __init__(self, pregunta):
        self.pregunta = pregunta
        self.respuestas = []

    def mostrar_pregunta(self):
        print(self.pregunta)

    def almacenar_respuesta(self, nueva_respuesta):
        self.respuestas.append(nueva_respuesta)

    def mostrar_resultados(self):
        print("Resultados de la encuesta:")
        for r in self.respuestas:
            print(f"- {r}")</textarea>
        <textarea class="code-editor" data-file="test_encuesta.py" data-main="true" spellcheck="false">import unittest
from encuesta import EncuestaAnonima


class TestEncuestaAnonima(unittest.TestCase):
    """Pruebas para la clase EncuestaAnonima usando setUp()."""

    def setUp(self):
        pregunta = "¿Qué idioma aprendiste primero?"
        self.mi_encuesta = EncuestaAnonima(pregunta)
        self.respuestas = ["Inglés", "Español", "Mandarín"]

    def test_almacenar_una_respuesta(self):
        self.mi_encuesta.almacenar_respuesta(self.respuestas[0])
        self.assertIn(self.respuestas[0], self.mi_encuesta.respuestas)

    def test_almacenar_tres_respuestas(self):
        for r in self.respuestas:
            self.mi_encuesta.almacenar_respuesta(r)
        for r in self.respuestas:
            self.assertIn(r, self.mi_encuesta.respuestas)


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <h3>Ciclo de vida de <code>setUp()</code> paso a paso</h3>
      <div id="m10-setup-lifecycle" class="viz-card"></div>

      <h3>¿Cuándo usar <code>assertEqual</code>, <code>assertTrue</code> o <code>assertIn</code>?</h3>
      <table>
        <thead>
          <tr><th>Aserción</th><th>Úsala cuando...</th></tr>
        </thead>
        <tbody>
          <tr><td><code>assertEqual(a, b)</code></td><td>Quieres comparar un valor exacto (número, cadena, lista). Muestra ambos valores si falla.</td></tr>
          <tr><td><code>assertTrue(x)</code></td><td>Evalúas una condición booleana (<code>&gt;</code>, <code>es_valido()</code>).</td></tr>
          <tr><td><code>assertIn(x, col)</code></td><td>Compruebas si un elemento pertenece a una lista, diccionario o cadena.</td></tr>
        </tbody>
      </table>

      <div class="exercise-mount" data-exercise-id="ej-11-3"></div>
    `
  },
  {
    id: "m10-leccion-3",
    title: "Lección 3. Buenas prácticas y TDD",
    isSub: true,
    html: `
      <h1>Módulo 10 · Lección 3: Buenas prácticas y TDD</h1>

      <h2>3.1 Qué probar y cómo nombrar tus pruebas</h2>
      <ul>
        <li><strong>Qué probar:</strong> casos normales, <strong>casos límite</strong> (cadenas vacías, cero, números negativos) y <strong>casos de error</strong>.</li>
        <li><strong>Nombres descriptivos:</strong> usa archivos <code>test_*.py</code> y métodos largos que expliquen el escenario (por ejemplo, <code>test_dar_aumento_personalizado_suma_monto</code>). Tus pruebas son documentación viva.</li>
        <li><strong>Cuántas pruebas escribir:</strong> empieza cubriendo el comportamiento clave de tu programa; no necesitas obsesionarte con el 100% desde el primer día.</li>
      </ul>

      <h2>3.2 Ciclo real de TDD: Rojo → Verde → Refactor</h2>
      <p>
        En <strong>TDD</strong> (<em>Test-Driven Development</em>), inviertes el orden habitual:
        primero escribes una prueba que falla por un caso borde (<strong>Rojo</strong>), luego arreglas la función con el código mínimo para que pase (<strong>Verde</strong>) y finalmente refactorizas el código manteniendo todas las pruebas en verde (<strong>Refactor</strong>).
        Prueba este ejemplo real con casos borde (cadena vacía y descuento negativo):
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


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <h3>Mini ejemplo interactivo de TDD (3 pasos guiados)</h3>
      <div id="m10-tdd-demo" class="viz-card"></div>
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

      <h3>Insignias del Módulo 10</h3>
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

      <h3>Hoja de trucos (Cheat Sheet)</h3>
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

      <h3>Quiz final del Módulo 10 (10 preguntas)</h3>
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
