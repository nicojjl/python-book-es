window.MOD15_DATA = [
  {
    id: "m15-leccion-1",
    title: "Lección 1. Entornos virtuales y paquetes",
    isSub: false,
    html: `
      <h1>Módulo 15 · Lección 1: Entornos virtuales, paquetes y estructura profesional</h1>
      <p>
        Imagina que hoy terminas un proyecto universitario usando <code>pandas 1.5</code> y dentro de tres meses inicias una aplicación web nueva que exige <code>pandas 2.2</code>. Si instalaste todas tus librerías directamente en el Python global del sistema operativo, actualizar <code>pandas</code> para el proyecto nuevo puede romper silenciosamente el proyecto anterior. Este choque clásico de versiones recibe en la industria el nombre de <strong>infierno de dependencias (<em>dependency hell</em>)</strong>.
      </p>
      <p>
        La solución estándar en Python es aislar completamente cada proyecto mediante un <strong>entorno virtual (<code>venv</code>)</strong>: una carpeta local que contiene su propio enlace al intérprete de Python y su propia carpeta privada de paquetes instalados. Así puedes tener diez proyectos en la misma computadora, cada uno con sus propias versiones exactas de librerías, sin interferir jamás entre sí ni con el sistema operativo.
      </p>

      <h2>1.1 Ciclo de vida de un entorno virtual con <code>venv</code> y <code>pip</code></h2>
      <p>
        Crear y usar un entorno virtual desde la terminal sigue siempre cuatro pasos sencillos y reproducibles. Primero ejecutas <code>python3 -m venv .venv</code> en la raíz de tu proyecto; esto crea la carpeta oculta <code>.venv/</code>. Segundo, lo activas (<code>source .venv/bin/activate</code> en Linux/macOS o <code>.venv\Scripts\activate</code> en Windows), momento en que tu terminal mostrará el prefijo <code>(.venv)</code>. Tercero, instalas dependencias con <code>pip install requests pytest</code>. Cuarto, congelas las versiones exactas para que cualquier compañero pueda replicar tu entorno con <code>pip freeze &gt; requirements.txt</code>.
      </p>

      <div class="code-playground" data-filename="verificar_entorno.py">
        <textarea class="code-editor" spellcheck="false">import sys

print("Versión de Python:", sys.version.split()[0])
print("Prefijo actual (sys.prefix):", sys.prefix)
print("Prefijo base (sys.base_prefix):", sys.base_prefix)
print("¿Corriendo dentro de un venv?:", sys.prefix != sys.base_prefix)</textarea>
      </div>

      <p>
        Observa cómo Python detecta si está corriendo dentro de un entorno virtual: compara <code>sys.prefix</code> con <code>sys.base_prefix</code>. En una instalación global ambos apuntan al mismo directorio; dentro de un <code>venv</code> activo, <code>sys.prefix</code> apunta a tu carpeta local <code>.venv</code>. Este chequeo rápido resulta muy útil cuando tu editor de código (como VS Code) ejecuta un script con el intérprete equivocado y ves un <code>ModuleNotFoundError</code> inesperado pese a haber instalado el paquete.
      </p>

      <h2>1.2 <code>requirements.txt</code> frente a <code>pyproject.toml</code></h2>
      <p>
        Durante años, <code>requirements.txt</code> fue la única forma habitual de listar dependencias. Hoy en Python moderno el estándar oficial (PEP 621) es <strong><code>pyproject.toml</code></strong>: un único archivo declarativo que reúne nombre del proyecto, versión, dependencias de producción, dependencias de desarrollo (como <code>pytest</code> y <code>ruff</code>) y configuración de herramientas. Mientras <code>pyproject.toml</code> declara qué necesita tu proyecto con rangos compatibles (por ejemplo <code>httpx&gt;=0.27</code>), un archivo lock o <code>requirements.txt</code> congela las versiones exactas para despliegues reproducibles.
      </p>

      <div class="code-playground" data-filename="inspeccion_paquete.py">
        <textarea class="code-editor" spellcheck="false">import tomllib

pyproject = """
[project]
name = "mi-herramienta"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = ["requests>=2.31", "rich>=13.7"]

[project.optional-dependencies]
dev = ["pytest>=8.0", "ruff>=0.4"]
"""

meta = tomllib.loads(pyproject)
print("Proyecto:", meta["project"]["name"], meta["project"]["version"])
print("Dependencias:", meta["project"]["dependencies"])
print("Solo desarrollo:", meta["project"]["optional-dependencies"]["dev"])</textarea>
      </div>

      <h2>1.3 Estructura profesional de un repositorio Python</h2>
      <p>
        Un proyecto serio evita mezclar todos los archivos sueltos en la raíz. La convención más limpia hoy es el <strong>diseño <code>src/</code></strong>: el código instalable vive en <code>src/mi_paquete/</code> (con su archivo <code>__init__.py</code>), las pruebas en <code>tests/</code>, la documentación en <code>README.md</code>, los metadatos en <code>pyproject.toml</code> y el archivo <code>.gitignore</code> excluye <code>.venv/</code> y <code>__pycache__/</code> para no subir gigabytes de binarios a GitHub.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: instalar sin activar el venv</span><span>Diagnóstico</span></div>
        <pre><code>$ pip install requests          # Instalado en Python global
$ .venv/bin/python app.py       # Ejecutado con el venv aislado
ModuleNotFoundError: No module named 'requests'
# Solución: usa siempre 'python -m pip install requests' con el venv activo.</code></pre>
      </div>

      <div class="callout">
        <div class="callout-title">Nunca subas <code>.venv/</code> a Git</div>
        <p>Un entorno virtual contiene miles de archivos específicos de tu sistema operativo y arquitectura. Agrega siempre <code>.venv/</code> a tu archivo <code>.gitignore</code> y sube únicamente <code>pyproject.toml</code> o <code>requirements.txt</code>.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Usa <code>python -m pip</code> en lugar de <code>pip</code> a secas</div>
        <p>Si tienes varias versiones de Python instaladas, el comando <code>pip</code> puede apuntar a una versión diferente a <code>python</code>. Ejecutar <code>python -m pip install ...</code> garantiza al 100% que instalas el paquete en el mismo intérprete que estás usando.</p>
      </div>

      <div id="m15-venv-term" class="viz-card"></div>
      <div id="m15-proj-tree" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e15-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-2"></div>
    `
  },
  {
    id: "m15-leccion-2",
    title: "Lección 2. Depuración (debugging)",
    isSub: false,
    html: `
      <h1>Módulo 15 · Lección 2: Depuración sistemática (<em>debugging</em>)</h1>
      <p>
        Todo programador —sin importar cuántos años de experiencia tenga— pasa una parte enorme de su jornada buscando por qué un programa no produce el resultado esperado. La diferencia entre un principiante frustrado y un desarrollador profesional no es que el profesional nunca cometa errores, sino que <strong>no adivina al azar</strong>: aplica un método científico para aislar la causa raíz en minutos.
      </p>
      <p>
        Depurar de forma sistemática consiste en cuatro pasos: <strong>reproducir</strong> el fallo con el caso más pequeño posible, <strong>formular una hipótesis</strong> sobre qué suposición tuya es falsa, <strong>observar el estado real</strong> de las variables en el punto de fallo (sin asumir nada), y <strong>verificar la corrección</strong> escribiendo una prueba que impida que el bug vuelva a aparecer.
      </p>

      <h2>2.1 Leer tracebacks de abajo hacia arriba y usar f-strings de depuración (<code>f"{x=}"</code>)</h2>
      <p>
        Cuando Python lanza un traceback de veinte líneas, el instinto inicial suele ser leer desde arriba y perderse en código interno de librerías. Haz exactamente lo contrario: lee <strong>la última línea primero</strong> (el tipo y mensaje exacto del error), luego sube hasta la primera línea que pertenece a <em>tu propio código</em>. Si necesitas inspección rápida en un script pequeño, Python 3.8+ ofrece la sintaxis <code>f"{variable=}"</code>, que imprime automáticamente el nombre de la expresión, el signo <code>=</code> y su <code>repr()</code> (mostrando comillas en strings para detectar espacios ocultos al instante).
      </p>

      <div class="code-playground" data-filename="debug_fstrings.py">
        <textarea class="code-editor" spellcheck="false">def promedio_positivos(datos: list[int]) -> float:
    filtrados = [x for x in datos if x > 0]
    print(f"[DEBUG] {datos=} -> {filtrados=}")
    if not filtrados:
        return 0.0
    return sum(filtrados) / len(filtrados)

print("Caso normal:", promedio_positivos([10, -5, 20, 0]))
print("Caso borde: ", promedio_positivos([-3, -1, 0]))</textarea>
      </div>

      <p>
        Fíjate en lo revelador que es <code>f"{datos=}"</code>: si un bug ocurre porque un número llegó como texto <code>"10"</code> en vez de entero <code>10</code>, un <code>print(x)</code> normal muestra <code>10</code> en ambos casos y te engaña, mientras que <code>f"{x=}"</code> imprime <code>x='10'</code> con comillas, delatando el problema de tipo en un segundo.
      </p>

      <h2>2.2 Depuración interactiva con <code>breakpoint()</code> y <code>pdb</code></h2>
      <p>
        Cuando un bug ocurre dentro de un bucle de cien vueltas o involucra varios módulos, llenar el archivo de <code>print()</code> resulta lento. Python incluye el depurador interactivo <strong><code>pdb</code></strong>: basta escribir <code>breakpoint()</code> en la línea sospechosa (o poner un punto rojo en tu IDE) para pausar la ejecución y recorrer el código paso a paso inspeccionando cualquier variable en vivo:
      </p>
      <ul>
        <li><code>n</code> (<em>next</em>): ejecuta la línea actual y avanza a la siguiente sin entrar en funciones.</li>
        <li><code>s</code> (<em>step</em>): entra dentro de la función llamada en la línea actual.</li>
        <li><code>c</code> (<em>continue</em>): reanuda hasta el siguiente punto de interrupción.</li>
        <li><code>p expr</code>: evalúa e imprime cualquier expresión Python en el estado actual.</li>
        <li><code>l</code> (<em>list</em>) y <code>w</code> (<em>where</em>): muestran el código circundante y la pila de llamadas completa.</li>
      </ul>

      <h2>2.3 Aserciones (<code>assert</code>) para detectar estados imposibles</h2>
      <p>
        La sentencia <code>assert condicion, "mensaje"</code> verifica invariantes internas durante el desarrollo: condiciones que <em>deberían ser siempre verdaderas</em> si tu algoritmo es correcto. Si fallan, lanzan inmediatamente <code>AssertionError</code> exactamente en el origen del bug en vez de dejar que un dato corrupto viaje silenciosamente por cinco funciones más.
      </p>

      <div class="code-playground" data-filename="debug_assert_bug.py">
        <textarea class="code-editor" spellcheck="false">def aplicar_descuento(precio: float, porcentaje: float) -> float:
    assert precio >= 0, f"Precio inválido: {precio}"
    assert 0 <= porcentaje <= 100, f"Porcentaje fuera de rango: {porcentaje}"
    final = precio * (1 - porcentaje / 100)
    assert 0 <= final <= precio, "Invariante rota: el precio final superó el original"
    return round(final, 2)

print("Con 20% desc.:", aplicar_descuento(10000, 20))</textarea>
      </div>

      <div class="code-block">
        <div class="code-block-header"><span>Error deliberado: bug silencioso off-by-one en un bucle</span><span>Diagnóstico</span></div>
        <pre><code># Bug clásico: range(len(nums) - 1) omite el último elemento sin lanzar excepción
def buscar_maximo_roto(nums):
    mayor = nums[0]
    for i in range(1, len(nums) - 1):  # ❌ falta el último índice
        if nums[i] > mayor:
            mayor = nums[i]
    return mayor
# buscar_maximo_roto([3, 8, 99]) devuelve 8 en vez de 99.</code></pre>
      </div>

      <div class="callout">
        <div class="callout-title">Nunca uses <code>assert</code> para validar entradas de usuarios o seguridad</div>
        <p>Si alguien ejecuta Python con la bandera de optimización <code>python -O app.py</code>, el intérprete <strong>elimina por completo</strong> todas las sentencias <code>assert</code>. Usa <code>if ...: raise ValueError(...)</code> para validar entradas reales y reserva <code>assert</code> para invariantes internas y pruebas.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Técnica del "Patito de Goma" y búsqueda binaria de bugs</div>
        <p>Explicar tu código en voz alta línea por línea suele revelar contradicciones entre lo que <em>crees</em> que hace y lo que <em>realmente</em> escribiste. Si un archivo largo falla, divide el flujo por la mitad con una comprobación en el punto medio para descartar el 50% del código en cada paso.</p>
      </div>

      <div id="m15-visual-debugger" class="viz-card"></div>
      <div id="m15-bug-detective" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e15-3"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-4"></div>
    `
  },
  {
    id: "m15-leccion-3",
    title: "Lección 3. Anotaciones de tipos (type hints)",
    isSub: false,
    html: `
      <h1>Módulo 15 · Lección 3: Anotaciones de tipos (<em>type hints</em>) en Python moderno</h1>
      <p>
        El tipado dinámico de Python es fantástico para prototipar rápido, pero cuando un repositorio supera los diez archivos aparece una fricción real: al leer <code>def procesar(usuario, datos):</code> no sabes si <code>usuario</code> es un ID entero, un diccionario o una instancia de <code>Usuario</code>, ni si la función puede devolver <code>None</code>. A menudo un error de tipo queda escondido en una rama poco frecuente y explota semanas después en producción.
      </p>
      <p>
        Las <strong>anotaciones de tipos (<em>type hints</em>)</strong> resuelven este problema sin quitarle a Python su flexibilidad. Te permiten declarar el contrato exacto de variables, parámetros y valores de retorno, habilitando autocompletado inteligente en tu IDE y detección temprana de errores mediante verificadores estáticos como <strong><code>mypy</code></strong> o <strong><code>pyright</code></strong> antes de ejecutar una sola línea de código.
      </p>

      <h2>3.1 Sintaxis moderna (Python 3.10+): genéricos nativos y operador <code>|</code></h2>
      <p>
        En versiones antiguas de Python había que importar <code>List</code>, <code>Dict</code>, <code>Optional</code> y <code>Union</code> desde <code>typing</code>. Desde Python 3.9 y 3.10+, la sintaxis moderna es mucho más limpia: usas directamente los tipos incorporados parametrizados (<code>list[int]</code>, <code>dict[str, float]</code>, <code>tuple[int, int]</code>) y la barra vertical <code>|</code> para uniones y valores opcionales (<code>str | None</code> en lugar de <code>Optional[str]</code>).
      </p>

      <div class="code-playground" data-filename="type_hints_modernos.py">
        <textarea class="code-editor" spellcheck="false">def buscar_nota(registro: dict[str, float], alumno: str) -> float | None:
    """Devuelve la nota del alumno o None si no está registrado."""
    return registro.get(alumno)

def resumen_curso(notas: list[float]) -> tuple[float, float]:
    return min(notas), max(notas)

curso: dict[str, float] = {"Ana": 6.5, "Luis": 5.8}
print("Nota de Ana:", buscar_nota(curso, "Ana"))
print("Nota de Zoe:", buscar_nota(curso, "Zoe"))
print("Rango:", resumen_curso(list(curso.values())))</textarea>
      </div>

      <p>
        Observa cómo leer la firma <code>def buscar_nota(registro: dict[str, float], alumno: str) -&gt; float | None:</code> basta para saber todo sobre la función sin leer su implementación: recibe un diccionario de nombres a notas decimales y advierte explícitamente que puede devolver <code>None</code>, obligando a quien la llame a comprobar <code>if nota is not None:</code>.
      </p>

      <h2>3.2 Tipos avanzados del módulo <code>typing</code>: <code>Callable</code>, <code>Literal</code> y <code>TypedDict</code></h2>
      <p>
        Cuando los tipos básicos no bastan, el módulo <code>typing</code> ofrece piezas de precisión: <code>Callable[[int, int], int]</code> describe una función que recibe dos enteros y devuelve un entero; <code>Literal["lenta", "media", "rapida"]</code> restringe un parámetro a un conjunto cerrado de valores válidos; y <code>TypedDict</code> documenta las claves y tipos exactos de un diccionario JSON.
      </p>

      <div class="code-playground" data-filename="typing_avanzado.py">
        <textarea class="code-editor" spellcheck="false">from typing import Callable, Literal, TypedDict

class ConfigEnvio(TypedDict):
    destino: str
    prioridad: Literal["normal", "express"]
    peso_kg: float

def aplicar_tarifa(cfg: ConfigEnvio, formula: Callable[[float], float]) -> float:
    base = formula(cfg["peso_kg"])
    return base * 1.5 if cfg["prioridad"] == "express" else base

envio: ConfigEnvio = {"destino": "Valparaíso", "prioridad": "express", "peso_kg": 2.4}
print("Tarifa final:", aplicar_tarifa(envio, lambda kg: kg * 1000))</textarea>
      </div>

      <h2>3.3 Lo que Python NO hace en tiempo de ejecución</h2>
      <p>
        Un punto fundamental que debes tener clarísimo: <strong>CPython ignora las anotaciones de tipo al ejecutar el programa</strong> (solo las guarda como metadatos en <code>__annotations__</code>). Si declaras <code>x: int = "hola"</code>, Python lo ejecutará sin quejarse —la comprobación real la hacen herramientas estáticas como <code>mypy</code> en tu editor o en GitHub Actions, o librerías de validación en tiempo de ejecución como <strong>Pydantic</strong> (muy usada en FastAPI).
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Salida típica de mypy detectando un bug antes de ejecutar</span><span>Verificación estática</span></div>
        <pre><code>$ mypy app.py
app.py:12: error: Item "None" of "float | None" has no attribute "is_integer" [union-attr]
Found 1 error in 1 file (checked 1 source file)</code></pre>
      </div>

      <div class="callout">
        <div class="callout-title">No anotes lo obvio en variables locales</div>
        <p>Anota siempre las <strong>fronteras públicas</strong> (parámetros y retornos de funciones, atributos de clases y estructuras complejas). En variables locales evidentes como <code>contador = 0</code>, el verificador infiere <code>int</code> automáticamente sin ruido visual.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Prefiere <code>Sequence</code> o <code>Iterable</code> en parámetros</div>
        <p>Si tu función solo recorre elementos sin mutar la colección, anotar el parámetro como <code>Iterable[int]</code> (desde <code>collections.abc</code>) permite pasar listas, tuplas, sets o generadores indistintamente.</p>
      </div>

      <div id="m15-type-checker" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e15-5"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-6"></div>
    `
  },
  {
    id: "m15-leccion-4",
    title: "Lección 4. pytest, el estándar actual",
    isSub: false,
    html: `
      <h1>Módulo 15 · Lección 4: <code>pytest</code>, el estándar profesional de pruebas</h1>
      <p>
        En el Módulo 10 aprendiste <code>unittest</code>, que viene integrado en la biblioteca estándar y te dio las bases sólidas del testing. Sin embargo, al trabajar en proyectos reales de Python notarás rápidamente que la inmensa mayoría de empresas y librerías abiertas (desde Django y FastAPI hasta NumPy y scikit-learn) utilizan <strong><code>pytest</code></strong>. ¿Por qué? Porque elimina casi toda la ceremonia repetitiva: no necesitas heredar de <code>TestCase</code> ni memorizar treinta métodos <code>self.assertEqual</code>, <code>self.assertIn</code> o <code>self.assertGreater</code>.
      </p>
      <p>
        En <code>pytest</code>, las pruebas son simplemente funciones <code>def test_...():</code> que usan el <code>assert</code> nativo de Python. Cuando una aserción falla, <code>pytest</code> reescribe internamente el AST de la expresión para mostrarte un reporte ultra detallado con los valores exactos de cada subexpresión involucrada.
      </p>

      <h2>4.1 Simplicidad de <code>assert</code> y verificación de excepciones con <code>pytest.raises</code></h2>
      <p>
        Para que <code>pytest</code> descubra automáticamente tus pruebas al ejecutar <code>pytest</code> en la terminal, basta con seguir dos convenciones: archivos nombrados <code>test_*.py</code> y funciones nombradas <code>test_*()</code>. Para comprobar que una función lanza una excepción esperada ante un dato inválido, se usa el administrador de contexto <code>with pytest.raises(ValueError, match="negativo"):</code>, que verifica tanto el tipo de error como un patrón en su mensaje.
      </p>

      <div class="code-playground" data-filename="estilo_pytest.py">
        <textarea class="code-editor" spellcheck="false">def calcular_imc(peso_kg: float, altura_m: float) -> float:
    if peso_kg <= 0 or altura_m <= 0:
        raise ValueError("Peso y altura deben ser mayores que cero.")
    return round(peso_kg / (altura_m ** 2), 2)

# Pruebas al estilo directo de pytest (usando assert nativo)
def test_imc_normal():
    assert calcular_imc(70, 1.75) == 22.86

def test_imc_invalido():
    try:
        calcular_imc(-10, 1.75)
        assert False, "Debió lanzar ValueError"
    except ValueError as e:
        assert "mayores que cero" in str(e)

test_imc_normal()
test_imc_invalido()
print("Todas las pruebas estilo pytest pasaron ✅")</textarea>
      </div>

      <h2>4.2 Pruebas parametrizadas con <code>@pytest.mark.parametrize</code></h2>
      <p>
        Uno de los superpoderes de <code>pytest</code> es <code>@pytest.mark.parametrize</code>. En vez de escribir seis funciones casi idénticas para probar seis entradas distintas —o meter un bucle <code>for</code> dentro de un test (que se detiene en el primer fallo y oculta los demás)—, parametrizar genera automáticamente un caso de prueba independiente por cada tupla de entrada/salida esperada.
      </p>

      <div class="code-playground" data-filename="parametrizado_demo.py">
        <textarea class="code-editor" spellcheck="false">def es_palindromo(texto: str) -> bool:
    limpio = "".join(c.lower() for c in texto if c.isalnum())
    return limpio == limpio[::-1]

# En pytest real esto va decorado con @pytest.mark.parametrize("entrada,esperado", casos)
casos = [
    ("radar", True),
    ("Anita lava la tina", True),
    ("Python", False),
    ("", True),
]

for entrada, esperado in casos:
    resultado = es_palindromo(entrada)
    assert resultado == esperado, f"Falló con {entrada!r}: esperado {esperado}, obtenido {resultado}"
print(f"{len(casos)}/{len(casos)} casos parametrizados pasaron ✅")</textarea>
      </div>

      <h2>4.3 <em>Fixtures</em>: preparación limpia y reutilizable</h2>
      <p>
        En lugar del método único <code>setUp()</code> de <code>unittest</code>, <code>pytest</code> introduce <strong><em>fixtures</em></strong>: funciones decoradas con <code>@pytest.fixture</code> que crean datos de prueba, usuarios simulados o archivos temporales (<code>tmp_path</code> viene incluido gratis en <code>pytest</code>) y se inyectan automáticamente solo en los tests que las declaran como parámetro. Si una <em>fixture</em> usa <code>yield</code>, el código posterior al <code>yield</code> actúa como limpieza automática al terminar cada prueba.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Ejemplo real de fixture + parametrize en un proyecto local</span><span>test_tienda.py</span></div>
        <pre><code>import pytest

@pytest.fixture
def carrito_base():
    return [{"item": "Libro", "precio": 15000}]

@pytest.mark.parametrize("descuento,esperado", [(0, 15000), (10, 13500), (50, 7500)])
def test_total_con_descuento(carrito_base, descuento, esperado):
    total = sum(p["precio"] for p in carrito_base) * (1 - descuento / 100)
    assert total == esperado</code></pre>
      </div>

      <div class="callout">
        <div class="callout-title">Cobertura de pruebas (<code>pytest-cov</code>)</div>
        <p>Ejecutar <code>pytest --cov=src</code> te muestra qué porcentaje de líneas y ramas de tu código fueron ejecutadas durante las pruebas. Apunta a cubrir bien la lógica de negocio y los casos borde, no a perseguir un 100% artificial probando getters triviales.</p>
      </div>

      <div class="callout">
        <div class="callout-title">Aislamiento total: pruebas deterministas</div>
        <p>Una prueba jamás debe depender de internet en vivo, de la hora exacta del reloj ni de que otra prueba haya corrido antes. Usa <code>tmp_path</code> para archivos temporales y <code>monkeypatch</code> para simular variables de entorno o respuestas externas.</p>
      </div>

      <div id="m15-pytest-demo" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e15-7"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-8"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-9"></div>
    `
  },
  {
    id: "m15-leccion-5",
    title: "Lección 5. Git y GitHub (con simulador)",
    isSub: false,
    html: `
      <h1>Módulo 15 · Lección 5: Control de versiones profesional con Git y GitHub</h1>
      <p>
        Si alguna vez guardaste copias de un proyecto llamadas <code>trabajo_final.py</code>, <code>trabajo_final_v2.py</code> y <code>trabajo_final_ahora_si.py</code>, ya sabes lo fácil que es perder horas de esfuerzo o romper algo que ayer funcionaba sin saber qué línea cambiaste. En el desarrollo profesional, <strong>Git</strong> es la máquina del tiempo distribuida que registra cada cambio significativo de tu proyecto, te permite experimentar sin miedo en ramas aisladas y facilita colaborar con otras personas sobre el mismo código.
      </p>
      <p>
        Conviene distinguir dos conceptos que suelen confundirse al principio: <strong>Git</strong> es la herramienta local instalada en tu computadora que gestiona el historial de instantáneas (<em>commits</em>); <strong>GitHub</strong> es la plataforma en la nube donde alojas tus repositorios remotos, revisas cambios mediante <em>Pull Requests</em>, automatizas pruebas con GitHub Actions y publicas sitios estáticos con GitHub Pages (exactamente como este libro).
      </p>

      <h2>5.1 Las tres áreas de Git: Working Directory, Staging y Repositorio</h2>
      <p>
        Para dominar Git sin memorizar comandos a ciegas, entiende sus tres zonas internas:
      </p>
      <ul>
        <li><strong>Directorio de trabajo (<em>Working Directory</em>):</strong> tus archivos actuales en el disco mientras editas.</li>
        <li><strong>Área de preparación (<em>Staging Area / Index</em>):</strong> la bandeja donde eliges exactamente qué cambios formarán parte del próximo commit mediante <code>git add archivo.py</code>.</li>
        <li><strong>Repositorio local (<em>.git</em>):</strong> el historial permanente de instantáneas inmutables creadas con <code>git commit -m "mensaje"</code>.</li>
      </ul>

      <div class="code-playground" data-filename="convencion_commits.py">
        <textarea class="code-editor" spellcheck="false">commits = [
    ("feat", "agregar verificador AST para funciones"),
    ("fix", "corregir regex multilínea en ej-5-8"),
    ("docs", "actualizar guía de instalación en README"),
    ("refactor", "separar widgets en js/widgets_pro.js"),
]

for tipo, desc in commits:
    print(f"{tipo}: {desc}")</textarea>
      </div>

      <p>
        Usar prefijos claros (<em>Conventional Commits</em> como <code>feat:</code>, <code>fix:</code>, <code>refactor:</code>, <code>docs:</code>) convierte tu <code>git log --oneline</code> en una bitácora legible donde cualquier persona —incluido tu yo futuro dentro de seis meses— entiende de un vistazo por qué se hizo cada cambio.
      </p>

      <h2>5.2 Ramas (<em>branches</em>), fusión (<em>merge</em>) y Pull Requests</h2>
      <p>
        La regla de oro en equipos profesionales es mantener la rama principal <code>main</code> siempre estable y funcional. Cada vez que vas a construir una funcionalidad nueva o corregir un bug, creas una rama aislada (<code>git switch -c feat/modulo-nuevo</code>), trabajas y haces tus commits ahí con total libertad, y cuando todo pasa las pruebas, integras la rama en <code>main</code> mediante un <code>git merge</code> o un <strong>Pull Request</strong> en GitHub para revisión de código.
      </p>

      <div class="code-block">
        <div class="code-block-header"><span>Flujo diario esencial en terminal</span><span>Git CLI</span></div>
        <pre><code>git status                       # Ver qué archivos cambiaron
git diff                         # Revisar línea por línea antes de confirmar
git add archivo.py               # Pasar cambios al área de preparación (staging)
git commit -m "feat: nueva ruta" # Guardar instantánea en el historial local
git push origin main             # Subir commits al repositorio remoto en GitHub</code></pre>
      </div>

      <h2>5.3 El archivo <code>.gitignore</code> y cómo evitar accidentes frecuentes</h2>
      <p>
        Antes de tu primer commit en cualquier proyecto Python, crea un archivo <code>.gitignore</code> que excluya entornos virtuales (<code>.venv/</code>), archivos compilados (<code>__pycache__/</code>, <code>*.pyc</code>), archivos de credenciales (<code>.env</code>) y configuraciones privadas de tu IDE. Si por error subes una clave secreta o API key a un repositorio público en GitHub, borrar el archivo en un commit posterior <strong>no la elimina del historial</strong>: debes revocar y rotar esa clave de inmediato.
      </p>

      <div class="callout">
        <div class="callout-title">Commits pequeños y atómicos</div>
        <p>Evita acumular tres días de cambios en un único commit gigante llamado <code>"cambios varios"</code>. Haz commits pequeños que resuelvan una sola idea lógica: si algo se rompe después, podrás revertir exactamente ese cambio con <code>git revert</code> sin perder el resto de tu trabajo.</p>
      </div>

      <div class="callout">
        <div class="callout-title"><code>git pull</code> antes de empezar a trabajar</div>
        <p>Si trabajas desde dos computadores o con compañeros, acostúmbrate a correr <code>git pull</code> al abrir el proyecto para traer los últimos commits remotos y minimizar conflictos de fusión.</p>
      </div>

      <div id="m15-git-sim" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-e15-10"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-11"></div>
      <div class="exercise-mount" data-exercise-id="ej-e15-12"></div>
    `
  },
  {
    id: "m15-resumen",
    title: "Resumen del Módulo 15",
    isSub: true,
    html: `
      <h1>Resumen del Módulo 15: Herramientas del Desarrollador</h1>
      <h2>Insignias del Módulo 15</h2>
      <div id="m15-badges-grid" class="badge-grid">
        <div class="mod-badge" data-badge-id="m15-b1"><div class="mod-badge-title">🌱 Ambientalista</div><div class="mod-badge-desc">Lección 1 o E15.1–E15.2.</div></div>
        <div class="mod-badge" data-badge-id="m15-b2"><div class="mod-badge-title">🐛 Depurador</div><div class="mod-badge-desc">Lección 2 o E15.3–E15.4.</div></div>
        <div class="mod-badge" data-badge-id="m15-b3"><div class="mod-badge-title">🏷️ Tipado</div><div class="mod-badge-desc">Lección 3 o E15.5–E15.6.</div></div>
        <div class="mod-badge" data-badge-id="m15-b4"><div class="mod-badge-title">🧪 Probador pro</div><div class="mod-badge-desc">Lección 4 o E15.7–E15.9.</div></div>
        <div class="mod-badge" data-badge-id="m15-b5"><div class="mod-badge-title">🌿 Versionador</div><div class="mod-badge-desc">Lección 5 o E15.10–E15.12.</div></div>
      </div>
      <h2>Hoja de trucos</h2>
      <div class="demo-controls">
        <button type="button" id="m15-cheatsheet-download" class="code-btn">⬇ Descargar hoja de trucos (.txt)</button>
        <button type="button" id="m15-cheatsheet-print" class="code-btn">🖨️ Imprimir / Guardar PDF</button>
      </div>
      <h2>Quiz final del Módulo 15 (10 preguntas)</h2>
      <div id="mod15-quiz" class="quiz-container">
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">1. ¿Para qué sirve <code>python -m venv .venv</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q1" value="a" /> Borrar paquetes.</label><label class="quiz-option"><input type="radio" name="m15q1" value="b" /> Crear un entorno virtual aislado por proyecto.</label><label class="quiz-option"><input type="radio" name="m15q1" value="c" /> Iniciar Git.</label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">2. ¿Qué comando exporta las versiones exactas instaladas?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q2" value="a" /> <code>pip freeze</code></label><label class="quiz-option"><input type="radio" name="m15q2" value="b" /> <code>pip show</code></label><label class="quiz-option"><input type="radio" name="m15q2" value="c" /> <code>pip init</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">3. ¿En qué dirección se lee un traceback de Python?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q3" value="a" /> Solo la primera línea.</label><label class="quiz-option"><input type="radio" name="m15q3" value="b" /> Alfabéticamente.</label><label class="quiz-option"><input type="radio" name="m15q3" value="c" /> De abajo hacia arriba.</label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">4. En <code>pdb</code>, ¿qué comando entra dentro de una llamada a función?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q4" value="a" /> <code>n</code></label><label class="quiz-option"><input type="radio" name="m15q4" value="b" /> <code>s</code></label><label class="quiz-option"><input type="radio" name="m15q4" value="c" /> <code>c</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">5. ¿Python exige los type hints en tiempo de ejecución?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q5" value="a" /> No, los verifican herramientas estáticas como mypy o tu IDE.</label><label class="quiz-option"><input type="radio" name="m15q5" value="b" /> Sí, lanza TypeError automáticamente.</label><label class="quiz-option"><input type="radio" name="m15q5" value="c" /> Solo en listas.</label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">6. ¿Cómo se anota un parámetro entero que también puede ser <code>None</code> en Python 3.10+?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q6" value="a" /> <code>int &amp; None</code></label><label class="quiz-option"><input type="radio" name="m15q6" value="b" /> <code>Maybe[int]</code></label><label class="quiz-option"><input type="radio" name="m15q6" value="c" /> <code>int | None</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">7. En <code>pytest</code>, ¿qué reemplaza al método <code>setUp()</code> de <code>unittest</code>?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q7" value="a" /> <code>@pytest.init</code></label><label class="quiz-option"><input type="radio" name="m15q7" value="b" /> <code>@pytest.fixture</code></label><label class="quiz-option"><input type="radio" name="m15q7" value="c" /> <code>TestCase</code></label></div></div>
        <div class="quiz-question" data-answer="a"><div class="quiz-question-title">8. ¿Qué decorador de <code>pytest</code> ejecuta un test con múltiples entradas distintas?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q8" value="a" /> <code>@pytest.mark.parametrize</code></label><label class="quiz-option"><input type="radio" name="m15q8" value="b" /> <code>@pytest.loop</code></label><label class="quiz-option"><input type="radio" name="m15q8" value="c" /> <code>@pytest.repeat</code></label></div></div>
        <div class="quiz-question" data-answer="c"><div class="quiz-question-title">9. ¿Qué comando pasa archivos al área de preparación (staging) en Git?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q9" value="a" /> <code>git commit</code></label><label class="quiz-option"><input type="radio" name="m15q9" value="b" /> <code>git push</code></label><label class="quiz-option"><input type="radio" name="m15q9" value="c" /> <code>git add</code></label></div></div>
        <div class="quiz-question" data-answer="b"><div class="quiz-question-title">10. ¿Qué carpeta NO debes subir nunca a GitHub?</div><div class="quiz-options"><label class="quiz-option"><input type="radio" name="m15q10" value="a" /> <code>src/</code></label><label class="quiz-option"><input type="radio" name="m15q10" value="b" /> <code>.venv/</code></label><label class="quiz-option"><input type="radio" name="m15q10" value="c" /> <code>tests/</code></label></div></div>
        <div class="quiz-footer"><button type="button" class="complete-btn quiz-submit-btn">Comprobar puntuación</button><span class="quiz-result"></span></div>
      </div>
    `
  }
];
