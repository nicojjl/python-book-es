(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.PyBook ||= {}).certamenAccess = api;
})(globalThis, function () {
  "use strict";

  const CERTAMEN_REQUISITOS = Object.freeze({ lecciones: true, ejercicios: false });
  const MAX_ATTEMPTS = 3;
  const PASS_BOUNDARY = 55;
  const isPassing = score => score > PASS_BOUNDARY;
  const scoreLabel = score => score === 100 ? "Puntaje perfecto"
    : score >= 95 ? "Excelente" : isPassing(score) ? "Aprobado"
      : score >= 50 ? "Repechaje" : "No aprobado";

  function getAccess({ lessons = [], completed = new Set(), attempts = [], requirements = CERTAMEN_REQUISITOS }) {
    const checklist = lessons.map(lesson => ({
      title: lesson.title,
      chapterId: lesson.id,
      done: completed.has(lesson.id),
      required: requirements.lecciones !== false,
    }));
    const missing = checklist.filter(item => item.required && !item.done);
    const doneCount = checklist.filter(item => item.done).length;
    const totalCount = checklist.length;
    const active = attempts.find(attempt => attempt.estado === "en_curso");
    const passed = attempts.some(attempt => attempt.estado === "entregado" && isPassing(attempt.total));
    const available = Math.max(0, MAX_ATTEMPTS - attempts.length);
    return {
      checklist,
      missing,
      doneCount,
      totalCount,
      active,
      passed,
      available,
      canStart: !active && available > 0,
    };
  }

  function node(doc, tag, text) {
    const element = doc.createElement(tag);
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderAccess(container, options) {
    const doc = container.ownerDocument;
    const state = getAccess(options);
    const frag = doc.createDocumentFragment();

    if (options.examTitle) {
      const h1 = node(doc, "h1", options.examTitle);
      h1.className = "certamen-access-title";
      frag.append(h1);
    }

    const duration = options.durationMinutes || 90;
    const meta = node(doc, "section");
    meta.className = "lesson-meta certamen-access-meta";
    meta.setAttribute("aria-label", "Información del certamen");
    const metaRow = node(doc, "div");
    metaRow.className = "lesson-meta-row";
    metaRow.append(
      Object.assign(node(doc, "span", `⏱ ${duration} minutos`), { className: "lesson-meta-pill" }),
      Object.assign(node(doc, "span", "🎯 Aprobación: más de 55/100"), { className: "lesson-meta-pill" }),
      Object.assign(node(doc, "span", `🔓 Intentos usados: ${options.attempts.length}/3`), { className: "lesson-meta-pill" })
    );
    if (options.prepHref) {
      const prepPill = node(doc, "span");
      prepPill.className = "lesson-meta-pill";
      prepPill.append("📝 ", makeLink(doc, options.prepHref, "Ir a la preparación del certamen →"));
      metaRow.append(prepPill);
    }
    meta.append(metaRow);
    frag.append(meta);

    // Sección 1: ¿Estás listo? (solo lecciones del módulo)
    const readySection = node(doc, "section");
    readySection.className = "prep-section certamen-access-section";
    const readyH2 = node(doc, "h2", "¿Estás listo?");
    readyH2.className = "prep-section-title";
    readySection.append(readyH2);

    const statusBox = node(doc, "div");
    statusBox.className = `callout certamen-ready-status ${state.missing.length === 0 ? "is-ready" : "is-pending"}`;
    const statusTitle = node(
      doc,
      "div",
      state.missing.length === 0
        ? "✓ Listo para rendir"
        : `○ Faltan ${state.missing.length} ${state.missing.length === 1 ? "lección" : "lecciones"} por completar`
    );
    statusTitle.className = "callout-title";
    const statusCopy = node(
      doc,
      "p",
      state.missing.length === 0
        ? `Completaste ${state.doneCount} de ${state.totalCount} lecciones del módulo.`
        : `Llevas ${state.doneCount} de ${state.totalCount} lecciones completadas. Puedes repasar las pendientes o rendir el certamen de todas formas.`
    );
    statusBox.append(statusTitle, statusCopy);
    readySection.append(statusBox);

    const checkCard = node(doc, "div");
    checkCard.className = "prep-card certamen-checklist-card";
    const check = node(doc, "ul");
    check.className = "certamen-checklist";
    for (const item of state.checklist) {
      const row = node(doc, "li");
      row.className = `certamen-check-item ${item.done ? "is-done" : "is-pending"}`;
      const badge = node(doc, "span", item.done ? "✓ Completada" : "○ Pendiente");
      badge.className = "certamen-status-badge";
      row.append(badge);
      if (item.done) {
        const titleSpan = node(doc, "span", item.title);
        titleSpan.className = "certamen-lesson-label";
        row.append(titleSpan);
      } else {
        const link = makeLink(doc, "#" + encodeURIComponent(item.chapterId), item.title, "certamen-lesson-link");
        row.append(link);
      }
      check.append(row);
    }
    checkCard.append(check);
    readySection.append(checkCard);
    frag.append(readySection);

    // Sección 2: Oportunidades, historial y acción principal
    const attemptsSection = node(doc, "section");
    attemptsSection.className = "prep-section certamen-access-section";
    const attemptsH2 = node(doc, "h2", "Oportunidades e historial");
    attemptsH2.className = "prep-section-title";
    const attemptsCard = node(doc, "div");
    attemptsCard.className = "prep-card certamen-attempts-card";
    const message = node(doc, "p", `Tienes 3 oportunidades. Intentos usados: ${options.attempts.length}/3.`);
    attemptsCard.append(message);

    if (state.passed) {
      const passNote = node(doc, "p", "✓ Certamen aprobado (más de 55/100). El módulo ya figura como completado.");
      passNote.className = "certamen-state-note is-passed";
      attemptsCard.append(passNote);
    }

    const delivered = options.attempts.filter(item => item.estado === "entregado");
    if (delivered.length) {
      const history = node(doc, "ul");
      history.className = "certamen-history-list";
      for (const attempt of delivered) {
        const date = new Date(attempt.inicio).toLocaleDateString("es-CL");
        const outcome = scoreLabel(attempt.total);
        history.append(node(doc, "li", `${date} · ${attempt.total}/100 · ${outcome}`));
      }
      attemptsCard.append(history);
    }

    const reasonText = state.active
      ? "Tienes un intento en curso. Puedes retomarlo donde lo dejaste."
      : state.available === 0
        ? "Ya usaste las tres oportunidades."
        : "";
    if (reasonText) {
      const reason = node(doc, "p", reasonText);
      reason.className = "certamen-reason-note";
      attemptsCard.append(reason);
    }

    const actionsRow = node(doc, "div");
    actionsRow.className = "certamen-access-actions";
    const start = node(doc, "button", state.active ? "Retomar certamen" : "Rendir certamen");
    start.type = "button";
    start.className = "code-btn run-btn certamen-start-btn";
    start.disabled = !state.active && !state.canStart;
    actionsRow.append(start);
    attemptsCard.append(actionsRow);
    attemptsSection.append(attemptsCard);
    frag.append(attemptsSection);

    // Diálogo accesible con estilos del sitio
    const dialog = node(doc, "dialog");
    dialog.className = "certamen-dialog";
    const title = node(doc, "h3");
    title.id = "certamen-confirm-title";
    title.className = "certamen-dialog-title";
    dialog.setAttribute("aria-labelledby", title.id);
    const dialogBody = node(doc, "div");
    dialogBody.className = "certamen-dialog-body";
    const dialogActions = node(doc, "div");
    dialogActions.className = "certamen-dialog-actions";
    const cancel = node(doc, "button", "Cancelar");
    const confirm = node(doc, "button", "Continuar");
    cancel.type = confirm.type = "button";
    cancel.className = "code-btn";
    confirm.className = "code-btn run-btn";
    dialogActions.append(cancel, confirm);
    dialog.append(title, dialogBody, dialogActions);

    let step = "";
    function setDialogStep(nextStep) {
      step = nextStep;
      dialogBody.replaceChildren();
      if (nextStep === "missing") {
        const n = state.missing.length;
        title.textContent = n === 1 ? "Te falta 1 lección" : `Te faltan ${n} lecciones`;
        dialogBody.append(node(doc, "p", "Aún tienes lecciones pendientes en este módulo:"));
        const missingList = node(doc, "ul");
        missingList.className = "certamen-dialog-list";
        for (const item of state.missing) {
          const li = node(doc, "li");
          const link = makeLink(doc, "#" + encodeURIComponent(item.chapterId), item.title);
          link.addEventListener("click", () => dialog.close());
          li.append(link);
          missingList.append(li);
        }
        dialogBody.append(missingList);
        cancel.textContent = "Volver a estudiar";
        confirm.textContent = "Rendir de todas formas";
      } else if (nextStep === "confirm1") {
        title.textContent = "Solo tienes 3 oportunidades. ¿Seguro?";
        dialogBody.append(node(doc, "p", `El certamen dura ${duration} minutos y se aprueba con más de 55/100. Este paso aún no consume intentos.`));
        cancel.textContent = "Cancelar";
        confirm.textContent = "Continuar";
      } else if (nextStep === "confirm2") {
        title.textContent = "Última confirmación: ¿estás seguro?";
        dialogBody.append(node(doc, "p", "Al confirmar comenzará el reloj de 90 minutos y se registrará 1 de tus 3 oportunidades."));
        cancel.textContent = "Cancelar";
        confirm.textContent = "Empezar certamen";
      }
    }

    start.addEventListener("click", () => {
      if (state.active) {
        options.onResume(state.active);
        return;
      }
      setDialogStep(state.missing.length > 0 ? "missing" : "confirm1");
      dialog.showModal();
      cancel.focus();
    });
    cancel.addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => start.focus());
    dialog.addEventListener("keydown", event => {
      if (event.key !== "Tab") return;
      const focusables = Array.from(dialog.querySelectorAll("a[href], button:not([disabled])"));
      if (!focusables.length) return;
      event.preventDefault();
      const idx = focusables.indexOf(doc.activeElement);
      const nextIdx = event.shiftKey
        ? (idx <= 0 ? focusables.length - 1 : idx - 1)
        : (idx < 0 || idx >= focusables.length - 1 ? 0 : idx + 1);
      focusables[nextIdx].focus();
    });
    confirm.addEventListener("click", () => {
      if (step === "missing") {
        setDialogStep("confirm1");
        cancel.focus();
        return;
      }
      if (step === "confirm1") {
        setDialogStep("confirm2");
        cancel.focus();
        return;
      }
      dialog.close();
      options.onStart();
    });

    frag.append(dialog);
    container.replaceChildren(frag);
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

  return { PASS_BOUNDARY, isPassing, scoreLabel, CERTAMEN_REQUISITOS, MAX_ATTEMPTS, getAccess, renderAccess, renderPreparation };
});
