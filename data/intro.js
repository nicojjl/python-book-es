/**
 * Portada del libro: Bienvenida, cómo usarlo y hoja de ruta.
 */
window.BOOK_INTRO = [
  {
    id: "portada",
    title: "Bienvenida y Hoja de Ruta",
    isSub: false,
    moduleId: "intro",
    moduleTitle: "Introducción",
    html: `
      <h1>El Lenguaje de Programación Python</h1>
      <p>
        Bienvenido a este libro interactivo en español para aprender <strong>Python 3</strong> desde cero
        con explicaciones claras, tipografía técnica estilo LaTeX y práctica inmediata sin instalar nada
        en tu computadora.
      </p>

      <h2>Cómo aprovechar este libro</h2>
      <ul>
        <li><strong>Bloques editables con Python 3 real:</strong> cada ejemplo de código corre directamente en tu navegador gracias a Pyodide. Modifica valores, prueba variantes y pulsa <code>▶ Ejecutar</code>.</li>
        <li><strong>Juez automático anti-trampa:</strong> todos los ejercicios verifican tanto los casos de prueba (<code>stdout</code> / <code>input()</code>) como la estructura real de tu código mediante análisis AST.</li>
        <li><strong>Respuestas estándar ocultas:</strong> si te quedas atascado, despliega <em>Ver respuesta estándar</em> dentro del recuadro del ejercicio para comparar o cargarla en el editor.</li>
        <li><strong>Temporizador Pomodoro:</strong> usa el reloj del topbar para estudiar en bloques de enfoque y descanso sin perder el ritmo.</li>
        <li><strong>Atajos de teclado:</strong> usa <code>←</code> y <code>→</code> para cambiar de sección, <code>S</code> o <code>/</code> para abrir el buscador y <code>Esc</code> para cerrar menús desplegables.</li>
      </ul>

      <h2>Hoja de ruta del libro</h2>
      <table>
        <thead>
          <tr>
            <th>Módulo</th>
            <th>Contenido</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Módulo 1</strong></td>
            <td>Fundamentos de Python: ejecución, variables, strings, números, comentarios y El Zen de Python.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 2</strong></td>
            <td>Listas: índices positivos/negativos, modificación, ordenamiento, <code>IndexError</code> y hoja de trucos.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 3</strong></td>
            <td>Trabajar con listas: bucles <code>for</code>, <code>range()</code>, slicing, tuplas y estilo PEP 8.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 4</strong></td>
            <td>Condicionales <code>if</code>, operadores lógicos, <code>in</code>/<code>not in</code> y estilo PEP 8.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 5</strong></td>
            <td>Diccionarios: pares clave-valor, <code>get()</code>, recorridos, conjuntos y anidamiento.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 6</strong></td>
            <td>Entrada de usuario (<code>input()</code>), bucles <code>while</code>, banderas, <code>break</code>/<code>continue</code> y protección de bucles infinitos.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 7</strong></td>
            <td>Funciones: <code>def</code>, parámetros/argumentos, <code>return</code>, listas, <code>*args</code>/<code>**kwargs</code>, módulos y estilo PEP 8.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 8</strong></td>
            <td>Clases: <code>class</code>, <code>__init__</code>, <code>self</code>, herencia, composición, módulos de clases, biblioteca estándar y estilo PEP 8.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 9</strong></td>
            <td>Archivos y Excepciones: lectura/escritura en sistema virtual, rutas, <code>try/except/else</code>, <code>pass</code> y persistencia con JSON.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 10</strong></td>
            <td>Probar tu código: pruebas unitarias con <code>unittest</code>, <code>assert*</code>, <code>setUp()</code>, casos límite y fundamentos de TDD.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 11 (Extra)</strong></td>
            <td>Python Pythónico: <code>enumerate</code>, <code>zip</code>, comprensiones, <code>set</code>, <code>any/all</code>, desempaquetado y <code>match/case</code>.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 12 (Extra)</strong></td>
            <td>Funciones Avanzadas: <code>lambda</code>, LEGB, closures, decoradores, generadores (<code>yield</code>) y recursividad.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 13 (Extra)</strong></td>
            <td>POO Avanzada: métodos dunder, <code>@property</code>, <code>@classmethod</code>, herencia múltiple/MRO, <code>ABC</code> y <code>@dataclass</code>.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 14 (Extra)</strong></td>
            <td>Errores, Recursos y Datos: excepciones personalizadas, <code>finally</code>, context managers, <code>logging</code>, <code>pathlib</code>, <code>csv</code>, <code>json</code> y <code>datetime</code>.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 15 (Profesional)</strong></td>
            <td>Herramientas del Desarrollador: <code>venv</code>, <code>pip</code>, depurador visual, <em>type hints</em>, <code>pytest</code> y simulador Git.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 16 (Profesional)</strong></td>
            <td>Algoritmos y Estructuras de Datos: Big-O, pilas, colas, listas enlazadas, árboles, grafos, animaciones y banco de entrevistas.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 17 (Profesional)</strong></td>
            <td>Regex y Texto: formato avanzado, Unicode, módulo <code>re</code>, probador de regex y analizador de texto.</td>
            <td>✅ Disponible</td>
          </tr>
          <tr>
            <td><strong>Módulo 18 (Experto)</strong></td>
            <td>Concurrencia y Rendimiento: GIL, simulación de hilos/procesos, <code>asyncio</code> real, <code>cProfile</code> y <code>tracemalloc</code>.</td>
            <td>✅ Disponible</td>
          </tr>
        </tbody>
      </table>
    `
  }
];
