(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  const CP_STEPS = [
    {
      title: "Paso 1 · Dominios iniciales y AllDifferent",
      decision: "Declaramos 4 tareas discretas T1, T2, T3, T4 in {1, 2, 3, 4} con restricción de valores distintos AllDifferent(T1, T2, T3, T4).",
      domains: {
        T1: { keep: [1, 2, 3, 4], cut: {} },
        T2: { keep: [1, 2, 3, 4], cut: {} },
        T3: { keep: [1, 2, 3, 4], cut: {} },
        T4: { keep: [1, 2, 3, 4], cut: {} },
      },
      log: "Ningún valor eliminado aún; AllDifferent impide repetir bloque horario.",
    },
    {
      title: "Paso 2 · Se descubre precedencia T1 < T2 e incompatibilidad T3 not in {1, 2}",
      decision: "Propagación de arcos: T1 < T2 elimina 4 de D(T1) y 1 de D(T2). La incompatibilidad de T3 en turno diurno elimina {1, 2} de D(T3).",
      domains: {
        T1: { keep: [1, 2, 3], cut: { 4: "T1 < T2" } },
        T2: { keep: [2, 3, 4], cut: { 1: "T1 < T2" } },
        T3: { keep: [3, 4], cut: { 1: "incomp.", 2: "incomp." } },
        T4: { keep: [1, 2, 3, 4], cut: {} },
      },
      log: "Sin buscar todavía, la propagación redujo el espacio de 256 a solo 3·3·2·4 = 72 combinaciones.",
    },
    {
      title: "Paso 3 · Ramificamos probando T1 = 2 y T2 = 3",
      decision: "Asignamos T1 = 2 y T2 = 3. Por AllDifferent se eliminan {2, 3} de D(T3) y D(T4), forzando T3 = 4 y T4 = 1.",
      domains: {
        T1: { keep: [2], cut: { 1: "rama", 3: "rama", 4: "T1 < T2" } },
        T2: { keep: [3], cut: { 1: "T1 < T2", 2: "AllDiff(T1)", 4: "rama" } },
        T3: { keep: [4], cut: { 1: "incomp.", 2: "incomp.", 3: "AllDiff(T2)" } },
        T4: { keep: [1], cut: { 2: "AllDiff(T1)", 3: "AllDiff(T2)", 4: "AllDiff(T3)" } },
      },
      log: "Si no hubiera más reglas, (2, 3, 4, 1) sería factible. Pero ahora se descubre la última condición...",
    },
    {
      title: "Paso 4 · Nueva condición T4 > T1 provoca retroceso (backtracking)",
      decision: "Con T1 = 2 y T4 = 1 falla T4 > T1 (1 > 2 falso). Retrocedemos a T1 = 1: propagando T1 < T2, T3 in {3, 4} y T4 > T1 queda la solución válida (1, 2, 3, 4) o (1, 2, 4, 3).",
      domains: {
        T1: { keep: [1], cut: { 2: "fallo T4>T1", 3: "fallo T4>T1", 4: "T1 < T2" } },
        T2: { keep: [2], cut: { 1: "AllDiff(T1)", 3: "elección", 4: "elección" } },
        T3: { keep: [3], cut: { 1: "incomp.", 2: "incomp.", 4: "elección" } },
        T4: { keep: [4], cut: { 1: "AllDiff(T1)", 2: "AllDiff(T2)", 3: "AllDiff(T3)" } },
      },
      log: "Solución factible certificada tras backtracking: T1 = 1, T2 = 2, T3 = 3, T4 = 4.",
    },
  ];

  function mountCPDomainVisualizer(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    let idx = 0;

    function draw() {
      const s = CP_STEPS[idx];
      const rows = ["T1", "T2", "T3", "T4"].map((v) => {
        const d = s.domains[v];
        const pills = [1, 2, 3, 4].map((val) => {
          const isKeep = d.keep.includes(val);
          const reason = d.cut[val];
          return html`
            <span class="opt-dom-pill ${isKeep ? "is-keep" : "is-cut"}">
              <strong>${val}</strong>
              ${reason ? html`<small>(${reason})</small>` : ""}
            </span>
          `;
        });
        return html`
          <div class="opt-dom-row">
            <span class="opt-dom-var">${v}:</span>
            <div class="opt-dom-pills">${pills}</div>
          </div>
        `;
      });

      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-cp-viz">
            <div class="opt-guided-actions">
              <button type="button" class="code-btn" data-cp-prev ${raw(idx === 0 ? "disabled" : "")}>← Paso anterior</button>
              <button type="button" class="code-btn opt-primary-btn" data-cp-next ${raw(idx === CP_STEPS.length - 1 ? "disabled" : "")}>Siguiente paso →</button>
              <span class="opt-sx-badge">${idx + 1} / ${CP_STEPS.length}</span>
            </div>
            <p><strong>${s.title}</strong></p>
            <p>${s.decision}</p>
            <div class="opt-dom-board">${rows}</div>
            <p class="opt-lp-status" aria-live="polite">${s.log}</p>
          </div>
        `
      );

      root.querySelector("[data-cp-prev]")?.addEventListener("click", () => {
        if (idx > 0) {
          idx -= 1;
          draw();
        }
      });
      root.querySelector("[data-cp-next]")?.addEventListener("click", () => {
        if (idx < CP_STEPS.length - 1) {
          idx += 1;
          draw();
        }
      });
    }
    draw();
  }

  function mountO61Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Encuentra una solución factible de horario</h3>
            <p>Asigna bloques en <code>{1, 2, 3, 4}</code> cumpliendo: <code>AllDifferent(T1, T2, T3, T4)</code>, <code>T1 &lt; T2</code>, <code>T3 in {3, 4}</code> y <code>T4 &gt; T1</code>:</p>
            <div class="opt-ex3-inputs">
              <label><code>T1</code>: <input type="number" min="1" max="4" data-cp-t1 value="1" /></label>
              <label><code>T2</code>: <input type="number" min="1" max="4" data-cp-t2 value="2" /></label>
              <label><code>T3</code>: <input type="number" min="1" max="4" data-cp-t3 value="3" /></label>
              <label><code>T4</code>: <input type="number" min="1" max="4" data-cp-t4 value="4" /></label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar horario</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · Propagación de dominios</h3>
            <p>Si <code>T1, T2, T3 in {1, 2, 3}</code> con <code>AllDifferent</code>, <code>T1 &lt; T2</code> y fijamos <code>T3 = 2</code>, ¿qué único valor sobrevive para <code>T1</code>?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o61-ex2" value="ok" /> T1 = 1 (porque 2 está tomado por T3 y 3 no cumple T1 &lt; T2)</label>
              <label><input type="radio" name="o61-ex2" value="3" /> T1 = 3</label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const vals = [
        Number(root.querySelector("[data-cp-t1]")?.value),
        Number(root.querySelector("[data-cp-t2]")?.value),
        Number(root.querySelector("[data-cp-t3]")?.value),
        Number(root.querySelector("[data-cp-t4]")?.value),
      ];
      if (vals.some((v) => ![1, 2, 3, 4].includes(v))) {
        fb1.textContent = "Todos los bloques deben pertenecer a {1, 2, 3, 4}.";
        fb1.dataset.state = "err";
        return;
      }
      if (new Set(vals).size !== 4) {
        fb1.textContent = "Incumple AllDifferent: hay dos tareas en el mismo bloque horario.";
        fb1.dataset.state = "err";
        return;
      }
      if (!(vals[0] < vals[1])) {
        fb1.textContent = `Incumple precedencia T1 < T2: tienes T1=${vals[0]}, T2=${vals[1]}.`;
        fb1.dataset.state = "err";
        return;
      }
      if (![3, 4].includes(vals[2])) {
        fb1.textContent = `Incumple incompatibilidad de T3: T3=${vals[2]} no está en {3, 4}.`;
        fb1.dataset.state = "err";
        return;
      }
      if (!(vals[3] > vals[0])) {
        fb1.textContent = `Incumple T4 > T1: T4=${vals[3]} no es mayor que T1=${vals[0]}.`;
        fb1.dataset.state = "err";
        return;
      }
      fb1.textContent = `Solución factible verificada: (${vals.join(", ")}) satisface AllDifferent, precedencias e incompatibilidades.`;
      fb1.dataset.state = "ok";
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o61-ex2"]:checked')?.value;
      fb2.textContent = val === "ok"
        ? "Correcto: propagando T3=2 queda {1,3} para T1 y T2, y T1 < T2 fuerza T1=1, T2=3."
        : "Si T1 = 3, no quedaría ningún valor en {1, 3} mayor que 3 para T2.";
      fb2.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o6-1"] = {
    introduccion: ["Cada tarea tiene un conjunto de horarios posibles. Al fijar una tarea, las reglas descartan horarios de las demás. Si un dominio queda vacío, vuelve a la decisión anterior y prueba otra alternativa.", "Si dos tareas deben ocurrir en horarios distintos y la primera queda fija a las nueve, la segunda pierde esa opción. Otra regla puede eliminar un horario adicional. Repite el proceso hasta que ya no aparezcan consecuencias nuevas. Cuando una decisión deja a otra tarea sin horario, la rama es inconsistente y corresponde volver atrás."],
    layoutMode: "grafico",
    preguntaInicial: {
      prompt: "¿Cómo resuelve la Programación con Restricciones (CP) un horario con condiciones que se descubren de a poco, reduciendo dominios antes de probar a ciegas?",
      context: "Programamos 4 tareas T1..T4 en bloques {1, 2, 3, 4} con valores distintos (AllDifferent), precedencia T1 < T2, incompatibilidad T3 in {3, 4} y auditoría T4 > T1.",
    },
    visualizacion: {
      title: "Visualizador de eliminación de dominios y backtracking",
      summary: "Observa qué valores se tachan en cada dominio D(T_i) y exactamente qué restricción o decisión los eliminó.",
      interactiveMountId: "opt-o6-1-viz",
    },
    intuicion: "En lugar de probar 4^4 = 256 combinaciones y chequear al final, la propagación de restricciones elimina valores imposibles de cada dominio apenas aparece una regla nueva. Cuando una elección parcial deja algún dominio vacío o viola una condición tardía, el algoritmo retrocede (backtracking) al último punto de ramificación.",
    notacion: {
      summary: "Elementos de un problema CP de horarios:",
      formula: "Variables y dominios: T_i in {1, 2, 3, 4}\nValores distintos: AllDifferent(T1, T2, T3, T4)\nPrecedencia: T1 < T2,  T4 > T1\nIncompatibilidad: T3 not in {1, 2}",
      caption: "Formulación CP de horarios",
    },
    ejemploResuelto: {
      statement: "Secuencia de propagación y retroceso:",
      steps: [
        "T1 < T2 poda 4 de D(T1) y 1 de D(T2); T3 not in {1,2} reduce D(T3) a {3, 4}.",
        "Probar T1=2, T2=3 fuerza T3=4 y T4=1, pero falla al agregar T4 > T1 -> retroceso.",
        "Al probar T1=1 quedan soluciones factibles como (1, 2, 3, 4) y (1, 2, 4, 3).",
      ],
      conclusion: "Propagar + retroceder encuentra soluciones válidas explorando una fracción mínima del árbol.",
    },
    practicaGuiada: {
      prompt: "Recorre los 4 pasos del visualizador y verifica qué regla tacha cada número en D(T1)..D(T4).",
      hint: "Distingue entre poda por propagación (antes de elegir) y poda por asignación/AllDifferent.",
    },
    ejerciciosMountId: "opt-o6-1-ejercicios",
    resumen: [
      { title: "Dominios finitos", text: "AllDifferent(x_1..x_n) prohíbe valores repetidos y propaga eliminaciones apenas una variable se fija." },
      { title: "Propagación", text: "El backtracking deshace la última elección cuando una rama conduce a un dominio vacío o conflicto." },
    ],
    cierre: "En O6-2 agregaremos no solapamiento de duraciones y optimización de un criterio sobre las soluciones factibles.",
    nextLesson: { id: "opt-o6-2", label: "Continuar con O6-2: No solapamiento y optimización en CP →" },
    mount(article) {
      mountCPDomainVisualizer(article.querySelector("#opt-o6-1-viz"));
      mountO61Exercises(article.querySelector("#opt-o6-1-ejercicios"));
    },
  };

  function mountO62Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Optimizar un criterio sobre soluciones factibles</h3>
            <p>Entre las asignaciones factibles del horario de O6-1 (<code>AllDifferent</code>, <code>T1 &lt; T2</code>, <code>T3 in {3, 4}</code>, <code>T4 &gt; T1</code>), queremos <strong>minimizar el costo de latencia</strong> <code>Z = 2 T1 + 5 T2 + 1 T3 + 3 T4</code>. Propón la asignación factible óptima <code>(T1, T2, T3, T4)</code>:</p>
            <div class="opt-ex3-inputs">
              <label><code>T1</code>: <input type="number" min="1" max="4" data-o62-t1 value="1" /></label>
              <label><code>T2</code>: <input type="number" min="1" max="4" data-o62-t2 value="2" /></label>
              <label><code>T3</code>: <input type="number" min="1" max="4" data-o62-t3 value="4" /></label>
              <label><code>T4</code>: <input type="number" min="1" max="4" data-o62-t4 value="3" /></label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Evaluar costo Z</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · Restricción de no solapamiento de intervalos</h3>
            <p>Dos procesos <code>A</code> (duración <code>d_A = 3</code>) y <code>B</code> (duración <code>d_B = 2</code>) comparten un servidor. ¿Qué condición disyuntiva garantiza que no se solapen?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o62-ex2" value="ok" /> (s_A + 3 &lt;= s_B)  o  (s_B + 2 &lt;= s_A)</label>
              <label><input type="radio" name="o62-ex2" value="bad" /> s_A + 3 &lt;= s_B + 2</label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const v = [
        Number(root.querySelector("[data-o62-t1]")?.value),
        Number(root.querySelector("[data-o62-t2]")?.value),
        Number(root.querySelector("[data-o62-t3]")?.value),
        Number(root.querySelector("[data-o62-t4]")?.value),
      ];
      const valid =
        v.every((x) => [1, 2, 3, 4].includes(x)) &&
        new Set(v).size === 4 &&
        v[0] < v[1] &&
        [3, 4].includes(v[2]) &&
        v[3] > v[0];
      if (!valid) {
        fb1.textContent = "La tupla ingresada no es factible bajo las restricciones de O6-1.";
        fb1.dataset.state = "err";
        return;
      }
      const z = 2 * v[0] + 5 * v[1] + 1 * v[2] + 3 * v[3];
      // Check optimal: T2 wants to be as small as possible (2, forcing T1=1), then T4 (coeff 3) < T3 (coeff 1) -> T4=3, T3=4 => Z = 2+10+4+9 = 25!
      if (z === 25) {
        fb1.textContent = "Óptimo verificado: (1, 2, 4, 3) es factible y logra el mínimo Z* = 2(1) + 5(2) + 1(4) + 3(3) = 25.";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = `Factible con Z = ${z}, pero puedes reducirlo más poniendo T2=2, T1=1, T4=3 y T3=4 (Z* = 25).`;
        fb1.dataset.state = "err";
      }
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o62-ex2"]:checked')?.value;
      fb2.textContent = val === "ok"
        ? "Correcto: o bien A termina antes de que empiece B, o bien B termina antes de que empiece A."
        : "Error: s_A + 3 <= s_B + 2 no evita que ambos procesos corran al mismo tiempo.";
      fb2.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o6-2"] = {
    introduccion: ["Puede haber varios horarios sin choques. Define qué criterio usarás para compararlos y revisa qué restricciones globales permiten descartar combinaciones desde el principio.", "Dos turnos pueden respetar el mismo conjunto de reglas y diferir en horas ociosas. Calcula ese valor sobre cada horario válido y compara los resultados. Antes de evaluar el objetivo, usa las restricciones para reducir el conjunto de horarios que debes considerar."],
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cómo modelamos el no solapamiento de tareas con duración y cómo optimizamos un criterio sobre las soluciones factibles de CP?",
      context: "Extendemos el horario de O6-1 con duraciones (no solapamiento) y buscamos minimizar el costo de latencia Z = 2T1 + 5T2 + T3 + 3T4.",
    },
    notacion: {
      summary: "No solapamiento y optimización sobre soluciones factibles:",
      formula: "No solapamiento (A, B): (s_A + d_A <= s_B) OR (s_B + d_B <= s_A)\nOptimización en CP: min Z(T) sujeto a AllDifferent y precedencias",
      caption: "NoOverlap y criterio objetivo en CP",
    },
    ejemploResuelto: {
      statement: "Comparación de soluciones factibles de O6-1 bajo Z = 2T1 + 5T2 + T3 + 3T4:",
      steps: [
        "(1, 2, 3, 4): Z = 2(1) + 5(2) + 3 + 3(4) = 27.",
        "(1, 2, 4, 3): Z = 2(1) + 5(2) + 4 + 3(3) = 25 (óptimo).",
        "(1, 3, 4, 2): Z = 2(1) + 5(3) + 4 + 3(2) = 27.",
      ],
      conclusion: "El óptimo sobre las soluciones factibles es (1, 2, 4, 3) con Z* = 25.",
    },
    visualizacion: {
      title: "De satisfacción a optimización en CP",
      summary: "Cada vez que el solver halla una solución factible con costo Z_inc, agrega la restricción Z < Z_inc y continúa propagando.",
    },
    intuicion: "En CP optimizar funciona igual que en Branch & Bound: apenas se encuentra una solución factible con valor Z_inc, el solver añade la restricción dinámica Z(x) < Z_inc, propagando esa nueva cota para podar dominios en el resto de la búsqueda.",
    practicaGuiada: {
      prompt: "Resuelve los ejercicios para encontrar el horario de costo mínimo y formular no solapamiento.",
      hint: "Como T2 tiene el mayor peso (5) y T4 pesa más que T3 (3 > 1), conviene T2 lo menor posible y T4 < T3.",
    },
    ejerciciosMountId: "opt-o6-2-ejercicios",
    resumen: [
      { title: "No solapamiento", text: "El no solapamiento exige que un intervalo termine antes de que comience el otro." },
      { title: "Objetivo del problema", text: "Optimizar en CP añade cotas dinámicas Z < Z_inc sobre las soluciones factibles encontradas." },
    ],
    cierre: "Completaste O6 · Programación con restricciones. En O7 explorarás heurísticas y metaheurísticas para problemas a gran escala.",
    nextLesson: { id: "opt-o7-1", label: "Continuar con O7-1 →" },
    mount(article) {
      mountO62Exercises(article.querySelector("#opt-o6-2-ejercicios"));
    },
  };
})();
