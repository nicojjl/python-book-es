(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  const BNB_STEPS = [
    {
      activeId: "N0",
      incumbent: "Ninguno (-inf)",
      note: "Nodo 0 (Raíz): la relajación LP da (3.75, 2.25) con cota superior UB = 41.25. Como x1 = 3.75 es fraccionaria, ramificamos en x1 <= 3 (N1) y x1 >= 4 (N2).",
      nodes: {
        N0: { state: "branched", sol: "(3.75, 2.25)", bound: "41.25", tag: "Ramifica x1" },
        N1: { state: "open", sol: "Pendiente", bound: "<= 41.25", tag: "x1 <= 3" },
        N2: { state: "open", sol: "Pendiente", bound: "<= 41.25", tag: "x1 >= 4" },
      },
    },
    {
      activeId: "N1",
      incumbent: "(3, 3) con Z_inc = 39",
      note: "Nodo 1 (x1 <= 3): el LP da (3, 3), ¡entero! Primera solución entera Z_inc = 39 (podado por integralidad). Pero N2 sigue abierto (UB <= 41.25 > 39), así que NO podemos parar aún.",
      nodes: {
        N0: { state: "branched", sol: "(3.75, 2.25)", bound: "41.25", tag: "Ramifica x1" },
        N1: { state: "int", sol: "(3, 3)", bound: "39", tag: "Podado: integralidad (Z=39)" },
        N2: { state: "open", sol: "Pendiente", bound: "<= 41.25", tag: "x1 >= 4" },
      },
    },
    {
      activeId: "N2",
      incumbent: "(3, 3) con Z_inc = 39",
      note: "Nodo 2 (x1 >= 4): el LP da (4, 1.8) con UB = 41 > 39. Como supera al incumbente, ramificamos en x2 = 1.8 -> x2 <= 1 (N3) y x2 >= 2 (N4).",
      nodes: {
        N0: { state: "branched", sol: "(3.75, 2.25)", bound: "41.25", tag: "Ramifica x1" },
        N1: { state: "int", sol: "(3, 3)", bound: "39", tag: "Podado: integralidad (39)" },
        N2: { state: "branched", sol: "(4, 1.8)", bound: "41", tag: "Ramifica x2" },
        N3: { state: "open", sol: "Pendiente", bound: "<= 41", tag: "x2 <= 1" },
        N4: { state: "open", sol: "Pendiente", bound: "<= 41", tag: "x2 >= 2" },
      },
    },
    {
      activeId: "N4",
      incumbent: "(3, 3) con Z_inc = 39",
      note: "Nodo 4 (x1 >= 4, x2 >= 2): 9(4) + 5(2) = 46 > 45. No existe punto factible -> podado por INFACTIBILIDAD.",
      nodes: {
        N0: { state: "branched", sol: "(3.75, 2.25)", bound: "41.25", tag: "Ramifica x1" },
        N1: { state: "int", sol: "(3, 3)", bound: "39", tag: "Podado: integralidad (39)" },
        N2: { state: "branched", sol: "(4, 1.8)", bound: "41", tag: "Ramifica x2" },
        N3: { state: "open", sol: "Pendiente", bound: "<= 41", tag: "x2 <= 1" },
        N4: { state: "inf", sol: "Vacío", bound: "—", tag: "Podado: infactible" },
      },
    },
    {
      activeId: "N3",
      incumbent: "(3, 3) con Z_inc = 39",
      note: "Nodo 3 (x1 >= 4, x2 <= 1): el LP da (4.44, 1) con UB = 40.56 > 39. Ramificamos en x1 = 4.44 -> x1 <= 4 (N5) y x1 >= 5 (N6).",
      nodes: {
        N0: { state: "branched", sol: "(3.75, 2.25)", bound: "41.25", tag: "Ramifica x1" },
        N1: { state: "int", sol: "(3, 3)", bound: "39", tag: "Podado: integralidad (39)" },
        N2: { state: "branched", sol: "(4, 1.8)", bound: "41", tag: "Ramifica x2" },
        N3: { state: "branched", sol: "(4.44, 1)", bound: "40.56", tag: "Ramifica x1" },
        N4: { state: "inf", sol: "Vacío", bound: "—", tag: "Podado: infactible" },
        N5: { state: "open", sol: "Pendiente", bound: "<= 40.56", tag: "x1 <= 4" },
        N6: { state: "open", sol: "Pendiente", bound: "<= 40.56", tag: "x1 >= 5" },
      },
    },
    {
      activeId: "N5",
      incumbent: "(3, 3) con Z_inc = 39",
      note: "Nodo 5 (x1 = 4, x2 <= 1): da (4, 1) con Z = 37 <= 39. Podado por COTA (no supera al incumbente actual 39).",
      nodes: {
        N0: { state: "branched", sol: "(3.75, 2.25)", bound: "41.25", tag: "Ramifica x1" },
        N1: { state: "int", sol: "(3, 3)", bound: "39", tag: "Podado: integralidad (39)" },
        N2: { state: "branched", sol: "(4, 1.8)", bound: "41", tag: "Ramifica x2" },
        N3: { state: "branched", sol: "(4.44, 1)", bound: "40.56", tag: "Ramifica x1" },
        N4: { state: "inf", sol: "Vacío", bound: "—", tag: "Podado: infactible" },
        N5: { state: "bound", sol: "(4, 1)", bound: "37", tag: "Podado: cota (37 <= 39)" },
        N6: { state: "open", sol: "Pendiente", bound: "<= 40.56", tag: "x1 >= 5" },
      },
    },
    {
      activeId: "N6",
      incumbent: "(5, 0) con Z* = 40 (ÓPTIMO)",
      note: "Nodo 6 (x1 >= 5, x2 <= 1): el LP da (5, 0), ¡ENTERO con Z = 40 > 39! Reemplaza al incumbente subóptimo (3, 3). Sin nodos abiertos -> óptimo global certificado Z* = 40.",
      nodes: {
        N0: { state: "branched", sol: "(3.75, 2.25)", bound: "41.25", tag: "Ramifica x1" },
        N1: { state: "int", sol: "(3, 3)", bound: "39", tag: "Subóptimo (39)" },
        N2: { state: "branched", sol: "(4, 1.8)", bound: "41", tag: "Ramifica x2" },
        N3: { state: "branched", sol: "(4.44, 1)", bound: "40.56", tag: "Ramifica x1" },
        N4: { state: "inf", sol: "Vacío", bound: "—", tag: "Podado: infactible" },
        N5: { state: "bound", sol: "(4, 1)", bound: "37", tag: "Podado: cota" },
        N6: { state: "opt", sol: "(5, 0)", bound: "40", tag: "Nuevo incumbente Z*=40" },
      },
    },
  ];

  const comparisonCaps = [6, 6.5, 7];
  const tolerance = 1e-8;

  function relaxCapacity(capacity, lower, upper) {
    const rows = [[1, 1, capacity], [9, 5, 45], [-1, 0, -lower[0]], [0, -1, -lower[1]]];
    upper.forEach((hi, i) => {
      if (Number.isFinite(hi)) rows.push(i ? [0, 1, hi] : [1, 0, hi]);
    });
    let best = null;
    for (const [i, [a, b, limit]] of rows.entries()) {
      for (const [c, d, next] of rows.slice(i + 1)) {
        const det = a * d - b * c;
        if (!det) continue;
        const x = (limit * d - b * next) / det;
        const y = (a * next - limit * c) / det;
        if (rows.some(([p, q, cap]) => p * x + q * y > cap + tolerance)) continue;
        const bound = 8 * x + 5 * y;
        if (!best || bound > best.bound + tolerance) best = { point: [x, y], bound };
      }
    }
    return best;
  }

  function compareTree(capacity, selectNode, selectVariable) {
    const waiting = [];
    let solved = 0;
    let visited = 0;
    let incumbent = null;
    let firstVariable = null;
    let firstIntegerAt = null;
    const trace = [];

    function add(lower, upper) {
      solved++;
      const node = relaxCapacity(capacity, lower, upper);
      if (node) waiting.push({ ...node, lower, upper });
    }
    add([0, 0], [Infinity, Infinity]);
    while (waiting.length) {
      const index = selectNode === "bound"
        ? waiting.reduce((best, node, i) => node.bound > waiting[best].bound + tolerance ? i : best, 0) : 0;
      const [node] = waiting.splice(index, 1);
      visited++;
      if (incumbent === null || node.bound > incumbent + tolerance) {
        const distances = node.point.map((value) => Math.abs(value - Math.round(value)));
        const fractional = distances.findIndex((value) => value > tolerance);
        if (fractional < 0) {
          incumbent = Math.round(node.bound);
          firstIntegerAt ??= visited;
        } else {
          const branch = selectVariable === "fractional" && distances[1] > distances[0] + tolerance ? 1 : fractional;
          firstVariable ??= branch + 1;
          const lowUpper = [...node.upper], highLower = [...node.lower];
          lowUpper[branch] = Math.min(lowUpper[branch], Math.floor(node.point[branch]));
          highLower[branch] = Math.max(highLower[branch], Math.ceil(node.point[branch]));
          add(node.lower, lowUpper);
          add(highLower, node.upper);
        }
      }
      const upperBound = Math.max(incumbent ?? -Infinity, ...waiting.map(({ bound }) => bound));
      const gap = incumbent === null ? null : Math.max(0, upperBound - incumbent);
      trace.push({ visited, solved, incumbent, bound: upperBound, gap });
    }
    return { solved, visited, incumbent, firstVariable, firstIntegerAt, trace };
  }

  PyBook.optBnBComparison = { compareTree, comparisonCaps };

  function mountBnBTreeExplorer(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    let idx = 0;
    let prediction = "";
    let capacity = comparisonCaps[0];
    let compared = false;
    const number = (value) => value === null ? "—" : new Intl.NumberFormat("es", { maximumFractionDigits: 3 }).format(value);

    function nodeCard(id, data, activeId) {
      if (!data) return "";
      const isAct = id === activeId ? "is-active" : "";
      return html`
        <div class="opt-bnb-node state-${data.state} ${isAct}" data-bnb-node="${id}">
          <div class="opt-bnb-node-head"><strong>${id}</strong> · ${data.tag}</div>
          <div class="opt-bnb-node-body">Sol: <code>${data.sol}</code> · Cota: <strong>${data.bound}</strong></div>
        </div>
      `;
    }

    function draw() {
      const s = BNB_STEPS[idx];
      const open = Object.values(s.nodes).filter(({ state }) => state === "open");
      const incumbent = idx === 0 ? null : idx < BNB_STEPS.length - 1 ? 39 : 40;
      const ceiling = open.length ? Math.max(...open.map(({ bound }) => Number(bound.replace("<= ", "")))) : incumbent;
      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-bnb-explorer">
            <div class="opt-guided-actions">
              <button type="button" class="code-btn" data-bnb-prev ${raw(idx === 0 ? "disabled" : "")}>← Paso anterior</button>
              <button type="button" class="code-btn opt-primary-btn" data-bnb-next ${raw(idx === BNB_STEPS.length - 1 ? "disabled" : "")}>Siguiente nodo →</button>
              <span class="opt-sx-badge">Nodo ${idx + 1} / ${BNB_STEPS.length}</span>
            </div>
            <p class="opt-bnb-incumbent">Incumbente actual: <strong>${s.incumbent}</strong></p>
            <div class="opt-bnb-tree">
              <div class="opt-bnb-level">${nodeCard("N0", s.nodes.N0, s.activeId)}</div>
              <div class="opt-bnb-level">${nodeCard("N1", s.nodes.N1, s.activeId)}${nodeCard("N2", s.nodes.N2, s.activeId)}</div>
              <div class="opt-bnb-level">${nodeCard("N3", s.nodes.N3, s.activeId)}${nodeCard("N4", s.nodes.N4, s.activeId)}</div>
              <div class="opt-bnb-level">${nodeCard("N5", s.nodes.N5, s.activeId)}${nodeCard("N6", s.nodes.N6, s.activeId)}</div>
            </div>
            <p class="opt-lp-status" aria-live="polite">${s.note}</p>
            <p>Nodos explorados: ${idx + 1} · Abiertos: ${open.length} · Brecha absoluta: ${number(incumbent === null ? null : ceiling - incumbent)}</p>
            <section class="opt-ex-card">
              <h3>Comparar reglas de ramificación</h3>
              <form data-bnb-comparison>
                <label>Capacidad de la primera fila
                  <select name="capacity">${comparisonCaps.map((cap) => html`<option value="${cap}" ${raw(cap === capacity ? "selected" : "")}>${cap}</option>`)}</select>
                </label>
                <label>¿Qué regla crees que encontrará antes un entero y qué variable elegirías?
                  <input name="prediction" value="${prediction}" required autocomplete="off">
                </label>
                <button class="code-btn opt-primary-btn">Observar comparación</button>
              </form>
              ${compared ? html`<div class="opt-table-wrap" tabindex="-1" data-bnb-comparison-result>
                <table class="opt-table">
                  <caption>Nodos de la búsqueda didáctica. Cada relajación se cuenta al resolverla; solo los nodos factibles entran en la cola.</caption>
                  <thead><tr><th scope="col">Nodo / variable</th><th scope="col">Primera rama</th><th scope="col">Primer entero</th><th scope="col">Relajaciones</th><th scope="col">Óptimo</th><th scope="col">Brecha final</th></tr></thead>
                  <tbody>${["fifo", "bound"].flatMap((nodeRule) => ["first", "fractional"].map((variableRule) => {
                    const run = compareTree(capacity, nodeRule, variableRule);
                    return html`<tr><th scope="row">${nodeRule === "fifo" ? "Orden de llegada" : "Mejor cota"} /
                      ${variableRule === "first" ? "Primer índice fraccionario" : "Mayor distancia al entero"}</th>
                      <td>x_${run.firstVariable}</td><td>${run.firstIntegerAt}</td><td>${run.solved}</td>
                      <td>${run.incumbent}</td><td>${number(run.trace.at(-1).gap)}</td></tr>`;
                  }))}</tbody>
                </table>
              </div>` : ""}
            </section>
          </div>
        `
      );
      const comparison = root.querySelector("[data-bnb-comparison]");
      comparison?.addEventListener("submit", (event) => {
        event.preventDefault();
        prediction = comparison.elements.namedItem("prediction").value.trim();
        if (!prediction) return;
        capacity = Number(comparison.elements.namedItem("capacity").value);
        compared = true;
        draw();
        root.querySelector("[data-bnb-comparison-result]")?.focus();
      });
      root.querySelector("[data-bnb-prev]")?.addEventListener("click", () => {
        if (idx > 0) {
          idx -= 1;
          draw();
        }
      });
      root.querySelector("[data-bnb-next]")?.addEventListener("click", () => {
        if (idx < BNB_STEPS.length - 1) {
          idx += 1;
          draw();
        }
      });
    }
    draw();
  }

  function mountO51Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Cotas de relajación en max vs. min</h3>
            <div class="opt-ex2-grid">
              <label>En un problema de <strong>maximización</strong>, la relajación lineal entrega:
                <select data-ex1-max aria-label="Cota en maximización">
                  <option value="">-- elegir --</option>
                  <option value="ub">Cota superior (Z*_entero &lt;= Z_LP)</option>
                  <option value="lb">Cota inferior (Z*_entero &gt;= Z_LP)</option>
                </select>
              </label>
              <label>En un problema de <strong>minimización</strong>, la relajación lineal entrega:
                <select data-ex1-min aria-label="Cota en minimización">
                  <option value="">-- elegir --</option>
                  <option value="ub">Cota superior</option>
                  <option value="lb">Cota inferior (Z*_entero &gt;= Z_LP)</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · Primera solución entera subóptima</h3>
            <p>En el árbol anterior, cuando el Nodo 1 encuentra <code>(3, 3)</code> con <code>Z = 39</code>, ¿por qué NO puede detenerse el algoritmo?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o51-ex2" value="ok" /> Porque el Nodo 2 (x1 &gt;= 4) aún está abierto y su cota superior (41.25) supera 39</label>
              <label><input type="radio" name="o51-ex2" value="bad" /> Porque siempre que se halla el primer entero ese es el óptimo</label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const mx = root.querySelector("[data-ex1-max]")?.value;
      const mn = root.querySelector("[data-ex1-min]")?.value;
      if (mx === "ub" && mn === "lb") {
        fb1.textContent = "Correcto: relajar restricciones de integralidad solo puede mejorar o igualar el objetivo, dando cota superior en max e inferior en min.";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = "Recuerda: al quitar x entero, el conjunto factible crece, así que el LP siempre es al menos tan bueno como el óptimo entero.";
        fb1.dataset.state = "err";
      }
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o51-ex2"]:checked')?.value;
      fb2.textContent = val === "ok"
        ? "Exacto: de hecho, al explorar N2 llegamos a N6 = (5, 0) con Z* = 40 > 39."
        : "No: el primer entero encontrado solo fija un incumbente inicial (cota inferior en max), no el óptimo global.";
      fb2.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o5-1"] = {
    introduccion: {
      lead: "Una relajación puede dar una fracción imposible de instalar. Divide el modelo en dos ramas que cubran todas las alternativas enteras.",
      sections: [
        { title: "Del modelo entero a un problema continuo", paragraphs: [
          "Si una relajación devuelve 2,4 equipos, separa las decisiones de hasta dos equipos de las de tres o más. Ninguna solución entera queda entre ambas ramas. Resuelve la relajación de cada una y compárala con la mejor decisión entera hallada. Así puedes dejar de explorar una rama que, incluso bajo condiciones más permisivas, no ofrece mejora.",
          "Un depósito puede instalar módulos completos. Cada módulo aporta cuatro unidades de beneficio y el presupuesto permite hasta dos unidades de un recurso por módulo. Hay cinco unidades del recurso. Vamos a usar una relajación para distinguir una cota de una compra realizable.",
          "Escribe ⟦max Z=4x⟧ con ⟦2x≤5⟧ y ⟦x⟧ entero no negativo. El valor cuatro es beneficio por módulo; el coeficiente dos refleja consumo por módulo. La restricción da una capacidad máxima y por eso se escribe con menor o igual.",
          "Elimina temporalmente el requisito entero. Con ⟦x=2.5⟧ la relajación agota el recurso y da diez. Es una cota superior porque todos los planes enteros pertenecen al problema relajado, aunque el plan fraccionario mismo no sea una compra válida.",
        ] },
        { title: "Construir y resolver las ramas", paragraphs: [
          "Ramifica en ⟦x≤2⟧ y ⟦x≥3⟧. Entre dos y tres no existe un entero. La primera rama tiene óptimo relajado dos y proporciona una compra válida de beneficio ocho. Esta compra es la incumbente, el mejor plan entero conocido.",
          "En la segunda rama, instalar al menos tres consume como mínimo seis, que supera cinco. Esa rama es infactible y se poda. En la primera ya alcanzaste su cota con un entero. Con ambas ramas resueltas, queda certificado el óptimo ocho.",
          "Con dos variables, obtener una solución entera en una rama solo termina esa rama. Otra puede tener una cota superior mayor que ocho y aún ser prometedora. Por eso se guarda la incumbente y se explora cualquier nodo cuya cota no permita descartarlo.",
          "Dibuja un árbol con el nodo raíz arriba. En cada nodo anota sus restricciones nuevas y, separadamente, el resultado relajado. Etiqueta la razón de poda: contradicción, solución entera que alcanza la cota, o una cota que no mejora la incumbente.",
        ] },
        { title: "Comparar cotas en el árbol", paragraphs: [
          "Sube el presupuesto a siete. La relajación da tres y medio con valor catorce. Las ramas se separan en hasta tres y desde cuatro. Predice el resultado antes de resolver: tres módulos consumen seis y aportan doce, mientras cuatro necesitan ocho y quedan fuera.",
          "Supón que necesitas elegir artículos enteros con un presupuesto de nueve. El primero cuesta cuatro y aporta seis. El segundo cuesta tres y aporta cuatro. La relajación favorece al primero por su mejor aporte unitario y usa dos y cuarto, con valor trece y medio. Si ramificas en esa cantidad, un hijo exige al menos tres primeros artículos. Eso cuesta doce y la rama es inviable aun antes de mirar el segundo artículo. El otro permite como máximo dos. En su relajación eliges dos primeros y con la unidad de presupuesto sobrante compras un tercio del segundo. La cota mejora, pero aún contiene una fracción.",
          "Si fijas el segundo en cero, la mejor solución de ese subcaso alcanza doce. En el otro hijo obliga a comprar al menos un segundo artículo. Eso deja como máximo seis de presupuesto para el primero. Ningún plan en ese hijo puede comprar dos primeros, porque dos primeros más un segundo cuestan once. Con uno del primero hay espacio para un segundo y sobra presupuesto insuficiente para otro. Con cero primeros caben tres segundos. La mejor de estas compras aporta doce y empata el incumbente. Observa que ramas distintas pueden alcanzar el mismo valor. La intención de encontrar una sola solución óptima permite cerrar el empate. Si necesitas enumerar todas las compras óptimas, conserva las ramas que puedan empatar.",
        ] },
      ],
      summary: [
        "Raíz: ⟦x=2,5⟧ en la relajación",
        "Ramas: ⟦x≤2⟧ o ⟦x≥3⟧",
        "Resultado entero: dos módulos, con ⟦Z=8⟧",
      ],
    },
    layoutMode: "grafico",
    preguntaInicial: {
      prompt: "¿Cómo garantiza el método de Ramificación y Acotamiento (Branch & Bound) el óptimo entero exacto sin enumerar todas las combinaciones?",
      context: "Resolvemos max Z = 8x1 + 5x2 sujeto a x1 + x2 <= 6, 9x1 + 5x2 <= 45, x1, x2 in Z_{>=0}, donde el primer entero encontrado (3, 3) con Z = 39 resulta subóptimo.",
    },
    visualizacion: {
      title: "Árbol interactivo de Ramificación y Acotamiento",
      summary: "Recorre los 7 nodos observando su solución LP, su cota, el cambio de incumbente (39 -> 40) y los tres motivos de poda.",
      interactiveMountId: "opt-o5-1-tree",
    },
    intuicion: "Cada nodo resuelve una relajación lineal (quitando la integralidad). Si la solución es fraccionaria en x_k = v, dividimos el espacio en dos ramas disjuntas (x_k <= floor(v) y x_k >= ceil(v)) sin perder ningún punto entero. Podamos una rama apenas resulta infactible, entera, o con cota peor o igual al incumbente actual.",
    notacion: {
      summary: "Reglas de cotas, ramificación y poda:",
      formula: "Relajación LP: cota superior UB (en max) / cota inferior LB (en min)\nRamificación en x_k = v fraccionario: x_k <= floor(v)  y  x_k >= ceil(v)\nMotivos de poda:\n  1) Infactibilidad (LP vacío)\n  2) Integralidad (solución entera -> actualiza incumbente si mejora)\n  3) Cota (en max: UB <= Z_inc; en min: LB >= Z_inc)",
      caption: "Estructura de Branch & Bound",
    },
    ejemploResuelto: {
      statement: "Resumen del árbol para max Z = 8x1 + 5x2:",
      steps: [
        "N0: (3.75, 2.25), UB = 41.25 -> ramifica x1 <= 3 (N1) y x1 >= 4 (N2).",
        "N1: (3, 3) entero -> primer incumbente Z_inc = 39 (subóptimo).",
        "N2: (4, 1.8), UB = 41 -> N4 (x2 >= 2) infactible; N3 (x2 <= 1) da (4.44, 1), UB = 40.56.",
        "N5 (x1 <= 4): Z = 37 <= 39 (poda por cota). N6 (x1 >= 5): (5, 0) entero con Z* = 40 > 39.",
      ],
      conclusion: "El óptimo entero certificado es (5, 0) con Z* = 40.",
    },
    practicaGuiada: {
      prompt: "Avanza paso a paso en el árbol superior y observa cuándo cambia el incumbente de 39 a 40.",
      hint: "Fíjate en los tres colores/estados de poda: integralidad, infactibilidad y cota.",
    },
    ejerciciosMountId: "opt-o5-1-ejercicios",
    resumen: [
      { title: "Relajación y cotas", text: "La relajación lineal entrega una cota optimista en cada nodo." },
      { title: "Cuándo se certifica el óptimo", text: "La primera solución entera encontrada puede ser subóptima; solo se certifica el óptimo cuando no quedan nodos abiertos con cota mejor que el incumbente." },
    ],
    cierre: "En O5-2 cerrarás el módulo justificando rigurosamente cuándo la exploración restante no puede mejorar el incumbente.",
    nextLesson: { id: "opt-o5-2", label: "Continuar con O5-2: Justificación de poda y optimalidad →" },
    mount(article) {
      mountBnBTreeExplorer(article.querySelector("#opt-o5-1-tree"));
      mountO51Exercises(article.querySelector("#opt-o5-1-ejercicios"));
    },
  };

  function mountO52Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio de cierre · Justifica que la exploración restante no puede mejorar</h3>
            <p>En un problema de <strong>minimización</strong> entera (<code>min Z</code>), ya encontraste una solución entera factible con costo <code>Z_inc = 120</code>. Quedan dos subproblemas abiertos en la frontera del árbol: <strong>Nodo A</strong> con relajación lineal <code>LB_A = 124.5</code> y <strong>Nodo B</strong> con <code>LB_B = 120.0</code> (y coeficientes de costo enteros). ¿Por qué puedes detenerte y certificar <code>Z* = 120</code> sin seguir ramificando A ni B?</p>
            <div class="opt-ex2-grid">
              <label>Justificación para Nodo A (<code>LB_A = 124.5</code>):
                <select data-ex-a aria-label="Justificación Nodo A">
                  <option value="">-- elegir --</option>
                  <option value="ok">Ninguna solución entera dentro de A puede costar menos que su relajación 124.5 &gt; 120</option>
                  <option value="no">Porque 124.5 es fraccionario</option>
                </select>
              </label>
              <label>Justificación para Nodo B (<code>LB_B = 120.0</code>):
                <select data-ex-b aria-label="Justificación Nodo B">
                  <option value="">-- elegir --</option>
                  <option value="ok">Toda solución entera en B tendrá costo &gt;= 120.0, así que jamás mejorará estrictamente a Z_inc = 120</option>
                  <option value="no">Porque B es infactible</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-close>Validar justificación final</button>
            <p class="opt-feedback" data-fb-close aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb = root.querySelector("[data-fb-close]");
    root.querySelector("[data-check-close]")?.addEventListener("click", () => {
      const a = root.querySelector("[data-ex-a]")?.value;
      const b = root.querySelector("[data-ex-b]")?.value;
      if (a === "ok" && b === "ok") {
        fb.textContent = "Justificación completa: como todo descendiente de un nodo hereda la cota de su relajación LP (LB >= 120), ningún subproblema restante puede producir un entero con Z < 120. Optimalidad global certificada.";
        fb.dataset.state = "ok";
      } else {
        fb.textContent = "Recuerda: en minimización, LB es una cota inferior válida para todas las soluciones enteras del subárbol; si LB >= Z_inc, el subárbol no puede mejorar el incumbente.";
        fb.dataset.state = "err";
      }
    });
  }

  PyBook.optLessonSpecs["opt-o5-2"] = {
    introduccion: {
      lead: "Distingue el costo de un plan que ya puedes usar del costo que una rama todavía podría alcanzar. Esa comparación justifica la poda.",
      sections: [
        { title: "Incumbente y cotas en minimización", paragraphs: [
          "En minimización, una relajación puede subestimar el costo de una rama. Si aun esa estimación resulta más cara que un plan entero que ya tienes, puedes descartar la rama. En maximización inviertes la comparación. Anota qué cota pertenece a cada nodo y qué costo corresponde al plan real.",
          "Un responsable ya encontró una configuración entera que cuesta cincuenta. Quedan tres ramas por revisar. Sus relajaciones dan cotas inferiores de cuarenta y cinco, cincuenta y cinco y cincuenta. La pregunta es qué trabajo falta para certificar una decisión óptima.",
          "La incumbente es el plan entero conocido de cincuenta. Cada cota inferior proviene de resolver un problema con reglas más permisivas que las del nodo entero. El costo real de cualquier plan entero de ese nodo es al menos el valor de la relajación.",
          "Poda la rama con cota cincuenta y cinco: todos sus planes cuestan al menos ese valor, que ya supera cincuenta. También puedes podar la rama con cota igual a cincuenta si solo necesitas un óptimo. Si buscas enumerar empates, esa rama merece atención.",
        ] },
        { title: "Cuándo se puede cerrar una rama", paragraphs: [
          "La cota cuarenta y cinco no demuestra que exista un plan entero de ese costo. Solo indica que la relajación todavía admite una posible mejora. Ramifica o refuerza el modelo. Supón que los hijos entregan uno infactible y otro con un óptimo entero de cuarenta y ocho.",
          "Actualiza la incumbente a cuarenta y ocho. El hijo infactible se elimina y el hijo entero queda resuelto si ese mismo valor alcanzó la cota de su relajación. Las ramas que ya podaste siguen sin poder mejorar: sus cotas eran al menos cincuenta.",
          "En maximización inviertes el sentido. La relajación sobreestima el mejor beneficio de una rama. Si la incumbente vale cincuenta, puedes podar una rama cuya cota superior es cuarenta y cinco. Una cota superior de cincuenta y cinco obliga a seguir si quieres demostrar optimalidad.",
          "Antes de detenerte, registra qué estados quedan abiertos. Para minimización, el menor límite inferior entre las ramas abiertas caracteriza cuán baja podría ser una solución aún desconocida. La diferencia con la incumbente permite informar una brecha incluso si te quedas sin tiempo.",
        ] },
        { title: "Brecha y regla de parada", paragraphs: [
          "Con incumbente de cuarenta y ocho y única rama abierta con límite cuarenta y seis, la mejora posible es como máximo dos. Si un informe dice «encontramos el óptimo» en ese estado, corrígelo: encontró un plan factible y tiene una garantía de cercanía, pero aún no probó el óptimo.",
          "Para ver el efecto de un límite de tiempo, cambia a un problema de maximización. Hay un plan entero de valor ochenta y quedan dos ramas cuyas relajaciones producen noventa y ochenta y cuatro. El plan entero constituye una cota inferior global porque demuestra que se puede alcanzar ochenta. Cada relajación amplía el conjunto de su rama y devuelve, en cambio, una cota superior para ese subconjunto. Para anunciar la mejor cota superior global debes tomar el máximo de las ramas vivas y del incumbente. En este momento es noventa. Si paras, lo más que podrías ganar continuando la búsqueda son diez unidades.",
          "Supón que al abrir la primera rama encuentras un nuevo plan entero de ochenta y seis y cierras sus hijos. La segunda rama queda inmediatamente descartada porque su cota de ochenta y cuatro es inferior a un valor ya alcanzado. Las dos cotas globales coinciden en ochenta y seis. Explica esta actualización con el árbol delante. Un plan nuevo puede volver irrelevante una rama que todavía no visitaste, aunque ninguno de sus datos haya cambiado. Antes de declarar óptimo un plan devuelto por tiempo agotado, guarda el sentido del objetivo, ambas cotas y la diferencia entre ellas.",
        ] },
      ],
      summary: [
        "Incumbente inicial: costo 50",
        "Cota 55: la rama no ofrece mejora",
        "Cota 45: aún puede contener un plan mejor",
      ],
    },
    layoutMode: "estandar",
    preguntaInicial: {
      prompt: "¿Cómo justificamos matemáticamente que podar por cota no descarta nunca el óptimo global?",
      context: "Analizamos el criterio de poda en minimización y maximización cuando aún quedan nodos abiertos en el árbol.",
    },
    intuicion: "Cada rama agrega una restricción nueva (x_k <= floor(v) o x_k >= ceil(v)), por lo que el conjunto factible de un hijo siempre es un subconjunto del padre. En consecuencia, en maximización las cotas superiores solo pueden bajar o mantenerse, y en minimización las cotas inferiores solo pueden subir o mantenerse.",
    notacion: {
      summary: "Teorema de poda por cota:",
      formula: "Maximización: si Z_LP(nodo) <= Z_inc, entonces todo entero x en nodo cumple Z(x) <= Z_LP(nodo) <= Z_inc.\nMinimización: si Z_LP(nodo) >= Z_inc, entonces todo entero x en nodo cumple Z(x) >= Z_LP(nodo) >= Z_inc.",
      caption: "Certificado de optimalidad por acotamiento",
    },
    ejemploResuelto: {
      statement: "Supón un incumbente Z_inc = 120 en minimización y un nodo abierto con LB = 124.5:",
      steps: [
        "Cualquier descendiente agrega restricciones, luego su óptimo LP es >= 124.5.",
        "Por lo tanto, ninguna solución entera en ese subárbol puede bajar de 124.5, quedando estrictamente peor que 120.",
      ],
      conclusion: "Podar el nodo por cota ahorra explorar todo su subárbol con 100% de certeza matemática.",
    },
    visualizacion: {
      title: "Certificado de optimalidad",
      summary: "Cuando max(UB abiertos) <= Z_inc (en max) o min(LB abiertos) >= Z_inc (en min), el gap es cero.",
    },
    practicaGuiada: {
      prompt: "Completa el ejercicio de cierre justificando la poda de los nodos restantes.",
      hint: "Relaciona la cota inferior LB con el incumbente Z_inc = 120.",
    },
    ejerciciosMountId: "opt-o5-2-ejercicios",
    resumen: [
      { title: "Efecto de ramificar", text: "Agregar restricciones de ramificación nunca mejora el valor de la relajación LP." },
      { title: "Certificado de optimalidad", text: "Cuando todas las ramas restantes tienen cota peor o igual al incumbente, queda demostrado que el incumbente es óptimo global." },
    ],
    cierre: "Completaste O5 · Relajación, cotas y ramificación y acotamiento. En O6 practicarás propagación de dominios y búsqueda con retroceso.",
    nextLesson: { id: "opt-o6-1", label: "Continuar con O6-1 →" },
    mount(article) {
      mountO52Exercises(article.querySelector("#opt-o5-2-ejercicios"));
    },
  };
})();
