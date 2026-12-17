(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  function mountAssignmentMatrixExplorer(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    const people = ["A", "B", "C"];
    const tasks = ["T1", "T2", "T3"];
    const costs = [
      [10, 15, 20],
      [12, 18, 25],
      [14, 22, 30],
    ];
    // Default starts on greedy (0, 1, 2) => 10+18+30 = 58
    let assign = [0, 1, 2];

    function draw() {
      const colCounts = [0, 0, 0];
      let total = 0;
      assign.forEach((j, i) => {
        colCounts[j] += 1;
        total += costs[i][j];
      });
      const oneToOne = colCounts.every((c) => c === 1);
      const isOpt = oneToOne && total === 52;

      const rowsHtml = people.map((p, i) =>
        html`
          <tr>
            <th scope="row">Técnico ${p}</th>
            ${tasks.map((t, j) => {
              const sel = assign[i] === j;
              return html`
                <td>
                  <button type="button" class="code-btn ${sel ? "opt-primary-btn" : ""}" data-asg-i="${i}" data-asg-j="${j}">
                    $${costs[i][j]} ${sel ? "✓" : ""}
                  </button>
                </td>
              `;
            })}
          </tr>
        `
      );

      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-assign-box">
            <div class="opt-guided-actions">
              <button type="button" class="code-btn" data-preset="greedy">Voraz por persona (58)</button>
              <button type="button" class="code-btn opt-primary-btn" data-preset="opt">Óptimo global (52)</button>
            </div>
            <div class="opt-table-wrap">
              <table class="opt-table opt-transport-table">
                <thead>
                  <tr>
                    <th scope="col">Técnico \\ Tarea</th>
                    ${tasks.map((t, j) => html`<th scope="col">${t} (asig: ${colCounts[j]})</th>`)}
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
            <p class="opt-lp-status" aria-live="polite">
              ${!oneToOne
                ? `Asignación INVÁLIDA: hay tareas repetidas o sin asignar (conteo: ${colCounts.join(", ")}). Cada tarea debe tener exactamente 1 técnico.`
                : isOpt
                  ? "Óptimo global verificado: A->T3 ($20), B->T2 ($18), C->T1 ($14) => Z* = $52."
                  : `Asignación 1 a 1 válida con costo Z = $${total} (el voraz da $58; el óptimo global baja a $52).`}
            </p>
          </div>
        `
      );

      root.querySelectorAll("[data-asg-i]").forEach((btn) => {
        btn.addEventListener("click", () => {
          assign[Number(btn.dataset.asgI)] = Number(btn.dataset.asgJ);
          draw();
        });
      });
      root.querySelector("[data-preset='greedy']")?.addEventListener("click", () => {
        assign = [0, 1, 2];
        draw();
      });
      root.querySelector("[data-preset='opt']")?.addEventListener("click", () => {
        assign = [2, 1, 0];
        draw();
      });
    }
    draw();
  }

  function mountO91Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Restricciones binarias de asignación 1 a 1</h3>
            <p>En una matriz cuadrada <code>n × n</code> con variables binarias <code>x_{ij} in {0, 1}</code>, ¿qué par de ecuaciones asegura asignación uno a uno?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o91-ex1" value="ok" /> sum_j x_{ij} = 1 (cada persona 1 tarea) y sum_i x_{ij} = 1 (cada tarea 1 persona)</label>
              <label><input type="radio" name="o91-ex1" value="bad" /> sum_j x_{ij} &lt;= 1 y sum_i x_{ij} &gt;= 0</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · Voraz individual vs. óptimo global</h3>
            <p>En la matriz de costos de O9-1, si cada técnico eligiera su menor costo por separado (todos prefieren T1) o en orden voraz (<code>10+18+30 = 58</code>), ¿cuánto ahorra el óptimo global <code>A->T3, B->T2, C->T1</code>?</p>
            <div class="opt-ex3-inputs">
              <label>Ahorro ($): <input type="number" data-o91-save value="6" /></label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar ahorro</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o91-ex1"]:checked')?.value;
      fb1.textContent = val === "ok"
        ? "Correcto: exactamente un 1 por fila y exactamente un 1 por columna forman una matriz de permutación."
        : "Revisa: con <= 1 podrían quedar tareas o personas sin asignar.";
      fb1.dataset.state = val === "ok" ? "ok" : "err";
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const val = Number(root.querySelector("[data-o91-save]")?.value);
      fb2.textContent = val === 6
        ? "Correcto: 58 - 52 = $6 de ahorro al sacrificar la preferencia individual de A para liberar T1 para C."
        : "Calcula la diferencia entre el voraz ($58) y el óptimo global ($52).";
      fb2.dataset.state = val === 6 ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o9-1"] = {
    introduccion: {
      lead: "Elegir el mínimo de cada fila por separado puede asignar dos veces el mismo trabajo. La solución debe cubrir todas las tareas sin repetir persona.",
      sections: [
        { title: "Personas, trabajos y costos", paragraphs: [
          "Si dos personas son más rápidas en la misma tarea, sus preferencias individuales generan un choque. Prueba qué pasa si dejas esa tarea a una y asignas la alternativa a la otra. Compara la suma de los dos tiempos. El mejor par de asignaciones depende de la diferencia de costos entre alternativas, además del mínimo de cada fila.",
          "Tres técnicos deben hacerse cargo de tres equipos. Los tiempos de Ana son dos, cuatro y siete; los de Bruno son tres, ocho y nueve; los de Carla son seis, cinco y uno. Cada equipo debe quedar con una sola persona. El objetivo es minimizar el tiempo total de trabajo.",
          "Define ⟦x_{ij}⟧ igual a uno cuando el técnico i atiende el equipo j. Como cada persona recibe un equipo, la suma por fila debe ser uno. Como cada equipo se asigna una vez, la suma por columna también debe ser uno.",
          "Las filas representan personas aunque las columnas también sumen uno. Mantén ese significado al transcribir el problema: cambiar el orden de los índices sin cambiar los costos haría que tomaras el tiempo de una pareja distinta. Cada costo multiplica solo el indicador de su pareja.",
        ] },
        { title: "Asignaciones permitidas", paragraphs: [
          "Si Ana y Bruno eligen individualmente su trabajo más rápido, ambos toman el primero. Elegir primero a Ana y mandarle a Bruno el segundo cuesta diez entre ambos. Permutar esos trabajos cuesta siete: Ana toma el segundo en cuatro y Bruno el primero en tres.",
          "Añade el tercer trabajo para Carla, con tiempo uno. El plan cuesta ocho. Para demostrar que es óptimo, considera qué pasaría si Carla no toma el tercero: su menor tiempo restante es cinco y alguien distinto debe ocupar el tercer trabajo por al menos siete. Esos dos trabajos ya cuestan doce.",
          "Si Carla toma el tercero, quedan dos asignaciones entre Ana y Bruno. Compara dos más ocho frente a cuatro más tres. La segunda da siete, así que el total mínimo es ocho. Este razonamiento enumera alternativas con una cota que permite descartar algunas rápidamente.",
          "La suma de tiempos mide carga total, pero el término «rápido» puede significar otra cosa si los técnicos trabajan simultáneamente. Para terminar temprano interesaría el mayor tiempo asignado, no la suma. Pide confirmar ese criterio antes de decidir qué función objetivo usar.",
        ] },
        { title: "Comparar sumas y cotas", paragraphs: [
          "Si aumentas de uno a cinco el tiempo de Carla para el tercer trabajo, el plan encontrado cuesta doce. Verifica las otras asignaciones: dejar a Carla con el segundo exige al menos siete para el tercero y al menos dos para el primero, por lo que esas alternativas cuestan al menos catorce.",
          "Para ver por qué sirve la reducción, anota el mínimo de cada fila de la matriz de tiempos. Restar a toda una fila su mínimo reduce en esa misma cantidad el costo de cualquier asignación completa, porque cada técnico participa una vez. Haz lo mismo con las columnas tras reducir las filas. La segunda resta también modifica todos los planes completos por la misma cantidad, pues cada equipo se asigna una vez. Por eso la asignación óptima conserva su identidad y los ceros indican combinaciones que alcanzan las cotas reducidas.",
          "Supón que tras las restas las dos primeras filas tienen su único cero en la primera columna, y que la tercera tiene ceros en las otras dos. El total de las restas constituye una cota, pero todavía no existe una asignación de tres ceros. Si eliges el primer cero inmediatamente, agotas la columna necesaria para la otra fila. Curiosamente, contar ceros sería insuficiente porque hay cuatro. Lo importante es poder elegir uno por fila y uno por columna.",
        ] },
      ],
      summary: [
        "Filas: técnicos",
        "Columnas: trabajos",
        "Cota inferior: suma de los mínimos de las filas",
      ],
    },
    layoutMode: "grafico",
    preguntaInicial: {
      prompt: "¿Por qué elegir la tarea más barata para cada persona por separado falla frente al óptimo global en una asignación 1 a 1?",
      context: "Tenemos 3 técnicos (A, B, C) y 3 tareas (T1, T2, T3) con matriz de costos [[10,15,20], [12,18,25], [14,22,30]]. Todos tienen su mínimo en T1.",
    },
    visualizacion: {
      title: "Matriz interactiva de asignación uno a uno",
      summary: "Haz clic en las celdas para asignar cada técnico y compara el plan voraz ($58) contra el óptimo global ($52).",
      interactiveMountId: "opt-o9-1-matrix",
    },
    intuicion: "Si cada técnico escoge independientemente su costo mínimo, todos chocan en T1. Incluso asignando por turnos (el primero toma su mejor opción y los demás se conforman), el resultado voraz ($58) es peor que ceder T1 a C para alcanzar el óptimo global ($52).",
    notacion: {
      summary: "Modelo binario de asignación cuadrada n × n:",
      formula: "min Z = sum_i sum_j c_{ij} x_{ij}\ns.a.  sum_j x_{ij} = 1   (cada persona i)\n      sum_i x_{ij} = 1   (cada tarea j)\n      x_{ij} in {0, 1}",
      caption: "Asignación uno a uno",
    },
    ejemploResuelto: {
      statement: "Comparación de permutaciones en la matriz 3×3:",
      steps: [
        "Elección individual: A->T1 ($10), B->T1 ($12), C->T1 ($14) -> INVÁLIDA (T1 repetida).",
        "Asignación voraz secuencial: A->T1 ($10), B->T2 ($18), C->T3 ($30) -> Z = $58.",
        "Óptimo global: A->T3 ($20), B->T2 ($18), C->T1 ($14) -> Z* = $52.",
      ],
      conclusion: "El óptimo global ahorra $6 respecto al algoritmo voraz.",
    },
    practicaGuiada: {
      prompt: "Alterna los botones 'Voraz por persona (58)' y 'Óptimo global (52)' para inspeccionar cómo se redistribuyen las elecciones.",
      hint: "Observa qué técnico tiene la mayor penalización al pasar de T1 a T3: C sube +16, mientras A solo sube +10.",
    },
    ejerciciosMountId: "opt-o9-1-ejercicios",
    resumen: [
      { title: "Reglas de asignación", text: "La asignación 1 a 1 requiere exactamente un 1 por fila y por columna." },
      { title: "Óptimo global", text: "Optimizar por fila separadamente produce conflictos o costos subóptimos frente al óptimo global." },
    ],
    cierre: "En O9-2 extenderemos este modelo a matrices rectangulares, tareas incompatibles por habilidades y la nota de extensión sobre el Algoritmo Húngaro.",
    nextLesson: { id: "opt-o9-2", label: "Continuar con O9-2: Matrices rectangulares y habilidades →" },
    mount(article) {
      mountAssignmentMatrixExplorer(article.querySelector("#opt-o9-1-matrix"));
      mountO91Exercises(article.querySelector("#opt-o9-1-ejercicios"));
    },
  };

  function mountO92Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Técnicos, habilidades requeridas y matriz rectangular (4×3)</h3>
            <p>Tenemos <strong>4 técnicos</strong> (<code>Téc 1..4</code>) y <strong>3 tareas</strong> (<code>Red, BD, Seg</code>). <code>Téc 1</code> no tiene habilidad para <code>Seg</code>; <code>Téc 3</code> no tiene habilidad para <code>BD</code>. Completa las restricciones:</p>
            <div class="opt-ex2-grid">
              <label>Por cada técnico <code>i in {1..4}</code> (sobra 1 técnico):
                <select data-ex1-row aria-label="Restricción por técnico">
                  <option value="">-- elegir --</option>
                  <option value="le">sum_j x_{ij} &lt;= 1</option>
                  <option value="eq">sum_j x_{ij} = 1</option>
                </select>
              </label>
              <label>Por cada tarea <code>j in {Red, BD, Seg}</code>:
                <select data-ex1-col aria-label="Restricción por tarea">
                  <option value="">-- elegir --</option>
                  <option value="eq">sum_i x_{ij} = 1</option>
                  <option value="le">sum_i x_{ij} &lt;= 1</option>
                </select>
              </label>
              <label>Incompatibilidad por habilidad (<code>Téc 1</code> sin <code>Seg</code>):
                <select data-ex1-inc aria-label="Restricción incompatibilidad">
                  <option value="">-- elegir --</option>
                  <option value="ok">x_{1,Seg} = 0 (excluir arco)</option>
                  <option value="one">x_{1,Seg} = 1</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar modelo 4×3</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const r = root.querySelector("[data-ex1-row]")?.value;
      const c = root.querySelector("[data-ex1-col]")?.value;
      const inc = root.querySelector("[data-ex1-inc]")?.value;
      if (r === "le" && c === "eq" && inc === "ok") {
        fb1.textContent = "Correcto: como hay 4 técnicos para 3 tareas, las filas llevan <= 1, las columnas = 1 y las tareas sin habilidad requerida se fijan en 0.";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = "Revisa: con 4 técnicos y 3 tareas, un técnico queda sin tarea (<= 1), toda tarea debe cubrirse (= 1) y sin habilidad x_{ij} = 0.";
        fb1.dataset.state = "err";
      }
    });
  }

  PyBook.optLessonSpecs["opt-o9-2"] = {
    introduccion: {
      lead: "Una persona puede quedar libre cuando sobran técnicos. Aun así, cada reparación obligatoria necesita un técnico habilitado.",
      sections: [
        { title: "Tareas obligatorias y personas disponibles", paragraphs: [
          "Con tres personas y dos tareas, puede quedar una persona sin asignación si las reglas lo permiten. Si una tarea requiere una habilidad específica, elimina los pares prohibidos antes de comparar tiempos. La matriz debe representar estas condiciones para que el óptimo sea un plan ejecutable.",
          "Una mesa de ayuda tiene tres técnicos y dos reparaciones. La primera requiere una acreditación que solo tienen Ana y Carla. La segunda la pueden asumir los tres. Cada técnico puede realizar como máximo una reparación. Hay que cubrir todas las reparaciones al menor costo.",
          "Representa solo pares habilitados en un conjunto ⟦H⟧. Crea un indicador binario por cada pareja de ese conjunto. Alternativamente puedes conservar una matriz rectangular completa y fijar en cero el indicador de Bruno con la primera reparación. Ambas representaciones imponen la prohibición.",
          "Como cada reparación se debe realizar, escribe una igualdad por columna usando únicamente los técnicos autorizados. Para la primera, la suma tiene dos términos. Por cada fila usa menor o igual a uno: hay una persona disponible que podría quedar sin reparación.",
        ] },
        { title: "Comprobar pares habilitados", paragraphs: [
          "La primera reparación cuesta seis con Ana y cuatro con Carla. Para la segunda, los costos de Ana, Bruno y Carla son tres, dos y uno. El mínimo de cada columna se alcanza con Carla, pero las dos elecciones juntas violan su capacidad de una reparación.",
          "Prueba Carla en la primera y Bruno en la segunda. Pagas cuatro más dos, total seis. Si Carla atiende la segunda, Ana debe tomar la primera y el costo es seis más uno, total siete. Si Carla queda libre, la opción más económica es Ana y Bruno, con costo ocho.",
          "Puedes certificar el plan sin escribir todos los pares: separa los casos según la tarea de Carla. Cada combinación fija la primera reparación o reduce el conjunto de candidatos para la segunda. La enumeración es completa porque Carla solo puede tener una tarea o ninguna.",
          "Para aplicar un algoritmo que requiera una matriz cuadrada, se puede añadir una tarea ficticia que represente quedar libre. Si quedar libre no cuesta, asigna costo cero a esa columna. La reparación prohibida sigue prohibida, aun si un algoritmo prefiere ver una matriz llena.",
        ] },
        { title: "Transformación y sensibilidad", paragraphs: [
          "Si Bruno queda ausente, evalúa los dos técnicos restantes. Carla con la primera y Ana con la segunda cuesta siete. La asignación inversa también cuesta siete. Ambos planes cumplen las mismas reglas y el juez debería aceptar cualquiera si solo pide un óptimo.",
          "Supón que una reparación pasa a requerir dos personas distintas. Conserva la variable binaria para cada par compatible y cambia la suma de esa columna para que iguale dos. Para representar que ningún técnico trabaja en dos reparaciones a la vez, conserva la suma de cada fila como máximo uno. Si solo Ana está habilitada para esa reparación, la suma de su columna nunca supera uno y el problema es inviable. Si Ana y Carla están habilitadas, la columna queda determinada, y solo Bruno puede cubrir la otra reparación.",
          "La asignación agregada cuenta personas, aunque puede que la segunda persona deba tener una especialidad distinta. Por ejemplo, una de las dos debe poder validar una instalación. En ese caso suma únicamente las asignaciones de quienes pueden validar en la columna relevante y exige al menos uno. No basta incrementar el cupo total. Revisa el equipo obtenido con dos preguntas distintas. Cuántas personas hay y quién cumple la función obligatoria. El modelo expresa la primera con una igualdad de cobertura y la segunda con una desigualdad sobre un subconjunto de candidatos.",
        ] },
      ],
      summary: [
        "Cobertura: una persona por reparación",
        "Disponibilidad: como máximo un encargo por persona",
        "Par prohibido: omítelo de las decisiones",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cómo adaptamos la asignación cuando hay más técnicos que tareas (matriz rectangular) y restricciones de habilidades requeridas?",
      context: "4 técnicos deben cubrir 3 tareas especializadas (Red, BD, Seguridad) donde no todos poseen las certificaciones necesarias.",
    },
    notacion: {
      summary: "Asignación rectangular (m > n) con incompatibilidades por habilidad:",
      formula: "min Z = sum_{(i,j) in H} c_{ij} x_{ij}   (solo pares habilitados H)\ns.a.  sum_{j : (i,j) in H} x_{ij} <= 1   (cada técnico a lo más 1 tarea)\n      sum_{i : (i,j) in H} x_{ij} = 1    (cada tarea exactamente 1 técnico)\n      x_{ij} = 0 si (i,j) not in H,   x_{ij} in {0, 1}",
      caption: "Asignación rectangular con habilidades requeridas",
    },
    ejemploResuelto: {
      statement: "4 técnicos y 3 tareas con costos habilitados (Téc1: Red=12, BD=18; Téc2: Red=15, BD=14, Seg=20; Téc3: Red=16, Seg=17; Téc4: BD=19, Seg=15):",
      steps: [
        "Téc 1 solo puede tomar Red o BD (no Seg); Téc 3 solo Red o Seg (no BD); Téc 4 solo BD o Seg.",
        "Asignación óptima habilitada: Téc 1 -> Red ($12), Téc 2 -> BD ($14), Téc 4 -> Seg ($15), quedando Téc 3 en reserva.",
      ],
      conclusion: "Costo mínimo factible respetando habilidades = $41.",
    },
    visualizacion: {
      title: "Extensión del curso: Algoritmo Húngaro (Kuhn-Munkres)",
      summary: "El Algoritmo Húngaro permite resolver matrices cuadradas n × n de asignación en tiempo O(n^3) mediante reducción de filas/columnas y recubrimiento mínimo de ceros. Se incluye como extensión del curso; en la práctica, la formulación binaria admite directamente matrices rectangulares e incompatibilidades.",
    },
    intuicion: "En problemas rectangulares nunca pongas = 1 tanto en filas como en columnas si m != n, porque volverías el sistema infactible. El lado más grande lleva <= 1 (alguien queda disponible) y las incompatibilidades se modelan excluyendo la variable o fijando x_{ij} = 0.",
    practicaGuiada: {
      prompt: "Configura correctamente las desigualdades y exclusiones de habilidad en el ejercicio inferior.",
      hint: "Si m = 4 técnicos y n = 3 tareas, solo pueden asignarse 3 técnicos.",
    },
    ejerciciosMountId: "opt-o9-2-ejercicios",
    resumen: [
      { title: "Pares habilitados", text: "En problemas rectangulares (m > n), las filas llevan <= 1 y las columnas = 1." },
      { title: "Algoritmo húngaro", text: "Las habilidades requeridas se modelan restringiendo el dominio de pares válidos (i, j) in H." },
      "El Algoritmo Húngaro queda identificado como extensión para el caso cuadrado clásico.",
    ],
    cierre: "Completaste O9 · Asignación. En O10 abordarás flujo en redes de camino más corto, flujo máximo y flujo a costo mínimo.",
    nextLesson: { id: "opt-o10-1", label: "Continuar con O10-1 →" },
    mount(article) {
      mountO92Exercises(article.querySelector("#opt-o9-2-ejercicios"));
    },
  };
})();
