(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.PyBook ||= {}).certamenAccess = api;
})(globalThis, function () {
  "use strict";

  const CERTAMEN_REQUISITOS = Object.freeze({ lecciones: true, ejercicios: true });
  const MAX_ATTEMPTS = 3;

  function getAccess({ lessons, completed, solved, attempts, requirements = CERTAMEN_REQUISITOS }) {
    const checklist = lessons.flatMap(lesson => [
      { title: lesson.title, chapterId: lesson.id, done: completed.has(lesson.id), required: requirements.lecciones },
      ...lesson.exercises.map(exercise => ({
        title: exercise.title, chapterId: lesson.id, exerciseId: exercise.id,
        done: solved.has(exercise.id), required: requirements.ejercicios,
      })),
    ]);
    const missing = checklist.filter(item => item.required && !item.done);
    const active = attempts.find(attempt => attempt.estado === "en_curso");
    const passed = attempts.some(attempt => attempt.estado === "entregado" && attempt.total >= 60);
    const available = Math.max(0, MAX_ATTEMPTS - attempts.length);
    return { checklist, missing, active, passed, available, canStart: !active && available > 0 && missing.length === 0 };
  }

  function node(doc, tag, text) {
    const element = doc.createElement(tag);
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderAccess(container, options) {
    const doc = container.ownerDocument;
    const state = getAccess(options);
    const check = node(doc, "ul");
    for (const item of state.checklist) {
      const row = node(doc, "li", item.done ? "✓ Completado · " : "□ Pendiente · ");
      if (item.done) row.append(doc.createTextNode(item.title));
      else {
        const link = node(doc, "a", item.title);
        link.href = "#" + encodeURIComponent(item.chapterId);
        if (item.exerciseId) link.dataset.exerciseId = item.exerciseId;
        row.append(link);
      }
      check.append(row);
    }
    const history = node(doc, "ul");
    for (const attempt of options.attempts.filter(item => item.estado === "entregado")) {
      const date = new Date(attempt.inicio).toLocaleDateString("es-CL");
      history.append(node(doc, "li", `${date} · ${attempt.total}/100`));
    }
    const message = node(doc, "p", `Tienes 3 oportunidades. Intentos usados: ${options.attempts.length}/3.`);
    const reason = state.active ? "" : state.missing.length
      ? "Completa los requisitos pendientes para rendir."
      : state.available === 0 ? "Ya usaste las tres oportunidades." : "";
    const start = node(doc, "button", state.active ? "Retomar certamen" : "Rendir certamen");
    start.type = "button";
    start.disabled = !state.active && !state.canStart;
    const dialog = node(doc, "dialog");
    const title = node(doc, "h3");
    title.id = "certamen-confirm-title";
    dialog.setAttribute("aria-labelledby", title.id);
    const cancel = node(doc, "button", "Cancelar");
    const confirm = node(doc, "button", "Continuar");
    cancel.type = confirm.type = "button";
    dialog.append(title, cancel, confirm);
    let step = 0;
    start.addEventListener("click", () => {
      if (state.active) {
        options.onResume(state.active);
        return;
      }
      step = 1;
      title.textContent = "Solo tienes 3 oportunidades. ¿Seguro?";
      confirm.textContent = "Continuar";
      dialog.showModal();
      cancel.focus();
    });
    cancel.addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => start.focus());
    dialog.addEventListener("keydown", event => {
      if (event.key !== "Tab") return;
      event.preventDefault();
      (doc.activeElement === cancel ? confirm : cancel).focus();
    });
    confirm.addEventListener("click", () => {
      if (step === 1) {
        step = 2;
        title.textContent = "Última confirmación: ¿estás seguro?";
        confirm.textContent = "Empezar certamen";
        cancel.focus();
        return;
      }
      dialog.close();
      options.onStart();
    });
    container.replaceChildren(node(doc, "h2", "¿Estás listo?"), check, message, history,
      node(doc, "p", reason), start, dialog);
    return state;
  }

  return { CERTAMEN_REQUISITOS, MAX_ATTEMPTS, getAccess, renderAccess };
});
