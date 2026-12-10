(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const {
    registerTimeout,
    registerInterval,
    setupCheatAndPrint,
    esc,
    hl,
    createSimTerminal,
    createAlgoAnimator,
    createRegexTester
  } = PyBook.widgets || {};
  const setupCheat = setupCheatAndPrint;

  function initMod0Widgets() {
    const root = document.getElementById("m0-algo-sorter");
    if (!root) return;
    const listEl = document.getElementById("m0-algo-list");
    const statusEl = document.getElementById("m0-algo-status");
    const checkBtn = document.getElementById("m0-algo-check");
    const resetBtn = document.getElementById("m0-algo-reset");
    if (!listEl || !statusEl || !checkBtn || !resetBtn) return;

    const logic = PyBook.AlgoSorterLogic;
    if (!logic) return;
    const { STEPS: CORRECT_ORDER } = logic;
    let current = [
      CORRECT_ORDER[3],
      CORRECT_ORDER[0],
      CORRECT_ORDER[4],
      CORRECT_ORDER[1],
      CORRECT_ORDER[2]
    ];

    function render(focusIdx = null) {
      PyBook.setSafeHtml(listEl, PyBook.html`${current
        .map(
          (step, idx) => PyBook.html`
        <li class="algo-step-row" data-step-id="${step.id}">
          <span class="algo-step-num">${idx + 1}.</span>
          <span class="algo-step-text">${step.text}<small class="algo-step-result" hidden></small></span>
          <span class="algo-step-controls">
            <button type="button" class="code-btn algo-move-btn" data-dir="-1" data-idx="${idx}" ${idx === 0 ? "disabled" : ""} aria-label="Subir paso ${idx + 1}">↑</button>
            <button type="button" class="code-btn algo-move-btn" data-dir="1" data-idx="${idx}" ${idx === current.length - 1 ? "disabled" : ""} aria-label="Bajar paso ${idx + 1}">↓</button>
          </span>
        </li>`
        )
      }`);

      listEl.querySelectorAll(".algo-move-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.idx);
          const dir = Number(btn.dataset.dir);
          const j = i + dir;
          if (j < 0 || j >= current.length) return;
          const tmp = current[i];
          current[i] = current[j];
          current[j] = tmp;
          statusEl.className = "flow-status";
          statusEl.textContent = `Moviste el paso a la posición ${j + 1}.`;
          render(j);
        });
      });

      if (focusIdx !== null) {
        const targetBtn = listEl.querySelector(`.algo-move-btn[data-idx="${focusIdx}"]:not([disabled])`);
        if (targetBtn) targetBtn.focus();
      }
    }

    checkBtn.addEventListener("click", () => {
      const res = logic.validateOrder(current.map((step) => step.id));
      const incorrect = new Set(res.issues.map(({ stepId }) => stepId));
      for (const row of listEl.children) {
        const stepId = Number(row.dataset.stepId);
        const wrong = incorrect.has(stepId);
        row.classList.toggle("is-bad", wrong);
        row.classList.toggle("is-ok", !wrong);
        const result = row.querySelector(".algo-step-result");
        const missing = res.issues.filter((issue) => issue.stepId === stepId)
          .map(({ missingDepId }) => logic.getStepById(missingDepId).short);
        result.textContent = wrong ? `✗ Antes debes ${missing.join(" y ")}.` : "✓ Requisitos en orden";
        result.hidden = false;
      }
      statusEl.textContent = res.ok
        ? res.message
        : `${current.length - incorrect.size} de ${current.length} pasos cumplen sus requisitos de orden. ${res.message}`;
      statusEl.className = res.ok ? "flow-status is-ok" : "flow-status is-bad";
    });

    resetBtn.addEventListener("click", () => {
      current = [
        CORRECT_ORDER[3],
        CORRECT_ORDER[0],
        CORRECT_ORDER[4],
        CORRECT_ORDER[1],
        CORRECT_ORDER[2]
      ];
      statusEl.textContent = "Pasos desordenados de nuevo. Ordénalos con los botones ↑ y ↓.";
      statusEl.className = "flow-status";
      render();
    });

    render();
  }



  const mountAll = () => {
    initMod0Widgets();
  };
  PyBook.initMod0Widgets = initMod0Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod0", mountAll);
  }
})();
