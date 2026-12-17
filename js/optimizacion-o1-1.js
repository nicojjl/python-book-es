(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  const O11_ANIMATION = {
    id: "opt-o1-1-anim",
    title: "Paso del encargo a un modelo matemático verificable",
    kind: "compare",
    steps: [
      {
        say: "Fijamos datos conocidos y unidades antes de elegir variables.",
        items: [
          { label: "Decisión matemática", detail: "Separar parámetros fijos de las incógnitas y unificar unidades por fila.", active: true },
          { label: "Estado del modelo", detail: "c = (50, 40) pts/h; topes b = (100 kWh, 90 min, min 5 h)" },
          { label: "Por qué cambia el estado", detail: "Sin fijar parámetros y unidades primero, los coeficientes mezclarían horas con minutos." },
        ],
        textAlternative: "Paso 1: Se extraen los datos fijos del problema (50 y 40 puntos/h; 100 kWh y 90 min de límite; mínimo 5 h de FPGA) con sus unidades explícitas para evitar errores dimensionales en las ecuaciones posteriores.",
      },
      {
        say: "Definimos variables continuas y restringimos su dominio físico.",
        items: [
          { label: "Decisión matemática", detail: "Elegir x1 (h GPU) y x2 (h FPGA) con dominio x1 >= 0, x2 >= 0.", active: true },
          { label: "Estado del modelo", detail: "Variables activas: x1 >= 0 [h], x2 >= 0 [h]" },
          { label: "Por qué cambia el estado", detail: "Queda delimitado el cuadrante no negativo donde las horas tienen sentido físico." },
        ],
        textAlternative: "Paso 2: Se definen x1 como las horas semanales de GPU y x2 como las horas de FPGA, imponiendo x1 >= 0 y x2 >= 0 porque las horas de uso no pueden ser negativas.",
      },
      {
        say: "Traducimos topes y cuotas mínimas en desigualdades consistentes.",
        items: [
          { label: "Decisión matemática", detail: "Asignar <= a límites máximos (energía, calibración) y >= a cuotas mínimas (FPGA).", active: true },
          { label: "Estado del modelo", detail: "4x1 + 2x2 <= 100 [kWh]; 2x1 + 3x2 <= 90 [min]; x2 >= 5 [h]" },
          { label: "Por qué cambia el estado", detail: "Cada restricción recorta el cuadrante no negativo formando la región factible poliedral." },
        ],
        textAlternative: "Paso 3: Los topes máximos se expresan con menor o igual (4x1 + 2x2 <= 100 kWh y 2x1 + 3x2 <= 90 min) y el mínimo contractual con mayor o igual (x2 >= 5 h), reduciendo el espacio a la región factible.",
      },
      {
        say: "Cerramos el modelo con una función objetivo lineal en puntos.",
        items: [
          { label: "Decisión matemática", detail: "Maximizar la suma ponderada Z = 50x1 + 40x2 sobre la región factible.", active: true },
          { label: "Estado del modelo", detail: "max Z = 50x1 + 40x2 sujeto a las 3 restricciones y x1, x2 >= 0" },
          { label: "Por qué cambia el estado", detail: "Ahora es posible ordenar los planes factibles y seleccionar el óptimo (15, 20) con Z* = 1550." },
        ],
        textAlternative: "Paso 4: Se incorpora la función objetivo max Z = 50x1 + 40x2 [puntos], completando el modelo de programación lineal listo para resolverse.",
      },
    ],
  };

  function mountO11Guided(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-guided-check">
          <p><strong>Comprueba antes de seguir:</strong> Si un técnico solo dispone de <code>2 h</code> semanales y cada hora GPU exige <code>20 min</code> de revisión, ¿qué lado derecho corresponde si multiplicas por <code>20</code> en el lado izquierdo?</p>
          <div class="opt-guided-actions">
            <button type="button" class="code-btn" data-g-ans="units">20 x1 <= 2</button>
            <button type="button" class="code-btn" data-g-ans="ok">20 x1 <= 120</button>
            <button type="button" class="code-btn" data-g-ans="ineq">20 x1 >= 120</button>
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
          fb.textContent = "Correcto: 20 [min/h] · x1 [h] = 20·x1 [min], consistente con 2 h = 120 [min] y tope <=.";
          fb.dataset.state = "ok";
        } else if (k === "units") {
          fb.textContent = "Error de unidades: el lado izquierdo queda en minutos (20·x1) y el derecho en horas (2). Convierte 2 h a 120 min o usa (1/3)·x1 <= 2.";
          fb.dataset.state = "err";
        } else {
          fb.textContent = "Error de desigualdad: 'solo dispone de 2 h' impone un límite máximo (<=), no un mínimo (>=).";
          fb.dataset.state = "err";
        }
      });
    });
  }

  function mountO11Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 (Nivel inicial) · Unidades, dominio y sentido</h3>
            <p>Un respaldo automático tarda <strong>15 minutos por cada hora de GPU</strong> (<span data-opt-math>x_1</span>) y hay a lo más <strong>6 horas semanales</strong> de ventana de respaldo. ¿Qué formulación es correcta?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o11-ex1" value="units" /> <span data-opt-math>15 x_1 &lt;= 6</span>, con <span data-opt-math>x_1 &gt;= 0</span></label>
              <label><input type="radio" name="o11-ex1" value="ineq" /> <span data-opt-math>0,25 x_1 &gt;= 6</span>, con <span data-opt-math>x_1 &gt;= 0</span></label>
              <label><input type="radio" name="o11-ex1" value="domain" /> <span data-opt-math>0,25 x_1 &lt;= 6</span>, con <span data-opt-math>x_1 ∈ ℝ</span></label>
              <label><input type="radio" name="o11-ex1" value="ok" /> <span data-opt-math>0,25 x_1 &lt;= 6</span>, con <span data-opt-math>x_1 &gt;= 0</span></label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 (Nivel intermedio) · Traducción con datos heterogéneos</h3>
            <p>Se exige que el clúster ejecute <strong>al menos 12 horas combinadas</strong> entre GPU (<span data-opt-math>x_1</span>) y FPGA (<span data-opt-math>x_2</span>), y que las horas de GPU no superen el doble de las horas de FPGA. Selecciona el operador y la cota de cada regla:</p>
            <div class="opt-ex2-grid">
              <label>Cuota combinada: <span data-opt-math>x_1 + x_2</span>
                <select data-ex2-op1 aria-label="Operador cuota combinada">
                  <option value="">-- elegir --</option>
                  <option value="<=">≤ (menor o igual)</option>
                  <option value=">=">≥ (mayor o igual)</option>
                </select>
                <input type="number" data-ex2-rhs1 value="12" aria-label="Cota cuota combinada" /> horas
              </label>
              <label>Balance GPU/FPGA: <span data-opt-math>x_1 - 2 x_2</span>
                <select data-ex2-op2 aria-label="Operador balance GPU y FPGA">
                  <option value="">-- elegir --</option>
                  <option value="<=">≤ (menor o igual)</option>
                  <option value=">=">≥ (mayor o igual)</option>
                </select>
                <span data-opt-math>0</span>
              </label>
              <label>Dominio de ambas variables:
                <select data-ex2-dom aria-label="Dominio de variables">
                  <option value="">-- elegir --</option>
                  <option value="nonneg">Ambas variables son no negativas</option>
                  <option value="neg">Ambas variables son reales sin restricción de signo</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="3">
            <h3>Ejercicio 3 (Nivel avanzado) · Auditoría de un plan propuesto</h3>
            <p>Para el modelo principal (<span data-opt-math>4x_1 + 2x_2 &lt;= 100</span> kWh, <span data-opt-math>2x_1 + 3x_2 &lt;= 90</span> min, <span data-opt-math>x_2 &gt;= 5</span> h, <span data-opt-math>x_1, x_2 &gt;= 0</span>, <span data-opt-math>Z = 50x_1 + 40x_2</span>), ingresa un plan factible <span data-opt-math>(x_1, x_2)</span> que alcance el óptimo <span data-opt-math>Z* = 1550</span>:</p>
            <div class="opt-ex3-inputs">
              <label><span data-opt-math>x_1</span> (h GPU): <input type="number" step="0.5" data-ex3-x1 value="15" /></label>
              <label><span data-opt-math>x_2</span> (h FPGA): <input type="number" step="0.5" data-ex3-x2 value="20" /></label>
            </div>
            <button type="button" class="code-btn" data-check-ex3>Evaluar plan</button>
            <p class="opt-feedback" data-fb-ex3 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o11-ex1"]:checked')?.value;
      if (!val) {
        fb1.textContent = "Selecciona una alternativa antes de verificar.";
        fb1.dataset.state = "err";
      } else if (val === "ok") {
        fb1.textContent = "Correcto: 15 min = 0,25 h mantiene ambos lados en horas (<= 6 h) y x1 >= 0 respeta el dominio físico.";
        fb1.dataset.state = "ok";
      } else if (val === "units") {
        fb1.textContent = "Error de unidades: 15 x1 está en minutos y 6 está en horas. Convierte 15 min a 0,25 h o 6 h a 360 min.";
        fb1.dataset.state = "err";
      } else if (val === "ineq") {
        fb1.textContent = "Error de desigualdad: 'a lo más 6 horas' es un límite superior (<=), no >=.";
        fb1.dataset.state = "err";
      } else {
        fb1.textContent = "Error de dominio: x1 mide horas de cómputo semanales, por lo que no puede tomar valores negativos (x1 >= 0).";
        fb1.dataset.state = "err";
      }
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const op1 = root.querySelector("[data-ex2-op1]")?.value;
      const rhs1 = Number(root.querySelector("[data-ex2-rhs1]")?.value);
      const op2 = root.querySelector("[data-ex2-op2]")?.value;
      const dom = root.querySelector("[data-ex2-dom]")?.value;
      if (!op1 || !op2 || !dom) {
        fb2.textContent = "Completa las tres selecciones para validar el modelo.";
        fb2.dataset.state = "err";
        return;
      }
      if (dom !== "nonneg") {
        fb2.textContent = "Error de dominio: las horas de GPU y FPGA deben ser no negativas (x1 >= 0, x2 >= 0).";
        fb2.dataset.state = "err";
        return;
      }
      if (rhs1 === 720) {
        fb2.textContent = "Error de unidades: ingresaste 720 minutos en una restricción escrita en horas (x1 + x2). Usa 12 horas.";
        fb2.dataset.state = "err";
        return;
      }
      if (op1 !== ">=" || op2 !== "<=" || rhs1 !== 12) {
        fb2.textContent = "Error de desigualdad o cota: 'al menos 12 h' requiere x1 + x2 >= 12 y 'no superen el doble' requiere x1 <= 2 x2 (es decir, x1 - 2 x2 <= 0).";
        fb2.dataset.state = "err";
        return;
      }
      fb2.textContent = "Correcto: ambas desigualdades, las unidades en horas y el dominio no negativo son consistentes.";
      fb2.dataset.state = "ok";
    });

    const fb3 = root.querySelector("[data-fb-ex3]");
    root.querySelector("[data-check-ex3]")?.addEventListener("click", () => {
      const x1 = Number(root.querySelector("[data-ex3-x1]")?.value);
      const x2 = Number(root.querySelector("[data-ex3-x2]")?.value);
      if (!Number.isFinite(x1) || !Number.isFinite(x2)) {
        fb3.textContent = "Ingresa valores numéricos válidos para x1 y x2.";
        fb3.dataset.state = "err";
        return;
      }
      if (x1 < 0 || x2 < 0) {
        fb3.textContent = "Error de dominio: x1 y x2 deben cumplir x1 >= 0 y x2 >= 0.";
        fb3.dataset.state = "err";
        return;
      }
      const kwh = 4 * x1 + 2 * x2;
      const cal = 2 * x1 + 3 * x2;
      if (kwh > 100 + 1e-9) {
        fb3.textContent = `Error de desigualdad (energía): 4(${x1}) + 2(${x2}) = ${kwh} kWh supera el tope de 100 kWh.`;
        fb3.dataset.state = "err";
        return;
      }
      if (cal > 90 + 1e-9) {
        fb3.textContent = `Error de desigualdad (calibración): 2(${x1}) + 3(${x2}) = ${cal} min supera los 90 min disponibles.`;
        fb3.dataset.state = "err";
        return;
      }
      if (x2 < 5 - 1e-9) {
        fb3.textContent = `Error de desigualdad (cuota FPGA): x2 = ${x2} h incumple el mínimo exigido de 5 h.`;
        fb3.dataset.state = "err";
        return;
      }
      const z = 50 * x1 + 40 * x2;
      if (Math.abs(z - 1550) < 1e-6) {
        fb3.textContent = `Óptimo verificado: (${x1}, ${x2}) cumple energía (${kwh}/100 kWh), calibración (${cal}/90 min), cuota FPGA (${x2} >= 5 h) y logra Z* = ${z}.`;
        fb3.dataset.state = "ok";
      } else {
        fb3.textContent = `Plan factible con Z = ${z} puntos, pero subóptimo respecto a Z* = 1550 (alcanzado en x1 = 15, x2 = 20).`;
        fb3.dataset.state = "err";
      }
    });
  }

  PyBook.optLessonSpecs["opt-o1-1"] = {
    introduccion: {
      lead: "Para transformar un encargo en un modelo, identifica primero qué puede decidir el equipo y cómo comprobará que su elección es admisible.",
      sections: [
        { title: "Del encargo a las decisiones", paragraphs: [
          "Alguien te dice que necesita aprovechar mejor los recursos de un taller. Esa frase describe una intención, pero todavía deja abierta la decisión. Podría querer fabricar más equipos, reducir el consumo o maximizar la utilidad. Cada objetivo puede recomendar una mezcla distinta. Antes de escribir símbolos, pregunta qué puede elegir el taller, qué condiciones debe respetar y cómo se compararán planes que cumplan esas condiciones. En la actividad de esta clase tendrás que hacer esa traducción para dos clases de trabajo. El método que aprendas también funciona cuando cambian los productos y los recursos.",
          "Empieza por las cantidades sobre las que tienes control. Si puedes escoger cuántas unidades producir de cada tipo, representa ambas cantidades con variables. Una variable necesita un significado que alguien pueda leer al final sin consultar el código. «Cantidad de unidades del tipo uno durante el turno» es una definición operativa. Una cantidad negativa carece de interpretación en esta situación. Si repartes horas de uso, puedes considerar cantidades fraccionarias. Si cuentas equipos completos, la integridad forma parte del dominio y cambia el tipo de modelo. Esa decisión debe salir del enunciado o de un supuesto explícito.",
        ] },
        { title: "Reglas, unidades y conjunto factible", paragraphs: [
          "Ahora separa los parámetros. La energía que consume una unidad, el tiempo de calibración y el recurso disponible vienen de los datos. Que un parámetro tenga una letra en la fórmula no lo convierte en una decisión. Si producir una unidad usa cuatro kilovatios hora, producir diez usa cuarenta. Si el segundo producto usa dos por unidad, multiplica su cantidad por dos y suma ambos consumos. El resultado queda medido en energía. Antes de comparar con el presupuesto, comprueba que el presupuesto se mida también en energía y que se refiera al mismo turno.",
          "El sentido de una desigualdad depende de la política real. «Hasta cien» permite usar todo el recurso o dejar una parte sin utilizar. «Al menos cinco» acepta exactamente cinco y también valores mayores. «Exactamente» requiere que coincidan los dos lados. Puedes comprobar la traducción probando valores pequeños contra la frase original. Si una regla escrita como máximo acepta una cantidad superior al límite, la desigualdad quedó al revés. Si una regla escrita como mínimo rechaza la cantidad solicitada exactamente, probablemente usaste una desigualdad estricta cuando el borde debía estar permitido.",
        ] },
        { title: "Cómo se construye el objetivo", paragraphs: [
          "Una vez reunidas las restricciones, aparece el conjunto factible. Cada punto de ese conjunto representa un plan que cumple simultáneamente las reglas. Que un plan use bien la energía todavía no asegura que respete los minutos de calibración o la cuota de trabajo de un producto. Comprueba todas las restricciones antes de calcular el objetivo. Por ejemplo, si la sustitución da cien de energía disponible y noventa minutos de calibración disponibles, ambas capacidades se agotan. Eso explica qué limitaciones son activas. Una cota con margen, en cambio, informa cuánto recurso sobra en el plan.",
          "Para construir el objetivo, imagina que ya tienes dos planes válidos y alguien te pide elegir uno. Si la meta es maximizar la utilidad, multiplica la cantidad de cada producto por su aporte por unidad y suma. Si el encargo fuera reducir consumo, necesitarías medir consumo en el objetivo aunque los límites de capacidad se mantuvieran. El objetivo asigna un valor a cada plan factible. Escribir correctamente la función requiere comprobar unidades, signos y si buscas un máximo o mínimo. A continuación podrás examinar el planteamiento y comparar la fórmula con las reglas que la motivan.",
          "Cuando llegues al ejercicio, prueba tres controles. Primero, explica cada símbolo en una frase. Segundo, sustituye un candidato que sepas que incumple alguna regla y comprueba que tu modelo lo rechace. Tercero, toma un candidato válido, recalcula sus consumos y el objetivo, y explica lo que esos números significan para el taller. Incluso si todavía no sabes resolver un problema con muchas variables, estas comprobaciones te ayudan a distinguir si la dificultad está en formular el encargo o en encontrar la mejor solución. Ese hábito será útil cuando uses gráficos, tablas de simplex o un solucionador.",
        ] },
      ],
      summary: [
        "Decisiones: cantidades que puedes asignar",
        "Datos: capacidades, tarifas y consumos",
        "Control: verifica unidades y sentido de cada límite",
      ],
    },
    layoutMode: "modelamiento",
    preguntaInicial: {
      prompt: "¿Cuántas horas semanales conviene asignar a nodos GPU (x1) y a nodos FPGA (x2) en un clúster de laboratorio para maximizar el puntaje de cómputo sin exceder la energía ni el tiempo de calibración?",
      context: "Dispones de 100 kWh semanales (GPU consume 4 kWh/h y FPGA 2 kWh/h), 90 minutos de calibración técnica (GPU exige 2 min/h y FPGA 3 min/h) y un contrato de telemetría que obliga a operar al menos 5 horas de FPGA. Cada hora GPU aporta 50 puntos y cada hora FPGA aporta 40 puntos.",
    },
    notacion: {
      summary: "Separamos primero los parámetros fijos, luego las variables continuas no negativas, después las restricciones con unidades homogéneas y finalmente la función objetivo.",
      formula: "max Z = 50 x1 + 40 x2\ns.a.  4 x1 + 2 x2 <= 100   [kWh]\n      2 x1 + 3 x2 <= 90    [min]\n      x2 >= 5              [h]\n      x1 >= 0,  x2 >= 0    [h]",
      caption: "Modelo lineal completo — Clúster GPU/FPGA",
      translationRows: [
        { enunciado: "Horas semanales en GPU y FPGA", ecuacion: "x1 >= 0, x2 >= 0", rol: "Variables de decisión y dominio" },
        { enunciado: "Tope eléctrico de 100 kWh/sem", ecuacion: "4 x1 + 2 x2 <= 100", rol: "Restricción energética [kWh]" },
        { enunciado: "Tope de calibración de 90 min/sem", ecuacion: "2 x1 + 3 x2 <= 90", rol: "Restricción de calibración [min]" },
        { enunciado: "Contrato mínimo de telemetría", ecuacion: "x2 >= 5", rol: "Restricción de cuota mínima [h]" },
        { enunciado: "Puntaje semanal ponderado", ecuacion: "max Z = 50 x1 + 40 x2", rol: "Función objetivo [puntos]" },
      ],
    },
    ejemploResuelto: {
      statement: "Al intersectar las dos restricciones de capacidad activa (4x1 + 2x2 = 100 y 2x1 + 3x2 = 90) y evaluar los vértices factibles obtenemos el plan óptimo:",
      steps: [
        "Simplificando 4x1 + 2x2 = 100 resulta x2 = 50 - 2x1. Al sustituir en 2x1 + 3(50 - 2x1) = 90 se obtiene 150 - 4x1 = 90, luego x1 = 15 h y x2 = 20 h.",
        "Chequeo de unidades en (15, 20): energía = (4 kWh/h)(15 h) + (2 kWh/h)(20 h) = 100 kWh <= 100 kWh; calibración = (2 min/h)(15 h) + (3 min/h)(20 h) = 90 min <= 90 min; cuota = 20 h >= 5 h.",
        "Comparación de vértices: Z(0, 5) = 200; Z(0, 30) = 1200; Z(22.5, 5) = 1325; Z(15, 20) = 50(15) + 40(20) = 1550.",
      ],
      conclusion: "El plan óptimo asigna 15 h a GPU y 20 h a FPGA, logrando Z* = 1550 puntos.",
    },
    visualizacion: {
      title: "Animación: del enunciado al modelo",
      summary: "Recorre paso a paso cómo cada frase del encargo se traduce en parámetros, dominio, desigualdades y objetivo.",
      interactiveMountId: "opt-o1-1-anim",
    },
    intuicion: "Un modelo falla antes de resolverse cuando mezcla parámetros con variables, omite el dominio físico (x >= 0) o suma magnitudes con unidades incompatibles (horas con minutos). Verificar las dimensiones de cada fila garantiza que el solver resuelva el problema real y no un artefacto algebraico.",
    practicaGuiada: {
      prompt: "Antes de pasar a los ejercicios autónomos, valida cómo evitar el error más común al convertir minutos y horas:",
      interactiveMountId: "opt-o1-1-prac",
      hint: "Multiplica la unidad de la variable [h] por la unidad del coeficiente [min/h]: el resultado [min] debe coincidir con la unidad del lado derecho.",
    },
    ejerciciosMountId: "opt-o1-1-ejercicios",
    resumen: [
      { title: "Parámetros y variables de decisión", text: "Todo modelo parte identificando parámetros fijos (datos) y variables de decisión con su dominio físico." },
      { title: "Consistencia dimensional y sentido", text: "Cada restricción exige consistencia dimensional entre lado izquierdo y derecho, además del sentido correcto (<= para topes, >= para mínimos)." },
      { title: "Validación y prevención de errores", text: "Comprobar una solución candidata contra todas las restricciones y unidades previene errores silenciosos." },
    ],
    cierre: "Cierre: ya cuentas con un protocolo verificable para pasar de un encargo verbal a un modelo matemático consistente. En la siguiente clase distinguirás cuándo basta encontrar una solución factible (CSP) y cuándo optimizar un objetivo (COP).",
    nextLesson: { id: "opt-o1-2", label: "Continuar con O1-2: CSP vs. COP →" },
    mount(article) {
      PyBook.optTemplates.mountOptStepper(article.querySelector("#opt-o1-1-anim"), O11_ANIMATION);
      mountO11Guided(article.querySelector("#opt-o1-1-prac"));
      mountO11Exercises(article.querySelector("#opt-o1-1-ejercicios"));
    },
  };
})();
