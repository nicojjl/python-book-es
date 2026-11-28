/**
 * Estructura base del libro.
 * Aquí iremos agregando los capítulos y subcapítulos definitivos.
 */
window.BOOK_CHAPTERS = [
  {
    id: "portada",
    title: "Portada",
    isSub: false,
    html: `
      <h1>Libro de Python</h1>
      <p>
        Esta es la vista base del frontend con tipografía estilo LaTeX (<em>Computer Modern Serif</em>),
        diseñada para ofrecer una lectura limpia y cómoda.
      </p>
      <p>
        Más adelante definiremos aquí el contenido real, la estructura de capítulos y los ejercicios
        del libro.
      </p>

      <div class="callout">
        <div class="callout-title">Vista previa de nota destacada</div>
        <p>
          Este bloque sirve para resaltar consejos, advertencias o aclaraciones importantes dentro de
          cualquier sección del libro.
        </p>
      </div>

      <h2>Prueba de bloque interactivo</h2>
      <p>
        Los bloques de código permiten editar el código directamente y ejecutarlo en el navegador.
      </p>

      <div class="code-playground" data-filename="ejemplo.py">
        <textarea class="code-editor" spellcheck="false">mensaje = "Hola desde el frontend"
print(mensaje)</textarea>
      </div>

      <h2>Vista previa de tabla</h2>
      <table>
        <thead>
          <tr>
            <th>Elemento</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Diseño y tipografía LaTeX</td>
            <td>Configurado</td>
          </tr>
          <tr>
            <td>Contenido del libro</td>
            <td>Pendiente por definir</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    id: "seccion-1",
    title: "1. Sección de ejemplo",
    isSub: false,
    html: `
      <h1>1. Sección de ejemplo</h1>
      <p>
        Página de ejemplo para verificar el índice lateral, la navegación entre páginas y el
        contador de progreso.
      </p>
    `
  },
  {
    id: "seccion-1-1",
    title: "1.1. Subsección de ejemplo",
    isSub: true,
    html: `
      <h1>1.1. Subsección de ejemplo</h1>
      <p>
        Ejemplo de subsección indentada en la barra lateral izquierda.
      </p>
    `
  }
];
