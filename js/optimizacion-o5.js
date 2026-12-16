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

  function mountBnBTreeExplorer(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    let idx = 0;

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
          </div>
        `
      );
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
    introduccion: ["Relajar la integridad permite calcular una cota para un problema entero. Si la solución es fraccionaria, divide el problema en dos regiones que sí cubran todas las decisiones enteras. Usa las cotas para decidir qué ramas merecen explorarse.", "Si una relajación devuelve 2,4 equipos, separa las decisiones de hasta dos equipos de las de tres o más. Ninguna solución entera queda entre ambas ramas. Resuelve la relajación de cada una y compárala con la mejor decisión entera hallada. Así puedes dejar de explorar una rama que, incluso bajo condiciones más permisivas, no ofrece mejora."],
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
    introduccion: ["Encontrar una solución entera permite comparar, pero aún queda justificar por qué ninguna rama puede mejorarla. Recorre las cotas pendientes y compara cada una con la mejor solución factible conocida.", "En minimización, una relajación puede subestimar el costo de una rama. Si aun esa estimación resulta más cara que un plan entero que ya tienes, puedes descartar la rama. En maximización inviertes la comparación. Anota qué cota pertenece a cada nodo y qué costo corresponde al plan real."],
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
