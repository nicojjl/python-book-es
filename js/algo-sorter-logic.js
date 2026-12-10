/**
 * Lógica pura de validación por dependencias para el widget #m0-algo-sorter
 * (sin dependencias de DOM ni navegador).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === "object") {
    root.PyBook = root.PyBook || {};
    root.PyBook.AlgoSorterLogic = api;
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const STEPS = [
    { id: 1, short: "llenar el hervidor y encenderlo", text: "Llenar el hervidor con agua potable y encenderlo." },
    { id: 2, short: "colocar la bolsita de té en la taza", text: "Colocar una bolsita de té dentro de la taza." },
    { id: 3, short: "esperar a que el agua hierva", text: "Esperar a que el agua hierva antes de verterla." },
    { id: 4, short: "verter el agua caliente y reposar", text: "Verter el agua caliente en la taza y reposar 3 minutos." },
    { id: 5, short: "retirar la bolsita y servir", text: "Retirar la bolsita y servir la taza en la mesa." }
  ];

  // Dependencias: cada paso exige que los IDs listados ocurran antes que él.
  // Los pasos 1 y 2 son independientes (pueden intercambiarse libremente).
  const DEPENDENCIES = {
    3: [1],
    4: [2, 3],
    5: [4]
  };

  function getStepById(id) {
    return STEPS.find((s) => s.id === Number(id)) || null;
  }

  function validateOrder(orderedIds) {
    const ids = (orderedIds || []).map(Number);
    const pos = new Map();
    ids.forEach((id, idx) => pos.set(id, idx));

    if (ids.length !== STEPS.length || STEPS.some((s) => !pos.has(s.id))) {
      return {
        ok: false,
        message: "Faltan pasos o hay pasos repetidos en el algoritmo."
      };
    }

    const issues = [];
    for (const id of ids) {
      for (const depId of DEPENDENCIES[id] || []) {
        if (pos.get(id) < pos.get(depId)) {
          const step = getStepById(id);
          const dep = getStepById(depId);
          issues.push({
            stepId: id,
            missingDepId: depId,
            message: `El paso «${step.short}» necesita que antes ocurra «${dep.short}».`
          });
        }
      }
    }
    if (issues.length) return { ok: false, ...issues[0], issues };

    return {
      ok: true,
      issues,
      message: "✅ ¡Exacto! Tu algoritmo respeta todas las dependencias y no tiene pasos imposibles."
    };
  }

  return {
    STEPS,
    DEPENDENCIES,
    getStepById,
    validateOrder
  };
});
