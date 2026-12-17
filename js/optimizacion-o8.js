(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  function mountTransshipmentExplorer(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    const nodes = [
      { id: "P1", role: "Origen", b: 40, x: 65, y: 70 },
      { id: "P2", role: "Origen", b: 30, x: 65, y: 210 },
      { id: "H1", role: "Transbordo (b=0)", b: 0, x: 200, y: 140 },
      { id: "C1", role: "Destino", b: -35, x: 335, y: 70 },
      { id: "C2", role: "Destino", b: -35, x: 335, y: 210 },
    ];
    const arcs = [
      { from: "P1", to: "H1", flow: 40, cap: 50, cost: 2 },
      { from: "P1", to: "C1", flow: 0, cap: 25, cost: 8 },
      { from: "P2", to: "H1", flow: 30, cap: 40, cost: 3 },
      { from: "P2", to: "C2", flow: 0, cap: 25, cost: 9 },
      { from: "H1", to: "C1", flow: 35, cap: 45, cost: 3 },
      { from: "H1", to: "C2", flow: 35, cap: 45, cost: 4 },
    ];
    let selectedId = "H1";

    function draw() {
      const nMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
      const sel = nMap[selectedId];
      const inArcs = arcs.filter((a) => a.to === selectedId);
      const outArcs = arcs.filter((a) => a.from === selectedId);
      const inSum = inArcs.reduce((s, a) => s + a.flow, 0);
      const outSum = outArcs.reduce((s, a) => s + a.flow, 0);
      const net = outSum - inSum;
      const ok = net === sel.b;

      const svgArcs = arcs.map((a) => {
        const u = nMap[a.from];
        const v = nMap[a.to];
        const touches = a.from === selectedId || a.to === selectedId;
        const color = a.to === selectedId ? "#059669" : a.from === selectedId ? "#2563eb" : "#94a3b8";
        const sw = touches ? 3 : 1.5;
        const dash = a.flow === 0 ? 'stroke-dasharray="4 4"' : "";
        const mx = (u.x + v.x) / 2;
        const my = (u.y + v.y) / 2;
        return `<line x1="${u.x}" y1="${u.y}" x2="${v.x}" y2="${v.y}" stroke="${color}" stroke-width="${sw}" ${dash} />
          <rect x="${mx - 24}" y="${my - 10}" width="48" height="18" rx="4" fill="var(--bg, #fff)" stroke="${color}" />
          <text x="${mx}" y="${my + 3}" font-size="9" text-anchor="middle" fill="currentColor">${a.flow}/${a.cap} ($${a.cost})</text>`;
      });

      const svgNodes = nodes.map((n) => {
        const isSel = n.id === selectedId;
        return `<g data-pick-node="${n.id}" style="cursor:pointer">
          <circle cx="${n.x}" cy="${n.y}" r="22" fill="${isSel ? "var(--accent, #2563eb)" : "var(--accent-soft, #e0e7ff)"}" stroke="#1d4ed8" stroke-width="${isSel ? 3 : 1.5}" />
          <text x="${n.x}" y="${n.y + 4}" font-size="11" font-weight="700" text-anchor="middle" fill="${isSel ? "#fff" : "currentColor"}">${n.id}</text>
        </g>`;
      });

      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-net-sync">
            <div class="opt-net-svg-wrap">
              <div class="opt-guided-actions" role="group" aria-label="Seleccionar nodo para ver balance">
                ${nodes.map(
                  (n) => html`<button type="button" class="code-btn ${n.id === selectedId ? "opt-primary-btn" : ""}" data-sel-node="${n.id}">${n.id} (${n.role})</button>`
                )}
              </div>
              <svg viewBox="0 0 400 270" class="opt-lp-svg" role="img" aria-label="Red de transbordo con nodo seleccionado y flujos entrantes y salientes">
                ${raw(svgArcs.join(""))}
                ${raw(svgNodes.join(""))}
              </svg>
            </div>
            <div class="opt-trans-panel">
              <h3>Balance del nodo seleccionado: ${sel.id} (${sel.role})</h3>
              <ul>
                <li><strong>Flujo entrante:</strong> ${inSum} (${inArcs.map((a) => `${a.from}->${a.to}: ${a.flow}`).join(", ") || "ninguno"})</li>
                <li><strong>Flujo saliente:</strong> ${outSum} (${outArcs.map((a) => `${a.from}->${a.to}: ${a.flow}`).join(", ") || "ninguno"})</li>
                <li><strong>Balance neto (Saliente - Entrante):</strong> <code>${outSum} - ${inSum} = ${net}</code></li>
                <li><strong>Oferta/Demanda requerida b_${sel.id}:</strong> <code>${sel.b}</code> (${ok ? "Conservación cumplida" : "Desbalanceado"})</li>
              </ul>
              <p class="opt-lp-status" aria-live="polite">
                Pasar por el intermediario <strong>H1</strong> cuesta $2+$3 = $5 hacia C1 (vs. $8 directo) y $3+$4 = $7 hacia C2 (vs. $9 directo), además de evitar el tope de capacidad de 25 en las rutas directas.
              </p>
            </div>
          </div>
        `
      );

      root.querySelectorAll("[data-sel-node]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedId = btn.dataset.selNode;
          draw();
        });
      });
    }
    draw();
  }

  function mountO81Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Comprobar conservación nodo por nodo</h3>
            <p>En el nodo de transbordo <code>H1</code> entran <code>40</code> desde <code>P1</code> y <code>30</code> desde <code>P2</code>. Si salen <code>35</code> hacia <code>C1</code>, ¿cuánto debe salir hacia <code>C2</code> para cumplir conservación de flujo?</p>
            <div class="opt-ex3-inputs">
              <label><code>x_{H1, C2}</code>: <input type="number" data-o81-flow value="35" /></label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar balance</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · ¿Cuándo conviene pasar por un intermediario?</h3>
            <div class="opt-ex-options">
              <label><input type="radio" name="o81-ex2" value="ok" /> Cuando c_{i,k} + c_{k,j} &lt; c_{i,j} (consolidación más barata) o cuando el arco directo está saturado o prohibido</label>
              <label><input type="radio" name="o81-ex2" value="bad" /> Nunca, porque agregar un nodo intermedio siempre duplica el costo</label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = Number(root.querySelector("[data-o81-flow]")?.value);
      fb1.textContent = val === 35
        ? "Correcto: entrante = 40 + 30 = 70, saliente = 35 + 35 = 70 -> balance = 0."
        : "Revisa la conservación en H1: Saliente - Entrante = 0 exige 35 + x_{H1,C2} = 70.";
      fb1.dataset.state = val === 35 ? "ok" : "err";
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o81-ex2"]:checked')?.value;
      fb2.textContent = val === "ok"
        ? "Exacto: un hub intermedio reduce costos por consolidación o sortea cuellos de botella en arcos directos."
        : "Falso: en logística y redes troncales, consolidar vía hub suele abaratar la ruta respecto al enlace directo.";
      fb2.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o8-1"] = {
    introduccion: {
      lead: "Un centro de transferencia recibe y vuelve a despachar el mismo flujo. Su ecuación explica por qué los dos arcos indirectos llevan la misma cantidad.",
      sections: [
        { title: "Origen, centro y destino", paragraphs: [
          "Si a un centro llegan veinte unidades y ninguna se produce ni se consume allí, deben salir veinte. Esa igualdad impide que el modelo cree o pierda unidades en el centro. Cuando el nodo sí abastece a un cliente, la diferencia entre entradas y salidas debe representar ese consumo.",
          "Una fábrica despacha treinta pallets a un cliente. Puede enviar directo o pasar por un centro intermedio. La ruta directa tiene capacidad de diez, mientras el centro permite transferir hasta veinticinco. Las tarifas se cobran por arco recorrido.",
          "Sea ⟦x_{FC}⟧ el flujo directo, ⟦x_{FH}⟧ el que entra al centro y ⟦x_{HC}⟧ el que sale del centro hacia el cliente. El origen tiene oferta treinta, el cliente demanda treinta y el centro no produce ni consume pallets.",
          "En la fábrica sale el total exigido: ⟦x_{FC}+x_{FH}=30⟧. En el centro aplica conservación: ⟦x_{FH}-x_{HC}=0⟧. En el cliente recibes ⟦x_{FC}+x_{HC}=30⟧. Una de las tres ecuaciones se vuelve redundante al combinar las otras.",
        ] },
        { title: "Balance del nodo intermedio", paragraphs: [
          "Expresa el flujo directo mediante una sola variable t. Entonces entran y salen ⟦30-t⟧ del centro. El directo exige ⟦t≤10⟧ y el centro exige ⟦30-t≤25⟧. La capacidad del centro da un mínimo de cinco para el envío directo.",
          "Si directo cuesta seis, entrada al centro dos y salida tres, el costo es ⟦6t+2(30-t)+3(30-t)=150+t⟧. El cinco por unidad transferida reúne las tarifas de ambos arcos. Cobrarlo solo una vez con una de las tarifas subestima el costo.",
          "El menor t factible es cinco. Envía cinco directo y veinticinco por el centro. El costo es ciento cincuenta y cinco. Comprueba centro, cliente y capacidades para confirmar que la ruta barata está saturada y el resto se entrega por el arco directo.",
          "Si escribes el balance como salidas menos entradas, la fábrica tiene lado derecho positivo y el cliente negativo. En el centro el saldo es cero. También podrías usar la convención opuesta con todos los signos invertidos. Mezclar las convenciones deja ecuaciones inconsistentes.",
        ] },
        { title: "Comparar rutas y tarifas", paragraphs: [
          "Aumenta la tarifa de entrada de dos a cuatro. La ruta indirecta pasa a costar siete y ahora conviene enviar tanto como sea posible directo. Elige t igual a diez, quedan veinte por el centro, y recalcula el costo: sesenta más ciento cuarenta.",
          "Añade al ejemplo una pérdida física durante el traslado por el centro. Supón para esta variante que de cada cinco pallets que llegan al centro solo sale una cantidad equivalente a cuatro pallets útiles, medida de manera continua. Si recibe veinticinco, el cliente obtiene veinte por esa ruta. Para entregar treinta en total y suponiendo disponible la ruta directa con capacidad diez, se necesita entonces usar esa ruta al tope. El balance depende ahora de la definición de flujo. El arco de llegada mide pallets enviados sin descontar pérdida y el arco que sale mide pallets útiles. Relaciona el flujo de salida con cuatro quintos del de entrada.",
          "Si el primer arco admite solo veinte pallets, saldrán a lo sumo dieciséis útiles. Por ambas rutas pueden llegar como máximo veintiséis. La cifra demuestra que el problema modificado es inviable bajo una entrega rígida de treinta. Si en vez de perder pallets el centro puede dejarlos almacenados, la salida puede ser menor que la entrada y la diferencia se registra como inventario. Una igualdad de conservación presupone que en el nodo no se pierde ni se acumula nada. Antes de copiarla para una red nueva, revisa qué unidad mide cada arco, qué cantidad aparece o desaparece en el nodo y dónde se aplica el costo.",
          "Un envío puede pasar por un nodo intermedio. Comprueba el balance: en un nodo sin producción ni consumo, lo que entra debe ser igual a lo que sale. Después compara costos y capacidades a lo largo de la ruta.",
        ] },
      ],
      summary: [
        "Fábrica: despacha 30 pallets",
        "Centro: entradas iguales a salidas",
        "Costo indirecto: suma las dos tarifas del corredor",
      ],
    },
    layoutMode: "grafico",
    preguntaInicial: {
      prompt: "¿Por qué puede ser más barato o necesario enviar flujo a través de un nodo intermedio en lugar de usar un enlace directo?",
      context: "En una red de distribución con orígenes P1 (+40), P2 (+30), centro de transbordo H1 (b=0) y destinos C1 (-35), C2 (-35), analizamos conservación nodo por nodo y capacidades.",
    },
    visualizacion: {
      title: "Visualizador de flujo entrante, saliente y balance por nodo",
      summary: "Selecciona cualquier nodo para inspeccionar sus arcos entrantes, salientes y ecuación de conservación.",
      interactiveMountId: "opt-o8-1-net",
    },
    intuicion: "Un nodo de transbordo no produce ni consume flujo (b_k = 0): todo lo que entra debe salir. Pasar por un intermediario conviene cuando el costo acumulado por los dos tramos es menor que el directo o cuando la ruta directa tiene capacidad insuficiente.",
    notacion: {
      summary: "Conservación de flujo en red dirigida con capacidades:",
      formula: "min Z = sum_{(i,j) in A} c_{ij} x_{ij}\ns.a.  sum_{(i,j) in A} x_{ij} - sum_{(j,i) in A} x_{ji} = b_i   (para todo nodo i)\n      0 <= x_{ij} <= u_{ij}                                   (capacidad del arco)",
      caption: "Flujo a costo mínimo con nodos de transbordo",
    },
    ejemploResuelto: {
      statement: "Cálculo de costo y balance en la red de distribución:",
      steps: [
        "Ruta vía H1: 40(2) + 30(3) + 35(3) + 35(4) = $415.",
        "Cada nodo cumple Saliente - Entrante = b_i (en H1: 70 - 70 = 0).",
      ],
      conclusion: "El flujo óptimo consolida 70 unidades en H1 por $415.",
    },
    practicaGuiada: {
      prompt: "Selecciona P1, H1 y C1 en el visualizador para comprobar que las sumas entrantes y salientes coinciden con cada b_i.",
      hint: "En los orígenes b_i > 0 (sale más de lo que entra); en transbordo b_i = 0; en destinos b_i < 0.",
    },
    ejerciciosMountId: "opt-o8-1-ejercicios",
    resumen: [
      { title: "Balance de cada nodo", text: "Todo nodo de transbordo cumple sum(entrante) = sum(saliente)." },
      { title: "Costo del flujo", text: "Los arcos dirigidos pueden tener capacidades u_{ij} que obligan a desviar flujo por nodos intermedios." },
    ],
    cierre: "En O8-2 aplicaremos este mismo principio a una red telemática con tráfico agregado en routers núcleo.",
    nextLesson: { id: "opt-o8-2", label: "Continuar con O8-2: Caso telemático con tráfico agregado →" },
    mount(article) {
      mountTransshipmentExplorer(article.querySelector("#opt-o8-1-net"));
      mountO81Exercises(article.querySelector("#opt-o8-1-ejercicios"));
    },
  };

  function mountO82Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Balance y capacidad en red telemática agregada</h3>
            <p>Dos nodos de acceso <code>A1</code> (+50 Gbps) y <code>A2</code> (+30 Gbps) envían tráfico hacia dos servidores destino <code>S1</code> (-45 Gbps) y <code>S2</code> (-35 Gbps) a través de routers núcleo <code>R1, R2</code> (<code>b = 0</code>). Si <code>R1</code> recibe <code>50</code> Gbps desde <code>A1</code> y envía <code>45</code> Gbps a <code>S1</code>, ¿cuánto debe reenviar hacia <code>R2</code> por el enlace troncal <code>R1 -> R2</code>?</p>
            <div class="opt-ex3-inputs">
              <label><code>x_{R1, R2}</code> (Gbps): <input type="number" data-o82-link value="5" /></label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar balance en R1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>
        </div>
      `
    );
    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = Number(root.querySelector("[data-o82-link]")?.value);
      fb1.textContent = val === 5
        ? "Correcto: R1 recibe 50 Gbps, entrega 45 Gbps a S1 y reenvía 5 Gbps a R2 (50 - 45 - 5 = 0)."
        : "Revisa conservación en R1: entrante 50 = saliente (45 + x_{R1,R2}).";
      fb1.dataset.state = val === 5 ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o8-2"] = {
    introduccion: {
      lead: "Un solo enlace puede limitar la atención aunque la red tenga oferta suficiente. Sigue los balances para reconocer qué flujo debe cruzar ese enlace.",
      sections: [
        { title: "Dos fuentes y dos clientes", paragraphs: [
          "Supón que dos equipos quieren enviar datos al mismo destino a través de un enlace de salida. Cada enlace de entrada puede tener capacidad de sobra y aun así el envío conjunto superar la capacidad de salida. El balance en el router y el límite en su arco saliente permiten detectar esa situación.",
          "Dos fuentes envían cuarenta y treinta unidades de tráfico a dos routers. Dos clientes esperan treinta y cinco cada uno. Un enlace entre los routers permite mover parte del tráfico entre zonas. Modelaremos cuánto se necesita transferir y qué sucede si la capacidad falla.",
          "Llama primer router al que recibe cuarenta. Su enlace local al primer cliente entrega treinta y cinco si ese cliente solo tiene acceso directo a ese router. El segundo router recibe treinta y debe entregar treinta y cinco a su cliente. Cada caudal se mide por intervalo.",
          "En el primer router, entradas menos salidas es cero. Restar el envío local de treinta y cinco a la entrada de cuarenta deja cinco para el enlace de transferencia. En el segundo router, sumar esos cinco a su entrada de treinta da los treinta y cinco requeridos.",
        ] },
        { title: "Conservación entre routers", paragraphs: [
          "Escribe el enlace entre routers como ⟦f⟧. Los balances quedan ⟦40-35-f=0⟧ y ⟦30+f-35=0⟧. Ambas ecuaciones fuerzan ⟦f=5⟧. Verifica las dos para ver que la cantidad que un nodo entrega al otro es la misma.",
          "Si el enlace entre routers admite como máximo cuatro, agrega ⟦f≤4⟧. El sistema queda infactible para entregar exactamente setenta. Es una limitación de la topología y la capacidad, aunque las dos fuentes sumen la misma cantidad que las dos demandas.",
          "Una opción consiste en autorizar un enlace adicional desde el primer router al segundo cliente. Si por él circula una unidad, ya solo deben transferirse cuatro entre routers. Reescribe ambos balances y agrega esa unidad en el total que llega al segundo cliente.",
          "Si el enlace adicional cobra una tarifa mayor, primero verifica si puedes usar solo una unidad por él. El costo suma cada flujo multiplicado por su tarifa. Aumentar el flujo caro más allá de una unidad solo conviene si otra restricción o diferencia de tarifas lo justifica.",
        ] },
        { title: "Capacidad de corte y refuerzo", paragraphs: [
          "Sube la demanda del segundo cliente en una unidad cerrando todo aporte adicional de las fuentes. El problema ya no solo tiene una limitación de transferencia: la demanda total supera la oferta total. Sumar los balances de todos los nodos muestra esa contradicción antes de revisar arcos.",
          "Puedes ver la idea de corte en otra red con dos caminos iniciales. Del origen salen arcos con capacidades doce y ocho. Los nodos intermedios llegan al destino mediante arcos de capacidades nueve y once respectivamente. Aunque salgan hasta veinte del origen y entren hasta veinte al destino, separados los caminos solo llevan nueve y ocho, en total diecisiete. Comprueba la cota tomando un grupo que contenga al origen y al primer nodo intermedio. Desde ese grupo hacia fuera cruzan el arco de capacidad ocho y el de capacidad nueve. Todo caudal neto hacia el destino ha de cruzar ese límite.",
          "Conecta ahora el primer nodo intermedio con el segundo mediante un arco dirigido de capacidad tres. Envía doce y ocho desde el origen. El primero despacha nueve directamente y tres al segundo. El segundo recibe once y despacha once al destino. Así llegas a veinte y alcanzas la cota dada por las salidas del origen. Si inviertes la dirección del nuevo arco, ese plan no funciona. El sentido de un arco expresa una posibilidad física y modifica qué cortes limitan el flujo. Verifica el balance en ambos nodos antes de sumar las llegadas.",
        ] },
      ],
      summary: [
        "Fuentes: 40 y 30 unidades",
        "Routers: saldo neto cero",
        "Prueba: compara demanda con capacidad de entrada al conjunto",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cómo se modela el tráfico agregado en una red telemática con routers intermedios capacitados?",
      context: "Los routers núcleo R1 y R2 agregan paquetes de A1 (+50 Gbps) y A2 (+30 Gbps) para entregar 45 Gbps a S1 y 35 Gbps a S2 respetando capacidades de fibra u_{ij}.",
    },
    notacion: {
      summary: "Ecuaciones de conservación para tráfico agregado en Gbps:",
      formula: "A1: x_{A1,R1} = 50\nA2: x_{A2,R2} = 30\nR1 (transbordo): x_{A1,R1} - x_{R1,S1} - x_{R1,R2} = 0\nR2 (transbordo): x_{A2,R2} + x_{R1,R2} - x_{R2,S2} = 0\nS1: x_{R1,S1} = 45,   S2: x_{R2,S2} = 35",
      caption: "Red telemática con enlace troncal R1 -> R2",
    },
    ejemploResuelto: {
      statement: "Cálculo de flujo agregado en R1 y R2:",
      steps: [
        "De A1 entran 50 Gbps a R1; S1 consume 45 Gbps, dejando 5 Gbps excedentes en R1.",
        "El enlace troncal R1 -> R2 transporta esos 5 Gbps, que se suman a los 30 Gbps de A2 en R2 para completar los 35 Gbps de S2.",
      ],
      conclusion: "Todos los balances nodales cierran en 0 sin exceder capacidades.",
    },
    visualizacion: {
      title: "Agregación de tráfico vía routers núcleo",
      summary: "El enlace troncal R1 -> R2 permite balancear exceso de capacidad entre subredes sin enlaces directos A1 -> S2.",
    },
    intuicion: "En telemática rara vez hay fibra directa entre cada usuario y cada servidor: los routers de agregación permiten compartir troncales de alta capacidad y balancear demanda entre regiones.",
    practicaGuiada: {
      prompt: "Comprueba el balance en R1 y R2 con el ejercicio interactivo.",
      hint: "En R2 entran 30 + x_{R1,R2} y salen 35.",
    },
    ejerciciosMountId: "opt-o8-2-ejercicios",
    resumen: [
      { title: "Red y capacidades", text: "El transbordo unifica transporte, ruteo telemático y cadenas de suministro bajo la misma ecuación de balance nodal." },
      { title: "Interpretación de los flujos", text: "Un enlace troncal entre nodos intermedios permite aprovechar capacidad ociosa entre rutas." },
    ],
    cierre: "Completaste O8 · Transbordo. En O9 estudiarás flujos en redes de camino más corto, flujo máximo y flujo a costo mínimo.",
    nextLesson: { id: "opt-o9-1", label: "Continuar con O9-1 →" },
    mount(article) {
      mountO82Exercises(article.querySelector("#opt-o8-2-ejercicios"));
    },
  };
})();
