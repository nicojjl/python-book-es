(function () {
  "use strict";
  const PyBook = window.PyBook;
  const PREP = "preparacion-certamen-";
  const modules = () => PyBook._ctx.manifest?.certamenModules || [];
  const idFor = m => String(m || "").replace(/^mod-/, "m");
  const moduleFor = id => PyBook._ctx.modules.find(m => idFor(m.id) === id);
  const routeFor = (m, p = "certamen-") => modules().includes(idFor(m)) ? `${p}${idFor(m)}` : "";
  const prepRouteFor = m => routeFor(m, PREP);
  const isRoute = r => typeof r === "string" && (r.startsWith("certamen-") || r.startsWith(PREP));
  const parseRoute = r => typeof r !== "string" ? null : r.startsWith(PREP) ? { kind: "prep", id: r.slice(PREP.length) } : r.startsWith("certamen-") ? { kind: "certamen", id: r.slice(9) } : null;
  const moduleForRoute = r => (r = parseRoute(r)) ? moduleFor(r.id) : null;
  const navTitleFor = m => /^mod-(\d+)$/.test(m?.id || "") ? `Certamen del Módulo ${m.id.slice(4)}` : (m?.title ? `Certamen de ${m.title.replace(/^Ruta:\s*/i, "").trim()}` : "Certamen del módulo");

  function appendLink(container, href, text) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    container.append(link);
    return link;
  }

  function appendModuleLink(article, chapter) {
    const route = routeFor(chapter.moduleId);
    const prepRoute = prepRouteFor(chapter.moduleId);
    const module = moduleFor(idFor(chapter.moduleId));
    if (!route || !module || module.chapters.at(-1)?.id !== chapter.id) return;
    const section = document.createElement("section");
    const title = document.createElement("h2");
    title.textContent = "Cierre del módulo";
    const links = document.createElement("p");
    links.className = "certamen-nav-links";
    appendLink(links, `#${prepRoute}`, "Preparación del certamen →");
    links.append(" · ");
    appendLink(links, `#${route}`, `${navTitleFor(module)} →`);
    section.append(title, links);
    article.append(section);
  }

  async function renderRoute(route, article, signal) {
    const parsed = parseRoute(route);
    const id = parsed?.id || "";
    if (!modules().includes(id)) {
      article.textContent = "Este certamen todavía no está disponible.";
      return;
    }
    const module = moduleFor(id);
    const { default: exam } = await import(`../../data/certamenes/${id}.js`);
    if (signal.aborted) return;
    if (parsed.kind === "prep") {
      PyBook.certamenAccess.renderPreparation(article, { exam, module, id, navTitle: navTitleFor(module), signal });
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
            const actions = document.createElement("div");
            actions.className = "certamen-result-actions";
            const back = appendLink(actions, `#${module.chapters.at(-1).id}`, "Volver a la última lección");
            back.className = "code-btn";
            const history = document.createElement("button");
            history.type = "button";
            history.className = "code-btn run-btn";
            history.textContent = "Ver historial del certamen";
            history.addEventListener("click", showAccess, { signal });
            actions.append(history);
            const footer = document.createElement("footer");
            footer.className = "certamen-result-footer";
            const complete = document.createElement("button");
            complete.type = "button";
            complete.className = "code-btn";
            const completed = PyBook.progress.getCompletedSet();
            const completionId = routeFor(module.id);
            const paint = () => {
              const done = completed.has(completionId);
              const icon = document.querySelector(".brand-link .sidebar-icon")?.cloneNode(true);
              complete.replaceChildren(done ? "✓ Marcada como completada" : "Marcar completada");
              if (icon) complete.prepend(icon);
              complete.disabled = done || !PyBook.certamenAccess.isPassing(result.total);
            };
            complete.addEventListener("click", () => {
              completed.add(completionId);
              PyBook.progress.saveCompletedSet(completed);
              paint();
            }, { signal });
            paint();
            footer.append(complete);
            article.append(actions, footer);
            PyBook.progress.updateProgressUI();
          }
        },
      });
      signal.addEventListener("abort", dispose, { once: true });
    }
    function showAccess() {
      const lessons = module.chapters.map(chapter => ({
        id: chapter.id, title: chapter.title,
      }));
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

  PyBook.certamen = { routeFor, prepRouteFor, isRoute, moduleForRoute, navTitleFor, appendModuleLink, renderRoute };
})();
