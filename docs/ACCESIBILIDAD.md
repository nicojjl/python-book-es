# Accesibilidad en *LibroInteractivo* (WCAG 2.2 AA)

Este documento describe la arquitectura de accesibilidad implementada en `python-book-es`, los atajos de teclado disponibles, los patrones ARIA utilizados en los widgets interactivos y la lista de verificación manual para lectores de pantalla.

---

## 1. Estructura global y navegación por teclado

- **Enlace de salto (`Skip link`):** Primer elemento enfocable de la página (`Saltar al contenido` → `#contenido`).
- **Landmarks:**
  - `<aside class="sidebar">` con `<nav aria-label="Índice de cursos">` en listas semánticas `<ul>`/`<li>` y `aria-current="page"` en la lección activa.
  - `<footer class="sidebar-footer">` para el estado del entorno y acciones de respaldo/reinicio.
  - `<main id="contenido" tabindex="-1">` como región principal de lectura.
- **Gestión de foco y título:** Al cambiar de lección (mediante el índice, búsqueda o botones *Anterior* / *Siguiente*), `document.title` se actualiza dinámicamente, se anuncia la carga en `#a11y-announcer` (`role="status" aria-live="polite"`) y el foco se traslada al encabezado `<h1>` de la lección (o a la sección de destino).
- **Menú lateral móvil:** Al abrirse en pantallas pequeñas, aplica trampa de foco (`Tab` / `Shift+Tab`), marca `#contenido` como `inert`, y cierra con `Escape` devolviendo el foco a `#sidebar-toggle`.
- **Menú de temas (`#theme-menu`):** Usa `role="menu"` / `role="menuitemradio"` con `aria-checked`, navegación con `ArrowUp` / `ArrowDown` / `Home` / `End` y cierre con `Escape`.
- **Botón *Marcar como completado*:** Expone `aria-pressed="true|false"` y anuncia el cambio de estado mediante `#a11y-announcer`.

---

## 2. Editores de código y juez de ejercicios

- **Salida del editor sin trampa de `Tab`:** Dentro de cualquier `<textarea class="code-editor">`, `Tab` inserta 4 espacios de indentación. Para salir del editor con teclado sin quedar atrapado:
  - Pulsa **`Escape`** y luego **`Tab`** (o **`Shift+Tab`**), o
  - Pulsa **`Ctrl+M`** para alternar el modo de tabulación normal.
  - Cada editor enlaza instrucciones ocultas para lectores de pantalla mediante `aria-describedby`.
- **Salidas y errores:**
  - `.code-output` usa `role="log" aria-live="polite" aria-atomic="false"`.
  - Los errores de ejecución en Python y fallos del juez se anuncian en un contenedor `role="alert"`.
  - Los botones *Ejecutar* y *Comprobar* marcan `aria-busy="true"` durante la ejecución.
- **Reporte del juez (`.judge-report`):**
  - Incluye un resumen vivo (`role="status" aria-live="polite"`) con el primer caso fallido o la confirmación de aprobación.
  - Los iconos `✅` / `❌` llevan `aria-hidden="true"` acompañados de texto explícito `Aprobado:` / `Fallido:` para lectores de pantalla.
- **Cuestionarios (`.quiz-container`):**
  - Cada `.quiz-question` se actualiza semánticamente a `<fieldset>` con `<legend>` en `initQuiz()`.
  - `.quiz-result` y `.quiz-feedback` usan `role="status" aria-live="polite"`.
  - Si hay respuestas incorrectas al comprobar, el foco se mueve automáticamente a la primera pregunta fallida.

---

## 3. Patrones ARIA por widget interactivo

Cada familia de widgets vive en `js/widgets/mod0.js`–`js/widgets/mod18.js` (cargados bajo demanda) y comparte registro y helpers en `js/widgets/core.js`.

| Módulo | Widget(s) | Patrón ARIA y control por teclado |
| --- | --- | --- |
| M0 | `#m0-algo-sorter` | Lista reordenable con botones nativos `↑` / `↓`, `aria-label` contextual, conservación de foco tras mover y `role="status"` en `#m0-algo-status`. |
| M1 | `#m1-flow-diagram`, `#m1-vars-demo`, `#m1-str-lab`, `#m1-div-lab`, `#m1-ieee-lab`, `#m1-comments-toggle` | Botones nativos con `aria-pressed` en toggles, `role="status" aria-live="polite"` en paneles de estado y salida. |
| M2 | `#m2-index-cells`, `#m2-mutator-demo`, `#m2-bounds`, `#m2-sort-stepper` | Celdas `<button type="button">` con `aria-pressed` y restauración de foco tras re-render; slider `#m2-bounds-slider` con `aria-label`; `role="status"` en lecturas. |
| M3–M7 | Simuladores de bucles, condicionales, diccionarios, `while`, funciones y alcance | Controles `<button type="button">`, `role="status" aria-live="polite"` en salidas dinámicas y bloques `<pre>` con `tabindex="0"`. |
| M8–M11 | Fábrica de objetos, modos de archivo, JSON, laboratorio de tests, conjuntos y `match/case` | Todos los `<input>` y `<textarea>` etiquetados con `aria-label`; feedback en vivo `role="status" aria-live="polite"`. |
| M12–M14 | Decoradores, generadores, POO avanzada, contextos y excepciones | Botones nativos y regiones `role="status"` actualizadas por `PyBook.enhanceWidgetAccessibility`. |
| M15 | `#m15-bug-detective`, `#m15-git-sim`, `#m15-proj-tree`, `#m15-pytest-demo`, `#m15-type-checker`, `#m15-venv-term`, `#m15-visual-debugger` | Terminales simuladas con `aria-label`, depurador paso a paso operable por teclado y editores con `aria-label`. |
| M16 | `#m16-bigo-chart`, `#m16-bigo-game`, `#m16-bst-viz`, `#m16-graph-viz`, `#m16-linear-viz`, `#m16-sort-anim` | Animación `createAlgoAnimator` con controles *Play*, *Pausa*, *Paso*, *Reiniciar* y selector de velocidad etiquetado, restauración de foco y región `aria-live="polite"`. |
| M17 | `#m17-format-lab`, `#m17-pattern-hunter`, `#m17-regex-tester` | Inputs, checkboxes y `<select>` con `aria-label` explícito y resultados en `aria-live="polite"`. |
| M18 | `#m18-async-demo`, `#m18-mp-sim`, `#m18-race-sim`, `#m18-timeline-anim`, `#m18-tool-game` | Toggle `aria-pressed` en `#m18-race-toggle` con restauración de foco, slider `#m18-mp-rng` etiquetado y `role="status"` en salidas. |

---

## 4. Reducción de movimiento, contraste y temas

- **Reducción de movimiento (`@media (prefers-reduced-motion: reduce)`):** Desactiva transiciones, animaciones y `scroll-behavior: smooth`.
- **Colores forzados (`@media (forced-colors: active)`):** Garantiza bordes visibles (`CanvasText` / `Highlight`) en botones, tarjetas, editores y foco.
- **Auditoría automatizada:** Ver `tools/test-a11y-static.mjs` (`npm run test:a11y`) y `tools/test-contrast.mjs` (`npm run test:contrast`).

---

## 5. Lista de verificación manual (NVDA y VoiceOver)

Usa esta lista antes de publicar cambios mayores en la interfaz o en nuevos módulos:

### Navegación global y estructura
- [ ] **Enlace de salto:** Al pulsar `Tab` al cargar la página, el primer foco cae en `Saltar al contenido`; al activarlo con `Enter`, el foco pasa a `#contenido` / `<h1>`.
- [ ] **Landmarks:** En el listado de regiones (NVDA `D` / VoiceOver Rotor → Regiones), aparecen `Índice de cursos` (`navigation`), `contenido principal` (`main`) y el pie del índice (`contentinfo`).
- [ ] **Cambio de lección:** Al navegar con *Siguiente*, *Anterior* o el índice, NVDA/VoiceOver anuncia `"Lección cargada: ..."` y `document.title` refleja la nueva lección.
- [ ] **Menú móvil:** En ancho < 768 px, abrir el índice atrapa `Tab` dentro del menú; pulsar `Escape` lo cierra y devuelve el foco al botón del menú.
- [ ] **Menú de temas:** Con `ArrowDown` / `ArrowUp` se recorren los 4 temas (`menuitemradio`) y se anuncia cuál está marcado (`aria-checked="true"`).

### Editores de código, juez y cuestionarios
- [ ] **Sin trampa de teclado:** Dentro de un editor `.code-editor`, `Tab` indenta 4 espacios; pulsar `Escape` seguido de `Tab` (o `Ctrl+M`) permite salir del editor hacia los botones siguientes.
- [ ] **Ejecución y errores:** Al pulsar *▶ Ejecutar*, el botón indica estado ocupado (`aria-busy="true"`), la salida se lee en `.code-output` (`role="log"`) y cualquier traceback de Python se anuncia inmediatamente (`role="alert"`).
- [ ] **Reporte del juez:** Al pulsar *✓ Comprobar*, el resumen `.judge-summary` anuncia el primer fallo o la aprobación completa; cada caso anuncia `Aprobado:` o `Fallido:` sin depender solo de emojis.
- [ ] **Cuestionarios:** Cada pregunta se anuncia como grupo (`<fieldset>` + `<legend>`). Al comprobar con errores, el foco salta a la primera pregunta incorrecta y se anuncia la puntuación.

### Widgets, contraste y preferencias del sistema
- [ ] **Widgets interactivos:** `#m0-algo-sorter`, `#m2-index-cells`, `#m16-sort-anim` y `#m18-race-sim` conservan el foco tras actualizar el DOM y anuncian su estado en vivo.
- [ ] **Reflujo y zoom:** A 320 px de ancho (o zoom del 200 % en escritorio) no hay desbordamiento horizontal en el texto ni controles inaccesibles.
- [ ] **Movimiento reducido y alto contraste:** Con `prefers-reduced-motion: reduce` activo se detienen las animaciones y el desplazamiento suave; en modo *Colores forzados* de Windows todos los bordes y focos siguen visibles.
