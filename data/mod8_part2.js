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
        Cuando empiezas a modelar un dominio completo —por ejemplo vehículos, baterías, conductores y rutas—, colocar
        todas las clases en un único archivo termina generando un bloque gigante de cientos o miles de líneas donde es
        incómodo navegar. Además, si otro proyecto necesita reutilizar únicamente tu clase <code>Bateria</code>, no
        debería tener que copiar todo el archivo entero.
      </p>
      <p>
        Al igual que hiciste con las funciones en el Módulo 7, la práctica profesional consiste en organizar tus clases
        en <strong>módulos <code>.py</code></strong> temáticos e importarlas con claridad donde las necesites.
      </p>

      <h2>4.1 Importar una clase, múltiples clases o un módulo completo</h2>
      <p>
        Python permite importar exactamente una clase (<code>from coche import Coche</code>), varias clases separadas por
        coma (<code>from coche import Coche, CocheElectrico</code>), el módulo completo con espacio de nombres propio
        (<code>import coche</code>) o usar alias cortos con <code>as</code>. Prueba este editor multi-archivo con Pyodide:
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

      <p>
        En la línea 1 de <code>main.py</code>, Python lee <code>coche.py</code>, crea las definiciones de clase en
        memoria e introduce los nombres <code>Coche</code> y <code>CocheElectrico</code> en el ámbito actual del archivo.
        En las líneas 3 y 6 instanciamos ambas clases directamente sin prefijo alguno.
      </p>
      <p>
        Si en cambio hubieras escrito <code>import coche</code>, usarías <code>coche.Coche(...)</code> y
        <code>coche.CocheElectrico(...)</code>, lo cual deja explícito en cada línea de qué módulo proviene cada clase y
        evita colisiones si otro archivo define una clase homónima.
      </p>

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
            <td>Evita conflictos de nombres y deja claro el origen.</td>
          </tr>
          <tr>
            <td><code>from coche import CocheElectrico as CE</code></td>
            <td><code>CE(...)</code></td>
            <td>Abreviar nombres largos o evitar colisiones locales.</td>
          </tr>
          <tr>
            <td><code>from coche import *</code></td>
            <td><code>Coche(...)</code></td>
            <td><strong>Evitarla:</strong> oculta qué se importó y pisa nombres.</td>
          </tr>
        </tbody>
      </table>

      <h2>4.2 Importar un módulo dentro de otro y usar alias con <code>as</code></h2>
      <p>
        En proyectos medianos es habitual separar cada jerarquía en su propio archivo: por ejemplo <code>coche.py</code>
        contiene únicamente la clase base <code>Coche</code>, mientras que <code>electrico.py</code> importa a
        <code>Coche</code> para heredar de ella, y <code>main.py</code> importa desde ambos.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <div class="code-tabs">
            <button type="button" class="code-tab-btn" data-tab-file="base_coche.py">base_coche.py</button>
            <button type="button" class="code-tab-btn" data-tab-file="ev.py">ev.py</button>
            <button type="button" class="code-tab-btn is-active" data-tab-file="app.py">app.py</button>
          </div>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" data-file="base_coche.py" spellcheck="false">class Coche:
    def __init__(self, marca, modelo):
        self.marca = marca
        self.modelo = modelo</textarea>
        <textarea class="code-editor" data-file="ev.py" spellcheck="false">from base_coche import Coche

class AutoElectrico(Coche):
    def __init__(self, marca, modelo, kwh=60):
        super().__init__(marca, modelo)
        self.kwh = kwh</textarea>
        <textarea class="code-editor" data-file="app.py" spellcheck="false">from ev import AutoElectrico as EV

mi_auto = EV("tesla", "model 3", kwh=75)
print(mi_auto.marca.title(), mi_auto.modelo.title(), mi_auto.kwh)</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Observa la cadena de dependencias limpia en sentido único: <code>app.py</code> importa <code>AutoElectrico</code>
        con el alias <code>EV</code> desde <code>ev.py</code>, y <code>ev.py</code> a su vez importa <code>Coche</code>
        desde <code>base_coche.py</code>. Ningún módulo apunta hacia atrás.
      </p>
      <p>
        Si mañana añades un cuarto archivo para flotas de reparto que también necesite usar <code>Coche</code> o
        <code>AutoElectrico</code>, podrá importarlos sin duplicar una sola línea de lógica ni arrastrar código de
        prueba de <code>app.py</code>. Esta organización modular convierte proyectos grandes en piezas intercambiables y
        fáciles de mantener en equipo.
      </p>

      <h2>4.3 Por qué evitar importaciones circulares (<code>ImportError</code>)</h2>
      <p>
        Si <code>archivo_a.py</code> intenta importar una clase de <code>archivo_b.py</code> en la línea 1, y al mismo
        tiempo <code>archivo_b.py</code> intenta importar una clase de <code>archivo_a.py</code> antes de que termine de
        definirse, Python entra en un callejón sin salida llamado <strong>importación circular</strong>:
      </p>

      <div class="code-block"><pre><code># archivo_a.py: from archivo_b import ClaseB
# archivo_b.py: from archivo_a import ClaseA

# Traceback (most recent call last):
#   ...
# ImportError: cannot import name 'ClaseA' from partially initialized module 'archivo_a'
# (most likely due to a circular import)</code></pre></div>

      <p>
        La solución limpia es extraer la clase compartida a un tercer archivo común (<code>modelos_base.py</code>) del cual
        importen tanto A como B, manteniendo siempre un flujo de dependencias sin ciclos. Si dos módulos necesitan
        colaborar estrechamente sin formar ciclos, también puedes replantear si ambos pertenecen al mismo módulo.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">alias_modulo_clases.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">from collections import Counter as Contador

conteo = Contador(["python", "rust", "python"])
print("Frecuencias:", conteo)</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Los alias con <code>as</code> también son muy útiles para adaptar nombres de clases de la biblioteca estándar o de
        librerías externas cuando podrían colisionar con tus propias clases, o para traducir nombres en inglés cuando el
        resto de tu base de código está redactado en español. Además, usar un alias corto al importar un módulo completo
        (como <code>import datetime as dt</code>) mantiene tus líneas cortas dentro del límite de PEP 8.
      </p>

      <div class="callout">
        <div class="callout-title">Empieza simple antes de fragmentar archivos</div>
        <p>
          Cuando estés prototipando una idea nueva, mantén tus clases juntas en un solo archivo para iterar rápido;
          sepáralas en módulos independientes cuando el archivo supere unas 150–200 líneas, acumule múltiples dominios
          distintos o necesites reutilizar esas clases desde otros scripts del proyecto.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Evita <code>from modulo import *</code> también con clases</div>
        <p>
          Si dos módulos exportan una clase llamada <code>Usuario</code> o <code>Config</code>, usar <code>*</code>
          sobrescribirá la primera sin aviso y provocará bugs desconcertantes. Importa siempre de forma explícita los
          nombres que usas o usa el prefijo del módulo.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Nombra el archivo del módulo en <code>snake_case</code></div>
        <p>
          Aunque la clase se llame <code>CocheElectrico</code> en <code>PascalCase</code>, el archivo que la guarda debe
          llamarse <code>coche_electrico.py</code> en minúsculas según PEP 8 para evitar problemas de sensibilidad a
          mayúsculas entre Linux y Windows.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Protege código de prueba en módulos de clases con <code>__main__</code></div>
        <p>
          Si dejas instancias de prueba al final de <code>coche.py</code> sin envolverlas en
          <code>if __name__ == "__main__":</code>, se ejecutarán cada vez que <code>main.py</code> importe la clase,
          ensuciando la salida del programa principal.
        </p>
      </div>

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
        Cuando necesitas generar números aleatorios, calcular cuántos días faltan para una fecha límite, contar palabras
        repetidas en un texto o construir rutas de archivos multiplataforma, no tienes que reinventar la rueda ni instalar
        paquetes externos. Python adopta la filosofía de <strong>"baterías incluidas"</strong> (<em>batteries included</em>):
        junto al intérprete ya viene instalada la <strong>biblioteca estándar</strong>, decenas de módulos probados en
        producción, documentados y mantenidos activamente por el propio equipo central de Python.
      </p>
      <p>
        Dominar qué módulos existen en la biblioteca estándar ahorra horas de código manual propenso a errores y te da
        soluciones optimizadas en C para tareas cotidianas. Veamos cinco de los módulos más útiles en el día a día, desde
        generación de aleatoriedad y matemáticas hasta manejo de fechas reales, conteos rápidos y rutas de archivos
        portables entre sistemas operativos.
      </p>

      <h2>5.1 Aleatoriedad con <code>random</code> y matemáticas con <code>math</code></h2>
      <p>
        El módulo <code>random</code> permite simular dados, sorteos o mezclar mazos de cartas mediante
        <code>randint(a, b)</code> (ambos extremos incluidos), <code>choice(secuencia)</code> (elige un elemento al azar)
        y <code>shuffle(lista)</code> (mezcla la lista <em>in-place</em>). Por su parte, <code>math</code> aporta
        constantes matemáticas precisas como <code>pi</code> y funciones numéricas rápidas como <code>sqrt()</code>,
        <code>ceil()</code> y <code>floor()</code> implementadas directamente en C.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">random_y_math.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">from random import randint, choice, shuffle
import math

print("Dado (1-6):", randint(1, 6))
jugadores = ["charles", "martina", "michael", "florence"]
print("Turno inicial:", choice(jugadores))

cartas = ["A", "K", "Q", "J"]
shuffle(cartas)
print("Mazo barajado:", cartas)
print("Raíz de 50 redondeada arriba:", math.ceil(math.sqrt(50)))</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Fíjate en la línea 9: <code>shuffle(cartas)</code> modifica la lista original en su lugar y devuelve
        <code>None</code>, por lo que no debes escribir <code>cartas = shuffle(cartas)</code> (o perderás tu lista y
        guardarás <code>None</code>). En la línea 11 combinamos <code>math.sqrt(50)</code> con <code>math.ceil()</code>
        para obtener el entero superior inmediato sin implementar raíces ni redondeos manuales.
      </p>
      <p>
        De manera similar, <code>math.floor()</code> redondea hacia abajo y <code>math.pi</code> entrega la constante <code>π</code>
        con precisión de coma flotante doble, lista para cálculos geométricos o físicos en cuestión de segundos.
      </p>

      <h2>5.2 Fechas con <code>datetime</code>, conteos con <code>collections</code> y rutas con <code>pathlib</code></h2>
      <p>
        El módulo <code>datetime</code> ofrece <code>date</code>, <code>datetime</code> y <code>timedelta</code> para
        sumar días, formatear fechas o calcular diferencias entre fechas reales. El módulo <code>collections</code> incluye
        <code>Counter</code> (conteo automático de frecuencias) y <code>defaultdict</code> (diccionario que crea valores
        iniciales sin lanzar <code>KeyError</code>). Finalmente, <code>pathlib.Path</code> manipula rutas de archivos
        limpiamente en Windows, macOS y Linux usando el operador <code>/</code> en lugar de concatenar cadenas.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">datetime_collections_path.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">from datetime import date, timedelta
from collections import Counter, defaultdict
from pathlib import Path

hoy = date.today()
entrega = hoy + timedelta(days=14)
print(f"Hoy: {hoy} | Entrega (+14 días): {entrega}")

votos = ["python", "rust", "python", "go", "python", "rust"]
print("Ranking:", Counter(votos).most_common(2))

grupos = defaultdict(list)
grupos["backend"].append("api.py")
print("Grupos:", dict(grupos))

ruta = Path("datos") / "reportes" / "ventas.csv"
print("Ruta:", ruta, "| Extensión:", ruta.suffix)</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        En la línea 6, sumar un objeto <code>timedelta(days=14)</code> a <code>date.today()</code> maneja automáticamente
        cambios de mes y años bisiestos, algo terriblemente propenso a errores si intentaras sumar días manualmente. En la
        línea 10, <code>Counter(votos).most_common(2)</code> cuenta todos los elementos en tiempo lineal <code>O(n)</code> y entrega
        los dos más votados en una lista de tuplas <code>(elemento, frecuencia)</code>.
      </p>
      <p>
        En la línea 13, <code>defaultdict(list)</code> permite hacer <code>.append()</code> sin comprobar antes si
        <code>"backend"</code> existía en el diccionario. Por último, en la línea 16, <code>Path("datos") / "reportes" /
        "ventas.csv"</code> construye una ruta multiplataforma limpia y expone propiedades como <code>.suffix</code>
        (<code>".csv"</code>) o <code>.stem</code> (<code>"ventas"</code>) sin dividir cadenas a mano.
      </p>

      <h2>5.3 Error deliberado con la biblioteca estándar: <code>choice([])</code> sobre lista vacía</h2>
      <p>
        Incluso usando funciones probadas de la biblioteca estándar debes cuidar los casos borde, como pasar una secuencia
        vacía a <code>random.choice()</code>:
      </p>

      <div class="code-block"><pre><code>from random import choice
ganador = choice([])

# Traceback (most recent call last):
#   File "empty_choice.py", line 2, in &lt;module&gt;
#     ganador = choice([])
# IndexError: Cannot choose from an empty sequence</code></pre></div>

      <p>
        Valida siempre con <code>if participantes:</code> antes de invocar <code>choice(participantes)</code> para no
        derribar tu aplicación cuando llegue una colección vacía. De forma similar, <code>randint(10, 5)</code> donde el
        límite inferior supera al superior lanzará <code>ValueError: empty range for randrange()</code>, por lo que
        conviene validar cualquier rango dinámico recibido desde entrada de usuario.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">ordered_dict_y_safe_choice.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">from collections import OrderedDict
from random import choice

cola = OrderedDict([("a", 1), ("b", 2), ("c", 3)])
cola.move_to_end("a")
print("Tras move_to_end('a'):", list(cola.keys()))

candidatos = ["ana", "luis"]
print("Elegido:", choice(candidatos) if candidatos else "Sin candidatos")</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Aunque desde Python 3.7 todos los <code>dict</code> mantienen el orden de inserción, <code>OrderedDict</code> sigue
        aportando métodos especializados como <code>move_to_end()</code> y <code>popitem(last=False)</code>, ideales para
        implementar cachés LRU simples o colas ordenadas. Además, usar <code>OrderedDict</code> comunica explícitamente al
        lector que el orden relativo de las claves es parte crítica de la lógica del algoritmo.
      </p>

      <h3>Mini explorador de módulos estándar</h3>
      <p>
        Haz clic en cualquiera de estos 6 módulos para cargar y ejecutar un ejemplo real en Pyodide:
      </p>
      <div id="m8-stdlib-explorer" class="viz-card"></div>

      <div class="callout">
        <div class="callout-title">No uses <code>random</code> para contraseñas ni tokens de seguridad</div>
        <p>
          El módulo <code>random</code> usa un generador pseudoaleatorio predecible (<em>Mersenne Twister</em>) pensado
          para simulaciones, pruebas y juegos. Para contraseñas, llaves API o tokens de sesión seguros, usa siempre el
          módulo estándar <code>secrets</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>randint(1, 6)</code> incluye el 6, a diferencia de <code>range(1, 6)</code></div>
        <p>
          Ten presente esta diferencia histórica: <code>range(1, 6)</code> excluye el <code>6</code>, pero
          <code>random.randint(1, 6)</code> sí incluye ambos extremos (<code>1</code> y <code>6</code>). Si quieres un
          comportamiento tipo semi-intervalo como <code>range</code>, usa <code>random.randrange(1, 6)</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Prefiere <code>pathlib.Path</code> frente a concatenar rutas con <code>+</code></div>
        <p>
          Unir carpetas con <code>"datos/" + archivo</code> falla o complica portabilidad entre Windows (<code>\\</code>) y
          Linux/macOS (<code>/</code>). <code>Path("datos") / archivo</code> resuelve los separadores del sistema
          operativo automáticamente.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Explora antes de instalar paquetes externos</div>
        <p>
          La documentación oficial en <code>docs.python.org/es/3/library/</code> (y la guía clásica <em>PyMOTW</em>)
          lista módulos para JSON, CSV, expresiones regulares, hashing y pruebas unitarias que ya vienen incluidos sin
          usar <code>pip</code>.
        </p>
      </div>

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
      <p>
        Cuando diseñas una librería o un sistema con decenas de clases distribuidas en varios módulos, la consistencia
        visual deja de ser un detalle estético para convertirse en una herramienta de supervivencia. Un equipo necesita
        distinguir de un solo vistazo si un identificador es una clase, una instancia, un método o un módulo importado, y
        entender qué hace cada clase sin leer su implementación interna. Seguir un estilo uniforme también permite que las
        herramientas automáticas de formato y revisión trabajen sin fricción en todo el repositorio.
      </p>
      <p>
        En esta lección cerramos el Módulo 8 repasando las convenciones oficiales de <strong>PEP 8</strong> específicas
        para clases y diseño limpio de interfaces públicas.
      </p>

      <h2>6.1 <code>PascalCase</code> para clases vs. <code>snake_case</code> para instancias y módulos</h2>
      <p>
        PEP 8 establece una separación visual inequívoca: los nombres de clases usan <strong><code>PascalCase</code></strong>
        (también llamado <em>CapWords</em>: inicial de cada palabra en mayúscula y sin guiones bajos, como
        <code>CuentaBancaria</code> o <code>CocheElectrico</code>), mientras que instancias, métodos, variables y nombres
        de archivos de módulos usan <strong><code>snake_case</code></strong> (<code>mi_cuenta</code>,
        <code>cuenta_bancaria.py</code>).
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">pep8_clases.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" data-file="pep8_clases.py" spellcheck="false">from random import randint


class DadoLimpio:
    """Representa un dado de N caras siguiendo las convenciones PEP 8."""

    def __init__(self, caras=6):
        """Inicializa el dado con un número de caras por defecto de 6."""
        self.caras = caras

    def lanzar(self):
        """Devuelve un resultado aleatorio entre 1 y el total de caras."""
        return randint(1, self.caras)


mi_dado = DadoLimpio()
print("Tirada:", mi_dado.lanzar())</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Observa la arquitectura vertical del archivo: las importaciones van arriba; después dejamos <strong>dos líneas en
        blanco</strong> antes de <code>class DadoLimpio:</code>; dentro de la clase, tanto la clase como cada método
        llevan su docstring descriptivo explicando su contrato público, y entre <code>__init__</code> y
        <code>lanzar</code> dejamos exactamente <strong>una línea en blanco</strong> para separar sus cuerpos con
        claridad visual.
      </p>
      <p>
        Al final, tras cerrar la definición de la clase, volvemos a dejar dos líneas en blanco antes de instanciar
        <code>mi_dado = DadoLimpio()</code>. Nota además que en <code>caras=6</code> no hay espacios alrededor del
        <code>=</code> por tratarse de un parámetro con valor predeterminado, manteniendo así la firma compacta y
        fácil de distinguir frente a las asignaciones normales dentro del cuerpo.
      </p>

      <h2>6.2 Orden de importaciones y líneas en blanco entre clases</h2>
      <p>
        PEP 8 ordena los <code>import</code> en tres grupos separados por una línea en blanco: primero módulos de la
        <strong>biblioteca estándar</strong> (<code>random</code>, <code>datetime</code>), luego librerías de
        <strong>terceros</strong> instaladas con <code>pip</code>, y por último tus <strong>módulos propios</strong> del
        proyecto ordenados alfabéticamente.
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">multi_clases_pep8.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">from datetime import date


class Autor:
    """Modela al autor de un libro técnico."""

    def __init__(self, nombre):
        self.nombre = nombre


class Libro:
    """Modela un libro publicado con fecha de registro."""

    def __init__(self, titulo, autor):
        self.titulo = titulo
        self.autor = autor
        self.registrado = date.today()


libro = Libro("Python Práctico", Autor("Ada Lovelace"))
print(f"{libro.titulo} — {libro.autor.nombre} ({libro.registrado})")</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        Fíjate en las líneas 10–11: entre <code>class Autor:</code> y <code>class Libro:</code> hay dos líneas en blanco
        para delimitar con claridad dónde termina una clase y dónde empieza la siguiente. Dentro de cada clase, si
        añadieras un segundo método debajo de <code>__init__</code>, dejarías una sola línea en blanco entre ambos
        métodos.
      </p>
      <p>
        Respetar esta jerarquía de espaciado (2 líneas entre bloques de nivel superior, 1 línea entre métodos internos)
        ayuda al ojo humano a escanear archivos largos en segundos y coincide exactamente con lo que producen herramientas
        automáticas como <code>black</code> y <code>ruff</code>.
      </p>

      <h2>6.3 Anti-patrón de estilo vs. diseño limpio de interfaces</h2>
      <p>
        Compara el código ilegible de abajo con la versión limpia siguiente. Aunque Python ejecuta el anti-patrón sin
        errores de sintaxis, viola todas las convenciones de nombres, espaciado y encapsulación:
      </p>

      <div class="code-block"><pre><code># Anti-patrón: nombres en snake_case para clase, sin docstrings, todo pegado
class cuenta_bancaria:
  def __init__(self,t,s = 0):
    self.t=t
    self.s=s
  def depositar(self,m):
    self.s+=m</code></pre></div>

      <p>
        Ahora observa cómo una interfaz bien diseñada usa nombres completos, docstrings claros, validación en métodos y
        <code>self._saldo</code> con guion bajo inicial para indicar que es un atributo interno que conviene modificar solo
        mediante métodos:
      </p>

      <div class="code-playground">
        <div class="code-header">
          <span class="code-filename">cuenta_limpia.py</span>
          <div class="code-actions">
            <button type="button" class="code-btn copy-btn">Copiar</button>
            <button type="button" class="code-btn reset-btn">Restablecer</button>
            <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
          </div>
        </div>
        <textarea class="code-editor" spellcheck="false">class CuentaBancaria:
    """Gestiona depósitos y consultas de saldo de una cuenta."""

    def __init__(self, titular, saldo_inicial=0.0):
        """Inicializa la cuenta con el titular y un saldo no negativo."""
        self.titular = titular
        self._saldo = max(0.0, float(saldo_inicial))

    def depositar(self, monto):
        """Suma un monto positivo al saldo actual."""
        if monto > 0:
            self._saldo += monto

    def obtener_saldo(self):
        """Devuelve el saldo disponible actual."""
        return self._saldo


cuenta = CuentaBancaria("Elena", 100.0)
cuenta.depositar(50.0)
print(f"Saldo de {cuenta.titular}: \${cuenta.obtener_saldo():.2f}")</textarea>
        <pre class="code-output hidden"></pre>
      </div>

      <p>
        La convención de un guion bajo inicial (<code>self._saldo</code>) comunica a otros desarrolladores que ese
        atributo forma parte del estado interno y debe actualizarse a través de <code>depositar()</code>, preservando las
        reglas de negocio de la clase. De esta forma, si mañana necesitas registrar cada depósito en un historial o
        aplicar una comisión, solo modificas el método <code>depositar()</code> sin romper el código de quienes usan
        <code>CuentaBancaria</code>.
      </p>

      <h3>Mini juego: Código limpio vs. código sucio</h3>
      <p>
        Observa cada fragmento de código y decide si cumple con PEP 8 para clases o si tiene un error de estilo.
      </p>
      <div id="m8-pep8-game" class="viz-card"></div>

      <div class="callout">
        <div class="callout-title">Excepción en siglas dentro de <code>PascalCase</code></div>
        <p>
          PEP 8 recomienda mantener las siglas en mayúsculas dentro de nombres de clase: escribe
          <code>HTTPServer</code> o <code>JSONParser</code> en lugar de <code>Httpserver</code>, conservando la legibilidad
          de los acrónimos técnicos.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Un guion bajo (<code>_atributo</code>) significa "uso interno"</div>
        <p>
          En Python no existen atributos estrictamente privados como en Java o C++, pero prefijar con <code>_</code> indica
          por convención que ese detalle interno puede cambiar entre versiones y no debe tocarse desde código externo.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Evita el doble guion bajo (<code>__atributo</code>) salvo que necesites <em>name mangling</em></div>
        <p>
          Dos guiones bajos al inicio activan el renombramiento automático de atributos en herencia y suelen complicar la
          depuración y las pruebas unitarias; en el 95% de los casos basta un solo guion bajo <code>_saldo</code>.
        </p>
      </div>

      <div class="callout">
        <div class="callout-title">Ordena métodos: primero <code>__init__</code>, luego la interfaz pública</div>
        <p>
          Colocar <code>__init__</code> siempre al inicio de la clase permite ver de inmediato qué atributos posee cada
          instancia antes de leer sus métodos operativos, y agrupar los métodos auxiliares privados al final de la clase
          facilita la lectura de arriba hacia abajo.
        </p>
      </div>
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

      <h2>Hoja de trucos (Cheat Sheet)</h2>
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

      <h2>Quiz final del Módulo 8 (10 preguntas)</h2>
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
