"use strict";

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookWritingCourse = factory();
    if (typeof document !== "undefined") {
      document.addEventListener("DOMContentLoaded", () => root.ReadBookWritingCourse.mount());
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const STORAGE_KEY = "pybook.ingles.writingCourse.v1";

  function countWords(text) {
    const clean = String(text || "").trim();
    if (!clean) return 0;
    return clean.split(/\s+/).length;
  }

  function diffWords(beforeText, afterText) {
    const a = String(beforeText || "").trim() ? String(beforeText).trim().split(/\s+/) : [];
    const b = String(afterText || "").trim() ? String(afterText).trim().split(/\s+/) : [];
    const n = a.length;
    const m = b.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const ops = [];
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) {
        ops.push({ type: "same", word: a[i] });
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        ops.push({ type: "del", word: a[i] });
        i++;
      } else {
        ops.push({ type: "add", word: b[j] });
        j++;
      }
    }
    while (i < n) ops.push({ type: "del", word: a[i++] });
    while (j < m) ops.push({ type: "add", word: b[j++] });
    return {
      ops,
      added: ops.filter((o) => o.type === "add").length,
      removed: ops.filter((o) => o.type === "del").length,
      beforeWords: n,
      afterWords: m
    };
  }

  function buildAiPrompt(opts) {
    const level = opts?.level || "B1";
    const typeLabel = opts?.typeLabel || "Writing";
    const wordTarget = Array.isArray(opts?.wordTarget) ? `${opts.wordTarget[0]}–${opts.wordTarget[1]} palabras` : "extensión adecuada al nivel";
    const promptText = String(opts?.prompt || "").trim();
    const userText = String(opts?.userText || "").trim();
    const rubric = opts?.rubric || {};
    const criteriaLines = Object.entries(rubric).map(([name, bands]) => {
      const top = bands && (bands["5"] || bands[5]) ? `5: ${bands["5"] || bands[5]}` : "";
      const mid = bands && (bands["3"] || bands[3]) ? `3: ${bands["3"] || bands[3]}` : "";
      return `- ${name} (0–5): ${mid} | ${top}`;
    });
    return [
      `Evalúa este texto de inglés de nivel ${level} (${typeLabel}, objetivo: ${wordTarget}).`,
      "IMPORTANTE: Entrega una evaluación orientativa (no oficial), señala fortalezas, errores concretos (gramática, léxico, registro, cohesión) y sugiere cómo mejorarlo sin reescribirlo todo por completo.",
      "",
      "Consigna:",
      promptText,
      "",
      "Rúbrica de referencia (0–5 por criterio):",
      ...(criteriaLines.length ? criteriaLines : ["- Contenido (0–5)", "- Logro comunicativo (0–5)", "- Organización (0–5)", "- Lenguaje (0–5)"]),
      "",
      `Texto del estudiante (${countWords(userText)} palabras):`,
      userText || "(Sin texto todavía)"
    ].join("\n");
  }

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined && text !== null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function loadStore() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { tasks: {} };
    } catch {
      return { tasks: {} };
    }
  }

  function saveStore(store) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Sin almacenamiento disponible
    }
  }

  function mount() {
    const app = document.getElementById("wc-app");
    const themeSel = document.getElementById("wc-theme");
    if (!app) return;

    if (themeSel) {
      const savedTheme = window.localStorage.getItem("pybook.theme") || "paper";
      document.documentElement.dataset.theme = savedTheme;
      themeSel.value = savedTheme;
      themeSel.addEventListener("change", () => {
        document.documentElement.dataset.theme = themeSel.value;
        window.localStorage.setItem("pybook.theme", themeSel.value);
      });
    }

    const tasks = window.ReadBookWritingCourseData?.tasks || [];
    const rubricsByLevel = window.ReadBookExamRubrics?.levels || {};
    const store = loadStore();

    let activeLevel = "A1";
    let activeTaskId = tasks[0]?.id || "";
    let activeStage = "model";

    const stages = [
      ["model", "1. Modelo comentado"],
      ["plan", "2. Plan"],
      ["v1", "3. Borrador v1"],
      ["rubric", "4. Rúbrica 0–5"],
      ["v2", "5. Reescritura v2"],
      ["compare", "6. Comparar versiones"],
      ["ai", "Corrección con IA (sin clave)"]
    ];

    const getTaskState = (id) => {
      store.tasks[id] = store.tasks[id] || {
        plan: {},
        v1: "",
        v2: "",
        scores: { Contenido: 3, "Logro comunicativo": 3, Organización: 3, Lenguaje: 3 },
        aiFeedback: ""
      };
      return store.tasks[id];
    };

    const render = () => {
      app.replaceChildren();
      const header = el("section", "", "wc-header");
      header.append(
        el("h1", "Curso de Writing A1–C2"),
        el("p", "Practica todos los tipos de texto de las especificaciones: modelo comentado, plan, borrador, rúbrica 0–5, reescritura y comparación de versiones.", "wc-sub")
      );
      app.append(header);

      const controls = el("section", "", "wc-controls");
      const levelWrap = el("div", "", "wc-field");
      const levelLabel = el("label", "Nivel MCER");
      levelLabel.htmlFor = "wc-level-select";
      const levelSelect = el("select");
      levelSelect.id = "wc-level-select";
      for (const lvl of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
        const opt = el("option", lvl);
        opt.value = lvl;
        levelSelect.append(opt);
      }
      levelSelect.value = activeLevel;

      const taskWrap = el("div", "", "wc-field");
      const taskLabel = el("label", "Tipo de texto");
      taskLabel.htmlFor = "wc-task-select";
      const taskSelect = el("select");
      taskSelect.id = "wc-task-select";
      const levelTasks = tasks.filter((t) => t.level === activeLevel);
      if (!levelTasks.some((t) => t.id === activeTaskId)) {
        activeTaskId = levelTasks[0]?.id || "";
      }
      for (const t of levelTasks) {
        const opt = el("option", t.typeLabel);
        opt.value = t.id;
        taskSelect.append(opt);
      }
      taskSelect.value = activeTaskId;

      levelSelect.addEventListener("change", () => {
        activeLevel = levelSelect.value;
        const nextTasks = tasks.filter((t) => t.level === activeLevel);
        activeTaskId = nextTasks[0]?.id || "";
        render();
      });
      taskSelect.addEventListener("change", () => {
        activeTaskId = taskSelect.value;
        render();
      });

      levelWrap.append(levelLabel, levelSelect);
      taskWrap.append(taskLabel, taskSelect);
      controls.append(levelWrap, taskWrap);
      app.append(controls);

      const task = tasks.find((t) => t.id === activeTaskId);
      if (!task) return;
      const tState = getTaskState(task.id);

      const promptCard = el("article", "", "wc-card");
      const badges = el("div", "", "wc-badge-row");
      badges.append(
        el("span", `Nivel ${task.level}`, "wc-badge"),
        el("span", `Meta: ${task.wordTarget[0]}–${task.wordTarget[1]} palabras`, "wc-badge"),
        el("span", `Registro: ${task.register}`, "wc-badge")
      );
      const promptEn = el("p", task.prompt);
      promptEn.lang = "en";
      promptCard.append(badges, el("h2", task.typeLabel), promptEn, el("p", task.promptEs, "wc-sub"));
      app.append(promptCard);

      const tabs = el("div", "", "wc-tabs");
      tabs.setAttribute("role", "tablist");
      for (const [key, label] of stages) {
        const btn = el("button", label, "wc-tab");
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(activeStage === key));
        btn.addEventListener("click", () => {
          activeStage = key;
          render();
        });
        tabs.append(btn);
      }
      app.append(tabs);

      const panel = el("section", "", "wc-card");
      if (activeStage === "model") {
        panel.append(el("h3", "Modelo comentado"));
        const list = el("ul", "", "wc-model-list");
        for (const seg of task.annotatedModel) {
          const li = el("li", "", "wc-model-item");
          const pEn = el("p", seg.text, "wc-model-en");
          pEn.lang = "en";
          li.append(pEn, el("p", seg.comment, "wc-model-comment"));
          list.append(li);
        }
        panel.append(list);
      } else if (activeStage === "plan") {
        panel.append(el("h3", "Planificación antes de escribir"));
        for (const fieldName of task.planFields) {
          const wrap = el("div", "", "wc-field");
          const lbl = el("label", fieldName);
          const inp = el("input");
          inp.type = "text";
          inp.value = tState.plan[fieldName] || "";
          inp.placeholder = "Anota palabras clave o conectores en inglés...";
          inp.addEventListener("input", () => {
            tState.plan[fieldName] = inp.value;
            saveStore(store);
          });
          wrap.append(lbl, inp);
          panel.append(wrap);
        }
      } else if (activeStage === "v1" || activeStage === "v2") {
        const isV2 = activeStage === "v2";
        panel.append(el("h3", isV2 ? "Reescritura (v2)" : "Primer borrador (v1)"));
        const ta = el("textarea", "", "wc-textarea");
        ta.lang = "en";
        ta.value = isV2 ? tState.v2 : tState.v1;
        ta.placeholder = isV2 ? "Mejora tu borrador v1 aplicando la rúbrica..." : "Escribe tu borrador en inglés aquí...";
        const counter = el("p", "", "wc-counter");
        const updateCounter = () => {
          const n = countWords(ta.value);
          const [minW, maxW] = task.wordTarget;
          const status = n < minW ? "por debajo del mínimo" : n > maxW ? "por encima del máximo" : "en rango";
          counter.textContent = `${n} palabras · objetivo ${minW}–${maxW} (${status}).`;
        };
        updateCounter();
        ta.addEventListener("input", () => {
          if (isV2) tState.v2 = ta.value;
          else tState.v1 = ta.value;
          saveStore(store);
          updateCounter();
        });
        panel.append(ta, counter);
      } else if (activeStage === "rubric") {
        panel.append(el("h3", "Autoevaluación con rúbrica (0–5 por criterio)"));
        const lvlRubric = rubricsByLevel[task.level]?.criteria || {};
        const grid = el("div", "", "wc-rubric-grid");
        const criteria = ["Contenido", "Logro comunicativo", "Organización", "Lenguaje"];
        const totalEl = el("p", "", "wc-notice");
        const refreshTotal = () => {
          const sum = criteria.reduce((acc, c) => acc + Number(tState.scores[c] ?? 3), 0);
          totalEl.textContent = `Puntaje orientativo actual: ${sum} / 20 (${Math.round((sum / 20) * 100)}%). Esta autoevaluación es orientativa.`;
        };
        for (const c of criteria) {
          const row = el("div", "", "wc-rubric-row");
          const head = el("div", "", "wc-rubric-head");
          head.append(el("strong", c));
          const sel = el("select");
          for (let score = 0; score <= 5; score++) {
            const opt = el("option", `${score} / 5`);
            opt.value = String(score);
            sel.append(opt);
          }
          sel.value = String(tState.scores[c] ?? 3);
          const desc = el("p", "", "wc-model-comment");
          const updateDesc = () => {
            const band = lvlRubric[c]?.[sel.value] || lvlRubric[c]?.["3"] || "Evalúa claridad, pertinencia y precisión del criterio.";
            desc.textContent = band;
          };
          updateDesc();
          sel.addEventListener("change", () => {
            tState.scores[c] = Number(sel.value);
            saveStore(store);
            updateDesc();
            refreshTotal();
          });
          head.append(sel);
          row.append(head, desc);
          grid.append(row);
        }
        refreshTotal();
        panel.append(grid, totalEl);
      } else if (activeStage === "compare") {
        panel.append(el("h3", "Comparación de versiones (v1 vs v2)"));
        const diff = diffWords(tState.v1, tState.v2);
        panel.append(
          el("p", `Borrador v1: ${diff.beforeWords} palabras → Reescritura v2: ${diff.afterWords} palabras (+${diff.added} añadidas, -${diff.removed} eliminadas).`, "wc-notice")
        );
        const box = el("div", "", "wc-diff-box");
        box.lang = "en";
        if (!diff.ops.length) {
          box.textContent = "Escribe en Borrador v1 y Reescritura v2 para visualizar los cambios palabra por palabra.";
        } else {
          diff.ops.forEach((op, idx) => {
            if (idx > 0) box.append(document.createTextNode(" "));
            if (op.type === "add") box.append(el("ins", op.word, "wc-diff-add"));
            else if (op.type === "del") box.append(el("del", op.word, "wc-diff-del"));
            else box.append(document.createTextNode(op.word));
          });
        }
        panel.append(box);
      } else if (activeStage === "ai") {
        panel.append(el("h3", "Corrección con asistente de IA externo (sin claves de API)"));
        panel.append(
          el("p", "Esta herramienta no envía datos ni guarda claves de API en la web. Genera un prompt completo con tu consigna, texto y rúbrica para pegarlo en tu asistente preferido, y luego pega aquí su evaluación. La nota resultante es orientativa.", "wc-notice")
        );
        const versionSel = el("select");
        versionSel.append(el("option", "Usar Reescritura v2 (o v1 si está vacía)"), el("option", "Usar Borrador v1"));
        const promptBox = el("textarea", "", "wc-textarea");
        promptBox.readOnly = true;
        const refreshPrompt = () => {
          const textToUse = versionSel.selectedIndex === 1 ? tState.v1 : (tState.v2 || tState.v1);
          promptBox.value = buildAiPrompt({
            level: task.level,
            typeLabel: task.typeLabel,
            wordTarget: task.wordTarget,
            prompt: task.prompt,
            userText: textToUse,
            rubric: rubricsByLevel[task.level]?.criteria || {}
          });
        };
        versionSel.addEventListener("change", refreshPrompt);
        refreshPrompt();

        const copyStatus = el("span", "", "wc-counter");
        const copyBtn = el("button", "Armar y copiar prompt", "wc-btn");
        copyBtn.type = "button";
        copyBtn.addEventListener("click", async () => {
          refreshPrompt();
          try {
            await navigator.clipboard.writeText(promptBox.value);
            copyStatus.textContent = "Prompt copiado al portapapeles.";
          } catch {
            promptBox.select();
            copyStatus.textContent = "Prompt seleccionado: cópialo con Ctrl+C.";
          }
        });

        const pasteLabel = el("label", "Pega aquí la corrección devuelta por el asistente:");
        pasteLabel.htmlFor = "wc-ai-paste";
        const pasteBox = el("textarea", "", "wc-textarea");
        pasteBox.id = "wc-ai-paste";
        pasteBox.value = tState.aiFeedback || "";
        pasteBox.placeholder = "Pega aquí los comentarios, errores detectados y nota orientativa...";
        const saveFeedbackBtn = el("button", "Guardar evaluación orientativa", "wc-btn wc-btn-sec");
        saveFeedbackBtn.type = "button";
        const savedNote = el("p", tState.aiFeedback ? "Evaluación orientativa guardada localmente (no equivale a una calificación oficial)." : "", "wc-counter");
        saveFeedbackBtn.addEventListener("click", () => {
          tState.aiFeedback = pasteBox.value;
          saveStore(store);
          savedNote.textContent = "Evaluación orientativa guardada localmente (no equivale a una calificación oficial).";
        });

        const btnRow = el("div", "", "wc-btn-row");
        btnRow.append(copyBtn, copyStatus);
        panel.append(versionSel, promptBox, btnRow, pasteLabel, pasteBox, saveFeedbackBtn, savedNote);
      }
      app.append(panel);
    };

    render();
  }

  return {
    countWords,
    diffWords,
    buildAiPrompt,
    mount
  };
});
