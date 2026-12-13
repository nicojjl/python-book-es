(function () {
  "use strict";
  const PyBook = (window.PyBook = window.PyBook || {});
  const PREP = "preparacion-certamen-";

  function appendLink(container, href, text) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    container.append(link);
    return link;
  }

  async function renderCertamenRoute(route, article, signal) {
    const c = PyBook.certamen;
    const parsed = c.parseRoute(route);
    const id = parsed?.id || "";
    const modules = PyBook._ctx.manifest?.certamenModules || [];
    if (!modules.includes(id)) {
      article.textContent = "Este certamen todavía no está disponible.";
      return;
    }
    const module = c.moduleFor(id);
    const [{ default: exam }] = await Promise.all([
      import(`./data/certamenes/${id}.js`.replace("./", "../")),
      PyBook.ensureCertamen ? PyBook.ensureCertamen() : Promise.resolve(),
      PyBook.ensureHighlighter ? PyBook.ensureHighlighter() : Promise.resolve(),
      PyBook.ensurePyodideRuntime ? PyBook.ensurePyodideRuntime() : Promise.resolve(),
    ]);
    if (signal.aborted) return;
    if (parsed.kind === "prep") {
      PyBook.certamenAccess.renderPreparation(article, { exam, module, id, navTitle: c.navTitleFor(module), signal });
      return;
    }
    const session = PyBook.certamenSession.createSession({ storage: PyBook.storage, moduleId: id, exam });
    const runGrade = async (code, inputs) => {
      try {
        if (!(await PyBook.ensurePyodide())?.ok) return { infraError: true };
      } catch {
        return { infraError: true };
      }
      return PyBook.runPythonCode(code, inputs);
    };
    function showAttempt(attempt, animate) {
      const revision = attempt.revision ?? 1;
      const previous = exam.revisiones?.[revision];
      const attemptExam = revision === (exam.revision ?? 1) ? exam : previous && { ...exam, problemas: previous };
      if (!attemptExam) {
        article.textContent = "La versión de este intento no está disponible. El intento queda guardado.";
        return;
      }
      const dispose = PyBook.certamenSession.mountSession(article, {
        attempt, exam: attemptExam, session, animate,
        async run(code, inputs, problem) {
          const sample = PyBook.certamenGrade.execution(problem, code, inputs);
          const start = performance.now();
          const result = await PyBook.runPythonCode(sample.code, sample.inputs);
          return `${result.output}\n\nTiempo: ${Math.round(performance.now() - start)} ms`;
        },
        async onSubmit(frozen) {
          const result = await PyBook.certamenGrade.submitAttempt({ attempt: frozen, exam: attemptExam, session, run: runGrade });
          if (!signal.aborted) {
            dispose();
            const lessonHref = `#${module.chapters.at(-1).id}`;
            if (window.matchMedia("(min-width: 901px)").matches) {
              document.body.classList.add("sidebar-collapsed");
              PyBook._ctx.els.sidebarToggle?.setAttribute("aria-expanded", "false");
            }
            const results = PyBook.certamenGrade.renderResult(article, result, attemptExam, lessonHref);
            const actions = document.createElement("div");
            actions.className = "certamen-result-actions";
            const back = appendLink(actions, lessonHref, "← Volver a la última lección");
            back.className = "code-btn";
            const history = document.createElement("button");
            history.type = "button";
            history.className = "code-btn run-btn";
            history.textContent = "Ver historial del certamen";
            history.addEventListener("click", showAccess, { signal });
            actions.append(history);
            results.append(actions);
            PyBook.progress.updateProgressUI();
          }
        },
      });
      signal.addEventListener("abort", dispose, { once: true });
    }
    function showAccess() {
      const lessons = module.chapters.map(chapter => ({ id: chapter.id, title: chapter.title }));
      PyBook.certamenAccess.renderAccess(article, {
        lessons,
        completed: PyBook.progress.getCompletedSet(),
        attempts: session.attempts(),
        examTitle: exam.titulo,
        durationMinutes: exam.duracion || 90,
        prepHref: `#${PREP}${id}`,
        onStart() {
          try { showAttempt(session.start(), true); }
          catch (error) { PyBook.announce(error.message); }
        },
        onResume: attempt => showAttempt(attempt, false),
      });
    }
    const active = session.attempts().find(attempt => attempt.estado === "en_curso");
    if (active) showAttempt(active, false);
    else showAccess();
  }

  PyBook._renderCertamenRoute = renderCertamenRoute;
})();
