(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  function mountTransportNetworkExplorer(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    const origins = [
      { id: "O1", name: "Planta Norte", supply: 50, y: 75 },
      { id: "O2", name: "Planta Sur", supply: 40, y: 205 },
    ];
    const dests = [
      { id: "D1", name: "Nodo A", demand: 30, y: 50 },
      { id: "D2", name: "Nodo B", demand: 35, y: 140 },
      { id: "D3", name: "Nodo C", demand: 25, y: 230 },
    ];
    const costs = [
      [4, 6, 9],
      [7, 3, 5],
    ];
    // Start with optimal plan (30,20,0 ; 0,15,25) => Z = 410
    const flows = [
      [30, 20, 0],
      [0, 15, 25],
    ];

    function draw() {
      const rowSums = flows.map((r) => r.reduce((a, b) => a + b, 0));
      const colSums = [0, 1, 2].map((j) => flows[0][j] + flows[1][j]);
      let totalCost = 0;
      for (let i = 0; i < 2; i += 1) {
        for (let j = 0; j < 3; j += 1) {
          totalCost += costs[i][j] * flows[i][j];
        }
      }
      const supplyOk = rowSums.every((s, i) => s === origins[i].supply);
      const demandOk = colSums.every((d, j) => d === dests[j].demand);
      const feas = supplyOk && demandOk;

      const edgesSvg = [];
      for (let i = 0; i < 2; i += 1) {
        for (let j = 0; j < 3; j += 1) {
          const x1 = 95;
          const y1 = origins[i].y;
          const x2 = 305;
          const y2 = dests[j].y;
          const f = flows[i][j];
          const active = f > 0;
          const stroke = active ? "#2563eb" : "#94a3b8";
          const sw = active ? Math.min(6, 1.5 + f / 10) : 1;
          const dash = active ? "" : 'stroke-dasharray="4 4"';
          const mx = x1 + (x2 - x1) * (i === 0 ? 0.36 : 0.64);
          const my = y1 + (y2 - y1) * (i === 0 ? 0.36 : 0.64);
          edgesSvg.push(
            `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" ${dash} />`,
            `<rect x="${mx - 22}" y="${my - 10}" width="44" height="18" rx="4" fill="var(--bg, #fff)" stroke="${stroke}" stroke-width="1" />`,
            `<text x="${mx}" y="${my + 3}" font-size="10" text-anchor="middle" font-weight="${active ? "700" : "400"}" fill="currentColor">${f} ($${costs[i][j]})</text>`
          );
        }
      }

      const nodesSvg = [
        ...origins.map(
          (o, i) =>
            `<circle cx="75" cy="${o.y}" r="22" fill="var(--accent-soft, #dbeafe)" stroke="#2563eb" stroke-width="2" />
             <text x="75" y="${o.y - 2}" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">${o.id}</text>
             <text x="75" y="${o.y + 11}" font-size="9" text-anchor="middle" fill="currentColor">${rowSums[i]}/${o.supply}</text>`
        ),
        ...dests.map(
          (d, j) =>
            `<circle cx="325" cy="${d.y}" r="22" fill="var(--accent-soft, #dcfce7)" stroke="#059669" stroke-width="2" />
             <text x="325" y="${d.y - 2}" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">${d.id}</text>
             <text x="325" y="${d.y + 11}" font-size="9" text-anchor="middle" fill="currentColor">${colSums[j]}/${d.demand}</text>`
        ),
      ];

      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-net-sync">
            <div class="opt-net-svg-wrap">
              <svg viewBox="0 0 400 280" class="opt-lp-svg" role="img" aria-label="Diagrama de red de transporte sincronizado con la tabla de envíos">
                ${raw(edgesSvg.join(""))}
                ${raw(nodesSvg.join(""))}
              </svg>
            </div>
            <div class="opt-net-table-wrap">
              <table class="opt-table opt-transport-table">
                <thead>
                  <tr>
                    <th scope="col">Origen \\ Destino</th>
                    <th scope="col">D1 (d=30)</th>
                    <th scope="col">D2 (d=35)</th>
                    <th scope="col">D3 (d=25)</th>
                    <th scope="col">Oferta usada</th>
                  </tr>
                </thead>
                <tbody>
                  ${[0, 1].map(
                    (i) => html`
                      <tr>
                        <th scope="row">${origins[i].id} (S=${origins[i].supply})</th>
                        ${[0, 1, 2].map(
                          (j) => html`
                            <td>
                              <input type="number" min="0" max="60" value="${flows[i][j]}" data-tr-i="${i}" data-tr-j="${j}" aria-label="Envío ${origins[i].id} a ${dests[j].id}" class="opt-tr-input" />
                              <small>c=${costs[i][j]}</small>
                            </td>
                          `
                        )}
                        <td><strong>${rowSums[i]}</strong> / ${origins[i].supply}</td>
                      </tr>
                    `
                  )}
                  <tr>
                    <th scope="row">Demanda cubierta</th>
                    ${[0, 1, 2].map((j) => html`<td><strong>${colSums[j]}</strong> / ${dests[j].demand}</td>`)}
                    <td><strong>Z = $${totalCost}</strong></td>
                  </tr>
                </tbody>
              </table>
              <p class="opt-lp-status" aria-live="polite">
                ${feas
                  ? `Plan factible (oferta y demanda balanceadas en 90). Costo total Z = $${totalCost}${totalCost === 410 ? " (Óptimo global)" : ""}.`
                  : "Plan aún desbalanceado: ajusta los envíos x_{ij} para igualar oferta usada y demanda cubierta en cada fila y columna."}
              </p>
            </div>
          </div>
        `
      );

      root.querySelectorAll("[data-tr-i]").forEach((inp) => {
        inp.addEventListener("change", (e) => {
          const i = Number(e.target.dataset.trI);
          const j = Number(e.target.dataset.trJ);
          const val = Math.max(0, Number(e.target.value) || 0);
          flows[i][j] = val;
          draw();
        });
      });
    }
    draw();
  }

  function mountO71Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Elementos del modelo de transporte balanceado</h3>
            <p>En la red <code>O1, O2</code> -> <code>D1, D2, D3</code>, si la suma de ofertas es <code>50 + 40 = 90</code> y la de demandas es <code>30 + 35 + 25 = 90</code>, ¿qué representan <code>x_{ij}</code> y <code>c_{ij}</code>?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o71-ex1" value="ok" /> x_{ij} es la cantidad enviada de i a j (variable) y c_{ij} es el costo unitario (parámetro)</label>
              <label><input type="radio" name="o71-ex1" value="bad" /> c_{ij} es la cantidad enviada y x_{ij} el costo fijo</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>
        </div>
      `
    );
    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o71-ex1"]:checked')?.value;
      fb1.textContent = val === "ok"
        ? "Correcto: x_{ij} >= 0 son las variables de flujo y c_{ij} los parámetros de costo unitario por arco."
        : "Revisa los roles: x_{ij} decide cuántas unidades enviar y c_{ij} multiplica ese envío en el costo total.";
      fb1.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o7-1"] = {
    introduccion: {
      lead: "Dejar una celda libre permite reconstruir la tabla completa de dos bodegas y dos tiendas. Las tarifas deciden cuál de los repartos cuesta menos.",
      sections: [
        { title: "Ofertas, demandas y tabla de envíos", paragraphs: [
          "Para comprobar un plan de transporte, escribe las bodegas en las filas y las tiendas en las columnas. Una celda contiene las unidades enviadas entre ambas. Las sumas de fila muestran cuánto salió de cada bodega y las de columna cuánto recibió cada tienda. Para calcular el costo total, multiplica el envío de cada celda por su costo unitario.",
          "Dos bodegas pueden despachar treinta y veinte cajas. Dos tiendas requieren veinticinco cajas cada una. Los costos unitarios de la primera bodega son dos y seis, y los de la segunda cuatro y tres. El plan debe cubrir las demandas al menor costo.",
          "Llama ⟦x_{ij}⟧ al envío de bodega i a tienda j. Los costos se guardan aparte como datos. Como la oferta total y la demanda total son cincuenta y no se contempla pérdida de cajas, usar toda la oferta queda forzado si cubres ambos pedidos.",
          "La primera fila debe sumar treinta y la segunda veinte. Cada columna debe sumar veinticinco. Por ejemplo, ⟦x_{11}+x_{21}=25⟧ reúne envíos que llegan a la primera tienda desde ambas bodegas. Recorre la tabla con el dedo para comprobar cuál índice cambia.",
        ] },
        { title: "Obtener el costo a partir de un envío", paragraphs: [
          "Elige ⟦x_{11}=t⟧. De la primera fila sale ⟦x_{12}=30-t⟧. De la primera columna sale ⟦x_{21}=25-t⟧. De la segunda fila sale ⟦x_{22}=t-5⟧. Sustituye en la segunda columna y verás que suma veinticinco en cualquier plan de esa forma.",
          "La no negatividad fija ⟦5≤t≤25⟧. El costo sale de multiplicar cada celda por su tarifa y sumar: ⟦Z=2t+6(30-t)+4(25-t)+3(t-5)⟧. Al reunir constantes y coeficientes queda ⟦Z=265-5t⟧.",
          "El costo disminuye a medida que crece t. Elige entonces veinticinco. Los cuatro envíos son veinticinco, cinco, cero y veinte. Comprueba ambas filas y ambas columnas antes de informar costo ciento cuarenta; de otro modo un costo bajo podría estar ocultando un pedido incompleto.",
          "La comparación también se puede leer como un ciclo en la tabla. Aumentar t en uno agrega una caja en las celdas diagonales y quita una de las otras. Conserva las sumas y cambia el costo en ⟦2+3-6-4=-5⟧.",
        ] },
        { title: "Intercambios que conservan los balances", paragraphs: [
          "Si la ruta de la primera bodega a la primera tienda queda limitada a quince cajas, solo debes añadir ⟦t≤15⟧. La misma pendiente sigue favoreciendo t alto, así que el nuevo óptimo es quince, con costo ciento noventa. Explica qué cliente recibe cajas desde qué bodega.",
          "Estudia una redistribución de cuatro cajas sin alterar ofertas ni demandas. Elige dos cajas de la primera bodega que iban a la primera tienda y dos de la segunda que iban a la segunda. Intercambia sus destinos. Cada bodega sigue despachando la misma cantidad y cada tienda sigue recibiendo lo mismo. Para conocer el efecto en costo calcula, por cada par intercambiado, la suma de las dos nuevas tarifas menos la suma de las dos antiguas. Despachar dos pares multiplica esa diferencia por dos. Esta cuenta local es la razón algebraica de que, al sustituir tres celdas por expresiones de una sola variable, el coeficiente sea una diferencia entre sumas de tarifas.",
          "Si la suma de las tarifas de la diagonal iguala la suma de las otras dos, el intercambio cuesta cero. Cualquier tabla factible del ejemplo con esos costos modificados tiene el mismo precio, ya que todas se conectan mediante intercambios de ese tipo. En ese caso sí existe libertad para preferir un despacho con menos rutas ocupadas. Decide primero qué tabla es factible, verifica que los totales por fila y columna siguen intactos y después aplica ese criterio secundario. Si una ruta admite como máximo cierto número de cajas, añade una cota para su celda. Un intercambio que mejora el objetivo solo es utilizable hasta el límite de cualquiera de las cuatro celdas afectadas.",
        ] },
      ],
      summary: [
        "Filas: despachos de cada bodega",
        "Columnas: recepción de cada tienda",
        "Movimiento: ajusta cuatro celdas para conservar totales",
      ],
    },
    layoutMode: "grafico",
    preguntaInicial: {
      prompt: "¿Cómo modelamos una red de envíos entre orígenes y destinos, y cómo cambia el costo total al redistribuir flujos?",
      context: "Dos plantas (O1=50, O2=40) abastecen tres nodos de datos/carga (D1=30, D2=35, D3=25) con costos unitarios c_{ij}.",
    },
    visualizacion: {
      title: "Diagrama de red sincronizado con tabla de envíos y costo total",
      summary: "Edita cualquier envío x_{ij} en la tabla para ver en tiempo real cómo cambian los arcos de la red, los balances y el costo total Z.",
      interactiveMountId: "opt-o7-1-net",
    },
    intuicion: "Un problema de transporte conecta un conjunto de orígenes I (con oferta S_i) hacia destinos J (con demanda D_j) mediante flujos x_{ij} >= 0. Cuando la oferta total iguala la demanda total (sum S_i = sum D_j), el modelo está balanceado y toda la oferta sale exactamente para cubrir toda la demanda.",
    notacion: {
      summary: "Modelo clásico de transporte balanceado:",
      formula: "min Z = sum_{i in I} sum_{j in J} c_{ij} x_{ij}\ns.a.  sum_{j in J} x_{ij} = S_i   (oferta por origen i)\n      sum_{i in I} x_{ij} = D_j   (demanda por destino j)\n      x_{ij} >= 0",
      caption: "Transporte balanceado (sum S_i = sum D_j)",
    },
    ejemploResuelto: {
      statement: "Plan óptimo para el modelo balanceado de 90 unidades:",
      steps: [
        "Desde O1 (50): enviar 30 a D1 ($4) y 20 a D2 ($6) -> $120 + $120 = $240.",
        "Desde O2 (40): enviar 15 a D2 ($3) y 25 a D3 ($5) -> $45 + $125 = $170.",
      ],
      conclusion: "El costo mínimo balanceado es Z* = $410.",
    },
    practicaGuiada: {
      prompt: "Prueba cambiar x_{1,2} y x_{2,2} en la tabla interactiva manteniendo las sumas de fila y columna para comprobar que Z sube por encima de $410.",
      hint: "Si subes x_{1,3} en 1 unidad y ajustas el ciclo, el costo neto aumenta.",
    },
    ejerciciosMountId: "opt-o7-1-ejercicios",
    resumen: [
      { title: "Oferta y demanda", text: "Un modelo de transporte balanceado cumple sum S_i = sum D_j y usa igualdades en oferta y demanda." },
      { title: "Matriz y red de envíos", text: "La matriz de envíos x_{ij} y el diagrama de red bipartito representan exactamente el mismo flujo." },
    ],
    cierre: "En O7-2 trabajaremos modelos desbalanceados, rutas prohibidas, capacidades en arcos y cuándo justificar = frente a <= o >=.",
    nextLesson: { id: "opt-o7-2", label: "Continuar con O7-2: Desbalance, rutas prohibidas y capacidades →" },
    mount(article) {
      mountTransportNetworkExplorer(article.querySelector("#opt-o7-1-net"));
      mountO71Exercises(article.querySelector("#opt-o7-1-ejercicios"));
    },
  };

  function mountO72Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Justificar =, &lt;= o &gt;= en oferta y demanda</h3>
            <p>Un encargo dice: <em>"Las plantas tienen capacidad máxima de 60 y 40 unidades (total 100), pero no es obligatorio producir todo. Los clientes exigen recibir exactamente 90 unidades en total"</em>. ¿Qué operadores debes usar y por qué?</p>
            <div class="opt-ex2-grid">
              <label>Restricción de oferta (<code>sum_j x_{ij}</code> vs <code>S_i</code>):
                <select data-ex1-sup aria-label="Operador oferta">
                  <option value="">-- elegir --</option>
                  <option value="le">&lt;= (capacidad máxima sin obligación de agotar stock)</option>
                  <option value="eq">= (obligación de despachar toda la oferta)</option>
                </select>
              </label>
              <label>Restricción de demanda (<code>sum_i x_{ij}</code> vs <code>D_j</code>):
                <select data-ex1-dem aria-label="Operador demanda">
                  <option value="">-- elegir --</option>
                  <option value="eq">= (o &gt;= si se permite exceso, según el encargo "recibir exactamente")</option>
                  <option value="le">&lt;= (opcional)</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Validar justificación</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · Rutas prohibidas y capacidades</h3>
            <p>Si el arco <code>O1 -> D3</code> está prohibido por mantenimiento y el arco <code>O2 -> D3</code> tiene capacidad máxima de <code>20</code> unidades, ¿qué restricciones agregas?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o72-ex2" value="ok" /> x_{1,3} = 0 (o excluir la variable) y 0 &lt;= x_{2,3} &lt;= 20</label>
              <label><input type="radio" name="o72-ex2" value="bad" /> x_{1,3} &gt;= 0 y x_{2,3} &gt;= 20</label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const s = root.querySelector("[data-ex1-sup]")?.value;
      const d = root.querySelector("[data-ex1-dem]")?.value;
      if (s === "le" && d === "eq") {
        fb1.textContent = "Justificación correcta: con oferta total 100 > demanda 90, usar = en ambos volvería el modelo infactible; <= refleja capacidad disponible y = refleja demanda exacta.";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = "Cuidado: si sum S_i = 100 != sum D_j = 90 y pones = en ambas familias, ningún flujo puede sumar 100 y 90 a la vez.";
        fb1.dataset.state = "err";
      }
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o72-ex2"]:checked')?.value;
      fb2.textContent = val === "ok"
        ? "Correcto: una ruta prohibida se fija en 0 (o costo M) y una capacidad impone cota superior x_{ij} <= u_{ij}."
        : "Revisa: prohibida significa flujo nulo (0) y capacidad máxima significa <= 20.";
      fb2.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o7-2"] = {
    introduccion: {
      lead: "La oferta global puede alcanzar y aun así faltar una ruta hacia una tienda. Comprueba la capacidad que efectivamente puede llegar a cada destino.",
      sections: [
        { title: "Inventario disponible y rutas permitidas", paragraphs: [
          "Una tienda que necesita exactamente veinte unidades impone una igualdad. Una bodega con hasta veinte unidades impone una cota superior. Si cierras una ruta, también debes comprobar que la tienda siga teniendo acceso a capacidad suficiente. Un sistema puede quedar infactible aunque su oferta total supere la demanda.",
          "Un almacén tiene treinta cajas disponibles y otro veinte. La demanda total es cuarenta. No necesitas despachar las diez cajas sobrantes, pero una ruta puede estar cerrada y otra tiene un límite de carga. Aquí el saldo total ofrece información insuficiente sobre la factibilidad.",
          "Los envíos son ⟦x_{ij}≥0⟧. Limita cada suma de fila por la oferta de esa bodega. Usa igualdades en las columnas si las dos tiendas deben recibir exactamente veinte. Así admites que queden cajas en origen y evitas enviar pedidos de más.",
          "Cierra el arco de la segunda bodega a la primera tienda con ⟦x_{21}=0⟧. La primera tienda queda obligatoriamente abastecida por la primera bodega: de ⟦x_{11}+x_{21}=20⟧ se deduce ⟦x_{11}=20⟧.",
        ] },
        { title: "Comprobar capacidad hacia cada tienda", paragraphs: [
          "Si la capacidad del arco restante a esa tienda es dieciocho, agrega ⟦x_{11}≤18⟧. Las dos reglas sobre la misma celda se contradicen. Ningún envío desde la segunda bodega puede resolverlo mientras la ruta siga cerrada, aunque queden cajas disponibles allí.",
          "Si permites dos cajas por la ruta antes cerrada, prueba dieciocho desde la primera bodega y dos desde la segunda hacia la primera tienda. Quedan doce cajas disponibles en la primera y dieciocho en la segunda. La otra tienda necesita veinte, así que se puede completar con dos y dieciocho.",
          "Verifica las capacidades totales de cada fila en ese plan: la primera bodega despacha veinte, la segunda veinte. Las columnas reciben veinte cada una y la primera bodega conserva diez cajas. Este balance muestra qué representa la diferencia entre oferta disponible y oferta usada.",
          "Si quieres dibujar una tabla balanceada, añade un destino ficticio de demanda diez que represente lo que queda en la bodega. Su costo debe reflejar la política de almacenamiento; cero es apropiado solo si conservar esas cajas no agrega costo relevante.",
        ] },
        { title: "Excedentes y escenarios", paragraphs: [
          "Vuelve a cerrar la ruta y aumenta la capacidad de dieciocho a veinte. La primera tienda queda cubierta por una sola bodega. Antes de resolver costos, comprueba de nuevo si queda suficiente capacidad utilizable hacia la segunda tienda. El criterio depende de los arcos disponibles, además de los totales.",
          "Considera un pedido adicional que eleva la demanda por encima de la oferta. Si los dos almacenes tienen en total cincuenta cajas y las tiendas necesitan cincuenta y seis, sumar los balances de las tiendas exige cincuenta y seis envíos reales. Sumar las disponibilidades de los almacenes permite a lo sumo cincuenta. Esa contradicción muestra qué dato exige atención. Si aceptas faltantes, crea una variable distinta por tienda. La llegada física más el faltante debe igualar el pedido. Pon un costo por caja pendiente que refleje el impacto operativo. Sumando estas nuevas igualdades se comprueba que el faltante total será al menos seis.",
          "Supón que la primera tienda paga una penalización de nueve por caja pendiente y la segunda de tres. Si puedes compensar una caja faltante en la primera dejando pendiente una caja antes servida a la segunda, el ahorro en penalizaciones es seis. Al evaluar el intercambio resta cualquier aumento de costo de transporte que provoque. Si el costo sube dos, la mejora neta es cuatro. Si sube siete, el intercambio empeora el plan en una unidad. Reporta por separado cajas físicas, faltantes y costo. Una tabla que sumara la variable de faltante como si fuera una entrega cumpliría la igualdad pero comunicaría un resultado falso.",
        ] },
      ],
      summary: [
        "Oferta: cada fila tiene un máximo",
        "Demanda: cada tienda exige una cantidad",
        "Ruta cerrada: su envío es cero",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Qué ocurre cuando oferta y demanda no coinciden, hay rutas prohibidas o arcos con capacidad máxima, y cómo justificamos = vs. <= o >=?",
      context: "Extendemos la red de O7-1: ahora O1 tiene capacidad 60 (total oferta 100 > demanda 90), la ruta O1->D3 está prohibida y O2->D3 admite máximo 20 unidades.",
    },
    notacion: {
      summary: "Modelamiento con desbalance, rutas prohibidas y capacidades:",
      formula: "Oferta máxima (sum S_i > sum D_j): sum_j x_{ij} <= S_i\nDemanda exacta: sum_i x_{ij} = D_j\nRuta prohibida (i, k): x_{ik} = 0  (o no incluir arco)\nCapacidad en arco (i, j): 0 <= x_{ij} <= u_{ij}",
      caption: "Transporte desbalanceado y capacitado",
    },
    ejemploResuelto: {
      statement: "Con O1=60, O2=40, D=(30, 35, 25), O1->D3 prohibido y x_{2,3} <= 20:",
      steps: [
        "Como O1->D3 = 0 y x_{2,3} <= 20, la capacidad máxima hacia D3 es 20 < D3 = 25.",
        "Resultado inmediato: aunque la oferta total (100) supera la demanda (90), el cuello de botella de capacidad en D3 vuelve INFACTIBLE cubrir D3 = 25.",
      ],
      conclusion: "Verificar capacidades de corte hacia cada destino detecta infactibilidad antes de resolver.",
    },
    visualizacion: {
      title: "Modelo de flujo con capacidades y rutas cerradas",
      summary: "El modelo de flujo y sus balances permiten trabajar con arcos capacitados y rutas prohibidas.",
    },
    intuicion: "Poner igualdades ciegas en un modelo desbalanceado genera infactibilidad artificial. Siempre lee el encargo: si la oferta es capacidad de planta, usa <=; si es stock perecible que debe vaciarse, usa = (o nodo ficticio de descarte). Si la demanda es déficit tolerable, usa <= con penalización o demanda ficticia.",
    practicaGuiada: {
      prompt: "Justifica el operador correcto en oferta/demanda y modela rutas prohibidas con capacidades.",
      hint: "Compara sum S_i frente a sum D_j antes de elegir =, <= o >=.",
    },
    ejerciciosMountId: "opt-o7-2-ejercicios",
    resumen: [
      { title: "Sentido de las restricciones", text: "Justifica =, <= o >= según si el encargo habla de capacidad máxima, obligación exacta o mínimo requerido." },
      { title: "Capacidades y rutas prohibidas", text: "Las rutas prohibidas (x_{ij} = 0) y capacidades (x_{ij} <= u_{ij}) pueden volver infactible una red incluso con exceso de oferta." },
      { title: "Métodos especializados", text: "La misma formulación como flujo admite capacidades y rutas cerradas." },
    ],
    cierre: "Completaste O7 · Transporte. En O8 generalizarás este modelo a flujo en redes con nodos de transbordo, flujo máximo y camino más corto.",
    nextLesson: { id: "opt-o8-1", label: "Continuar con O8-1 →" },
    mount(article) {
      mountO72Exercises(article.querySelector("#opt-o7-2-ejercicios"));
    },
  };
})();
