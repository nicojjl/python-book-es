(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  const { html } = PyBook;
  const registry = new Map();
  PyBook.widgets = {
    register(key, mountFn) {
      if (!key || typeof mountFn !== "function") return;
      const list = registry.get(key) || [];
      list.push(mountFn);
      registry.set(key, list);
    },
    has(key) {
      return registry.has(key);
    },
    list() {
      return [...registry.keys()];
    },
    mount(keys) {
      const targets = Array.isArray(keys) && keys.length ? keys : [...registry.keys()];
      for (const k of targets) {
        const fns = registry.get(k);
        if (fns) {
          for (const fn of fns) fn();
        }
      }
    }
  };

  let flowSimTimers = [];
  let activeIntervals = [];

  function registerTimeout(fn, ms) {
    const id = setTimeout(fn, ms);
    flowSimTimers.push(id);
    return id;
  }

  function registerInterval(fn, ms) {
    const id = setInterval(fn, ms);
    activeIntervals.push(id);
    return id;
  }

  function clearWidgetTimers() {
    flowSimTimers.forEach((t) => clearTimeout(t));
    flowSimTimers = [];
    activeIntervals.forEach((i) => clearInterval(i));
    activeIntervals = [];
  }


  function setupCheatAndPrint(dlId, printId, filename, lines) {
    const pBtn = document.getElementById(printId);
    if (pBtn) pBtn.addEventListener("click", () => window.print());
    const dBtn = document.getElementById(dlId);
    if (dBtn) {
      dBtn.addEventListener("click", () => {
        const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  }

  function esc(s) {
    return typeof PyBook.escapeHtml === "function"
      ? PyBook.escapeHtml(s)
      : String(s)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
  }

  function hl(s) {
    return typeof PyBook.highlightPython === "function" ? PyBook.highlightPython(s) : esc(s);
  }

  function setupCheat(dlId, printId, filename, lines) {
    const pBtn = document.getElementById(printId);
    if (pBtn) pBtn.addEventListener("click", () => window.print());
    const dBtn = document.getElementById(dlId);
    if (dBtn) {
      dBtn.addEventListener("click", () => {
        const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  }

  /* ========================================================================
     1. COMPONENTE REUTILIZABLE: Terminal Simulada (venv, pip, git)
     ======================================================================== */
  function createSimTerminal(container, opts = {}) {
    if (!container) return null;
    const state = {
      venvActive: false,
      packages: ["pip==24.0"],
      gitInit: false,
      branch: "main",
      branches: { main: ["c0: Inicial"] },
      staged: [],
      history: []
    };

    const promptStr = () =>
      (state.venvActive ? "(.venv) " : "") +
      (state.gitInit ? `~/proyecto (${state.branch})$` : "~/proyecto$");

    container.innerHTML = `
      <span class="sim-badge">Simulación: en tu computador real esto lo ejecutarías en la terminal</span>
      <div class="sim-terminal">
        <div class="sim-term-log"></div>
        <div class="sim-term-row">
          <span class="sim-term-prompt"></span>
          <input type="text" class="sim-term-input" aria-label="${esc(opts.placeholder || "Terminal simulada: escribe un comando y pulsa Enter")}" placeholder="${esc(opts.placeholder || "Escribe un comando y pulsa Enter...")}" />
        </div>
      </div>
      ${opts.quickBtns ? `<div class="demo-controls" style="margin-top:8px;flex-wrap:wrap;gap:6px;">${opts.quickBtns.map((b) => `<button type="button" class="code-btn" data-qcmd="${esc(b)}">${esc(b)}</button>`).join("")}</div>` : ""}
    `;

    const logEl = container.querySelector(".sim-term-log");
    const promptEl = container.querySelector(".sim-term-prompt");
    const inputEl = container.querySelector(".sim-term-input");

    const append = (line) => {
      logEl.textContent += (logEl.textContent ? "\n" : "") + line;
      logEl.scrollTop = logEl.scrollHeight;
    };

    const runCmd = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      append(`${promptStr()} ${cmd}`);
      state.history.push(cmd);

      if (cmd === "python -m venv .venv" || cmd === "python3 -m venv .venv") {
        append("Entorno virtual '.venv' creado correctamente.");
      } else if (cmd.includes("activate")) {
        state.venvActive = true;
        append("Entorno (.venv) activado.");
      } else if (cmd.startsWith("pip install ")) {
        const pkg = cmd.replace("pip install ", "").trim();
        state.packages.push(`${pkg}==1.0.0`);
        append(`Successfully installed ${pkg}-1.0.0`);
      } else if (cmd === "pip list") {
        append("Package    Version\n---------- -------\n" + state.packages.map((p) => p.replace("==", "   ")).join("\n"));
      } else if (cmd.startsWith("pip freeze")) {
        append(state.packages.join("\n"));
      } else if (cmd === "git init") {
        state.gitInit = true;
        append("Initialized empty Git repository in ~/proyecto/.git/");
      } else if (cmd === "git status") {
        append(state.gitInit ? `On branch ${state.branch}\nStaged: ${state.staged.length ? state.staged.join(", ") : "(ninguno)"}` : "fatal: not a git repository");
      } else if (cmd.startsWith("git add ")) {
        const f = cmd.replace("git add ", "").trim();
        state.staged.push(f);
        append(`Agregado al área de preparación (staging): ${f}`);
      } else if (cmd.startsWith("git commit -m ")) {
        const msg = cmd.replace("git commit -m ", "").replace(/^["']|["']$/g, "");
        const id = "c" + state.branches[state.branch].length;
        state.branches[state.branch].push(`${id}: ${msg}`);
        state.staged = [];
        append(`[${state.branch} ${id}] ${msg}`);
      } else if (cmd.startsWith("git branch ") || cmd.startsWith("git switch -c ") || cmd.startsWith("git checkout -b ")) {
        const br = cmd.split(/\s+/).pop();
        if (!state.branches[br]) state.branches[br] = [...state.branches[state.branch]];
        state.branch = br;
        append(`Switched to branch '${br}'`);
      } else if (cmd.startsWith("git switch ") || cmd.startsWith("git checkout ")) {
        const br = cmd.split(/\s+/).pop();
        if (state.branches[br]) {
          state.branch = br;
          append(`Switched to branch '${br}'`);
        } else {
          append(`error: pathspec '${br}' did not match any branch`);
        }
      } else if (cmd.startsWith("git merge ")) {
        const src = cmd.replace("git merge ", "").trim();
        if (state.branches[src]) {
          state.branches[state.branch].push(`merge(${src})`);
          append(`Merge made by the 'ort' strategy (${src} -> ${state.branch}).`);
        }
      } else if (cmd === "git log") {
        append([...state.branches[state.branch]].reverse().join("\n"));
      } else {
        append(`Comando simulado reconocido: '${cmd}' (usa comandos de venv, pip o git).`);
      }

      promptEl.textContent = promptStr();
      if (typeof opts.onUpdate === "function") opts.onUpdate(state);
    };

    promptEl.textContent = promptStr();
    if (opts.welcome) append(opts.welcome);

    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const v = inputEl.value;
        inputEl.value = "";
        runCmd(v);
      }
    });
    container.querySelectorAll("button[data-qcmd]").forEach((b) => {
      b.addEventListener("click", () => runCmd(b.dataset.qcmd));
    });

    return { runCmd, state };
  }

  /* ========================================================================
     2. COMPONENTE REUTILIZABLE: Animador de Algoritmos
     ======================================================================== */
  function createAlgoAnimator(container, opts) {
    if (!container) return;
    let frames = opts.buildFrames();
    let idx = 0;
    let timer = null;
    let speedMs = 450;

    const draw = () => {
      if (!container.isConnected) {
        if (timer) clearInterval(timer);
        return;
      }
      const f = frames[idx] || frames[0];
      const maxVal = Math.max(...f.arr, 1);
      container.innerHTML = `
        <div class="demo-controls" style="flex-wrap:wrap;gap:6px;margin-bottom:8px;">
          <button type="button" class="code-btn" id="aa-play">▶ Play</button>
          <button type="button" class="code-btn" id="aa-pause">⏸ Pausa</button>
          <button type="button" class="code-btn" id="aa-step">Paso</button>
          <button type="button" class="code-btn" id="aa-reset">↺ Reiniciar</button>
          <select id="aa-speed" aria-label="Velocidad de la animación" style="padding:4px 6px;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;">
            <option value="500" ${speedMs === 500 ? "selected" : ""}>1x</option>
            <option value="250" ${speedMs === 250 ? "selected" : ""}>2x</option>
            <option value="120" ${speedMs === 120 ? "selected" : ""}>4x</option>
          </select>
          <span style="font-size:0.85em;">Comparaciones: <strong>${f.cmp}</strong> · Intercambios: <strong>${f.swap}</strong></span>
        </div>
        <div class="algo-bars">
          ${f.arr
            .map((v, i) => {
              const cls = f.done?.includes(i)
                ? "is-done"
                : f.swapIdx?.includes(i)
                  ? "is-swap"
                  : f.cmpIdx?.includes(i)
                    ? "is-cmp"
                    : "";
              return `<div class="algo-bar ${cls}" style="height:${Math.round((v / maxVal) * 100)}%">${v}</div>`;
            })
            .join("")}
        </div>
        <div role="status" aria-live="polite" style="margin-top:6px;font-size:0.88em;color:var(--viz-pos);">${esc(f.note || "")}</div>
        ${
          opts.codeLines
            ? `<pre style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--bg);font-size:0.82em;overflow-x:auto;">${opts.codeLines
                .map(
                  (ln, li) =>
                    `<div style="padding:1px 4px;${f.line === li + 1 ? "background:var(--accent-soft);font-weight:700;" : ""}">${esc(ln)}</div>`
                )
                .join("")}</pre>`
            : ""
        }
      `;
      container.querySelector("#aa-play")?.addEventListener("click", () => {
        if (timer) clearInterval(timer);
        timer = setInterval(() => {
          if (idx < frames.length - 1) {
            idx += 1;
            draw();
          } else {
            clearInterval(timer);
            timer = null;
          }
        }, speedMs);
      });
      container.querySelector("#aa-pause")?.addEventListener("click", () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      });
      container.querySelector("#aa-step")?.addEventListener("click", () => {
        if (idx < frames.length - 1) {
          idx += 1;
          draw();
          container.querySelector("#aa-step")?.focus();
        }
      });
      container.querySelector("#aa-reset")?.addEventListener("click", () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        frames = opts.buildFrames();
        idx = 0;
        draw();
        container.querySelector("#aa-reset")?.focus();
      });
      container.querySelector("#aa-speed")?.addEventListener("change", (e) => {
        speedMs = Number(e.target.value);
      });
    };
    draw();
  }

  /* ========================================================================
     3. COMPONENTE REUTILIZABLE: Probador de Regex (Pyodide re)
     ======================================================================== */
  function explainRegexTokens(pat) {
    const tokens = [
      ["\\d", "Dígito (0-9)"],
      ["\\w", "Carácter de palabra (letra, dígito o _)"],
      ["\\s", "Espacio en blanco"],
      ["\\b", "Límite de palabra"],
      ["(?P<", "Grupo con nombre"],
      ["(?=", "Lookahead positivo"],
      ["+", "1 o más repeticiones"],
      ["*", "0 o más repeticiones"],
      ["?", "0 o 1 (o cuantificador perezoso)"],
      ["^", "Inicio de cadena/línea"],
      ["$", "Fin de cadena/línea"]
    ];
    const found = tokens.filter(([tok]) => pat.includes(tok)).map(([t, d]) => `${t}: ${d}`);
    return found.length ? found.join(" · ") : "Coincidencia literal de caracteres.";
  }

  function createRegexTester(container, opts = {}) {
    if (!container) return;
    container.innerHTML = html`
      <div class="demo-controls" style="flex-wrap:wrap;gap:8px;align-items:center;">
        <input id="rx-pat" aria-label="Patrón de expresión regular" value="${(opts.pattern || "\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b")}" style="flex:1;min-width:220px;padding:6px 8px;font-family:monospace;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;" />
        <label style="font-size:0.85em;"><input type="checkbox" id="rx-ign" aria-label="Ignorar mayúsculas y minúsculas (re.IGNORECASE)" /> IGNORECASE</label>
        <button type="button" class="code-btn" id="rx-run">▶ Probar con Python re</button>
      </div>
      <textarea id="rx-text" aria-label="Texto de prueba para la expresión regular" rows="3" style="width:100%;margin-top:8px;padding:8px;font-family:monospace;border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:4px;">${(opts.text || "Contacto: ana@python.org o soporte@empresa.cl para dudas.")}</textarea>
      <div id="rx-explain" style="margin-top:6px;font-size:0.84em;color:var(--fg-muted);"></div>
      <div id="rx-hl" class="rx-highlight" style="margin-top:8px;"></div>
      <pre id="rx-groups" style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--code-card-bg);font-size:0.84em;white-space:pre-wrap;"></pre>
    `;

    const patEl = container.querySelector("#rx-pat");
    const textEl = container.querySelector("#rx-text");
    const ignEl = container.querySelector("#rx-ign");
    const expEl = container.querySelector("#rx-explain");
    const hlEl = container.querySelector("#rx-hl");
    const grpEl = container.querySelector("#rx-groups");

    const run = async () => {
      const pat = patEl.value;
      const txt = textEl.value;
      expEl.textContent = "Explicación: " + explainRegexTokens(pat);
      const flags = ignEl.checked ? "re.IGNORECASE" : "0";
      const py = `import json, re\npat = ${JSON.stringify(pat)}\ntxt = ${JSON.stringify(txt)}\nres = []\nfor m in re.finditer(pat, txt, ${flags}):\n    res.append({"start": m.start(), "end": m.end(), "match": m.group(0), "groups": list(m.groups()), "named": m.groupdict()})\nprint(json.dumps(res, ensure_ascii=False))`;
      const r = await PyBook.runPythonCode(py, []);
      if (!r.ok) {
        hlEl.textContent = "Error en patrón: " + r.output;
        grpEl.textContent = "";
        return;
      }
      try {
        const matches = JSON.parse(r.rawOutput.trim() || "[]");
        const segments = [];
        let cursor = 0;
        for (const m of matches) {
          segments.push(txt.slice(cursor, m.start), html`<span class="rx-match">${txt.slice(m.start, m.end)}</span>`);
          cursor = m.end;
        }
        segments.push(txt.slice(cursor));
        hlEl.innerHTML = html`${txt ? segments : "(texto vacío)"}`;
        grpEl.textContent = matches.length
          ? matches.map((m, i) => `#${i + 1}: "${m.match}" | grupos=${JSON.stringify(m.groups)}`).join("\n")
          : "Sin coincidencias.";
      } catch {
        hlEl.textContent = txt;
      }
    };

    container.querySelector("#rx-run")?.addEventListener("click", run);
    return { setPattern: (p) => { patEl.value = p; run(); }, run };
  }


  function shuffleQuizOptions(items, rng = Math.random) {
    const arr = Array.from(items || []);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function shuffleQuestionOptionsInDom(qEl) {
    if (!qEl || qEl.dataset.shuffled === "1") return;
    const opts = Array.from(qEl.querySelectorAll(":scope > .quiz-option"));
    if (opts.length < 2) return;
    const fb = qEl.querySelector(":scope > .quiz-feedback");
    const shuffled = shuffleQuizOptions(opts);
    shuffled.forEach((opt) => {
      if (fb) qEl.insertBefore(opt, fb);
      else qEl.appendChild(opt);
    });
    qEl.dataset.shuffled = "1";
  }

  function initQuiz() {
    document.querySelectorAll(".quiz-container").forEach((quizEl) => {
      quizEl.querySelectorAll(".quiz-question").forEach((qEl) => {
        shuffleQuestionOptionsInDom(qEl);
      });
      const submitBtn = quizEl.querySelector(".quiz-submit-btn");
      const resultEl = quizEl.querySelector(".quiz-result");
      if (!submitBtn || !resultEl) return;

      if (!resultEl.hasAttribute("role")) resultEl.setAttribute("role", "status");
      if (!resultEl.hasAttribute("aria-live")) resultEl.setAttribute("aria-live", "polite");

      quizEl.querySelectorAll(".quiz-question").forEach((qEl) => {
        const fb = qEl.querySelector(".quiz-feedback");
        if (fb) {
          if (!fb.hasAttribute("role")) fb.setAttribute("role", "status");
          if (!fb.hasAttribute("aria-live")) fb.setAttribute("aria-live", "polite");
        }
        if (qEl.tagName !== "FIELDSET") {
          const fs = document.createElement("fieldset");
          for (const attr of Array.from(qEl.attributes)) {
            fs.setAttribute(attr.name, attr.value);
          }
          const promptEl = qEl.querySelector(".quiz-prompt, .quiz-question-title, p");
          if (promptEl && promptEl.tagName !== "LEGEND") {
            const legend = document.createElement("legend");
            for (const attr of Array.from(promptEl.attributes)) {
              legend.setAttribute(attr.name, attr.value);
            }
            while (promptEl.firstChild) legend.appendChild(promptEl.firstChild);
            promptEl.replaceWith(legend);
          }
          while (qEl.firstChild) fs.appendChild(qEl.firstChild);
          qEl.replaceWith(fs);
        }
      });

      submitBtn.addEventListener("click", () => {
        const questions = quizEl.querySelectorAll(".quiz-question");
        let score = 0;

        questions.forEach((qEl, qIdx) => {
          const expected = qEl.dataset.answer;
          const selected = qEl.querySelector("input[type='radio']:checked");
          qEl.classList.remove("is-correct", "is-wrong");
          qEl.querySelectorAll(".quiz-option").forEach((opt) => {
            opt.classList.remove("is-correct-answer");
          });

          const feedbackEl = qEl.querySelector(".quiz-feedback");
          const selectedOpt = selected?.closest(".quiz-option");
          const optFeedback = selectedOpt?.dataset.feedback || selected?.dataset.feedback || "";

          const isCorrectAns = Boolean(selected && selected.value === expected);
          if (selected && PyBook.backup && typeof PyBook.backup.recordLeitner === "function") {
            const activeChapter =
              (typeof window !== "undefined" && window.location && window.location.hash
                ? window.location.hash.replace(/^#/, "")
                : "") || "portada";
            const rawQId =
              selected.name ||
              qEl.id ||
              (qEl.dataset.lesson ? `${qEl.dataset.lesson}-p${qIdx + 1}` : `p${qIdx + 1}`);
            const qCardId = `quiz:${activeChapter}:${rawQId}`;
            PyBook.backup.recordLeitner(qCardId, isCorrectAns);
          }

          if (isCorrectAns) {
            score += 1;
            qEl.classList.add("is-correct");
            if (feedbackEl) {
              feedbackEl.textContent = optFeedback || "¡Correcto!";
              feedbackEl.className = "quiz-feedback is-correct";
            }
          } else {
            qEl.classList.add("is-wrong");
            const correctInput = qEl.querySelector(`input[type='radio'][value='${expected}']`);
            const correctLabel = correctInput?.closest(".quiz-option");
            if (correctLabel) {
              correctLabel.classList.add("is-correct-answer");
            }
            if (feedbackEl) {
              feedbackEl.textContent = selected
                ? (optFeedback || "Respuesta incorrecta. Revisa la opción resaltada.")
                : "Selecciona una opción antes de comprobar.";
              feedbackEl.className = "quiz-feedback is-wrong";
            }
          }
        });

        if (quizEl.dataset.diagnostic === "true") {
          resultEl.textContent = `Respuestas acertadas: ${score} de ${questions.length} (sin nota)`;
          const recEl = quizEl.querySelector(".quiz-diagnostic-rec");
          if (recEl) {
            const missedMap = new Map();
            questions.forEach((qEl) => {
              const exp = qEl.dataset.answer;
              const sel = qEl.querySelector("input[type='radio']:checked");
              if (!sel || sel.value !== exp) {
                const lid = qEl.dataset.lesson;
                if (lid && !missedMap.has(lid)) {
                  missedMap.set(lid, qEl.dataset.lessonTitle || lid);
                }
              }
            });
            let rangeMsg = "";
            if (score <= 3) {
              rangeMsg = html`Te conviene recorrer con calma el <a href="#m0-leccion-1">Módulo 0 desde el inicio</a> antes de pasar al Módulo 1.`;
            } else if (score <= 6) {
              rangeMsg = html`Vas por buen camino; repasa los temas marcados y luego continúa con el <a href="#m1-leccion-1">Módulo 1</a>.`;
            } else {
              rangeMsg = html`¡Tienes las bases listas! Puedes avanzar directamente a <a href="#m1-leccion-1">Módulo 1 · Lección 1</a>.`;
            }
            if (missedMap.size > 0) {
              const links = [...missedMap.entries()]
                .map(([lid, title]) => html`<li><a href="#${lid}">${title}</a></li>`);
              recEl.innerHTML = html`<strong>Lecciones recomendadas para repasar según tus respuestas:</strong><ul>${links}</ul><p>${rangeMsg}</p>`;
            } else {
              recEl.innerHTML = html`<strong>Recomendación:</strong> ${rangeMsg}`;
            }
            recEl.classList.remove("hidden");
          }
        } else {
          resultEl.textContent = `Puntuación: ${score} / ${questions.length}`;
        }

        const firstWrong = quizEl.querySelector(".quiz-question.is-wrong");
        if (firstWrong) {
          const targetRadio =
            firstWrong.querySelector("input[type='radio']:checked") ||
            firstWrong.querySelector("input[type='radio']");
          if (targetRadio) targetRadio.focus({ preventScroll: false });
        }
      });
    });
  }

  function enhanceWidgetAccessibility(root) {
    const scope = root || document;
    scope.querySelectorAll(
      ".flow-status, .demo-status, .demo-readout, .quiz-result, .quiz-feedback, [id$='-status'], [id$='-fb'], [id$='-out'], [id$='-readout'], [id$='-feedback']"
    ).forEach((el) => {
      if (!el.hasAttribute("aria-live")) {
        el.setAttribute("aria-live", "polite");
      }
      if (!el.hasAttribute("role") && el.tagName !== "OUTPUT" && el.tagName !== "PRE") {
        el.setAttribute("role", "status");
      }
    });
    scope.querySelectorAll("pre.demo-code, .code-block pre").forEach((pre) => {
      if (!pre.hasAttribute("tabindex")) pre.setAttribute("tabindex", "0");
      if (!pre.hasAttribute("aria-label")) pre.setAttribute("aria-label", "Bloque de código desplazable");
    });
  }
  PyBook.enhanceWidgetAccessibility = enhanceWidgetAccessibility;


  PyBook.clearWidgetTimers = clearWidgetTimers;
  PyBook.shuffleQuizOptions = shuffleQuizOptions;
  PyBook.initQuiz = initQuiz;
  PyBook.widgets.registerTimeout = registerTimeout;
  PyBook.widgets.registerInterval = registerInterval;
  PyBook.widgets.clearWidgetTimers = clearWidgetTimers;
  PyBook.widgets.setupCheatAndPrint = setupCheatAndPrint;
  PyBook.widgets.createSimTerminal = createSimTerminal;
  PyBook.widgets.createAlgoAnimator = createAlgoAnimator;
  PyBook.widgets.createRegexTester = createRegexTester;
  PyBook.widgets.esc = esc;
  PyBook.widgets.hl = hl;
})();
