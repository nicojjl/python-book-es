(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const cycles = {
    "opt-o0-1-anim": ["¿Qué variable se puede eliminar después del primer pivote?",
      "El sistema 2x_1+x_2=10 y x_1+2x_2=8 es equivalente, tras eliminar x_1, a una fila con 1,5x_2=3 y la primera ecuación.",
      "Explica por qué el reemplazo de una fila conserva (4,2) como solución."],
    "opt-o0-2-anim": ["¿De qué lado de 2x_1+x_2=10 queda el origen?",
      "El origen da 0≤10 y pertenece al semiplano factible. El punto (4,4) da 12>10 y queda fuera. El punto (3,4) da 10 y pertenece a la frontera incluida.",
      "Explica cómo usaste un punto de prueba y cuándo debes comprobar también la frontera."],
    "opt-o1-1-anim": ["¿Qué parte de un encargo de capacidad se convierte en variable y qué parte queda como dato?",
      "La cantidad asignada es una decisión. El nivel disponible es un parámetro que limita el consumo.",
      "Explica cómo detectarías un coeficiente escrito en unidades incompatibles."],
    "opt-o1-2-anim": ["Si eliminas el costo de un modelo y conservas las restricciones, ¿qué planes quedan permitidos?",
      "El conjunto factible no cambia. Sin costo, el modelo admite cualquier plan factible como respuesta.",
      "Explica qué información agrega el objetivo y qué información ya estaba en el conjunto factible."],
    "opt-o1-3-anim": ["¿Comparar un punto solo con sus vecinos basta para conocer el óptimo global?",
      "Un entorno local limita qué candidatos se comparan. El dominio completo puede incluir otro punto con menor costo.",
      "Indica una comprobación adicional que te permitiría certificar el óptimo global."],
    "opt-o2-1-graph": ["¿Qué vértice maximiza 60x_1+50x_2 con capacidades de energía 16 y refrigeración 14?",
      "Los candidatos (0,0), (8,0), (0,7) y (6,4) dan 0, 480, 350 y 560. La cota x_1<=10 no corta la región.",
      "Explica por qué quitar el tope x_1<=10 conserva el mismo óptimo."],
    "opt-o2-2-graph": ["¿Qué cambia si la recta objetivo queda paralela al borde que toca en el máximo?",
      "Si el último nivel coincide con una arista entera, los dos extremos y todos sus puntos intermedios empatan.",
      "Explica por qué el paralelismo con una arista que no toca el máximo no basta."],
    "opt-o2-2-anim": ["¿Puede existir un mínimo finito en una región factible sin límite superior?",
      "En x_1+x_2>=4 y x>=0, minimizar un costo por unidad positivo tiene mínimo; crecer indefinidamente no lo mejora.",
      "Explica qué cambiaría si el objetivo fuera maximizar el mismo costo."],
    "opt-o2-3-graph": ["¿Qué le ocurre al costo de minimización si sigues aumentando x_2 más allá del plan mínimo?",
      "El dominio permite continuar, pero si el coeficiente de x_2 es positivo ese aumento empeora la minimización.",
      "Distingue el hecho geométrico de que el dominio no tenga límite superior del hecho económico de que el costo sí tenga mínimo."],
    "opt-o3-1-tableau": ["Para la primera columna, ¿qué recurso se agota antes con razones 16/2 y 14/1?",
      "La primera razón es 8 y la segunda 14. Crecer hasta 8 lleva al vértice (8,0). El siguiente pivote llega a (6,4).",
      "Explica cómo la razón mínima preserva las holguras no negativas."],
    "opt-o3-2-anim": ["¿Qué debe ocurrir en la fila Z para declarar el óptimo en un tableau de maximización?",
      "En la convención usada, un coeficiente negativo de una no básica permite aumentar Z. Sin esos coeficientes, una base factible puede certificar el óptimo.",
      "Explica por qué una base factible por sí sola aún puede admitir mejora."],
    "opt-o4-1-graph": ["¿Un punto redondeado cerca del óptimo continuo tiene que ser factible?",
      "Los puntos enteros válidos están dentro del polígono. Redondear las coordenadas por separado puede cruzar una frontera.",
      "Describe la prueba que aplicas a un candidato redondeado antes de comparar su objetivo."],
    "opt-o4-2-anim": ["Si y=0 en x<=My y x>=0, ¿queda alguna producción disponible?",
      "Al cerrar, el límite superior pasa a cero. Al abrir, el flujo puede ir de cero hasta M.",
      "Explica por qué imponer solamente x<=M dejaría producir con y=0."],
    "opt-o5-1-tree": ["Con incumbente 39 y una rama de cota superior 41, ¿puedes cerrar la rama?",
      "En maximización, 41 todavía deja margen para mejorar 39. En el árbol hay ramas que se cierran por integralidad, por cota o porque no admiten ningún plan.",
      "Explica cuándo una cota superior permite podar y por qué no se usa como incumbente."],
    "opt-o6-1-viz": ["Si una única tarea está forzada al bloque 2, ¿pueden conservar 2 las demás?",
      "AllDifferent elimina 2 de los otros dominios. Si alguno queda con un solo valor, propaga también ese valor.",
      "Explica cuándo la propagación demuestra una contradicción."],
    "opt-o7-1-net": ["Si reasignas una caja entre dos destinos, ¿qué otro envío debes ajustar para conservar balances?",
      "Subir una celda requiere bajar otra de su fila. También hay que compensar ambas columnas ajustando la otra fila.",
      "Explica cómo comprobarías todas las sumas al finalizar el intercambio."],
    "opt-o8-1-net": ["¿Qué diferencia debe haber entre entradas y salidas en un hub puro?",
      "Un hub puro tiene diferencia cero. En un destino la diferencia positiva corresponde a su demanda.",
      "Explica qué variable necesitarías si el hub pudiera almacenar flujo."],
    "opt-o9-1-matrix": ["¿Puede asignarse a todos el mínimo de su fila si dos filas eligen la misma columna?",
      "Una columna solo admite una persona. Un conjunto de mínimos por fila sirve como cota, y proporciona un óptimo si puede realizarse sin repetir columnas.",
      "Explica cómo comprobarías costo y cobertura por separado."],
    "opt-o10-1-viz": ["Las rutas 1→2→1 y 3→4→3 cumplen grado uno. ¿Forman un tour válido?",
      "Son dos ciclos separados de costo total 8. El recorrido 1→2→3→4→1 sí visita todos los nodos y cuesta 11.",
      "Explica cómo detectarías el fallo siguiendo los sucesores desde el nodo 1."],
    "opt-o12-1-viz": ["Si la demanda sube después de agotar la fuente más barata, ¿qué tarifa se vuelve marginal?",
      "Una vez saturada la fuente barata, el recurso siguiente fija el incremento por unidad mientras su capacidad alcance.",
      "Justifica cuándo dejaría de servir ese cálculo marginal."],
    "opt-o12-2-guide": ["¿Qué comprobación presentarías antes de defender que el costo reportado es óptimo?",
      "Verifica dominio y restricciones, recalcula el objetivo, exige una certificación o brecha y declara los supuestos.",
      "Reformula una conclusión gerencial para que incluya el alcance de los datos."],
  };

  function render(html, id) {
    const cycle = cycles[id];
    if (!cycle) return html`<div id="${id}" class="opt-interactive-mount"></div>`;
    const [prompt, alternative, explanation] = cycle;
    return html`
      <div data-opt-prediction="${id}" class="opt-prediction">
        <form>
          <div class="opt-prediction-heading">
            <p class="opt-review-kicker">Predicción</p>
            <label for="${id}-prediction">${prompt}</label>
          </div>
          <div class="opt-prediction-controls">
            <input id="${id}-prediction" name="prediction" aria-label="Mi predicción"
              placeholder="Escribe qué esperas que ocurra…" required autocomplete="off">
            <button type="submit" class="code-btn opt-primary-btn">Observar <span aria-hidden="true">→</span></button>
          </div>
        </form>
        <div data-opt-observation tabindex="-1" aria-label="Observación" role="region" hidden>
          <div id="${id}" class="opt-interactive-mount"></div>
          <details><summary>Leer la observación sin animación</summary><p>${alternative}</p></details>
          <div class="opt-explanation">
            <p class="opt-review-kicker">Explicación</p>
            <label for="${id}-explanation">${explanation}</label>
            <textarea id="${id}-explanation" aria-label="Mi explicación" rows="2"></textarea>
          </div>
        </div>
      </div>`;
  }

  function mount(article) {
    article.querySelectorAll("[data-opt-prediction]").forEach((card) => {
      const form = card.querySelector("form");
      const observation = card.querySelector("[data-opt-observation]");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.elements.namedItem("prediction").value.trim()) return;
        observation.hidden = false;
        observation.focus();
      });
      // Conserva el foco si un control nativo vuelve a dibujar el widget.
      const stage = observation.querySelector(".opt-interactive-mount");
      for (const eventName of ["click", "change"]) {
        stage.addEventListener(eventName, (event) => {
          const target = event.target.closest("button, select, input");
          if (!target || target !== document.activeElement) return;
          const controls = () => [...stage.querySelectorAll("button, select, input")];
          const index = controls().indexOf(target);
          queueMicrotask(() => {
            if (target.isConnected) return;
            const next = controls().slice(index).find((control) => !control.disabled);
            (next || observation).focus();
          });
        }, true);
      }
    });
  }

  PyBook.optVisualizations = { render, mount, cycles };
})();
