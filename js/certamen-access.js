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
        link.href = "#" + encodeURIComponent(item.chapterId) + (item.exerciseId ? "~" + encodeURIComponent(item.exerciseId) : "");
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


  function makeLink(doc, href, text, cls) {
    const a = node(doc, "a", text);
    a.href = href;
    if (cls) a.className = cls;
    return a;
  }

  function makePredict(doc, summaryText, bodyText) {
    const details = node(doc, "details");
    details.className = "predict-box";
    const summary = node(doc, "summary", summaryText);
    const body = node(doc, "div");
    body.className = "predict-body";
    body.append(node(doc, "p", bodyText));
    details.append(summary, body);
    return details;
  }

  function renderPreparation(container, { exam, module, id, navTitle, signal }) {
    const doc = container.ownerDocument;
    const PyBook = globalThis.PyBook || {};
    const lastChapter = module?.chapters?.at(-1);
    const frag = doc.createDocumentFragment();

    const h1 = node(doc, "h1", `Preparación · ${exam.titulo}`);
    frag.append(h1);

    const callout = node(doc, "section");
    callout.className = "callout tldr-box";
    callout.setAttribute("aria-label", "Propósito de la preparación");
    const cTitle = node(doc, "div", "⚡ Modo práctica libre");
    cTitle.className = "callout-title";
    callout.append(
      cTitle,
      node(doc, "p", "Esta guía es para repasar y probar código antes de rendir. Sus actividades no consumen intentos ni condicionan el acceso al certamen.")
    );
    frag.append(callout);

    const meta = node(doc, "section");
    meta.className = "lesson-meta";
    meta.setAttribute("aria-label", "Metadatos de la preparación");
    const metaRow = node(doc, "div");
    metaRow.className = "lesson-meta-row";
    metaRow.append(
      Object.assign(node(doc, "span", "📝 5 actividades de práctica"), { className: "lesson-meta-pill" }),
      Object.assign(node(doc, "span", "🔓 Sin límite de intentos"), { className: "lesson-meta-pill" })
    );
    if (lastChapter) {
      const prevPill = node(doc, "span");
      prevPill.className = "lesson-meta-pill";
      prevPill.append("📌 Módulo: ", makeLink(doc, `#${lastChapter.id}`, lastChapter.title));
      metaRow.append(prevPill);
    }
    const nextPill = node(doc, "span");
    nextPill.className = "lesson-meta-pill";
    nextPill.append("🎯 Evaluación: ", makeLink(doc, `#certamen-${id}`, `${navTitle || "Certamen del módulo"} →`));
    metaRow.append(nextPill);

    const metaObj = node(doc, "div");
    metaObj.className = "lesson-meta-objectives";
    metaObj.append(node(doc, "strong", "Recorrido sugerido:"));
    const objList = node(doc, "ul");
    for (const [idx, item] of (exam.preparacion || []).entries()) {
      objList.append(node(doc, "li", `${idx + 1}. ${item.titulo}`));
    }
    metaObj.append(objList);
    meta.append(metaRow, metaObj);
    frag.append(meta);

    for (const [idx, item] of (exam.preparacion || []).entries()) {
      const section = node(doc, "section");
      section.className = "prep-section";
      const h2 = node(doc, "h2", `${idx + 1}. ${item.titulo}`);
      h2.className = "prep-section-title";
      const lead = node(doc, "p", item.enunciado);
      lead.className = "prep-section-lead";
      section.append(h2, lead);

      if (item.preguntas && idx === 3) {
        const quiz = node(doc, "div");
        quiz.className = "quiz-container prep-quiz";
        quiz.setAttribute("aria-label", item.titulo);
        const items = [];
        for (const [qIdx, q] of item.preguntas.entries()) {
          const fs = node(doc, "fieldset");
          fs.className = "quiz-question";
          fs.append(node(doc, "legend", q.pregunta));
          const isVF = q.pregunta.trim().toLowerCase().startsWith("verdadero o falso");
          const fb = node(doc, "div");
          fb.className = "quiz-feedback";
          fb.setAttribute("role", "status");
          fb.setAttribute("aria-live", "polite");
          if (isVF) {
            const expected = q.respuesta.trim().toLowerCase().startsWith("verdadero") ? "verdadero" : "falso";
            fs.dataset.kind = "vf";
            fs.dataset.expected = expected;
            const opts = node(doc, "div");
            opts.className = "quiz-options";
            for (const val of ["verdadero", "falso"]) {
              const lbl = node(doc, "label");
              lbl.className = "quiz-option";
              const radio = node(doc, "input");
              radio.type = "radio";
              radio.name = `prep-q-${id}-${qIdx}`;
              radio.value = val;
              lbl.append(radio, node(doc, "span", val === "verdadero" ? "Verdadero" : "Falso"));
              opts.append(lbl);
            }
            fs.append(opts, fb);
          } else {
            fs.dataset.kind = "open";
            const inputId = `prep-open-${id}-${qIdx}`;
            const lbl = node(doc, "label", "Tu respuesta (opcional, para comparar)");
            lbl.className = "prep-open-label";
            lbl.setAttribute("for", inputId);
            const input = node(doc, "input");
            input.id = inputId;
            input.type = "text";
            input.className = "predict-input";
            input.placeholder = "Escribe tu respuesta antes de comprobar...";
            const details = makePredict(doc, "Ver respuesta de referencia", q.respuesta);
            fs.append(lbl, input, details, fb);
          }
          items.push({ fs, q, fb, isVF });
          quiz.append(fs);
        }
        const actions = node(doc, "div");
        actions.className = "prep-quiz-actions";
        const submitBtn = node(doc, "button", "Comprobar cuestionario");
        submitBtn.type = "button";
        submitBtn.className = "code-btn run-btn quiz-submit-btn";
        const resultEl = node(doc, "span");
        resultEl.className = "quiz-result";
        resultEl.setAttribute("role", "status");
        resultEl.setAttribute("aria-live", "polite");
        submitBtn.addEventListener("click", () => {
          let vfTotal = 0;
          let vfScore = 0;
          for (const entry of items) {
            const { fs, q, fb, isVF } = entry;
            fs.classList.remove("is-correct", "is-wrong");
            fs.querySelectorAll(".quiz-option").forEach(opt => opt.classList.remove("is-correct-answer"));
            if (isVF) {
              vfTotal++;
              const expected = fs.dataset.expected;
              const checked = fs.querySelector("input[type='radio']:checked");
              const ok = Boolean(checked && checked.value === expected);
              if (ok) {
                vfScore++;
                fs.classList.add("is-correct");
                fb.textContent = `¡Correcto! ${q.respuesta}`;
                fb.className = "quiz-feedback is-correct";
              } else {
                fs.classList.add("is-wrong");
                const rightOpt = fs.querySelector(`input[value="${expected}"]`)?.closest(".quiz-option");
                if (rightOpt) rightOpt.classList.add("is-correct-answer");
                fb.textContent = checked ? `Revisa: ${q.respuesta}` : `Selecciona Verdadero o Falso. ${q.respuesta}`;
                fb.className = "quiz-feedback is-wrong";
              }
            } else {
              const det = fs.querySelector("details");
              if (det) det.open = true;
              fb.textContent = `Referencia: ${q.respuesta}`;
              fb.className = "quiz-feedback";
            }
          }
          resultEl.textContent = vfTotal
            ? `Verdadero/Falso: ${vfScore} de ${vfTotal} correctas (modo práctica, sin intentos consumidos).`
            : "Respuestas de referencia mostradas (modo práctica).";
        });
        actions.append(submitBtn, resultEl);
        quiz.append(actions);
        section.append(quiz);
      } else if (item.preguntas) {
        const sumLabel = idx === 1 ? "🔮 Ver salida esperada" : "Ver respuesta";
        for (const q of item.preguntas) {
          const card = node(doc, "article");
          card.className = "prep-card";
          const qTitle = node(doc, "h3", q.pregunta);
          qTitle.className = "prep-card-q";
          card.append(qTitle, makePredict(doc, sumLabel, q.respuesta));
          section.append(card);
        }
      }

      if (item.practica) {
        const pr = item.practica;
        if (pr.entradaEjemplo?.length || pr.salidaEjemplo !== undefined) {
          const ex = node(doc, "div");
          ex.className = "certamen-examples prep-examples";
          if (pr.entradaEjemplo?.length) {
            const inSec = node(doc, "section");
            const inT = node(doc, "p", "Entrada de ejemplo");
            inT.className = "prep-examples-title";
            const inTxt = pr.variables?.length
              ? pr.variables.map((v, i) => `${v} = ${JSON.stringify(pr.entradaEjemplo[i] ?? "")}`).join("\n")
              : pr.entradaEjemplo.join("\n");
            inSec.append(inT, node(doc, "pre", inTxt));
            ex.append(inSec);
          }
          if (pr.salidaEjemplo !== undefined) {
            const outSec = node(doc, "section");
            const outT = node(doc, "p", "Salida esperada");
            outT.className = "prep-examples-title";
            outSec.append(outT, node(doc, "pre", pr.salidaEjemplo));
            ex.append(outSec);
          }
          section.append(ex);
        }
        const pg = node(doc, "div");
        pg.className = "code-playground";
        pg.dataset.filename = `practica_${id}.py`;
        const ta = node(doc, "textarea");
        ta.className = "code-editor";
        ta.setAttribute("spellcheck", "false");
        ta.setAttribute("aria-label", `Editor de práctica Python: ${item.titulo}`);
        ta.value = pr.codigoInicial || "";
        pg.append(ta);
        section.append(pg);
      }
      frag.append(section);
    }

    const pager = node(doc, "nav");
    pager.className = "chapter-pager";
    pager.setAttribute("aria-label", "Navegación de la preparación");
    if (lastChapter) {
      const prevA = makeLink(doc, `#${lastChapter.id}`, "", "pager-link prev");
      prevA.append(
        Object.assign(node(doc, "span", "← Volver al módulo"), { className: "pager-dir" }),
        Object.assign(node(doc, "span", lastChapter.title), { className: "pager-title" })
      );
      pager.append(prevA);
    }
    const nextA = makeLink(doc, `#certamen-${id}`, "", "pager-link next");
    nextA.append(
      Object.assign(node(doc, "span", navTitle || "Evaluación del módulo"), { className: "pager-dir" }),
      Object.assign(node(doc, "span", "Ir al certamen del módulo →"), { className: "pager-title" })
    );
    pager.append(nextA);
    frag.append(pager);

    container.replaceChildren(frag);
    PyBook.render?.enhanceCodePlaygrounds?.(signal);

    const practicaItem = (exam.preparacion || []).find(p => p.practica)?.practica;
    const pgEl = container.querySelector(".code-playground");
    if (practicaItem && pgEl) {
      const actions = pgEl.querySelector(".code-actions");
      const taEl = pgEl.querySelector(".code-editor");
      const outEl = pgEl.querySelector(".code-output");
      const fbEl = node(doc, "div");
      fbEl.className = "prep-practice-feedback hidden";
      fbEl.setAttribute("role", "status");
      fbEl.setAttribute("aria-live", "polite");
      pgEl.append(fbEl);
      const checkBtn = node(doc, "button", "✓ Comprobar salida");
      checkBtn.type = "button";
      checkBtn.className = "code-btn run-btn prep-check-btn";
      checkBtn.addEventListener("click", async () => {
        checkBtn.disabled = true;
        try {
          if (typeof PyBook.ensurePyodide === "function") await PyBook.ensurePyodide();
          const sample = PyBook.certamenGrade.execution(practicaItem, taEl.value, practicaItem.entradaEjemplo || []);
          const result = await PyBook.runPythonCode(sample.code, sample.inputs);
          const actual = String(result.rawOutput ?? result.output ?? "").replace(/\r\n/g, "\n").trim();
          const expected = String(practicaItem.salidaEjemplo ?? "").replace(/\r\n/g, "\n").trim();
          if (outEl) {
            outEl.textContent = result.output || "(sin salida)";
            outEl.classList.remove("hidden");
            outEl.classList.toggle("has-error", !result.ok);
          }
          fbEl.classList.remove("hidden", "is-correct", "is-wrong");
          if (result.ok && actual === expected) {
            fbEl.classList.add("is-correct");
            fbEl.textContent = "✓ Correcto: la salida coincide con el caso de referencia (modo práctica, sin intentos consumidos).";
          } else {
            fbEl.classList.add("is-wrong");
            fbEl.textContent = result.ok
              ? `✗ Revisa la salida: se esperaba «${expected}» y obtuviste «${actual || "(vacío)"}».`
              : "✗ Se produjo un error al ejecutar tu código.";
          }
        } catch (err) {
          fbEl.classList.remove("hidden", "is-correct");
          fbEl.classList.add("is-wrong");
          fbEl.textContent = err?.message || "No se pudo ejecutar la práctica.";
        } finally {
          checkBtn.disabled = false;
        }
      });
      actions?.append(checkBtn);
      PyBook.ensurePyodide?.().catch(() => {});
    }
  }

  return { CERTAMEN_REQUISITOS, MAX_ATTEMPTS, getAccess, renderAccess, renderPreparation };
});
