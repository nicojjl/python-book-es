(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  function mountTSPVisualizer(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    const nodes = [
      { id: 1, x: 95, y: 75 },
      { id: 2, x: 305, y: 75 },
      { id: 3, x: 305, y: 215 },
      { id: 4, x: 95, y: 215 },
    ];
    const modes = {
      subtour: {
        label: "Solo grado (2 subciclos, Z = 8)",
        arcs: [
          [1, 2, 2],
          [2, 1, 2],
          [3, 4, 2],
          [4, 3, 2],
        ],
        color: "#dc2626",
        status: "INVÁLIDO como TSP: cada nodo tiene 1 entrada y 1 salida, pero hay 2 subciclos desconectados (1<->2 y 3<->4). Costo aparente = 8.",
      },
      valid: {
        label: "Ruta válida subóptima (Z = 14)",
        arcs: [
          [1, 2, 2],
          [2, 4, 4],
          [4, 3, 2],
          [3, 1, 6],
        ],
        color: "#d97706",
        status: "Ruta válida (1 -> 2 -> 4 -> 3 -> 1) con costo Z = 14. Cumple grado y conectividad, pero aún no demuestra ser óptima.",
      },
      opt: {
        label: "Tour óptimo certificado (Z* = 11)",
        arcs: [
          [1, 2, 2],
          [2, 3, 3],
          [3, 4, 2],
          [4, 1, 4],
        ],
        color: "#059669",
        status: "Óptimo global certificado: 1 -> 2 -> 3 -> 4 -> 1 logra Z* = 2 + 3 + 2 + 4 = 11 (ningún otro tour cerrado baja de 11).",
      },
    };
    let active = "subtour";

    function draw() {
      const m = modes[active];
      const nMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
      const svgArcs = m.arcs.map(([uId, vId, c]) => {
        const u = nMap[uId];
        const v = nMap[vId];
        const dx = v.x - u.x;
        const dy = v.y - u.y;
        const len = Math.hypot(dx, dy) || 1;
        const ox = (-dy / len) * 8;
        const oy = (dx / len) * 8;
        const mx = (u.x + v.x) / 2 + ox * 1.5;
        const my = (u.y + v.y) / 2 + oy * 1.5;
        return `<line x1="${u.x + ox}" y1="${u.y + oy}" x2="${v.x + ox}" y2="${v.y + oy}" stroke="${m.color}" stroke-width="3" />
          <text x="${mx}" y="${my}" font-size="10" font-weight="700" text-anchor="middle" fill="${m.color}">${uId}->${vId} (${c})</text>`;
      });
      const svgNodes = nodes.map(
        (n) => `<circle cx="${n.x}" cy="${n.y}" r="20" fill="var(--accent-soft, #e0e7ff)" stroke="#1d4ed8" stroke-width="2" />
          <text x="${n.x}" y="${n.y + 4}" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">${n.id}</text>`
      );

      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-regime-box">
            <div class="opt-guided-actions">
              ${Object.keys(modes).map(
                (k) => html`<button type="button" class="code-btn ${k === active ? "opt-primary-btn" : ""}" data-tsp-mode="${k}">${modes[k].label}</button>`
              )}
            </div>
            <svg viewBox="0 0 400 280" class="opt-lp-svg" role="img" aria-label="${m.label}">
              ${raw(svgArcs.join(""))}
              ${raw(svgNodes.join(""))}
            </svg>
            <p class="opt-lp-status" aria-live="polite">${m.status}</p>
          </div>
        `
      );

      root.querySelectorAll("[data-tsp-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          active = btn.dataset.tspMode;
          draw();
        });
      });
    }
    draw();
  }

  function mountO101Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Restricciones de grado vs. recorrido cerrado</h3>
            <p>En la red de 4 nodos, la solución <code>x_{1,2}=x_{2,1}=1</code> y <code>x_{3,4}=x_{4,3}=1</code> cumple <code>sum_j x_{ij} = 1</code> y <code>sum_i x_{ij} = 1</code>. ¿Por qué NO es solución del TSP?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o101-ex1" value="ok" /> Porque forma dos subciclos desconectados (1-2 y 3-4) en lugar de un único recorrido cerrado</label>
              <label><input type="radio" name="o101-ex1" value="bad" /> Porque las variables x_{ij} no son binarias</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>
        </div>
      `
    );
    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o101-ex1"]:checked')?.value;
      fb1.textContent = val === "ok"
        ? "Correcto: las restricciones de grado solo garantizan 1 entrada y 1 salida por nodo, no que la red sea conexa en un solo ciclo."
        : "Las variables sí son binarias; el problema es que la conectividad en un solo ciclo requiere eliminar subciclos.";
      fb1.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o10-1"] = {
    introduccion: ["Exigir una entrada y una salida por ciudad permite que aparezcan varios ciclos separados. Dibuja el recorrido que producen los arcos elegidos y comprueba si puedes visitar todas las ciudades en una vuelta.", "Si cuatro puntos forman parejas cercanas, elegir arcos baratos puede producir dos recorridos cortos. Cada punto tendrá una entrada y una salida, pero el conductor no podrá visitar todos los puntos en una sola salida. Seguir los arcos desde una ciudad hasta volver al inicio permite contar cuántas ciudades cubre el recorrido."],
    layoutMode: "grafico",
    preguntaInicial: {
      prompt: "¿Por qué exigir exactamente una entrada y una salida por nodo no basta para garantizar un recorrido cerrado único en el Problema del Vendedor Viajero (TSP)?",
      context: "En una red de 4 nodos con enlaces cortos dentro de {1, 2} y {3, 4} (costo 2), el modelo de solo grado prefiere dos ciclos separados (costo 8) frente a un tour único (costo 11).",
    },
    visualizacion: {
      title: "Visualizador TSP: dos subciclos vs. recorrido cerrado único",
      summary: "Alterna entre la solución de solo grado (2 subciclos), un tour válido subóptimo y el tour óptimo.",
      interactiveMountId: "opt-o10-1-viz",
    },
    intuicion: "El TSP usa las mismas restricciones de grado que el problema de asignación 1 a 1 (con diagonal prohibida x_{ii} = 0). Sin embargo, una permutación puede descomponerse en ciclos disjuntos (subtours). Por eso necesitamos restricciones adicionales de eliminación de subciclos.",
    notacion: {
      summary: "Base de grado del TSP sobre arcos binarios x_{ij} in {0, 1}:",
      formula: "min Z = sum_{i != j} c_{ij} x_{ij}\ns.a.  sum_{j != i} x_{ij} = 1   (1 salida por nodo i)\n      sum_{i != j} x_{ij} = 1   (1 entrada por nodo j)\n      x_{ij} in {0, 1} + eliminación de subciclos",
      caption: "Variables de arco y restricciones de grado",
    },
    ejemploResuelto: {
      statement: "Comparación sobre la instancia de 4 nodos:",
      steps: [
        "Solo grado: 1<->2 y 3<->4 cumple entrada=1 y salida=1 en cada nodo con Z = 8, pero deja dos ciclos separados.",
        "Tour válido único 1 -> 2 -> 3 -> 4 -> 1: costo Z* = 2 + 3 + 2 + 4 = 11.",
      ],
      conclusion: "Sin eliminación de subciclos, la relajación de asignación subestima el costo real del tour.",
    },
    practicaGuiada: {
      prompt: "Inspecciona los tres modos del gráfico para distinguir ciclos disjuntos, tour factible y tour óptimo.",
      hint: "Cuenta cuántos componentes conexos tiene la solución roja frente a la verde.",
    },
    ejerciciosMountId: "opt-o10-1-ejercicios",
    resumen: [
      { title: "Entrada y salida", text: "Las restricciones de entrada y salida (grado 1) son necesarias pero no suficientes para un recorrido cerrado único." },
      { title: "Detección de subciclos", text: "Un subconjunto de nodos puede formar un subciclo cerrado de bajo costo si no se prohíbe explícitamente." },
    ],
    cierre: "En O10-2 formularemos las restricciones de eliminación de subciclos y distinguiremos entre hallar una ruta válida y demostrar que es óptima.",
    nextLesson: { id: "opt-o10-2", label: "Continuar con O10-2: Eliminación de subciclos y optimalidad →" },
    mount(article) {
      mountTSPVisualizer(article.querySelector("#opt-o10-1-viz"));
      mountO101Exercises(article.querySelector("#opt-o10-1-ejercicios"));
    },
  };

  function mountO102Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Comprobar corte DFJ en la instancia de 4 nodos</h3>
            <p>Para el subconjunto <code>S = {1, 2}</code> (<code>|S| = 2</code>), ¿qué desigualdad DFJ prohíbe el subciclo <code>1 &lt;-&gt; 2</code> y cuánto vale su lado izquierdo en esa solución?</p>
            <div class="opt-ex2-grid">
              <label>Desigualdad DFJ para <code>S = {1, 2}</code>:
                <select data-ex1-dfj aria-label="Desigualdad DFJ">
                  <option value="">-- elegir --</option>
                  <option value="ok">x_{1,2} + x_{2,1} &lt;= 1</option>
                  <option value="two">x_{1,2} + x_{2,1} &lt;= 2</option>
                </select>
              </label>
              <label>Suma en la solución con subciclo (<code>x_{1,2}=1, x_{2,1}=1</code>):
                <select data-ex1-val aria-label="Suma en subciclo">
                  <option value="">-- elegir --</option>
                  <option value="ok">2 (viola &lt;= 1, luego el subciclo queda eliminado)</option>
                  <option value="one">1 (cumple)</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar DFJ</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · Ruta válida vs. demostración de optimalidad</h3>
            <p>Un compañero encuentra el recorrido cerrado válido <code>1 -&gt; 2 -&gt; 4 -&gt; 3 -&gt; 1</code> con costo <code>14</code> y afirma que ya terminó el TSP. ¿Qué diferencia hay entre encontrar una ruta válida y demostrar que es óptima?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o102-ex2" value="ok" /> Una ruta válida solo entrega una cota superior (UB = 14); demostrar optimalidad exige probar (por cotas/poda o enumeración) que ningún otro tour válido cuesta menos</label>
              <label><input type="radio" name="o102-ex2" value="bad" /> No hay diferencia: cualquier ruta válida que cumpla grado y DFJ es óptima</label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const dfj = root.querySelector("[data-ex1-dfj]")?.value;
      const val = root.querySelector("[data-ex1-val]")?.value;
      if (dfj === "ok" && val === "ok") {
        fb1.textContent = "Correcto: DFJ impone <= |S| - 1 = 1, cortando el subciclo (que suma 2) y permitiendo el tour válido (que suma 1).";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = "Recuerda la fórmula DFJ: sum_{i,j in S} x_{ij} <= |S| - 1.";
        fb1.dataset.state = "err";
      }
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o102-ex2"]:checked')?.value;
      fb2.textContent = val === "ok"
        ? "Exacto: en efecto, 1->2->3->4->1 cuesta 11 < 14; demostrar optimalidad requiere comparar cotas inferiores contra el incumbente."
        : "Cuidado: hay (n-1)! rutas válidas distintas y muchas son subóptimas.";
      fb2.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o10-2"] = {
    introduccion: ["Una ruta válida te da un costo que puedes comparar. Para certificar que es óptima, estudia las cotas y las rutas que quedan por considerar. Las restricciones de subciclos ayudan a exigir un recorrido único.", "Si encuentras una ruta de costo cuarenta, ya tienes una referencia para comparar. Para afirmar que es la mejor, necesitas demostrar que ningún recorrido válido da menos. Una cota obtenida al relajar condiciones puede orientar la búsqueda, siempre que distingas el recorrido válido del resultado relajado."],
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cómo formulamos la eliminación de subciclos y qué separa encontrar una ruta válida de demostrar que es óptima?",
      context: "Aplicamos las restricciones de eliminación de subciclos DFJ (Dantzig-Fulkerson-Johnson) y MTZ sobre la instancia de 4 nodos de O10-1.",
    },
    notacion: {
      summary: "Dos formulaciones clásicas para eliminar subciclos:",
      formula: "1) DFJ (por subconjuntos): sum_{i in S} sum_{j in S} x_{ij} <= |S| - 1   (2 <= |S| <= n-1)\n2) MTZ (orden secuencial): u_i - u_j + n x_{ij} <= n - 1               (i, j >= 2)",
      caption: "Eliminación de subciclos DFJ y MTZ",
    },
    ejemploResuelto: {
      statement: "Comprobación de DFJ en la instancia de 4 nodos:",
      steps: [
        "Para S = {1, 2}: DFJ exige x_{1,2} + x_{2,1} <= 1. En los 2 subciclos vale 1 + 1 = 2 > 1 (prohibido).",
        "En el tour válido 1 -> 2 -> 3 -> 4 -> 1: x_{1,2} + x_{2,1} = 1 + 0 = 1 <= 1 y x_{3,4} + x_{4,3} = 1 + 0 = 1 <= 1 (válido).",
      ],
      conclusion: "El tour 1 -> 2 -> 3 -> 4 -> 1 cumple todas las restricciones DFJ y alcanza el óptimo Z* = 11.",
    },
    visualizacion: {
      title: "Ruta válida (factibilidad) vs. certificado de optimalidad",
      summary: "Una ruta hamiltoniana cualquiera solo entrega una cota superior (ej. 14); certificar optimalidad exige demostrar que ninguna ruta válida baja de Z* = 11.",
    },
    intuicion: "En un grafo con n nodos hay (n-1)! recorridos dirigidos válidos: encontrar uno cualquiera es rápido (basta conectar un ciclo), pero garantizar que es el más corto de todos exige resolver el modelo entero con cotas (Branch & Bound / planos cortantes DFJ).",
    practicaGuiada: {
      prompt: "Comprueba el corte DFJ y responde por qué una ruta válida no equivale a optimalidad.",
      hint: "En DFJ, un subciclo cerrado de tamaño |S| siempre tiene exactamente |S| arcos internos.",
    },
    ejerciciosMountId: "opt-o10-2-ejercicios",
    resumen: [
      { title: "Restricciones DFJ", text: "DFJ prohíbe que cualquier subconjunto S (2 <= |S| <= n-1) contenga |S| arcos internos." },
      { title: "Factibilidad y optimalidad", text: "Encontrar un tour válido fija un incumbente (cota superior); demostrar optimalidad exige acotar el resto del espacio." },
    ],
    cierre: "Completaste O10 · Vendedor viajero. En O11 estudiarás flujo máximo y camino más corto en redes.",
    nextLesson: { id: "opt-o11-1", label: "Continuar con O11-1 →" },
    mount(article) {
      mountO102Exercises(article.querySelector("#opt-o10-2-ejercicios"));
    },
  };
})();
