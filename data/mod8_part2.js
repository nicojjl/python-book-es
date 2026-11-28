/**
 * Módulo 8 (Parte 2): Clases — Lecciones 4 a 6 y Resumen.
 */
window.MOD8_PART2 = [
  {
    id: "m8-leccion-4",
    title: "Lección 4. Importar clases",
    isSub: true,
    html: `
      <h1>Módulo 8 · Lección 4: Importar clases</h1>
      <p>
        A medida que añades funcionalidad a tus clases, los archivos pueden volverse muy largos.
        Igual que hiciste con las funciones en el Módulo 7, puedes guardar tus clases en <strong>módulos</strong> separados (<code>.py</code>) e importarlas donde las necesites.
      </p>

      <h2>4.1 a 4.6 Formas de importar clases y módulos entre sí</h2>
      <p>
        Prueba este editor multi-archivo: la pestaña <code>coche.py</code> define <code>Coche</code>, <code>Bateria</code> y <code>CocheElectrico</code>, y <code>main.py</code> las importa en el sistema de archivos virtual de Pyodide.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <div class="code-tabs">
            <button type="button" class="code-tab-btn" data-tab-file="coche.py">coche.py</button>
            <button type="button" class="code-tab-btn is-active" data-tab-file="main.py">main.py</button>
          </div>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" data-file="coche.py" spellcheck="false">class Coche:
    def __init__(self, fabricante, modelo, anio):
        self.fabricante = fabricante
        self.modelo = modelo
        self.anio = anio

    def obtener_nombre_descriptivo(self):
        return f"{self.anio} {self.fabricante} {self.modelo}".title()


class Bateria:
    def __init__(self, tamano_bateria=40):
        self.tamano_bateria = tamano_bateria

    def describir_bateria(self):
        print(f"Batería de {self.tamano_bateria} kWh.")


class CocheElectrico(Coche):
    def __init__(self, fabricante, modelo, anio):
        super().__init__(fabricante, modelo, anio)
        self.bateria = Bateria()</textarea>
        <textarea class="code-editor" data-file="main.py" spellcheck="false">from coche import Coche, CocheElectrico

mi_mustang = Coche("ford", "mustang", 2024)
print(mi_mustang.obtener_nombre_descriptivo())

mi_leaf = CocheElectrico("nissan", "leaf", 2024)
print(mi_leaf.obtener_nombre_descriptivo())
mi_leaf.bateria.describir_bateria()</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <table>
        <thead>
          <tr>
            <th>Sintaxis de importación</th>
            <th>Uso posterior</th>
            <th>Cuándo conviene</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>from coche import Coche</code></td>
            <td><code>Coche(...)</code></td>
            <td>Cuando solo necesitas una clase concreta.</td>
          </tr>
          <tr>
            <td><code>from coche import Coche, CocheElectrico</code></td>
            <td><code>Coche(...)</code>, <code>CocheElectrico(...)</code></td>
            <td>Cuando necesitas varias clases específicas de un módulo.</td>
          </tr>
          <tr>
            <td><code>import coche</code></td>
            <td><code>coche.Coche(...)</code></td>
            <td>Evita conflictos de nombres y deja claro el origen de cada clase.</td>
          </tr>
          <tr>
            <td><code>from coche import *</code></td>
            <td><code>Coche(...)</code></td>
            <td><strong>No recomendado:</strong> oculta qué se importó y puede pisar nombres existentes.</td>
          </tr>
          <tr>
            <td><code>from coche import Coche as C</code></td>
            <td><code>C(...)</code></td>
            <td>Útil si el nombre de la clase es largo o choca con otro local.</td>
          </tr>
        </tbody>
      </table>

      <h3>4.6 Importar un módulo en otro y 4.7 Tu flujo de trabajo</h3>
      <p>
        Si <code>Coche</code> está en <code>coche.py</code> y <code>CocheElectrico</code> en <code>coche_electrico.py</code>, puedes hacer <code>from coche import Coche</code> dentro de <code>coche_electrico.py</code> para evitar duplicar código.
        Empieza simple (todo en un solo archivo mientras pruebas ideas) y separa las clases en módulos cuando tu programa crezca.
      </p>

      <div class="exercise-mount" data-exercise-id="ej-9-10"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-11"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-12"></div>
    `
  },
  {
    id: "m8-leccion-5",
    title: "Lección 5. La biblioteca estándar de Python",
    isSub: true,
    html: `
      <h1>Módulo 8 · Lección 5: La biblioteca estándar de Python</h1>
      <p>
        Python viene con "<strong>baterías incluidas</strong>": la <strong>biblioteca estándar</strong> es un conjunto enorme de módulos escritos por otros programadores que ya están instalados junto con Python, listos para importarse sin instalar paquetes externos.
      </p>

      <h3>Ejemplos clásicos: <code>collections.OrderedDict</code> y <code>random</code></h3>
      <p>
        Desde Python 3.7, los diccionarios normales (<code>dict</code>) ya conservan el orden de inserción. Aun así, <code>OrderedDict</code> del módulo <code>collections</code> sigue siendo útil cuando quieres dejar explícito que el orden importa o usar métodos propios como <code>move_to_end()</code>.
        Por su parte, el módulo <code>random</code> ofrece funciones como <code>randint(a, b)</code> y <code>choice(lista)</code>.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">biblioteca_estandar.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">from collections import OrderedDict
from random import randint, choice

lenguajes = OrderedDict()
lenguajes["jen"] = "python"
lenguajes["sarah"] = "c"
lenguajes["edward"] = "rust"

for nombre, lang in lenguajes.items():
    print(f"{nombre.title()} prefiere {lang.title()}.")

print("Dado (1-6):", randint(1, 6))
jugadores = ["charles", "martina", "michael", "florence"]
print("Turno de:", choice(jugadores))</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Para descubrir más módulos puedes consultar la documentación oficial de Python (<code>docs.python.org/es/3/library/</code>) o la clásica serie <strong>Python Module of the Week (PyMOTW)</strong>, que explica cada módulo con ejemplos breves y claros.
      </p>

      <h3>Mini explorador de módulos estándar</h3>
      <p>
        Haz clic en cualquiera de estos 6 módulos para cargar y ejecutar un ejemplo real en Pyodide:
      </p>
      <div id="m8-stdlib-explorer" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-9-13"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-14"></div>
      <div class="exercise-mount" data-exercise-id="ej-9-15"></div>
    `
  },
  {
    id: "m8-leccion-6",
    title: "Lección 6. Dar estilo a las clases (PEP 8)",
    isSub: true,
    html: `
      <h1>Módulo 8 · Lección 6: Dar estilo a las clases (PEP 8)</h1>
      <h2>6.1 Convenciones de nombres, docstrings y espaciado</h2>
      <p>
        Seguir las convenciones de estilo de <strong>PEP 8</strong> hace que tus clases sean fáciles de leer y mantener para ti y para cualquier otra persona:
      </p>

      <ul>
        <li><strong>Nombres de clases en <code>CamelCase</code>:</strong> cada palabra empieza en mayúscula y sin guiones bajos (<code>MiClase</code>, <code>CocheElectrico</code>).</li>
        <li><strong>Instancias y módulos en <code>snake_case</code>:</strong> todo en minúsculas con guiones bajos (<code>mi_coche</code>, <code>coche_electrico.py</code>).</li>
        <li><strong>Docstring en cada clase:</strong> justo debajo de <code>class Nombre:</code>, escribe una breve descripción entre comillas triples explicando qué modela la clase.</li>
        <li><strong>Espaciado vertical:</strong> deja <strong>una línea en blanco</strong> entre métodos dentro de una clase, y <strong>dos líneas en blanco</strong> entre clases en un mismo archivo.</li>
        <li><strong>Orden de las importaciones:</strong> primero los módulos de la biblioteca estándar, luego una línea en blanco, y después tus propios módulos.</li>
      </ul>

      <div class="code-playground">
        <textarea class="code-editor" data-file="pep8_clases.py" spellcheck="false">from random import randint


class DadoLimpio:
    """Representa un dado siguiendo las convenciones PEP 8."""

    def __init__(self, caras=6):
        self.caras = caras

    def lanzar(self):
        return randint(1, self.caras)


mi_dado = DadoLimpio()
print("Tirada:", mi_dado.lanzar())</textarea>
      </div>

      <h3>Mini juego: Código limpio vs. código sucio</h3>
      <p>
        Observa cada fragmento de código y decide si cumple con PEP 8 para clases o si tiene un error de estilo.
      </p>
      <div id="m8-pep8-game" class="viz-card"></div>
    `
  },
  {
    id: "m8-resumen",
    title: "Resumen del Módulo 8",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 8: Clases</h1>
      <p>
        Has aprendido a modelar conceptos del mundo real con clases, instancias, atributos, métodos, herencia, composición, módulos y la biblioteca estándar de Python.
      </p>

      <h3>Insignias del Módulo 8</h3>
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

      <h3>Hoja de trucos (Cheat Sheet)</h3>
      <div class="demo-controls">
        <button type="button" id="m8-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m8-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Concepto</th>
            <th>Sintaxis</th>
            <th>Notas clave</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Definir clase y <code>__init__</code></td>
            <td><code>class Perro:<br>&nbsp;&nbsp;def __init__(self, nombre):<br>&nbsp;&nbsp;&nbsp;&nbsp;self.nombre = nombre</code></td>
            <td><code>CamelCase</code> para la clase; <code>self</code> siempre es el primer parámetro.</td>
          </tr>
          <tr>
            <td>Crear instancia y usar</td>
            <td><code>p = Perro("Willie")</code><br><code>p.nombre</code> / <code>p.sentarse()</code></td>
            <td>Notación de punto para atributos y métodos.</td>
          </tr>
          <tr>
            <td>Valor por defecto</td>
            <td><code>self.kms = 0</code></td>
            <td>Se define en <code>__init__</code> sin pedirlo como parámetro.</td>
          </tr>
          <tr>
            <td>Modificar atributos</td>
            <td>Directo / método / incremento</td>
            <td>Usa métodos cuando necesites validar cambios.</td>
          </tr>
          <tr>
            <td>Herencia</td>
            <td><code>class Hija(Padre):</code><br><code>super().__init__(...)</code></td>
            <td>La hija hereda atributos/métodos y puede sobrescribirlos.</td>
          </tr>
          <tr>
            <td>Composición</td>
            <td><code>self.bateria = Bateria()</code></td>
            <td>Una instancia de otra clase guardada como atributo.</td>
          </tr>
          <tr>
            <td>Importar clases</td>
            <td><code>from coche import Coche</code></td>
            <td>Evita <code>from modulo import *</code>.</td>
          </tr>
          <tr>
            <td>Biblioteca estándar</td>
            <td><code>from random import randint</code><br><code>from collections import OrderedDict</code></td>
            <td>Módulos incluidos de serie en Python.</td>
          </tr>
          <tr>
            <td>PEP 8 en clases</td>
            <td>Docstring, 2 líneas entre clases</td>
            <td>Imports estándar arriba, luego propios tras línea en blanco.</td>
          </tr>
        </tbody>
      </table>

      <h3>Quiz final del Módulo 8 (10 preguntas)</h3>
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
    `
  }
];
