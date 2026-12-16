(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.PyBook ||= {}).certamenSession = api;
})(globalThis, function (root) {
  "use strict";
  const warnings = [30, 10, 5, 1].map(minutes => minutes * 60);

  function remaining(attempt, now) {
    return Math.max(0, Math.ceil((attempt.fin_absoluto - now) / 1000));
  }

  function createSession({ storage, moduleId, exam, now = Date.now, makeId = () => root.crypto.randomUUID() }) {
    const key = storage.KEYS.CERTAMEN_ATTEMPTS.key;
    const read = () => storage.get(key, {});
    function insert(record, list, index, attempt) {
      const attempts = list.slice();
      attempts[index] = attempt;
      if (!storage.set(key, { ...record, [moduleId]: attempts })) {
        throw new Error("No pudimos guardar el intento en este navegador.");
      }
      return attempt;
    }
    function start() {
      const record = read();
      const list = record[moduleId] || [];
      const active = list.find(attempt => attempt.estado === "en_curso");
      if (active) return active;
      if (list.length >= 3) throw new Error("Ya usaste tus tres oportunidades.");
      const inicio = now();
      return insert(record, list, list.length, {
        id: makeId(), inicio, fin_absoluto: inicio + exam.duracion * 60000,
        revision: exam.revision ?? 1,
        estado: "en_curso", codigos: exam.problemas.map(problem => problem.codigoInicial),
        puntajes: null, total: null,
      });
    }
    function update(id, transform) {
      const record = read();
      const list = record[moduleId] || [];
      const index = list.findIndex(attempt => attempt.id === id);
      if (index < 0) throw new Error("El intento ya no está disponible.");
      const current = list[index];
      const changed = transform(current);
      return changed === current ? current : insert(record, list, index, changed);
    }
    return {
      attempts: () => read()[moduleId] || [],
      start,
      save(id, codes) {
        return update(id, current => current.estado !== "en_curso" || current.entrega_iniciada || remaining(current, now()) === 0
          ? current : { ...current, codigos: codes.slice() });
      },
      freeze(id, codes) {
        return update(id, current => current.estado !== "en_curso" || current.entrega_iniciada
          ? current : { ...current, entrega_iniciada: true, codigos: remaining(current, now()) > 0 ? codes.slice() : current.codigos });
      },
      recordGrade(id, scores) {
        return update(id, current => {
          if (current.estado === "entregado") return current;
          if (!current.entrega_iniciada) throw new Error("La entrega aún no se ha iniciado.");
          return { ...current, estado: "entregado", puntajes: scores.slice(), total: scores.reduce((sum, score) => sum + score, 0) };
        });
      },
    };
  }

  function mountSession(container, { attempt, exam, session, onSubmit, run, animate = false, now = Date.now }) {
    const doc = container.ownerDocument;
    const view = doc.defaultView;
    const abort = new AbortController();
    const { signal } = abort;
    function make(tag, text, css) {
      const node = doc.createElement(tag);
      if (text !== undefined) node.textContent = text;
      if (css) node.className = css;
      return node;
    }
    function button(text) {
      const control = make("button", text, "code-btn");
      control.type = "button";
      return control;
    }
    const frame = make("section", undefined, "certamen-frame");
    const header = make("header", undefined, "certamen-header");
    const brand = make("span", "LibroInteractivo", "certamen-brand");
    const book = doc.querySelector(".brand-link .sidebar-icon")?.cloneNode(true);
    if (book) brand.prepend(book);
    const status = make("span", "Guardado");
    status.className = "certamen-save-status";
    status.setAttribute("role", "status");
    const timeBox = make("div", undefined, "certamen-clock");
    timeBox.append(make("span", "Tiempo restante"));
    const timer = make("time");
    timer.setAttribute("role", "timer");
    timer.setAttribute("aria-label", "Tiempo restante");
    const live = make("span", undefined, "certamen-live");
    live.setAttribute("aria-live", "polite");
    const submit = button("Entregar");
    const github = doc.querySelector('.topbar a[href="https://github.com/nicojjl/python-book-es"]')?.cloneNode(true);
    timeBox.append(timer);
    header.append(brand, status, timeBox, live, submit);
    if (github) header.append(github);
    const title = make("h1", exam.titulo);
    const breadcrumb = make("p", `Certámenes / ${exam.titulo}`, "certamen-breadcrumb");
    const choices = make("div", undefined, "certamen-choices");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", "Problemas");
    const body = make("div", undefined, "certamen-problem");
    const label = make("label", "Python");
    const editor = make("textarea", undefined, "code-editor");
    editor.id = "certamen-editor";
    label.htmlFor = editor.id;
    editor.spellcheck = false;
    const runButton = button("Ejecutar");
    runButton.id = "certamen-editor-run";
    const editorBar = make("div", undefined, "certamen-panel-title");
    editorBar.append(label, runButton);
    const editorPanel = make("section", undefined, "certamen-panel");
    const inputLabel = make("label", "Entrada de prueba");
    const testPanel = make("section", undefined, "certamen-panel certamen-test-panel");
    const input = make("textarea", undefined, "certamen-input");
    input.id = "certamen-stdin";
    inputLabel.htmlFor = input.id;
    input.rows = 2;
    function fitInput() {
      input.rows = Math.max(2, input.value.split("\n").length);
    }
    input.addEventListener("input", fitInput, { signal });
    const terminal = make("pre", "La salida aparecerá aquí.");
    terminal.setAttribute("aria-label", "Terminal");
    terminal.setAttribute("role", "log");
    const dialog = make("dialog", undefined, "certamen-dialog");
    const confirmTitle = make("h2", "¿Entregar el certamen?", "certamen-dialog-title");
    confirmTitle.id = "certamen-submit-title";
    dialog.setAttribute("aria-labelledby", confirmTitle.id);
    const dialogBody = make("div", undefined, "certamen-dialog-body");
    dialogBody.append(make("p", "Al entregar se calificarán ambos problemas y finalizará este intento."));
    const dialogActions = make("div", undefined, "certamen-dialog-actions");
    const cancel = button("Seguir trabajando");
    const confirm = button("Entregar certamen");
    confirm.classList.add("run-btn");
    dialogActions.append(cancel, confirm);
    dialog.append(confirmTitle, dialogBody, dialogActions);
    const terminalPanel = make("section", undefined, "certamen-panel certamen-terminal");
    terminalPanel.append(make("h2", "Terminal", "certamen-panel-title"), terminal);
    editorPanel.append(editorBar, editor);
    testPanel.append(inputLabel, input);
    const workspace = make("div", undefined, "certamen-workspace");
    const execution = make("div", undefined, "certamen-execution");
    execution.append(editorPanel, testPanel, terminalPanel);
    const reading = make("div", undefined, "certamen-reading");
    const exampleCard = make("section", undefined, "certamen-example-card");
    reading.append(body, exampleCard);
    workspace.append(reading, execution);
    frame.append(header, breadcrumb, title, choices, workspace, dialog);
    container.replaceChildren(frame);
    // Move the existing controls so their listeners, labels and stored preferences are shared.
    const restoreControls = ["theme-toggle", "fov-toggle"].flatMap(id => {
      const control = doc.getElementById(id)?.parentElement;
      if (!control) return [];
      const place = doc.createComment(id);
      control.before(place);
      header.insertBefore(control, github || null);
      if (id === "theme-toggle") {
        control.querySelector("button").addEventListener("click", () => root.PyBook.theme.closeFovMenu(), { signal });
      }
      return [() => place.replaceWith(control)];
    });
    const highlighted = root.PyBook?.setupHighlightedEditor?.(editor);

    let index = 0;
    let codes = attempt.codigos.slice();
    let last = remaining(attempt, now());
    let submitting = false;
    let automaticSubmission = false;
    let dirty = false;
    let lastRun = 0;
    function save() {
      if (!dirty || submitting || remaining(attempt, now()) === 0) return;
      codes[index] = editor.value;
      try {
        session.save(attempt.id, codes);
        dirty = false;
        status.textContent = "Guardado";
      } catch (error) { status.textContent = error.message; }
    }
    function finish() {
      if (submitting) return;
      submitting = true;
      if (dialog.open) dialog.close();
      [editor, input, runButton, submit].forEach(node => { node.disabled = true; });
      codes[index] = editor.value;
      Promise.resolve().then(() => session.freeze(attempt.id, codes)).then(onSubmit).catch(error => {
        if (signal.aborted) return;
        status.textContent = error.message;
        submitting = false;
        submit.disabled = false;
      });
    }
    function tick() {
      const seconds = remaining(attempt, now());
      timer.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
      const warning = warnings.filter(value => last > value && seconds <= value).at(-1);
      if (warning && seconds) live.textContent = `Quedan ${warning / 60} minutos.`;
      last = seconds;
      if ((seconds === 0 || attempt.entrega_iniciada) && !automaticSubmission) {
        automaticSubmission = true;
        finish();
      }
    }
    const buttons = exam.problemas.map((_, number) => button(`Problema ${number + 1}`));
    function select(next) {
      save();
      index = next;
      lastRun += 1;
      runButton.disabled = submitting;
      terminal.textContent = "La salida aparecerá aquí.";
      const problem = exam.problemas[index];
      inputLabel.textContent = problem.variables?.length
        ? `Valores de prueba (uno por línea: ${problem.variables.join(", ")})`
        : "Entrada de prueba";
      const markup = new view.DOMParser().parseFromString(problem.enunciado_html_seguro, "text/html");
      body.replaceChildren(make("h2", problem.titulo),
        make("span", `Problema ${index + 1} · ${exam.titulo.split(" · ").at(-1)}`, "certamen-problem-tag"),
        ...markup.body.childNodes);
      const examples = Array.from(body.children).slice(-4);
      exampleCard.replaceChildren();
      exampleCard.hidden = examples.map(node => node.tagName).join(" ") !== "P PRE P PRE";
      if (examples.map(node => node.tagName).join(" ") === "P PRE P PRE") {
        const pair = make("div", undefined, "certamen-examples");
        for (let j = 0; j < 4; j += 2) {
          const column = make("section");
          column.append(examples[j], examples[j + 1]);
          pair.append(column);
        }
        exampleCard.append(make("h2", "Ejemplo de entrada y salida"), pair);
      }
      if (problem.imagenSvg) {
        const svg = new view.DOMParser().parseFromString(problem.imagenSvg, "image/svg+xml").documentElement;
        body.append(doc.importNode(svg, true));
      }
      editor.value = codes[index];
      highlighted?.sync();
      input.value = (problem.entradaEjemplo || []).join("\n");
      fitInput();
      buttons.forEach((control, i) => control.setAttribute("aria-pressed", String(index === i)));
    }
    buttons.forEach((control, i) => control.addEventListener("click", () => select(i), { signal }));
    choices.append(...buttons);
    select(0);
    editor.addEventListener("input", () => {
      codes[index] = editor.value;
      dirty = true;
      status.textContent = "Pendiente de guardar";
    }, { signal });
    runButton.addEventListener("click", async () => {
      const token = ++lastRun;
      runButton.disabled = true;
      try {
        const result = await run(editor.value, input.value.split(/\r?\n/), exam.problemas[index]);
        if (!signal.aborted && token === lastRun && !submitting) terminal.textContent = result;
      } catch (error) {
        if (!signal.aborted && token === lastRun) terminal.textContent = error.message;
      } finally {
        if (token === lastRun && !submitting) runButton.disabled = false;
      }
    }, { signal });
    editor.addEventListener("keydown", event => {
      if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        runButton.click();
      }
    }, { signal });
    submit.addEventListener("click", () => {
      if (attempt.entrega_iniciada || !remaining(attempt, now())) finish();
      else { dialog.showModal(); cancel.focus(); }
    }, { signal });
    cancel.addEventListener("click", () => dialog.close(), { signal });
    confirm.addEventListener("click", finish, { signal });
    dialog.addEventListener("close", () => { if (!submitting) submit.focus(); }, { signal });
    dialog.addEventListener("keydown", event => {
      if (event.key !== "Tab") return;
      event.preventDefault();
      (doc.activeElement === cancel ? confirm : cancel).focus();
    }, { signal });
    view.addEventListener("focus", tick, { signal });
    doc.addEventListener("visibilitychange", tick, { signal });
    view.addEventListener("pagehide", save, { signal });
    const clock = view.setInterval(tick, 250);
    const autosave = view.setInterval(save, 2000);
    if (animate && !view.matchMedia("(prefers-reduced-motion: reduce)").matches && !doc.documentElement.hasAttribute("data-motion-off")) {
      const overlay = make("div", exam.titulo, "certamen-intro");
      overlay.setAttribute("aria-hidden", "true");
      frame.append(overlay);
      const opening = view.setTimeout(() => overlay.remove(), 2000);
      signal.addEventListener("abort", () => view.clearTimeout(opening), { once: true });
    }
    tick();
    return () => {
      save();
      abort.abort();
      view.clearInterval(clock);
      view.clearInterval(autosave);
      root.PyBook?.theme?.closeThemeMenu();
      root.PyBook?.theme?.closeFovMenu();
      restoreControls.forEach(restore => restore());
    };
  }

  return { createSession, mountSession, remaining };
});
