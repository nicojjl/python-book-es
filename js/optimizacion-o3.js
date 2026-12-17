(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  const O31_TABLEAUS = [
    {
      stepTitle: "Iteración 0 · Base inicial {s_1, s_2} ↔ Vértice (0, 0)",
      vertex: "(x_1, x_2) = (0, 0), s_1 = 16, s_2 = 14, Z = 0",
      decision: "x_1 tiene el costo reducido más negativo (-60). Entra x_1; razones: 16/2 = 8 y 14/1 = 14 -> sale s_1 (pivote = 2).",
      headers: ["Base", "x_1", "x_2", "s_1", "s_2", "LD", "Razón"],
      pivotRow: 0,
      pivotCol: 1,
      rows: [
        ["s_1", "2", "1", "1", "0", "16", "16/2 = 8 (sale)"],
        ["s_2", "1", "2", "0", "1", "14", "14/1 = 14"],
        ["Z", "-60", "-50", "0", "0", "0", "—"],
      ],
    },
    {
      stepTitle: "Iteración 1 · Base {x_1, s_2} ↔ Vértice (8, 0)",
      vertex: "(x_1, x_2) = (8, 0), s_1 = 0, s_2 = 6, Z = 480",
      decision: "x_2 aún tiene coeficiente negativo (-20) en fila Z. Entra x_2; razones: 8/0.5 = 16 y 6/1.5 = 4 -> sale s_2 (pivote = 1.5).",
      headers: ["Base", "x_1", "x_2", "s_1", "s_2", "LD", "Razón"],
      pivotRow: 1,
      pivotCol: 2,
      rows: [
        ["x_1", "1", "0.5", "0.5", "0", "8", "8/0.5 = 16"],
        ["s_2", "0", "1.5", "-0.5", "1", "6", "6/1.5 = 4 (sale)"],
        ["Z", "0", "-20", "30", "0", "480", "—"],
      ],
    },
    {
      stepTitle: "Iteración 2 (Tabla final) · Base {x_1, x_2} ↔ Vértice óptimo (6, 4)",
      vertex: "(x_1, x_2) = (6, 4), s_1 = 0, s_2 = 0, Z* = 560",
      decision: "Todos los coeficientes de la fila Z son >= 0 (0, 0, 70/3, 40/3). Criterio de parada alcanzado: óptimo único.",
      headers: ["Base", "x_1", "x_2", "s_1", "s_2", "LD", "Razón"],
      pivotRow: -1,
      pivotCol: -1,
      rows: [
        ["x_1", "1", "0", "2/3", "-1/3", "6", "—"],
        ["x_2", "0", "1", "-1/3", "2/3", "4", "—"],
        ["Z", "0", "0", "70/3", "40/3", "560", "Óptimo"],
      ],
    },
  ];

  function mountSimplexTableauExplorer(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    let idx = 0;
    const stage = document.createElement("div");
    const live = document.createElement("p");
    live.className = "opt-lp-status";
    live.setAttribute("role", "status");
    live.setAttribute("aria-atomic", "true");
    root.replaceChildren(stage, live);

    function draw() {
      const t = O31_TABLEAUS[idx];
      const rowsHtml = t.rows.map((r, rIdx) => {
        const cells = r.map((cell, cIdx) => {
          const isPivot = rIdx === t.pivotRow && cIdx === t.pivotCol;
          const isPivotRow = rIdx === t.pivotRow;
          const isPivotCol = cIdx === t.pivotCol;
          const cls = isPivot
            ? "opt-pivot-cell"
            : isPivotRow || isPivotCol
              ? "opt-pivot-cross"
              : "";
          if (cIdx === 0) return html`<th scope="row" class="${cls}">${cell}</th>`;
          return html`<td class="${cls}">${cell}${isPivot ? html`<span class="sr-only"> · Pivote</span>` : ""}</td>`;
        });
        return html`<tr class="${rIdx === t.rows.length - 1 ? "opt-z-row" : ""}">${cells}</tr>`;
      });

      PyBook.setSafeHtml(
        stage,
        html`
          <div class="opt-simplex-explorer">
            <div class="opt-guided-actions">
              <button type="button" class="code-btn" data-sx-prev ${raw(idx === 0 ? "disabled" : "")}>← Pivote anterior</button>
              <button type="button" class="code-btn opt-primary-btn" data-sx-next ${raw(idx === O31_TABLEAUS.length - 1 ? "disabled" : "")}>Siguiente pivote →</button>
              <span class="opt-sx-badge">Paso ${idx + 1} / ${O31_TABLEAUS.length}</span>
            </div>
            <p class="opt-sx-title"><strong>${t.stepTitle}</strong></p>
            <p class="opt-sx-vertex">Vértice asociado en O2: <code>${t.vertex}</code></p>
            <div class="opt-table-wrap" tabindex="0" role="region" aria-label="Tabla de simplex desplazable">
              <table class="opt-table opt-simplex-table">
                <caption>Tabla de simplex · Paso ${idx + 1} de ${O31_TABLEAUS.length}</caption>
                <thead>
                  <tr>${t.headers.map((h) => html`<th scope="col">${h}</th>`)}</tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          </div>
        `
      );
      live.textContent = `Paso ${idx + 1}. ${t.decision}`;
      function restoreFocus(selector, fallback) {
        const control = stage.querySelector(selector);
        (control.disabled ? stage.querySelector(fallback) : control).focus();
      }
      stage.querySelector("[data-sx-prev]")?.addEventListener("click", () => {
        if (idx > 0) {
          idx -= 1;
          draw();
          restoreFocus("[data-sx-prev]", "[data-sx-next]");
        }
      });
      stage.querySelector("[data-sx-next]")?.addEventListener("click", () => {
        if (idx < O31_TABLEAUS.length - 1) {
          idx += 1;
          draw();
          restoreFocus("[data-sx-next]", "[data-sx-prev]");
        }
      });
    }
    draw();
  }

  const O31_ANIMATION = {
    id: "opt-o3-1-anim",
    title: "Vínculo entre cada pivote Simplex y los vértices de O2",
    eyebrow: "Animación paso a paso",
    kind: "compare",
    steps: [
      {
        say: "De la forma canónica de O2 pasamos a forma estándar sumando holguras s_1, s_2 >= 0.",
        items: [
          { label: "Decisión matemática", detail: "Convertir 2x_1+x_2<=16 y x_1+2x_2<=14 en igualdades con s_1, s_2 >= 0.", active: true },
          { label: "Estado del algoritmo", detail: "Base inicial {s_1, s_2} => x_1 = 0, x_2 = 0, s_1 = 16, s_2 = 14, Z = 0." },
          { label: "Por qué cambia el estado", detail: "Esta SBF inicial coincide exactamente con el vértice (0, 0) de O2." },
        ],
        textAlternative: "Paso 1: Al sumar variables de holgura s_1 y s_2, el origen (0, 0) queda representado por la base inicial {s_1, s_2} con Z = 0.",
      },
      {
        say: "Primer pivote: entra x_1 y la razón mínima expulsa a s_1.",
        items: [
          { label: "Decisión matemática", detail: "Elegir x_1 (coeficiente -60) y calcular min(16/2, 14/1) = 8.", active: true },
          { label: "Estado del algoritmo", detail: "Base {x_1, s_2} => (x_1, x_2) = (8, 0), s_2 = 6, Z = 480." },
          { label: "Por qué cambia el estado", detail: "Al llevar s_1 a 0, el punto avanza por el eje x_1 hasta chocar con R1 en el vértice (8, 0)." },
        ],
        textAlternative: "Paso 2: El primer pivote mueve la solución desde (0, 0) hasta el vértice adyacente (8, 0) donde R1 se vuelve activa (s_1 = 0) y Z sube a 480.",
      },
      {
        say: "Segundo pivote: entra x_2 y la razón mínima expulsa a s_2.",
        items: [
          { label: "Decisión matemática", detail: "Elegir x_2 (coeficiente -20) y calcular min(8/0.5, 6/1.5) = 4.", active: true },
          { label: "Estado del algoritmo", detail: "Base {x_1, x_2} => (x_1, x_2) = (6, 4), s_1 = 0, s_2 = 0, Z* = 560." },
          { label: "Por qué cambia el estado", detail: "Al hacer s_2 = 0, recorremos la arista de R1 hasta la intersección con R2 en (6, 4)." },
        ],
        textAlternative: "Paso 3: El segundo pivote camina por la arista 2x_1 + x_2 = 16 desde (8, 0) hasta el vértice óptimo (6, 4) con Z* = 560.",
      },
    ],
  };

  function mountO31Guided(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-guided-check">
          <p><strong>Comprueba antes de seguir:</strong> En la Iteración 0, la columna de <code>x_1</code> tiene coeficientes <code>2</code> (fila <code>s_1 = 16</code>) y <code>1</code> (fila <code>s_2 = 14</code>). ¿Qué variable sale de la base y por qué?</p>
          <div class="opt-guided-actions">
            <button type="button" class="code-btn" data-g-ans="ok">Sale s_1 porque 16/2 = 8 &lt; 14/1 = 14</button>
            <button type="button" class="code-btn" data-g-ans="max">Sale s_2 porque 14/1 = 14 es mayor</button>
            <button type="button" class="code-btn" data-g-ans="neg">No sale ninguna</button>
          </div>
          <p class="opt-feedback" aria-live="polite"></p>
        </div>
      `
    );
    const fb = root.querySelector(".opt-feedback");
    root.querySelectorAll("[data-g-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.gAns;
        if (k === "ok") {
          fb.textContent = "Correcto: la razón mínima (8) evita que otra variable básica se vuelva negativa al aumentar x_1.";
          fb.dataset.state = "ok";
        } else {
          fb.textContent = "Error: si dejáramos crecer x_1 hasta 14, entonces s_1 = 16 - 2(14) = -12 < 0 (infactible). Siempre manda la razón mínima positiva.";
          fb.dataset.state = "err";
        }
      });
    });
  }

  function mountO31Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Forma estándar con holguras y excesos</h3>
            <p>¿Cómo se convierte la restricción <code>3x_1 + x_2 &gt;= 12</code> a forma estándar con variables no negativas?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o31-ex1" value="slack" /> 3x_1 + x_2 + s_1 = 12, con s_1 &gt;= 0</label>
              <label><input type="radio" name="o31-ex1" value="ok" /> 3x_1 + x_2 - e1 = 12, con e1 &gt;= 0 (variable de exceso)</label>
              <label><input type="radio" name="o31-ex1" value="none" /> 3x_1 + x_2 = 12</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · Interpretación de la tabla final</h3>
            <p>En la tabla final de O2, la fila <code>Z</code> muestra <code>Z + (70/3) s_1 + (40/3) s_2 = 560</code>. ¿Qué significan <code>70/3</code> y <code>40/3</code>?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o31-ex2" value="ok" /> Los precios sombra (valor marginal por unidad adicional de recurso R1 y R2)</label>
              <label><input type="radio" name="o31-ex2" value="bad" /> Las holguras restantes de s_1 y s_2</label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o31-ex1"]:checked')?.value;
      fb1.textContent = val === "ok"
        ? "Correcto: como el lado izquierdo es mayor o igual a 12, se resta un exceso e1 >= 0 para alcanzar la igualdad."
        : "Revisa el signo: sumar s_1 >= 0 impondría 3x_1 + x_2 <= 12, invirtiendo la desigualdad.";
      fb1.dataset.state = val === "ok" ? "ok" : "err";
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o31-ex2"]:checked')?.value;
      fb2.textContent = val === "ok"
        ? "Correcto: los coeficientes de s_1 y s_2 en la fila Z final indican cuánto crece Z* por cada unidad extra de cada restricción."
        : "En el óptimo s_1 = 0 y s_2 = 0 (ambas no básicas); 70/3 y 40/3 son sus precios sombra en la fila Z.";
      fb2.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o3-1"] = {
    lessonPilot: {"motivation": "Un operador reasigna dos servicios a enlaces compartidos. ¿Cómo sabemos qué recurso se agota primero al aumentar uno de los flujos?", "error": "Elegir la fila con mayor lado derecho ignora cuántas unidades de recurso se gastan al aumentar la entrante.", "recap": ["Agrega holguras no negativas", "Elige una columna que mejore Z", "Divide solo por coeficientes positivos", "La razón mínima mantiene factibilidad", "Recalcula todas las variables básicas"], "ticket": [["¿En qué fila se agota antes el recurso?", "En la primera porque 10/2=5."], ["¿Qué punto del plano representa la nueva base?", "(5,0)."], ["¿El primer pivote certifica el óptimo?", "Solo si los costos reducidos restantes ya no permiten mejorar."]]},
    introduccion: {
      lead: "El simplex recorre vértices mediante operaciones de fila. Cada holgura indica cuánto recurso sigue disponible para avanzar.",
      sections: [
        { title: "Variables de holgura y base inicial", paragraphs: [
          "Si una fila dice que se pueden gastar hasta ocho horas, agrega una variable para las horas que sobran. Empezar sin producir deja ocho horas de holgura. Cuando una variable de producción aumenta, algunas holguras bajan. La razón mínima identifica cuál se agotará primero. En ese punto cambias la base y actualizas todas las filas manteniendo ecuaciones equivalentes.",
          "Una microfábrica quiere maximizar el aporte de dos producciones continuas. El primer recurso permite ocho unidades de consumo y el segundo seis. Construiremos una primera tabla a partir de los recursos sobrantes y comprobaremos qué vértice representa un pivote.",
          "Usa ⟦x_1,x_2⟧ para las producciones. El primer recurso requiere dos unidades por pieza del primero y una del segundo. El segundo recurso requiere una unidad por pieza de cada tipo. La utilidad es tres y dos por pieza.",
          "Escribe ⟦2x_1+x_2≤8⟧ y ⟦x_1+x_2≤6⟧. El lado izquierdo mide consumo. Suma holguras ⟦s_1,s_2⟧ para completar cada capacidad exactamente. Las holguras son lo que sobraría, de modo que deben tener valores no negativos.",
        ] },
        { title: "La razón mínima y el primer pivote", paragraphs: [
          "Al fijar ambas producciones en cero, las holguras valen ocho y seis. Esta solución es factible y las holguras forman su base. Escribe la tercera fila como ⟦Z-3x_1-2x_2=0⟧ para usar la convención de la tabla de la clase.",
          "Con esa convención, el coeficiente negativo frente a la primera producción señala una mejora posible. Si subes solo esa cantidad, la primera holgura se agota a cuatro y la segunda a seis. La razón mínima es cuatro: avanzar más haría negativa la primera holgura.",
          "Divide la primera fila por dos para despejar la variable entrante. Luego elimina esa variable de las otras filas mediante sustitución. El nuevo punto tiene ⟦x_1=4⟧, ⟦x_2=0⟧, primera holgura cero y segunda holgura dos. El objetivo vale doce.",
          "Todavía puedes producir algo del segundo tipo. Mantén activa la primera capacidad y sustituye ⟦x_1=(8-x_2)/2⟧. El objetivo pasa a ⟦12+x_2/2⟧. La otra capacidad permite llegar hasta ⟦x_2=4⟧, con ⟦x_1=2⟧ y objetivo catorce.",
        ] },
        { title: "Un cambio de base visto en el plano", paragraphs: [
          "Comprueba el resultado evaluando también ⟦(0,6)⟧, que da doce, y el origen. El gráfico confirma el recorrido de la tabla. Para repetir, cambia el aporte del segundo producto a tres. Después del primer pivote sigue habiendo mejora hacia el segundo eje.",
          "Prueba una tabla inicial alternativa. Un taller fabrica dos artículos con beneficios tres y dos. Comparte un recurso con cuatro unidades disponibles y el primer artículo tiene un tope adicional de dos. Introduce una holgura por fila. En el primer recurso la holgura es cuatro menos la suma de las dos producciones. En el segundo es dos menos la cantidad del primer artículo. Con ambas producciones en cero, empiezas con holguras de cuatro y dos. Haz entrar el primer artículo porque gana tres por unidad. La primera holgura se agotaría al llegar a cuatro y la segunda al llegar a dos. El menor cociente permite dos y deja al segundo artículo en cero.",
          "Ahora despeja la cantidad del primero como dos menos la segunda holgura. Sustituye en el balance del recurso compartido. Su holgura queda como dos más la segunda holgura menos la cantidad del segundo artículo. Con la segunda holgura fija en cero puedes agregar dos del segundo antes de agotar el recurso compartido. Al despejar esta segunda producción y sustituirla en el objetivo, el beneficio queda igual a diez menos dos veces la holgura compartida y menos una vez la otra. Ambas holguras son cantidades no negativas. Aumentarlas solo reduce el beneficio. Eso prueba algebraicamente la misma afirmación que sugería la figura. El taller alcanza diez fabricando dos de cada producto y ocupando ambas capacidades completas.",
        ] },
      ],
      summary: [
        "Inicio: producción cero y holguras de 8 y 6",
        "Entrada: variable con mejora en la fila objetivo",
        "Salida: recurso que se agota primero",
      ],
    },
    layoutMode: "simplex",
    preguntaInicial: {
      prompt: "¿Cómo traduce el método Simplex cada vértice y arista de O2 en operaciones algebraicas sobre una tabla?",
      context: "Tomamos el mismo problema de centro de datos de O2 (max Z = 60x_1 + 50x_2 sujeto a 2x_1 + x_2 <= 16, x_1 + 2x_2 <= 14, x_1, x_2 >= 0) y seguimos su recorrido desde (0, 0) hasta (6, 4).",
    },
    ejemploResuelto: {
      statement: "Convertimos a forma estándar (2x_1 + x_2 + s_1 = 16, x_1 + 2x_2 + s_2 = 14) y ejecutamos 2 pivotes:",
      steps: [
        "Base {s_1, s_2} en (0, 0): entra x_1 (-60), sale s_1 (razón min(16/2, 14/1) = 8) -> vértice (8, 0), Z = 480.",
        "Base {x_1, s_2} en (8, 0): entra x_2 (-20), sale s_2 (razón min(8/0.5, 6/1.5) = 4) -> vértice (6, 4), Z* = 560.",
      ],
      conclusion: "Cada pivote intercambia 1 variable básica por 1 no básica, moviendo la SBF de un vértice a otro adyacente hasta la tabla final.",
    },
    visualizacion: {
      title: "Tabla Simplex interactiva (vinculada a los vértices de O2)",
      summary: "Avanza y retrocede entre las 3 tablas observando la columna entrante, la razón mínima, el pivote y el vértice correspondiente.",
      interactiveMountId: "opt-o3-1-tableau",
    },
    notacion: {
      summary: "Reglas de forma estándar, SBF y pivoteo:",
      formula: "Forma estándar: Ax = b, x >= 0 (<= suma holgura +s_i; >= resta exceso -e_i)\nSBF: m variables básicas >= 0, (n - m) no básicas = 0\nEntrante (max): min c_j_bar < 0\nSaliente: argmin_{a_ik > 0} (b_i / a_ik)",
      caption: "Elementos del paso Simplex",
    },
    intuicion: "En lugar de enumerar todos los vértices como en O2, el Simplex empieza en un vértice factible conocido (el origen cuando todas las restricciones son <= con b >= 0) y en cada pivote camina por una arista que mejora Z sin abandonar la región factible.",
    practicaGuiada: {
      prompt: "Comprueba por qué la prueba de razón mínima elige el menor cociente positivo:",
      interactiveMountId: "opt-o3-1-prac",
      hint: "Si eliges una razón mayor, la otra fila queda con lado derecho negativo.",
    },
    ejerciciosMountId: "opt-o3-1-ejercicios",
    resumen: [
      { title: "Forma estándar", text: "Las restricciones <= suman holgura (+s); las >= restan exceso (-e)." },
      { title: "Pivote y factibilidad", text: "Cada pivote conserva factibilidad (razón mínima) y mejora Z (variable entrante con costo reducido negativo en fila Z)." },
      { title: "Lectura de la tabla final", text: "La tabla final entrega la SBF óptima y los precios sombra en las columnas de holgura." },
    ],
    cierre: "Ya dominas la mecánica del Simplex en el ejemplo de O2. En O3-2 resolveremos problemas nuevos de 3 variables, revisaremos criterios de parada y veremos cuándo hace falta inicialización.",
    nextLesson: { id: "opt-o3-2", label: "Continuar con O3-2: Criterios de parada e inicialización →" },
    mount(article) {
      mountSimplexTableauExplorer(article.querySelector("#opt-o3-1-tableau"));
      mountO31Guided(article.querySelector("#opt-o3-1-prac"));
      mountO31Exercises(article.querySelector("#opt-o3-1-ejercicios"));
    },
  };

  const O32_ANIMATION = {
    id: "opt-o3-2-anim",
    title: "Simplex en 3 variables y criterios de parada",
    eyebrow: "Animación paso a paso",
    kind: "compare",
    steps: [
      {
        say: "Problema nuevo de 3 variables (enlaces de fibra x_1, x_2, x_3): partimos en base {s_1, s_2}.",
        items: [
          { label: "Decisión matemática", detail: "max Z = 30x_1 + 40x_2 + 20x_3 sujeto a x_1+2x_2+x_3<=12, 2x_1+x_2+x_3<=10.", active: true },
          { label: "Estado de la tabla", detail: "Fila Z: (-30, -40, -20, 0, 0 | 0). Entra x_2, sale s_1 (12/2 = 6 < 10/1)." },
          { label: "Por qué cambia el estado", detail: "x_2 aporta la mayor tasa de mejora por unidad (40)." },
        ],
        textAlternative: "Paso 1: En el nuevo modelo de 3 variables, la tabla inicial elige x_2 como entrante (-40) y s_1 como saliente (razón 6).",
      },
      {
        say: "Segundo pivote: entra x_1 (-10) y sale s_2 (razón 4 / 1.5 = 8/3).",
        items: [
          { label: "Decisión matemática", detail: "Pivotear en fila 2 columna x_1 (1.5) para eliminar -10 de fila Z.", active: true },
          { label: "Estado de la tabla", detail: "x_1 = 8/3, x_2 = 14/3, x_3 = 0, Z* = 800/3 (~266.67)." },
          { label: "Por qué cambia el estado", detail: "Fila Z final: (0, 0, 10/3, 50/3, 20/3 | 800/3), todos >= 0 -> parada por optimalidad." },
        ],
        textAlternative: "Paso 2: Tras pivotear en x_1, todos los costos reducidos en la fila Z quedan >= 0 (10/3, 50/3, 20/3), alcanzando el óptimo único Z* = 800/3.",
      },
      {
        say: "Criterios de parada y necesidad de inicialización cuando el origen es infactible.",
        items: [
          { label: "Decisión matemática", detail: "Detenerse por optimalidad (fila Z >= 0), múltiples óptimos (no básica con 0) o no acotación (columna <= 0).", active: true },
          { label: "Estado de la tabla", detail: "Si hay restricciones >= o = con b > 0, el origen x=0 viola la factibilidad." },
          { label: "Por qué cambia el estado", detail: "En esos casos no hay identidad factible inmediata y se requiere un procedimiento de inicialización." },
        ],
        textAlternative: "Paso 3: Además de parar por óptimo o no acotación, si el modelo incluye restricciones >= o =, el origen ya no es una SBF y se necesita inicialización previa.",
      },
    ],
  };

  function mountO32Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Diagnóstico de criterio de parada</h3>
            <p>En una tabla Simplex (maximización), la variable <code>x_3</code> tiene coeficiente <code>-5</code> en la fila <code>Z</code>, pero toda su columna en las restricciones es <code>&lt;= 0</code> (<code>-2</code> y <code>0</code>). ¿Qué concluyes?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o32-ex1" value="opt" /> Se alcanzó el óptimo</label>
              <label><input type="radio" name="o32-ex1" value="ok" /> El problema es no acotado (no hay pivote positivo para razón mínima)</label>
              <label><input type="radio" name="o32-ex1" value="mult" /> Hay múltiples óptimos</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · ¿Cuándo falta inicialización?</h3>
            <p>¿Cuál de estos modelos NO puede arrancar directamente con el origen <code>x = 0</code> como SBF inicial?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o32-ex2" value="a" /> max Z = 5x_1 + 4x_2 sujeto a x_1 + x_2 &lt;= 10, 2x_1 + x_2 &lt;= 16, x &gt;= 0</label>
              <label><input type="radio" name="o32-ex2" value="ok" /> min Z = 5x_1 + 4x_2 sujeto a x_1 + x_2 &gt;= 8, 2x_1 + x_2 &lt;= 16, x &gt;= 0</label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o32-ex1"]:checked')?.value;
      fb1.textContent = val === "ok"
        ? "Correcto: x_3 puede crecer indefinidamente mejorando Z sin volver negativa ninguna variable básica."
        : "Si no existen entradas positivas a_ik > 0 en la columna entrante, no hay tope para x_3: el objetivo es no acotado.";
      fb1.dataset.state = val === "ok" ? "ok" : "err";
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o32-ex2"]:checked')?.value;
      fb2.textContent = val === "ok"
        ? "Correcto: x_1 + x_2 >= 8 deja e1 = -8 < 0 en x = 0, por lo que el origen es infactible y requiere inicialización."
        : "En el primer modelo todas las restricciones son <= con lado derecho positivo, así que el origen sí es SBF.";
      fb2.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o3-2"] = {
    advancedNote: {
      title: "Empate y ciclaje en una tabla real",
      paragraphs: [
        "En ⟦2x_1+x_2≤8⟧ y ⟦x_1+x_2≤4⟧, entrar con x₁ produce razones 8/2 y 4/1. Ambas valen cuatro. Las dos holguras se anulan al llegar a (4,0); el desempate decide qué variable básica sale.",
        "El ejemplo de Beale maximiza ⟦10x_1-57x_2-9x_3-24x_4⟧ con variables no negativas. Sus límites son ⟦0,5x_1-5,5x_2-2,5x_3+9x_4≤0⟧, ⟦0,5x_1-1,5x_2-0,5x_3+x_4≤0⟧ y ⟦x_1≤1⟧.",
        "Con la regla de mayor costo reducido favorable y desempate por menor índice de la variable saliente, se repite la base inicial tras seis pivotes de razón cero. Bland cambia el orden de entradas y alcanza valor uno sin repetir la base.",
      ],
      prompt: "¿Por qué comparar únicamente el valor objetivo no permite detectar el ciclo?",
      answer: "El valor cero se mantiene en varios pivotes legítimos por degeneración. Para detectar una repetición hay que comparar las variables de la base.",
    },
    guidedProof: {
      title: "Por qué simplex termina con una regla anticiclo",
      claim: "Una ejecución de simplex sobre una base factible termina si sus pivotes no repiten bases. La regla de Bland garantiza esa condición también cuando hay degeneración.",
      gaps: [
        "Cuenta cuántas bases podrían formarse al elegir m columnas entre n.",
        "Justifica por qué un pivote que mejora estrictamente no puede repetir una base.",
        "¿Qué condición falta cuando la razón mínima es cero?",
      ],
      solution: [
        "Hay a lo sumo tantas bases como subconjuntos de m columnas de entre n. Algunos no son bases porque su matriz es singular.",
        "Cada base determina una solución básica única. Si el objetivo crece estrictamente, regresar a la misma base implicaría regresar a un valor que ya era menor.",
        "Con razón cero el objetivo puede quedar igual. Para ese caso se usa el teorema anticiclo de Bland: elegir la entrante admisible de menor índice y, entre empates, la saliente de menor índice evita repetir bases. La combinación de no repetición y finitud implica la parada.",
      ],
      challenge: "Demuestra o refuta: cada pivote válido aumenta estrictamente el objetivo.",
      answer: "Refuta. Maximiza x₁ con x₁≤0 y x₁+x₂≤2. En el origen la razón de la primera fila es cero. El pivote puede cambiar la base manteniendo x₁=0 y Z=0.",
    },
    lessonPilot: {"motivation": "Tres servicios comparten capacidad de placa y de verificación. ¿Cuándo puede detenerse un pivoteo y entregar un valor certificado?", "error": "Leer el signo sin declarar la convención de la fila objetivo puede invertir la decisión de entrada.", "recap": ["Distingue decisión y holgura", "Indica la convención de la fila Z", "Comprueba qué variables pueden entrar", "Prepara una base factible antes de optimizar", "Certifica la parada con todos los costos reducidos"], "ticket": [["¿Qué valor alcanza el primer punto básico?", "16."], ["¿Por qué entra x_2 después?", "Su coeficiente permite subir Z al aumentar x_2 desde cero."], ["¿Z=18 es óptimo?", "Sí. El objetivo es la suma de la primera fila y dos veces la segunda, cuya cota es 8+2(5)=18."]]},
    introduccion: {
      lead: "La tabla permite decidir hacia dónde avanzar cuando el gráfico ya no alcanza. La prueba de razón protege la factibilidad durante cada cambio de base.",
      sections: [
        { title: "Tres decisiones en una tabla", paragraphs: [
          "Con tres recursos, cada fila puede imponer un límite distinto al crecimiento de la variable que entra. Solo las filas que reducen una cantidad que debe mantenerse no negativa ponen un tope en esa dirección. Examina esas filas antes de dividir. Después interpreta los coeficientes de la fila del objetivo con la convención de la tabla usada en clase.",
          "Una planta asigna tiempo a tres actividades. Los aportes unitarios son cuatro, tres y dos. El primer recurso admite cinco unidades y el segundo, seis. Vamos a interpretar qué dicen los costos reducidos y qué filas limitan cada cambio.",
          "Sean ⟦x_1,x_2,x_3⟧ las actividades no negativas. Los consumos del primer recurso son uno, uno y cero por unidad. Los del segundo son dos, uno y uno. De ahí salen ⟦x_1+x_2≤5⟧ y ⟦2x_1+x_2+x_3≤6⟧.",
          "Añade holguras y comienza en el origen, donde sobran cinco y seis. Escribe la fila del objetivo con coeficientes menos cuatro, menos tres y menos dos. Con la convención usada, una entrada con coeficiente negativo indica que aumentar esa variable puede mejorar el valor.",
        ] },
        { title: "Seleccionar y comprobar un pivote", paragraphs: [
          "Si entra la primera actividad, la razón en la primera fila es cinco y en la segunda es tres. La segunda capacidad se agota antes. El primer pivote fija ⟦x_1=3⟧, con valor doce y dos unidades sobrantes del primer recurso.",
          "En la segunda fila activa, despeja ⟦x_1=(6-x_2-x_3)/2⟧. Sustituir en el objetivo produce ⟦Z=12+x_2⟧. La segunda actividad ofrece mejora en este borde; aumentar la tercera solo sin cambiar la segunda mantiene el valor.",
          "Puedes certificar el óptimo con los límites originales. Multiplica el primer consumo por dos y el segundo por dos: los coeficientes combinados son seis, cuatro y dos. Esta combinación da una cota válida de veintidós, pero permite afinarla eligiendo pesos que reproduzcan los coeficientes exactos.",
          "Usa peso uno para el primer recurso y dos para el segundo. Obtienes coeficientes cinco, tres y dos y una cota de diecisiete. El plan ⟦(0,5,1)⟧ alcanza diecisiete. Por factibilidad y por la cota, ya puedes demostrar el óptimo sin explorar todas las bases.",
        ] },
        { title: "Razones, parada y certificación", paragraphs: [
          "Si una columna entrante no tiene coeficientes que limiten su aumento, la prueba de razón mínima no produce fila saliente. Distingue ese caso de una base inicial infactible. Si solo cambias una restricción a un mínimo positivo, revisa si el origen todavía puede iniciar la tabla.",
          "Observa qué pasa cuando una fila parece la más pequeña y aun así permite avanzar más. Supón un pivote con tres unidades disponibles en el primer recurso y cinco en el segundo. La variable que entra consume una unidad del primero y dos del segundo por cada aumento unitario. La primera razón da tres. La segunda da dos y media. A pesar de tener más disponibilidad, el segundo recurso determina la salida porque se consume más rápido. Calcula el resto del primer recurso al avanzar dos y media. Queda media unidad. Avanzar hasta tres habría usado seis unidades del segundo recurso y creado una holgura negativa.",
          "Si otra fila tiene coeficiente cero, la cantidad que entra no la consume. Dividir por ese coeficiente carece de sentido y excluir la fila es coherente con la interpretación del consumo. Si en una fila el despliegue de la variable aumenta la holgura, tampoco crea un tope al incremento. Queda así una regla para implementar en Python. Forma cocientes únicamente con los coeficientes que reducen las variables básicas, toma el menor y comprueba todas las holguras tras el pivote. Si ninguna fila limita la dirección y esta mejora el objetivo, los datos del modelo describen un crecimiento sin cota.",
        ] },
      ],
      summary: [
        "Entrada: oportunidad de mejorar el objetivo",
        "Razón: divide solo por coeficientes positivos de la columna entrante",
        "Certificado: contrasta el valor con las restricciones originales",
      ],
    },
    layoutMode: "simplex",
    preguntaInicial: {
      prompt: "¿Cómo escala el Simplex a 3 o más variables, cuándo se detiene exactamente y qué pasa si el origen no es factible?",
      context: "Resolvemos un problema nuevo de ruteo de fibra (3 variables: x_1, x_2, x_3) y analizamos criterios de parada, inicialización y la extensión de Fase I.",
    },
    ejemploResuelto: {
      statement: "Problema nuevo: max Z = 30x_1 + 40x_2 + 20x_3 sujeto a x_1 + 2x_2 + x_3 <= 12, 2x_1 + x_2 + x_3 <= 10, x >= 0:",
      steps: [
        "Tabla inicial {s_1, s_2}: entra x_2 (-40), sale s_1 (razón 6) -> x_2 = 6, s_2 = 4, Z = 240.",
        "Segundo pivote: entra x_1 (-10), sale s_2 (razón 4/1.5 = 8/3) -> x_1 = 8/3, x_2 = 14/3, x_3 = 0, Z* = 800/3.",
        "Tabla final: fila Z tiene (0, 0, 10/3, 50/3, 20/3 | 800/3); todos los coeficientes >= 0 y las no básicas tienen > 0 (óptimo único).",
      ],
      conclusion: "El óptimo único es (8/3, 14/3, 0) con Z* = 800/3.",
    },
    visualizacion: {
      title: "Animación: Simplex en 3 variables y criterios de parada",
      summary: "Recorre la resolución del problema nuevo y los tres criterios de parada.",
      interactiveMountId: "opt-o3-2-anim",
    },
    notacion: {
      summary: "Criterios de parada e inicialización (incluyendo extensión de Fase I):",
      formula: "1) Óptimo: todos c_j_bar >= 0\n2) Múltiples óptimos: óptimo + alguna no básica con c_j_bar = 0\n3) No acotado: existe c_k_bar < 0 con toda la columna a_ik <= 0\n4) Extensión (Fase I): si hay >= o = con b > 0, minimizar W = sum a_i hasta W* = 0",
      caption: "Criterios de parada y extensión de Fase I",
    },
    intuicion: "Cuando todas las restricciones son <= con b >= 0, las holguras forman gratis una base factible inicial. Si aparecen restricciones >= o =, el origen viola la factibilidad. Para resolverlo se usa un procedimiento de inicialización (como la extensión del Método de Dos Fases / Fase I, donde se minimiza la suma de variables artificiales W = sum a_i para hallar una SBF válida).",
    practicaGuiada: {
      prompt: "Nota de extensión del curso: el Método de Fase I (Dos Fases) se incluye aquí como extensión conceptual para inicializar modelos con restricciones >= o =.",
      hint: "Si W* > 0 al terminar la Fase I, el problema original es infactible.",
    },
    ejerciciosMountId: "opt-o3-2-ejercicios",
    resumen: [
      { title: "Simplex con más variables", text: "En problemas nuevos de 3+ variables, el algoritmo Simplex usa exactamente las mismas reglas de entrada, razón mínima y pivote." },
      { title: "Casos especiales", text: "Los criterios de parada distinguen óptimo único, múltiples óptimos y objetivo no acotado." },
      { title: "Inicialización", text: "Las restricciones >= o = con b > 0 requieren un procedimiento de inicialización (extensión: Fase I)." },
    ],
    cierre: "Completaste O3 · Método simplex. En O4 modelarás cantidades indivisibles y aprenderás cuándo el redondeo rompe las restricciones.",
    nextLesson: { id: "opt-o4-1", label: "Continuar con O4-1 →" },
    mount(article) {
      PyBook.optTemplates.mountOptStepper(article.querySelector("#opt-o3-2-anim"), O32_ANIMATION);
      mountO32Exercises(article.querySelector("#opt-o3-2-ejercicios"));
    },
  };
})();
