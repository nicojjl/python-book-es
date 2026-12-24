(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  const DIAG_QUESTIONS = [
    {
      id: "sistemas",
      topic: "Sistemas lineales",
      reviewId: "opt-o0-1",
      reviewLabel: "Repasar sistemas lineales y pivoteo (O0-1)",
      prompt: "1. Sistemas lineales: Si 2x + y = 10 y x + 2y = 8, ¿cuál es el punto de intersección (x, y)?",
      options: [
        { value: "ok", label: "(4, 2)" },
        { value: "swap", label: "(2, 4)" },
        { value: "bad", label: "(5, 3)" },
      ],
      why: "Restando 2 veces la segunda ecuación a la primera: -3y = -6 → y = 2, luego x = 4.",
    },
    {
      id: "inecuaciones",
      topic: "Inecuaciones",
      reviewId: "opt-o0-2",
      reviewLabel: "Repasar inecuaciones y semiplanos (O0-2)",
      prompt: "2. Inecuaciones: Al despejar x en -3x <= 12, ¿qué desigualdad resulta?",
      options: [
        { value: "flip", label: "x <= -4" },
        { value: "ok", label: "x >= -4" },
        { value: "sign", label: "x >= 4" },
      ],
      why: "Dividir por un número negativo (-3) invierte el sentido de la desigualdad.",
    },
    {
      id: "rectas",
      topic: "Rectas",
      reviewId: "opt-o0-2",
      reviewLabel: "Repasar rectas e interceptos (O0-2)",
      prompt: "3. Rectas: ¿Dónde corta al eje y (x = 0) la recta 4x + 2y = 20?",
      options: [
        { value: "x", label: "(5, 0)" },
        { value: "ok", label: "(0, 10)" },
        { value: "bad", label: "(0, 5)" },
      ],
      why: "Con x = 0 queda 2y = 20, por lo que y = 10 y el intercepto vertical es (0, 10).",
    },
    {
      id: "matrices",
      topic: "Matrices",
      reviewId: "opt-o0-1",
      reviewLabel: "Repasar producto matriz-vector (O0-1)",
      prompt: "4. Matrices: Si A tiene dimensión 3×2 y x es un vector 2×1, ¿qué dimensión tiene Ax?",
      options: [
        { value: "ok", label: "3×1" },
        { value: "2x2", label: "2×2" },
        { value: "undef", label: "No está definido" },
      ],
      why: "Un producto (3×2)(2×1) es válido porque coinciden las columnas de A (2) con las filas de x (2), dando un vector 3×1.",
    },
    {
      id: "sumatorias",
      topic: "Sumatorias",
      reviewId: "opt-o0-2",
      reviewLabel: "Repasar sumatorias y producto punto (O0-2)",
      prompt: "5. Sumatorias: Con c = [3, 5, 2] y x = [2, 1, 4], ¿cuánto vale sum_{i=1..3} c_i x_i?",
      options: [
        { value: "17", label: "17" },
        { value: "ok", label: "19" },
        { value: "21", label: "21" },
      ],
      why: "3·2 + 5·1 + 2·4 = 6 + 5 + 8 = 19.",
    },
    {
      id: "codigo",
      topic: "Lectura de código elemental",
      reviewId: "opt-o0-2",
      reviewLabel: "Repasar lectura de código en Python (O0-2)",
      prompt: "6. Código Python: ¿Qué imprime `sum(a * b for a, b in zip([4, 2], [3, 5])) <= 20`?",
      options: [
        { value: "ok", label: "False (porque 22 <= 20 es falso)" },
        { value: "true", label: "True (porque 20 <= 20 es verdadero)" },
        { value: "err", label: "Error de sintaxis por zip" },
      ],
      why: "4*3 + 2*5 = 12 + 10 = 22, y 22 <= 20 evalúa a False.",
    },
    {
      id: "estructuras",
      topic: "Estructuras de datos",
      reviewId: "opt-o0-2",
      reviewLabel: "Repasar índices y colecciones (O0-2)",
      prompt: "7. Estructuras en Python: con filas = [[2, 1], [4, 3]], ¿qué devuelve filas[1][0]?",
      options: [{ value: "bad", label: "2" }, { value: "bad2", label: "3" }, { value: "ok", label: "4" }],
      why: "El primer índice elige la segunda fila y el segundo índice toma su primer elemento.",
    },
  ];

  const diagnosticDomains = {
    sistemas: "Álgebra lineal", matrices: "Álgebra lineal",
    inecuaciones: "Geometría", rectas: "Geometría", sumatorias: "Sumas ponderadas",
    codigo: "Lectura de Python", estructuras: "Estructuras de Python",
  };

  const diagnosticPractice = {
    sistemas: ["Resuelve ⟦x+y=7⟧ y ⟦x-y=1⟧ sumando las dos filas.", "⟦(4,3)⟧. Sumar elimina y, y sustituir permite recuperarla."],
    matrices: ["¿Cuántos componentes produce una matriz de cuatro filas y tres columnas al aplicarla a un vector de tres componentes?", "Cuatro. Cada fila aporta un componente."],
    inecuaciones: ["Despeja x en ⟦-2x≥8⟧.", "⟦x≤-4⟧. Dividir por un número negativo invierte el orden."],
    rectas: ["Halla el intercepto vertical de ⟦3x+2y=6⟧.", "⟦(0,3)⟧. En el eje vertical x vale cero."],
    sumatorias: ["Multiplica y suma por pares las tarifas [2, 4] y las cantidades [3, 2].", "Catorce, porque dos por tres más cuatro por dos da catorce."],
    codigo: ["Evalúa `sum([3, 5]) > 8`.", "False. El resultado de la suma es igual a ocho."],
    estructuras: ["Encuentra `costos[0][1]` si `costos = [[8, 6], [4, 9]]`.", "Seis. Toma la primera fila y luego la segunda columna."],
  };

  const diagnosticKey = PyBook.storage?.KEYS?.OPT_DIAG?.key;

  function schedule(answers) {
    const failed = DIAG_QUESTIONS.filter(({ id }) => answers[id] !== "ok");
    const domains = [...new Set(failed.map(({ id }) => diagnosticDomains[id]))];
    return { domains, minutes: domains.length >= 2 ? failed.length * 6 : 0 };
  }

  function weeklyPlan() {
    const answers = PyBook.storage?.get(diagnosticKey, null);
    return answers && typeof answers === "object" ? schedule(answers) : { minutes: 0 };
  }

  function renderDiagnostic(catalog) {
    const { els, html } = PyBook._ctx;
    const welcomeId = catalog?.welcomeId || "optimizacion-bienvenida";

    PyBook.setSafeHtml(
      els.article,
      html`
        <article class="opt-lesson-shell opt-template-diag">
          <nav class="opt-breadcrumb" aria-label="Ruta del curso">
            <a href="#${welcomeId}">Optimización (INF30625)</a>
            <span aria-hidden="true"> / </span>
            <span>O0 · Diagnóstico de entrada</span>
          </nav>

          <header class="opt-lesson-header">
            <div class="opt-lesson-badges">
              <span class="opt-badge opt-badge-prep">Diagnóstico formativo · Sin nota</span>
              <span class="opt-tag">Semana 1</span>
              <span class="opt-tag">5 habilidades · 7 preguntas</span>
            </div>
            <h1>O0 · Diagnóstico breve de prerrequisitos</h1>
            <p class="opt-lead">
              Comprueba qué herramientas de álgebra lineal, geometría y Python ya dominas y qué conviene repasar antes de modelar en O1. Este diagnóstico no lleva calificación.
            </p>
          </header>

          <form id="opt-o0-diag-form" class="opt-ex-stack">
            ${DIAG_QUESTIONS.map(
              (q) => html`
                <fieldset class="opt-ex-card">
                  <legend><strong>${q.prompt}</strong></legend>
                  <div class="opt-ex-options">
                    ${q.options.map(
                      (opt) => html`
                        <label>
                          <input type="radio" name="diag-${q.id}" value="${opt.value}" />
                          <span>${opt.label}</span>
                        </label>
                      `
                    )}
                  </div>
                </fieldset>
              `
            )}
            <div class="opt-hero-actions">
              <button type="submit" class="code-btn opt-primary-btn">Ver recomendación de repaso</button>
              <button type="button" class="code-btn" id="opt-o0-diag-reset">Limpiar respuestas</button>
            </div>
          </form>

          <section id="opt-o0-diag-result" class="opt-diag-result" aria-live="polite"></section>
        </article>
      `
    );

    const form = els.article.querySelector("#opt-o0-diag-form");
    const resultBox = els.article.querySelector("#opt-o0-diag-result");
    const resetBtn = els.article.querySelector("#opt-o0-diag-reset");

    resetBtn?.addEventListener("click", () => {
      form?.reset();
      resultBox?.replaceChildren();
      PyBook.storage?.remove(diagnosticKey);
    });

    const saved = diagnosticKey && PyBook.storage.get(diagnosticKey, null);
    if (saved && form) {
      for (const input of form.querySelectorAll("input[type=radio]")) {
        input.checked = saved[input.name.replace(/^diag-/, "")] === input.value;
      }
    }

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const rows = DIAG_QUESTIONS.map((q) => {
        const chosen = form.querySelector(`input[name="diag-${q.id}"]:checked`)?.value || "";
        const ok = chosen === "ok";
        return { ...q, chosen, ok };
      });
      const weak = rows.filter((r) => !r.ok);
      const answers = Object.fromEntries(rows.map(({ id, chosen }) => [id, chosen]));
      const plan = schedule(answers);
      if (rows.every(({ chosen }) => chosen)) PyBook.storage?.set(diagnosticKey, answers);
      const readyCount = rows.length - weak.length;

      PyBook.setSafeHtml(
        resultBox,
        html`
          <section class="callout">
            <div class="callout-title">Resultado formativo (sin calificación): ${readyCount} de ${rows.length} preguntas correctas</div>
            <p>
              ${weak.length === 0
                ? "Respondiste correctamente las preguntas de las cinco habilidades. Puedes avanzar directamente a O1-1 o revisar los ejemplos de red en O0-1 y O0-2."
                : `Te conviene reforzar ${weak.length} tema(s) antes de modelar en O1. Usa los enlaces directos de abajo para ir al repaso corto correspondiente.`}
            </p>
            ${plan.minutes ? html`<p><strong>Semana 1 · Reserva ${plan.minutes} minutos extra</strong> antes de O1-1. Dedica seis minutos a cada repaso pendiente.</p>` : ""}
            <div class="opt-table-wrap">
              <table class="opt-table">
                <thead>
                  <tr>
                    <th scope="col">Tema</th>
                    <th scope="col">Estado</th>
                    <th scope="col">Repaso corto recomendado</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map(
                    (r) => html`
                      <tr>
                        <th scope="row">${r.topic}</th>
                        <td>${r.ok ? "Dominado" : r.chosen ? "Conviene repasar" : "Sin responder"}</td>
                        <td>${r.ok ? html`<a href="#${r.reviewId}">${r.reviewLabel}</a>` : html`
                          <button type="button" class="code-btn" data-opt-micro-link="${r.id}">Repaso de ${r.topic} · 6 min</button>`}</td>
                      </tr>
                    `
                  )}
                </tbody>
              </table>
            </div>
            ${weak.map((r) => html`
              <section id="micro-${r.id}" class="opt-meta-card opt-block" tabindex="-1">
                <h2>${r.topic} · 6 min</h2>
                <p>${r.why}</p>
                <p><strong>Comprueba</strong> ${diagnosticPractice[r.id][0]}</p>
                <details><summary>Ver solución</summary><p>${diagnosticPractice[r.id][1]}</p></details>
                <p><a href="#${r.reviewId}">${r.reviewLabel}</a></p>
              </section>
            `)}
            <p class="opt-cierre-note">
              <a href="#opt-o0-1" class="code-btn">Ir a O0-1 (Sistemas y matrices)</a>
              <a href="#opt-o0-2" class="code-btn">Ir a O0-2 (Semiplanos, sumatorias y código)</a>
              <a href="#opt-o1-1" class="code-btn opt-primary-btn">Ir a O1-1 (Del encargo al modelo) →</a>
            </p>
          </section>
        `
      );
      for (const link of resultBox.querySelectorAll("[data-opt-micro-link]")) {
        link.addEventListener("click", () => {
          resultBox.querySelector(`#micro-${link.dataset.optMicroLink}`)?.focus();
        });
      }
    });
    if (saved) form.requestSubmit();
  }

  const O01_ANIMATION = {
    id: "opt-o0-1-anim",
    title: "Intersección de dos rectas mediante eliminación lineal",
    kind: "compare",
    steps: [
      {
        say: "Partimos con dos ecuaciones de balance de tráfico en el enlace troncal.",
        items: [
          { label: "Decisión matemática", detail: "Escribir el sistema 2x1 + x2 = 10 y x1 + 2x2 = 8 en forma matricial.", active: true },
          { label: "Estado del sistema", detail: "⟦E1: 2x1 + x2 = 10\nE2: x1 + 2x2 = 8⟧" },
          { label: "Por qué cambia el estado", detail: "Las pendientes (-2 y -0,5) son distintas, por lo que existe un único punto de corte." },
        ],
        textAlternative: "Paso 1: Las rectas 2x1 + x2 = 10 (pendiente -2) y x1 + 2x2 = 8 (pendiente -1/2) tienen pendientes distintas y se cruzan en un único punto.",
      },
      {
        say: "Eliminamos x1 de la segunda fila usando pivoteo gaussiano.",
        items: [
          { label: "Decisión matemática", detail: "Aplicar E2 <- E2 - 0,5 · E1 para anular el coeficiente de x1.", active: true },
          { label: "Estado del sistema", detail: "⟦E1: 2x1 + x2 = 10\nE2: 1,5x2 = 3⟧" },
          { label: "Por qué cambia el estado", detail: "Al eliminar x1 de la segunda ecuación obtenemos una recta horizontal equivalente x2 = 2 sin alterar la intersección." },
        ],
        textAlternative: "Paso 2: Al restar 0,5 veces E1 de E2, la segunda ecuación se reduce a 1,5 x2 = 3, es decir, x2 = 2.",
      },
      {
        say: "Sustituimos hacia atrás para fijar el punto exacto de intersección.",
        items: [
          { label: "Decisión matemática", detail: "Reemplazar x2 = 2 en E1: 2x1 + 2 = 10 → x1 = 4.", active: true },
          { label: "Estado del sistema", detail: "Intersección única: (x1, x2) = (4, 2)" },
          { label: "Por qué cambia el estado", detail: "(4, 2) satisface simultáneamente ambas rectas: 2(4)+2 = 10 y 4+2(2) = 8." },
        ],
        textAlternative: "Paso 3: Sustituyendo x2 = 2 en 2x1 + x2 = 10 resulta x1 = 4. El punto (4, 2) pertenece a ambas rectas.",
      },
    ],
  };

  const O02_ANIMATION = {
    id: "opt-o0-2-anim",
    title: "Cómo una desigualdad selecciona un semiplano",
    kind: "compare",
    steps: [
      {
        say: "Trazamos primero la recta frontera reemplazando <= por =.",
        items: [
          { label: "Decisión matemática", detail: "Convertir 2x1 + x2 <= 10 en la recta frontera 2x1 + x2 = 10.", active: true },
          { label: "Estado geométrico", detail: "Frontera entre (0, 10) y (5, 0) divide el plano en dos semiplanos." },
          { label: "Por qué cambia el estado", detail: "La igualdad define el límite exacto donde la restricción de ancho de banda se satura." },
        ],
        textAlternative: "Paso 1: La recta 2x1 + x2 = 10 pasa por (0, 10) y (5, 0) y parte el plano en dos regiones.",
      },
      {
        say: "Evaluamos un punto de prueba fuera de la recta, como el origen (0, 0).",
        items: [
          { label: "Decisión matemática", detail: "Sustituir (0, 0) en 2x1 + x2 <= 10 → 0 <= 10 (Verdadero).", active: true },
          { label: "Estado geométrico", detail: "El punto de prueba (0, 0) cumple la desigualdad." },
          { label: "Por qué cambia el estado", detail: "Por continuidad lineal, todo punto del mismo lado de la frontera que (0, 0) también cumple <= 10." },
        ],
        textAlternative: "Paso 2: Al evaluar (0, 0) se obtiene 0 <= 10 (verdadero), confirmando que el lado del origen es factible.",
      },
      {
        say: "Seleccionamos el semiplano factible y descartamos el lado opuesto.",
        items: [
          { label: "Decisión matemática", detail: "Conservar el semiplano que contiene a (0, 0) incluida la frontera.", active: true },
          { label: "Estado geométrico", detail: "Región válida: semiplano inferior-izquierdo; punto (4, 4) da 12 > 10 (descartado)." },
          { label: "Por qué cambia el estado", detail: "Cada restricción lineal futura intersectará este semiplano reduciendo la región factible." },
        ],
        textAlternative: "Paso 3: Se selecciona el semiplano que contiene al origen (incluyendo la recta frontera por ser <=) y se descartan puntos como (4, 4) que suman 12 > 10.",
      },
    ],
  };

  PyBook.optLessonSpecs["opt-o0-1"] = {
    introduccion: {
      lead: "Dos balances sobre los mismos flujos determinan un reparto exacto. La eliminación revela el cruce sin cambiar qué pareja resuelve el sistema.",
      sections: [
        { title: "Dos recursos, un reparto", paragraphs: [
          "Piensa en dos flujos de datos que deben usar exactamente dos recursos compartidos. Cada límite aporta una información distinta. Sabes cuánta capacidad debe ocuparse en total, pero todavía debes determinar cuánto corresponde a cada flujo. Una ecuación lineal representa una de esas condiciones. Con una sola puedes construir varios repartos posibles cambiando un flujo y ajustando el otro. Añadir la segunda condición obliga a que el reparto satisfaga ambas a la vez. En el plano, cada ecuación es una recta. Su intersección representa un reparto que cumple las dos condiciones.",
          "Para ver el problema desde los datos, imagina que el primer flujo pesa dos unidades en el primer recurso y una en el segundo. El segundo flujo contribuye una unidad al primero y dos al segundo. Si los recursos deben alcanzar respectivamente diez y ocho unidades, obtienes las ecuaciones ⟦2x1 + x2 = 10⟧ y ⟦x1 + 2x2 = 8⟧. En la primera ecuación el diez representa un total conocido y los dos flujos son desconocidos. En la segunda cambian los coeficientes porque los recursos se consumen de otra forma. Leer así cada fila ayuda a saber por qué están allí los números.",
        ] },
        { title: "Eliminar una incógnita", paragraphs: [
          "Puedes resolverlo sustituyendo, pero la eliminación organiza los cálculos cuando hay más ecuaciones. Busca transformar el sistema para que una de las filas ya no dependa del primer flujo. Una fila vale como condición matemática aunque la multipliques por un número distinto de cero. También puedes restar a una fila un múltiplo de otra. El sentido es que si ambas igualdades se cumplen, también se cumple la igualdad que obtienes al combinarlas. La operación se puede deshacer sumando el mismo múltiplo, así que puedes recuperar la condición anterior junto con la fila que conservaste.",
          "En este ejemplo conserva la primera ecuación y réstale a la segunda la mitad de la primera. La mitad de la primera tiene un coeficiente uno delante del primer flujo, igual que la segunda. La resta elimina ese término. Del lado izquierdo quedan una vez y media el segundo flujo y del lado derecho queda tres. Dividir por una vez y media da ⟦x2 = 2⟧. Ya puedes regresar a la primera ecuación y obtener ⟦x1 = 4⟧. Comprueba ambos resultados en las filas originales. Esa sustitución permite detectar errores de signo o de cálculo antes de interpretar el reparto.",
        ] },
        { title: "Leer la matriz y comprobar", paragraphs: [
          "La notación matricial conserva exactamente esa información. La matriz guarda los coeficientes en el mismo orden que las incógnitas. El vector de incógnitas reúne los dos flujos y el vector del lado derecho reúne los totales conocidos. Multiplicar una fila de la matriz por el vector de incógnitas produce el consumo de un recurso. Cuando ves ⟦Ax = b⟧, puedes leerlo como «cada fila aplicará sus coeficientes al mismo reparto y deberá producir su propio total». La tabla de coeficientes ahorra escritura y te deja practicar las operaciones de fila directamente sobre los números.",
          "Hay otros resultados posibles cuando haces la eliminación. Si dos condiciones expresan la misma recta, combinar las filas puede producir una igualdad que siempre se cumple. En ese caso puede quedar una incógnita libre. Si la combinación produce una igualdad imposible como ⟦0 = 3⟧, no hay reparto común. Ver esto en las filas te permite interpretar qué salió mal sin buscar a ciegas números que satisfagan ambas condiciones. Practica separando primero filas dependientes de filas contradictorias y luego comprueba tu interpretación con el gráfico o sustituyendo en las ecuaciones.",
          "Antes de mirar la animación, elige qué incógnita intentarías eliminar y anota qué fila conservarías. Luego compara tu decisión con el paso mostrado. Si escogiste eliminar el segundo flujo en vez del primero, tu procedimiento puede ser igual de válido. Verifica que llegas al mismo par y que las dos ecuaciones originales se cumplen.",
        ] },
      ],
      summary: [
        "Condiciones: dos igualdades sobre el mismo reparto",
        "Pivote: resta media primera fila a la segunda",
        "Comprobación: ⟦(4,2)⟧ satisface ambas ecuaciones",
      ],
    },
    layoutMode: "estandar",
    preguntaInicial: {
      prompt: "En una red de enlaces de campus con dos rutas troncales (flujos x1 y x2 en Gbps), ¿cómo hallamos el reparto exacto que satura dos restricciones de tráfico y cómo lo escribimos en forma matricial Ax = b?",
      context: "Hilo conductor de O0: preparamos las herramientas de álgebra lineal y Python sobre una red de enlaces antes de modelar problemas completos en O1. Si vienes del diagnóstico, aquí repasas Sistemas lineales y Matrices.",
    },
    intuicion: "Cada ecuación lineal en dos variables representa una recta. Resolver un sistema 2×2 equivale geométricamente a encontrar el punto donde dos rectas se cruzan, y el pivoteo gaussiano automatiza esa búsqueda para sistemas de cualquier tamaño.",
    notacion: {
      summary: "Repaso corto de Sistemas lineales y Matrices: un sistema de m ecuaciones y n incógnitas se compacta como A x = b, donde A es m×n, x es n×1 y b es m×1.",
      caption: "Forma matricial del balance de tráfico",
      matrices: [
        { expression: "A = [[2, 1], [1, 2]]", label: "Matriz de coeficientes · 2 × 2" },
        { expression: "x = [[x1], [x2]]", label: "Vector de flujos · 2 × 1" },
        { expression: "b = [[10], [8]]", label: "Vector de capacidades · 2 × 1" },
      ],
      compact: "[[2, 1], [1, 2]] [[x1], [x2]] = [[10], [8]]",
    },
    ejemploResuelto: {
      statement: "Resolvemos el sistema 3×3 de flujo en nodos mediante pivoteo gaussiano: E1: x1 + x2 + x3 = 9, E2: 2x1 + x2 = 8, E3: x2 + 2x3 = 10.",
      steps: [
        "Operación E2 <- E2 - 2·E1: obtenemos -x2 - 2x3 = -10 (equivalente a x2 + 2x3 = 10).",
        "Notamos que E2' y E3 son la misma ecuación: x2 + 2x3 = 10, por lo que x3 es variable libre (parametrizable) y el sistema tiene infinitas soluciones de la forma x2 = 10 - 2x3, x1 = x3 - 1.",
        "Chequeo de dimensión: la matriz aumentada [A|b] tiene dimensión 3×4.",
      ],
      conclusion: "El pivoteo gaussiano detecta tanto soluciones únicas como variables libres cuando dos restricciones son dependientes.",
    },
    visualizacion: {
      title: "Animación: intersección de dos rectas",
      summary: "Observa cómo el pivoteo gaussiano transforma el sistema sin mover el punto de intersección.",
      interactiveMountId: "opt-o0-1-anim",
    },
    practicaGuiada: {
      prompt: "Antes de resolver el ejercicio autónomo, recuerda: en un producto matriz-vector A x, el número de columnas de A debe coincidir con el número de filas de x.",
      hint: "Si A es 3×2 y x es 2×1, el resultado A x tiene dimensión 3×1 (una fila por cada restricción).",
    },
    ejerciciosMountId: "opt-o0-1-ej",
    resumen: [
      { title: "Intersección única", text: "Un sistema lineal 2×2 no paralelo tiene solución única dada por la intersección de sus rectas." },
      { title: "Operaciones de fila", text: "El pivoteo gaussiano usa operaciones elementales de fila para triangular el sistema e identificar variables básicas y libres." },
      { title: "Forma matricial", text: "La forma matricial Ax = b permite expresar cientos de restricciones de manera compacta." },
    ],
    cierre: "Cierre: dominado el equilibrio algebraico y matricial, en O0-2 pasarás a desigualdades (semiplanos), sumatorias y verificación en Python.",
    nextLesson: { id: "opt-o0-2", label: "Continuar con O0-2: Semiplanos y Python →" },
    mount(article) {
      PyBook.optTemplates.mountOptStepper(article.querySelector("#opt-o0-1-anim"), O01_ANIMATION);
      const host = article.querySelector("#opt-o0-1-ej");
      if (!host) return;
      const { html } = PyBook._ctx;
      PyBook.setSafeHtml(
        host,
        html`
          <div class="opt-ex-card">
            <p class="opt-exercise-kicker">Ejercicio de salida · O0-1</p>
            <p>Al aplicar pivoteo sobre el sistema:</p>
            <div data-opt-math="block" class="opt-system">E1: x1 + 3x2 = 11${"\n"}E2: 2x1 + x2 = 7</div>
            <p><strong>¿Qué valor toma <span data-opt-math>x2</span> tras eliminar <span data-opt-math>x1</span>?</strong></p>
            <div class="opt-ex3-inputs">
              <label><span data-opt-math>x2 =</span> <input type="number" id="o01-x2-input" aria-label="Valor de x subíndice dos" placeholder="Escribe el valor numérico…" /></label>
              <button type="button" class="code-btn opt-primary-btn" id="o01-check-btn">✓ Comprobar pivoteo</button>
            </div>
            <p class="opt-exercise-hint">Compara los coeficientes de <span data-opt-math>x1</span> antes de eliminarlo.</p>
            <p class="opt-feedback" id="o01-fb" aria-live="polite"></p>
          </div>
        `
      );
      const fb = host.querySelector("#o01-fb");
      host.querySelector("#o01-check-btn")?.addEventListener("click", () => {
        const val = Number(host.querySelector("#o01-x2-input")?.value);
        if (val === 3) {
          fb.textContent = "Correcto: E2 - 2·E1 da -5x2 = -15, luego x2 = 3 (y x1 = 2).";
          fb.dataset.state = "ok";
        } else {
          fb.textContent = "Revisa la resta de filas: E2 - 2·E1 deja (1 - 6)x2 = 7 - 22, es decir -5x2 = -15.";
          fb.dataset.state = "err";
        }
      });
    },
  };

  PyBook.optLessonSpecs["opt-o0-2"] = {
    guidedProof: {
      title: "Por qué una región factible lineal es convexa",
      claim: "Si dos puntos a y b cumplen todas las restricciones lineales, cada mezcla ⟦p=ta+(1-t)b⟧ con ⟦0≤t≤1⟧ también cumple.",
      gaps: [
        "Escribe el valor de una fila r cuando se aplica al punto p.",
        "Usa el tope de la fila y los signos de t y (1−t).",
        "Completa el argumento para igualdades e intersecciones.",
      ],
      solution: [
        "Por linealidad, ⟦rp=t(ra)+(1-t)(rb)⟧.",
        "Como ra y rb son a lo sumo el límite L y ambos pesos son no negativos, ⟦rp≤tL+(1-t)L=L⟧.",
        "Una igualdad se conserva al ponderar dos valores iguales a L. El mismo argumento vale para cada fila y, por tanto, para su intersección.",
      ],
      challenge: "Demuestra o refuta: la unión de dos regiones factibles convexas siempre es convexa.",
      answer: "Refuta. Une los intervalos cerrados [0,1] y [3,4]. El 0 y el 4 pertenecen a la unión, pero su punto medio 2 no.",
    },
    introduccion: {
      lead: "Dibuja la frontera de la capacidad y prueba un punto para saber qué lado se conserva. Después calcula cuánto cuesta un reparto que cumple las restricciones.",
      sections: [
        { title: "El problema de capacidad", paragraphs: [
          "Dos flujos continuos comparten un enlace. Cada unidad del primero consume dos unidades de capacidad y cada unidad del segundo consume una. Hay diez disponibles. En el modelo auxiliar, cada unidad de esos flujos cuesta cinco y dos, respectivamente.",
          "Llama ⟦x_1⟧ y ⟦x_2⟧ a los flujos durante el mismo intervalo. Pueden ser cero y no pueden ser negativos. El diez es un dato de capacidad, aunque cambiemos el reparto.",
          "Al sumar lo que consumen los dos flujos aparece ⟦2x_1+x_2≤10⟧. El coeficiente dos proviene del consumo unitario del primer flujo. Para trazar el borde, agota la capacidad y resuelve ⟦2x_1+x_2=10⟧.",
        ] },
        { title: "Evaluación geométrica y factibilidad", paragraphs: [
          "Si el primer flujo es cero, el segundo llega como máximo a diez. Si el segundo es cero, el primero llega hasta cinco. Marca ⟦(0,10)⟧ y ⟦(5,0)⟧, y une esos puntos para obtener la recta.",
          "Prueba ⟦(0,0)⟧ y obtendrás ⟦0≤10⟧. Conserva el semiplano que lo contiene. El punto ⟦(3,4)⟧ queda exactamente sobre el borde porque consume diez. El punto ⟦(4,4)⟧ consume doce y queda fuera.",
        ] },
        { title: "Cálculo del costo", paragraphs: [
          "El costo de tres unidades del primero es quince y el de cuatro unidades del segundo es ocho. La suma da veintitrés. La fórmula ⟦5x_1+2x_2⟧ sale de multiplicar tarifas por cantidades y agregar ambos productos.",
          "En Python, separa la comprobación del límite y el cálculo del costo. Para varias restricciones, `all(...)` devuelve falso si alguna falla. Para la suma ponderada, `sum(c[i] * x[i] for i in range(n))` toma pares de tarifa y flujo.",
          "Cambia el límite de diez a ocho sin cambiar las tarifas. Los nuevos cortes con los ejes son cuatro y ocho. El plan de costo veintitrés deja de ser factible. Predice qué ocurre con ⟦(2,4)⟧ y comprueba su consumo: exactamente ocho.",
        ] },
        { title: "Qué ocurre entre dos repartos posibles", paragraphs: [
          "Une el origen con el punto ⟦(5,0)⟧. El punto medio ⟦(2,5;0)⟧ usa cinco unidades de capacidad, así que queda dentro. En cambio, al unir ⟦(5,0)⟧ con ⟦(0,10)⟧, el punto medio ⟦(2,5;5)⟧ vuelve a usar las diez. La razón es que el consumo de un reparto intermedio es el promedio de los consumos de los extremos. Este argumento explica por qué el triángulo del gráfico es convexo.",
        ] },
        { title: "Una segunda condición de capacidad", paragraphs: [
          "Ahora agrega un enlace independiente. En él se consume una unidad por cada unidad del primer flujo y tres por cada unidad del segundo, con capacidad doce. Deben cumplirse las dos condiciones a la vez. Para dibujar la nueva frontera, fija primero en cero el segundo flujo. Todo el recurso se dedica al primero y el corte horizontal queda en doce. Fija luego en cero el primero. Las doce unidades de recurso costean cuatro del segundo, así que el corte vertical queda en cuatro. El origen respeta ambos límites, porque en ese punto ningún enlace tiene consumo. Sombrea del lado del origen en cada recta. La intersección de las dos zonas expresa exactamente la palabra «ambos» del enunciado.",
          "Para encontrar dónde se cruzan las fronteras, despeja el segundo flujo en la primera ecuación. Queda como diez menos dos veces el primero. Reemplaza esa expresión en la igualdad del nuevo enlace. La suma queda como el primer flujo más treinta menos seis veces el primero. Al igualarla a doce, el primer flujo resulta igual a tres coma seis. El segundo queda en dos coma ocho. Sustituye ambos valores y comprueba que los dos consumos calzan. Junto al origen y los cortes factibles de los ejes, ese cruce delimita la región. Un plan de cuatro y tres consume once en el enlace original y trece en el nuevo. Queda fuera por dos motivos distintos. Un programa que evalúe solo una frontera puede desperdiciar ese diagnóstico.",
        ] },
      ],
      summary: [
        "Restricción: ⟦2x_1+x_2≤10⟧",
        "Costo: ⟦Z=5x_1+2x_2⟧",
        "Ejemplo: ⟦(3,4)⟧ cuesta 23",
      ],
    },
    layoutMode: "estandar",
    preguntaInicial: {
      prompt: "En la misma red de campus, ¿cómo verificamos geométricamente y en Python si un vector de tráfico x = (x1, x2) respeta un límite de capacidad 2x1 + x2 <= 10 y calculamos su costo acumulado ⟦∑_i c_i x_i⟧?",
      context: "Repaso corto de Inecuaciones, Rectas, Sumatorias y Lectura de código elemental.",
    },
    intuicion: "Una ecuación divide el plano con una recta; una inecuación elige uno de los dos lados (un semiplano). En Python, verificar un modelo significa evaluar una suma ponderada y comprobar que todas las desigualdades devuelvan True.",
    notacion: {
      summary: "Cuatro piezas de repaso rápido antes de O1:",
      caption: "Síntesis de rectas, inecuaciones, sumatorias y Python",
      rows: [
        { label: "Recta", expression: "ax + by = c", description: "Interceptos en ⟦(c/a, 0)⟧ y ⟦(0, c/b)⟧ cuando los coeficientes correspondientes son distintos de cero." },
        { label: "Inecuación", expression: "-kx <= m <=> kx >= -m", description: "El sentido cambia al multiplicar o dividir por un número negativo." },
        { label: "Sumatoria", expression: "∑_{i=1}^n c_i x_i = c_1 x_1 + c_2 x_2 + … + c_n x_n", description: "La notación compacta representa la suma de los productos." },
        { label: "Python", code: "sum(c[i] * x[i] for i in range(n))", description: "La misma suma con índices de Python, que empiezan en cero." },
      ],
    },
    ejemploResuelto: {
      statement: "Evaluamos el plan x = [3, 4] en la red con c = [5, 2] y límite 2x1 + x2 <= 10:",
      steps: [
        "Semiplano: 2(3) + 4 = 10 <= 10 → el punto está justo sobre la recta frontera, luego es factible.",
        "Sumatoria de costo: sum c_i x_i = 5·3 + 2·4 = 15 + 8 = 23.",
        "Grafo en Python: `red = {'N1': [('N2', 10)], 'N2': []}` representa nodos y capacidades salientes en O(1) por nodo.",
      ],
      conclusion: "El vector (3, 4) es factible en la frontera del semiplano con costo 23.",
    },
    visualizacion: {
      title: "Animación: selección de un semiplano",
      summary: "Observa cómo la frontera y un punto de prueba determinan qué lado del plano cumple la desigualdad.",
      interactiveMountId: "opt-o0-2-anim",
    },
    practicaGuiada: {
      prompt: "Antes de pasar a O1-1, verifica la lectura de código: en `all(a*x1 + b*x2 <= cap for a, b, cap in reglas)`, ¿qué devuelve `all(...)` si una sola regla falla?",
      hint: "`all(...)` devuelve `False` en cuanto cualquier restricción es falsa.",
    },
    ejerciciosMountId: "opt-o0-2-ej",
    resumen: [
      { title: "Sentido de la desigualdad", text: "Dividir o multiplicar una inecuación por un número negativo invierte su sentido." },
      { title: "Costo acumulado", text: "Un punto de prueba fuera de la recta frontera determina qué semiplano es factible." },
      { title: "Código de comprobación", text: "Las sumatorias lineales se traducen directamente a `sum(a*b for a, b in zip(c, x))` en Python." },
    ],
    cierre: "Cierre de O0: ya tienes los prerrequisitos listos. Si alguna duda persiste, repite el diagnóstico sin nota o avanza a modelar en O1-1.",
    nextLesson: { id: "opt-o1-1", label: "Comenzar O1-1: Del encargo al modelo →" },
    mount(article) {
      PyBook.optTemplates.mountOptStepper(article.querySelector("#opt-o0-2-anim"), O02_ANIMATION);
      const host = article.querySelector("#opt-o0-2-ej");
      if (!host) return;
      const { html } = PyBook._ctx;
      PyBook.setSafeHtml(
        host,
        html`
          <div class="opt-ex-card">
            <p><strong>Ejercicio de salida (O0-2):</strong> Dado <code>c = [4, 3]</code>, <code>x = [2, 3]</code> y la restricción <code>2*x[0] + x[1] &lt;= 6</code>, ¿cuál es el costo <code>sum(c_i x_i)</code> y el estado de factibilidad?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o02-ex" value="feas" /> Costo 17 y Factible</label>
              <label><input type="radio" name="o02-ex" value="ok" /> Costo 17 e Infactible (porque 2(2)+3 = 7 &gt; 6)</label>
              <label><input type="radio" name="o02-ex" value="badsum" /> Costo 15 e Infactible</label>
            </div>
            <button type="button" class="code-btn" id="o02-check-btn">Verificar respuesta</button>
            <p class="opt-feedback" id="o02-fb" aria-live="polite"></p>
          </div>
          <section class="opt-ex-card" id="o02-flow-lab" aria-label="Laboratorio interactivo de dos flujos">
            <p><strong>Práctica manipulable (O0-2 · enlace <code>2x₁ + x₂ ≤ 10</code>):</strong> ajusta los dos flujos o elige un caso, <strong>predice primero</strong> si queda en el interior, la frontera o el exterior, y luego calcula consumo y holgura.</p>
            <div class="opt-o02-controls" style="display:flex;flex-wrap:wrap;gap:0.85rem;align-items:center;margin:0.6rem 0;">
              <label>x₁ (usa 2 c/u): <input type="range" id="o02-x1" min="0" max="6" step="1" value="2" /> <strong id="o02-x1-val">2</strong></label>
              <label>x₂ (usa 1 c/u): <input type="range" id="o02-x2" min="0" max="10" step="1" value="3" /> <strong id="o02-x2-val">3</strong></label>
            </div>
            <div class="opt-o02-presets" style="display:flex;flex-wrap:wrap;gap:0.5rem;margin:0.5rem 0;">
              <button type="button" class="code-btn" data-o02-preset="2,3" aria-label="Caso: flujo uno 2, flujo dos 3">Caso (2, 3)</button>
              <button type="button" class="code-btn" data-o02-preset="3,4" aria-label="Caso: flujo uno 3, flujo dos 4">Caso (3, 4)</button>
              <button type="button" class="code-btn" data-o02-preset="4,3" aria-label="Caso: flujo uno 4, flujo dos 3">Caso (4, 3)</button>
            </div>
            <div class="opt-ex-options" role="radiogroup" aria-label="Predicción de ubicación respecto al cupo 10">
              <label><input type="radio" name="o02-pred" value="interior" aria-label="Interior" /> Interior (&lt; 10)</label>
              <label><input type="radio" name="o02-pred" value="frontera" aria-label="Frontera" /> Frontera (= 10)</label>
              <label><input type="radio" name="o02-pred" value="exterior" aria-label="Exterior" /> Exterior (&gt; 10)</label>
            </div>
            <button type="button" class="code-btn" id="o02-pred-btn">Comprobar predicción y calcular</button>
            <p class="opt-feedback" id="o02-pred-fb" aria-live="polite"></p>
            <p id="o02-result" hidden aria-live="polite"></p>
            <details class="opt-o02-alt" style="margin-top:0.65rem;">
              <summary>Alternativa textual (casos verificados del enlace 2x₁ + x₂ ≤ 10)</summary>
              <table>
                <thead><tr><th scope="col">Punto (x₁, x₂)</th><th scope="col">Consumo</th><th scope="col">Holgura (10 − uso)</th><th scope="col">Clasificación</th></tr></thead>
                <tbody>
                  <tr><td>(2, 3)</td><td>7</td><td>+3</td><td>Interior (factible)</td></tr>
                  <tr><td>(3, 4)</td><td>10</td><td>0</td><td>Frontera (factible)</td></tr>
                  <tr><td>(4, 3)</td><td>11</td><td>−1</td><td>Exterior (infactible)</td></tr>
                </tbody>
              </table>
            </details>
          </section>
        `
      );
      const fb = host.querySelector("#o02-fb");
      const x1Input = host.querySelector("#o02-x1");
      const x2Input = host.querySelector("#o02-x2");
      const x1Val = host.querySelector("#o02-x1-val");
      const x2Val = host.querySelector("#o02-x2-val");
      const predFb = host.querySelector("#o02-pred-fb");
      const resBox = host.querySelector("#o02-result");
      const predictionSelector = 'input[name="o02-pred"]:checked';
      const resetLabResult = () => {
        const previousPrediction = host.querySelector(predictionSelector);
        if (previousPrediction) previousPrediction.checked = false;
        if (x1Val && x1Input) x1Val.textContent = x1Input.value;
        if (x2Val && x2Input) x2Val.textContent = x2Input.value;
        if (resBox) {
          resBox.hidden = true;
          resBox.textContent = "";
        }
        if (predFb) {
          predFb.textContent = "";
          delete predFb.dataset.state;
        }
      };
      x1Input?.addEventListener("input", resetLabResult);
      x2Input?.addEventListener("input", resetLabResult);
      host.querySelectorAll("[data-o02-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [px1, px2] = btn.dataset.o02Preset.split(",");
          if (x1Input) x1Input.value = px1;
          if (x2Input) x2Input.value = px2;
          resetLabResult();
        });
      });
      host.querySelector("#o02-pred-btn")?.addEventListener("click", () => {
        const pred = host.querySelector(predictionSelector)?.value;
        if (!pred) {
          predFb.textContent = "Elige primero tu predicción (interior, frontera o exterior).";
          predFb.dataset.state = "warn";
          if (resBox) resBox.hidden = true;
          return;
        }
        const x1 = Number(x1Input?.value || 0);
        const x2 = Number(x2Input?.value || 0);
        const uso = 2 * x1 + x2;
        const holgura = 10 - uso;
        const real = uso < 10 ? "interior" : uso === 10 ? "frontera" : "exterior";
        if (resBox) {
          resBox.hidden = false;
          resBox.textContent = `Consumo: 2(${x1}) + ${x2} = ${uso} · Holgura: ${holgura} · Estado: ${real}.`;
        }
        if (pred === real) {
          predFb.textContent = `Correcto: (${x1}, ${x2}) queda en ${real} (uso ${uso} / 10).`;
          predFb.dataset.state = "ok";
        } else {
          predFb.textContent = `Tu predicción fue "${pred}", pero (${x1}, ${x2}) queda en ${real} (uso ${uso} / 10).`;
          predFb.dataset.state = "err";
        }
      });
      host.querySelector("#o02-check-btn")?.addEventListener("click", () => {
        const val = host.querySelector('input[name="o02-ex"]:checked')?.value;
        if (val === "ok") {
          fb.textContent = "Correcto: sum c_i x_i = 4·2 + 3·3 = 17, pero 2(2)+3 = 7 viola el tope <= 6.";
          fb.dataset.state = "ok";
        } else if (val === "feas") {
          fb.textContent = "El costo 17 es correcto, pero 2(2)+3 = 7 supera el límite 6 (punto en el semiplano prohibido).";
          fb.dataset.state = "err";
        } else {
          fb.textContent = "Revisa la sumatoria: 4*2 + 3*3 = 8 + 9 = 17, y 7 > 6 es infactible.";
          fb.dataset.state = "err";
        }
      });
    },
  };

  PyBook.optO0Diagnostic = {
    id: "opt-o0-diagnostico",
    render: renderDiagnostic,
    schedule,
    weeklyPlan,
  };
})();
