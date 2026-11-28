(function () {
  "use strict";

  const chapters = window.BOOK_CHAPTERS || [];
  const STORAGE_THEME = "pybook_theme";
  const STORAGE_PROGRESS = "pybook_progress";

  const els = {
    nav: document.getElementById("chapter-nav"),
    article: document.getElementById("chapter-article"),
    topbarTitle: document.getElementById("topbar-title"),
    prevLink: document.getElementById("prev-chapter"),
    prevTitle: document.getElementById("prev-title"),
    nextLink: document.getElementById("next-chapter"),
    nextTitle: document.getElementById("next-title"),
    sidebarToggle: document.getElementById("sidebar-toggle"),
    sidebarClose: document.getElementById("sidebar-close"),
    sidebarOverlay: document.getElementById("sidebar-overlay"),
    themeToggle: document.getElementById("theme-toggle"),
    themeMenu: document.getElementById("theme-menu"),
    searchToggle: document.getElementById("search-toggle"),
    searchBar: document.getElementById("search-bar"),
    searchInput: document.getElementById("search-input"),
    searchResults: document.getElementById("search-results"),
    markCompleteBtn: document.getElementById("mark-complete-btn"),
    progressSummary: document.getElementById("progress-summary"),
    progressBar: document.getElementById("progress-bar"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),
    runtimeStatus: document.getElementById("runtime-status")
  };

  let currentChapterId = chapters[0]?.id || "portada";
  let pyodideInstance = null;
  let pyodideLoadingPromise = null;

  /* ========================================================================
     Temas
     ======================================================================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }

  function initTheme() {
    let saved = "paper";
    try {
      saved = localStorage.getItem(STORAGE_THEME) || "paper";
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
    applyTheme(saved);

    els.themeToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      els.themeMenu.classList.toggle("hidden");
    });

    document.querySelectorAll(".theme-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.dataset.themeValue);
        els.themeMenu.classList.add("hidden");
      });
    });

    document.addEventListener("click", () => {
      els.themeMenu.classList.add("hidden");
    });
  }

  /* ========================================================================
     Progreso
     ======================================================================== */
  function getCompletedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveCompletedSet(set) {
    try {
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify([...set]));
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }

  function updateProgressUI() {
    const completed = getCompletedSet();
    const total = chapters.length || 1;
    const count = chapters.filter((c) => completed.has(c.id)).length;
    const pct = Math.round((count / total) * 100);

    els.progressSummary.textContent = `${pct}% (${count}/${total})`;
    els.progressBar.style.width = `${pct}%`;

    const isDone = completed.has(currentChapterId);
    els.markCompleteBtn.classList.toggle("completed", isDone);
    els.markCompleteBtn.textContent = isDone
      ? "✓ Completado"
      : "✓ Marcar como completado";

    document.querySelectorAll(".nav-item").forEach((item) => {
      const check = item.querySelector(".nav-check");
      if (check) {
        check.textContent = completed.has(item.dataset.id) ? "✓" : "";
      }
    });
  }

  /* ========================================================================
     Sidebar y Navegación
     ======================================================================== */
  function renderSidebar() {
    els.nav.innerHTML = chapters
      .map(
        (ch) => `
      <a href="#${ch.id}" class="nav-item ${ch.isSub ? "is-sub" : ""}" data-id="${ch.id}">
        <span>${ch.title}</span>
        <span class="nav-check" aria-hidden="true"></span>
      </a>
    `
      )
      .join("");
  }

  function closeMobileSidebar() {
    document.body.classList.remove("sidebar-open-mobile");
    els.sidebarOverlay.classList.add("hidden");
  }

  function initSidebarControls() {
    els.sidebarToggle.addEventListener("click", () => {
      if (window.innerWidth <= 900) {
        const opening = !document.body.classList.contains("sidebar-open-mobile");
        document.body.classList.toggle("sidebar-open-mobile", opening);
        els.sidebarOverlay.classList.toggle("hidden", !opening);
      } else {
        document.body.classList.toggle("sidebar-collapsed");
      }
    });

    els.sidebarClose.addEventListener("click", closeMobileSidebar);
    els.sidebarOverlay.addEventListener("click", closeMobileSidebar);

    els.resetProgressBtn.addEventListener("click", () => {
      try {
        localStorage.removeItem(STORAGE_PROGRESS);
      } catch {
        // Ignorar si el almacenamiento está restringido
      }
      updateProgressUI();
    });
  }

  /* ========================================================================
     Pyodide (Python en el navegador)
     ======================================================================== */
  async function ensurePyodide() {
    if (pyodideInstance) return pyodideInstance;
    if (pyodideLoadingPromise) return pyodideLoadingPromise;

    els.runtimeStatus.textContent = "Cargando Python...";

    pyodideLoadingPromise = (async () => {
      if (!window.loadPyodide) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
          script.onload = resolve;
          script.onerror = () => reject(new Error("No se pudo cargar Pyodide."));
          document.head.appendChild(script);
        });
      }

      const py = await window.loadPyodide();
      pyodideInstance = py;
      els.runtimeStatus.textContent = "Python 3 listo";
      return py;
    })();

    try {
      return await pyodideLoadingPromise;
    } catch (err) {
      pyodideLoadingPromise = null;
      els.runtimeStatus.textContent = "Error al cargar Python";
      throw err;
    }
  }

  async function runPythonCode(code) {
    const py = await ensurePyodide();
    const logs = [];

    py.setStdout({
      batched: (text) => logs.push(text)
    });
    py.setStderr({
      batched: (text) => logs.push(text)
    });

    const globals = py.toPy({ __name__: "__main__" });
    try {
      await py.runPythonAsync(code, { globals });
      return {
        ok: true,
        output: logs.length ? logs.join("\n") : "(Ejecución completada sin salida)"
      };
    } catch (err) {
      return {
        ok: false,
        output: err.message || String(err)
      };
    } finally {
      globals.destroy();
    }
  }

  function autoResizeTextarea(textarea) {
    textarea.style.height = "auto";
    textarea.style.height = `${Math.max(textarea.scrollHeight, 72)}px`;
  }

  function enhanceCodePlaygrounds() {
    document.querySelectorAll(".code-playground").forEach((box) => {
      const textarea = box.querySelector(".code-editor");
      if (!textarea) return;

      const initialCode = textarea.value;
      const filename = box.dataset.filename || "codigo.py";

      const header = document.createElement("div");
      header.className = "code-header";
      header.innerHTML = `
        <span class="code-filename">${filename}</span>
        <div class="code-actions">
          <button type="button" class="code-btn copy-btn">Copiar</button>
          <button type="button" class="code-btn reset-btn">Restablecer</button>
          <button type="button" class="code-btn run-btn">▶ Ejecutar</button>
        </div>
      `;

      const outputEl = document.createElement("pre");
      outputEl.className = "code-output hidden";

      box.insertBefore(header, textarea);
      box.appendChild(outputEl);

      autoResizeTextarea(textarea);

      textarea.addEventListener("input", () => autoResizeTextarea(textarea));
      textarea.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          textarea.value =
            textarea.value.substring(0, start) +
            "    " +
            textarea.value.substring(end);
          textarea.selectionStart = textarea.selectionEnd = start + 4;
          autoResizeTextarea(textarea);
        }
      });

      const copyBtn = header.querySelector(".copy-btn");
      const resetBtn = header.querySelector(".reset-btn");
      const runBtn = header.querySelector(".run-btn");

      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(textarea.value);
          copyBtn.textContent = "Copiado";
          setTimeout(() => (copyBtn.textContent = "Copiar"), 1400);
        } catch {
          copyBtn.textContent = "Error";
        }
      });

      resetBtn.addEventListener("click", () => {
        textarea.value = initialCode;
        autoResizeTextarea(textarea);
        outputEl.classList.add("hidden");
        outputEl.textContent = "";
      });

      runBtn.addEventListener("click", async () => {
        runBtn.disabled = true;
        runBtn.textContent = "Ejecutando...";
        outputEl.classList.remove("hidden", "has-error");
        outputEl.textContent = "Preparando entorno Python...";

        try {
          const result = await runPythonCode(textarea.value);
          outputEl.textContent = result.output;
          if (!result.ok) {
            outputEl.classList.add("has-error");
          }
        } catch (err) {
          outputEl.classList.add("has-error");
          outputEl.textContent = err.message || String(err);
        } finally {
          runBtn.disabled = false;
          runBtn.textContent = "▶ Ejecutar";
        }
      });
    });
  }

  /* ========================================================================
     Mini Quiz del Módulo
     ======================================================================== */
  function initQuiz() {
    document.querySelectorAll(".quiz-container").forEach((quizEl) => {
      const submitBtn = quizEl.querySelector(".quiz-submit-btn");
      const resultEl = quizEl.querySelector(".quiz-result");
      if (!submitBtn || !resultEl) return;

      submitBtn.addEventListener("click", () => {
        const questions = quizEl.querySelectorAll(".quiz-question");
        let score = 0;

        questions.forEach((qEl) => {
          const expected = qEl.dataset.answer;
          const selected = qEl.querySelector("input[type='radio']:checked");
          qEl.classList.remove("is-correct", "is-wrong");
          qEl.querySelectorAll(".quiz-option").forEach((opt) => {
            opt.classList.remove("is-correct-answer");
          });

          if (selected && selected.value === expected) {
            score += 1;
            qEl.classList.add("is-correct");
          } else {
            qEl.classList.add("is-wrong");
            const correctInput = qEl.querySelector(`input[type='radio'][value='${expected}']`);
            const correctLabel = correctInput?.closest(".quiz-option");
            if (correctLabel) {
              correctLabel.classList.add("is-correct-answer");
            }
          }
        });

        resultEl.textContent = `Puntuación: ${score} / ${questions.length}`;
      });
    });
  }

  /* ========================================================================
     Renderizado de Capítulo
     ======================================================================== */
  function renderChapter(chapterId) {
    const idx = chapters.findIndex((c) => c.id === chapterId);
    const safeIdx = idx >= 0 ? idx : 0;
    const chapter = chapters[safeIdx];
    if (!chapter) return;

    currentChapterId = chapter.id;
    els.article.innerHTML = chapter.html;
    els.topbarTitle.textContent = chapter.title;
    document.title = `${chapter.title} — Libro de Python`;

    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.id === chapter.id);
    });

    const prev = chapters[safeIdx - 1];
    const next = chapters[safeIdx + 1];

    if (prev) {
      els.prevLink.href = `#${prev.id}`;
      els.prevTitle.textContent = prev.title;
      els.prevLink.classList.remove("hidden");
    } else {
      els.prevLink.classList.add("hidden");
    }

    if (next) {
      els.nextLink.href = `#${next.id}`;
      els.nextTitle.textContent = next.title;
      els.nextLink.classList.remove("hidden");
    } else {
      els.nextLink.classList.add("hidden");
    }

    enhanceCodePlaygrounds();
    initQuiz();
    updateProgressUI();
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ========================================================================
     Búsqueda
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || "").replace(/\s+/g, " ").trim();
  }

  function initSearch() {
    els.searchToggle.addEventListener("click", () => {
      els.searchBar.classList.toggle("hidden");
      if (!els.searchBar.classList.contains("hidden")) {
        els.searchInput.focus();
      }
    });

    els.searchInput.addEventListener("input", () => {
      const q = els.searchInput.value.trim().toLowerCase();
      if (!q) {
        els.searchResults.innerHTML = "";
        return;
      }

      const matches = chapters
        .map((ch) => {
          const text = stripHtml(ch.html);
          const idx = text.toLowerCase().indexOf(q);
          const titleMatch = ch.title.toLowerCase().includes(q);
          if (!titleMatch && idx === -1) return null;

          const start = Math.max(0, idx - 40);
          const snippet =
            idx >= 0
              ? (start > 0 ? "..." : "") + text.slice(start, start + 120) + "..."
              : text.slice(0, 110) + "...";

          return { ch, snippet };
        })
        .filter(Boolean);

      els.searchResults.innerHTML = matches.length
        ? matches
            .map(
              ({ ch, snippet }) => `
            <a class="search-result-item" href="#${escapeHtml(ch.id)}">
              <div class="search-result-title">${escapeHtml(ch.title)}</div>
              <div class="search-result-snippet">${escapeHtml(snippet)}</div>
            </a>
          `
            )
            .join("")
        : `<div class="search-result-snippet">Sin resultados para "${escapeHtml(q)}".</div>`;
    });

    els.searchResults.addEventListener("click", (e) => {
      if (e.target.closest(".search-result-item")) {
        els.searchBar.classList.add("hidden");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        els.searchBar.classList.add("hidden");
        els.themeMenu.classList.add("hidden");
        if (document.activeElement === els.searchInput) {
          els.searchInput.blur();
        }
        return;
      }

      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      if (e.key === "/" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        els.searchBar.classList.remove("hidden");
        els.searchInput.focus();
      } else if (e.key === "ArrowLeft" && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = chapters.findIndex((c) => c.id === currentChapterId);
        if (idx > 0) {
          window.location.hash = `#${chapters[idx - 1].id}`;
        }
      } else if (e.key === "ArrowRight" && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = chapters.findIndex((c) => c.id === currentChapterId);
        if (idx >= 0 && idx < chapters.length - 1) {
          window.location.hash = `#${chapters[idx + 1].id}`;
        }
      }
    });
  }

  /* ========================================================================
     Inicialización
     ======================================================================== */
  function init() {
    initTheme();
    renderSidebar();
    initSidebarControls();
    initSearch();

    els.markCompleteBtn.addEventListener("click", () => {
      const completed = getCompletedSet();
      if (completed.has(currentChapterId)) {
        completed.delete(currentChapterId);
      } else {
        completed.add(currentChapterId);
      }
      saveCompletedSet(completed);
      updateProgressUI();
    });

    const handleHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      renderChapter(hashId || chapters[0]?.id);
    };

    window.addEventListener("hashchange", handleHash);
    handleHash();
  }

  init();
})();
