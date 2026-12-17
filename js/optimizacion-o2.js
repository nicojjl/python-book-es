(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  PyBook.optLessonSpecs = PyBook.optLessonSpecs || {};

  // Clip polygon against half-plane a*x + b*y <= c (or >= c)
  function clipHalfPlane(poly, a, b, op, c) {
    const sign = op === ">=" ? -1 : 1;
    const A = a * sign;
    const B = b * sign;
    const C = c * sign;
    const inside = (p) => A * p.x + B * p.y <= C + 1e-9;
    const intersect = (p1, p2) => {
      const d1 = A * p1.x + B * p1.y - C;
      const d2 = A * p2.x + B * p2.y - C;
      const denom = d1 - d2;
      if (Math.abs(denom) < 1e-12) return p1;
      const t = d1 / denom;
      return { x: p1.x + t * (p2.x - p1.x), y: p1.y + t * (p2.y - p1.y) };
    };
    const out = [];
    for (let i = 0; i < poly.length; i += 1) {
      const curr = poly[i];
      const prev = poly[(i + poly.length - 1) % poly.length];
      const currIn = inside(curr);
      const prevIn = inside(prev);
      if (currIn) {
        if (!prevIn) out.push(intersect(prev, curr));
        out.push(curr);
      } else if (prevIn) {
        out.push(intersect(prev, curr));
      }
    }
    return out;
  }

  function dedupeVertices(pts) {
    const res = [];
    for (const p of pts) {
      if (!res.some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 1e-6)) {
        res.push({ x: Math.round(p.x * 100) / 100, y: Math.round(p.y * 100) / 100 });
      }
    }
    return res;
  }

  function mountInteractiveLPGraph(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    const state = {
      c1: 60,
      c2: 50,
      zLevel: 400,
      constraints: [
        { id: "r1", label: "Energía", a: 2, b: 1, op: "<=", rhs: 16, active: true },
        { id: "r2", label: "Refrigeración", a: 1, b: 2, op: "<=", rhs: 14, active: true },
        { id: "r3", label: "Tope CPU (redundante)", a: 1, b: 0, op: "<=", rhs: 10, active: true },
      ],
    };

    const W = 440;
    const H = 340;
    const PAD = 38;
    const MAX_XY = 14;
    const toX = (x) => PAD + (x / MAX_XY) * (W - 2 * PAD);
    const toY = (y) => H - PAD - (y / MAX_XY) * (H - 2 * PAD);

    function renderGraph() {
      let poly = [
        { x: 0, y: 0 },
        { x: MAX_XY, y: 0 },
        { x: MAX_XY, y: MAX_XY },
        { x: 0, y: MAX_XY },
      ];
      for (const con of state.constraints) {
        if (!con.active) continue;
        poly = clipHalfPlane(poly, con.a, con.b, con.op, con.rhs);
      }
      const verts = dedupeVertices(poly);
      const interiorVerts = verts.filter((v) => v.x < MAX_XY - 0.05 && v.y < MAX_XY - 0.05);
      let best = null;
      for (const v of verts) {
        const z = state.c1 * v.x + state.c2 * v.y;
        if (!best || z > best.z) best = { ...v, z };
      }

      const gridLines = [];
      for (let g = 0; g <= MAX_XY; g += 2) {
        gridLines.push(
          `<line x1="${toX(g)}" y1="${toY(0)}" x2="${toX(g)}" y2="${toY(MAX_XY)}" stroke="currentColor" stroke-opacity="0.12" />`,
          `<line x1="${toX(0)}" y1="${toY(g)}" x2="${toX(MAX_XY)}" y2="${toY(g)}" stroke="currentColor" stroke-opacity="0.12" />`,
          `<text x="${toX(g)}" y="${toY(0) + 16}" font-size="10" text-anchor="middle" fill="currentColor">${g}</text>`,
          `<text x="${toX(0) - 10}" y="${toY(g) + 3}" font-size="10" text-anchor="end" fill="currentColor">${g}</text>`
        );
      }

      const polyStr = verts.map((p) => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(" ");

      const lineEls = state.constraints
        .filter((c) => c.active)
        .map((c, idx) => {
          const colors = ["#2563eb", "#059669", "#d97706", "#9333ea", "#dc2626"];
          const color = colors[idx % colors.length];
          let pA;
          let pB;
          if (Math.abs(c.b) > 1e-9) {
            pA = { x: 0, y: c.rhs / c.b };
            pB = { x: MAX_XY, y: (c.rhs - c.a * MAX_XY) / c.b };
          } else {
            const xVal = c.rhs / (c.a || 1);
            pA = { x: xVal, y: 0 };
            pB = { x: xVal, y: MAX_XY };
          }
          return `<line x1="${toX(pA.x)}" y1="${toY(pA.y)}" x2="${toX(pB.x)}" y2="${toY(pB.y)}" stroke="${color}" stroke-width="2" />`;
        });

      // Objective level line: c1*x + c2*y = zLevel
      const zY0 = state.c2 ? state.zLevel / state.c2 : 0;
      const zYMax = state.c2 ? (state.zLevel - state.c1 * MAX_XY) / state.c2 : 0;
      const levelLine = `<line x1="${toX(0)}" y1="${toY(zY0)}" x2="${toX(MAX_XY)}" y2="${toY(zYMax)}" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4" />`;

      const vertDots = interiorVerts.map((v) => {
        const zVal = Math.round((state.c1 * v.x + state.c2 * v.y) * 10) / 10;
        const isBest = best && Math.abs(v.x - best.x) < 1e-4 && Math.abs(v.y - best.y) < 1e-4;
        return `<circle cx="${toX(v.x)}" cy="${toY(v.y)}" r="${isBest ? 6 : 4}" fill="${isBest ? "#dc2626" : "#1d4ed8"}" />
          <text x="${toX(v.x) + 7}" y="${toY(v.y) - 6}" font-size="10" font-weight="${isBest ? "700" : "500"}" fill="currentColor">(${v.x},${v.y}) Z=${zVal}</text>`;
      });

      const constraintsListHtml = state.constraints.map(
        (c, i) => html`
          <label class="opt-graph-con-item">
            <input type="checkbox" data-toggle-con="${i}" ${raw(c.active ? "checked" : "")} />
            <span><strong>${c.label}:</strong> <code>${c.a}x1 + ${c.b}x2 ${c.op} ${c.rhs}</code></span>
          </label>
        `
      );

      let statusHtml = "";
      if (!verts.length) {
        statusHtml = "<strong>Región factible vacía (infactible):</strong> las restricciones activas no comparten ningún punto.";
      } else if (best) {
        const activeList = state.constraints
          .filter((c) => c.active)
          .map((c) => {
            const lhs = c.a * best.x + c.b * best.y;
            const slack = Math.round((c.rhs - lhs) * 100) / 100;
            return `${c.label}: ${Math.abs(slack) < 1e-4 ? "activa (holgura = 0)" : `holgura = ${slack}`}`;
          })
          .join(" · ");
        statusHtml = `Óptimo en la ventana: <strong>(${best.x}, ${best.y})</strong> con <strong>Z = ${Math.round(best.z * 10) / 10}</strong>. ${activeList}`;
      }

      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-interactive-lp">
            <div class="opt-lp-svg-wrap">
              <svg viewBox="0 0 ${W} ${H}" class="opt-lp-svg" role="img" aria-label="Plano de programación lineal con región factible, restricciones y recta de nivel del objetivo">
                <defs>
                  <clipPath id="opt-lp-clip">
                    <rect x="${PAD}" y="${PAD}" width="${W - 2 * PAD}" height="${H - 2 * PAD}" />
                  </clipPath>
                </defs>
                ${raw(gridLines.join(""))}
                <line x1="${toX(0)}" y1="${toY(0)}" x2="${toX(MAX_XY)}" y2="${toY(0)}" stroke="currentColor" stroke-width="1.5" />
                <line x1="${toX(0)}" y1="${toY(0)}" x2="${toX(0)}" y2="${toY(MAX_XY)}" stroke="currentColor" stroke-width="1.5" />
                <g clip-path="url(#opt-lp-clip)">
                  ${verts.length ? raw(`<polygon points="${polyStr}" fill="#2563eb" fill-opacity="0.22" stroke="#1d4ed8" stroke-width="1.5" />`) : ""}
                  ${raw(lineEls.join(""))}
                  ${raw(levelLine)}
                </g>
                ${raw(vertDots.join(""))}
                <text x="${W - PAD}" y="${H - 6}" font-size="11" text-anchor="end" fill="currentColor">x1 (inferencia)</text>
                <text x="${PAD + 4}" y="${PAD - 10}" font-size="11" fill="currentColor">x2 (entrenamiento)</text>
              </svg>
            </div>
            <div class="opt-lp-controls">
              <label class="opt-lp-slider">
                <span>Recta de nivel <code>Z = ${state.c1}x1 + ${state.c2}x2 = ${state.zLevel}</code>:</span>
                <input type="range" min="0" max="900" step="20" value="${state.zLevel}" data-z-slider />
              </label>
              <div class="opt-lp-con-list">${constraintsListHtml}</div>
              <form class="opt-lp-add-form" data-add-con-form>
                <strong>Agregar restricción:</strong>
                <div class="opt-lp-add-row">
                  <input type="number" step="1" value="1" data-add-a aria-label="Coeficiente x1" /> <code>x1 +</code>
                  <input type="number" step="1" value="1" data-add-b aria-label="Coeficiente x2" /> <code>x2</code>
                  <select data-add-op aria-label="Operador">
                    <option value="<=">&lt;=</option>
                    <option value=">=">&gt;=</option>
                  </select>
                  <input type="number" step="1" value="9" data-add-rhs aria-label="Lado derecho" />
                  <button type="submit" class="code-btn">Agregar</button>
                </div>
              </form>
              <p class="opt-lp-status" aria-live="polite">${raw(statusHtml)}</p>
            </div>
          </div>
        `
      );

      root.querySelector("[data-z-slider]")?.addEventListener("input", (e) => {
        state.zLevel = Number(e.target.value);
        renderGraph();
      });
      root.querySelectorAll("[data-toggle-con]").forEach((cb) => {
        cb.addEventListener("change", (e) => {
          const idx = Number(e.target.dataset.toggleCon);
          if (state.constraints[idx]) {
            state.constraints[idx].active = e.target.checked;
            renderGraph();
          }
        });
      });
      root.querySelector("[data-add-con-form]")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const a = Number(root.querySelector("[data-add-a]")?.value);
        const b = Number(root.querySelector("[data-add-b]")?.value);
        const op = root.querySelector("[data-add-op]")?.value || "<=";
        const rhs = Number(root.querySelector("[data-add-rhs]")?.value);
        if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(rhs)) return;
        state.constraints.push({
          id: `custom-${state.constraints.length + 1}`,
          label: `Extra ${state.constraints.length - 2}`,
          a,
          b,
          op,
          rhs,
          active: true,
        });
        renderGraph();
      });
    }

    renderGraph();
  }

  const O21_ANIMATION = {
    id: "opt-o2-1-anim",
    title: "Construcción geométrica del óptimo único",
    eyebrow: "Animación paso a paso",
    kind: "compare",
    steps: [
      {
        say: "Graficamos cada recta frontera y conservamos el semiplano que cumple <=.",
        items: [
          { label: "Decisión matemática", detail: "Trazar 2x1 + x2 = 16 (pasa por (8,0) y (0,16)) y probar (0,0): 0 <= 16.", active: true },
          { label: "Estado geométrico", detail: "El origen cumple, así que retenemos el semiplano hacia (0,0)." },
          { label: "Por qué cambia el estado", detail: "Recortamos el primer cuadrante x1, x2 >= 0 a un triángulo inicial." },
        ],
        textAlternative: "Paso 1: Se grafica 2x1 + x2 = 16 y se evalúa el punto de prueba (0,0). Como 0 <= 16 es verdadero, la región factible queda debajo de la recta.",
      },
      {
        say: "Intersectamos la segunda restricción y verificamos si la tercera recorta algo.",
        items: [
          { label: "Decisión matemática", detail: "Intersectar x1 + 2x2 <= 14 y comprobar x1 <= 10 sobre la región.", active: true },
          { label: "Estado geométrico", detail: "Vértices: (0,0), (8,0), (6,4) y (0,7). La recta x1 <= 10 nunca toca la región." },
          { label: "Por qué cambia el estado", detail: "x1 <= 10 es redundante: eliminarla deja exactamente el mismo polígono factible." },
        ],
        textAlternative: "Paso 2: Al intersectar 2x1 + x2 = 16 con x1 + 2x2 = 14 nace el vértice (6, 4). La restricción x1 <= 10 resulta redundante porque x1 ya está acotado por 8.",
      },
      {
        say: "Desplazamos la recta de nivel 60x1 + 50x2 = Z en dirección del gradiente (60, 50).",
        items: [
          { label: "Decisión matemática", detail: "Mover la recta de nivel hasta el último punto de contacto con el polígono.", active: true },
          { label: "Estado geométrico", detail: "Z(0,7)=350, Z(8,0)=480, Z(6,4)=560 -> óptimo único en (6, 4)." },
          { label: "Por qué cambia el estado", detail: "En (6, 4) las restricciones R1 y R2 son activas (holgura = 0), mientras R3 tiene holgura 4." },
        ],
        textAlternative: "Paso 3: Al empujar la recta de nivel 60x1 + 50x2 = Z hasta el límite superior de la región factible, el último vértice tocado es (6, 4) con Z* = 560, donde R1 y R2 están activas y R3 tiene holgura 4.",
      },
    ],
  };

  function mountO21Guided(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-guided-check">
          <p><strong>Comprueba antes de seguir:</strong> En el óptimo <code>(6, 4)</code>, la restricción <code>x1 &lt;= 10</code> da <code>6 &lt;= 10</code>. ¿Cómo se clasifica?</p>
          <div class="opt-guided-actions">
            <button type="button" class="code-btn" data-g-ans="act">Activa (holgura 0)</button>
            <button type="button" class="code-btn" data-g-ans="ok">Con holgura (s = 4) y redundante</button>
            <button type="button" class="code-btn" data-g-ans="inf">Infactible</button>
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
          fb.textContent = "Correcto: en (6, 4) sobran 10 - 6 = 4 unidades (holgura), y quitar x1 <= 10 no altera el polígono factible (redundante).";
          fb.dataset.state = "ok";
        } else {
          fb.textContent = "Revisa: 6 < 10 es estricto, luego la holgura es 10 - 6 = 4 > 0 (no es activa ni infactible).";
          fb.dataset.state = "err";
        }
      });
    });
  }

  function mountO21Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Calcular intersección de fronteras</h3>
            <p>¿Cuál es el vértice donde se intersectan <code>2x1 + x2 = 16</code> y <code>x1 + 2x2 = 14</code>?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o21-ex1" value="ok" /> (6, 4)</label>
              <label><input type="radio" name="o21-ex1" value="swap" /> (4, 6)</label>
              <label><input type="radio" name="o21-ex1" value="b" /> (8, 0)</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · Activa vs. holgura vs. redundante</h3>
            <p>En el vértice óptimo <code>(6, 4)</code> del modelo <code>2x1 + x2 &lt;= 16</code>, <code>x1 + 2x2 &lt;= 14</code>, <code>x1 &lt;= 10</code>, clasifica:</p>
            <div class="opt-ex2-grid">
              <label>Restricción <code>2x1 + x2 &lt;= 16</code>:
                <select data-ex2-r1 aria-label="Estado de R1">
                  <option value="">-- elegir --</option>
                  <option value="act">Activa (holgura = 0)</option>
                  <option value="hol">Con holgura &gt; 0</option>
                </select>
              </label>
              <label>Restricción <code>x1 &lt;= 10</code>:
                <select data-ex2-r3 aria-label="Estado de R3">
                  <option value="">-- elegir --</option>
                  <option value="act">Activa</option>
                  <option value="red">Con holgura y redundante</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="3">
            <h3>Ejercicio 3 · Evaluar nueva recta de nivel en el gráfico</h3>
            <p>Si el objetivo cambia a <code>max Z = 20 x1 + 50 x2</code> sobre la misma región factible (vértices <code>(0,0)</code>, <code>(8,0)</code>, <code>(6,4)</code>, <code>(0,7)</code>), ¿qué vértice maximiza ahora <code>Z</code> y cuál es <code>Z*</code>?</p>
            <div class="opt-ex3-inputs">
              <label><code>x1*</code>: <input type="number" data-ex3-x1 value="0" /></label>
              <label><code>x2*</code>: <input type="number" data-ex3-x2 value="7" /></label>
              <label><code>Z*</code>: <input type="number" data-ex3-z value="350" /></label>
            </div>
            <button type="button" class="code-btn" data-check-ex3>Verificar óptimo</button>
            <p class="opt-feedback" data-fb-ex3 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o21-ex1"]:checked')?.value;
      if (val === "ok") {
        fb1.textContent = "Correcto: 2(6) + 4 = 16 y 6 + 2(4) = 14.";
        fb1.dataset.state = "ok";
      } else {
        fb1.textContent = "Revisa sustituyendo en ambas rectas: en (4, 6), 2(4)+6=14 != 16.";
        fb1.dataset.state = "err";
      }
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const r1 = root.querySelector("[data-ex2-r1]")?.value;
      const r3 = root.querySelector("[data-ex2-r3]")?.value;
      if (r1 === "act" && r3 === "red") {
        fb2.textContent = "Correcto: 2(6)+4 = 16 es activa (holgura 0) y x1 <= 10 es redundante con holgura 4.";
        fb2.dataset.state = "ok";
      } else {
        fb2.textContent = "Evalúa cada lado izquierdo en (6, 4) y compara con su cota.";
        fb2.dataset.state = "err";
      }
    });

    const fb3 = root.querySelector("[data-fb-ex3]");
    root.querySelector("[data-check-ex3]")?.addEventListener("click", () => {
      const x1 = Number(root.querySelector("[data-ex3-x1]")?.value);
      const x2 = Number(root.querySelector("[data-ex3-x2]")?.value);
      const z = Number(root.querySelector("[data-ex3-z]")?.value);
      if (x1 === 0 && x2 === 7 && z === 350) {
        fb3.textContent = "Exacto: Z(0,7) = 350 > Z(6,4) = 320 > Z(8,0) = 160. El nuevo óptimo salta a (0, 7).";
        fb3.dataset.state = "ok";
      } else {
        fb3.textContent = "Evalúa Z = 20x1 + 50x2 en (0,7), (6,4) y (8,0) para comparar.";
        fb3.dataset.state = "err";
      }
    });
  }

  PyBook.optLessonSpecs["opt-o2-1"] = {
    guidedProof: {
      title: "Por qué basta evaluar vértices en un polígono acotado",
      claim: "En un polígono factible no vacío y acotado, algún vértice alcanza el máximo de un objetivo lineal.",
      gaps: [
        "Escribe un punto factible como combinación convexa de vértices. ¿Qué condiciones cumplen los pesos?",
        "Expresa el objetivo de ese punto usando linealidad.",
        "Acota el promedio por el mayor valor entre los vértices.",
      ],
      solution: [
        "Triangular el polígono permite ubicar el punto en un triángulo de vértices de la región. Sus pesos baricéntricos son no negativos y suman uno. En una arista basta una mezcla de dos extremos.",
        "Si x es la mezcla de los vértices, su objetivo es la misma mezcla ponderada de los objetivos en esos vértices.",
        "Un promedio no supera su mayor término. Un vértice de valor máximo existe porque la lista es finita y el vértice mismo es factible.",
      ],
      challenge: "Demuestra o refuta: todo punto óptimo de un polígono acotado es un vértice.",
      answer: "Refuta. Maximizando x₁+x₂ sobre el triángulo no negativo con x₁+x₂≤4, los extremos (4,0) y (0,4) valen cuatro. Su punto medio (2,2) también es óptimo y no es un vértice.",
    },
    advancedNote: {
      id: "dualidad",
      title: "Dualidad y sensibilidad",
      paragraphs: [
        "Considera el ejemplo con ⟦Z=4x_1+3x_2⟧, ⟦2x_1+x_2≤8⟧ y ⟦x_1+x_2≤5⟧. Si multiplicas las dos cotas por precios no negativos ⟦u,v⟧ y las sumas, obtienes una cota superior de Z cuando sus coeficientes dominan 4 y 3. El dual minimiza ⟦8u+5v⟧ con ⟦2u+v≥4⟧ y ⟦u+v≥3⟧.",
        "Los dos productos se fabrican en cantidades positivas en ⟦(3,2)⟧. Igualar los dos lados del dual da ⟦u=1⟧ y ⟦v=2⟧. El plan vale 18 y la cota también vale 18, así que ambos certifican el óptimo. Las holguras complementarias exigen que una fila con holgura positiva tenga precio cero y que un producto positivo tenga su desigualdad dual activa.",
        "Si solo cambias la primera disponibilidad en Δ, el cruce queda ⟦(3+Δ,2-Δ)⟧. La base se conserva para ⟦-3≤Δ≤2⟧ y el valor cambia en Δ. Si solo modificas la segunda disponibilidad, el cruce queda ⟦(3-Δ,2+2Δ)⟧. El rango es de −1 a 3 y el valor cambia en dos veces Δ. En un extremo puede aparecer degeneración. Los rangos son individuales; para cambios simultáneos debes comprobar ambas coordenadas.",
        "SciPy minimiza el negativo del objetivo. Por eso el marginal de la primera fila aparece como −1 y el de la segunda como −2. Al invertir el signo recuperas los precios del máximo original. Compara esta idea con el costo marginal de una sede en O12-1.",
      ],
      code: "from scipy.optimize import linprog\n\nres = linprog([-4, -3], A_ub=[[2, 1], [1, 1]], b_ub=[8, 5], method='highs')\nassert res.success\nprint(-res.fun)\nprint(-res.ineqlin.marginals)",
      prompt: "Aumenta la primera capacidad en tres. ¿Sigue valiendo uno su precio sombra para todo el cambio?",
      answer: "No. El rango termina al aumentar en dos. Con capacidad once se obtiene (5,0) y Z=20. La tercera unidad no mejora el objetivo.",
    },
    lessonPilot: {"motivation": "Enlace compartido: dos flujos generan 4 y 3 unidades de valor por Mbps. ¿Qué mezcla conviene dentro de dos límites de capacidad?", "error": "El modelo no obliga a consumir cada recurso; una igualdad impuesta sin justificación descartaría planes factibles.", "recap": ["Escribe las dos fronteras", "Selecciona el lado factible con un punto de prueba", "Comprueba cada intersección en todas las cotas", "Evalúa Z en los vértices", "Interpreta las holguras del ganador"], "ticket": [["¿Cuál es el cruce de las dos fronteras?", "(3,2)."], ["¿Qué consumo debe calcularse antes de aceptar (4,1)?", "2(4)+1=9, superior a 8."], ["¿Cuál es la holgura de la segunda fila en (4,0)?", "Una unidad."]]},
    introduccion: {
      lead: "Cada disponibilidad recorta el conjunto de planes. Las rectas de nivel permiten ver en qué vértice la ganancia llega más lejos.",
      sections: [
        { title: "Consumos y restricciones", paragraphs: [
          "Si una máquina puede atender hasta ocho trabajos y otra hasta diez, cada capacidad corta las opciones posibles. Halla los puntos donde dos límites se vuelven exactos al mismo tiempo y sustituye esos puntos en las demás restricciones. Así descartas intersecciones que quedan fuera de la región antes de comparar la función objetivo.",
          "Un taller vende dos productos con aportes de sesenta y cincuenta por unidad. La energía disponible es dieciséis y la refrigeración, catorce. Cada producto consume ambos recursos a ritmos distintos. Vamos a encontrar un plan continuo que maximice el aporte.",
          "Llama ⟦x_1⟧ y ⟦x_2⟧ a las cantidades. El primero necesita dos unidades de energía y una de refrigeración; el segundo, una de energía y dos de refrigeración. Cada fila debe sumar el consumo del mismo recurso en ambos productos.",
          "Salen las restricciones ⟦2x_1+x_2≤16⟧ y ⟦x_1+2x_2≤14⟧. El símbolo de menor o igual sale de que podemos dejar capacidad sin usar. Agrega no negatividad y trata cada igualdad asociada como una frontera.",
        ] },
        { title: "Los vértices del polígono", paragraphs: [
          "Los cortes sobre el eje horizontal están en ocho y catorce. El primero restringe más, así que el vértice sobre ese eje es ⟦(8,0)⟧. En el eje vertical los cortes están en dieciséis y siete. Conserva ⟦(0,7)⟧.",
          "En el cruce de las dos fronteras, usa ⟦x_2=16-2x_1⟧ en la segunda. Obtienes ⟦32-3x_1=14⟧, es decir seis para el primer producto y cuatro para el segundo. Sustituye y comprueba que los dos consumos coinciden con las capacidades.",
          "La función objetivo sale de sumar los aportes por producto: ⟦Z=60x_1+50x_2⟧. Evalúa origen, vértices sobre los ejes y cruce: cero, cuatrocientos ochenta, trescientos cincuenta y quinientos sesenta. El mejor es el cruce.",
          "Si trazas rectas de nivel con distintos valores de Z, son paralelas. Moverlas hacia aportes mayores hasta el último contacto con la región reproduce la comparación de vértices. En un polígono acotado, una función lineal alcanza algún óptimo en un vértice.",
        ] },
        { title: "Rectas de nivel y ganancia", paragraphs: [
          "Si agregas ⟦x_1≤10⟧, no cambia el polígono porque la primera restricción y la no negatividad ya implican ⟦x_1≤8⟧. En cambio, un tope de cinco corta el cruce y crea vértices nuevos. Recalcula las intersecciones antes de evaluar el objetivo.",
          "Imagina que surge un pedido mínimo de tres unidades del segundo producto. Conserva el consumo y cambia solo el dominio. Dibuja una recta horizontal a la altura de tres. Te quedas arriba de esa línea porque fabricar cuatro satisface el pedido y fabricar dos no. En el borde del pedido, sustituye tres en la restricción energética y resuelve para el primer producto. La energía que queda es trece, suficiente para seis unidades y media. Haz lo mismo con refrigeración. Quedan ocho unidades de ese recurso, suficientes para ocho productos del primer tipo. De las dos cotas manda seis y media. Eso te da un vértice nuevo, que aparece por el cruce con la energía.",
          "Calcula su aporte como sesenta por seis y media, más cincuenta por tres. Obtienes quinientos cuarenta, inferior al aporte de quinientos sesenta en el cruce original. Ese plan original fabrica cuatro del segundo y cumple el mínimo, así que sigue siendo óptimo. Si el pedido mínimo sube a cinco, el cruce original queda fuera. Con cinco del segundo, refrigeración deja cuatro para el primero, mientras que energía deja cinco unidades y media. Queda el plan de cuatro y cinco, con aporte cuatrocientos noventa. Al subir todavía más en el borde de refrigeración, cada unidad adicional del segundo obliga a quitar dos del primero, perdiendo ciento veinte para ganar cincuenta. Ese intercambio explica por qué conviene detenerse justo en el nuevo mínimo.",
        ] },
      ],
      summary: [
        "Capacidades: energía 16 y refrigeración 14",
        "Vértice común: ⟦(6,4)⟧",
        "Ganancia máxima: ⟦Z=560⟧",
      ],
    },
    layoutMode: "grafico",
    preguntaInicial: {
      prompt: "¿Cómo encontramos gráficamente el plan óptimo de servidores de inferencia (x1) y entrenamiento (x2) y qué nos dice la holgura de cada restricción?",
      context: "En nuestro centro de datos queremos maximizar Z = 60 x1 + 50 x2 sujeto a energía (2x1 + x2 <= 16), refrigeración (x1 + 2x2 <= 14), un tope auxiliar de CPU (x1 <= 10) y x1, x2 >= 0.",
    },
    visualizacion: {
      title: "Gráfico interactivo: agrega restricciones y mueve la recta de nivel",
      summary: "Activa/desactiva restricciones, agrega nuevas desigualdades y desliza Z para ver en vivo cómo cambia la región factible y el óptimo.",
      interactiveMountId: "opt-o2-1-graph",
    },
    intuicion: "Cada desigualdad lineal parte el plano en dos semiplanos; intersectarlos forma un polígono convexo llamado región factible. El óptimo siempre toca al menos un vértice cuando movemos la recta de nivel en la dirección del gradiente (60, 50). Si una restricción se cumple con igualdad en el óptimo se llama activa; si sobra margen tiene holgura; y si quitarla no cambia el polígono, es redundante.",
    notacion: {
      summary: "Modelo lineal de 2 variables con restricciones activas, con holgura y redundante:",
      formula: "max Z = 60 x1 + 50 x2\ns.a.  2 x1 +   x2 <= 16   (R1: energía)\n        x1 + 2 x2 <= 14   (R2: refrigeración)\n        x1        <= 10   (R3: tope CPU, redundante)\n      x1 >= 0, x2 >= 0",
      caption: "PL en 2D — Centro de datos",
    },
    ejemploResuelto: {
      statement: "Calculamos todos los vértices del polígono factible y evaluamos Z = 60x1 + 50x2:",
      steps: [
        "Vértices: (0, 0) -> Z = 0; (0, 7) -> Z = 350; (8, 0) -> Z = 480; intersección de R1 y R2 en (6, 4) -> Z = 60(6) + 50(4) = 560.",
        "Chequeo de holguras en (6, 4): s1 = 16 - (12 + 4) = 0 (activa); s2 = 14 - (6 + 8) = 0 (activa); s3 = 10 - 6 = 4 (con holgura y redundante).",
      ],
      conclusion: "El óptimo único es (6, 4) con Z* = 560.",
    },
    practicaGuiada: {
      prompt: "Antes de pasar a los ejercicios, clasifica la restricción x1 <= 10 en el óptimo (6, 4):",
      interactiveMountId: "opt-o2-1-prac",
      hint: "Calcula la holgura 10 - x1 y pregúntate si esa recta toca el polígono factible.",
    },
    ejerciciosMountId: "opt-o2-1-ejercicios",
    resumen: [
      { title: "Vértices y región factible", text: "La intersección de semiplanos lineales forma un poliedro convexo cuyos vértices concentran los candidatos óptimos." },
      { title: "Holgura y redundancia", text: "Una restricción es activa si su holgura es 0 en el óptimo; es redundante si al eliminarla la región factible no cambia." },
    ],
    cierre: "Ya sabes graficar semiplanos, calcular vértices y leer holguras. En O2-2 veremos qué ocurre cuando hay múltiples óptimos, infactibilidad o un objetivo no acotado.",
    nextLesson: { id: "opt-o2-2", label: "Continuar con O2-2: Casos especiales en PL →" },
    mount(article) {
      mountInteractiveLPGraph(article.querySelector("#opt-o2-1-graph"));
      mountO21Guided(article.querySelector("#opt-o2-1-prac"));
      mountO21Exercises(article.querySelector("#opt-o2-1-ejercicios"));
    },
  };

  function mountO22RegimeExplorer(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    const regimes = {
      unico: {
        title: "Óptimo único",
        desc: "La recta de nivel Z = 60x1 + 50x2 toca un solo vértice (6, 4) con Z* = 560.",
        poly: "38,302 255,302 201,215 38,150",
        line: "x1='140' y1='60' x2='280' y2='285'",
      },
      multiples: {
        title: "Múltiples óptimos (arista óptima)",
        desc: "Z = 40x1 + 20x2 es paralela a 2x1 + x2 = 16: todo el segmento entre (6, 4) y (8, 0) logra Z* = 320.",
        poly: "38,302 255,302 201,215 38,150",
        line: "x1='165' y1='157' x2='265' y2='318'",
      },
      infactible: {
        title: "Infactible (región vacía)",
        desc: "Al exigir x1 + x2 >= 16 junto a 2x1 + x2 <= 16 y x1 + 2x2 <= 14, los semiplanos se separan y F = vacio.",
        poly: "",
        line: "x1='90' y1='60' x2='320' y2='290'",
      },
      noacotado: {
        title: "Objetivo no acotado (Z -> +inf)",
        desc: "Con x1 - x2 <= 4 y x2 >= 1 (x1, x2 >= 0), la dirección (1, 1) permanece siempre factible y hace crecer Z = 3x1 + 2x2 sin límite.",
        poly: "38,280 140,280 360,60 38,60",
        line: "x1='180' y1='60' x2='360' y2='300'",
      },
    };
    let active = "multiples";

    function draw() {
      const r = regimes[active];
      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-regime-box">
            <div class="opt-guided-actions">
              ${Object.keys(regimes).map(
                (k) => html`<button type="button" class="code-btn ${k === active ? "opt-primary-btn" : ""}" data-reg="${k}">${regimes[k].title}</button>`
              )}
            </div>
            <svg viewBox="0 0 400 320" class="opt-lp-svg" role="img" aria-label="${r.title}">
              <line x1="38" y1="302" x2="380" y2="302" stroke="currentColor" stroke-width="1.5" />
              <line x1="38" y1="302" x2="38" y2="25" stroke="currentColor" stroke-width="1.5" />
              ${r.poly ? raw(`<polygon points="${r.poly}" fill="#2563eb" fill-opacity="0.22" stroke="#1d4ed8" stroke-width="2" />`) : ""}
              <line ${raw(r.line)} stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4" />
            </svg>
            <p class="opt-lp-status" aria-live="polite"><strong>${r.title}:</strong> ${r.desc}</p>
          </div>
        `
      );
      root.querySelectorAll("[data-reg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          active = btn.dataset.reg;
          draw();
        });
      });
    }
    draw();
  }

  const O22_ANIMATION = {
    id: "opt-o2-2-anim",
    title: "Diagnóstico de los 4 regímenes geométricos",
    eyebrow: "Animación paso a paso",
    kind: "compare",
    steps: [
      {
        say: "Óptimo único: la recta de nivel corta un único vértice.",
        items: [
          { label: "Decisión matemática", detail: "Comparar la pendiente de Z con las aristas del polígono.", active: true },
          { label: "Estado geométrico", detail: "Pendiente estrictamente intermedia -> 1 solo vértice óptimo (6, 4)." },
          { label: "Por qué cambia el estado", detail: "Cualquier otro vértice tiene un Z estrictamente menor." },
        ],
        textAlternative: "Paso 1: Cuando la pendiente de la función objetivo no coincide con ninguna restricción activa, el óptimo es único.",
      },
      {
        say: "Múltiples óptimos: la recta de nivel es paralela a una restricción activa.",
        items: [
          { label: "Decisión matemática", detail: "Verificar c = (40, 20) = 20 · (2, 1), paralelo a 2x1 + x2 <= 16.", active: true },
          { label: "Estado geométrico", detail: "Z(6, 4) = Z(8, 0) = 320; toda la arista entre ambos es óptima." },
          { label: "Por qué cambia el estado", detail: "Existen infinitas soluciones óptimas en combinación convexa." },
        ],
        textAlternative: "Paso 2: Si el gradiente del objetivo es proporcional al de una restricción activa en el borde óptimo, toda la arista es óptima.",
      },
      {
        say: "Infactibilidad y no acotación: dos fallas estructurales opuestas.",
        items: [
          { label: "Decisión matemática", detail: "Distinguir F = vacio (infactible) de F abierto en dirección creciente de Z (no acotado).", active: true },
          { label: "Estado geométrico", detail: "Sin puntos factibles no existe solución; sin cota en la dirección de mejora Z -> +inf." },
          { label: "Por qué cambia el estado", detail: "Ambas situaciones revelan errores de formulación que deben corregirse." },
        ],
        textAlternative: "Paso 3: Infactibilidad significa región factible vacía; objetivo no acotado significa que podemos mejorar Z indefinidamente sin salir de F.",
      },
    ],
  };

  function mountO22Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Detectar múltiples óptimos</h3>
            <p>Sobre <code>2x1 + x2 &lt;= 16</code> y <code>x1 + 2x2 &lt;= 14</code> (<code>x1, x2 &gt;= 0</code>), si queremos <code>max Z = 40 x1 + 20 x2</code>, ¿por qué hay infinitos óptimos?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o22-ex1" value="ok" /> Porque (40, 20) es paralelo a (2, 1) y la arista entre (6, 4) y (8, 0) alcanza Z* = 320</label>
              <label><input type="radio" name="o22-ex1" value="no" /> Porque la región factible es no acotada</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>

          <section class="opt-ex-card" data-ex="2">
            <h3>Ejercicio 2 · Diagnosticar infactibilidad vs. no acotación</h3>
            <div class="opt-ex2-grid">
              <label><code>max Z = 3x1 + 2x2</code> con <code>x1 - x2 &lt;= 4, x2 &gt;= 1, x1, x2 &gt;= 0</code>:
                <select data-ex2-a aria-label="Caso A">
                  <option value="">-- elegir --</option>
                  <option value="unb">Objetivo no acotado</option>
                  <option value="inf">Infactible</option>
                </select>
              </label>
              <label><code>2x1 + x2 &lt;= 16, x1 + 2x2 &lt;= 14, x1 + x2 &gt;= 16</code>:
                <select data-ex2-b aria-label="Caso B">
                  <option value="">-- elegir --</option>
                  <option value="unb">Objetivo no acotado</option>
                  <option value="inf">Infactible</option>
                </select>
              </label>
            </div>
            <button type="button" class="code-btn" data-check-ex2>Verificar Ejercicio 2</button>
            <p class="opt-feedback" data-fb-ex2 aria-live="polite"></p>
          </section>
        </div>
      `
    );

    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o22-ex1"]:checked')?.value;
      fb1.textContent = val === "ok"
        ? "Correcto: todo punto de la arista entre (6, 4) y (8, 0) da Z = 320."
        : "No es no acotada: es un polígono cerrado, pero la recta de nivel coincide con la arista activa.";
      fb1.dataset.state = val === "ok" ? "ok" : "err";
    });

    const fb2 = root.querySelector("[data-fb-ex2]");
    root.querySelector("[data-check-ex2]")?.addEventListener("click", () => {
      const a = root.querySelector("[data-ex2-a]")?.value;
      const b = root.querySelector("[data-ex2-b]")?.value;
      if (a === "unb" && b === "inf") {
        fb2.textContent = "Correcto: el primero crece sin cota en dirección (1,1); el segundo tiene intersección vacía.";
        fb2.dataset.state = "ok";
      } else {
        fb2.textContent = "Verifica si existe algún punto factible en B y si Z puede crecer indefinidamente en A.";
        fb2.dataset.state = "err";
      }
    });
  }

  PyBook.optLessonSpecs["opt-o2-2"] = {
    lessonPilot: {"motivation": "En una red de emergencia, dos combinaciones de tráfico alcanzan el mismo rendimiento. ¿Cuándo es válido cualquier reparto entre ellas?", "error": "Tener dos puntos factibles con mismo objetivo no basta para declarar óptimos múltiples; ese valor tiene que ser el mejor.", "recap": ["Distingue región y objetivo", "Comprueba factibilidad antes de optimizar", "Ubica el último nivel objetivo", "Si coinciden nivel y arista, hay empate", "Una cota mal orientada cambia el problema"], "ticket": [["¿Puede una región no acotada tener mínimo finito?", "Sí, si el costo está acotado inferiormente y se alcanza."], ["¿Podemos conservar x_1+x_2<=6 y exigir x_1+x_2>=7?", "No, ambas cotas son incompatibles."], ["¿El origen es óptimo en max Z=2x_1+x_2 del ejemplo?", "No. (4,2) da 10."]]},
    introduccion: {
      lead: "La forma de la región y la dirección del objetivo determinan si hay una única solución, varias o ninguna que pueda llamarse óptima.",
      sections: [
        { title: "Una misma región, distintos objetivos", paragraphs: [
          "Si el objetivo es constante a lo largo de una arista que toca la última recta de nivel factible, los dos extremos y todo punto intermedio tienen el mismo valor. En cambio, si las restricciones se contradicen, no queda ningún punto que puedas evaluar. Dibujar las fronteras te permite distinguir esas situaciones a partir de lo que ves.",
          "Un equipo recibe solicitudes de dos tipos. La capacidad permite resolver como máximo cuatro en total. Ambos tipos cuentan como una solicitud completada, así que una primera meta es maximizar el número total. Usa el mismo dibujo para estudiar cuatro diagnósticos diferentes.",
          "Llama ⟦x_1,x_2⟧ a las cantidades no negativas, tratadas como continuas para analizar el gráfico. La capacidad es ⟦x_1+x_2≤4⟧. Si quisieras contar expedientes indivisibles en una aplicación real, tendrías que añadir el requisito entero.",
          "Traza la frontera con cortes en cuatro sobre ambos ejes. El origen cumple, de manera que conservas un triángulo cuyos vértices son origen, ⟦(4,0)⟧ y ⟦(0,4)⟧. Todos los puntos interiores representan capacidad sobrante.",
        ] },
        { title: "Aristas y esquinas óptimas", paragraphs: [
          "Maximiza ⟦Z=x_1+x_2⟧. La propia restricción dice que el valor no puede superar cuatro. Ambos extremos de la arista lo alcanzan y cualquier mezcla sobre esa arista mantiene la suma. Tenemos infinitos óptimos en el modelo continuo.",
          "Si las solicitudes del primero valen el doble, usa ⟦Z=2x_1+x_2⟧. Los tres vértices dan cero, ocho y cuatro. En la arista, sustituir ⟦x_2=4-x_1⟧ deja ⟦Z=4+x_1⟧. El valor crece hasta el extremo horizontal, que ahora es óptimo único.",
          "Si añades una obligación de resolver al menos cinco, ninguna decisión satisface ambas reglas. El sistema queda infactible: requerir que la misma suma sea menor o igual a cuatro y mayor o igual a cinco es contradictorio.",
          "Si eliminas el tope, el origen vuelve a ser factible. Al elegir ⟦(t,0)⟧ para cualquier ⟦t≥0⟧, el objetivo crece sin límite. El diagnóstico de no acotación exige mostrar tanto una sucesión de soluciones factibles como una mejora indefinida.",
        ] },
        { title: "Modelos inviables y no acotados", paragraphs: [
          "Practica con ⟦x_1+x_2≤4⟧ y la meta de minimizar esa suma. La misma recta de nivel sigue paralela a la arista, pero el único óptimo es el origen. Por eso debes comprobar cuál frontera toca el objetivo en la dirección correcta.",
          "También puedes diagnosticar un pedido imposible sin dibujar. Si se exigen tres solicitudes de cada tipo, al sumar los dos mínimos obtienes que la cantidad total debe ser al menos seis. A la vez, el límite exige como máximo cuatro. Ningún par de números satisface ambas afirmaciones. Haz explícita esa contradicción antes de intentar maximizar. Si el mínimo es dos de cada tipo, toda la capacidad queda comprometida. La suma de ambos mínimos coincide con el tope y cualquier aumento de una de las cantidades obligaría a romper otra condición. La región se reduce a un único punto.",
          "Considera ahora una capacidad de cuatro con los mismos dos tipos y un nuevo requisito de calidad. Al menos la mitad de lo atendido debe ser del primero. Habla de la mitad del total efectivamente completado, así que duplica la cantidad del primero y compárala con la suma de las dos. Al restar una copia del primero a ambos lados, queda que el primero debe ser al menos tan grande como el segundo. Sobre el segmento óptimo del caso original, los extremos permitidos son dos de cada tipo y cuatro del primero con cero del segundo. Si las cantidades cuentan casos completos, también cabe tres y uno. Una política de desempate podría privilegiar a la cola del segundo tipo y escoger dos y dos. La puntuación sigue siendo cuatro porque el objetivo cuenta ambos tipos del mismo modo.",
        ] },
      ],
      summary: [
        "Arista óptima: empate en el último nivel",
        "Reglas incompatibles: región vacía",
        "Mejora ilimitada: falta un óptimo finito",
      ],
    },
    layoutMode: "grafico",
    preguntaInicial: {
      prompt: "¿Qué ocurre geométricamente cuando un modelo PL no tiene un único vértice óptimo?",
      context: "Exploramos los 4 regímenes posibles en 2D sobre variantes del centro de datos: óptimo único, múltiples óptimos en una arista, región vacía (infactible) y objetivo no acotado.",
    },
    visualizacion: {
      title: "Explorador de los 4 regímenes geométricos",
      summary: "Alterna entre los 4 casos para comparar región factible y recta de nivel.",
      interactiveMountId: "opt-o2-2-graph",
    },
    intuicion: "Un PL puede fallar por exceso de restricciones (infactibilidad) o por falta de cotas en la dirección de mejora (no acotación). Y cuando está bien acotado, si la recta de nivel es paralela a una arista activa, toda la arista es óptima.",
    notacion: {
      summary: "Criterios geométricos de los 4 casos:",
      formula: "1) Óptimo único: 1 vértice maximiza Z\n2) Múltiples óptimos: grad(Z) // grad(R_activa) -> arista completa óptima\n3) Infactible: F = vacio\n4) Objetivo no acotado: existe dirección d con x0 + t d in F y grad(Z)·d > 0",
      caption: "Clasificación geométrica de soluciones en PL",
    },
    ejemploResuelto: {
      statement: "Con c = (40, 20) sobre 2x1 + x2 <= 16 y x1 + 2x2 <= 14:",
      steps: [
        "Z(6, 4) = 40(6) + 20(4) = 320; Z(8, 0) = 40(8) + 20(0) = 320.",
        "El punto medio (7, 2) también es factible y cumple Z(7, 2) = 280 + 40 = 320.",
      ],
      conclusion: "Cualquier combinación convexa lambda(6,4) + (1-lambda)(8,0) con lambda in [0,1] es óptima.",
    },
    practicaGuiada: {
      prompt: "Usa el selector superior para comparar cómo cambia el polígono y la recta roja en los 4 casos.",
      interactiveMountId: "opt-o2-2-anim",
      hint: "Fíjate en si la región azul está vacía, cerrada o abierta.",
    },
    ejerciciosMountId: "opt-o2-2-ejercicios",
    resumen: [
      { title: "Óptimos alternativos", text: "Múltiples óptimos ocurren cuando la recta de nivel coincide con la pendiente de una arista óptima." },
      { title: "Infactibilidad y no acotación", text: "Infactibilidad (F = vacío) y objetivo no acotado (Z -> +inf) indican errores en las restricciones." },
    ],
    cierre: "Queda una distinción clave: ¿una región factible no acotada implica siempre un objetivo no acotado? Lo comprobaremos en O2-3.",
    nextLesson: { id: "opt-o2-3", label: "Continuar con O2-3: Región no acotada con óptimo finito →" },
    mount(article) {
      mountO22RegimeExplorer(article.querySelector("#opt-o2-2-graph"));
      PyBook.optTemplates.mountOptStepper(article.querySelector("#opt-o2-2-anim"), O22_ANIMATION);
      mountO22Exercises(article.querySelector("#opt-o2-2-ejercicios"));
    },
  };

  function mountO23UnboundedFiniteGraph(root) {
    if (!root) return;
    const { html, raw } = PyBook._ctx;
    let objMode = "min";

    function draw() {
      const W = 420;
      const H = 320;
      const PAD = 38;
      const M = 14;
      const toX = (x) => PAD + (x / M) * (W - 2 * PAD);
      const toY = (y) => H - PAD - (y / M) * (H - 2 * PAD);

      // Unbounded region x1+x2 >= 6, x1+3x2 >= 12, x1,x2 >= 0 clipped to [0,14]^2
      let poly = [
        { x: 0, y: 0 },
        { x: M, y: 0 },
        { x: M, y: M },
        { x: 0, y: M },
      ];
      poly = clipHalfPlane(poly, 1, 1, ">=", 6);
      poly = clipHalfPlane(poly, 1, 3, ">=", 12);
      const polyStr = poly.map((p) => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(" ");

      const lineZ = objMode === "min"
        ? `x1="${toX(8)}" y1="${toY(0)}" x2="${toX(0)}" y2="${toY(4.8)}"`
        : `x1="${toX(14)}" y1="${toY(2)}" x2="${toX(3)}" y2="${toY(8.6)}"`;

      PyBook.setSafeHtml(
        root,
        html`
          <div class="opt-regime-box">
            <div class="opt-guided-actions">
              <button type="button" class="code-btn ${objMode === "min" ? "opt-primary-btn" : ""}" data-obj="min">min Z = 30x1 + 50x2 (Óptimo finito)</button>
              <button type="button" class="code-btn ${objMode === "max" ? "opt-primary-btn" : ""}" data-obj="max">max Z = 30x1 + 50x2 (Objetivo no acotado)</button>
            </div>
            <svg viewBox="0 0 ${W} ${H}" class="opt-lp-svg" role="img" aria-label="Región factible no acotada con mínimo finito">
              <line x1="${toX(0)}" y1="${toY(0)}" x2="${toX(M)}" y2="${toY(0)}" stroke="currentColor" stroke-width="1.5" />
              <line x1="${toX(0)}" y1="${toY(0)}" x2="${toX(0)}" y2="${toY(M)}" stroke="currentColor" stroke-width="1.5" />
              <polygon points="${polyStr}" fill="#059669" fill-opacity="0.2" stroke="#059669" stroke-width="1.5" />
              <line x1="${toX(0)}" y1="${toY(6)}" x2="${toX(6)}" y2="${toY(0)}" stroke="#2563eb" stroke-width="2" />
              <line x1="${toX(0)}" y1="${toY(4)}" x2="${toX(12)}" y2="${toY(0)}" stroke="#7c3aed" stroke-width="2" />
              <line ${raw(lineZ)} stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4" />
              <circle cx="${toX(3)}" cy="${toY(3)}" r="5" fill="#dc2626" />
              <text x="${toX(3) + 8}" y="${toY(3) - 6}" font-size="11" font-weight="700" fill="currentColor">(3, 3) Z=240</text>
              <circle cx="${toX(0)}" cy="${toY(6)}" r="4" fill="#1d4ed8" />
              <text x="${toX(0) + 6}" y="${toY(6) - 6}" font-size="10" fill="currentColor">(0, 6) Z=300</text>
              <circle cx="${toX(12)}" cy="${toY(0)}" r="4" fill="#1d4ed8" />
              <text x="${toX(12) - 24}" y="${toY(0) - 8}" font-size="10" fill="currentColor">(12, 0) Z=360</text>
            </svg>
            <p class="opt-lp-status" aria-live="polite">
              ${objMode === "min"
                ? "Aunque la región factible es no acotada hacia arriba y la derecha, minimizar Z = 30x1 + 50x2 empuja la recta hacia el origen y alcanza un mínimo FINITO en (3, 3) con Z* = 240."
                : "Sobre la MISMA región no acotada, maximizar Z = 30x1 + 50x2 empuja la recta hacia (+inf, +inf) y vuelve el objetivo NO ACOTADO."}
            </p>
          </div>
        `
      );
      root.querySelectorAll("[data-obj]").forEach((btn) => {
        btn.addEventListener("click", () => {
          objMode = btn.dataset.obj;
          draw();
        });
      });
    }
    draw();
  }

  function mountO23Exercises(root) {
    if (!root) return;
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(
      root,
      html`
        <div class="opt-ex-stack">
          <section class="opt-ex-card" data-ex="1">
            <h3>Ejercicio 1 · Distinguir región no acotada de objetivo no acotado</h3>
            <p>Para <code>min Z = 30 x1 + 50 x2</code> sujeto a <code>x1 + x2 &gt;= 6</code>, <code>x1 + 3 x2 &gt;= 12</code>, <code>x1, x2 &gt;= 0</code>, ¿cuál afirmación es verdadera?</p>
            <div class="opt-ex-options">
              <label><input type="radio" name="o23-ex1" value="bad" /> Como la región es no acotada, el problema no tiene solución óptima finita</label>
              <label><input type="radio" name="o23-ex1" value="ok" /> La región es no acotada, pero el mínimo es finito y ocurre en (3, 3) con Z* = 240</label>
            </div>
            <button type="button" class="code-btn" data-check-ex1>Verificar Ejercicio 1</button>
            <p class="opt-feedback" data-fb-ex1 aria-live="polite"></p>
          </section>
        </div>
      `
    );
    const fb1 = root.querySelector("[data-fb-ex1]");
    root.querySelector("[data-check-ex1]")?.addEventListener("click", () => {
      const val = root.querySelector('input[name="o23-ex1"]:checked')?.value;
      fb1.textContent = val === "ok"
        ? "Correcto: región no acotada no implica objetivo no acotado; depende de hacia dónde apunta el gradiente."
        : "Cuidado: al minimizar con costos positivos (30, 50), alejarse al infinito solo empeora Z.";
      fb1.dataset.state = val === "ok" ? "ok" : "err";
    });
  }

  PyBook.optLessonSpecs["opt-o2-3"] = {
    lessonPilot: {"motivation": "Dos enlaces deben entregar al menos 5 Mbps en conjunto. Sin tope de capacidad en el modelo, ¿puede certificarse el plan más barato?", "error": "La región es no acotada. Para decidir sobre el óptimo hay que observar si el objetivo mejora al recorrer una dirección factible.", "recap": ["Escribe la cobertura como cota inferior", "Separa el costo mínimo por unidad", "Prueba una cota para todos los planes", "Exhibe un punto que la alcance", "Verifica el sentido si cambias a maximización"], "ticket": [["¿Qué vale el mínimo si la demanda sube a seis?", "18 en (0,6)."], ["¿Maximizar el mismo objetivo tiene óptimo?", "No. Aumentar x_2 conserva factibilidad y mejora sin límite."], ["¿Qué fila recibe linprog para la cobertura?", "-x_1-x_2<=-5."]]},
    introduccion: {
      lead: "Una región que se extiende indefinidamente puede tener costo mínimo. Busca el borde que satisface los requisitos con el menor gasto.",
      sections: [
        { title: "Requisitos mínimos y tarifas", paragraphs: [
          "Piensa en una exigencia de producción mínima sin cota superior. Es posible producir indefinidamente. Si cada unidad aumenta el costo y tu objetivo es minimizarlo, producir más de lo necesario puede empeorar la decisión. Repite el razonamiento si el objetivo fuera maximizar ingresos y pregunta si existe una dirección en la que puedes aumentar el valor sin límites.",
          "Un servicio debe cubrir requisitos mínimos con dos recursos intercambiables. El primero cuesta treinta por unidad y el segundo cincuenta. Se puede adquirir más de lo mínimo, así que la región se extiende, pero debemos averiguar si existe un costo menor alcanzable.",
          "Sean ⟦x_1,x_2⟧ cantidades no negativas. El primer requisito cuenta ambas por igual y exige seis unidades. El segundo cuenta una vez la primera y tres veces la segunda, con un mínimo de doce.",
          "Escribe ⟦x_1+x_2≥6⟧ y ⟦x_1+3x_2≥12⟧. El origen viola ambas. Conserva el lado de cada frontera que mira hacia cantidades mayores. Incrementar simultáneamente las cantidades mantiene la factibilidad una vez que partiste de un punto factible.",
        ] },
        { title: "El borde donde cuesta menos", paragraphs: [
          "Calcula los vértices del borde inferior. Sobre el eje horizontal debes llegar a doce; sobre el vertical debes llegar a seis. En el cruce, resta las igualdades: ⟦2x_2=6⟧. Quedan tres unidades de cada recurso.",
          "Evalúa ⟦Z=30x_1+50x_2⟧ en ⟦(12,0)⟧, ⟦(0,6)⟧ y ⟦(3,3)⟧. Obtienes trescientos sesenta, trescientos y doscientos cuarenta. Reducir un recurso hasta alcanzar un borde nunca aumenta el costo, porque ambas tarifas son positivas.",
          "También puedes certificar el mínimo directamente. Multiplica el primer requisito por veinte y el segundo por diez. Al sumarlos recuperas exactamente los coeficientes del objetivo, treinta y cincuenta. El lado derecho da ⟦20·6+10·12=240⟧ para todo plan factible.",
          "La misma región con objetivo de maximizar el costo sería no acotada: parte de ⟦(12,0)⟧ y sigue aumentando el primer recurso. Las dos restricciones continúan cumpliéndose y el objetivo crece treinta por cada unidad adicional.",
        ] },
        { title: "Certificados y cambios de tarifa", paragraphs: [
          "Cambia la tarifa del segundo recurso a noventa. El plan del cruce y el del eje horizontal cuestan ambos trescientos sesenta. Como el objetivo es treinta veces el segundo requisito, el segmento factible que agota ese requisito ahora contiene óptimos alternativos.",
          "Para comprobar qué significa un precio marginal, modifica los requisitos sin cambiar las tarifas. Sube de seis a siete el primero y deja en doce el segundo. Resta ambas igualdades para calcular el cruce. El segundo recurso queda en dos unidades y media y el primero en cuatro y media. Su costo es ciento treinta y cinco más ciento veinticinco, que suman doscientos sesenta. La diferencia de veinte coincide exactamente con el multiplicador de la primera fila. Ese número aparece porque la combinación de ambos requisitos sigue reproduciendo la función de costo. Como el nuevo plan satisface las igualdades y alcanza la cota, certifica el resultado completo.",
          "Lleva ahora el primer requisito a trece. Cumplirlo con trece unidades del primer recurso cuesta trescientos noventa y también cubre el segundo requisito. Si intentas que ambos límites sean igualdades, al restar las ecuaciones resulta una cantidad negativa del segundo recurso. El cruce ya no es factible. Puedes obtener una nueva cota multiplicando solo la primera fila por treinta. Cada unidad del primer recurso tiene exactamente ese costo y cada unidad del segundo cuesta más. Todo plan cuesta por lo menos treinta veces trece, que es lo que alcanza el candidato. Desde ese punto, un aumento pequeño del primer requisito cuesta treinta por unidad adicional. El precio marginal cambió porque cambió la condición que determina lo óptimo. Anota expresamente qué límites están activos cada vez que compares escenarios de demanda.",
        ] },
      ],
      summary: [
        "Coberturas: ⟦x_1+x_2≥6⟧ y ⟦x_1+3x_2≥12⟧",
        "Cruce: ⟦(3,3)⟧",
        "Costo en el cruce: ⟦Z=240⟧",
      ],
    },
    layoutMode: "grafico",
    preguntaInicial: {
      prompt: "¿Si una región factible es no acotada, significa automáticamente que la función objetivo es no acotada?",
      context: "Analizamos un modelo de respaldo mínimo en centro de datos: min Z = 30x1 + 50x2 sujeto a x1 + x2 >= 6, x1 + 3x2 >= 12 y x1, x2 >= 0.",
    },
    visualizacion: {
      title: "Gráfico comparativo: misma región no acotada, dos objetivos",
      summary: "Alterna entre minimizar y maximizar Z = 30x1 + 50x2 para comprobar la diferencia entre región no acotada y objetivo no acotado.",
      interactiveMountId: "opt-o2-3-graph",
    },
    intuicion: "Que la región factible F se extienda al infinito solo significa que existen direcciones válidas sin tope superior. Si queremos minimizar y esas direcciones aumentan el costo Z, la solución óptima se detiene en un vértice finito del borde inferior. El objetivo solo es no acotado cuando podemos movernos al infinito mejorando Z.",
    notacion: {
      summary: "Modelo con región factible no acotada y óptimo finito:",
      formula: "min Z = 30 x1 + 50 x2\ns.a.  x1 +   x2 >= 6\n      x1 + 3 x2 >= 12\n      x1 >= 0, x2 >= 0",
      caption: "Región no acotada con mínimo finito en (3, 3)",
    },
    ejemploResuelto: {
      statement: "Calculamos los vértices inferiores de la región no acotada:",
      steps: [
        "Vértices: (0, 6) -> Z = 300; intersección de x1+x2=6 y x1+3x2=12 en (3, 3) -> Z = 30(3) + 50(3) = 240; (12, 0) -> Z = 360.",
        "Cualquier movimiento hacia (+inf, +inf) suma 30 dx1 + 50 dx2 > 0, empeorando el costo mínimo.",
      ],
      conclusion: "La región es no acotada, pero el óptimo es finito: (3, 3) con Z* = 240.",
    },
    computationalPrimer: {
      title: "Mini práctica de 25 minutos · Resolver PL con SciPy",
      steps: [
        "Dedica 5 minutos a plantear min Z = 3x_1 + 2x_2 sujeto a x_1 + x_2 >= 4 y x >= 0. Predice el óptimo comparando (4, 0) y (0, 4).",
        "Dedica 10 minutos a traducir el objetivo a c y a multiplicar la única fila >= por -1 para llevarla a A_ub x <= b_ub. Usa un Python con SciPy instalado.",
        "Dedica 10 minutos a comprobar x y su costo mediante las expresiones originales. Cambia la demanda de 4 a 5 y comprueba el nuevo costo 10. En P1 usarás la misma estructura y añadirás las igualdades de inventario con A_eq y b_eq.",
      ],
      code: `from scipy.optimize import linprog

result = linprog(
    [3, 2], A_ub=[[-1, -1]], b_ub=[-4],
    bounds=[(0, None), (0, None)], method="highs",
)
if not result.success:
    raise RuntimeError(result.message)
x1, x2 = result.x
assert x1 + x2 >= 4 - 1e-8
assert abs(3 * x1 + 2 * x2 - result.fun) < 1e-8
print(result.x, result.fun)  # [0. 4.] 8.0`,
    },
    practicaGuiada: {
      prompt: "Comprueba en el gráfico qué pasa si cambias min por max sobre el mismo poliedro abierto.",
      hint: "Observa hacia dónde apunta el vector gradiente (30, 50) al maximizar vs. al minimizar.",
    },
    ejerciciosMountId: "opt-o2-3-ejercicios",
    resumen: [
      { title: "Región y objetivo", text: "Región factible no acotada != objetivo no acotado." },
      { title: "Óptimo finito", text: "Un óptimo finito existe sobre una región no acotada siempre que todas las direcciones de recesión empeoren (o mantengan) el objetivo." },
    ],
    cierre: "Completaste O2 · Programación lineal y método gráfico. En O3 escalaremos a más de 2 variables con el método Simplex.",
    nextLesson: { id: "opt-o3-1", label: "Continuar con O3-1 →" },
    mount(article) {
      mountO23UnboundedFiniteGraph(article.querySelector("#opt-o2-3-graph"));
      mountO23Exercises(article.querySelector("#opt-o2-3-ejercicios"));
    },
  };
})();
