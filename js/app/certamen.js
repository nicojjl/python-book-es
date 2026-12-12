(function () {
  "use strict";
  const PyBook = window.PyBook;
  const modules = () => PyBook._ctx.manifest?.certamenModules || [];
  const idFor = moduleId => String(moduleId || "").replace(/^mod-/, "m");
  const moduleFor = id => PyBook._ctx.modules.find(module => idFor(module.id) === id);
  const routeFor = moduleId => modules().includes(idFor(moduleId)) ? `certamen-${idFor(moduleId)}` : "";

  function appendLink(container, href, text) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    container.append(link);
    return link;
  }

  function appendModuleLink(article, chapter) {
    const route = routeFor(chapter.moduleId);
    const module = moduleFor(idFor(chapter.moduleId));
    if (!route || module.chapters.at(-1)?.id !== chapter.id) return;
    const section = document.createElement("section");
    const title = document.createElement("h2");
    title.textContent = "Cierre del módulo";
    section.append(title);
    appendLink(section, `#${route}`, "Preparación y certamen del módulo →");
    article.append(section);
  }

  function showPreparation(container, exam) {
    if (!exam.preparacion) return;
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Preparación del certamen";
    details.append(summary);
    for (const item of exam.preparacion) {
      const block = document.createElement("section");
      const title = document.createElement("h3");
      title.textContent = item.titulo;
      const prompt = document.createElement("p");
      prompt.textContent = item.enunciado;
      block.append(title, prompt);
      if (item.preguntas) {
        for (const question of item.preguntas) {
          const check = document.createElement("details");
          const label = document.createElement("summary");
          label.textContent = question.pregunta;
          const answer = document.createElement("p");
          answer.textContent = question.respuesta;
          check.append(label, answer);
          block.append(check);
        }
      }
      if (item.practica) {
        const editor = document.createElement("textarea");
        editor.setAttribute("aria-label", `Código: ${item.titulo}`);
        editor.value = item.practica.codigoInicial;
        const run = document.createElement("button");
        run.className = "code-btn";
        run.type = "button";
        run.textContent = "Comprobar práctica";
        const output = document.createElement("pre");
        output.setAttribute("role", "status");
        run.addEventListener("click", async () => {
          run.disabled = true;
          try {
            const sample = PyBook.certamenGrade.execution(item.practica, editor.value, item.practica.entradaEjemplo);
            const result = await PyBook.runPythonCode(sample.code, sample.inputs);
            const actual = String(result.rawOutput ?? result.output).trim();
            output.textContent = result.ok && actual === item.practica.salidaEjemplo
              ? `Correcto.\n${actual}` : `Revisa la salida.\n${result.output}`;
          } catch (error) {
            output.textContent = error.message;
          } finally { run.disabled = false; }
        });
        block.append(editor, run, output);
      }
      details.append(block);
    }
    container.prepend(details);
  }

  async function renderRoute(route, article, signal) {
    const id = route.slice("certamen-".length);
    if (!modules().includes(id)) {
      article.textContent = "Este certamen todavía no está disponible.";
      return;
    }
    const module = moduleFor(id);
    const { default: exam } = await import(`../../data/certamenes/${id}.js`);
    if (signal.aborted) return;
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
      const dispose = PyBook.certamenSession.mountSession(article, {
        attempt, exam, session, animate,
        async run(code, inputs, problem) {
          const sample = PyBook.certamenGrade.execution(problem, code, inputs);
          const start = performance.now();
          const result = await PyBook.runPythonCode(sample.code, sample.inputs);
          return `${result.output}\n\nTiempo: ${Math.round(performance.now() - start)} ms`;
        },
        async onSubmit(frozen) {
          const result = await PyBook.certamenGrade.submitAttempt({ attempt: frozen, exam, session, run: runGrade });
          if (!signal.aborted) {
            dispose();
            PyBook.certamenGrade.renderResult(article, result, exam);
            appendLink(article, `#${module.chapters.at(-1).id}`, "Volver a la última lección");
            const history = document.createElement("button");
            history.className = "code-btn";
            history.textContent = "Ver historial del certamen";
            history.addEventListener("click", showAccess, { signal });
            article.append(history);
            PyBook.progress.updateProgressUI();
          }
        },
      });
      signal.addEventListener("abort", dispose, { once: true });
    }
    function showAccess() {
      const lessons = module.chapters.map(chapter => ({
        id: chapter.id, title: chapter.title,
        exercises: (chapter.exerciseIds || []).map((exerciseId, index) => ({ id: exerciseId, title: `Ejercicio ${index + 1} · ${chapter.title}` })),
      }));
      PyBook.certamenAccess.renderAccess(article, {
        lessons, completed: PyBook.progress.getCompletedSet(), solved: PyBook.getSolvedSet(), attempts: session.attempts(),
        onStart() {
          try { showAttempt(session.start(), true); }
          catch (error) { PyBook.announce(error.message); }
        },
        onResume: attempt => showAttempt(attempt, false),
      });
      const heading = document.createElement("h1");
      heading.textContent = exam.titulo;
      showPreparation(article, exam);
      article.prepend(heading);
    }
    const active = session.attempts().find(attempt => attempt.estado === "en_curso");
    if (active) showAttempt(active, false);
    else showAccess();
  }

  PyBook.certamen = { routeFor, appendModuleLink, renderRoute };
})();
