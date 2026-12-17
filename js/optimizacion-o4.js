(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  function mountO41IntegerLatticeGraph(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    const W = 420;
    const H = 310;
    const PAD = 38;
    const MX = 4;
    const MY = 4;
    const toX = (x) => PAD + (x / MX) * (W - 2 * PAD);
    const toY = (y) => H - PAD - (y / MY) * (H - 2 * PAD);

    // Feasible continuous polygon for 2x1+4x2<=11, 2x1-2x2<=1, x1>=0, x2>=0:
    // (0,0), (0.5, 0), (13/6, 5/3), (0, 2.75)
    const polyPts = [
      { x: 0, y: 0 },
      { x: 0.5, y: 0 },
      { x: 13 / 6, y: 5 / 3 },
      { x: 0, y: 2.75 },
    ]
      .map((p) => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`)
      .join(" ");

    const intDots = [];
    for (let x = 0; x <= 3; x += 1) {
      for (let y = 0; y <= 3; y += 1) {
        const feas = 2 * x + 4 * y <= 11 + 1e-9 && 2 * x - 2 * y <= 1 + 1e-9;
        const isOpt = x === 1 && y === 2;
        const isRoundBad = x === 2 && y === 2;
        const fill = isOpt ? "#059669" : isRoundBad ? "#dc2626" : feas ? "#1d4ed8" : "#94a3b8";
        const r = isOpt || isRoundBad ? 6 : 4;
        intDots.push(
          `<circle cx="${toX(x)}" cy="${toY(y)}" r="${r}" fill="${fill}" />`,
          `<text x="${toX(x) + 7}" y="${toY(y) - 5}" font-size="10" fill="currentColor">(${x},${y})</text>`
        );
      }
    }

    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-regime-box">
          <svg viewBox="0 0 ${W} ${H}" class="opt-lp-svg" role="img" aria-label="Puntos enteros sobre región continua y falla del redondeo">
            <line x1="${toX(0)}" y1="${toY(0)}" x2="${toX(MX)}" y2="${toY(0)}" stroke="currentColor" stroke-width="1.5" />
            <line x1="${toX(0)}" y1="${toY(0)}" x2="${toX(0)}" y2="${toY(MY)}" stroke="currentColor" stroke-width="1.5" />
            <polygon points="${polyPts}" fill="#2563eb" fill-opacity="0.18" stroke="#1d4ed8" stroke-width="1.5" />
            ${raw(intDots.join(""))}
            <circle cx="${toX(13 / 6)}" cy="${toY(5 / 3)}" r="5" fill="#d97706" />
            <text x="${toX(13 / 6) + 7}" y="${toY(5 / 3) + 12}" font-size="10" font-weight="700" fill="#d97706">LP (2.17, 1.67) Z=12.67</text>
          </svg>
          <p class="opt-lp-status">
            <strong>Óptimo continuo (naranja):</strong> (2.17, 1.67). Redondear al entero más cercano <strong>(2, 2)</strong> viola 2x1+4x2&lt;=11 (da 12 &gt; 11, rojo). Redondear a <strong>(2, 1)</strong> da Z = 9. El verdadero óptimo entero es <strong>(1, 2)</strong> (verde) con <strong>Z* = 12</strong>.
          </p>
        </div>
      `
    );
  }

  function mountO41Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Tipo de variable según la decisión</h3>
            <div class="opt-ex2-grid">
              <label>¿Cuántos racks físicos comprar (0, 1, 2...)?
                <select data-ex1-a aria-label="Variable racks">
                  <option value="">-- elegir --</option>
                  <option value="int">Entera general (Z &gt;= 0)</option>
                  <option value="cont">Continua (R &gt;= 0)</option>
                  <option value="bin">Binaria ({0, 1})</option>
                </select>
              </label>
              <label>¿Abrir o no la sede Norte?
                <select data-ex1-b aria-label="Variable sede">
                  <option value="">-- elegir --</option>
                  <option value="int">Entera general</option>
                  <option value="bin">Binaria ({0, 1})</option>
                </select>
              </label>
              <label>¿Cuántos kWh de energía transmitir por un enlace?
                <select data-ex1-c aria-label="Variable energía">
                  <option value="">-- elegir --</option>
                  <option value="cont">Continua (R &gt;= 0)</option>
                  <option value="bin">Binaria ({0, 1})</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · Por qué redondear el óptimo continuo falla</h3>
            <p>Para <code>max Z = 2 x1 + 5 x2</code> sujeto a <code>2x1 + 4x2 &lt;= 11</code>, <code>2x1 - 2x2 &lt;= 1</code>, <code>x1, x2 in Z_{&gt;=0}</code>, el óptimo continuo es <code>(2.17, 1.67)</code>. ¿Qué pasa si redondeamos a <code>(2, 2)</code> o <code>(2, 1)</code>?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o41-ex2" value="ok" /> (2, 2) es infactible (2(2)+4(2)=12 &gt; 11) y (2, 1) es subóptimo (Z=9 frente a Z*=12 en (1, 2))</label>
              <label><input type="radio" name="o41-ex2" value="bad" /> (2, 2) siempre es el óptimo entero porque está más cerca</label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const a = root.querySelector("[data-ex1-a]")?.value;
      const b = root.querySelector("[data-ex1-b]")?.value;
      const c = root.querySelector("[data-ex1-c]")?.value;
      if (a === "int" && b === "bin" && c === "cont") {
        fb1.textContent = "Correcto: racks indivisibles usan enteros generales; decisiones sí/no usan binarias; magnitudes divisibles usan continuas.";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = "Revisa: decisiones de apertura sí/no son binarias; conteo de equipos es entero; flujo/energía es continuo.";
        fb1.dataset.state = "err";
      }
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o41-ex2"]:checked')?.value;
      fb2.textContent = val === "ok"
        ? "Exacto: en programación entera redondear no garantiza ni factibilidad ni optimalidad."
        : "Comprueba (2, 2) en 2x1 + 4x2 <= 11: da 12 > 11, violando la restricción.";
      fb2.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o4-1"] = {
    introduccion: {
      lead: "Cuando compras equipos completos, un punto continuo sirve como referencia. El plan final debe respetar los límites y contener solo cantidades enteras.",
      sections: [
        { title: "Unidades enteras y capacidad", paragraphs: [
          "Si un modelo continuo recomienda dos equipos y medio, prueba las decisiones enteras vecinas contra todas las restricciones. Dos equipos podrían quedar por debajo de la cobertura y tres podrían superar el presupuesto. El gráfico ayuda a ver que una solución entera debe cumplir ambos requisitos antes de comparar costos.",
          "Un taller compra unidades completas de dos equipos. Considera maximizar el valor del conjunto sin sobrepasar dos límites de capacidad. La diferencia con el problema continuo aparece cuando el gráfico propone una cantidad que no puede comprarse físicamente.",
          "Llama ⟦x_1,x_2⟧ a los conteos enteros no negativos. El presupuesto de espacio deja ⟦2x_1+4x_2≤11⟧ y una condición de compatibilidad deja ⟦2x_1-2x_2≤1⟧. Cada punto de la cuadrícula representa una compra concreta.",
          "En la segunda regla, el lado izquierdo siempre es par para variables enteras. Un número par menor o igual a uno también es menor o igual a cero. Por eso, en el modelo entero, esa condición equivale a ⟦x_1≤x_2⟧.",
        ] },
        { title: "Conteos posibles y valor objetivo", paragraphs: [
          "Fija el segundo conteo y examina primero cero, luego uno y dos. Tres ya consume doce unidades de espacio por sí solo. Para cero solo cabe el origen; para uno cabe comprar como máximo un primer equipo; para dos cabe comprar como máximo uno por espacio.",
          "Con objetivo ⟦Z=2x_1+5x_2⟧, los mejores valores en esos tres grupos son cero, siete y doce. En cada grupo aumenta el primer conteo hasta su máximo permitido, porque su aporte es positivo. Así certificas que ⟦(1,2)⟧ es óptimo entero.",
          "En la relajación puedes elegir conteos fraccionarios. Sobre el eje vertical, el segundo equipo llega a 2,75 y aporta 13,75. Comprar tres violaría capacidad, mientras que bajar a dos da un plan válido de valor diez, inferior a doce.",
          "Aquí la mejor solución continua queda en ese eje porque cada unidad de espacio invertida en el segundo equipo aporta más. En un modelo con otros coeficientes el óptimo relajado puede quedar en un cruce, pero sigue siendo una cota superior cuando maximizas.",
        ] },
        { title: "Qué aporta la relajación continua", paragraphs: [
          "Prueba qué cambia si el primer equipo aporta seis. Repite las comparaciones por grupo y obtendrás cero, once y dieciséis. Antes de aceptar una solución calcula ambos lados de cada desigualdad usando enteros. Ese paso distingue un punto candidato de una compra realizable.",
          "Prueba una variante con un solo presupuesto de diez. Un equipo A ocupa cuatro unidades y aporta siete, mientras que B ocupa tres y aporta cinco. Divide el aporte de cada equipo por su consumo para comparar qué pasaría si pudieras fraccionarlos. A produce siete cuartos por unidad de presupuesto y B cinco tercios. La primera razón es mayor. La solución continua compra dos equipos A y medio y promete diecisiete y medio. Al redondear hacia abajo obtienes dos equipos A, valor catorce y dos unidades de capacidad libres. Al redondear hacia arriba consumes doce y violas el presupuesto.",
          "Para resolver la versión entera, enumera primero las cantidades de A que caben. Con cero A puedes comprar tres B y obtener quince. Con un A quedan seis unidades, justo para dos B, y la combinación aporta diecisiete. Con dos A quedan dos unidades, insuficientes para B, y el valor se queda en catorce. Elegir siempre el artículo de mejor razón falla porque no considera el hueco que queda al final. La mejor compra entera es, por tanto, un A y dos B. Puedes justificar que acabaste al señalar los tres casos disjuntos para A y el hecho de que, para una cantidad fija de A, agregar un B que cabe siempre mejora el valor. Así la enumeración examina todo el dominio sin listar compras dominadas.",
        ] },
      ],
      summary: [
        "Dominio: conteos enteros no negativos",
        "Relajación: permite estudiar una cota",
        "Decisión: comprueba cada candidato entero",
      ],
    },
    layoutMode: "grafico",
    preguntaInicial: {
      prompt: "¿Cuándo debemos exigir variables continuas, enteras o binarias, y por qué no basta redondear la solución del Simplex?",
      context: "Compramos racks GPU (x1) y servidores (x2) indivisibles bajo 2x1 + 4x2 <= 11 y 2x1 - 2x2 <= 1 maximizando Z = 2x1 + 5x2.",
    },
    visualizacion: {
      title: "Puntos enteros sobre la región factible continua",
      summary: "Compara el óptimo continuo (naranja), el redondeo infactible (rojo) y el verdadero óptimo entero (verde).",
      interactiveMountId: "opt-o4-1-graph",
    },
    intuicion: "Usamos variables continuas para flujos divisibles (kWh, Gbps), enteras para unidades indivisibles (equipos, vehículos) y binarias {0, 1} para decisiones lógicas (abrir, activar, asignar). Redondear el óptimo continuo puede sacarnos del poliedro factible o dejarnos lejos del mejor punto entero.",
    notacion: {
      summary: "Modelo entero de compra de equipos:",
      formula: "max Z = 2 x1 + 5 x2\ns.a.  2 x1 + 4 x2 <= 11\n      2 x1 - 2 x2 <= 1\n      x1, x2 in Z_{>= 0}",
      caption: "Programación lineal entera (PLE)",
    },
    ejemploResuelto: {
      statement: "Contrastamos relajación continua vs. búsqueda sobre puntos enteros factibles:",
      steps: [
        "Relajación continua: (2.17, 1.67) con Z_LP = 12.67.",
        "Redondeos cercanos: (2, 2) viola 2x1+4x2<=11; (2, 1) da Z = 9; (1, 1) da Z = 7.",
        "Óptimo entero real: (1, 2) cumple 2+8<=11 y 2-4<=1, logrando Z* = 12.",
      ],
      conclusion: "El verdadero óptimo entero (1, 2) no es el redondeo más cercano de (2.17, 1.67).",
    },
    practicaGuiada: {
      prompt: "Recuerda: la solución continua da una cota superior (en max) llamada relajación lineal, pero no reemplaza al modelo entero.",
      hint: "Siempre verifica factibilidad de cualquier punto entero candidato en todas las restricciones.",
    },
    ejerciciosMountId: "opt-o4-1-ejercicios",
    resumen: [
      { title: "Dominios de las variables", text: "Continuas (flujos), enteras (conteo de equipos) y binarias (decisiones sí/no)." },
      { title: "Riesgo del redondeo", text: "Redondear una solución continua puede violar restricciones o empeorar el objetivo." },
    ],
    cierre: "En O4-2 usaremos variables binarias para modelar selección, exclusión, implicación, activación y capacidad en apertura de instalaciones.",
    nextLesson: { id: "opt-o4-2", label: "Continuar con O4-2: Restricciones lógicas y Big-M →" },
    mount(article) {
      mountO41IntegerLatticeGraph(article.querySelector("#opt-o4-1-graph"));
      mountO41Exercises(article.querySelector("#opt-o4-1-ejercicios"));
    },
  };

  const O42_ANIMATION = {
    id: "opt-o4-2-anim",
    title: "Traducción de reglas lógicas con variables binarias",
    eyebrow: "Animación paso a paso",
    kind: "compare",
    steps: [
      {
        say: "Selección y exclusión mutua entre sedes A, B y C.",
        items: [
          { label: "Decisión matemática", detail: "y_A + y_B + y_C <= 2 (a lo más 2 sedes); y_A + y_B <= 1 (A y B excluyentes).", active: true },
          { label: "Significado de constantes", detail: "2 es el máximo de sedes permitidas; 1 impide que y_A=1 y y_B=1 a la vez." },
          { label: "Por qué cambia el estado", detail: "Restringe las combinaciones binarias válidas en {0,1}^3." },
        ],
        textAlternative: "Paso 1: y_A + y_B + y_C <= 2 limita la selección a 2 sedes, y y_A + y_B <= 1 prohíbe abrir A y B juntas.",
      },
      {
        say: "Implicación lógica: abrir C obliga a abrir A.",
        items: [
          { label: "Decisión matemática", detail: "y_C <= y_A (si y_C = 1 entonces y_A debe ser 1).", active: true },
          { label: "Significado de binarias", detail: "y_j = 1 si se abre la instalación j; y_j = 0 en caso contrario." },
          { label: "Por qué cambia el estado", detail: "Bloquea la combinación inválida (y_A = 0, y_C = 1) mientras permite (1, 0), (1, 1) y (0, 0)." },
        ],
        textAlternative: "Paso 2: La desigualdad y_C <= y_A modela la implicación 'si C entonces A', prohibiendo y_C = 1 con y_A = 0.",
      },
      {
        say: "Activación y capacidad (Big-M): el tráfico x_j depende de y_j.",
        items: [
          { label: "Decisión matemática", detail: "x_j <= M_j y_j (x_j >= 0 continuo, y_j in {0, 1}).", active: true },
          { label: "Significado de M_j", detail: "M_j es la capacidad máxima física de la instalación j (ej. 500 Gbps)." },
          { label: "Por qué cambia el estado", detail: "Si y_j = 0 fuerza x_j = 0; si y_j = 1 habilita 0 <= x_j <= M_j." },
        ],
        textAlternative: "Paso 3: x_j <= M_j y_j acopla la variable continua x_j con la binaria y_j usando la capacidad máxima M_j.",
      },
    ],
  };

  function mountO42Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Traducir reglas lógicas y explicar constantes</h3>
            <div class="opt-ex2-grid">
              <label>Exclusión: "No pueden abrirse A y B juntas"
                <select data-ex1-exc aria-label="Restricción exclusión">
                  <option value="">-- elegir --</option>
                  <option value="ok">y_A + y_B &lt;= 1</option>
                  <option value="eq">y_A + y_B = 2</option>
                </select>
              </label>
              <label>Implicación: "Si se abre C, debe abrirse A"
                <select data-ex1-imp aria-label="Restricción implicación">
                  <option value="">-- elegir --</option>
                  <option value="ok">y_C &lt;= y_A</option>
                  <option value="rev">y_A &lt;= y_C</option>
                </select>
              </label>
              <label>Activación/capacidad: "¿Qué representa M_j en x_j &lt;= M_j y_j?"
                <select data-ex1-m aria-label="Significado de M_j">
                  <option value="">-- elegir --</option>
                  <option value="ok">La capacidad máxima (cota superior) de la sede j cuando y_j = 1</option>
                  <option value="cost">El costo fijo de apertura</option>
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
      const exc = root.querySelector("[data-ex1-exc]")?.value;
      const imp = root.querySelector("[data-ex1-imp]")?.value;
      const m = root.querySelector("[data-ex1-m]")?.value;
      if (exc === "ok" && imp === "ok" && m === "ok") {
        fb1.textContent = "Correcto: cada binaria y cada constante (1 en exclusión, M_j como capacidad) tiene un rol exacto.";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = "Revisa las reglas: exclusión es suma <= 1; 'si C entonces A' es y_C <= y_A; M_j acota x_j cuando y_j = 1.";
        fb1.dataset.state = "err";
      }
    });
  }

  PyBook.optLessonSpecs["opt-o4-2"] = {
    advancedNote: {
      title: "Big-M holgado y ajustado bajo las mismas capacidades",
      paragraphs: [
        "Tres sedes tienen capacidades físicas 8, 6 y 5, y cargos de apertura 15, 12 y 10. Deben despachar diez unidades. Conserva esas capacidades físicas en el modelo y compara el vínculo de apertura con M=100 frente a M igual a cada capacidad.",
        "El óptimo entero cuesta 22 en ambos modelos. La relajación holgada da 1,1 y la ajustada 19. La brecha raíz respecto del óptimo es 95% frente a 13,64%. Al relajar y, una M grande permite pagar una fracción demasiado pequeña del cargo fijo.",
        "En la ejecución local de HiGHS con presolve desactivado se exploró un nodo en ambas formulaciones y las brechas finales fueron cero. Esta instancia demuestra una mejor cota inicial; el recuento de nodos depende de la estrategia y de la instancia.",
      ],
      link: { id: "opt-o5-1", label: "Relacionar la cota con la poda en O5-1" },
    },
    introduccion: {
      lead: "Abrir una sede y decidir cuánto procesa son decisiones distintas. La capacidad debe quedar disponible solo cuando la sede abre.",
      sections: [
        { title: "Apertura y capacidad de sedes", paragraphs: [
          "Una restricción de activación vincula decisiones de tipos distintos. Si una estación tiene capacidad 30 y la variable de apertura vale cero, el flujo debe ser cero. Si vale uno, el flujo puede llegar hasta 30. Usar una cota que represente esa capacidad mantiene la relación interpretable.",
          "Una empresa decide qué sedes abrir y cuánto tráfico atender en cada una. Abrir es una decisión de sí o no; el tráfico se puede repartir de forma continua. El objetivo es relacionar ambos tipos de decisión sin permitir que una sede cerrada procese datos.",
          "Define ⟦y_A,y_B,y_C⟧ como binarias. Un uno indica sede abierta. Define ⟦x_A,x_B,x_C⟧ como cantidades no negativas de tráfico. Las capacidades físicas de las tres sedes son treinta, veinte y quince, respectivamente.",
          "Si se permite abrir como máximo dos sedes, suma los indicadores y exige ⟦y_A+y_B+y_C≤2⟧. El lado izquierdo cuenta aperturas. Si exactamente dos deben abrir, cambia a igualdad, porque entonces los casos con una o cero ya no sirven.",
        ] },
        { title: "Vincular el flujo a la apertura", paragraphs: [
          "Si A y B son excluyentes, exige ⟦y_A+y_B≤1⟧. La única combinación de esas dos variables que se elimina es abrir ambas. Si C necesita a A, formula ⟦y_C≤y_A⟧: al activar C el otro indicador debe valer uno.",
          "Para que una sede cerrada no procese, escribe ⟦x_C≤15y_C⟧. Si C está cerrada, el máximo es cero y la no negatividad fija el tráfico en cero. Si está abierta, quince sigue siendo su límite físico. Repite el razonamiento para las otras sedes.",
          "Si hay que cubrir cuarenta unidades, con A y C abiertas puedes enviar treinta y diez. Abrir solo A permite treinta. El par B y C no cumple la implicación y tampoco cubre cuarenta con sus capacidades. Puedes descartar planes usando reglas y capacidades antes de comparar costos.",
          "Si abrir C cuesta ocho y atender cada unidad allí cuesta dos, su aporte al costo es ⟦8y_C+2x_C⟧. El costo fijo aparece si la sede se abre, incluso con tráfico cero. El costo variable crece con el servicio que efectivamente procesa.",
        ] },
        { title: "Costos fijos y cambios de demanda", paragraphs: [
          "Si la capacidad de C baja a nueve, el par A y C solo puede cubrir treinta y nueve. No uses una constante arbitraria como cien para esconder esta limitación: en esta formulación la constante representa una capacidad real, y el modelo debe reflejar su cambio.",
          "Supón que puedes abrir una estación con capacidad nominal sesenta, pero que la demanda de la jornada nunca supera veintidós. Usar sesenta en la cota de activación respeta la física. Usar veintidós respeta tanto la física como el máximo que toda la red puede despachar. La segunda cota es válida y describe mejor el problema. Con un costo fijo de ciento veinte y veintidós unidades servidas, ensaya una apertura fraccionaria en la relajación. Con la primera cota basta pagar veintidós sesentavos del cargo fijo. Con la segunda debes activarla por completo para enviar las veintidós unidades por ella.",
          "La diferencia importa al buscar soluciones difíciles. Una buena cota reduce lo optimista que resulta permitir aperturas parciales. Tampoco conviene inventar una cota de veinte solo para acelerar. Eso borraría el plan legítimo en que la estación cubre toda la jornada. Considera ahora un requerimiento de cinco unidades de tráfico mínimo cuando se abre. Escribe otra desigualdad donde el mismo indicador multiplica cinco, esta vez como límite inferior. Si el indicador es cero, ambas cotas obligan a flujo cero. Si vale uno, el flujo puede ir de cinco a veintidós. Las dos desigualdades implementan una condición de negocio precisa. Comprueba con los valores cero, cuatro, cinco y veintidós los bordes de cada estado antes de entregar el modelo.",
        ] },
      ],
      summary: [
        "Indicador: ⟦y_C∈{0,1}⟧",
        "Activación: ⟦0≤x_C≤My_C⟧",
        "Costo: suma cargo fijo y gasto por unidad",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cómo expresamos decisiones de selección, exclusión, implicación, activación y capacidad al abrir instalaciones?",
      context: "Debemos decidir qué sedes j in {A, B, C} abrir (costo fijo F_j) y cuánto tráfico x_j atender en cada una (capacidad M_j) respetando reglas lógicas.",
    },
    notacion: {
      summary: "Diccionario completo de binarias, continuas y constantes en apertura de instalaciones:",
      formula: "Binarias: y_j in {0, 1} (1 si abre sede j, 0 si no)\nContinuas: x_j >= 0 (Gbps procesados en sede j)\nSelección: y_A + y_B + y_C <= 2   (constante 2 = máx sedes)\nExclusión: y_A + y_B <= 1         (constante 1 = a lo más una)\nImplicación: y_C <= y_A           (si C abre, A también)\nActivación/Capacidad: x_j <= M_j y_j  (M_j = capacidad máxima sede j)",
      caption: "Restricciones lógicas y Big-M en MILP",
      translationRows: [
        { enunciado: "y_j in {0, 1}", ecuacion: "1 si abre sede j", rol: "Variable binaria de decisión" },
        { enunciado: "x_j >= 0", ecuacion: "Tráfico en sede j [Gbps]", rol: "Variable continua operativa" },
        { enunciado: "A lo más 2 sedes", ecuacion: "y_A + y_B + y_C <= 2", rol: "Selección (constante 2)" },
        { enunciado: "A y B incompatibles", ecuacion: "y_A + y_B <= 1", rol: "Exclusión mutua (constante 1)" },
        { enunciado: "C requiere a A", ecuacion: "y_C <= y_A", rol: "Implicación lógica" },
        { enunciado: "Solo opera si abre", ecuacion: "x_j <= M_j y_j", rol: "Activación y capacidad (M_j)" },
      ],
    },
    ejemploResuelto: {
      statement: "Con F = (120, 100, 90), M = (300, 250, 200) y demanda total 450 Gbps:",
      steps: [
        "No podemos elegir {A, B} por y_A + y_B <= 1.",
        "{B, C} viola y_C <= y_A (pues C=1 exige A=1).",
        "{A, C} es válido, entrega capacidad 300 + 200 = 500 >= 450 y cuesta F_A + F_C = 210.",
      ],
      conclusion: "Las restricciones lógicas reducen el conjunto de configuraciones válidas antes de asignar x_A y x_C.",
    },
    visualizacion: {
      title: "Animación: reglas lógicas y acoplamiento Big-M",
      summary: "Recorre cómo cada desigualdad binaria filtra configuraciones.",
      interactiveMountId: "opt-o4-2-anim",
    },
    intuicion: "Las variables binarias actúan como interruptores algebraicos. Multiplicar una cota por y_j (M_j y_j) apaga por completo el flujo x_j cuando y_j = 0, y al mismo tiempo activa el costo fijo F_j y_j en la función objetivo.",
    practicaGuiada: {
      prompt: "Antes de pasar a turnos, verifica que puedes explicar cada constante y cada desigualdad lógica.",
      hint: "Comprueba siempre las 4 combinaciones (0,0), (0,1), (1,0), (1,1) para validar una restricción binaria.",
    },
    ejerciciosMountId: "opt-o4-2-ejercicios",
    resumen: [
      { title: "Reglas binarias", text: "Selección (sum y_j <= k), exclusión (y_1 + y_2 <= 1) e implicación (y_1 <= y_2)." },
      { title: "Activación y capacidad", text: "x_j <= M_j y_j acopla variables continuas y binarias usando la capacidad real M_j." },
    ],
    cierre: "En O4-3 aplicaremos este mismo enfoque mixto a la asignación de turnos con cobertura, descanso y horas extra.",
    nextLesson: { id: "opt-o4-3", label: "Continuar con O4-3: Asignación de turnos →" },
    mount(article) {
      PyBook.optTemplates.mountOptStepper(article.querySelector("#opt-o4-2-anim"), O42_ANIMATION);
      mountO42Exercises(article.querySelector("#opt-o4-2-ejercicios"));
    },
  };

  function mountO43Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Explicar binarias y constantes en asignación de turnos</h3>
            <p>En el modelo de turnos <code>sum_i y_{i,t} + h_t &gt;= R_t</code>, <code>y_{i,1} + y_{i,2} &lt;= 1</code>, <code>y_{jr,3} &lt;= y_{sr,3}</code>, identifica el significado correcto:</p>
            <div class="opt-ex2-grid">
              <label>¿Qué significa <code>y_{i,t} = 1</code>?
                <select data-ex1-y aria-label="Significado y_it">
                  <option value="">-- elegir --</option>
                  <option value="ok">El técnico i trabaja en el turno t</option>
                  <option value="hr">Las horas trabajadas por i</option>
                </select>
              </label>
              <label>¿Qué representa la constante <code>R_t</code>?
                <select data-ex1-r aria-label="Significado R_t">
                  <option value="">-- elegir --</option>
                  <option value="ok">Dotación mínima requerida en el turno t</option>
                  <option value="max">Cantidad máxima de días libres</option>
                </select>
              </label>
              <label>¿Qué impone <code>y_{i,1} + y_{i,2} &lt;= 1</code>?
                <select data-ex1-d aria-label="Significado descanso">
                  <option value="">-- elegir --</option>
                  <option value="ok">Exclusión de turnos consecutivos (descanso obligatorio)</option>
                  <option value="sum">Obliga a trabajar ambos turnos</option>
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
      const y = root.querySelector("[data-ex1-y]")?.value;
      const r = root.querySelector("[data-ex1-r]")?.value;
      const d = root.querySelector("[data-ex1-d]")?.value;
      if (y === "ok" && r === "ok" && d === "ok") {
        fb1.textContent = "Correcto: explicaste con precisión qué decide cada binaria y qué representa cada constante del modelo.";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = "Revisa el rol de cada símbolo: y_{i,t} es asignación binaria, R_t es requerimiento mínimo y suma <= 1 evita turnos seguidos.";
        fb1.dataset.state = "err";
      }
    });
  }

  PyBook.optLessonSpecs["opt-o4-3"] = {
    introduccion: {
      lead: "La misma tabla se lee por columnas para revisar cobertura y por filas para revisar el descanso de cada técnico.",
      sections: [
        { title: "Técnicos, turnos y cobertura", paragraphs: [
          "En una planificación de turnos, la cobertura se comprueba sumando personas para un turno fijo. El descanso se comprueba siguiendo a una persona a través de varios turnos. Dibuja ambas lecturas en una tabla para saber qué índice se suma y cuál debe mantenerse fijo.",
          "Un servicio debe asignar técnicos a tres turnos. Cada turno necesita cierta cantidad de personas, y nadie puede cubrir dos turnos consecutivos. Además, un técnico en formación solo trabaja durante un turno si hay un supervisor presente en ese mismo bloque.",
          "Usa una variable binaria ⟦y_{i,t}⟧ por técnico y turno. Vale uno si se asigna esa persona. La demanda del turno es ⟦R_t⟧. Si permites refuerzo externo, define horas no negativas y aclara cómo se convierten en unidades de cobertura.",
          "Para comprobar un turno, fija su índice y suma sobre las personas. Si se requieren dos técnicos, la suma de asignaciones debe ser al menos dos. Una igualdad prohibiría cobertura adicional; una desigualdad permite exceder la demanda cuando otras reglas lo justifican.",
        ] },
        { title: "Descanso y supervisión", paragraphs: [
          "Para imponer descanso, fija a una persona y suma sus dos asignaciones consecutivas. La condición ⟦y_{i,t}+y_{i,t+1}≤1⟧ prohíbe trabajar ambos turnos. Aplícala a cada par consecutivo. No la uses entre primero y tercero si el turno intermedio ofrece descanso suficiente.",
          "Para exigir supervisión, compara las dos variables con el mismo turno fijo. Escribe ⟦y_{jr,t}≤y_{sr,t}⟧. Cuando el técnico en formación trabaja, el supervisor también. La desigualdad deja al supervisor trabajar aunque el técnico en formación esté ausente.",
          "Supón que Ana supervisa, Bruno está en formación y Carla trabaja autónomamente. Un plan de dos turnos que pone a Ana y Bruno en el primero y a Carla en el segundo cumple supervisión y descanso. Si el segundo necesita dos técnicos, falla cobertura.",
          "Mover a Bruno al segundo no resuelve todo, porque Ana no puede repetir turno y Bruno se quedaría sin supervisor. Esto muestra por qué debes validar las restricciones juntas. Puedes introducir un cuarto técnico habilitado o habilitar un refuerzo que cuente según el contrato.",
        ] },
        { title: "Cambios de horario y costo", paragraphs: [
          "Si el refuerzo se cobra por hora, suma las horas multiplicadas por su tarifa junto con los costos de asignación. Antes de sumar personas y horas en una misma restricción, convierte a una unidad común, por ejemplo equivalentes de turno de una duración definida.",
          "Construye una variante con dos personas y tres turnos. Cada turno necesita una persona. Si Ana toma el primero, la regla de descanso impide asignarle el segundo. Bruno debe cubrir el segundo, y por ese mismo motivo no puede tomar el tercero. La rotación obliga a devolver el tercero a Ana. Cambiar quién empieza produce la única otra rotación. Para reproducir ese argumento con variables binarias, suma las dos asignaciones por turno y exige que den uno. Por cada persona, suma sus asignaciones de cada pareja consecutiva y fija un máximo de uno. Si un término ya vale uno, la desigualdad empuja el otro a cero.",
          "Agrega una regla contractual según la cual cada persona puede cubrir como máximo un turno durante el día. Las dos rotaciones dejan de servir. Al sumar los límites individuales descubres que como máximo se cubren dos turnos, y al sumar las tres coberturas encuentras que deben hacerse tres. Esto certifica la inviabilidad sin importar el orden de búsqueda. Al incorporar una tercera persona, vuelve a existir un plan al asignar una persona distinta por turno. Si el tercer turno exige una acreditación, deja en cero las variables de quienes carecen de ella. Anota por separado qué condición responde al descanso, cuál al contrato y cuál a la acreditación. Una corrección operativa puede modificar una sola de esas reglas.",
        ] },
      ],
      summary: [
        "Columna: personas asignadas al turno",
        "Fila: turnos de cada persona",
        "Enlace: un técnico en formación requiere supervisión",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cómo combinamos variables binarias de turno y horas extra continuas en un modelo de asignación de personal?",
      context: "Un equipo de técnicos i in {sr, jr1, jr2} cubre 3 turnos t in {1, 2, 3} con demanda mínima R = (2, 2, 1), descanso entre turno 1 y 2, y supervisión senior en el turno nocturno 3.",
    },
    notacion: {
      summary: "Significado explícito de cada binaria, continua y constante:",
      formula: "y_{i,t} in {0, 1}: 1 si técnico i cubre turno t, 0 si no\nh_t >= 0: horas/apoyo extra continuo en turno t\nR_t: dotación mínima exigida en turno t\n\nCobertura:   sum_i y_{i,t} + h_t >= R_t\nDescanso:    y_{i,1} + y_{i,2} <= 1        (exclusión)\nSupervisión: y_{jr1,3} <= y_{sr,3}         (implicación)\nTope extra:  h_t <= H_max                  (constante cota)",
      caption: "Modelo MILP de asignación de turnos",
    },
    ejemploResuelto: {
      statement: "Asignamos una programación factible para R = (2, 2, 1) sin horas extra (h_t = 0):",
      steps: [
        "Turno 1: sr y jr1 (y_{sr,1}=1, y_{jr1,1}=1) -> suma = 2 >= 2.",
        "Turno 2: jr2 y apoyo, pero como sr y jr1 descansan (y_{i,1}+y_{i,2}<=1), necesitamos h_2 = 1 -> 1 + 1 = 2 >= 2.",
        "Turno 3: sr cubre la noche (y_{sr,3}=1) -> cumple R_3 = 1 y habilita supervisión.",
      ],
      conclusion: "Cada binaria y cada constante (R_t, 1, H_max) tiene interpretación operativa directa.",
    },
    visualizacion: {
      title: "Resumen visual de restricciones de turno",
      summary: "Cobertura mínima, descanso consecutivo y supervisión nocturna trabajan juntas.",
    },
    intuicion: "En problemas reales de personal raramente basta una sola regla: la potencia del modelamiento entero-mixto está en superponer cobertura, exclusiones de descanso, implicaciones de supervisión y topes de horas extra en un mismo sistema lineal.",
    practicaGuiada: {
      prompt: "Asegúrate de poder explicar en palabras qué significa cada binaria y cada constante antes de resolver.",
      hint: "Si cambias R_t o el coeficiente 1 del descanso, cambia de inmediato la política operativa.",
    },
    ejerciciosMountId: "opt-o4-3-ejercicios",
    resumen: [
      { title: "Significado de los coeficientes", text: "Siempre documenta qué representa y_{i,t}=1 y el significado físico de cada constante (R_t, M_j, H_max)." },
      { title: "Decisiones mixtas", text: "Los modelos MILP combinan variables binarias de decisión lógica con variables continuas de operación." },
    ],
    cierre: "Completaste O4 · Programación lineal entera y binaria. En O5 aprenderás algoritmos de solución para modelos enteros (Ramificación y Acotamiento).",
    nextLesson: { id: "opt-o5-1", label: "Continuar con O5-1 →" },
    mount(article) {
      mountO43Exercises(article.querySelector("#opt-o4-3-ejercicios"));
    },
  };
})();
