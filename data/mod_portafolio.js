window.MOD_PORTAFOLIO_DATA = [
  {
    id: "mportafolio-guia",
    title: "Proyecto Final de Portafolio: Integración Profesional en Python",
    isSub: false,
    v: 2,
    html: `<h1>Proyecto Final de Portafolio: Integración Profesional en Python</h1>
<section class="lesson-meta" aria-label="Metadatos de la lección">
  <div class="lesson-meta-row">
    <span class="lesson-meta-pill">⏱ Tiempo estimado: 90 min</span>
    <span class="lesson-meta-pill">📌 Prerrequisito: <a href="#m18-proyecto-minibanco-v6">Módulo 18</a> y al menos una ruta opcional (<a href="#mweb-leccion-1">Web</a>, <a href="#mdatos-leccion-1">Datos</a>, <a href="#mauto-leccion-1">Automatización</a> o <a href="#mdb-leccion-1">Bases de datos</a>)</span>
  </div>
  <div class="lesson-meta-objectives">
    <strong>Al terminar este proyecto podrás:</strong>
    <ul>
      <li>Planificar un proyecto integrador descomponiéndolo en hitos verificables, identificando riesgos y definiendo criterios de aceptación.</li>
      <li>Estructurar un repositorio profesional local con <code>pyproject.toml</code>, carpeta de pruebas <code>tests/</code> y <code>README.md</code>.</li>
      <li>Superar el arnés automático de la Opción A (Gestor de Feria Agrícola) y autoevaluar tu código con la rúbrica de 8 criterios.</li>
    </ul>
  </div>
</section>
<p>Escribir ejercicios aislados de veinte líneas te enseña la sintaxis, pero construir una aplicación completa desde cero exige algo distinto: <strong>planificar antes de programar</strong>, separar responsabilidades en módulos, manejar errores sin perder datos y demostrar con pruebas automatizadas que cada requisito funciona. En este proyecto final elegirás una de las tres opciones documentadas en <code>docs/PORTAFOLIO.md</code> y validarás la opción oficial directamente aquí en el navegador.</p>
<h2>1. Guía de planificación: descomponer, listar riesgos y entregar por hitos</h2>
<p>Antes de abrir el editor, divide el problema en tres capas claras: <strong>ingesta/limpieza</strong> (leer datos externos sin confiar en ellos), <strong>núcleo de negocio</strong> (reglas exactas con <code>Decimal</code> e invariantes protegidas) e <strong>interfaz</strong> (API pura <code>manejar</code>, CLI <code>argparse</code> o reporte). Anota los riesgos principales desde el día uno —por ejemplo, celdas vacías en CSV, stock insuficiente en ventas simultáneas o duplicados— y define entregas cortas por hitos: Hito 1 (esqueleto + pruebas base), Hito 2 (reglas de negocio + errores), Hito 3 (reporte + documentación).</p>
<p>La opción oficial evaluable automáticamente en este entorno es el <strong>Gestor de Feria Agrícola con API pura y Reporte Estadístico</strong> (Opción A), que combina OOP, validación de JSON/CSV, <code>Decimal</code>, <code>statistics</code> y enrutamiento HTTP sin red.</p>
<details class="predict-box">
  <summary>🔮 Predice antes de ejecutar</summary>
  <p>Si un cliente envía <code>POST /ventas</code> pidiendo 10 unidades de un producto que solo tiene 4 en stock, ¿qué código HTTP debe responder la API y qué valor debe conservar el stock?</p>
</details>
<div class="code-playground" data-filename="portafolio_arquitectura_feria.py">
  <textarea class="code-editor" spellcheck="false">from decimal import Decimal
import json

class RepoFeria:
    def __init__(self):
        self.productos = {}
        self.ventas = []

    def agregar(self, pid, nombre, categoria, precio_str, stock):
        self.productos[pid] = {
            "id": pid, "nombre": nombre, "categoria": categoria,
            "precio": Decimal(precio_str), "stock": stock,
        }

repo = RepoFeria()
repo.agregar("F-01", "Miel de ulmo", "Dulces", "4800.00", 5)
print("Producto registrado:", repo.productos["F-01"])</textarea>
</div>
<div class="callout callout-tip">
  <strong>Qué NO verifica el navegador:</strong> el juez automático comprueba la correctitud funcional y las reglas AST de la Opción A, pero <em>no</em> puede evaluar tu estilo de código, la claridad de tu <code>README.md</code> ni tus decisiones escritas; usa la <strong>rúbrica de 8 criterios</strong> de <code>docs/PORTAFOLIO.md</code> para autoevaluar esos aspectos.
</div>
<h2>2. Plantilla de repositorio local (para copiar a tu computador)</h2>
<p>Cuando lleves tu proyecto de portafolio a tu computador con Python 3.12, organiza el código en un paquete instalable limpio en lugar de archivos sueltos en el escritorio. Esta estructura estándar facilita ejecutar <code>pytest</code> o <code>python -m unittest</code> desde la raíz sin errores de importación:</p>
<pre><code>mi-portafolio-feria/
├── pyproject.toml
├── README.md
├── src/
│   └── feria/
│       ├── __init__.py
│       ├── dominio.py
│       └── api.py
└── tests/
    └── test_feria.py</code></pre>
<p>En el playground siguiente puedes revisar un ejemplo mínimo de <code>pyproject.toml</code> válido en Python estándar (parseable con <code>tomllib</code>) junto con la validación básica del esqueleto del proyecto.</p>
<div class="code-playground" data-filename="portafolio_pyproject_demo.py">
  <textarea class="code-editor" spellcheck="false">import tomllib

pyproject_txt = """
[project]
name = "gestor-feria"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = []
"""

cfg = tomllib.loads(pyproject_txt)
print("Proyecto:", cfg["project"]["name"], "| Deps:", cfg["project"]["dependencies"])</textarea>
</div>
<h2>3. Trampas reales al integrar un proyecto completo</h2>
<p>Al pasar de ejercicios sueltos a un proyecto multipieza, dos errores frecuentes rompen las entregas justo antes de terminar: importar módulos con rutas equivocadas o escribir pruebas vacías que siempre pasan.</p>
<div class="callout callout-trap">
  <strong>Trampa 1 — Importar un módulo inexistente o sin configurar <code>src/</code>:</strong> en Python 3.12, intentar importar un paquete no instalado o mal ubicado lanza <code>ModuleNotFoundError: No module named 'feria_inexistente'</code>.
</div>
<div class="callout callout-trap">
  <strong>Trampa 2 — Escribir pruebas de relleno o silenciar fallos con <code>except: pass</code>:</strong> una prueba sin aserciones reales o un bloque que oculta excepciones da falsa sensación de seguridad y hace que los errores de negocio pasen inadvertidos a producción.
</div>
<div class="code-playground" data-filename="trampas_integracion_portafolio.py">
  <textarea class="code-editor" spellcheck="false">try:
    __import__("feria_inexistente")
except ModuleNotFoundError as err:
    print("Error real ModuleNotFoundError:", type(err).__name__, "->", err)

try:
    assert 4 == 5, "Stock inconsistente"
except AssertionError as err:
    print("Error real AssertionError en prueba:", err)</textarea>
</div>
<p>Cuando implementes tu proyecto en un entorno local, acompaña siempre tu código con una batería de pruebas independiente en <code>tests/</code> que cubra tanto el camino feliz como los rechazos <code>400</code>, <code>404</code>, <code>409</code> y <code>422</code>. De este modo, cada vez que refactorices una función o agregues un nuevo campo al catálogo, sabrás en segundos que ninguna invariante de negocio se rompió.</p>
<p>Recuerda además que el proyecto final busca integrar criterios de ingeniería reales: nombres claros en español, funciones cortas y testables, manejo explícito de errores sin silencios ocultos y decisiones técnicas justificadas por escrito.</p>
<div class="callout callout-info">
  <strong>Lista de verificación antes de entregar tu portafolio:</strong><br>
  ☐ El proyecto corre de principio a fin sin dependencias externas ni secretos en el código.<br>
  ☐ Todas las pruebas de aceptación (éxito, errores 400/404/409/422 y bordes) pasan de forma determinista.<br>
  ☐ El <code>README.md</code> explica instalación, comandos de prueba y decisiones de diseño justificadas.<br>
  ☐ Autoevaluaste tu entrega con los 8 criterios × 4 niveles de la rúbrica en <code>docs/PORTAFOLIO.md</code>.
</div>
<section class="quiz-container" aria-label="Comprueba lo aprendido">
<h2>Comprueba lo aprendido</h2>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">1. ¿Por qué conviene validar el contrato de errores (400, 404, 409, 422) en un arnés de aceptación separado de la implementación?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Un arnés de aceptación prueba el contrato externo de punta a punta."><input type="radio" name="mportafolioqq1" value="a" /> Para verificar objetivamente que la API respeta cada regla de negocio sin depender de detalles internos.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el arnés prueba tus funciones reales."><input type="radio" name="mportafolioqq1" value="b" /> Para evitar escribir funciones en Python.</label>
  <label class="quiz-option" data-feedback="Incorrecto: la exactitud monetaria sigue siendo obligatoria."><input type="radio" name="mportafolioqq1" value="c" /> Para eliminar la necesidad de usar <code>Decimal</code>.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">2. Repaso M15: ¿qué ventaja ofrece incluir un archivo <code>pyproject.toml</code> en la raíz de tu repositorio local?</p>
  <label class="quiz-option" data-feedback="¡Correcto! Es el estándar moderno de empaquetado en Python."><input type="radio" name="mportafolioqq2" value="a" /> Estandariza metadatos, versión mínima de Python y dependencias declaradas del proyecto.</label>
  <label class="quiz-option" data-feedback="Incorrecto: es un archivo de configuración estándar."><input type="radio" name="mportafolioqq2" value="b" /> Convierte automáticamente Python en C++.</label>
  <label class="quiz-option" data-feedback="Incorrecto: complementa a Git."><input type="radio" name="mportafolioqq2" value="c" /> Reemplaza al control de versiones Git.</label>
  <div class="quiz-feedback"></div>
</div>
<div class="quiz-question" data-answer="a">
  <p class="quiz-prompt">3. ¿Qué parte de tu proyecto de portafolio NO puede calificar automáticamente el juez del navegador?</p>
  <label class="quiz-option" data-feedback="¡Exacto! Esos criterios se autoevalúan con la rúbrica de docs/PORTAFOLIO.md."><input type="radio" name="mportafolioqq3" value="a" /> El estilo de código, la claridad del <code>README.md</code> y la justificación de tus decisiones de diseño.</label>
  <label class="quiz-option" data-feedback="Incorrecto: eso sí se verifica automáticamente en el arnés."><input type="radio" name="mportafolioqq3" value="b" /> Si una venta con stock insuficiente devuelve 409 sin descontar stock.</label>
  <label class="quiz-option" data-feedback="Incorrecto: el analizador AST verifica esas reglas."><input type="radio" name="mportafolioqq3" value="c" /> Si usaste <code>Decimal</code> o <code>csv.DictReader</code> en vez de <code>split(',')</code>.</label>
  <div class="quiz-feedback"></div>
</div>
</section>
<div class="callout callout-note">
  <strong>Resumen en 5 líneas:</strong> (1) Planifica por capas y hitos antes de escribir código. (2) Estructura tu repo local con <code>pyproject.toml</code>, <code>src/</code>, <code>tests/</code> y <code>README.md</code>. (3) Protege siempre las invariantes de negocio ante errores antes de mutar estado. (4) El arnés automático valida correctitud funcional y reglas AST de la Opción A. (5) Completa la autoevaluación con la rúbrica de 8 criterios.<br>
  <strong>Qué sigue:</strong> resuelve los tres ejercicios integradores abajo (el tercero ejecuta el arnés completo de 6 pruebas de aceptación) y luego pon a prueba tus conocimientos en la sección de Evaluación.
</div>
<h2>Práctica integradora del portafolio (Opción A oficial)</h2>
<div class="exercise-mount" data-exercise-id="ej-mportafolio-1"></div>
<div class="exercise-mount" data-exercise-id="ej-mportafolio-2"></div>
<div class="exercise-mount" data-exercise-id="ej-mportafolio-3"></div>
`
  },
];
