/**
 * Módulo 13 (Extra / Intermedio): Programación Orientada a Objetos Avanzada.
 */
window.MOD13_DATA = [
  {
    id: "m13-leccion-1",
    title: "Lección 1. Métodos especiales (dunder)",
    isSub: true,
    html: `
      <h1>Módulo 13 (Extra) · POO Avanzada</h1>
      <h2>Lección 1: Métodos especiales (dunder)</h2>
      <p>
        Los métodos con guiones bajos dobles (<em>dunder</em>) permiten que tus clases se integren con la sintaxis nativa de Python:
      </p>
      <ul>
        <li><code>__str__</code> (legible para humanos, <code>print()</code>) vs. <code>__repr__</code> (inequívoco para depuración).</li>
        <li><code>__eq__</code>, <code>__lt__</code> y <code>@functools.total_ordering</code> para comparaciones.</li>
        <li><code>__len__</code>, <code>__getitem__</code>, <code>__iter__</code> y <code>__contains__</code> para comportarse como contenedores.</li>
        <li><code>__add__</code>, <code>__mul__</code> para sobrecarga de operadores (<code>v1 + v2</code>, <code>v1 * 3</code>).</li>
      </ul>

      <h3>Demo interactiva: Clase <code>Vector</code> y tabla operador → método</h3>
      <div id="m13-vector-demo" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e13-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e13-2"></div>
    `
  },
  {
    id: "m13-leccion-2",
    title: "Lección 2. Propiedades y tipos de métodos",
    isSub: true,
    html: `
      <h2>Lección 2: Propiedades y tipos de métodos</h2>
      <ul>
        <li><strong><code>@property</code> y setters:</strong> encapsulamiento pythónico con validación; atributos privados por convención (<code>_interno</code>) o <em>name mangling</em> (<code>__privado</code>).</li>
        <li><strong>Atributos de clase vs. instancia:</strong> ¡cuidado con poner una lista mutable como atributo de clase, porque se comparte entre todas las instancias!</li>
      </ul>

      <table>
        <thead><tr><th>Tipo</th><th>Primer parámetro</th><th>Decorador</th><th>Cuándo usarlo</th></tr></thead>
        <tbody>
          <tr><td>Método de instancia</td><td><code>self</code></td><td>Ninguno</td><td>Accede o modifica el estado de un objeto concreto.</td></tr>
          <tr><td>Método de clase</td><td><code>cls</code></td><td><code>@classmethod</code></td><td>Constructores alternativos (ej. <code>Fecha.desde_cadena(...)</code>).</td></tr>
          <tr><td>Método estático</td><td>Ninguno</td><td><code>@staticmethod</code></td><td>Utilidad relacionada con la clase sin depender de <code>self</code> ni <code>cls</code>.</td></tr>
        </tbody>
      </table>

      <div class="exercise-mount" data-exercise-id="ej-e13-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e13-4"></div>
    `
  },
  {
    id: "m13-leccion-3",
    title: "Lección 3. Herencia avanzada y polimorfismo",
    isSub: true,
    html: `
      <h2>Lección 3: Herencia múltiple, MRO y polimorfismo</h2>
      <p>
        En herencia múltiple, Python resuelve qué método llamar siguiendo el algoritmo C3 (<strong>MRO</strong>, visible con <code>Clase.__mro__</code> o <code>Clase.mro()</code>), resolviendo el problema del diamante de forma predecible.
        Los <strong>Mixins</strong> son clases pequeñas que aportan una capacidad concreta.
        Con <strong>polimorfismo</strong> y <em>duck typing</em> ("si camina como un pato y grazna como un pato..."), basta con que los objetos compartan el método esperado.
      </p>

      <h3>Visualizador de MRO</h3>
      <div id="m13-mro-viz" class="viz-card"></div>

      <h3>Juego: ¿Qué método se ejecuta?</h3>
      <div id="m13-mro-game" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e13-5"></div>
    `
  },
  {
    id: "m13-leccion-4",
    title: "Lección 4. Clases abstractas y dataclasses",
    isSub: true,
    html: `
      <h2>Lección 4: <code>abc</code> y <code>dataclasses</code></h2>
      <p>
        El módulo <code>abc</code> (<code>ABC</code> y <code>@abstractmethod</code>) impide instanciar una clase base incompleta (<code>TypeError</code>) y obliga a las hijas a implementar sus métodos.
        Con <code>@dataclass</code> (y opciones como <code>field()</code>, <code>frozen=True</code>, <code>order=True</code>) Python genera automáticamente <code>__init__</code>, <code>__repr__</code> y <code>__eq__</code>.
        Para optimización de memoria existe <code>__slots__</code>, y para tipado estructural, <code>typing.Protocol</code>.
      </p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;margin:10px 0;">
        <div style="border:1px solid var(--border);padding:10px;border-radius:6px;background:var(--code-card-bg);">
          <strong>Antes (clase manual)</strong>
          <pre style="margin:6px 0 0;font-size:0.84em;"><code>class Punto:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    def __repr__(self):
        return f"Punto(x={self.x}, y={self.y})"
    def __eq__(self, o): ...</code></pre>
        </div>
        <div style="border:1px solid var(--viz-pos);padding:10px;border-radius:6px;background:var(--code-card-bg);">
          <strong>Después (<code>@dataclass</code>)</strong>
          <pre style="margin:6px 0 0;font-size:0.84em;"><code>from dataclasses import dataclass

@dataclass
class Punto:
    x: float
    y: float</code></pre>
        </div>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e13-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e13-7"></div>

      <h3>Proyecto del Módulo 13: Mini banco con POO (versión inicial)</h3>
      <div class="code-playground">
        <textarea class="code-editor" data-file="mini_banco_v1.py" spellcheck="false">from dataclasses import dataclass

@dataclass
class Cliente:
    nombre: str
    rut: str

class CuentaBancaria:
    def __init__(self, cliente, saldo=0):
        self.cliente = cliente
        self._saldo = saldo

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, monto):
        if monto > 0:
            self._saldo += monto

    def __str__(self):
        return f"Cuenta de {self.cliente.nombre}: $" + str(self._saldo)

c = CuentaBancaria(Cliente("Ada", "12.345.678-9"), 1000)
c.depositar(500)
print(c)</textarea>
      </div>
    `
  },
  {
    id: "m13-resumen",
    title: "Resumen del Módulo 13",
    isSub: true,
    html: `
      <h2>Resumen del Módulo 13: POO Avanzada</h2>
      <h3>Insignias del Módulo 13</h3>
      <div id="m13-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m13-b1"><div class="mod-badge-title">🪄 Mago de los dunder</div><div class="mod-badge-desc">Lección 1 o E13.1 y E13.2.</div></div>
        <div class="mod-badge" data-badge-id="m13-b2"><div class="mod-badge-title">🔒 Encapsulador</div><div class="mod-badge-desc">Lección 2 o E13.3 y E13.4.</div></div>
        <div class="mod-badge" data-badge-id="m13-b3"><div class="mod-badge-title">🦆 Polimorfista</div><div class="mod-badge-desc">Lección 3 o E13.5.</div></div>
        <div class="mod-badge" data-badge-id="m13-b4"><div class="mod-badge-title">🏛️ Arquitecto</div><div class="mod-badge-desc">Lección 4 o E13.6 y E13.7.</div></div>
      </div>

      <h3>Hoja de trucos</h3>
      <div class="demo-controls">
        <button type="button" id="m13-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m13-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h3>Quiz final del Módulo 13 (10 preguntas)</h3>
      <div id="mod13-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">1. ¿Qué método dunder se llama al hacer <code>print(obj)</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q1" value="a" /> <code>__str__</code> (si existe; si no, <code>__repr__</code>).</label><label class="quiz-option"><input type="radio" name="m13q1" value="b" /> <code>__len__</code></label><label class="quiz-option"><input type="radio" name="m13q1" value="c" /> <code>__eq__</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">2. ¿Qué método dunder implementa el operador <code>+</code> entre dos objetos?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q2" value="a" /> <code>__plus__</code></label><label class="quiz-option"><input type="radio" name="m13q2" value="b" /> <code>__add__</code></label><label class="quiz-option"><input type="radio" name="m13q2" value="c" /> <code>__sum__</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿Qué método permite que <code>len(mi_objeto)</code> funcione?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q3" value="a" /> <code>__size__</code></label><label class="quiz-option"><input type="radio" name="m13q3" value="b" /> <code>__count__</code></label><label class="quiz-option"><input type="radio" name="m13q3" value="c" /> <code>__len__</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">4. ¿Para qué sirve el decorador <code>@property</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q4" value="a" /> Exponer un método como atributo de lectura (y permitir setter con validación).</label><label class="quiz-option"><input type="radio" name="m13q4" value="b" /> Hacer la clase abstracta.</label><label class="quiz-option"><input type="radio" name="m13q4" value="c" /> Convertir en diccionario.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">5. ¿Qué primer parámetro recibe un <code>@classmethod</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q5" value="a" /> <code>self</code></label><label class="quiz-option"><input type="radio" name="m13q5" value="b" /> <code>cls</code></label><label class="quiz-option"><input type="radio" name="m13q5" value="c" /> Ninguno</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. ¿Qué problema ocurre si pones una lista <code>items = []</code> como atributo de clase y la modificas desde una instancia?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q6" value="a" /> Lanza <code>TypeError</code>.</label><label class="quiz-option"><input type="radio" name="m13q6" value="b" /> Se vuelve inmutable.</label><label class="quiz-option"><input type="radio" name="m13q6" value="c" /> Todas las instancias comparten la misma lista mutable.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">7. ¿Cómo inspeccionas el orden de resolución de métodos (MRO) de una clase <code>D</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q7" value="a" /> <code>D.__mro__</code> o <code>D.mro()</code></label><label class="quiz-option"><input type="radio" name="m13q7" value="b" /> <code>D.__bases__</code></label><label class="quiz-option"><input type="radio" name="m13q7" value="c" /> <code>len(D)</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">8. ¿Qué ocurre si intentas instanciar una subclase de <code>ABC</code> que no implementó un <code>@abstractmethod</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q8" value="a" /> Se crea con <code>None</code>.</label><label class="quiz-option"><input type="radio" name="m13q8" value="b" /> Python lanza <code>TypeError</code>.</label><label class="quiz-option"><input type="radio" name="m13q8" value="c" /> Se ignora el método.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. ¿Qué genera automáticamente <code>@dataclass</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q9" value="a" /> Solo <code>__str__</code>.</label><label class="quiz-option"><input type="radio" name="m13q9" value="b" /> Solo <code>__len__</code>.</label><label class="quiz-option"><input type="radio" name="m13q9" value="c" /> <code>__init__</code>, <code>__repr__</code> y <code>__eq__</code> entre otros.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">10. ¿Qué parámetro de <code>@dataclass</code> hace que las instancias sean inmutables?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m13q10" value="a" /> <code>frozen=True</code></label><label class="quiz-option"><input type="radio" name="m13q10" value="b" /> <code>order=True</code></label><label class="quiz-option"><input type="radio" name="m13q10" value="c" /> <code>const=True</code></label></div></div>
        <div class="quiz-footer">
          <button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button>
          <span class="quiz-result"></span>
        </div>
      </div>
    `
  }
];
