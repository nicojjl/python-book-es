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
    introduccion: {
      lead: "Una restricción modifica el dominio de varias tareas. Propaga cada cambio antes de probar la siguiente decisión.",
      sections: [
        { title: "Bloques posibles y precedencia", paragraphs: [
          "Si dos tareas deben ocurrir en horarios distintos y la primera queda fija a las nueve, la segunda pierde esa opción. Otra regla puede eliminar un horario adicional. Repite el proceso hasta que ya no aparezcan consecuencias nuevas. Cuando una decisión deja a otra tarea sin horario, la rama es inconsistente y corresponde volver atrás.",
          "Un laboratorio necesita calendarizar tres tareas en los bloques uno, dos y tres. Las tareas ocupan un solo bloque y comparten equipamiento, por lo que no pueden coincidir. Una tarea prepara un equipo para otra, y una tercera solo tiene dos horarios permitidos.",
          "Representa cada comienzo con una variable discreta. Usa ⟦T_A,T_B,T_C⟧. Sus dominios iniciales son uno a tres para A y B, y dos o tres para C. El dominio contiene valores que aún podrían servir; todavía hay que comprobar relaciones entre tareas.",
          "La preparación impone ⟦T_A<T_B⟧. El uso exclusivo del equipo impone `AllDifferent(T_A, T_B, T_C)`. Esa restricción significa que los tres valores deben ser distintos, aunque aparezcan dentro del mismo conjunto de horas disponibles.",
        ] },
        { title: "Propagar antes de elegir", paragraphs: [
          "Elimina el tres de A: después no existe bloque para B. Elimina el uno de B por la razón inversa. Esto es propagación: cada valor eliminado carece de una pareja válida bajo una regla. A queda con uno o dos, B con dos o tres.",
          "Prueba primero ⟦T_A=2⟧. La precedencia fuerza ⟦T_B=3⟧. La exclusividad elimina dos y tres de C, que son todos sus valores permitidos. C queda sin dominio. Esto demuestra que la elección A igual a dos no puede completarse.",
          "Retrocede a la decisión A y prueba uno. Si eliges B igual a dos, C debe quedar en tres. Verifica explícitamente el plan: A precede a B, C usa un bloque permitido y cada valor es distinto. Has encontrado un horario factible.",
          "Si después de fijar A igual a uno eliges B igual a tres, C queda en dos. También funciona. Sin un criterio adicional, ambos planes son soluciones válidas. Propagar restricciones ayuda a reducir opciones, pero no establece cuál solución sería preferible.",
        ] },
        { title: "Retroceso y nuevas restricciones", paragraphs: [
          "Cambia el dominio de C para que solo pueda usar el bloque dos. La propagación elimina dos de A y B, lo que fuerza A igual a uno y B igual a tres. Comprueba que es el mismo resultado que obtendrías ramificando y descartando las ramas incompatibles.",
          "Considera ahora cuatro actividades en cuatro bloques distintos. Alba precede a Bruno y Clara precede a Diego, mientras que Alba y Clara solo pueden usar los bloques uno o dos. Marca primero los cursos posibles para ambas. Como comparten máquina, ocuparán los dos primeros bloques en algún orden. Bruno y Diego quedan entonces en los dos últimos. Si Bruno solo puede asistir al cuarto, Diego queda fijado al tercero. Todavía puedes intercambiar los dos primeros sin incumplir precedencias, ya que ambos ocurren antes de los dos últimos. Un dominio discreto expresa las opciones de cada variable y la condición de diferencia expresa el recurso compartido.",
          "Agrega que Clara debe preceder al tercer bloque por al menos dos posiciones. Resta dos a tres y comprueba que solo cabe Clara en el bloque uno. El calendario queda completamente determinado sin probar todas las permutaciones. Ahora piensa qué sucedería si alguien confundiera «precede por dos posiciones» con «precede». La segunda condición admitiría también el bloque dos y alteraría el conjunto de planes. Esa diferencia es el motivo para escribir la separación como una suma en el lado izquierdo de la desigualdad. Si las actividades durasen dos bloques, comparar solo los bloques de inicio sería insuficiente. Habría que comparar los intervalos y reservar también el tiempo que transcurre después del inicio.",
        ] },
      ],
      summary: [
        "Dominios: bloques todavía disponibles",
        "Precedencia: ⟦T_A<T_B⟧",
        "Retroceso: revisa una elección si deja un dominio vacío",
      ],
    },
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
    introduccion: {
      lead: "Dos calendarios sin choques pueden terminar a horas distintas. Calcula el término de cada orden a partir de las duraciones y los inicios permitidos.",
      sections: [
        { title: "Dos tareas sobre un recurso compartido", paragraphs: [
          "Dos turnos pueden respetar el mismo conjunto de reglas y diferir en horas ociosas. Calcula ese valor sobre cada horario válido y compara los resultados. Antes de evaluar el objetivo, usa las restricciones para reducir el conjunto de horarios que debes considerar.",
          "Dos mantenimientos de duraciones dos y tres comparten una máquina. Se pueden iniciar en períodos enteros desde cero, pero no se pueden superponer. Una tarea tiene una hora mínima de inicio. Debes construir horarios y escoger el que deja la máquina lista antes.",
          "Sean ⟦s_A,s_B⟧ los inicios, y ⟦d_A=2,d_B=3⟧ las duraciones. Una tarea que empieza a la hora uno y dura dos termina a la hora tres. Los instantes de inicio y fin se distinguen aunque compartan unidades.",
          "Para que A termine antes de B, exige ⟦s_A+d_A≤s_B⟧. Para que B termine antes de A, exige ⟦s_B+d_B≤s_A⟧. La regla de no solapar acepta al menos una de estas dos alternativas. La igualdad permite que una empiece justo cuando termina la otra.",
        ] },
        { title: "Comparar los dos órdenes posibles", paragraphs: [
          "Supón que A puede empezar desde cero, pero B desde dos. Con A seguida de B, fija A en cero. Termina en dos, así que B puede iniciar en dos y acabar en cinco. Eso cumple el requisito de disponibilidad y el orden elegido.",
          "Si B va primero, su comienzo más temprano es dos y termina en cinco. A inicia entonces en cinco y acaba en siete. Este horario también es factible. La regla de no superposición por sí sola no compara cinco y siete.",
          "Introduce el tiempo de término ⟦M⟧ con ⟦M≥s_A+d_A⟧ y ⟦M≥s_B+d_B⟧. Al minimizar M, esas cotas hacen que tome el mayor de los dos finales. Así conviertes una definición verbal de término del calendario en una función objetivo sencilla.",
          "La duración total es cinco y ningún trabajo puede empezar antes de cero. Si solo hay una máquina, ningún plan puede terminar antes de cinco. El primer horario alcanza esa cota, por lo que es óptimo. Esta prueba complementa la comparación de las dos secuencias.",
        ] },
        { title: "Medir y minimizar el término", paragraphs: [
          "Si A requiere empezar al menos en cuatro, el orden A primero acaba en nueve. Con B primero, B acaba en cinco y A en siete. Espera un cambio de orden en el óptimo y comprueba que las desigualdades originales siguen distinguiendo los dos casos.",
          "Para conectar ese calendario con una decisión de orden, añade una tarea de una unidad de tiempo y exige que se haga después del mantenimiento de dos. Si este inicia en cero, termina al llegar a dos. La tarea breve puede empezar entonces y terminar en tres. El mantenimiento de tres puede ocupar desde tres hasta seis. Si interesa reducir el instante de cierre de la máquina, todos los horarios necesitan al menos seis unidades de tiempo, porque se suman las tres duraciones en una sola máquina. El horario descrito alcanza esa cota y prueba que es óptimo para ese objetivo.",
          "Ahora exige que el mantenimiento largo solo empiece en cuatro o después. La fecha más temprana de su término pasa a ser siete, independientemente de dónde pongas las otras tareas. El horario previo sí puede trasladarlo a cuatro y dejar un espacio de una unidad. El nuevo cierre óptimo es siete. Puedes representar el cierre con una variable que esté por encima de cada fecha de término. Minimizarla hace que alcance la mayor de ellas. La fecha de término individual nace al sumar inicio y duración. El razonamiento distingue dos tipos de desigualdad. Una precedencia contractual impone un orden fijo. El recurso compartido obliga a escoger uno de dos órdenes entre tareas que competirían por la máquina.",
        ] },
      ],
      summary: [
        "Duraciones: A tarda 2 y B tarda 3",
        "Orden A antes de B: ⟦s_A+d_A≤s_B⟧",
        "Objetivo: minimizar el último término ⟦M⟧",
      ],
    },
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
