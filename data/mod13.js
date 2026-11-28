/**
 * Módulo 13 (Extra / Intermedio): Programación Orientada a Objetos Avanzada.
 */
window.MOD13_DATA = [
  {
    id: "m13-leccion-1",
    title: "Lección 1. Métodos especiales (dunder)",
    isSub: true,
    html: `
      <h1>Módulo 13 (Extra) · Lección 1: Métodos especiales (dunder)</h1>
      <p>
        Los métodos especiales (llamados <em>dunder</em> por <em>double underscore</em>, como <code>__str__</code> o <code>__add__</code>) son el mecanismo por el cual Python conecta tus clases propias con los operadores y funciones integradas del lenguaje (<code>print()</code>, <code>len()</code>, <code>+</code>, <code>==</code>, <code>in</code>).
      </p>

      <h2>1.1 <code>__str__</code> vs. <code>__repr__</code> y comparaciones</h2>
      <p>
        <code>__str__</code> produce una representación legible pensada para el usuario final (usada por <code>print()</code> y <code>str()</code>).
        <code>__repr__</code> produce una representación técnica e inequívoca para desarrolladores y depuración (usada en la consola interactiva, listas y cuando no existe <code>__str__</code>).
        Para comparar objetos, implementa <code>__eq__</code> y <code>__lt__</code>; decorando la clase con <code>@functools.total_ordering</code>, Python genera automáticamente <code>&lt;=</code>, <code>&gt;</code> y <code>&gt;=</code>.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="str_repr_eq.py" spellcheck="false">from functools import total_ordering

@total_ordering
class Moneda:
    def __init__(self, valor):
        self.valor = valor

    def __str__(self):
        return "$" + str(self.valor)

    def __repr__(self):
        return f"Moneda({self.valor})"

    def __eq__(self, otra):
        return self.valor == otra.valor

    def __lt__(self, otra):
        return self.valor < otra.valor

m1, m2 = Moneda(100), Moneda(250)
print("str:", m1, "| repr:", repr(m1), "| lista:", [m1, m2])
print("m1 < m2:", m1 < m2, "| m2 >= m1:", m2 >= m1)</textarea>
      </div>

      <h2>1.2 Contenedores y sobrecarga de operadores</h2>
      <p>
        Implementando <code>__len__</code>, <code>__getitem__</code>, <code>__iter__</code> y <code>__contains__</code> tus clases se comportan como listas o diccionarios nativos.
        Con <code>__add__</code> y <code>__mul__</code> puedes definir qué significa sumar o multiplicar tus objetos.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="vector_dunder.py" spellcheck="false">class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, otro):
        return Vector(self.x + otro.x, self.y + otro.y)

    def __mul__(self, escalar):
        return Vector(self.x * escalar, self.y * escalar)

    def __len__(self):
        return 2

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector(2, 3)
v2 = Vector(4, 1)
print("Suma:", v1 + v2, "| Escalar:", v1 * 3, "| Dimensión:", len(v1))</textarea>
      </div>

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
      <h1>Módulo 13 (Extra) · Lección 2: Propiedades y tipos de métodos</h1>
      <p>
        En Python no empezamos escribiendo <em>getters</em> y <em>setters</em> al estilo Java; usamos atributos públicos simples, y cuando necesitamos validar reglas al leer o escribir un dato, lo convertimos en una <code>@property</code> sin romper el código que ya usaba el atributo.
      </p>

      <h2>2.1 <code>@property</code>, setters y encapsulamiento</h2>
      <p>
        Un guion bajo simple (<code>self._saldo</code>) indica por convención "uso interno". Dos guiones bajos (<code>self.__secreto</code>) activan <em>name mangling</em> para evitar colisiones accidentales en subclases.
        Con <code>@saldo.setter</code> validas cualquier asignación (<code>cuenta.saldo = -50</code>) lanzando un error si viola tus invariantes.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="property_demo.py" spellcheck="false">class Producto:
    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio  # Llama al setter

    @property
    def precio(self):
        return self._precio

    @precio.setter
    def precio(self, valor):
        if valor < 0:
            raise ValueError("El precio no puede ser negativo")
        self._precio = valor

p = Producto("Libro", 25)
print("Precio:", p.precio)
p.precio = 30
print("Nuevo precio:", p.precio)</textarea>
      </div>

      <h2>2.2 <code>@classmethod</code>, <code>@staticmethod</code> y atributos de clase</h2>
      <table>
        <thead><tr><th>Tipo</th><th>Primer parámetro</th><th>Decorador</th><th>Cuándo usarlo</th></tr></thead>
        <tbody>
          <tr><td>Método de instancia</td><td><code>self</code></td><td>Ninguno</td><td>Accede o modifica el estado de un objeto concreto.</td></tr>
          <tr><td>Método de clase</td><td><code>cls</code></td><td><code>@classmethod</code></td><td>Constructores alternativos (ej. <code>Fecha.desde_cadena(...)</code>).</td></tr>
          <tr><td>Método estático</td><td>Ninguno</td><td><code>@staticmethod</code></td><td>Utilidad relacionada con la clase sin depender de <code>self</code> ni <code>cls</code>.</td></tr>
        </tbody>
      </table>
      <div class="callout">
        <strong>Error común:</strong> Si pones una lista mutable (<code>items = []</code>) como atributo de clase en lugar de crear <code>self.items = []</code> en <code>__init__</code>, todas las instancias compartirán la misma lista.
      </div>

      <div class="code-playground">
        <textarea class="code-editor" data-file="metodos_tipos.py" spellcheck="false">class Usuario:
    def __init__(self, nombre, rol):
        self.nombre = nombre
        self.rol = rol

    @classmethod
    def desde_texto(cls, linea):
        nombre, rol = linea.split(":")
        return cls(nombre.strip(), rol.strip())

    @staticmethod
    def es_rol_valido(rol):
        return rol in {"admin", "editor", "lector"}

u = Usuario.desde_texto("Ada:admin")
print(u.nombre, u.rol, Usuario.es_rol_valido(u.rol))</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e13-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e13-4"></div>
    `
  },
  {
    id: "m13-leccion-3",
    title: "Lección 3. Herencia avanzada y polimorfismo",
    isSub: true,
    html: `
      <h1>Módulo 13 (Extra) · Lección 3: Herencia múltiple, MRO y polimorfismo</h1>
      <p>
        Python permite que una clase herede de varias clases padre a la vez (<code>class D(B, C):</code>).
        Para evitar ambigüedades cuando dos padres definen el mismo método (el llamado <strong>problema del diamante</strong>), Python calcula un orden lineal único llamado <strong>MRO</strong> (<em>Method Resolution Order</em>), consultable con <code>Clase.__mro__</code> o <code>Clase.mro()</code>.
      </p>

      <h2>3.1 Herencia múltiple, MRO y Mixins</h2>
      <p>
        Un uso muy limpio de la herencia múltiple son los <strong>Mixins</strong>: clases pequeñas pensadas únicamente para aportar una capacidad extra (como <code>JsonMixin</code> o <code>LogMixin</code>) sin representar una entidad independiente.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="mro_diamante.py" spellcheck="false">class A:
    def saludar(self): return "Desde A"

class B(A):
    def saludar(self): return "Desde B"

class C(A):
    def saludar(self): return "Desde C"

class D(B, C):
    pass

print("Orden MRO:", [cls.__name__ for cls in D.mro()])
print("D().saludar() ->", D().saludar())</textarea>
      </div>

      <h3>Visualizador de MRO</h3>
      <div id="m13-mro-viz" class="viz-card"></div>

      <h2>3.2 Polimorfismo, <em>duck typing</em> y composición</h2>
      <p>
        Con <strong>duck typing</strong> ("si camina como un pato y grazna como un pato, es un pato"), una función no exige que los objetos hereden de la misma clase base: basta con que implementen el método esperado.
        Y recuerda la guía de diseño: usa herencia cuando sea una relación <strong>"ES un"</strong>, y prefiere <strong>composición</strong> ("TIENE un") cuando la jerarquía se vuelva profunda o rígida.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="duck_typing.py" spellcheck="false">class Pato:
    def hablar(self): return "Cuac"

class Robot:
    def hablar(self): return "Beep-boop"

def hacer_hablar(entidades):
    for e in entidades:
        print(e.hablar())

hacer_hablar([Pato(), Robot()])</textarea>
      </div>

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
      <h1>Módulo 13 (Extra) · Lección 4: <code>abc</code> y <code>dataclasses</code></h1>
      <p>
        Cuando diseñas una interfaz común para varias clases, el módulo <code>abc</code> te permite definir clases base abstractas (<code>ABC</code>) con métodos obligatorios (<code>@abstractmethod</code>).
        Si intentas instanciar directamente una clase abstracta o una hija que olvidó implementar algún método obligatorio, Python lanza <code>TypeError</code> de inmediato.
      </p>

      <h2>4.1 Clases abstractas con <code>abc.ABC</code></h2>
      <div class="code-playground">
        <textarea class="code-editor" data-file="abc_demo.py" spellcheck="false">from abc import ABC, abstractmethod

class Notificador(ABC):
    @abstractmethod
    def enviar(self, mensaje):
        pass

class EmailNotificador(Notificador):
    def enviar(self, mensaje):
        print(f"[Email] {mensaje}")

n = EmailNotificador()
n.enviar("Bienvenido al módulo 13")</textarea>
      </div>

      <h2>4.2 <code>@dataclass</code>, <code>__slots__</code> y <code>typing.Protocol</code></h2>
      <p>
        Para clases cuyo propósito principal es almacenar datos, <code>@dataclass</code> genera automáticamente <code>__init__</code>, <code>__repr__</code> y <code>__eq__</code>.
        Puedes usar <code>field(default_factory=list)</code> para valores mutables seguros, <code>frozen=True</code> para hacer instancias inmutables y <code>order=True</code> para habilitar comparaciones.
        Como conceptos avanzados, <code>__slots__</code> reduce el uso de memoria eliminando el diccionario interno <code>__dict__</code>, y <code>typing.Protocol</code> permite tipado estructural estático sin herencia.
      </p>

      <div class="code-playground">
        <textarea class="code-editor" data-file="dataclass_demo.py" spellcheck="false">from dataclasses import dataclass, field

@dataclass(frozen=True, order=True)
class Config:
    entorno: str
    puerto: int = 8000
    etiquetas: list = field(default_factory=list, compare=False)

c1 = Config("prod", 443)
c2 = Config("dev", 8080)
print(c1, "| c1 < c2:", c1 < c2)</textarea>
      </div>

      <div class="exercise-mount" data-exercise-id="ej-e13-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e13-7"></div>

      <h2>Proyecto del Módulo 13: Mini banco con POO (versión inicial)</h2>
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
      <h1>Resumen del Módulo 13: POO Avanzada</h1>
      <h2>Insignias del Módulo 13</h2>
      <div id="m13-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m13-b1"><div class="mod-badge-title">🪄 Mago de los dunder</div><div class="mod-badge-desc">Lección 1 o E13.1 y E13.2.</div></div>
        <div class="mod-badge" data-badge-id="m13-b2"><div class="mod-badge-title">🔒 Encapsulador</div><div class="mod-badge-desc">Lección 2 o E13.3 y E13.4.</div></div>
        <div class="mod-badge" data-badge-id="m13-b3"><div class="mod-badge-title">🦆 Polimorfista</div><div class="mod-badge-desc">Lección 3 o E13.5.</div></div>
        <div class="mod-badge" data-badge-id="m13-b4"><div class="mod-badge-title">🏛️ Arquitecto</div><div class="mod-badge-desc">Lección 4 o E13.6 y E13.7.</div></div>
      </div>

      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m13-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m13-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <h2>Quiz final del Módulo 13 (10 preguntas)</h2>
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
