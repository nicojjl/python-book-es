(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  const O12_ANIMATION = {
    id: "opt-o1-2-anim",
    title: "De satisfacción (CSP) a optimización multiperíodo (COP)",
    eyebrow: "Animación paso a paso",
    kind: "compare",
    steps: [
      {
        say: "Partimos con un CSP: solo importa encontrar una asignación válida sin función objetivo.",
        items: [
          { label: "Decisión matemática", detail: "Definir conjunto de enlaces I = {1, 2, 3} y canales y_i en {1, 2, 3} con y_1 != y_2, y_2 != y_3, y_1 != y_3.", active: true },
          { label: "Estado del modelo", detail: "Tipo CSP: (1, 2, 3) y (3, 1, 2) son igualmente aceptables (no hay Z)." },
          { label: "Por qué cambia el estado", detail: "Sin métrica objetivo, toda solución factible resuelve el problema por igual." },
        ],
        textAlternative: "Paso 1: En el problema de satisfacción (CSP), los tres enlaces de telemetría solo requieren canales distintos en {1, 2, 3}. Cualquier permutación factible es válida porque no existe función objetivo.",
      },
      {
        say: "Pasamos a un COP multiperíodo introduciendo el conjunto de períodos T = {1, 2, 3}.",
        items: [
          { label: "Decisión matemática", detail: "Indexar parámetros (d_t, c_t) y variables (x_t, I_t) por t en T = {1, 2, 3}.", active: true },
          { label: "Estado del modelo", detail: "d = (20, 35, 25) MWh; c = (40, 55, 45) USD/MWh; I_0 = 10 MWh" },
          { label: "Por qué cambia el estado", detail: "Los índices permiten compactar tres períodos en una sola familia de ecuaciones." },
        ],
        textAlternative: "Paso 2: Para planificar las baterías del clúster en tres turnos t en {1, 2, 3}, se indexan la demanda d_t, el costo c_t, la carga x_t y el inventario final I_t.",
      },
      {
        say: "Conectamos períodos consecutivos mediante la ecuación de balance de inventario.",
        items: [
          { label: "Decisión matemática", detail: "Imponer I_t = I_{t-1} + x_t - d_t para todo t en T, junto a x_t <= 35 e I_t >= 5.", active: true },
          { label: "Estado del modelo", detail: "t=1: I_1 = 10 + x_1 - 20; t=2: I_2 = I_1 + x_2 - 35; t=3: I_3 = I_2 + x_3 - 25" },
          { label: "Por qué cambia el estado", detail: "La energía sobrante de un turno queda disponible para el turno siguiente sin violar el mínimo de seguridad." },
        ],
        textAlternative: "Paso 3: La ecuación I_t = I_{t-1} + x_t - d_t acopla los tres períodos. Además se exigen cotas de carga x_t <= 35 MWh y reserva mínima I_t >= 5 MWh.",
      },
      {
        say: "Agregamos la función objetivo para transformar el problema en COP y elegir el plan más barato.",
        items: [
          { label: "Decisión matemática", detail: "Minimizar Z = sum_{t in T} (c_t x_t + 5 I_t) sobre todas las trayectorias factibles.", active: true },
          { label: "Estado del modelo", detail: "Plan uniforme (25, 25, 25) cuesta 3625 USD; óptimo (35, 15, 25) cuesta Z* = 3525 USD." },
          { label: "Por qué cambia el estado", detail: "Conviene cargar al máximo en t=1 (40 + 5 = 45 < 55 USD/MWh) y guardar 25 MWh para t=2." },
        ],
        textAlternative: "Paso 4: Al añadir la función objetivo min Z = sum(c_t x_t + 5 I_t), el modelo deja de ser un CSP y selecciona el plan (35, 15, 25) con Z* = 3525 USD frente a 3625 USD del plan uniforme.",
      },
    ],
  };

  function mountO12Guided(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-guided-check">
          <p><strong>Comprueba antes de seguir:</strong> Si al inicio del período 2 tienes <code>I_1 = 25</code> MWh, la demanda es <code>d_2 = 35</code> MWh y quieres cerrar con el mínimo de seguridad <code>I_2 = 5</code> MWh, ¿cuánto debes cargar en <code>x_2</code>?</p>
          <div class="opt-guided-actions">
            <button type="button" class="code-btn" data-g-ans="10">x_2 = 10 MWh</button>
            <button type="button" class="code-btn" data-g-ans="ok">x_2 = 15 MWh</button>
            <button type="button" class="code-btn" data-g-ans="35">x_2 = 35 MWh</button>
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
          fb.textContent = "Correcto: I_2 = I_1 + x_2 - d_2 => 5 = 25 + x_2 - 35 => x_2 = 15 MWh.";
          fb.dataset.state = "ok";
        } else if (k === "10") {
          fb.textContent = "Casi, pero con x_2 = 10 queda I_2 = 25 + 10 - 35 = 0 MWh, violando el mínimo de seguridad I_2 >= 5.";
          fb.dataset.state = "err";
        } else {
          fb.textContent = "Con x_2 = 35 MWh dejarías I_2 = 25 MWh al final de t=2, pagando almacenamiento innecesario.";
          fb.dataset.state = "err";
        }
      });
    });
  }

  function mountO12Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 (Nivel inicial) · Clasificar CSP vs. COP</h3>
            <p>Un sistema de telemetría debe asignar 1 frecuencia a cada uno de 4 sensores de modo que ningún par adyacente comparta banda. No hay costos ni preferencias entre bandas válidas. ¿Qué tipo de problema es?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o12-ex1" value="ok" /> CSP (Problema de satisfacción de restricciones)</label>
              <label><input type="radio" name="o12-ex1" value="cop" /> COP (Problema de optimización con restricciones)</label>
              <label><input type="radio" name="o12-ex1" value="unconst" /> Optimización sin restricciones</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <p class="opt-exercise-kicker">Ejercicio 2 · Nivel intermedio</p>
            <h3>Balance de inventario e índices</h3>
            <p>Para un horizonte <code>T = {1, 2, 3}</code>, completa la ecuación general de balance y el dominio de <code>I_t</code> cuando se exige una reserva mínima <code>S_min</code>:</p>
            <div class="opt-ex2-grid">
              <label>Ecuación de balance <span data-opt-math>I_t =</span>
                <select data-ex2-bal aria-label="Ecuación de balance de inventario">
                  <option value="">-- elegir --</option>
                  <option value="ok">Iₜ₋₁ + xₜ − dₜ</option>
                  <option value="sign">Iₜ₋₁ − xₜ + dₜ</option>
                  <option value="noinv">xₜ − dₜ</option>
                </select>
              </label>
              <label>Cota de reserva para todo <span data-opt-math>t ∈ T</span>
                <select data-ex2-res aria-label="Cota de reserva">
                  <option value="">-- elegir --</option>
                  <option value="ok">Iₜ ≥ Sₘᵢₙ</option>
                  <option value="le">Iₜ ≤ Sₘᵢₙ</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>✓ Verificar ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="3">
            <h3>Ejercicio 3 (Nivel avanzado) · Verificar trayectoria multiperíodo</h3>
            <p>En el modelo de baterías (<code>I_0 = 10</code>, <code>d = (20, 35, 25)</code>, <code>0 &lt;= x_t &lt;= 35</code>, <code>I_t &gt;= 5</code>, <code>c = (40, 55, 45)</code>, <code>h = 5</code>), propón un plan <code>(x_1, x_2, x_3)</code> factible que alcance <code>Z* = 3525</code> USD:</p>
            <div class="opt-ex3-inputs">
              <label><code>x_1</code>: <input type="number" data-ex3-x1 value="35" /></label>
              <label><code>x_2</code>: <input type="number" data-ex3-x2 value="15" /></label>
              <label><code>x_3</code>: <input type="number" data-ex3-x3 value="25" /></label>
            </div>
            <button type="button" class="code-btn" data-check-ex3>Evaluar trayectoria</button>
            <p class="opt-feedback" data-fb-ex3 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o12-ex1"]:checked')?.value;
      if (!val) {
        fb1.textContent = "Selecciona una alternativa.";
        fb1.dataset.state = "err";
      } else if (val === "ok") {
        fb1.textContent = "Correcto: solo hay restricciones de compatibilidad sin función objetivo, por lo que es un CSP.";
        fb1.dataset.state = "ok";
      } else if (val === "cop") {
        fb1.textContent = "No es COP porque no existe una métrica (costo, potencia, interferencia total) que minimizar o maximizar.";
        fb1.dataset.state = "err";
      } else {
        fb1.textContent = "Sí hay restricciones explícitas entre sensores adyacentes.";
        fb1.dataset.state = "err";
      }
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const bal = root.querySelector("[data-ex2-bal]")?.value;
      const res = root.querySelector("[data-ex2-res]")?.value;
      if (!bal || !res) {
        fb2.textContent = "Completa ambas selecciones.";
        fb2.dataset.state = "err";
        return;
      }
      if (bal === "ok" && res === "ok") {
        fb2.textContent = "Correcto: el inventario final suma el inventario previo más lo cargado menos la demanda, y se exige I_t >= S_min para todo t en T.";
        fb2.dataset.state = "ok";
      } else if (bal === "noinv") {
        fb2.textContent = "Error de acoplamiento: omitir I_{t-1} desconecta los períodos y pierde el inventario acumulado.";
        fb2.dataset.state = "err";
      } else {
        fb2.textContent = "Revisa signos: entra +x_t, sale -d_t, y la reserva mínima exige >= S_min.";
        fb2.dataset.state = "err";
      }
    });

    const fb3 = root.querySelector("[data-fb-ex3]");
    root.querySelector("[data-check-ex3]")?.addEventListener("click", () => {
      const x1 = Number(root.querySelector("[data-ex3-x1]")?.value);
      const x2 = Number(root.querySelector("[data-ex3-x2]")?.value);
      const x3 = Number(root.querySelector("[data-ex3-x3]")?.value);
      const xs = [x1, x2, x3];
      if (xs.some((v) => !Number.isFinite(v) || v < 0 || v > 35)) {
        fb3.textContent = "Cada carga x_t debe cumplir 0 <= x_t <= 35 MWh.";
        fb3.dataset.state = "err";
        return;
      }
      const d = [20, 35, 25];
      const c = [40, 55, 45];
      let inv = 10;
      let cost = 0;
      for (let i = 0; i < 3; i += 1) {
        inv = inv + xs[i] - d[i];
        if (inv < 5 - 1e-9) {
          fb3.textContent = `Plan infactible en t=${i + 1}: I_${i + 1} = ${inv} MWh < 5 MWh.`;
          fb3.dataset.state = "err";
          return;
        }
        cost += c[i] * xs[i] + 5 * inv;
      }
      if (Math.abs(cost - 3525) < 1e-6) {
        fb3.textContent = `Óptimo verificado: trayectoria (${x1}, ${x2}, ${x3}) cumple I_t >= 5 en todo T y logra Z* = ${cost} USD.`;
        fb3.dataset.state = "ok";
      } else {
        fb3.textContent = `Trayectoria factible con Z = ${cost} USD, pero subóptima frente a Z* = 3525 USD (en (35, 15, 25)).`;
        fb3.dataset.state = "err";
      }
    });
  }

  PyBook.optLessonSpecs["opt-o1-2"] = {
    introduccion: {
      lead: "Una asignación puede responder «¿existe un plan?». Si además importa el costo, hace falta comparar planes que ya cumplen las reglas.",
      sections: [
        { title: "Turnos, datos e índices", paragraphs: [
          "Imagina que tienes tres enlaces de radio y tres canales. El único requisito es que los enlaces que interfieren entre sí usen canales distintos. Puedes empezar por asignar un canal a un enlace y comprobar cómo esa decisión reduce las opciones de los demás. Si encuentras una asignación que respeta todas las incompatibilidades, ya resolviste el encargo. Eso es un problema de satisfacción de restricciones, o CSP. Si además te piden reducir el consumo o priorizar determinados canales, ya tienes una razón para comparar las asignaciones válidas. Para formular ese problema de optimización, o COP, agregas una función objetivo que expresa la preferencia del cliente.",
          "En el problema de baterías ocurre algo parecido, pero las decisiones están conectadas a través del tiempo. Piensa en tres turnos consecutivos. En cada turno puedes comprar energía, el campus consume lo que necesita y la batería conserva lo que sobra. Si compras menos de lo necesario en un turno, puedes cubrir la diferencia con energía almacenada antes. Para saber si un plan funciona, debes seguir la batería turno por turno. Evaluar cada turno como si partiera con la misma carga inicial contaría la energía inicial varias veces. Por eso el modelo necesita una variable de estado que conecte lo que hiciste antes con lo que puedes hacer después.",
        ] },
        { title: "Balance y restricciones físicas", paragraphs: [
          "El conjunto ⟦T = {1, 2, 3}⟧ representa los turnos. La letra ⟦t⟧ señala el turno que estás analizando. Para cada turno hay una demanda conocida ⟦d_t⟧ y un precio de compra conocido ⟦c_t⟧. Esos números vienen del enunciado. Tú escoges cuánto comprar, ⟦x_t⟧. También incluyes ⟦I_t⟧, la energía que queda al cierre, porque necesitas saber si el plan respeta la reserva. En este modelo, una vez fijadas todas las compras, cada inventario final queda determinado por el balance. El inventario inicial ⟦I_0 = 10⟧ es un dato y aparece una sola vez, al comenzar el primer turno.",
          "Para construir el balance, haz una cuenta que puedas explicar sin símbolos. La energía disponible en un turno es lo que quedó del turno anterior más la compra nueva. Del total se resta el consumo. Por eso escribimos ⟦I_t = I_{t-1} + x_t - d_t⟧. Por ejemplo, si compras 35 MWh en el primer turno y se consumen 20 MWh, quedan ⟦10 + 35 - 20 = 25⟧ MWh. Si en el segundo turno compras 15 y se consumen 35, quedarán ⟦25 + 15 - 35 = 5⟧ MWh. Observa cómo el primer 25 reaparece en la operación siguiente. Esa conexión es lo que convierte un conjunto de compras independientes en un plan multiperíodo.",
        ] },
        { title: "Cuándo hace falta optimizar", paragraphs: [
          "Ahora incorpora las reglas físicas. Comprar una cantidad negativa carece de sentido para este encargo, y el equipo solo puede cargar hasta 35 MWh por turno. Esto produce ⟦0 ≤ x_t ≤ 35⟧. Al cierre de cada turno se exige conservar al menos 5 MWh, lo que se escribe ⟦I_t ≥ 5⟧. Un plan puede consumir exactamente lo solicitado y aun así ser inaceptable si deja la reserva bajo cinco en un turno intermedio. Por eso la frase «para todo turno» importa: esa condición se verifica tres veces. Prueba, por ejemplo, con una compra de 10 MWh al comenzar. Después del primer consumo quedarían cero, así que esa decisión incumple la reserva.",
          "Para comparar planes factibles, suma el costo de comprar y almacenar. En un turno, si el precio es ⟦c_t⟧ por MWh y compras ⟦x_t⟧ MWh, el producto ⟦c_t x_t⟧ te da el costo de compra. El costo de conservación es ⟦h I_t⟧ porque se cobra sobre la energía restante al cierre. La suma de ambos conceptos en todos los turnos define el valor que quieres minimizar. La compra en el primer turno cuesta 40 por MWh. Si conservas una unidad hasta el segundo, pagas otros 5, de modo que adelantarla cuesta 45 frente a 55 de comprarla directamente en el segundo turno. Ese ahorro explica por qué tiene sentido comparar el plan uniforme con una compra anticipada.",
          "Cuando llegues a la notación de abajo, vuelve a estas tres preguntas: qué sale de los datos, qué puede decidir el operador y qué se deduce del balance. Luego sustituye un plan completo antes de comparar costos. Este procedimiento también te ayuda a detectar errores al formular. Si una línea suma la demanda, prueba un turno en que aumente el consumo y comprueba si el inventario debería subir o bajar. Si olvidaste el inventario anterior, intenta calcular el segundo turno con el ejemplo de arriba. Si tienes dudas sobre el objetivo, verifica que cada término esté expresado en dólares. Así puedes defender el modelo a partir de lo que sucede físicamente en la batería.",
        ] },
      ],
      summary: [
        "Horizonte: ⟦T={1,2,3}⟧",
        "Balance: ⟦I_t=I_{t-1}+x_t-d_t⟧",
        "Objetivo: costo de carga más costo de mantener inventario",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿En qué se diferencia buscar cualquier configuración válida (CSP) de elegir la trayectoria más económica a lo largo de varios períodos (COP)?",
      context: "En el campus primero necesitamos asignar 3 canales de radio distintos a 3 enlaces adyacentes (CSP). Luego debemos planificar la carga de baterías del clúster durante T = {1, 2, 3} turnos con demanda d = (20, 35, 25) MWh, inventario inicial I_0 = 10 MWh, reserva mínima I_t >= 5 MWh, tope de carga 35 MWh/turno, costos c = (40, 55, 45) USD/MWh y almacenamiento h = 5 USD/MWh.",
    },
    notacion: {
      summary: "Usamos conjuntos e índices (t in T) para escribir una familia compacta de variables, parámetros, balance de inventario y función objetivo.",
      caption: "Modelo multiperíodo con balance de inventario",
      model: {
        definitions: [
          ["Conjunto", "T = {1, 2, 3}"],
          ["Parámetros", "d_t, c_t, h = 5, I_0 = 10"],
          ["Variables", "x_t ≥ 0, I_t ≥ 5"],
        ],
        objective: "Z = ∑_{t∈T} (c_t x_t + h I_t)",
        constraints: [
          ["I_t = I_{t-1} + x_t - d_t", "∀ t ∈ T", "Balance de inventario"],
          ["0 ≤ x_t ≤ 35", "∀ t ∈ T", "Capacidad de carga"],
          ["I_t ≥ 5", "∀ t ∈ T", "Reserva mínima"],
        ],
      },
      translationRows: [
        { enunciado: "Horizonte de 3 turnos", ecuacion: "t in T = {1, 2, 3}", rol: "Conjunto e índice" },
        { enunciado: "Energía cargada y almacenada", ecuacion: "x_t >= 0, I_t >= 5", rol: "Variables y dominio" },
        { enunciado: "Conservación de energía por turno", ecuacion: "I_t = I_{t-1} + x_t - d_t", rol: "Balance de inventario" },
        { enunciado: "Límite del cargador por turno", ecuacion: "x_t <= 35", rol: "Restricción de capacidad" },
        { enunciado: "Costo total de carga y bodega", ecuacion: "min Z = sum (c_t x_t + 5 I_t)", rol: "Función objetivo (COP)" },
      ],
    },
    ejemploResuelto: {
      statement: "Comparemos un plan uniforme x = (25, 25, 25) contra cargar al máximo en el turno barato t = 1, x* = (35, 15, 25):",
      steps: [
        "Plan uniforme (25, 25, 25): I_1 = 10 + 25 - 20 = 15; I_2 = 15 + 25 - 35 = 5; I_3 = 5 + 25 - 25 = 5. Costo = 40(25)+55(25)+45(25) + 5(15+5+5) = 3625 USD.",
        "Plan óptimo (35, 15, 25): I_1 = 10 + 35 - 20 = 25; I_2 = 25 + 15 - 35 = 5; I_3 = 5 + 25 - 25 = 5. Costo = 40(35)+55(15)+45(25) + 5(25+5+5) = 3350 + 175 = 3525 USD.",
        "Transferir 10 MWh desde t=2 (55 USD) hacia t=1 (40 + 5 = 45 USD) ahorra 10 USD por MWh, reduciendo el total en 100 USD.",
      ],
      conclusion: "El óptimo multiperíodo es x* = (35, 15, 25) con Z* = 3525 USD.",
    },
    visualizacion: {
      title: "Animación: de CSP a COP multiperíodo",
      summary: "Observa cómo cambia el modelo al introducir índices temporales, balance de inventario y función objetivo.",
      interactiveMountId: "opt-o1-2-anim",
    },
    intuicion: "Un CSP responde '¿existe alguna configuración válida?'; un COP responde 'entre todas las configuraciones válidas, ¿cuál optimiza el objetivo?'. En problemas multiperíodo, los índices t in T y la ecuación I_t = I_{t-1} + x_t - d_t permiten que una decisión en el período 1 transfiera recursos al período 2.",
    practicaGuiada: {
      prompt: "Verifica cómo funciona la ecuación de balance en el segundo período:",
      interactiveMountId: "opt-o1-2-prac",
      hint: "Despeja x_2 de I_2 = I_1 + x_2 - d_2.",
    },
    ejerciciosMountId: "opt-o1-2-ejercicios",
    resumen: [
      { title: "Conjuntos e índices", text: "Conjuntos e índices (t in T) evitan repetir ecuaciones manualmente y escalan a cualquier horizonte." },
      { title: "Satisfacción y optimización", text: "Un CSP carece de función objetivo; un COP agrega min Z o max Z para jerarquizar soluciones factibles." },
      { title: "Balance entre períodos", text: "El balance I_t = I_{t-1} + x_t - d_t acopla períodos consecutivos y exige definir I_0." },
    ],
    cierre: "Ya sabes indexar modelos multiperíodo y distinguir CSP de COP. En O1-3 analizaremos factibilidad, óptimos locales frente a globales y cómo auditar enunciados defectuosos.",
    nextLesson: { id: "opt-o1-3", label: "Continuar con O1-3: Factibilidad y optimalidad →" },
    mount(article) {
      PyBook.optTemplates.mountOptStepper(article.querySelector("#opt-o1-2-anim"), O12_ANIMATION);
      mountO12Guided(article.querySelector("#opt-o1-2-prac"));
      mountO12Exercises(article.querySelector("#opt-o1-2-ejercicios"));
    },
  };

  const O13_ANIMATION = {
    id: "opt-o1-3-anim",
    title: "Recorrido sobre factibilidad, óptimo local y óptimo global",
    eyebrow: "Animación paso a paso",
    kind: "compare",
    steps: [
      {
        say: "Evaluamos x = 1 Gbps: está fuera del dominio permitido [2, 14].",
        items: [
          { label: "Decisión matemática", detail: "Verificar restricción de dominio 2 <= x <= 14 para x = 1.", active: true },
          { label: "Estado del candidato", detail: "x = 1 es INFACTIBLE (viola x >= 2)." },
          { label: "Por qué cambia el estado", detail: "Aunque la fórmula g(x) pueda evaluarse en x=1, un punto infactible queda descartado." },
        ],
        textAlternative: "Paso 1: El candidato x = 1 Gbps incumple el mínimo operativo x >= 2, por lo que es infactible y se descarta de inmediato.",
      },
      {
        say: "Evaluamos x = 2 Gbps: es factible, pero el costo g(2) = 236 puede mejorarse.",
        items: [
          { label: "Decisión matemática", detail: "Evaluar g(x) = -x^3 + 21x^2 - 120x + 400 en el borde izquierdo x = 2.", active: true },
          { label: "Estado del candidato", detail: "x = 2 es FACTIBLE SUBÓPTIMO (g(2) = 236, g'(2) = -48 < 0)." },
          { label: "Por qué cambia el estado", detail: "Como la pendiente es negativa, aumentar x hacia 4 reduce la latencia." },
        ],
        textAlternative: "Paso 2: En x = 2 Gbps la solución es factible, pero g(2) = 236 y la derivada g'(2) = -48 indica que el costo sigue bajando hacia la derecha.",
      },
      {
        say: "Evaluamos x = 4 Gbps: es un mínimo local, pero no el mínimo global.",
        items: [
          { label: "Decisión matemática", detail: "Comprobar g'(4) = 0 y g''(4) = 18 > 0 en el interior del dominio.", active: true },
          { label: "Estado del candidato", detail: "x = 4 es ÓPTIMO LOCAL (g(4) = 192), mejor que sus vecinos cercanos." },
          { label: "Por qué cambia el estado", detail: "Si un algoritmo solo busca mejoras locales y se detiene en x=4, pierde mejores soluciones más allá de x=10." },
        ],
        textAlternative: "Paso 3: En x = 4 Gbps hay un mínimo local con g(4) = 192. Ningún vecino inmediato es mejor, pero aún no hemos revisado todo el dominio [2, 14].",
      },
      {
        say: "Evaluamos el borde derecho x = 14 Gbps: alcanza el mínimo global g* = 92.",
        items: [
          { label: "Decisión matemática", detail: "Comparar todos los mínimos locales y bordes de [2, 14]: g(4) = 192 vs. g(14) = 92.", active: true },
          { label: "Estado del candidato", detail: "x* = 14 es ÓPTIMO GLOBAL con g* = 92." },
          { label: "Por qué cambia el estado", detail: "Solo comparando todo el conjunto factible garantizamos optimalidad global." },
        ],
        textAlternative: "Paso 4: Al evaluar el extremo x = 14 Gbps obtenemos g(14) = 92 < 192, confirmando que x* = 14 es el óptimo global del problema.",
      },
    ],
  };

  function mountO13Guided(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-guided-check">
          <p><strong>Auditoría rápida de enunciados:</strong> Un cliente escribe: <em>"Minimiza el costo de operar el enlace durante 3 días si cada día la demanda es de 40 GB y el almacenamiento cuesta 5 USD/TB-día"</em>. ¿Qué defecto crítico impide formularlo sin preguntar?</p>
          <div class="opt-guided-actions">
            <button type="button" class="code-btn" data-g-ans="inc">Enunciado incompleto (faltan costos de operación c_t y cotas)</button>
            <button type="button" class="code-btn" data-g-ans="uni">Unidades incompatibles (GB vs. TB)</button>
            <button type="button" class="code-btn" data-g-ans="ambos">Ambas fallas más supuesto oculto de I_0</button>
          </div>
          <p class="opt-feedback" aria-live="polite"></p>
        </div>
      `
    );
    const fb = root.querySelector(".opt-feedback");
    root.querySelectorAll("[data-g-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.gAns;
        if (k === "ambos") {
          fb.textContent = "Exacto: faltan los costos de compra/operación (incompleto), mezcla GB con TB (unidades incompatibles) y no declara I_0 ni I_t mínimo (supuesto oculto).";
          fb.dataset.state = "ok";
        } else {
          fb.textContent = "Detectaste una falla real, pero el enunciado acumula las tres: datos faltantes, mezcla GB/TB y omisión de I_0.";
          fb.dataset.state = "err";
        }
      });
    });
  }

  function mountO13Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 (Nivel inicial) · Clasificar candidatos en g(x) sobre [2, 14]</h3>
            <p>Para <code>min g(x) = -x^3 + 21x^2 - 120x + 400</code> sujeto a <code>2 &lt;= x &lt;= 14</code>, clasifica el punto <code>x = 4</code> (donde <code>g(4) = 192</code>, mientras <code>g(14) = 92</code>):</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o13-ex1" value="inf" /> Infactible</label>
              <label><input type="radio" name="o13-ex1" value="ok" /> Óptimo local (no global)</label>
              <label><input type="radio" name="o13-ex1" value="glob" /> Óptimo global</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 (Nivel intermedio) · Detectar fallas en un encargo</h3>
            <p>Asocia cada frase defectuosa de un encargo con su diagnóstico:</p>
            <div class="opt-ex2-grid">
              <label>"Capacidad: 500 Mbps; flujo x en GB/s: x &lt;= 500"
                <select data-ex2-a aria-label="Diagnóstico frase 1">
                  <option value="">-- elegir --</option>
                  <option value="uni">Unidades incompatibles</option>
                  <option value="inc">Enunciado incompleto</option>
                  <option value="sup">Supuesto oculto</option>
                </select>
              </label>
              <label>"Asigna servidores x_1, x_2 reales para atender 2 turnos" (sin decir si pueden ser fraccionarios)
                <select data-ex2-b aria-label="Diagnóstico frase 2">
                  <option value="">-- elegir --</option>
                  <option value="uni">Unidades incompatibles</option>
                  <option value="inc">Enunciado incompleto</option>
                  <option value="sup">Supuesto oculto</option>
                </select>
              </label>
              <label>"Minimiza el costo de respaldo" (sin indicar demanda ni presupuesto)
                <select data-ex2-c aria-label="Diagnóstico frase 3">
                  <option value="">-- elegir --</option>
                  <option value="uni">Unidades incompatibles</option>
                  <option value="inc">Enunciado incompleto</option>
                  <option value="sup">Supuesto oculto</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="3">
            <h3>Ejercicio 3 (Cierre integrador de O1) · Formula un encargo nuevo antes de resolverlo</h3>
            <p><strong>Encargo nuevo:</strong> Un nodo de caché debe cubrir demanda de almacenamiento durante <strong>T = {1, 2}</strong> días: <code>d_1 = 40 TB</code> y <code>d_2 = 60 TB</code>. Parte con <code>I_0 = 15 TB</code>, exige reserva mínima <code>I_t &gt;= 10 TB</code> al final de cada día y puede aprovisionar a lo más <code>50 TB/día</code>. Cada TB aprovisionado cuesta <code>c_1 = 30</code> USD (día 1) y <code>c_2 = 45</code> USD (día 2), y almacenar cuesta <code>h = 4</code> USD/TB-día. <strong>Formula el modelo íntegro antes de resolverlo:</strong></p>
            <div class="opt-ex2-grid">
              <label>1) Índice y variables:
                <select data-ex3-vars aria-label="Variables y dominio">
                  <option value="">-- elegir --</option>
                  <option value="ok">x_t &gt;= 0, I_t &gt;= 10 para t in {1, 2}</option>
                  <option value="free">x_t, I_t libres en R</option>
                </select>
              </label>
              <label>2) Balance de inventario:
                <select data-ex3-bal aria-label="Ecuación de balance">
                  <option value="">-- elegir --</option>
                  <option value="ok">I_t = I_{t-1} + x_t - d_t (con I_0 = 15)</option>
                  <option value="bad">I_t = x_t + d_t</option>
                </select>
              </label>
              <label>3) Restricción de aprovisionamiento diario:
                <select data-ex3-cap aria-label="Capacidad diaria">
                  <option value="">-- elegir --</option>
                  <option value="ok">x_t &lt;= 50 para t in {1, 2}</option>
                  <option value="bad">x_t &gt;= 50 para t in {1, 2}</option>
                </select>
              </label>
              <label>4) Función objetivo:
                <select data-ex3-obj aria-label="Función objetivo">
                  <option value="">-- elegir --</option>
                  <option value="ok">min Z = 30 x_1 + 45 x_2 + 4 (I_1 + I_2)</option>
                  <option value="max">max Z = 30 x_1 + 45 x_2</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex3>Validar formulación completa</button>
            <p class="opt-feedback" data-fb-ex3 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o13-ex1"]:checked')?.value;
      if (!val) {
        fb1.textContent = "Selecciona una alternativa.";
        fb1.dataset.state = "err";
      } else if (val === "ok") {
        fb1.textContent = "Correcto: x = 4 está en [2, 14] y es mejor que sus vecinos (g'(4)=0, g''(4)>0), pero g(14)=92 < 192.";
        fb1.dataset.state = "ok";
      } else if (val === "glob") {
        fb1.textContent = "Incorrecto: como g(14) = 92 es menor que g(4) = 192, x = 4 no es óptimo global.";
        fb1.dataset.state = "err";
      } else {
        fb1.textContent = "x = 4 cumple 2 <= 4 <= 14, por lo que sí es factible.";
        fb1.dataset.state = "err";
      }
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const a = root.querySelector("[data-ex2-a]")?.value;
      const b = root.querySelector("[data-ex2-b]")?.value;
      const c = root.querySelector("[data-ex2-c]")?.value;
      if (!a || !b || !c) {
        fb2.textContent = "Completa los tres diagnósticos.";
        fb2.dataset.state = "err";
        return;
      }
      if (a === "uni" && b === "sup" && c === "inc") {
        fb2.textContent = "Correcto: identificaste unidades incompatibles (Mbps vs. GB/s), supuesto oculto (divisibilidad continua) y enunciado incompleto.";
        fb2.dataset.state = "ok";
      } else {
        fb2.textContent = "Revisa la relación: Mbps/GBs es incompatibilidad de unidades; omitir si los servidores son enteros es supuesto oculto; faltar datos es enunciado incompleto.";
        fb2.dataset.state = "err";
      }
    });

    const fb3 = root.querySelector("[data-fb-ex3]");
    root.querySelector("[data-check-ex3]")?.addEventListener("click", () => {
      const v = root.querySelector("[data-ex3-vars]")?.value;
      const b = root.querySelector("[data-ex3-bal]")?.value;
      const cap = root.querySelector("[data-ex3-cap]")?.value;
      const obj = root.querySelector("[data-ex3-obj]")?.value;
      if (!v || !b || !cap || !obj) {
        fb3.textContent = "Completa los 4 bloques de la formulación antes de validar.";
        fb3.dataset.state = "err";
        return;
      }
      const errs = [];
      if (v !== "ok") errs.push("variables/dominio (x_t >= 0, I_t >= 10)");
      if (b !== "ok") errs.push("balance de inventario (I_t = I_{t-1} + x_t - d_t)");
      if (cap !== "ok") errs.push("sentido de capacidad (x_t <= 50)");
      if (obj !== "ok") errs.push("función objetivo (minimizar costo total)");
      if (errs.length) {
        fb3.textContent = `Revisa: ${errs.join(", ")}.`;
        fb3.dataset.state = "err";
        return;
      }
      fb3.textContent = "Formulación íntegra validada: conjuntos, dominio, balance I_t = I_{t-1} + x_t - d_t, capacidad y objetivo están listos para resolverse en O2.";
      fb3.dataset.state = "ok";
    });
  }

  PyBook.optLessonSpecs["opt-o1-3"] = {
    introduccion: {
      lead: "Un candidato puede ser mejor que sus vecinos y perder frente a un punto lejano. La comparación global empieza por delimitar dónde es legal operar.",
      sections: [
        { title: "Factibilidad y dominio", paragraphs: [
          "Considera un sistema donde la calidad solo se garantiza a partir de cierto nivel de tráfico. Un ajuste que reduzca mucho la latencia puede quedar fuera de ese rango y por eso no servir. Primero anota el dominio permitido. Luego compara los puntos dentro de ese dominio. Si el método solo revisa pequeñas variaciones, todavía te falta revisar zonas alejadas y los extremos del intervalo. Distinguir las dos comprobaciones te ayuda a leer con cuidado qué garantiza un método.",
          "Una red permite operar entre dos y catorce unidades de tráfico. Para comparar planes, usa un costo ficticio ⟦g(x)=x^3-18x^2+72x+80⟧. Al estudiar una función curvada, buscar mejoras pequeñas puede llevarte a pasar por alto los extremos.",
          "La decisión ⟦x⟧ representa un nivel de tráfico, medido en las mismas unidades en todo el intervalo. Aquí las restricciones son ⟦2≤x≤14⟧. Una opción fuera de ese rango se descarta aunque la expresión polinómica permita calcular su costo.",
          "Para un mínimo interior diferenciable, la pendiente debe ser nula. Deriva término a término usando la regla de la potencia. Obtienes ⟦g'(x)=3x^2-36x+72⟧. La pendiente es el cambio aproximado del costo por unidad adicional de tráfico.",
        ] },
        { title: "Puntos críticos y extremos", paragraphs: [
          "Divide la ecuación de la pendiente por tres y completa el cuadrado. De ⟦x^2-12x+24=0⟧ sale ⟦(x-6)^2=12⟧. Los candidatos interiores son aproximadamente 2,54 y 9,46. Ambos pertenecen al intervalo, así que aún debemos compararlos.",
          "La parábola de la derivada es positiva antes de la primera raíz, negativa entre ambas y positiva después de la segunda. El primer punto es un máximo local y el segundo un mínimo local. Este cambio de signos explica qué sucede en sus vecindades.",
          "Sustituye en los bordes y en el mínimo interior. Obtienes ⟦g(2)=160⟧, ⟦g(14)=304⟧ y un valor cercano a menos 3,14 en el mínimo interior. Por continuidad en el intervalo cerrado y la lista completa de puntos críticos, el mínimo global es el interior.",
          "El borde izquierdo también es un mínimo local relativo al dominio, ya que al moverte apenas a la derecha el costo sube. Eso explica por qué detenerse al no encontrar una mejora cercana puede fallar: la comparación global incluye otras zonas.",
        ] },
        { title: "Mínimos locales y globales", paragraphs: [
          "Si el enlace solo puede operar entre dos y cinco, el mínimo interior anterior desaparece del conjunto factible. Evalúa los extremos: dos cuesta ciento sesenta y cinco ciento quince. El mínimo sobre ese tramo queda en cinco, aunque la derivada allí no se anula.",
          "Usa también un costo cuadrático para ver de dónde nace la pendiente. Supón que cada conexión cuesta dos y que gestionar interferencias cuesta el cuadrado de la cantidad de conexiones. Si la red pasa de cinco a seis, el término cuadrático aumenta de veinticinco a treinta y seis. Esas once unidades de costo, más dos de conexión, forman una diferencia total de trece. Para una variación cualquiera, eleva la suma de la base y la variación al cuadrado, resta el cuadrado original y divide por la variación. Quedan dos veces la base y una copia de la variación. Cuando esta última tiende a cero, la pendiente instantánea del costo total es dos más dos veces la cantidad.",
          "Si una bonificación de doce por conexión se resta del costo, el término lineal neto pasa a ser menos diez por conexión. La pendiente se anula en cinco. Cerca de cuatro es negativa y cerca de seis es positiva. Puedes confirmar el resultado sin derivar, completando el cuadrado. El costo queda como el cuadrado de la diferencia respecto de cinco, menos veinticinco. Si seguridad exige operar entre seis y nueve, aquel mínimo queda fuera y se elige seis. Una condición del cálculo solo sirve cuando la decisión que propone respeta el dominio.",
        ] },
      ],
      summary: [
        "Dominio: intervalo operativo",
        "Candidatos: extremos y puntos críticos factibles",
        "Decisión: compara el costo en todos los candidatos",
      ],
    },
    layoutMode: "estandar",
    preguntaInicial: {
      prompt: "¿Por qué una solución que parece mejor que todas sus vecinas (óptimo local) puede seguir lejos del óptimo global, y cómo detectar defectos en un enunciado antes de modelar?",
      context: "En el ajuste de ancho de banda x in [2, 14] Gbps del laboratorio, la penalización de latencia sigue g(x) = -x^3 + 21x^2 - 120x + 400. Además, recibimos encargos con datos faltantes, mezcla de Mbps con GB/s o supuestos implícitos.",
    },
    intuicion: "La factibilidad separa lo posible de lo imposible según las restricciones y el dominio. Dentro de la región factible, un óptimo local solo vence a sus vecinos inmediatos, mientras el óptimo global vence a toda la región factible. Del mismo modo, auditar el enunciado evita modelar basura: revisa siempre datos completos, unidades homogéneas y supuestos explícitos.",
    notacion: {
      summary: "Formalizamos región factible, óptimo local vs. global y los tres chequeos de auditoría de enunciados.",
      formula: "Región factible: F = { x in D : g_i(x) <= 0, h_j(x) = 0 }\nÓptimo local:  f(x*) <= f(x) para todo x in F con ||x - x*|| <= eps\nÓptimo global: f(x**) <= f(x) para todo x in F",
      caption: "Factibilidad y optimalidad en un dominio D",
      translationRows: [
        { enunciado: "x = 1 fuera de [2, 14]", ecuacion: "x not in F", rol: "Infactible" },
        { enunciado: "x = 2 con g(2) = 236", ecuacion: "x in F, g(2) > g(4)", rol: "Factible subóptimo" },
        { enunciado: "x = 4 con g'(4) = 0, g''(4) > 0", ecuacion: "g(4) = 192", rol: "Óptimo local" },
        { enunciado: "x = 14 en borde del dominio", ecuacion: "g(14) = 92", rol: "Óptimo global" },
      ],
    },
    ejemploResuelto: {
      statement: "Evaluamos g(x) = -x^3 + 21x^2 - 120x + 400 en los puntos críticos y bordes de F = [2, 14]:",
      steps: [
        "Derivamos g'(x) = -3x^2 + 42x - 120 = -3(x - 4)(x - 10), luego hay puntos críticos en x = 4 y x = 10.",
        "Con g''(x) = -6x + 42: en x = 4, g''(4) = 18 > 0 (mínimo local con g(4) = 192); en x = 10, g''(10) = -18 < 0 (máximo local con g(10) = 300).",
        "En los bordes: g(2) = 236 y g(14) = -2744 + 4116 - 1680 + 400 = 92.",
      ],
      conclusion: "Aunque x = 4 es un mínimo local válido, el óptimo global sobre [2, 14] está en x* = 14 con g* = 92.",
    },
    visualizacion: {
      title: "Animación: recorrido de candidatos en [2, 14]",
      summary: "Compara paso a paso un punto infactible, uno subóptimo, un óptimo local y el óptimo global.",
      interactiveMountId: "opt-o1-3-anim",
    },
    practicaGuiada: {
      prompt: "Antes de pasar a los ejercicios, audita un encargo real buscando datos faltantes, unidades incompatibles y supuestos ocultos:",
      interactiveMountId: "opt-o1-3-prac",
      hint: "Verifica siempre unidades por fila, existencia de todos los parámetros y condiciones de borde como I_0.",
    },
    ejerciciosMountId: "opt-o1-3-ejercicios",
    resumen: [
      { title: "Factibilidad y optimalidad", text: "Todo punto fuera de F es infactible; dentro de F distinguimos subóptimos, óptimos locales y óptimos globales." },
      { title: "Auditoría del enunciado", text: "Antes de escribir código o resolver, audita enunciados incompletos, unidades incompatibles y supuestos ocultos." },
      { title: "Modelo completo", text: "Formular íntegramente conjuntos, variables, balance y objetivo antes de resolver asegura que el solver ataque el problema correcto." },
    ],
    cierre: "Completaste O1 · Formulación y factibilidad. Ya puedes formular modelos de un período y multiperíodo, auditar enunciados y distinguir factibilidad de optimalidad local/global.",
    nextLesson: { id: "opt-o2-1", label: "Continuar con O2-1 →" },
    mount(article) {
      PyBook.optTemplates.mountOptStepper(article.querySelector("#opt-o1-3-anim"), O13_ANIMATION);
      mountO13Guided(article.querySelector("#opt-o1-3-prac"));
      mountO13Exercises(article.querySelector("#opt-o1-3-ejercicios"));
    },
  };
})();
