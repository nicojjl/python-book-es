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
    introduccion: {
      lead: "Contar una entrada y una salida por ciudad garantiza grados correctos. Para asegurar una única vuelta, también hay que comprobar que las ciudades queden conectadas.",
      sections: [
        { title: "Ciudades, arcos y variables binarias", paragraphs: [
          "Si cuatro puntos forman parejas cercanas, elegir arcos baratos puede producir dos recorridos cortos. Cada punto tendrá una entrada y una salida, pero el conductor no podrá visitar todos los puntos en una sola salida. Seguir los arcos desde una ciudad hasta volver al inicio permite contar cuántas ciudades cubre el recorrido.",
          "Un vehículo visita cuatro nodos que forman dos parejas cercanas. Conectar los miembros de una pareja cuesta uno y cruzar de una pareja a otra cuesta ocho. El objetivo es visitar todos los nodos en una sola vuelta y regresar al origen.",
          "Para cada conexión dirigida crea un indicador ⟦x_{ij}⟧. Vale uno si el arco desde i hasta j está en la ruta. Excluye arcos de un nodo a sí mismo. Agrega al objetivo cada costo multiplicado por su indicador para cobrar solo arcos elegidos.",
          "Cada nodo debe tener una salida. Para comprobarla, fija el origen i y suma sobre destinos distintos. Cada nodo también debe tener una entrada. Fija el destino y suma sobre orígenes distintos. Las dos familias de ecuaciones valen uno en cada nodo.",
        ] },
        { title: "Grado local frente a conectividad", paragraphs: [
          "Si eliges A hacia B, B hacia A, C hacia D y D hacia C, cada nodo aporta una entrada y una salida. El costo total es cuatro. Prueba seguir desde A: vuelves a A sin visitar C ni D. Por eso las restricciones de grado todavía permiten dos subciclos.",
          "Una vuelta válida es A hacia B, luego C, luego D y vuelta a A. Paga uno más ocho más uno más ocho, total dieciocho. Es factible porque visita los cuatro nodos una vez y vuelve a donde comenzó. Seguir los arcos permite comprobar algo que las sumas de grado no garantizan.",
          "Para romper el ciclo de A y B, limita su número de arcos internos a uno. Si seleccionas ambos arcos entre ellos, se aíslan. Para un subconjunto propio con más nodos, generaliza: un ciclo cerrado usaría tantos arcos internos como nodos, de modo que exige como máximo uno menos.",
          "Cualquier recorrido completo debe cruzar entre las parejas al menos dos veces, una en cada sentido si empieza en una pareja. Eso cuesta al menos dieciséis. Los otros dos arcos cuestan al menos uno cada uno. La ruta de dieciocho alcanza esta cota y por eso es óptima.",
        ] },
        { title: "Excluir un ciclo aislado", paragraphs: [
          "Si el costo entre parejas bajara a uno, ambos diseños costarían cuatro. Un costo igual al óptimo no vuelve válido un conjunto de subciclos. Primero comprueba la conectividad del recorrido y después compara el objetivo.",
          "Ahora dibuja un grafo con cinco puntos y establece que el vehículo parte del punto uno y debe regresar al mismo lugar. Si todo arco seleccionado hace que cada nodo tenga una entrada y una salida, sigue las salidas desde el punto uno con el dedo. Mientras no repitas nodos, vas consumiendo vértices distintos. La primera repetición tiene que ser el origen de ese recorrido. Volver antes a otro nodo le daría dos entradas. Así compruebas que las condiciones de grado producen ciclos y explicas por qué todavía necesitas una regla que los enlace.",
          "Elimina la obligación de regresar y pide terminar en el punto cinco. Ahora el origen debe tener una salida y ninguna entrada. El destino necesita una entrada y ninguna salida. Los otros puntos mantienen ambas condiciones. Puede existir una cadena correcta entre origen y destino y, aparte, un ciclo entre dos puntos omitidos. Para detectar ese error cuenta los nodos alcanzados siguiendo el camino. La prueba de conectividad sigue siendo necesaria aunque el objeto final sea una ruta abierta.",
        ] },
      ],
      summary: [
        "Grado: una entrada y una salida",
        "Contraejemplo: dos parejas cerradas en ciclos separados",
        "Control: sigue los sucesores hasta volver al depósito",
      ],
    },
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
    introduccion: {
      lead: "El costo de una ruta válida limita lo que pagarías. Para defender que es óptima, compáralo con una cota y verifica que ninguna parte quede aislada.",
      sections: [
        { title: "Una ruta factible y su certificado", paragraphs: [
          "Si encuentras una ruta de costo cuarenta, ya tienes una referencia para comparar. Para afirmar que es la mejor, necesitas demostrar que ningún recorrido válido da menos. Una cota obtenida al relajar condiciones puede orientar la búsqueda, siempre que distingas el recorrido válido del resultado relajado.",
          "Un planificador obtiene una ruta de costo dieciocho para cuatro puntos, pero una versión relajada del modelo devuelve cuatro. La diferencia aparece porque la relajación permite grupos desconectados. El objetivo de esta clase es convertir esa observación en una condición verificable.",
          "Empieza por identificar el subconjunto aislado. Si los nodos B y C se envían mutuamente el vehículo y no tienen otras entradas ni salidas, forman un ciclo de dos. La suma de los arcos internos de ese subconjunto vale dos. Sin cambiar la definición de las variables, puedes limitar esa suma a uno.",
          "En general, para un conjunto propio S de tres nodos, un ciclo interno usa tres arcos. Permite como máximo dos. Conservas así recorridos que pasan por el subconjunto y luego salen. De ahí proviene el lado derecho de DFJ, el tamaño del subconjunto menos uno.",
        ] },
        { title: "Cortes de subconjuntos y orden de visita", paragraphs: [
          "Otra forma usa un orden de visita. Fija un depósito y asigna un número de orden a los otros nodos. Si hay un arco activo de i a j entre nodos que no son el depósito, exige que j quede al menos una posición después de i. Así el orden no puede aumentar y volver al mismo punto dentro de un subciclo.",
          "Con cuatro nodos, los órdenes de los tres no depósitos pueden estar entre uno y tres. Escribe ⟦u_i-u_j+4x_{ij}≤3⟧. Si el arco se usa, queda ⟦u_i-u_j≤-1⟧. Si no se usa, la desigualdad permite cualquier diferencia de esos órdenes.",
          "Para verificar una propuesta, sigue los arcos desde el depósito. Cuenta cuántos nodos visitas antes del regreso y confirma que no repites ninguno en medio. Calcula el costo con la misma matriz usada para construir el modelo. Así obtienes una cota superior para el problema de mínimo.",
          "Una cota inferior de cuatro indica que todavía podrías mejorar dieciocho, aunque la solución que generó cuatro sea inválida. Si fortaleces el modelo hasta obtener una cota inferior de dieciocho, la ruta factible de ese costo queda certificada como óptima.",
        ] },
        { title: "Verificación de recorridos", paragraphs: [
          "Practica con un ciclo aislado B hacia C hacia D hacia B. Escribe las tres desigualdades de orden activas y súmalas. Los términos de orden se cancelan y queda cero menor o igual a menos tres, imposible. Esa suma explica el mecanismo de la formulación.",
          "Piensa en cómo comprobar una restricción de eliminación de subciclos para un grupo concreto de tres puntos, ninguno de ellos el depósito. Una selección que produce un ciclo interno usa tres arcos dentro del grupo, uno por salida. Puedes prohibirlo permitiendo como máximo dos arcos internos. Si los tres puntos aparecen consecutivamente en una vuelta válida, los conectan dos arcos internos. El tercero debe salir del grupo para seguir la vuelta, así que esta cota permite la visita legítima.",
          "Este argumento se generaliza. Suma las salidas exigidas a todos los puntos del grupo. Si hay una salida por punto, el total es igual al tamaño del grupo. Restar los arcos internos deja el número de salidas hacia fuera. Pedir al menos una hacia fuera equivale a permitir como máximo el tamaño del grupo menos uno dentro. Prueba tu implementación con dos grupos distintos de una solución defectuosa y vuelve a seguir la ruta desde el depósito después de agregar la restricción.",
        ] },
      ],
      summary: [
        "Ruta factible: da una cota superior",
        "Subconjunto propio: exige una salida al resto",
        "Verificación: visita todos los nodos antes de cerrar",
      ],
    },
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
