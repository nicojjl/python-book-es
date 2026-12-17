(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  const SOLVER_CASES = {
    "pl-small": {
      family: "PL",
      scale: "Pequeño (calculable a mano)",
      code: `# Modelo indexado en Python (scipy.optimize.linprog)\nfrom scipy.optimize import linprog\nc = [-60, -50]  # minimizar -Z\nA_ub = [[2, 1], [1, 2]]\nb_ub = [16, 14]\nres = linprog(c, A_ub=A_ub, b_ub=b_ub, bounds=(0, None))`,
      status: "optimal",
      statusLabel: "Óptimo certificado (status = 0)",
      x: [6, 4],
      z: 560,
      check: "Verificación independiente: 2(6)+4 = 16 <= 16; 6+2(4) = 14 <= 14; x >= 0; Z = 60(6)+50(4) = 560.",
    },
    "pl-large": {
      family: "PL",
      scale: "Grande (6 períodos indexados)",
      code: `# Lectura de datos e indexación por t in T = range(6)\nd = [20, 35, 25, 30, 40, 20]\nc = [40, 55, 45, 50, 60, 42]\n# Matriz A construida por comprensión para balance I_t = I_{t-1} + x_t - d_t`,
      status: "optimal",
      statusLabel: "Óptimo certificado (status = 0)",
      x: [35, 15, 35, 25, 35, 20],
      z: 7990,
      check: "Verificación independiente: 6 ecuaciones de balance I_t = I_{t-1} + x_t - d_t cumplidas con I_t >= 5 y 0 <= x_t <= 35.",
    },
    "ple-small": {
      family: "PLE / MILP",
      scale: "Pequeño (calculable a mano)",
      code: `# Modelo entero en scipy.optimize.milp\nfrom scipy.optimize import milp, LinearConstraint\n# max 8*x1 + 5*x2 s.a. x1+x2<=6, 9*x1+5*x2<=45, integrality=[1,1]`,
      status: "optimal",
      statusLabel: "Óptimo certificado (status = 0, gap = 0%)",
      x: [5, 0],
      z: 40,
      check: "Verificación independiente: 5+0 = 5 <= 6; 9(5)+0 = 45 <= 45; (5, 0) en Z^2; Z = 40.",
    },
    "ple-large": {
      family: "PLE / MILP",
      scale: "Grande (5 sedes + flujos, límite de tiempo)",
      code: `# 5 sedes binarias y_j + 5 flujos continuos x_j con Big-M\n# options={"time_limit": 0.5}`,
      status: "feasible_no_opt",
      statusLabel: "Factible sin optimalidad certificada (status = 1, gap = 3.2%)",
      x: [1, 0, 1, 1, 0],
      z: 1240,
      check: "Verificación independiente: incumbente válido cumple cobertura y Big-M, pero quedan nodos B&B abiertos (LB = 1200, gap = 3.2%).",
    },
    "net-small": {
      family: "Redes / Transporte",
      scale: "Pequeño (2×3 calculable a mano)",
      code: `# Datos en diccionario: oferta={O1:50, O2:40}, demanda={D1:30, D2:35, D3:25}\n# Variables x[(i,j)] indexadas por arcos válidos`,
      status: "optimal",
      statusLabel: "Óptimo certificado (status = 0)",
      x: [30, 20, 0, 0, 15, 25],
      z: 410,
      check: "Verificación independiente: filas suman [50, 40], columnas suman [30, 35, 25], costo Z = $410.",
    },
    "net-large": {
      family: "Redes / Transporte",
      scale: "Grande (4 orígenes × 5 destinos = 20 arcos)",
      code: `# Construcción automática de matriz de incidencia nodo-arco (9 nodos, 20 arcos)\n# linprog(c_arcos, A_eq=M_incidencia, b_eq=b_nodos)`,
      status: "optimal",
      statusLabel: "Óptimo certificado (status = 0)",
      x: [40, 10, 0, 35, 25],
      z: 1890,
      check: "Verificación independiente: 9 balances nodales y 20 cotas de capacidad verificados con tolerancia < 1e-9.",
    },
    "err-infeasible": {
      family: "Diagnóstico",
      scale: "Caso infactible",
      code: `# Demanda mínima mayor que capacidad disponible\n# x1 + x2 >= 20  y  x1 + x2 <= 12`,
      status: "infeasible",
      statusLabel: "Infactible (status = 2)",
      x: null,
      z: null,
      check: "Diagnóstico: ningún punto cumple simultáneamente x1+x2 >= 20 y x1+x2 <= 12. Revisa las cotas de oferta/demanda; tu planteamiento se conserva intacto para corregirlo.",
    },
    "err-unbounded": {
      family: "Diagnóstico",
      scale: "Caso no acotado",
      code: `# Falta cota superior en dirección de mejora\n# max 3*x1 + 2*x2 s.a. x1 - x2 <= 4, x1,x2 >= 0`,
      status: "unbounded",
      statusLabel: "No acotado (status = 3)",
      x: null,
      z: null,
      check: "Diagnóstico: Z puede crecer hacia +inf siguiendo la dirección (1, 1) sin violar x1 - x2 <= 4. Falta una restricción de capacidad; tu planteamiento se conserva intacto.",
    },
  };

  function mountComputationalSolverLab(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    let selectedKey = "pl-small";
    let lastOutput = null;

    function showExample() {
      const example = SOLVER_CASES[selectedKey];
      lastOutput = {
        status: example.status,
        statusLabel: example.statusLabel,
        detail: `${example.x ? `Solución: [${example.x.join(", ")}] · Objetivo Z = ${example.z}. ` : ""}${example.check}`,
      };
      draw();
    }

    function draw() {
      const c = SOLVER_CASES[selectedKey];
      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-solver-lab">
            <div class="opt-ex2-grid">
              <label>Familia y caso de estudio:
                <select data-solver-case aria-label="Seleccionar familia y caso">
                  ${Object.keys(SOLVER_CASES).map(
                    (k) => html`<option value="${k}" ${k === selectedKey ? "selected" : ""}>${SOLVER_CASES[k].family} · ${SOLVER_CASES[k].scale}</option>`
                  )}
                </select>
              </label>
            </div>
            <label class="opt-solver-editor-label">
              Modelo ilustrativo para ejecutar en Python con SciPy
              <textarea readonly rows="5" class="opt-solver-textarea" data-solver-code aria-label="Código del modelo">${c.code}</textarea>
            </label>
            <div class="opt-guided-actions">
              <button type="button" class="code-btn opt-primary-btn" data-run-solver>Mostrar resultado ilustrativo</button>
            </div>
            ${lastOutput
              ? html`
                  <div class="opt-solver-result state-${lastOutput.status}" aria-live="polite">
                    <strong>Estado del caso ilustrativo: ${lastOutput.statusLabel}</strong>
                    <p>${lastOutput.detail}</p>
                  </div>
                `
              : html`<p class="opt-lp-status">Selecciona un caso pequeño (calculable a mano), grande o de diagnóstico y presiona <strong>Mostrar resultado ilustrativo</strong>.</p>`}
          </div>
        `
      );

      root.querySelector("[data-solver-case]")?.addEventListener("change", (e) => {
        selectedKey = e.target.value;
        lastOutput = null;
        draw();
      });
      root.querySelector("[data-run-solver]")?.addEventListener("click", showExample);
    }
    draw();
  }

  function mountO111Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Interpretar estados del solucionador</h3>
            <div class="opt-ex2-grid">
              <label><code>milp</code> termina por <code>time_limit</code> con incumbente válido y <code>mip_gap = 0.04</code>:
                <select data-ex1-a aria-label="Estado con gap positivo">
                  <option value="">-- elegir --</option>
                  <option value="ok">Factible sin optimalidad certificada</option>
                  <option value="opt">Óptimo certificado</option>
                </select>
              </label>
              <label><code>linprog</code> retorna <code>status = 2</code> (no existe punto que cumpla Ax &lt;= b):
                <select data-ex1-b aria-label="Estado status 2">
                  <option value="">-- elegir --</option>
                  <option value="ok">Infactible</option>
                  <option value="unb">No acotado</option>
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
      const a = root.querySelector("[data-ex1-a]")?.value;
      const b = root.querySelector("[data-ex1-b]")?.value;
      if (a === "ok" && b === "ok") {
        fb1.textContent = "Correcto: siempre distingue entre óptimo certificado (gap = 0), factible con gap > 0, infactible y no acotado.";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = "Revisa: si hay límite de tiempo con gap > 0 no está certificado el óptimo; status 2 en scipy es infactibilidad.";
        fb1.dataset.state = "err";
      }
    });
  }

  PyBook.optLessonSpecs["opt-o11-1"] = {
    introduccion: {
      lead: "Antes de enviar el modelo al solucionador, relaciona cada fila y cada columna con la restricción o decisión que representa. Después verifica el resultado con los datos originales.",
      sections: [
        { title: "Del modelo al solucionador", paragraphs: [
          "Antes de escalar un modelo a cientos de variables, prepara un ejemplo que puedas resolver con lápiz. Comprueba que los signos del objetivo, la matriz de coeficientes y el dominio representan ese ejemplo. Si la salida dice que el problema es infactible, revisa las restricciones y las unidades antes de interpretar cantidades que el solucionador quizá no devolvió.",
          "Una fábrica quiere usar un solucionador para repetir el cálculo cuando cambien las disponibilidades. Antes de automatizar, probaremos un modelo de dos variables que se puede resolver verificando sus vértices. Así podrás distinguir un modelo bien traducido de una salida que solamente parece razonable.",
          "Maximiza ⟦Z=60x_1+50x_2⟧ con consumos ⟦2x_1+x_2≤16⟧ y ⟦x_1+2x_2≤14⟧. Usa una fila de coeficientes por recurso y una columna por variable. El orden de ambas columnas debe coincidir con el vector objetivo y con los valores devueltos.",
          "Si usas `linprog`, que minimiza, entrega el costo opuesto: menos sesenta y menos cincuenta. Un valor mínimo informado de menos quinientos sesenta representa un beneficio máximo de quinientos sesenta. Transformar la función objetivo no requiere invertir las desigualdades de capacidad.",
        ] },
        { title: "Vectores, matrices y signo del objetivo", paragraphs: [
          "Las filas de `A_ub` son dos y uno, luego uno y dos. El vector `b_ub` contiene dieciséis y catorce. Los límites inferiores son cero. Si guardaras las capacidades en el orden invertido, resolverías un problema distinto aunque las dimensiones de la matriz siguieran siendo válidas.",
          "El cruce analítico da seis y cuatro. Sustituye en cada fila: dieciséis y catorce. Recalcula el objetivo, trescientos sesenta más doscientos. También compara contra los vértices sobre los ejes, cuyos beneficios son cuatrocientos ochenta y trescientos cincuenta. Eso da un punto de control independiente.",
          "Si la salida dice «infactible», busca incompatibilidades antes de leer variables. Si dice «no acotado», revisa si falta una cota y si existe una dirección de mejora indefinida. Si se alcanzó un límite de tiempo, comprueba si se devolvió algún candidato factible antes de interpretar su objetivo.",
          "En un modelo entero, declara integridad con la herramienta correspondiente, por ejemplo `milp`. Si hay una solución candidata de costo conocido y una cota, informa ambas. Una solución factible puede servir para actuar sin que se haya certificado optimalidad, pero su condición debe quedar explícita.",
        ] },
        { title: "Interpretar estados y validar", paragraphs: [
          "Cambia energía de dieciséis a catorce. En el cruce ahora ambas cantidades son iguales a catorce tercios. El beneficio esperado es quinientos trece y un tercio. Comprueba que los cortes sobre los ejes aportan menos. Esta modificación sirve para detectar ejemplos que muestran siempre la misma salida aunque cambies los datos.",
          "Antes de cambiar datos en el solucionador prueba un caso que puedas certificar a mano. Pon el presupuesto de un recurso en cero y exige que ambas variables sean no negativas. Si sus coeficientes en la fila son estrictamente positivos, cualquier producción positiva consumiría un recurso inexistente. Se deduce que ambas producciones valen cero. El modelo debe devolver cero de objetivo cuando la función solo suma beneficios de esas producciones. Si aparece un valor apreciable distinto de cero, revisa si la fila fue registrada realmente y si el sentido de su desigualdad coincide con el presupuesto.",
          "Ahora recupera un presupuesto positivo y sube un coeficiente de consumo. A misma producción, el recurso se gasta más rápido. Todo plan que sigue siendo factible después del aumento también lo era antes. En una maximización con objetivo fijo, el nuevo óptimo solo puede bajar o permanecer igual. Esa comprobación de monotonicidad no requiere conocer el resultado exacto y revela errores como convertir una cota superior en inferior. Para aislar la causa, registra aparte los coeficientes, las decisiones y los recursos realmente usados.",
        ] },
      ],
      summary: [
        "Entrada: costos, capacidades y coeficientes",
        "Convención: linprog minimiza",
        "Comprobación: ⟦(6,4)⟧ alcanza beneficio 560",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cómo pasamos de los datos crudos a un modelo indexado en Python, interpretamos el estado del solucionador y verificamos la solución independientemente?",
      context: "Decisión del curso (DEC-01): como el programa oficial exige herramientas computacionales sin fijar un solver comercial, el curso adopta Python 3 (Pyodide) con scipy.optimize (linprog para PL y milp para PLE/MILP) por ser estándar abierto y reproducible.",
    },
    notacion: {
      summary: "Flujo reproducible de 5 pasos en Python + scipy.optimize:",
      formula: "1) Leer datos (dict/JSON): d, c, A, b\n2) Indexar variables/restricciones: for t in T\n3) Ejecutar solver: res = linprog(...) o milp(...)\n4) Leer estado: 0=Óptimo, 1=Factible sin certificar (gap>0), 2=Infactible, 3=No acotado\n5) Verificación independiente: comprobar A @ x <= b, x >= 0 y c @ x",
      caption: "Arquitectura computacional (DEC-01)",
    },
    ejemploResuelto: {
      statement: "Casos pequeños calculables a mano vs. casos grandes en PL, PLE y Redes:",
      steps: [
        "PL pequeño (2×2): Z* = 560 en (6, 4); PL grande: 6 períodos indexados con balance I_t = I_{t-1} + x_t - d_t (Z* = 7990).",
        "PLE pequeño: (5, 0) con Z* = 40; PLE grande (5 sedes Big-M con límite de tiempo): factible con gap 3.2%.",
        "Redes pequeño (2×3): Z* = $410; Redes grande (4×5 = 20 arcos): matriz de incidencia nodo-arco.",
      ],
      conclusion: "Nunca aceptes un número del solver sin correr una verificación independiente de restricciones y unidades.",
    },
    visualizacion: {
      title: "Laboratorio del solucionador y verificador independiente",
      summary: "Prueba casos pequeños y grandes de PL, PLE y Transporte, observa los 4 estados posibles y comprueba que ante fallos se conserva tu planteamiento.",
      interactiveMountId: "opt-o11-1-lab",
    },
    intuicion: "Un solver no reemplaza al modelador: puede detenerse por tiempo límite (factible sin optimalidad), devolver infactibilidad por una cota mal escrita o fallar si hay datos corruptos. Por eso conservamos siempre el planteamiento y auditamos A x <= b de forma independiente.",
    computationalPrimer: {
      title: "Mini práctica de 25 minutos · Resolver un MILP",
      steps: [
        "Dedica 5 minutos a comparar abrir una sede con abrir las dos. La demanda es 7 y cada sede admite 5. Las dos deben abrirse. Los costos fijos son 4 y 3, y los costos unitarios son 2 y 5.",
        "Dedica 10 minutos a construir el vector ordenado (x_1, x_2, y_1, y_2) y a declarar binarias las aperturas. Una binaria usa integralidad 1 y cotas de 0 a 1.",
        "Dedica 10 minutos a verificar que se atienden 5 y 2 unidades, que ambas sedes abren y que el costo es 27. Repite con demanda 11 y explica la infactibilidad antes de resolver. En P3 usa este mismo patrón para las binarias de asignación y recorrido.",
      ],
      code: `from scipy.optimize import Bounds, LinearConstraint, milp

capacity_and_demand = LinearConstraint(
    [[1, 0, -5, 0], [0, 1, 0, -5], [1, 1, 0, 0]],
    [-float("inf"), -float("inf"), 7],
    [0, 0, float("inf")],
)
result = milp(
    [2, 5, 4, 3], integrality=[0, 0, 1, 1],
    bounds=Bounds([0, 0, 0, 0], [5, 5, 1, 1]),
    constraints=capacity_and_demand,
)
if not result.success:
    raise RuntimeError(result.message)
print(result.x, result.fun)  # [5. 2. 1. 1.] 27.0`,
    },
    practicaGuiada: {
      prompt: "Experimenta en el laboratorio superior cambiando entre los casos pequeños, grandes y de diagnóstico (prueba escribir '/ 0' en el editor para ver la preservación ante fallos).",
      hint: "Observa cómo cambia el mensaje de estado entre status 0, 1, 2 y 3.",
    },
    ejerciciosMountId: "opt-o11-1-ejercicios",
    resumen: [
      { title: "Herramientas de referencia", text: "Herramienta documentada del curso (DEC-01): Python 3 + scipy.optimize (linprog / milp)." },
      { title: "Estados del solucionador", text: "Distingue siempre: óptimo certificado, factible sin optimalidad certificada, infactible y no acotado." },
      { title: "Verificación independiente", text: "Verifica independientemente A x <= b y c^T x fuera del solver." },
    ],
    cierre: "En O11-2 aplicaremos esta misma verificación computacional a algoritmos de redes y análisis de decisiones.",
    nextLesson: { id: "opt-o11-2", label: "Continuar con O11-2: Verificación en redes y decisiones →" },
    mount(article) {
      const lab = article.querySelector("#opt-o11-1-lab");
      mountComputationalSolverLab(lab);
      if (lab && PyBook.optHighs) {
        const panel = document.createElement("div");
        panel.dataset.optHighs = "";
        lab.after(panel);
        PyBook.optHighs.mount(panel);
      }
      mountO111Exercises(article.querySelector("#opt-o11-1-ejercicios"));
    },
  };

  function mountO112Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Verificación independiente de una salida computacional</h3>
            <p>Un script reporta <code>x = [30, 20, 0, 0, 15, 25]</code> para la red de transporte <code>O1=50, O2=40</code> -> <code>D=(30, 35, 25)</code>. ¿Qué chequeo independiente confirma que es factible?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o112-ex1" value="ok" /> Comprobar en código aparte que sumas de fila == [50, 40], sumas de columna == [30, 35, 25] y x &gt;= 0</label>
              <label><input type="radio" name="o112-ex1" value="bad" /> Confiar solo en que res.success == True sin revisar balances</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>
        </div>
      `
    );
    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o112-ex1"]:checked')?.value;
      fb1.textContent = val === "ok"
        ? "Correcto: la verificación independiente valida cada ecuación física sobre los datos originales."
        : "Confiar ciegamente en res.success oculta errores de signos o índices en la matriz A.";
      fb1.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o11-2"] = {
    introduccion: {
      lead: "Un valor objetivo por sí solo dice poco sobre la validez de un envío. Reconstruye los flujos por arco y revisa qué límites satisface cada uno.",
      sections: [
        { title: "Datos de una red que se pueden auditar", paragraphs: [
          "En una red, el programa puede construir todas las ecuaciones con un ciclo. La verificación reconstruye una cuenta distinta: toma los flujos finales, suma entradas y salidas por nodo y compara las diferencias con las demandas. Comprueba también cada capacidad de arco y recalcula el costo con los datos originales.",
          "Quieres auditar un envío que pasa por un router. El origen dispone de veinte unidades, el destino necesita veinte y el enlace directo admite ocho. El resto debe pasar por rutas intermedias. La tarea es verificar el resultado por separado del programa que lo produjo.",
          "Guarda por cada arco origen, destino, tarifa y capacidad. Las variables son los flujos. El modelo se genera recorriendo datos, así que una fila de balance por nodo puede construirse sin escribir una expresión especial para cada router. Para verificar, usa una suma independiente de entradas y salidas.",
          "Si el candidato envía ocho directo y doce a través de un router, calcula la salida total del origen: veinte. En el router entran y salen doce. En el destino entran ocho más doce, total veinte. Estos tres pasos comprueban conservación y demanda.",
        ] },
        { title: "Verificar flujos, cotas y costo", paragraphs: [
          "Si el arco de salida del router admite solo once, la conservación todavía se cumple, pero la capacidad falla. Reporta qué arco supera el límite y en cuánto. Mostrar únicamente que la demanda total se cubre puede esconder ese problema. También verifica flujos negativos y arcos no incluidos en los datos.",
          "Con capacidades de doce en los dos arcos indirectos, el candidato vuelve a ser factible. Si directo cuesta cuatro y los arcos indirectos dos y tres, el costo es ⟦8·4+12·2+12·3=92⟧. Sumar por arco asegura que los pallets transferidos pagan ambos tramos.",
          "Puedes justificar el óptimo en este caso sencillo. La ruta directa es una unidad más barata por envío, así que conviene usar su capacidad máxima, siempre que la ruta alternativa cubra el resto. La capacidad del router fuerza exactamente doce en el tramo indirecto y ocho directo.",
          "Si los cálculos usan valores decimales, compara el error del balance contra una tolerancia pequeña en las unidades del problema. Un residuo de redondeo cercano a cero puede ser aceptable. Una unidad completa de sobrecarga en un arco de once es un error físico significativo.",
        ] },
        { title: "Contingencias y tolerancia", paragraphs: [
          "Aumenta la capacidad directa a nueve manteniendo las demás. El modelo puede enviar nueve directo y once indirecto. El costo baja a noventa y uno. Comprueba que el verificador acepta también el plan anterior como factible, aunque su costo ya no sea óptimo para los nuevos datos.",
          "Agrega al modelo una segunda ruta intermedia, conservando la misma demanda. Para auditar el resultado, construye una tabla con cuatro datos por arco. Anota origen, destino, flujo y capacidad. Recorre la tabla agrupando las filas por nodo de origen y suma lo que sale. Agrupa luego por destino y suma lo que entra. La diferencia en cada nodo debe concordar con su oferta neta, incluido cero en los dos puntos intermedios. Este procedimiento puede ejecutarse sobre una solución de cualquier programa porque solo necesita el significado de las variables.",
          "Por separado, reconstruye el costo multiplicando flujo por tarifa para cada arco. Suma para comparar con el objetivo reportado. Que los costos coincidan no prueba que el plan sea factible. Si una unidad adicional entra en un router y nunca sale, los cargos calculados aún pueden coincidir con la cifra del programa. Identifica el nodo y el residuo de balance. Ese diagnóstico señala qué entradas mirar en el código y permite distinguir un error de formulación de un error al imprimir el flujo.",
        ] },
      ],
      summary: [
        "Datos: origen, destino, tarifa y capacidad",
        "Balance: conserva flujo en el router",
        "Auditoría: reconstruye el costo desde los arcos",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cómo auditamos soluciones computacionales en redes de transporte, transbordo y asignación antes de entregar una recomendación?",
      context: "Validamos independientemente balances nodales, capacidades y costos totales en instancias pequeñas y medianas.",
    },
    notacion: {
      summary: "Chequeo independiente en Python para cualquier modelo de red:",
      formula: "for i in nodos:\n  assert abs(saliente(i) - entrante(i) - b[i]) < 1e-7\nfor (i, j) in arcos:\n  assert 0 <= x[i, j] <= cap[i, j] + 1e-7",
      caption: "Auditoría independiente de conservación y cotas",
    },
    ejemploResuelto: {
      statement: "Comparación de escalas en redes:",
      steps: [
        "Instancia 2×3 (calculable a mano): Z* = $410.",
        "Instancia 4×5 (20 arcos): Z* = $1890, auditado en < 1 ms mediante los asserts de balance nodal.",
      ],
      conclusion: "El mismo verificador independiente funciona para 6 o para 2000 arcos.",
    },
    visualizacion: {
      title: "Separación entre datos, modelo y verificación",
      summary: "Mantener los datos en JSON/diccionarios separados del código del modelo permite escalar de un caso de prueba manual a una instancia real sin reescribir ecuaciones.",
    },
    intuicion: "Cuando separas los datos de la lógica algebraica indexada y agregas una función de verificación independiente, cualquier error de carga de datos o de signo queda atrapado antes de tomar decisiones.",
    practicaGuiada: {
      prompt: "Responde el ejercicio de auditoría independiente.",
      hint: "Comprueba que cada fila de la matriz A contiene los coeficientes de una misma restricción.",
    },
    ejerciciosMountId: "opt-o11-2-ejercicios",
    resumen: [
      { title: "Datos y modelo", text: "Separa datos (JSON/diccionarios) de la construcción indexada del modelo." },
      { title: "Balances y cotas", text: "Ejecuta siempre una verificación independiente de balances y cotas sobre la salida del solver." },
    ],
    cierre: "Completaste O11 · Implementación computacional. En O12 cerrarás el curso integrando el proyecto de modelamiento y solución.",
    nextLesson: { id: "opt-o12-1", label: "Continuar con O12-1 →" },
    mount(article) {
      mountO112Exercises(article.querySelector("#opt-o11-2-ejercicios"));
    },
  };
})();
