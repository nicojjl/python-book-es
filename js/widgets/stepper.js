(function () {
  "use strict";

  const PyBook = window.PyBook;
  const storageKey = "pybook_animation_progress_v1";

  function record(id, correct) {
    const saved = PyBook.storage.get(storageKey, null);
    const byId = saved?.version === 1 && saved.byId ? saved.byId : {};
    const prior = byId[id] || { attempts: 0, correct: 0 };
    PyBook.storage.set(storageKey, { version: 1, byId: {
      ...byId, [id]: { attempts: prior.attempts + 1, correct: prior.correct + Number(correct) },
    } });
  }

  function text(tag, content, className) {
    const node = document.createElement(tag);
    node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function renderData(host, animation, step) {
    const kind = step.kind || animation.kind;
    if (kind === "trace") {
      const code = text("ol", "", "stepper-code");
      animation.code.forEach((line, index) => {
        const item = text("li", "");
        item.append(text("code", line));
        if (index + 1 === step.line) item.setAttribute("aria-current", "step");
        code.append(item);
      });
      const variables = text("dl", "", "stepper-vars");
      for (const [name, value] of Object.entries(step.vars || {})) {
        variables.append(text("dt", name), text("dd", String(value)));
      }
      for (const [label, view] of [
        ["Código", code],
        ["Variables", variables.children.length ? variables : text("p", "Sin variables todavía.")],
        ["Salida", text("pre", step.out || "Sin salida todavía.")],
      ]) {
        const panel = text("section", "", "stepper-panel");
        panel.append(text("h4", label), view);
        if (label === "Salida" && step.waiting) {
          const waiting = text("p", "Esperando entrada ");
          const cursor = text("span", "▌", "stepper-input-cursor");
          cursor.setAttribute("aria-hidden", "true");
          waiting.append(cursor);
          panel.append(waiting);
        }
        host.append(panel);
      }
      return;
    }

    if (step.order) {
      renderOrder(host, step.order);
      return;
    }
    if (kind === "flow" || kind === "timeline") {
      const list = text("ol", "", "stepper-" + kind);
      const endTime = kind === "timeline" ? Math.max(...step.items.map(({ end }) => end)) : 0;
      step.items.forEach(({ label, detail, active, start, end, underline }, index) => {
        const item = text("li", "");
        if (kind === "flow" && index > 0) {
          const arrow = text("span", "↓", "stepper-flow-arrow");
          arrow.setAttribute("aria-hidden", "true");
          item.append(arrow);
        }
        const description = text("span", detail);
        if (underline) {
          const offset = detail.indexOf(underline);
          description.replaceChildren(detail.slice(0, offset), text("u", underline), detail.slice(offset + underline.length));
        }
        item.append(text("strong", label), description);
        if (kind === "timeline") {
          const bar = text("div", "", "stepper-track");
          const segment = text("span", "", "stepper-segment");
          segment.style.marginInlineStart = (start * 100 / endTime) + "%";
          segment.style.width = ((end - start) * 100 / endTime) + "%";
          bar.setAttribute("aria-hidden", "true");
          bar.append(segment);
          item.append(text("span", "De " + start + " a " + end), bar);
        }
        if (active) item.setAttribute("aria-current", "step");
        list.append(item);
      });
      host.append(list);
      if (animation.tableAlternative) {
        const timeline = kind === "timeline";
        const alternative = text("details", "", "stepper-alternative");
        alternative.append(text("summary", "Ver este paso en tabla"));
        const columns = ["Etapa", "Detalle", ...(timeline ? ["Inicio", "Fin"] : []), "Estado"];
        const rows = step.items.map(({ label, detail, active, start, end }) =>
          [label, detail, ...(timeline ? [start, end] : []), active ? "En foco" : ""]);
        renderTable(alternative, columns, rows);
        host.append(alternative);
      }
      return;
    }

    if (kind === "compare") {
      for (const { label, detail, active } of step.items) {
        const panel = text("section", "", "stepper-panel");
        const value = text("pre", detail);
        if (active) value.classList.add("stepper-shared-value");
        panel.append(text("h4", label), value);
        host.append(panel);
      }
      return;
    }

    renderTable(host, step.columns, step.rows);
  }

  function renderTable(host, columns, rows) {
    const table = document.createElement("table");
    const head = table.createTHead().insertRow();
    for (const label of columns) {
      const cell = text("th", label);
      cell.scope = "col";
      head.append(cell);
    }
    const body = table.createTBody();
    for (const row of rows) {
      const rowNode = body.insertRow();
      for (const value of row) rowNode.insertCell().textContent = String(value);
    }
    const tableFrame = text("div", "", "stepper-table");
    tableFrame.tabIndex = 0;
    tableFrame.setAttribute("aria-label", "Tabla de este paso");
    tableFrame.append(table);
    host.append(tableFrame);
  }

  function renderOrder(host, tasks) {
    const order = [...tasks];
    const list = text("ol", "", "stepper-order");
    const status = text("p", "", "stepper-status");
    status.setAttribute("role", "status");
    const check = text("button", "Comprobar orden", "code-btn");
    check.type = "button";
    const panel = text("div", "", "stepper-order-panel");
    panel.append(list, check, status);
    host.append(panel);

    function draw(focusIndex = -1, direction = 0) {
      list.replaceChildren();
      order.forEach(({ label }, index) => {
        const row = text("li", "");
        row.append(text("span", label));
        for (const [offset, arrow, action] of [[-1, "↑", "Subir"], [1, "↓", "Bajar"]]) {
          const control = text("button", arrow, "code-btn");
          control.type = "button";
          control.setAttribute("aria-label", action + " " + label);
          const target = index + offset;
          control.disabled = target < 0 || target >= order.length;
          control.addEventListener("click", () => {
            [order[index], order[target]] = [order[target], order[index]];
            status.textContent = "Paso movido a la posición " + (target + 1) + ".";
            draw(target, offset);
          });
          row.append(control);
        }
        list.append(row);
      });
      if (focusIndex >= 0) {
        const controls = Array.from(list.children[focusIndex].querySelectorAll("button"));
        (controls.find((control, index) => index === Number(direction > 0) && !control.disabled)
          || controls.find((control) => !control.disabled))?.focus();
      }
    }

    check.addEventListener("click", () => {
      const positions = new Map(order.map((task, index) => [task.id, index]));
      let correct = true;
      order.forEach((task, index) => {
        const missing = task.requires.filter((id) => positions.get(id) > index);
        const row = list.children[index];
        row.querySelector(".stepper-order-result")?.remove();
        row.dataset.result = missing.length ? "wrong" : "right";
        correct &&= missing.length === 0;
        row.append(text("small", missing.length
          ? "✗ Falta un paso anterior: " + missing.map((id) => order[positions.get(id)].label).join(", ")
          : "✓ Requisitos en orden", "stepper-order-result"));
      });
      status.textContent = correct ? "Orden válido. Todos los requisitos están en orden." : "Revisa los pasos marcados.";
    });
    draw();
  }

  function mountStepper(root, animation) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    root.replaceChildren();
    root.tabIndex = 0;
    root.setAttribute("role", "region");
    root.setAttribute("aria-label", animation.title);
    const controls = text("div", "", "stepper-controls");
    const progress = text("div", "", "stepper-controls stepper-markers");
    progress.setAttribute("role", "group");
    progress.setAttribute("aria-label", "Elegir paso");
    const view = text("div", "", "stepper-view");
    const question = text("div", "");
    const announcement = text("p", "", "stepper-status");
    announcement.setAttribute("role", "status");
    announcement.setAttribute("aria-live", "polite");
    announcement.setAttribute("aria-atomic", "true");
    const feedback = text("p", "");
    feedback.setAttribute("role", "status");
    const transcript = text("details", "", "stepper-alternative stepper-transcript");
    const transcriptList = document.createElement("ol");
    const transcriptItems = animation.steps.map((step, i) => {
      const item = text("li", "Paso " + (i + 1) + ": " + (step.textAlternative || step.say));
      transcriptList.append(item);
      return item;
    });
    transcript.append(text("summary", "Versión textual completa (paso a paso)"), transcriptList);
    root.append(text("p", animation.eyebrow || "Python · Animación didáctica", "stepper-eyebrow"), text("h3", animation.title), controls, progress, view, announcement, question, feedback, transcript);

    let index = 0;
    let timer;
    const decisions = new Map();
    const locked = (i) => Boolean(animation.steps[i].predict && !decisions.has(i));
    const motionOff = () => reducedMotion.matches || document.documentElement.hasAttribute("data-motion-off");
    const playbackBlocked = () => motionOff() && !animation.allowStepPlayback;
    const button = (label, action) => {
      const node = text("button", label, "code-btn");
      node.type = "button";
      node.addEventListener("click", action);
      return node;
    };
    const prev = button("Anterior", () => go(index - 1));
    const next = button("Siguiente", () => go(index + 1));
    const play = button("Reproducir", togglePlayback);
    const restart = button("Reiniciar", () => { pause(); speed.value = "1"; decisions.clear(); go(0); });
    const speed = document.createElement("select");
    for (const rate of [0.5, 1, 2]) speed.append(new Option(rate + "×", rate));
    speed.value = "1";
    prev.classList.add("stepper-prev");
    next.classList.add("stepper-next");
    play.classList.add("stepper-play");
    play.setAttribute("aria-pressed", "false");
    restart.classList.add("stepper-restart");
    const speedLabel = text("label", "Velocidad ", "stepper-speed");
    speedLabel.append(speed);
    speed.addEventListener("change", () => { if (timer) { pause(); togglePlayback(); } });
    controls.append(prev, next, play, restart, speedLabel);
    const markers = animation.steps.map((_, i) => {
      const marker = button(String(i + 1), () => go(i));
      marker.setAttribute("aria-label", "Paso " + (i + 1));
      progress.append(marker);
      return marker;
    });

    function pause() {
      clearInterval(timer);
      timer = undefined;
      play.textContent = "Reproducir";
      play.classList.remove("stepper-playing");
      play.setAttribute("aria-pressed", "false");
    }

    function togglePlayback() {
      if (timer) return pause();
      if (playbackBlocked() || locked(index)) return;
      if (index === animation.steps.length - 1) {
        if (!animation.allowStepPlayback) return;
        go(0);
      }
      play.textContent = "Pausar";
      play.classList.add("stepper-playing");
      play.setAttribute("aria-pressed", "true");
      timer = setInterval(() => {
        if (!root.isConnected || playbackBlocked()) {
          pause();
          syncControls();
          return;
        }
        go(index + 1, true);
      }, 1800 / Number(speed.value));
    }

    function go(target, playing = false) {
      if (!playing) pause();
      let bounded = Math.max(0, Math.min(target, animation.steps.length - 1));
      for (let i = index; i < bounded; i++) {
        if (locked(i)) { bounded = i; break; }
      }
      index = bounded;
      if (locked(index) || index === animation.steps.length - 1) pause();
      draw();
    }

    function syncControls() {
      const last = index === animation.steps.length - 1;
      prev.disabled = index === 0;
      next.disabled = last || locked(index);
      play.disabled = animation.steps.length < 2 || (last && !animation.allowStepPlayback) || locked(index) || playbackBlocked();
    }

    function draw() {
      const step = animation.steps[index];
      const tableOpen = view.querySelector(".stepper-alternative")?.open;
      view.replaceChildren();
      renderData(view, animation, step);
      const alternative = view.querySelector(".stepper-alternative");
      if (alternative && tableOpen) alternative.open = true;
      if (step.textAlternative) {
        const textAlt = text("details", "", "stepper-alternative stepper-text-alternative");
        textAlt.append(text("summary", "Explicación textual equivalente"), text("p", step.textAlternative));
        view.append(textAlt);
      }
      announcement.replaceChildren(
        text("strong", "Paso " + (index + 1) + " de " + animation.steps.length),
        ". " + step.say
      );
      markers.forEach((marker, i) => {
        if (i === index) marker.setAttribute("aria-current", "step");
        else marker.removeAttribute("aria-current");
      });
      transcriptItems.forEach((item, i) => {
        if (i === index) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });
      syncControls();
      question.replaceChildren();
      feedback.textContent = "";
      if (!step.predict) return;
      const { q, options, answer, why } = step.predict;
      question.append(text("p", q));
      if (decisions.has(index)) {
        feedback.textContent = decisions.get(index) + " " + why;
        return;
      }
      function respond(choice) {
        if (choice !== null) record(animation.progressId || animation.id, choice === answer);
        decisions.set(index, choice === null ? "Predicción omitida." : choice === answer ? "✓ Correcto." : "✗ Revisa el resultado.");
        draw();
        (next.disabled ? restart : next).focus();
      }
      options.forEach((label, choice) => question.append(button(label, () => respond(choice))));
      question.append(button("Saltar", () => respond(null)));
    }

    const syncMotion = () => {
      if (motionOff()) pause();
      syncControls();
    };
    const settings = new MutationObserver(syncMotion);
    settings.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion-off"] });
    reducedMotion.addEventListener("change", syncMotion);
    const lifecycle = new MutationObserver(() => {
      if (root.isConnected) return;
      pause();
      lifecycle.disconnect();
      settings.disconnect();
      reducedMotion.removeEventListener("change", syncMotion);
    });
    lifecycle.observe(root.closest("#chapter-article") || root.parentElement, { childList: true, subtree: true });
    root.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches("select")) return;
      if (event.key === "ArrowLeft") go(index - 1);
      else if (event.key === "ArrowRight") go(index + 1);
      else if (event.key === "Home") go(0);
      else if (event.key === " " && event.target === root) togglePlayback();
      else return;
      event.preventDefault();
      event.stopPropagation();
    });
    draw();
  }

  PyBook.mountStepper = mountStepper;

  PyBook.widgets.register("stepper", () => {
    for (const root of document.querySelectorAll(".pb-stepper[data-anim]")) {
      if (root.dataset.loaded) continue;
      const id = root.dataset.anim;
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(id)) continue;
      const file = "data/anim/" + id.split("-")[0] + ".json";
      const version = PyBook._ctx?.manifest?.assetHashes?.[file];
      root.dataset.loaded = "true";
      fetch(version ? file + "?v=" + encodeURIComponent(version) : file)
        .then((response) => {
          if (!response.ok) throw new Error("HTTP " + response.status);
          return response.json();
        })
        .then((animations) => {
          if (!root.isConnected) return;
          const animation = animations.find((item) => item.id === id);
          if (!animation) throw new Error("Animación ausente");
          mountStepper(root, animation);
        })
        .catch(() => root.replaceChildren(text("p", "No se pudo cargar la actividad. Vuelve a abrir la lección para reintentar.")));
    }
  });
})();
