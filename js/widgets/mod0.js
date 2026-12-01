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

    const CORRECT_ORDER = [
      { id: 1, text: "Llenar el hervidor con agua potable y encenderlo." },
      { id: 2, text: "Colocar una bolsita de té dentro de la taza." },
      { id: 3, text: "Esperar a que el agua hierva antes de verterla." },
      { id: 4, text: "Verter el agua caliente en la taza y reposar 3 minutos." },
      { id: 5, text: "Retirar la bolsita y servir la taza en la mesa." }
    ];
    let current = [
      CORRECT_ORDER[3],
      CORRECT_ORDER[0],
      CORRECT_ORDER[4],
      CORRECT_ORDER[1],
      CORRECT_ORDER[2]
    ];

    function render(focusIdx = null) {
      listEl.innerHTML = current
        .map(
          (step, idx) => `
        <li class="algo-step-row" data-step-id="${step.id}">
          <span class="algo-step-num">${idx + 1}.</span>
          <span class="algo-step-text">${step.text}</span>
          <span class="algo-step-controls">
            <button type="button" class="code-btn algo-move-btn" data-dir="-1" data-idx="${idx}" ${idx === 0 ? "disabled" : ""} aria-label="Subir paso ${idx + 1}">↑</button>
            <button type="button" class="code-btn algo-move-btn" data-dir="1" data-idx="${idx}" ${idx === current.length - 1 ? "disabled" : ""} aria-label="Bajar paso ${idx + 1}">↓</button>
          </span>
        </li>`
        )
        .join("");

      listEl.querySelectorAll(".algo-move-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.idx);
          const dir = Number(btn.dataset.dir);
          const j = i + dir;
          if (j < 0 || j >= current.length) return;
          const tmp = current[i];
          current[i] = current[j];
          current[j] = tmp;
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
      const logic = PyBook.AlgoSorterLogic;
      const res = logic
        ? logic.validateOrder(current.map((s) => s.id))
        : { ok: current.every((s, idx) => s.id === idx + 1), message: "Orden comprobado." };
      statusEl.textContent = res.message;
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

  PyBook.initMod0Widgets = initMod0Widgets;
  PyBook.initMod1FlowWidget = initMod1FlowWidget;
  PyBook.initMod1VarsWidget = initMod1VarsWidget;
  PyBook.initMod1StringLab = initMod1StringLab;
  PyBook.initMod1DivLab = initMod1DivLab;
  PyBook.initMod1IeeeLab = initMod1IeeeLab;
  PyBook.initMod1CommentsToggle = initMod1CommentsToggle;
  PyBook.initMod2Widgets = initMod2Widgets;
  PyBook.initMod2SortStepper = initMod2SortStepper;
  PyBook.initMod3Widgets = initMod3Widgets;
  PyBook.initMod4Widgets = initMod4Widgets;
  PyBook.initMod5Widgets = initMod5Widgets;
  PyBook.initMod6Widgets = initMod6Widgets;
  PyBook.initMod7Widgets = initMod7Widgets;
  PyBook.initMod8Widgets = initMod8Widgets;
  PyBook.initMod9Widgets = initMod9Widgets;
  PyBook.initMod10Widgets = initMod10Widgets;
  PyBook.initMod11Widgets = initMod11Widgets;
  PyBook.initMod12Widgets = initMod12Widgets;
  PyBook.initMod13Widgets = initMod13Widgets;
  PyBook.initMod14Widgets = initMod14Widgets;
  PyBook.initQuiz = initQuiz;


  const mountAll = () => {
    initMod0Widgets();
  };
  PyBook.initMod0Widgets = initMod0Widgets;
  if (PyBook.widgets) {
    PyBook.widgets.register("mod0", mountAll);
  }
})();
