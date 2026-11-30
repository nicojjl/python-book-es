window.MOD13_DATA = [
  {
    id: "m13-leccion-1",
    title: "Lección 1. Métodos especiales (dunder)",
    isSub: false,
    html: `
      <h1>Módulo 13 · Lección 1: Métodos especiales (<em>dunder</em>) y el modelo de datos</h1>
      <p>
        ¿Alguna vez te preguntaste por qué en Python puedes usar <code>len(x)</code> tanto sobre una lista como sobre un diccionario o una cadena, o por qué el operador <code>+</code> suma números pero también concatena listas? No es porque Python tenga reglas especiales codificadas para cada tipo, sino porque todo el lenguaje se apoya en un diseño elegante llamado <strong>el modelo de datos de Python</strong>: operadores y funciones incorporadas delegan su trabajo en métodos con doble guion bajo al inicio y al final, conocidos como <strong>métodos <em>dunder</em></strong> (de <em>double underscore</em>).
      </p>
      <p>
        Cuando defines tus propias clases, implementar estos métodos permite que tus objetos se comporten como ciudadanos nativos del lenguaje. En lugar de obligar a otros programadores a memorizar métodos arbitrarios como <code>v1.sumar_con(v2)</code> o <code>carrito.obtener_cantidad()</code>, pueden escribir directamente <code>v1 + v2</code>, <code>len(carrito)</code>, <code>item in carrito</code> o <code>print(v1)</code>, haciendo tu API intuitiva e idiomática.
      </p>

      <h2>1.1 Representación legible: <code>__repr__</code> frente a <code>__str__</code></h2>
      <p>
        Si creas una clase sin definir representación textual y ejecutas <code>print(obj)</code>, Python muestra algo poco útil como <code>&lt;__main__.Vector object at 0x7f...&gt;</code>. Para solucionar esto existen dos métodos complementarios con audiencias distintas:
      </p>
      <ul>
        <li><strong><code>__repr__(self)</code> (para desarrolladores y depuración):</strong> debe devolver una cadena inequívoca, idealmente código Python válido capaz de recrear el objeto (por ejemplo <code>Vector(2, 3)</code>). Python la usa en el REPL, en tracebacks y al imprimir listas que contienen tus objetos.</li>
        <li><strong><code>__str__(self)</code> (para el usuario final):</strong> devuelve una descripción amigable y legible (por ejemplo <code>(2, 3)</code>). Es la que invocan <code>print()</code> y las f-strings. Si no defines <code>__str__</code>, Python recurre automáticamente a <code>__repr__</code>.</li>
      </ul>

      <div class="code-playground" data-filename="repr_vs_str.py">
        <textarea class="code-editor" spellcheck="false">class Dinero:
    def __init__(self, monto: float, moneda: str = "CLP"):
        self.monto = monto
        self.moneda = moneda

    def __repr__(self) -> str:
        return f"Dinero(monto={self.monto!r}, moneda={self.moneda!r})"

    def __str__(self) -> str:
        return f"{self.moneda} {self.monto:,.0f}"

precio = Dinero(19990, "CLP")
print("Usuario (__str__): ", precio)
print("Debug   (__repr__):", repr(precio))
print("Dentro de lista:   ", [precio])</textarea>
      </div>

      <p>
        Fíjate en la última línea: al imprimir una lista <code>[precio]</code>, Python <strong>siempre</strong> llama a <code>__repr__</code> sobre los elementos internos, nunca a <code>__str__</code>. Por eso la regla de oro en ingeniería Python es: si solo vas a implementar uno de los dos métodos, implementa siempre <code>__repr__</code>, porque cubre ambos frentes.
      </p>

      <h2>1.2 Sobrecarga de operadores y protocolos de colección</h2>
      <p>
        Al implementar <code>__add__</code> (<code>+</code>), <code>__mul__</code> (<code>*</code>), <code>__eq__</code> (<code>==</code>), <code>__lt__</code> (<code>&lt;</code>), <code>__len__</code> (<code>len()</code>) y <code>__contains__</code> (<code>in</code>), tus objetos se integran sin fricción con el resto de Python —incluso con <code>sorted()</code>, <code>sum()</code> y pruebas de igualdad en <code>unittest</code>.
      </p>

      <div class="code-playground" data-filename="vector_dunder.py">
        <textarea class="code-editor" spellcheck="false">class Vector:
    def __init__(self, x: float, y: float):
        self.x = x
        self.y = y

    def __add__(self, otro):
        if not isinstance(otro, Vector):
            return NotImplemented
        return Vector(self.x + otro.x, self.y + otro.y)

    def __mul__(self, escalar: float):
        if not isinstance(escalar, (int, float)):
            return NotImplemented
        return Vector(self.x * escalar, self.y * escalar)

    def __eq__(self, otro) -> bool:
        if not isinstance(otro, Vector):
            return NotImplemented
        return self.x == otro.x and self.y == otro.y

    def __len__(self) -> int:
        return 2

    def __repr__(self) -> str:
        return f"Vector({self.x}, {self.y})"

v1 = Vector(2, 3)
v2 = Vector(4, 1)
print("Suma:", v1 + v2)
print("Escalar:", v1 * 3)
print("Igualdad:", (v1 + v2) == Vector(6, 4))
print("Dimensión:", len(v1))</textarea>
      </div>

      <p>
        Observa el patrón profesional <code>return NotImplemented</code> cuando <code>otro</code> no es del tipo esperado. Devolver <code>NotImplemented</code> (no lanzarlo como excepción) le indica a Python que intente la operación reflejada en el otro operando (<code>__radd__</code> o <code>__rmul__</code>) y, si ninguno la soporta, lance automáticamente un <code>TypeError</code> limpio y estándar.
      </p>

      <h2>1.3 Igualdad, hash y el error clásico al usar objetos en <code>set</code> o <code>dict</code></h2>
      <p>
        Por defecto, dos instancias distintas de una clase personalizada nunca son iguales con <code>==</code> porque Python compara sus direcciones de memoria (identidad). En cuanto defines <code>__eq__</code> para comparar por valor, Python establece automáticamente <code>__hash__ = None</code> para proteger la integridad de tablas hash: si un objeto es mutable y cambia sus atributos después de insertarlo en un diccionario, su hash se corrompería.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: insertar objeto con __eq__ sin __hash__ en un set</span><span>Traceback</span></div>
        <pre><code>s = {Vector(1, 2)}
# Traceback (most recent call last):
#   File "vector.py", line 1, in &lt;module&gt;
#     s = {Vector(1, 2)}
# TypeError: unhashable type: 'Vector'</code></pre>
      </div>

      <div class="code-playground" data-filename="coleccion_dunder.py">
        <textarea class="code-editor" spellcheck="false">class Playlist:
    def __init__(self, nombre: str, canciones: list[str]):
        self.nombre = nombre
        self._canciones = list(canciones)

    def __len__(self) -> int:
        return len(self._canciones)

    def __getitem__(self, indice):
        return self._canciones[indice]

    def __contains__(self, titulo: str) -> bool:
        return titulo in self._canciones

lista = Playlist("Estudio", ["Lo-Fi 1", "Piano", "Synthwave"])
print("Total:", len(lista), "| Primera:", lista[0], "| ¿Tiene Piano?:", "Piano" in lista)
for tema in lista:
    print(" ->", tema)</textarea>
      </div>

      <p>
        Solo implementando <code>__getitem__</code> y <code>__len__</code>, tu clase <code>Playlist</code> soporta indexación, slicing, iteración con <code>for</code> e incluso <code>reversed(lista)</code> sin escribir una línea extra. Ese es el poder del protocolo de secuencias de Python.
      </p>

      <div class="callout">
        <div class="callout-title">Nunca inventes tus propios nombres con doble guion bajo</div>
        <p>Los nombres del tipo <code>__algo__</code> están reservados exclusivamente para el intérprete de Python. No crees métodos dunder inventados (como <code>__mi_helper__</code>) porque futuras versiones de Python podrían asignarles un significado especial.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Regla de oro de <code>__eq__</code> y <code>__hash__</code></div>
        <p>Dos objetos iguales (<code>a == b</code>) <strong>siempre</strong> deben producir el mismo <code>hash(a) == hash(b)</code>. Solo implementa <code>__hash__</code> si tus atributos clave son inmutables (por ejemplo usando tuplas o <code>@dataclass(frozen=True)</code>).</p>
      </div>

            <h2>1.4 Verdad booleana (<code>__bool__</code>) y objetos invocables (<code>__call__</code>)</h2>
      <p>
        Dos métodos especiales adicionales aparecen constantemente en librerías profesionales. Primero, <code>__bool__(self)</code> controla qué ocurre cuando colocas tu objeto en un condicional <code>if mi_objeto:</code>. Si no lo defines, Python busca <code>__len__()</code> y considera falso un objeto de longitud cero; si tampoco existe <code>__len__</code>, toda instancia personalizada es siempre <code>True</code>. Definir <code>__bool__</code> te permite expresar de forma natural estados como una cuenta vacía, un resultado fallido o un vector nulo.
      </p>
      <p>
        Segundo, implementar <code>__call__(self, *args, **kwargs)</code> permite que una <strong>instancia</strong> pueda invocarse con paréntesis exactamente igual que una función (<code>mi_objeto(x)</code>). Esto resulta muy útil cuando necesitas una función con estado complejo y configurable —por ejemplo un modelo de predicción, una capa de red neuronal o una política de reintentos— donde un simple <em>closure</em> ya se quedó corto y prefieres tener atributos inspeccionables y métodos auxiliares claros.
      </p>
      <p>En conjunto, el modelo de datos convierte el código orientado a objetos en Python en una extensión natural del lenguaje: cuando implementas los métodos especiales apropiados, tus tipos personalizados funcionan automáticamente con <code>print()</code>, <code>sorted()</code>, <code>len()</code>, bucles <code>for</code>, operadores aritméticos y sentencias <code>if</code> sin forzar sintaxis artificial.</p>
      <div id="m13-vector-demo" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e13-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e13-2"></div>
    `
  },
  {
    id: "m13-leccion-2",
    title: "Lección 2. Propiedades y tipos de métodos",
    isSub: false,
    html: `
      <h1>Módulo 13 · Lección 2: Propiedades (<code>@property</code>) y tipos de métodos</h1>
      <p>
        Al diseñar clases en lenguajes como Java o C++, es habitual empezar escribiendo métodos <code>get_temperatura()</code> y <code>set_temperatura(valor)</code> para cada atributo desde el primer día, llenando el código de ceremonia innecesaria. En Python preferimos empezar exponiendo atributos públicos simples (<code>sensor.temperatura</code>), sabiendo que si mañana necesitamos agregar validación, cálculo dinámico o control de lectura, podemos transformarlo sin romper ni una sola línea del código cliente que ya usa nuestra clase.
      </p>
      <p>
        Esa capacidad de evolucionar un atributo sin cambiar su interfaz pública existe gracias al decorador <strong><code>@property</code></strong>. Junto con <code>@classmethod</code> y <code>@staticmethod</code>, forman el trío esencial para estructurar interfaces limpias en programación orientada a objetos moderna.
      </p>

      <h2>2.1 Encapsulación pythónica con <code>@property</code> y <em>setters</em></h2>
      <p>
        El decorador <code>@property</code> convierte un método en un <strong>atributo calculado o validado</strong>: quien usa el objeto escribe <code>cuenta.saldo</code> (como si leyera un atributo normal), pero internamente Python ejecuta tu función. Si además defines <code>@saldo.setter</code>, cada asignación <code>cuenta.saldo = valor</code> pasa primero por tus reglas de validación, protegiendo las invariantes del objeto. Por convención, el dato real se guarda en un atributo interno precedido por un guion bajo (<code>self._saldo</code>).
      </p>

      <div class="code-playground" data-filename="property_validacion.py">
        <textarea class="code-editor" spellcheck="false">class Temperatura:
    def __init__(self, celsius: float):
        self.celsius = celsius  # Pasa por el setter desde el inicio

    @property
    def celsius(self) -> float:
        return self._celsius

    @celsius.setter
    def celsius(self, valor: float) -> None:
        if valor < -273.15:
            raise ValueError("La temperatura no puede bajar del cero absoluto (-273.15 °C).")
        self._celsius = float(valor)

    @property
    def fahrenheit(self) -> float:
        """Propiedad de solo lectura calculada dinámicamente."""
        return round(self._celsius * 9 / 5 + 32, 2)

t = Temperatura(25)
print(f"{t.celsius} °C = {t.fahrenheit} °F")
t.celsius = 100
print(f"Ebullición: {t.celsius} °C = {t.fahrenheit} °F")</textarea>
      </div>

      <p>
        Observa dos detalles de diseño muy importantes en este listado. Primero, en <code>__init__</code> escribimos <code>self.celsius = celsius</code> (sin guion bajo) para que incluso los valores iniciales pasen por el <em>setter</em> y queden validados. Segundo, <code>fahrenheit</code> tiene <code>@property</code> pero no tiene <code>@fahrenheit.setter</code>: eso la convierte automáticamente en una propiedad de <strong>solo lectura</strong> que jamás puede quedar desincronizada respecto a <code>celsius</code>.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: asignar a una propiedad de solo lectura o recursión en setter</span><span>Traceback</span></div>
        <pre><code>t = Temperatura(20)
t.fahrenheit = 80
# AttributeError: property 'fahrenheit' of 'Temperatura' object has no setter

# Trampa clásica: escribir self.celsius = valor DENTRO de @celsius.setter
# provoca RecursionError porque el setter se llama a sí mismo infinitamente.</code></pre>
      </div>

      <h2>2.2 Métodos de instancia, <code>@classmethod</code> y <code>@staticmethod</code></h2>
      <p>
        No toda función que pertenece conceptualmente a una clase necesita operar sobre una instancia concreta. Python distingue tres tipos de métodos según qué primer argumento reciben automáticamente:
      </p>

      <table>
        <thead>
          <tr><th>Tipo</th><th>Decorador</th><th>1.er parámetro</th><th>Cuándo usarlo</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Instancia</strong></td><td><em>ninguno</em></td><td><code>self</code></td><td>Lee o modifica el estado de un objeto específico.</td></tr>
          <tr><td><strong>De clase</strong></td><td><code>@classmethod</code></td><td><code>cls</code></td><td>Constructores alternativos (ej. <code>desde_texto()</code>) o estado compartido de la clase.</td></tr>
          <tr><td><strong>Estático</strong></td><td><code>@staticmethod</code></td><td><em>ninguno</em></td><td>Función auxiliar pura relacionada con el dominio (ej. <code>es_valida()</code>) sin tocar <code>self</code> ni <code>cls</code>.</td></tr>
        </tbody>
      </table>

      <div class="code-playground" data-filename="metodos_clase_estaticos.py">
        <textarea class="code-editor" spellcheck="false">class Fecha:
    def __init__(self, dia: int, mes: int, anio: int):
        if not self.es_valida(dia, mes, anio):
            raise ValueError(f"Fecha inválida: {dia}/{mes}/{anio}")
        self.dia, self.mes, self.anio = dia, mes, anio

    @classmethod
    def desde_iso(cls, texto: str):
        """Constructor alternativo desde 'YYYY-MM-DD'."""
        anio, mes, dia = map(int, texto.split("-"))
        return cls(dia, mes, anio)

    @staticmethod
    def es_valida(dia: int, mes: int, anio: int) -> bool:
        return 1 <= mes <= 12 and 1 <= dia <= 31 and anio >= 1900

    def __repr__(self) -> str:
        return f"Fecha({self.dia:02d}/{self.mes:02d}/{self.anio})"

f = Fecha.desde_iso("2026-11-30")
print("Creada con classmethod:", f)
print("Validación estática:", Fecha.es_valida(32, 1, 2026))</textarea>
      </div>

      <p>
        ¿Por qué en <code>desde_iso</code> usamos <code>return cls(dia, mes, anio)</code> en lugar de escribir el nombre fijo <code>Fecha(...)</code>? Porque si mañana creas una subclase <code>class FechaEvento(Fecha):</code> y llamas a <code>FechaEvento.desde_iso("2026-11-30")</code>, <code>cls</code> será <code>FechaEvento</code> y el constructor alternativo devolverá automáticamente una instancia de la subclase, respetando la herencia sin duplicar código.
      </p>

      <h2>2.3 Convenciones de visibilidad: <code>_interno</code> vs <code>__privado</code></h2>
      <p>
        En Python no existe privacidad estricta impuesta por el compilador; la filosofía oficial es *"todos somos adultos responsables"*. Un guion bajo inicial (<code>self._saldo</code>) señala que el atributo es parte de la implementación interna y no debe tocarse desde afuera. Dos guiones bajos iniciales (<code>self.__secreto</code>) activan el <strong><em>name mangling</em></strong>: Python renombra internamente el atributo a <code>_NombreClase__secreto</code> para evitar colisiones accidentales de nombres en subclases, no como mecanismo criptográfico de seguridad.
      </p>

      <div class="code-playground" data-filename="name_mangling.py">
        <textarea class="code-editor" spellcheck="false">class Boveda:
    def __init__(self, clave: str):
        self._etiqueta = "Principal"
        self.__clave = clave

b = Boveda("XYZ-99")
print("Atributo interno:", b._etiqueta)
print("Diccionario real del objeto:", b.__dict__)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">No pongas trabajo pesado en un <code>@property</code></div>
        <p>Quien lee <code>usuario.total</code> espera una operación rápida y sin efectos secundarios. Si el cálculo requiere consultar una base de datos, hacer peticiones de red o tardar segundos, exprésalo como un método explícito (<code>usuario.calcular_total()</code>) para no engañar al lector.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Prefiere un guion bajo (<code>_attr</code>) sobre doble guion bajo (<code>__attr</code>)</div>
        <p>Usa <code>_attr</code> en el 95% de los casos. Reserva <code>__attr</code> únicamente cuando estés diseñando una clase pensada para ser heredada por terceros y necesites garantizar que ninguna subclase sobrescriba por error tu atributo interno.</p>
      </div>

            <h2>2.4 Propiedades en caché y diseño evolutivo de interfaces</h2>
      <p>
        Cuando una propiedad derivada resulta costosa de calcular pero el objeto es inmutable o sus datos base rara vez cambian, el módulo estándar <code>functools</code> ofrece el decorador <code>@cached_property</code> (Python 3.8+). A diferencia de <code>@property</code> normal —que recalcula el valor en cada lectura—, <code>@cached_property</code> ejecuta el método una única vez en el primer acceso, guarda el resultado en el <code>__dict__</code> de la instancia y devuelve el valor almacenado en todas las lecturas posteriores en tiempo O(1).
      </p>
      <p>
        Asimismo, puedes definir <code>@nombre.deleter</code> para controlar qué sucede si alguien ejecuta <code>del obj.nombre</code>, por ejemplo limpiando una caché interna o liberando un recurso temporal. Esta progresión (atributo público simple → <code>@property</code> con validación → <code>@cached_property</code>) es la razón por la cual en Python casi nunca escribimos <em>getters</em> y <em>setters</em> manuales desde el día uno: el lenguaje nos permite empezar con código mínimo y añadir control exactamente cuando el dominio lo exige, sin romper a los usuarios existentes de nuestra clase.
      </p>
      <p>Piensa en <code>@property</code>, <code>@classmethod</code> y <code>@staticmethod</code> como tres herramientas de diseño de contratos: las propiedades protegen la consistencia interna de cada instancia, los métodos de clase ofrecen puertas de entrada alternativas y limpias para construir objetos desde formatos externos (texto ISO, JSON, diccionarios), y los métodos estáticos agrupan validaciones auxiliares junto a la clase que las necesita sin contaminar el espacio global del módulo.</p>
      <div class="exercise-mount" data-exercise-id="ej-e13-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e13-4"></div>
    `
  },
  {
    id: "m13-leccion-3",
    title: "Lección 3. Herencia avanzada y polimorfismo",
    isSub: false,
    html: `
      <h1>Módulo 13 · Lección 3: Herencia avanzada, MRO y polimorfismo</h1>
      <p>
        Cuando diseñas sistemas reales con varias clases que comparten comportamientos —por ejemplo distintos medios de pago, distintos formatos de exportación o distintos tipos de sensores— necesitas que el código principal pueda tratarlos de forma uniforme sin llenarse de condicionales <code>if isinstance(x, ...):</code>. Además, Python soporta <strong>herencia múltiple</strong>, una herramienta potente para combinar capacidades pequeñas (<em>mixins</em>) que puede volverse confusa si no entiendes exactamente en qué orden busca Python los métodos.
      </p>
      <p>
        En esta lección dominarás el <strong>polimorfismo mediante <em>duck typing</em></strong>, el algoritmo <strong>MRO (<em>Method Resolution Order</em>)</strong> que resuelve el famoso problema del diamante, y el criterio profesional para decidir cuándo heredar y cuándo usar composición.
      </p>

      <h2>3.1 Polimorfismo y <em>Duck Typing</em> en Python</h2>
      <p>
        El polimorfismo significa que distintas clases pueden responder al mismo mensaje (mismo nombre de método) cada una a su manera. En Python ni siquiera es obligatorio que dos clases hereden de un padre común para ser polimórficas: si un objeto implementa los métodos esperados, funciona. Este principio se llama <strong><em>duck typing</em></strong> ("si camina como pato y grazna como pato, para efectos del programa es un pato").
      </p>

      <div class="code-playground" data-filename="duck_typing.py">
        <textarea class="code-editor" spellcheck="false">class ExportadorCSV:
    def exportar(self, datos: list[str]) -> str:
        return ",".join(datos)

class ExportadorJSON:
    def exportar(self, datos: list[str]) -> str:
        return "[" + ", ".join(f'"{d}"' for d in datos) + "]"

def generar_reporte(exportador, datos: list[str]) -> None:
    # No preguntamos la clase del exportador; solo confiamos en .exportar()
    print(f"{type(exportador).__name__}: {exportador.exportar(datos)}")

items = ["Python", "Rust", "SQL"]
for exp in [ExportadorCSV(), ExportadorJSON()]:
    generar_reporte(exp, items)</textarea>
      </div>

      <p>
        Nota que <code>ExportadorCSV</code> y <code>ExportadorJSON</code> no comparten ninguna clase padre explícita, y sin embargo <code>generar_reporte</code> opera sobre ambos sin un solo <code>if</code>. Si mañana creas <code>ExportadorMarkdown</code> con un método <code>exportar(datos)</code>, funcionará inmediatamente sin modificar <code>generar_reporte</code> (principio Abierto/Cerrado de SOLID).
      </p>

      <h2>3.2 Herencia múltiple, <em>Mixins</em> y el algoritmo MRO (C3)</h2>
      <p>
        En herencia múltiple surge el <strong>problema del diamante</strong>: la clase <code>D</code> hereda de <code>B</code> y <code>C</code>, y ambas heredan a su vez de <code>A</code>. Si <code>D</code> llama a un método definido en <code>A</code> y sobrescrito en <code>B</code> y <code>C</code>, ¿en qué orden se ejecutan y cómo evitamos que <code>A</code> se ejecute dos veces? Python resuelve esto con el algoritmo de linealización <strong>C3</strong>, que calcula un orden único y determinista llamado <strong>MRO</strong>, inspeccionable con <code>Clase.mro()</code> o <code>Clase.__mro__</code>.
      </p>

      <div class="code-playground" data-filename="diamante_mro.py">
        <textarea class="code-editor" spellcheck="false">class A:
    def saludar(self):
        print("-> A")

class B(A):
    def saludar(self):
        print("-> B")
        super().saludar()

class C(A):
    def saludar(self):
        print("-> C")
        super().saludar()

class D(B, C):
    def saludar(self):
        print("-> D")
        super().saludar()

print("MRO de D:", [cls.__name__ for cls in D.mro()])
D().saludar()</textarea>
      </div>

      <p>
        Observa la salida con atención: <code>super()</code> dentro de <code>B</code> <strong>no llama a <code>A</code></strong>, sino al <em>siguiente en el MRO de la instancia actual</em>, que es <code>C</code>. Así, <code>D -> B -> C -> A</code> garantiza que <code>A.saludar()</code> se ejecute una única vez al final. Si alguna clase de la jerarquía no se puede linealizar de forma consistente (por ejemplo, violando el orden local de padres), Python rechaza crear la clase inmediatamente en tiempo de definición.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: jerarquía imposible para C3 MRO</span><span>Traceback</span></div>
        <pre><code>class X: pass
class Y(X): pass
class Z(X, Y): pass  # X aparece antes que Y, pero Y hereda de X
# TypeError: Cannot create a consistent method resolution order (MRO) for bases X, Y</code></pre>
      </div>

      <h2>3.3 Patrón <em>Mixin</em> y composición frente a herencia</h2>
      <p>
        El uso más saludable de la herencia múltiple en Python son los <strong><em>mixins</em></strong>: clases pequeñas sin estado propio que añaden una sola capacidad reutilizable (como <code>JsonMixin</code> para serializar a JSON o <code>LogMixin</code> para registrar eventos). Sin embargo, cuando una jerarquía supera dos o tres niveles, el acoplamiento crece rápido. La regla clásica de diseño es <strong>favorecer la composición ("tiene-un") sobre la herencia ("es-un")</strong> siempre que la relación no sea estrictamente taxonómica.
      </p>

      <div class="code-playground" data-filename="mixin_practico.py">
        <textarea class="code-editor" spellcheck="false">import json

class JsonMixin:
    def a_json(self) -> str:
        return json.dumps(self.__dict__, ensure_ascii=False)

class Usuario(JsonMixin):
    def __init__(self, nombre: str, rol: str):
        self.nombre = nombre
        self.rol = rol

u = Usuario("Nicolás", "estudiante")
print("Serializado vía Mixin:", u.a_json())</textarea>
      </div>

      <div class="callout">
        <div class="callout-title"><code>super()</code> significa "siguiente en el MRO", no "clase padre"</div>
        <p>En herencia simple coinciden, pero en herencia múltiple cooperativa <code>super()</code> delega en la siguiente clase de <code>type(self).__mro__</code>. Por eso nunca llames manualmente a <code>Padre.metodo(self)</code> si participas en jerarquías múltiples: romperías el encadenamiento cooperativo y podrías duplicar llamadas.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Señal de alarma: herencia de más de 3 niveles</div>
        <p>Si para entender qué hace un método tienes que saltar entre cuatro archivos de clases padre y abuela, tu diseño está sobre-heredado. Extrae los comportamientos variables en objetos colaboradores pasados al <code>__init__</code> (composición).</p>
      </div>

            <h2>3.4 Polimorfismo verificado con <code>typing.Protocol</code></h2>
      <p>
        El <em>duck typing</em> clásico es extraordinariamente flexible, pero tiene una debilidad en proyectos grandes: si un objeto olvida implementar el método <code>exportar()</code>, el <code>AttributeError</code> recién aparece en tiempo de ejecución cuando esa rama concreta se ejecuta. Para combinar la libertad del <em>duck typing</em> con la seguridad de la verificación estática, Python 3.8 introdujo <strong><code>typing.Protocol</code></strong> (subtipado estructural).
      </p>
      <p>
        Con un <code>Protocol</code> defines los métodos que una función espera recibir (por ejemplo <code>class Exportable(Protocol): def exportar(self, datos: list[str]) -> str: ...</code>) sin obligar a las clases concretas a heredar de él. Herramientas como <code>mypy</code> o <code>pyright</code> comprobarán automáticamente antes de ejecutar el programa que cualquier objeto pasado a <code>generar_reporte</code> cumple el contrato estructural, eliminando el dilema clásico entre rigidez de herencia y errores en tiempo de ejecución.
      </p>
      <p>Cuando revises código de librerías grandes como Django o SQLAlchemy, verás que combinan herencia cooperativa con <code>super()</code>, mixins pequeños y composición explícita. Inspeccionar <code>Clase.mro()</code> en el REPL ante cualquier duda te dará siempre la respuesta exacta y determinista de qué implementación se ejecutará en cada llamada, eliminando toda ambigüedad.</p>
      <p>Como ejercicio mental antes de crear una subclase, pregúntate siempre si una instancia de la clase hija puede sustituir en cualquier contexto a una de la clase padre sin sorprender al código cliente (principio de sustitución de Liskov). Si la respuesta es no, evita la herencia y usa composición: tu código será más modular, más fácil de probar y mucho menos frágil ante futuros cambios de requisitos.</p>
      <div id="m13-mro-viz" class="viz-card"></div>
      <div id="m13-mro-game" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e13-5"></div>
    `
  },
  {
    id: "m13-leccion-4",
    title: "Lección 4. Clases abstractas y dataclasses",
    isSub: false,
    html: `
      <h1>Módulo 13 · Lección 4: Clases abstractas (<code>ABC</code>) y <code>@dataclass</code></h1>
      <p>
        En equipos medianos y grandes aparecen dos necesidades opuestas pero igualmente frecuentes. Por un lado, cuando defines una interfaz base (como <code>PasarelaPago</code> o <code>Repositorio</code>), necesitas <strong>garantizar formalmente</strong> que nadie olvide implementar un método crítico en una subclase antes de que llegue a producción. Por otro lado, cuando modelas decenas de estructuras de datos (un <code>Pedido</code>, un <code>Punto3D</code>, una <code>Configuracion</code>), escribir a mano <code>__init__</code>, <code>__repr__</code> y <code>__eq__</code> en cada una genera cientos de líneas repetitivas propensas a errores tipográficos.
      </p>
      <p>
        La biblioteca estándar de Python resuelve ambos extremos con dos herramientas fundamentales: el módulo <strong><code>abc</code></strong> (<em>Abstract Base Classes</em>) para contratos formales, y el decorador <strong><code>@dataclass</code></strong> (Python 3.7+) para clases de datos limpias, expresivas y sin código repetitivo.
      </p>

      <h2>4.1 Contratos formales con <code>ABC</code> y <code>@abstractmethod</code></h2>
      <p>
        Una <strong>clase abstracta</strong> hereda de <code>abc.ABC</code> y marca con <code>@abstractmethod</code> los métodos que toda subclase concreta <em>debe</em> implementar obligatoriamente. Si alguien intenta instanciar la clase base directamente, o crea una subclase olvidando implementar alguno de los métodos abstractos, Python detiene el programa inmediatamente con <code>TypeError</code> al intentar instanciarla, detectando el fallo de contrato lo antes posible.
      </p>

      <div class="code-playground" data-filename="clases_abstractas.py">
        <textarea class="code-editor" spellcheck="false">from abc import ABC, abstractmethod
import math

class Figura(ABC):
    @abstractmethod
    def area(self) -> float:
        """Toda figura concreta debe saber calcular su área."""

    def describir(self) -> str:
        # Una clase abstracta SÍ puede incluir métodos concretos reutilizables
        return f"{type(self).__name__} con área = {self.area():.2f}"

class Circulo(Figura):
    def __init__(self, radio: float):
        self.radio = radio

    def area(self) -> float:
        return math.pi * self.radio ** 2

class Rectangulo(Figura):
    def __init__(self, ancho: float, alto: float):
        self.ancho = ancho
        self.alto = alto

    def area(self) -> float:
        return self.ancho * self.alto

for fig in [Circulo(3), Rectangulo(4, 5)]:
    print(fig.describir())</textarea>
      </div>

      <p>
        Observa cómo <code>Figura</code> combina lo mejor de ambos mundos: impone el contrato obligatorio <code>area()</code> y, al mismo tiempo, regala el método concreto <code>describir()</code> que funciona para cualquier figura futura. Si un desarrollador crea <code>class Triangulo(Figura): pass</code> e intenta ejecutar <code>Triangulo()</code>, Python lo bloquea al instante.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: instanciar subclase que omitió @abstractmethod</span><span>Traceback</span></div>
        <pre><code>class TrianguloIncompleto(Figura):
    pass

TrianguloIncompleto()
# TypeError: Can't instantiate abstract class TrianguloIncompleto without an implementation for abstract method 'area'</code></pre>
      </div>

      <h2>4.2 Clases de datos modernas con <code>@dataclass</code></h2>
      <p>
        El decorador <code>@dataclass</code> inspecciona las anotaciones de tipo de tu clase y genera automáticamente <code>__init__</code>, <code>__repr__</code> y <code>__eq__</code>. Además, ofrece opciones muy poderosas para código de producción:
      </p>
      <ul>
        <li><strong><code>frozen=True</code>:</strong> vuelve la instancia <strong>inmutable</strong> (lanzando <code>FrozenInstanceError</code> si intentas modificar un campo) y genera automáticamente <code>__hash__</code> para usarla en sets y diccionarios.</li>
        <li><strong><code>order=True</code>:</strong> genera los operadores <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code> comparando campo por campo en orden, permitiendo usar <code>sorted()</code> directamente.</li>
        <li><strong><code>field(default_factory=list)</code>:</strong> evita la trampa del valor por defecto mutable creando una lista o diccionario nuevo para cada instancia.</li>
        <li><strong><code>__post_init__(self)</code>:</strong> gancho que se ejecuta justo después del <code>__init__</code> generado, ideal para validaciones o campos derivados.</li>
      </ul>

      <div class="code-playground" data-filename="dataclass_completo.py">
        <textarea class="code-editor" spellcheck="false">from dataclasses import dataclass, field

@dataclass(order=True)
class Producto:
    precio: float
    nombre: str
    etiquetas: list[str] = field(default_factory=list)

    def __post_init__(self):
        if self.precio < 0:
            raise ValueError("El precio no puede ser negativo.")

p1 = Producto(45000, "Teclado", ["periférico"])
p2 = Producto(18000, "Mouse")
p2.etiquetas.append("inalámbrico")

print("Ordenados por precio:", sorted([p1, p2]))
print("Etiquetas independientes:", p1.etiquetas, "|", p2.etiquetas)</textarea>
      </div>

      <div class="code-playground" data-filename="dataclass_frozen.py">
        <textarea class="code-editor" spellcheck="false">from dataclasses import dataclass, FrozenInstanceError

@dataclass(frozen=True)
class Coordenada:
    lat: float
    lon: float

valparaiso = Coordenada(-33.0472, -71.6127)
visitadas = {valparaiso}  # Funciona en set porque frozen=True genera __hash__!
print("En set:", visitadas)

try:
    valparaiso.lat = 0.0
except FrozenInstanceError as e:
    print("Inmutabilidad protegida:", e)</textarea>
      </div>

      <div class="callout">
        <div class="callout-title">Trampa en <code>@dataclass</code>: listas mutables por defecto</div>
        <p>Si escribes <code>etiquetas: list[str] = []</code> dentro de un <code>@dataclass</code>, Python ni siquiera te deja cometer el error silencioso: lanza inmediatamente <code>ValueError: mutable default &lt;class 'list'&gt; for field etiquetas is not allowed: use default_factory</code>. Usa siempre <code>field(default_factory=list)</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>slots=True</code> en Python 3.10+</div>
        <p>Si vas a crear cientos de miles de instancias de un <code>@dataclass</code>, añadir <code>@dataclass(slots=True)</code> elimina el diccionario <code>__dict__</code> de cada objeto, reduciendo drásticamente el consumo de RAM y acelerando el acceso a atributos.</p>
      </div>

            <h2>4.3 Utilidades de <code>dataclasses</code>: <code>asdict()</code>, <code>replace()</code> y cuándo elegirlas</h2>
      <p>
        El módulo <code>dataclasses</code> no solo ahorra líneas de código en el constructor: incluye funciones auxiliares muy prácticas para trabajar con datos reales. Con <code>dataclasses.asdict(obj)</code> conviertes recursivamente una instancia (incluso si contiene otros dataclasses o listas anidadas) en un diccionario estándar de Python listo para serializar a JSON con <code>json.dumps()</code>. Por su parte, <code>dataclasses.replace(obj, campo=nuevo_valor)</code> fabrica una copia nueva con uno o varios campos modificados, patrón indispensable cuando trabajas con instancias inmutables (<code>frozen=True</code>) al estilo funcional.
      </p>
      <p>
        ¿Cuándo deberías elegir una clase normal, un <code>@dataclass</code> o una clase abstracta <code>ABC</code>? Usa <code>@dataclass</code> siempre que el propósito principal de la clase sea <strong>representar y transportar datos estructurados</strong> (registros, configuraciones, eventos, coordenadas, respuestas de API). Usa una clase tradicional cuando la clase encapsule principalmente <strong>comportamiento y recursos activos</strong> (conexiones, clientes HTTP, motores de juego). Y combina <code>ABC</code> cuando necesites definir un contrato formal que múltiples implementaciones intercambiables deban respetar sin excepciones.
      </p>
      <p>
        Ten en cuenta además que <code>@dataclass</code> es totalmente compatible con herencia y con <code>ABC</code>: puedes tener una jerarquía donde una clase abstracta define el contrato y varias subclases concretas usan <code>@dataclass(frozen=True)</code> para garantizar inmutabilidad, igualdad por valor y representación limpia al depurar. Dominar esta combinación te permite escribir arquitecturas modernas, breves y fáciles de mantener.
      </p>
      <p>Otro beneficio práctico de <code>@dataclass</code> es la legibilidad inmediata en revisiones de código y documentación: cualquier compañero que abra el archivo ve en las primeras cinco líneas exactamente qué campos existen, de qué tipo son y cuáles tienen valores por defecto, sin tener que leer treinta líneas de asignaciones <code>self.x = x</code> repetitivas. Y cuando el modelo de dominio exige reglas de integridad estrictas, <code>__post_init__</code> y <code>frozen=True</code> actúan como guardianes automáticos desde el momento de la instanciación, impidiendo que un objeto inválido circule por el resto de la aplicación.</p>
      <p>En resumen, combinar <code>ABC</code> para definir fronteras arquitectónicas claras con <code>@dataclass</code> para modelar mensajes, entidades y configuraciones inmutables es hoy el estándar de facto en Python moderno para construir sistemas limpios, seguros y altamente mantenibles.</p>
      <div class="exercise-mount" data-exercise-id="ej-e13-6"></div>
      <div class="exercise-mount" data-exercise-id="ej-e13-7"></div>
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
