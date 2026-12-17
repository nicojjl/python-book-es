(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  function mountO12PolicyAndSensitivityExplorer(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    let policy = "A";
    let demand = 35;
    let cap1 = 30;

    function draw() {
      // Node 1: c1 = 20 USD/kW, fixed = 100, cap = cap1
      // Node 2: c2 = 35 USD/kW, fixed = 80, cap = 30
      const cap2 = 30;
      const totalCap = cap1 + cap2;
      let status = "";
      let method = "";
      let detail = "";

      if (demand > totalCap) {
        status = "INFACTIBLE";
        method = policy === "A" ? "PL (Simplex / linprog)" : "MILP (Branch & Bound / milp)";
        detail = `La demanda (${demand} kW) supera la capacidad máxima conjunta (${cap1} + ${cap2} = ${totalCap} kW). Ninguna política puede cubrirla sin ampliar capacidad.`;
      } else if (policy === "A") {
        method = "PL (Simplex / linprog)";
        const x1 = Math.min(demand, cap1);
        const x2 = Math.max(0, demand - x1);
        const z = 20 * x1 + 35 * x2;
        const active1 = x1 === cap1 ? "activa (holgura = 0)" : `con holgura = ${cap1 - x1} kW`;
        status = `Óptimo PL: Z* = $${z}`;
        detail = `Usa x1 = ${x1} kW (nodo barato, ${active1}) y x2 = ${x2} kW. Si subes demanda en 1 kW cuando x1 está saturado, el costo marginal salta de $20 a $35/kW.`;
      } else {
        method = "MILP (Branch & Bound / milp)";
        // Policy B requires N+1 redundancy: both nodes must be active (y1=1, y2=1) with min 5 kW each
        if (demand < 10) {
          status = "INFACTIBLE bajo Política B";
          detail = "La política N+1 exige al menos 5 kW en cada uno de los 2 nodos (10 kW mínimo).";
        } else {
          const x1 = Math.min(demand - 5, cap1);
          const x2 = demand - x1;
          const z = 100 + 80 + 20 * x1 + 35 * x2;
          status = `Óptimo MILP (N+1): Z* = $${z}`;
          detail = `Enciende ambos nodos (y1=y2=1, costo fijo $180), asigna x1 = ${x1} kW y x2 = ${x2} kW. La redundancia cuesta más que Política A, pero tolera caída de 1 nodo.`;
        }
      }

      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-solver-lab">
            <div class="opt-guided-actions">
              <button type="button" class="code-btn ${policy === "A" ? "opt-primary-btn" : ""}" data-pol="A">Política A: Costo mínimo (PL)</button>
              <button type="button" class="code-btn ${policy === "B" ? "opt-primary-btn" : ""}" data-pol="B">Política B: Redundancia N+1 (MILP)</button>
            </div>
            <div class="opt-ex2-grid">
              <label>Demanda total D: <strong>${demand} kW</strong>
                <input type="range" min="15" max="65" step="5" value="${demand}" data-sens-d />
              </label>
              <label>Capacidad nodo barato (cap1): <strong>${cap1} kW</strong>
                <input type="range" min="20" max="45" step="5" value="${cap1}" data-sens-c />
              </label>
            </div>
            <div class="opt-solver-result" aria-live="polite">
              <strong>Método: ${method} · ${status}</strong>
              <p>${detail}</p>
            </div>
          </div>
        `
      );

      root.querySelectorAll("[data-pol]").forEach((btn) => {
        btn.addEventListener("click", () => {
          policy = btn.dataset.pol;
          draw();
        });
      });
      root.querySelector("[data-sens-d]")?.addEventListener("input", (e) => {
        demand = Number(e.target.value);
        draw();
      });
      root.querySelector("[data-sens-c]")?.addEventListener("input", (e) => {
        cap1 = Number(e.target.value);
        draw();
      });
    }
    draw();
  }

  function mountO121Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Filtrar ruido, explicitar supuestos y elegir método</h3>
            <p>Un informe dice: <em>"El edificio fue pintado en 2022, tiene 30 kW en Nodo 1 ($20/kW) y 30 kW en Nodo 2 ($35/kW). Si exigimos redundancia N+1 (encender ambos nodos con binarias y_1, y_2), ¿qué ocurre?"</em></p>
            <div class="opt-ex2-grid">
              <label>Dato irrelevante a descartar:
                <select data-ex1-irr aria-label="Dato irrelevante">
                  <option value="">-- elegir --</option>
                  <option value="ok">El año en que se pintó el edificio (2022)</option>
                  <option value="no">La capacidad de 30 kW</option>
                </select>
              </label>
              <label>Método adecuado al incorporar y_1, y_2 in {0, 1}:
                <select data-ex1-met aria-label="Método adecuado">
                  <option value="">-- elegir --</option>
                  <option value="ok">MILP (Ramificación y Acotamiento / milp)</option>
                  <option value="lp">PL continuo puro (linprog)</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const irr = root.querySelector("[data-ex1-irr]")?.value;
      const met = root.querySelector("[data-ex1-met]")?.value;
      if (irr === "ok" && met === "ok") {
        fb1.textContent = "Correcto: filtras el ruido del enunciado y seleccionas MILP al introducir variables binarias de encendido.";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = "Revisa: el año de pintura no afecta costos ni balances; con variables binarias y_i necesitas MILP.";
        fb1.dataset.state = "err";
      }
    });
  }

  PyBook.optLessonSpecs["opt-o12-1"] = {
    advancedNote: {
      title: "El precio de una unidad adicional",
      paragraphs: ["El costo marginal de la demanda mide cuánto cuesta servir una unidad más. El precio sombra de una capacidad mide el cambio del valor óptimo cuando amplías ese recurso. Ambos requieren verificar que el escenario se mantenga en su rango."],
      link: { id: "opt-o2-1", label: "Ver dualidad y sensibilidad en O2-1" },
    },
    introduccion: {
      lead: "La política más barata depende de lo que se exige al operar. Compáralas sobre la misma demanda y mide el costo de mantener una segunda sede activa.",
      sections: [
        { title: "Dos políticas para una misma demanda", paragraphs: [
          "Imagina que un plan económico concentra toda la carga en una estación. Si la empresa exige mantener servicio ante un fallo, el objetivo y las restricciones deben representar una política diferente. Formula las dos decisiones y comprueba cómo se modifica la recomendación cuando cambian los costos o la demanda.",
          "Un sistema debe suministrar treinta unidades de servicio. A puede entregar hasta treinta a costo dos por unidad y B hasta veinte a costo cuatro. La gerencia compara una política de costo puro con otra que exige mantener las dos sedes activas. Vamos a precisar qué cambia al introducir esa política.",
          "Define ⟦x_A,x_B⟧ como cantidades de servicio. En la política de costo puro suma ambas y exige que alcancen exactamente treinta. Los topes físicos vienen de los datos. Minimiza ⟦Z=2x_A+4x_B⟧, porque cada unidad paga la tarifa de su sede.",
          "Reemplaza ⟦x_A⟧ por ⟦30-x_B⟧. El costo queda en ⟦60+2x_B⟧. Cada unidad que pasa de A a B agrega dos al costo. En la política de costo puro, es factible usar A para todo y el valor mínimo es sesenta.",
        ] },
        { title: "Costo de repartir la carga", paragraphs: [
          "Si mantener una sede activa exige procesar al menos cinco, agrega un indicador binario por sede. Para A escribe ⟦5y_A≤x_A≤30y_A⟧, para B el tope es veinte. Exigir ambas activas equivale a ⟦y_A+y_B=2⟧. Los indicadores hacen visible la política aunque en este caso queden fijados.",
          "La política de dos sedes exige ⟦x_B≥5⟧. Como B es más cara, su cantidad óptima es cinco y A cubre veinticinco. El costo variable es setenta. Si las dos aperturas tienen costos fijos, agrégalos con sus indicadores antes de comparar costos totales.",
          "Ahora reduce la capacidad de A a veinticuatro. En ambas políticas, B debe aportar al menos seis. El costo variable mínimo pasa a setenta y dos. La condición de mínimo cinco para B deja de ser la que fija el reparto. Esta comparación muestra cuándo una regla se vuelve vinculante.",
          "Mantener las dos sedes activas reparte el tráfico en condiciones normales. Si el requisito real es sobrevivir a la caída de A, hay que formular otro escenario: B sola podría entregar como máximo veinte, insuficiente para treinta. El nombre «redundancia» debe venir acompañado de una condición que puedas comprobar.",
        ] },
        { title: "Cambios de capacidad y costo marginal", paragraphs: [
          "Prueba aumentar la capacidad de B a treinta sin cambiar las tarifas. Puedes satisfacer la demanda con B sola, aunque sea más caro. Para recomendar una política, informa por separado el costo de operación normal y qué ocurre durante una falla. Así el lector puede decidir si el gasto adicional se justifica.",
          "Para examinar sensibilidad formula una variante con costos dos y cuatro, y añade un tercer proveedor de emergencia que cobra ocho y puede atender diez. Propón primero un pedido de treinta y cinco. Producir treinta con el proveedor más barato agota su capacidad. Asigna cinco al siguiente y obtén un costo de ochenta. Para justificar la regla, toma un plan en que el proveedor caro opera mientras queda disponibilidad en uno barato. Mueve una unidad al barato conservando la cantidad entregada y reduce el costo en la diferencia de tarifas.",
          "Para un pedido de cincuenta y uno se llenan los dos primeros y se necesita una unidad de emergencia. El costo pasa a ciento cuarenta y ocho. A partir de cincuenta y uno, cada unidad adicional cuesta ocho hasta llegar a sesenta. Un pedido de sesenta y uno queda fuera por capacidad total. Describe la función de costo por intervalos de demanda. Cada pendiente corresponde al proveedor marginal en ese tramo. Ese razonamiento supone que los precios son constantes y que cambiar el reparto no activa cargos fijos. Un escenario con costos fijos requiere decidir también si conviene abrir el proveedor.",
        ] },
      ],
      summary: [
        "Demanda inicial: 30 unidades",
        "Política adicional: ⟦x_B≥5⟧",
        "Sensibilidad: revisa qué sede aporta la siguiente unidad",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cómo pasamos de un encargo con ruido y dos políticas posibles a elegir el método correcto y explicar cómo cambia el óptimo al variar demanda o capacidad?",
      context: "Comparamos dos políticas plausibles para abastecer D kW entre dos nodos: Política A (minimizar costo variable en PL) frente a Política B (redundancia N+1 con encendido binario en MILP).",
    },
    notacion: {
      summary: "Comparación de dos políticas plausibles sobre los mismos datos:",
      formula: "Política A (PL):   min 20 x1 + 35 x2   s.a. x1 + x2 = D,  0 <= x1 <= cap1, 0 <= x2 <= 30\nPolítica B (MILP): min 100 y1 + 80 y2 + 20 x1 + 35 x2   s.a. 5 y_i <= x_i <= cap_i y_i, y1 + y2 = 2",
      caption: "Dos modelos plausibles para dos políticas distintas",
    },
    ejemploResuelto: {
      statement: "Qué cambia al variar demanda (D = 35 kW) o capacidad (cap1 = 30 kW):",
      steps: [
        "Con D = 35 kW y cap1 = 30 kW: Política A asigna x1 = 30, x2 = 5 -> Z* = $775 (el nodo 1 está saturado).",
        "Si cap1 sube a 35 kW, x1 absorbe los 5 kW extra y Z* baja a 20(35) = $700 (ahorro de $15/kW).",
        "Si elegimos Política B (N+1), Z* sube por los costos fijos ($180), comprando tolerancia a fallas.",
      ],
      conclusion: "Variar demanda o capacidad mueve qué restricciones quedan activas y puede cambiar la recomendación operativa.",
    },
    visualizacion: {
      title: "Comparador de políticas y sensibilidad a demanda/capacidad",
      summary: "Cambia entre Política A (PL) y Política B (MILP) y ajusta D y cap1 para ver cómo cambian método, factibilidad y costo.",
      interactiveMountId: "opt-o12-1-viz",
    },
    intuicion: "En problemas reales no existe 'un único modelo verdadero': el mismo sistema admite modelos distintos según la política de la organización (costo mínimo vs. redundancia). Además, filtrar información irrelevante y declarar supuestos evita discusiones estériles en revisión.",
    practicaGuiada: {
      prompt: "Mueve el deslizador de demanda D hasta superar cap1 + 30 kW para observar cuándo el sistema pasa de óptimo a infactible.",
      hint: "Fíjate también en qué ocurre cuando D <= 30 vs D > 30.",
    },
    ejerciciosMountId: "opt-o12-1-ejercicios",
    resumen: [
      { title: "Datos y supuestos", text: "Descarta información irrelevante y declara explícitamente los supuestos (demanda determinística, divisibilidad)." },
      { title: "Comparación de políticas", text: "Políticas distintas (costo puro vs. redundancia) producen modelos y métodos distintos (PL vs. MILP)." },
      { title: "Sensibilidad", text: "El análisis de sensibilidad muestra cuándo una restricción pasa de tener holgura a ser cuello de botella." },
    ],
    cierre: "En O12-2 cerrarás el curso con la guía práctica para defender tu modelo en una revisión técnica.",
    nextLesson: { id: "opt-o12-2", label: "Continuar con O12-2: Guía de defensa en revisión técnica →" },
    mount(article) {
      mountO12PolicyAndSensitivityExplorer(article.querySelector("#opt-o12-1-viz"));
      mountO121Exercises(article.querySelector("#opt-o12-1-ejercicios"));
    },
  };

  function mountO12DefenseChecklist(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    const items = [
      { id: "dom", label: "1. Dominio de variables: justifiqué por qué cada variable es continua (R >= 0), entera (Z >= 0) o binaria ({0, 1})." },
      { id: "con", label: "2. Restricciones y constantes: expliqué el significado físico/contractual de cada cota y por qué usa =, <= o >=." },
      { id: "met", label: "3. Elección de método: justifiqué PL (Simplex), MILP (B&B), CP o Redes y verifiqué el estado del solver." },
      { id: "lim", label: "4. Límites de la conclusión: declaré supuestos, sensibilidad ante demanda/capacidad y rango donde la recomendación cambia." },
    ];
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <div class="opt-ex-card">
            <h3>Lista de chequeo para defensa técnica del modelo</h3>
            <div class="opt-lp-con-list">
              ${items.map(
                (it) => html`
                  <label class="opt-graph-con-item">
                    <input type="checkbox" data-def-item="${it.id}" />
                    <span>${it.label}</span>
                  </label>
                `
              )}
            </div>
            <p class="opt-feedback" data-def-status aria-live="polite">Marca los 4 pilares conforme revisas tu modelo antes de presentarlo.</p>
          </div>

          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio final · Límites de la conclusión en revisión técnica</h3>
            <p>En la revisión técnica te preguntan: <em>"¿Tu recomendación sigue siendo válida si la demanda sube un 30% mañana?"</em>. ¿Cuál es la respuesta rigurosa?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o122-ex1" value="ok" /> Indicar los límites de la conclusión: mostrar en qué rango de demanda sigue factible/óptima la base actual y dónde se satura o vuelve infactible</label>
              <label><input type="radio" name="o122-ex1" value="bad" /> Afirmar que el óptimo calculado hoy sirve para cualquier demanda futura sin recalcular</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar defensa técnica</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const defStatus = root.querySelector("[data-def-status]");
    root.querySelectorAll("[data-def-item]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const checkedCount = root.querySelectorAll("[data-def-item]:checked").length;
        defStatus.textContent =
          checkedCount === 4
            ? "Defensa completa (4/4): dominio, restricciones, método y límites de la conclusión listos para revisión técnica."
            : `Progreso de revisión: ${checkedCount}/4 pilares verificados.`;
        defStatus.dataset.state = checkedCount === 4 ? "ok" : "";
      });
    });

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o122-ex1"]:checked')?.value;
      fb1.textContent = val === "ok"
        ? "Excelente: un ingeniero defiende su modelo declarando exactamente bajo qué supuestos y rangos de parámetros se sostiene la conclusión."
        : "Error: una solución puntual solo es válida bajo los datos y supuestos asumidos; fuera de ese rango puede cambiar de base o volverse infactible.";
      fb1.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o12-2"] = {
    advancedNote: {
      title: "Memo de continuidad para una red de campus",
      paragraphs: ["Compara las necesidades de Finanzas, Operaciones y Continuidad académica. Distingue la capacidad confirmada de la capacidad pendiente y defiende qué decisión se puede tomar con los datos actuales."],
      link: { id: "opt-caso-telematico", label: "Abrir el caso integrador telemático" },
    },
    introduccion: {
      lead: "Una buena defensa permite reconstruir la decisión y entender cuándo dejaría de ser válida. Empieza por el encargo y termina con una recomendación verificable.",
      sections: [
        { title: "Decisión, evidencia y audiencia", paragraphs: [
          "En una revisión, presenta primero qué decisión debe tomar la persona que usa el modelo. Después muestra los datos, las reglas y el resultado en ese orden. Reserva un momento para explicar en qué condiciones cambiaría la recomendación. Una prueba con una demanda distinta puede mostrar si la decisión es estable.",
          "Te piden presentar al equipo de operaciones un plan de distribución para veinticuatro cajas. Una ruta barata cobra dos por caja y acepta dieciocho. La otra cobra cinco. El ejercicio consiste en explicar la decisión y mostrar qué cambia si los datos del encargo dejan de cumplirse.",
          "Define ⟦x⟧ para las cajas de la ruta barata y ⟦y⟧ para las de la otra. Son enteras y no negativas porque se despachan cajas completas. La demanda exacta da ⟦x+y=24⟧. Si se admitieran envíos de más, tendría que cambiar esa interpretación o justificarse por qué una igualdad sigue siendo suficiente.",
          "Agrega ⟦x≤18⟧ por capacidad de la ruta barata. Construye ⟦Z=2x+5y⟧ sumando los costos unitarios multiplicados por las cajas. Si la ruta cara también tiene capacidad finita, debes añadirla; si no te dan ese dato, declara que en el escenario asumido puede cubrir el remanente.",
        ] },
        { title: "Reconstrucción del plan y del costo", paragraphs: [
          "Despeja ⟦y=24-x⟧ y sustituye en el objetivo. Obtienes ⟦Z=120-3x⟧. Trasladar una caja desde la ruta cara a la barata ahorra tres. Con las condiciones dadas conviene llevar x hasta dieciocho y poner seis cajas en la otra ruta.",
          "Reconstruye la decisión con números: dieciocho más seis entrega veinticuatro, la barata usa toda su capacidad y el costo es treinta y seis más treinta, total sesenta y seis. Este cálculo se puede repetir sin el solucionador y deja claro qué parte del resultado viene de cada ruta.",
          "Describe el alcance de la garantía. Con las tarifas y capacidades fijadas, el costo cae con cada caja desplazada hasta llegar al tope. Eso demuestra optimalidad para este modelo. Si el precio depende del volumen o hay gastos fijos por viaje, la pendiente de tres podría dejar de describir el costo.",
          "Reduce la capacidad barata a quince. La solución cambia a quince y nueve, con costo setenta y cinco. El aumento de nueve se explica porque tres cajas salen de la ruta barata y cada transferencia agrega tres. Esta comparación sirve para responder preguntas de sensibilidad en la revisión.",
        ] },
        { title: "Recomendación y contingencia", paragraphs: [
          "Cierra con una recomendación comprobable: programa dieciocho cajas por la ruta barata y seis por la alternativa, y confirma que la alternativa acepta al menos seis. Si ambas admitieran un total menor que veinticuatro, el modelo quedaría infactible y habría que negociar capacidad o modificar el encargo.",
          "Ensaya una exposición de contingencia para el mismo equipo. Supón que la ruta barata puede transportar cuatro cajas menos de lo previsto. Empieza actualizando el parámetro de capacidad y conserva el requisito de entregar veinticuatro. La estimación anterior debe recalcularse. Si había dieciocho cajas en la ruta barata, quedan catorce. Deriva el pedido para la otra ruta restando catorce a veinticuatro. Antes de publicar un costo, verifica que realmente puedes transportar diez por esa ruta y señala qué decisión operativa corresponde si no puede.",
          "Distingue también si las cajas pueden esperar. Si deben llegar todas ese día, una cota demasiado baja vuelve inviable el escenario. Si la empresa permite aplazar entregas, registra cada unidad pendiente y aplica su penalización. La suma de envíos y pendientes iguala el pedido y conserva la trazabilidad del compromiso. En la presentación informa cantidad entregada, cantidad aplazada y costo para ambos escenarios. Esa comparación permite decidir entre contratar transporte adicional o aceptar el retraso con sus consecuencias explícitas.",
        ] },
      ],
      summary: [
        "Demanda: ⟦x+y=24⟧",
        "Ruta económica: ⟦x≤18⟧",
        "Escenario alternativo: revisa el plan si baja la capacidad",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cómo defender un modelo de optimización ante una revisión técnica sin quedarse solo en 'el computador dio este número'?",
      context: "Integramos toda la ruta O0–O12 en una guía de defensa técnica de 4 pilares: dominio de variables, restricciones, método y límites de la conclusión.",
    },
    notacion: {
      summary: "Los 4 pilares de una defensa técnica sólida:",
      formula: "1) Dominio de variables: R>=0 (flujos), Z>=0 (equipos), {0,1} (decisiones lógicas)\n2) Cada restricción: unidad homogénea, operador (=, <=, >=) y constante documentada\n3) Método elegido: PL / MILP / CP / Red + verificación independiente de Ax <= b\n4) Límites de la conclusión: supuestos determinísticos y rango de sensibilidad",
      caption: "Guía de defensa técnica del modelo",
    },
    ejemploResuelto: {
      statement: "Ejemplo de defensa ejecutiva en 4 frases:",
      steps: [
        "Variables: x_i >= 0 continuas para potencia eléctrica en kW; y_i in {0, 1} para encendido de nodos.",
        "Restricciones: cobertura x1 + x2 = D [kW] y capacidades x_i <= cap_i y_i.",
        "Método: MILP (scipy.optimize.milp) con gap = 0% y verificación independiente de balances.",
        "Límites: válido mientras D <= 60 kW y tarifas permanezcan determinísticas; si D > 60 kW el sistema es infactible.",
      ],
      conclusion: "Defender un modelo es hacer explícito qué decide, qué asume y dónde deja de ser válido.",
    },
    visualizacion: {
      title: "Guía interactiva para revisión técnica",
      summary: "Verifica los 4 pilares antes de presentar tu modelo o proyecto final.",
      interactiveMountId: "opt-o12-2-guide",
    },
    intuicion: "En ingeniería, la credibilidad de una recomendación cuantitativa no proviene de la complejidad del algoritmo, sino de la transparencia con que justificas tus variables, tus restricciones, tu método y los límites bajo los cuales la conclusión se mantiene.",
    practicaGuiada: {
      prompt: "Completa la lista de chequeo y responde la pregunta de revisión técnica.",
      hint: "Nunca prometas optimalidad fuera del rango de validez de tus parámetros.",
    },
    ejerciciosMountId: "opt-o12-2-ejercicios",
    resumen: [
      { title: "Variables y restricciones", text: "Justifica siempre el dominio de cada variable y el sentido (=, <=, >=) de cada restricción." },
      { title: "Método y verificación", text: "Documenta el método empleado, su estado de convergencia y tu verificación independiente." },
      { title: "Límites de la decisión", text: "Explicita los límites de la conclusión y cómo cambia la decisión ante variaciones de demanda o capacidad." },
    ],
    cierre: "¡Completaste todas las unidades O0–O12 de Optimización! Ya puedes revisar controles (C1–C7) y proyectos integradores (P1–P3).",
    mount(article) {
      mountO12DefenseChecklist(article.querySelector("#opt-o12-2-guide"));
    },
  };
})();
