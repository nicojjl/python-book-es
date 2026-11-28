/**
 * Módulo 10 (Parte 1): Probar tu código — Lección 1.
 */
window.MOD10_PART1 = [
  {
    id: "m10-leccion-1",
    title: "Lección 1. Probar una función",
    isSub: true,
    html: `
      <h1>Módulo 10 · Probar tu código</h1>
      <h2>Lección 1: Probar una función</h2>
      <p>
        Cuando escribes una función o una clase, también quieres estar seguro de que funciona correctamente ante cualquier entrada.
        En lugar de probar todo a mano cada vez que cambias una línea, puedes automatizar las comprobaciones con el módulo <code>unittest</code> de la biblioteca estándar de Python.
      </p>

      <div class="note-box">
        <strong>Importante (cómo ejecutar <code>unittest</code> en este navegador):</strong>
        Como aquí no hay una terminal tradicional, al final de tus archivos de prueba usamos
        <code>unittest.main(argv=[''], exit=False)</code>.
        Esto le dice a Python que ejecute todas las pruebas dentro de Pyodide sin intentar cerrar el proceso.
      </div>

      <h3>1.1 Pruebas unitarias y casos de prueba</h3>
      <ul>
        <li><strong>Prueba unitaria (<em>unit test</em>):</strong> verifica que <strong>una parte concreta</strong> de tu código (por ejemplo, una función con una entrada específica) se comporta como esperas.</li>
        <li><strong>Caso de prueba (<em>test case</em>):</strong> es una colección de pruebas unitarias que verifican juntas un módulo o componente.</li>
        <li><strong>Analogía:</strong> es como el control de calidad de una fábrica, o revisar que los frenos del coche funcionen antes de salir a la carretera. Te da confianza para mejorar tu código sin miedo a romper lo que ya funcionaba.</li>
      </ul>

      <h3>1.2 Una prueba que pasa</h3>
      <p>
        Observa este editor con dos pestañas: <code>nombre_apellido.py</code> define la función y <code>test_nombre_apellido.py</code> hereda de <code>unittest.TestCase</code>.
        Todo método cuyo nombre empiece por <code>test_</code> se ejecutará automáticamente:
      </p>

      <div class="code-playground" data-unittest="true">
        <textarea class="code-editor" data-file="nombre_apellido.py" spellcheck="false">def obtener_nombre_formateado(nombre, apellido):
    """Genera un nombre completo formateado."""
    nombre_completo = f"{nombre} {apellido}"
    return nombre_completo.title()</textarea>
        <textarea class="code-editor" data-file="test_nombre_apellido.py" data-main="true" spellcheck="false">import unittest
from nombre_apellido import obtener_nombre_formateado


class NombresTestCase(unittest.TestCase):
    """Pruebas para 'nombre_apellido.py'."""

    def test_nombre_apellido(self):
        formateado = obtener_nombre_formateado("janis", "joplin")
        self.assertEqual(formateado, "Janis Joplin")


unittest.main(argv=[""], exit=False)</textarea>
      </div>

      <p>
        En la salida verás un punto verde <code>.</code> por cada prueba superada, seguido de <code>Ran 1 test</code> y <code>OK</code>.
      </p>

      <h3>1.3 Una prueba que falla (<code>F</code> vs <code>E</code>) y 1.4 Responder a un fallo</h3>
      <p>
        Si modificas la función a <code>def obtener_nombre_formateado(nombre, segundo_nombre, apellido):</code> sin hacerlo opcional, la prueba anterior lanzará <code>E</code> (Error: <code>TypeError: missing 1 required positional argument</code>).
      </p>
      <ul>
        <li><strong><code>F</code> (Failure / Fallo):</strong> el código terminó de ejecutarse, pero el valor devuelto no coincidió con el esperado en <code>assertEqual()</code>.</li>
        <li><strong><code>E</code> (Error):</strong> el código se rompió con una excepción antes de poder evaluar la aserción.</li>
        <li><strong>Regla de oro:</strong> cuando una prueba que representa un requisito válido falla, <strong>no cambies la prueba para que pase; arregla el código</strong>. En nuestro ejemplo, hacemos opcional <code>segundo_nombre=""</code>.</li>
      </ul>

      <h3>1.5 Agregar pruebas nuevas</h3>
      <p>
        Cada vez que añades una capacidad nueva (como soportar un segundo nombre), agregas un nuevo método <code>test_nombre_apellido_segundo_nombre(self)</code>. Las pruebas se acumulan y protegen tu programa en el futuro.
      </p>

      <h3>Demo interactiva: Semáforo de pruebas</h3>
      <p>
        Edita la función <code>obtener_nombre_formateado</code> y observa en vivo qué pruebas pasan en verde y cuáles fallan en rojo.
      </p>
      <div id="m10-traffic-light" class="viz-card"></div>

      <h3>Juego: ¿Pasa, falla (F) o da error (E)?</h3>
      <div id="m10-pass-fail-game" class="viz-card"></div>

      <div class="exercise-mount" data-exercise-id="ej-11-1"></div>
      <div class="exercise-mount" data-exercise-id="ej-11-2"></div>
    `
  }
];
