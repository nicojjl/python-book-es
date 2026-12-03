(function () {
  "use strict";

  const storage = window.ReadBook && window.ReadBook.storage;
  const evalMod = window.ReadBookEval;

  const LEITNER_KEY = (storage && storage.KEYS.LEITNER.key) || "readbook_leitner_v1";
  const COMPLETED_KEY = (storage && storage.KEYS.COMPLETED.key) || "readbook_completed_v1";
  const THEME_KEY = (storage && storage.KEYS.THEME.key) || "readbook_theme_v1";
  const FOV_KEY = (storage && storage.KEYS.FOV.key) || "readbook_fov_v1";

  let practiceAllMode = false;
  let vocabCatalog = {};

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadLeitner() {
    const raw = storage ? storage.get(LEITNER_KEY, { version: 1, boxes: {} }) : { version: 1, boxes: {} };
    if (!raw || typeof raw !== "object" || !raw.boxes || typeof raw.boxes !== "object" || Array.isArray(raw.boxes)) {
      return { version: 1, boxes: {} };
    }
    return raw;
  }

  function saveLeitner(state) {
    if (storage) storage.set(LEITNER_KEY, state);
  }

  function renderCompletedBadges() {
    if (!storage) return;
    const prev = storage.get(COMPLETED_KEY, []);
    const done = new Set(Array.isArray(prev) ? prev : []);
    document.querySelectorAll("[data-nav-lesson]").forEach((a) => {
      const id = a.dataset.navLesson;
      if (!a.dataset.baseLabel) a.dataset.baseLabel = a.textContent.replace(/\s*✓$/, "").trim();
      a.textContent = done.has(id) ? `${a.dataset.baseLabel} ✓` : a.dataset.baseLabel;
    });
  }

  function markLessonCompleted(lessonId) {
    if (!storage || !lessonId) return;
    const prev = storage.get(COMPLETED_KEY, []);
    const set = new Set(Array.isArray(prev) ? prev : []);
    set.add(lessonId);
    storage.set(COMPLETED_KEY, [...set]);
    renderCompletedBadges();
    if (typeof onProgressChangeCb === "function") onProgressChangeCb();
  }

  function initBackupControls() {
    const exportBtn = document.getElementById("readbook-export-btn");
    const importBtn = document.getElementById("readbook-import-btn");
    const importFile = document.getElementById("readbook-import-file");
    const statusEl = document.getElementById("readbook-backup-status");

    if (exportBtn && storage && evalMod) {
      exportBtn.addEventListener("click", () => {
        const jsonStr = evalMod.exportProgressSnapshot(storage.createEvalAdapter());
        const dateTag = new Date().toISOString().slice(0, 10);
        const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `ingles-lectura-respaldo-${dateTag}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        if (statusEl) statusEl.textContent = "✓ Respaldo JSON descargado.";
        announce("Respaldo de lectura exportado.");
      });
    }

    if (importBtn && importFile && storage && evalMod) {
      importBtn.addEventListener("click", () => {
        importFile.value = "";
        importFile.click();
      });
      importFile.addEventListener("change", () => {
        const file = importFile.files && importFile.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const raw = String(reader.result || "");
          const res = evalMod.importProgressSnapshot(raw, storage.createEvalAdapter());
          if (res.ok) {
            renderWarmup();
            renderCompletedBadges();
            if (statusEl) statusEl.textContent = "✓ Progreso importado y actualizado.";
            announce("Progreso de lectura importado correctamente.");
          } else {
            if (statusEl) statusEl.textContent = `Error al importar: ${res.error || "archivo inválido"}`;
            announce("No se pudo importar el respaldo.");
          }
        };
        reader.readAsText(file, "utf-8");
      });
    }
  }

  function buildCatalogFromDom() {
    const map = {};
    document.querySelectorAll(".vocab-card[data-vocab-term]").forEach((el) => {
      const term = (el.dataset.vocabTerm || "").toLowerCase();
      if (!term) return;
      map[`en:${term}`] = {
        term: el.dataset.vocabTerm,
        es: el.dataset.vocabEs || el.querySelector(".vocab-es")?.textContent?.trim() || "",
        colloc: el.querySelector(".vocab-colloc")?.textContent?.trim() || "",
      };
    });
    document.querySelectorAll(".gloss-btn[data-term]").forEach((btn) => {
      const term = (btn.dataset.term || "").toLowerCase();
      if (!term || map[`en:${term}`]) return;
      map[`en:${term}`] = {
        term: btn.dataset.term,
        es: btn.dataset.es || "",
        colloc: btn.dataset.colloc || "",
      };
    });
    return map;
  }

  function announce(msg) {
    const el = document.getElementById("a11y-announcer");
    if (el) el.textContent = msg;
  }

  function initThemeAndFov() {
    const themeSel = document.getElementById("theme-select");
    const savedTheme = (storage && storage.get(THEME_KEY, "paper")) || "paper";
    document.documentElement.setAttribute("data-theme", savedTheme);
    if (themeSel) {
      themeSel.value = savedTheme;
      themeSel.addEventListener("change", () => {
        document.documentElement.setAttribute("data-theme", themeSel.value);
        if (storage) storage.set(THEME_KEY, themeSel.value);
      });
    }

    const fovSel = document.getElementById("fov-select");
    const applyFov = (val) => {
      if (val === "full") {
        document.documentElement.setAttribute("data-fov-mode", "full");
      } else {
        document.documentElement.removeAttribute("data-fov-mode");
        document.documentElement.style.setProperty("--reading-fov", String(val || "1"));
      }
      if (storage) storage.set(FOV_KEY, val);
    };
    const savedFov = (storage && storage.get(FOV_KEY, "1")) || "1";
    applyFov(savedFov);
    if (fovSel) {
      fovSel.value = String(savedFov);
      fovSel.addEventListener("change", () => applyFov(fovSel.value));
    }
  }

  /* Glosas accesibles por clic, tap y teclado con foco gestionado y listeners globales únicos */
  let activeGlossBtn = null;

  function closeGlossPopover(returnFocus) {
    const popover = document.getElementById("gloss-popover");
    if (popover) popover.classList.add("hidden");
    if (activeGlossBtn) {
      activeGlossBtn.setAttribute("aria-expanded", "false");
      const prevBtn = activeGlossBtn;
      activeGlossBtn = null;
      if (returnFocus && prevBtn.isConnected) prevBtn.focus();
    }
  }

  function positionGlossPopover(popover, btn) {
    const rect = btn.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let left = rect.left;
    if (left + popRect.width > vw - 12) left = Math.max(12, vw - popRect.width - 12);
    let top = rect.bottom + 8;
    if (top + popRect.height > vh - 12) top = Math.max(12, rect.top - popRect.height - 8);
    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  }

  function openGlossPopover(btn) {
    const popover = document.getElementById("gloss-popover");
    if (!popover) return;
    if (activeGlossBtn === btn) {
      closeGlossPopover(true);
      return;
    }
    if (activeGlossBtn) activeGlossBtn.setAttribute("aria-expanded", "false");
    activeGlossBtn = btn;
    btn.setAttribute("aria-expanded", "true");

    const term = btn.dataset.term || btn.textContent.trim();
    const es = btn.dataset.es || "";
    const colloc = btn.dataset.colloc || "";
    const note = btn.dataset.note || "";
    const kind = btn.dataset.kind || "new";
    const termId = `en:${term.toLowerCase()}`;

    let lookupNote = "";
    let st = loadLeitner();
    if (kind === "seen" && evalMod && st.boxes[termId]) {
      st = evalMod.recordLeitnerLookup(st, termId);
      saveLeitner(st);
      lookupNote = `Consulta suave registrada (${st.boxes[termId].lookups}) · no baja de caja en Leitner.`;
      renderWarmup();
    }

    const alreadySaved = Boolean(st.boxes[termId]);
    const tagLabel = kind === "trap" ? "Falso amigo" : kind === "seen" ? "Vista previa" : "Palabra nueva";
    const tagClass = kind === "trap" ? "gloss-pop-tag is-trap" : "gloss-pop-tag";

    popover.innerHTML = `
      <div class="gloss-pop-head">
        <span class="gloss-pop-term">${escapeHtml(term)}</span>
        <span class="${tagClass}">${tagLabel}</span>
      </div>
      <p class="gloss-pop-es">${escapeHtml(es)}</p>
      ${colloc ? `<p class="gloss-pop-meta"><strong>Colocación:</strong> ${escapeHtml(colloc)}</p>` : ""}
      ${note ? `<p class="gloss-pop-meta">${escapeHtml(note)}</p>` : ""}
      ${lookupNote ? `<p class="gloss-pop-meta">${escapeHtml(lookupNote)}</p>` : ""}
      <div class="gloss-pop-actions">
        <button type="button" class="ctrl-btn" id="gloss-save-btn">${alreadySaved ? "✓ En Leitner" : "+ Guardar a Leitner"}</button>
        <button type="button" class="ctrl-btn" id="gloss-close-btn" aria-label="Cerrar glosa">✕</button>
      </div>
    `;

    popover.classList.remove("hidden");
    positionGlossPopover(popover, btn);

    const saveBtn = popover.querySelector("#gloss-save-btn");
    const closeBtn = popover.querySelector("#gloss-close-btn");

    saveBtn?.addEventListener("click", () => {
      const next = evalMod ? evalMod.addLeitnerCard(loadLeitner(), termId, { es, colloc }) : loadLeitner();
      saveLeitner(next);
      renderWarmup();
      announce(`"${term}" guardada en tu repaso Leitner.`);
      saveBtn.textContent = "✓ En Leitner";
    });
    closeBtn?.addEventListener("click", () => closeGlossPopover(true));

    (saveBtn || closeBtn)?.focus();
  }

  function initGlosses() {
    const popover = document.getElementById("gloss-popover");
    if (!popover) return;
    activeGlossBtn = null;

    if (!globalListenersWired) {
      globalListenersWired = true;
      document.addEventListener("click", (e) => {
        const pop = document.getElementById("gloss-popover");
        if (pop && !pop.classList.contains("hidden") && !pop.contains(e.target) && e.target !== activeGlossBtn) {
          closeGlossPopover(false);
        }
      });
      document.addEventListener("keydown", (e) => {
        const pop = document.getElementById("gloss-popover");
        if (!pop || pop.classList.contains("hidden")) return;
        if (e.key === "Escape") {
          e.preventDefault();
          closeGlossPopover(true);
          return;
        }
        if (e.key === "Tab") {
          const focusables = Array.from(pop.querySelectorAll("button:not([disabled]), a[href]"));
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && (document.activeElement === first || !pop.contains(document.activeElement))) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && (document.activeElement === last || !pop.contains(document.activeElement))) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }

    document.querySelectorAll(".gloss-btn").forEach((btn) => {
      if (btn.dataset.glossWired) return;
      btn.dataset.glossWired = "1";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", "gloss-popover");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openGlossPopover(btn);
      });
    });
  }

  /* Calentamiento Leitner (3 min): box -> dueAt más antiguo -> lookups descendente */
  function renderWarmup() {
    const container = document.getElementById("leitner-warmup-list");
    const statusEl = document.getElementById("leitner-warmup-status");
    if (!container) return;

    const st = loadLeitner();
    const boxes = st.boxes || {};
    const ids = Object.keys(boxes).filter((id) => id.startsWith("en:"));
    const now = Date.now();
    const lessonCardCount = document.querySelectorAll(".vocab-card[data-vocab-term]").length || 10;

    if (!ids.length) {
      if (statusEl) statusEl.textContent = "";
      container.innerHTML = `<p class="status-bar">Es tu primera lección: guarda palabras desde las glosas o pulsa «Guardar las ${lessonCardCount} tarjetas en Leitner» al final para programar tu calentamiento de mañana.</p>`;
      return;
    }

    const dueIds = evalMod
      ? evalMod.pickNextLeitnerBatch(st, { limit: ids.length, now, includeNotDue: false, prefix: "en:" })
      : [];
    const batch = evalMod
      ? evalMod.pickNextLeitnerBatch(st, { limit: 6, now, includeNotDue: practiceAllMode, prefix: "en:" })
      : [];

    if (statusEl) {
      statusEl.innerHTML =
        `${ids.length} tarjetas en memoria · <strong>${dueIds.length}</strong> pendientes para hoy. ` +
        (!dueIds.length && !practiceAllMode
          ? `<button type="button" class="ctrl-btn" id="warmup-practice-now">Practicar ahora de todas formas</button>`
          : practiceAllMode && !dueIds.length
            ? `<button type="button" class="ctrl-btn" id="warmup-only-due">Volver a solo pendientes</button>`
            : "");
      statusEl.querySelector("#warmup-practice-now")?.addEventListener("click", () => {
        practiceAllMode = true;
        renderWarmup();
      });
      statusEl.querySelector("#warmup-only-due")?.addEventListener("click", () => {
        practiceAllMode = false;
        renderWarmup();
      });
    }

    if (!batch.length) {
      container.innerHTML = `<p class="status-bar">No tienes repasos vencidos todavía (tus tarjetas recién guardadas vencen en 24 h).</p>`;
      return;
    }

    container.innerHTML = batch
      .map((id, idx) => {
        const info = boxes[id] || {};
        const word = id.replace(/^en:/, "");
        const es = info.es || (vocabCatalog[id] && vocabCatalog[id].es) || "(sin definición)";
        const colloc = info.colloc || (vocabCatalog[id] && vocabCatalog[id].colloc) || "";
        const ansId = `warmup-ans-${idx}`;
        return `
          <div class="vocab-card">
            <div class="vocab-word">${escapeHtml(word)}</div>
            <div id="${ansId}" class="vocab-es model-reveal is-concealed" style="margin-top:6px;">
              ${escapeHtml(es)}${colloc ? ` · <span style="font-weight:400;color:var(--muted);">${escapeHtml(colloc)}</span>` : ""}
            </div>
            <div class="vocab-card-foot">
              <button type="button" class="ctrl-btn" data-w-reveal="${ansId}" aria-expanded="false">👁 Ver significado</button>
              <span>
                <button type="button" class="ctrl-btn" data-w-ok="${escapeHtml(id)}" aria-label="Recordé ${escapeHtml(word)}">✓</button>
                <button type="button" class="ctrl-btn" data-w-miss="${escapeHtml(id)}" aria-label="Repasar ${escapeHtml(word)}">↺</button>
              </span>
            </div>
            <div class="vocab-colloc">Caja ${info.box || 1} · Consultas: ${info.lookups || 0}</div>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll("[data-w-reveal]").forEach((b) => {
      b.addEventListener("click", () => {
        const el = document.getElementById(b.dataset.wReveal);
        if (!el) return;
        const concealed = el.classList.toggle("is-concealed");
        b.setAttribute("aria-expanded", String(!concealed));
        b.textContent = concealed ? "👁 Ver significado" : "Ocultar";
      });
    });
    container.querySelectorAll("[data-w-ok]").forEach((b) => {
      b.addEventListener("click", () => {
        if (evalMod) saveLeitner(evalMod.recordLeitnerAnswer(loadLeitner(), b.dataset.wOk, true));
        renderWarmup();
      });
    });
    container.querySelectorAll("[data-w-miss]").forEach((b) => {
      b.addEventListener("click", () => {
        if (evalMod) saveLeitner(evalMod.recordLeitnerAnswer(loadLeitner(), b.dataset.wMiss, false));
        renderWarmup();
      });
    });
  }

  /* Quiz de comprensión */
  function initQuiz() {
    const btn = document.getElementById("check-quiz-btn");
    const summaryEl = document.getElementById("quiz-summary");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const qs = Array.from(document.querySelectorAll(".quiz-question"));
      const unanswered = qs.filter((q) => !q.querySelector("input[type='radio']:checked")).length;
      if (unanswered > 0) {
        qs.forEach((q) => {
          const sel = q.querySelector("input[type='radio']:checked");
          const fbEl = q.querySelector(".quiz-feedback");
          if (!sel && fbEl) {
            fbEl.textContent = "Selecciona una opción antes de comprobar.";
            fbEl.className = "quiz-feedback is-err";
          }
        });
        if (summaryEl) {
          summaryEl.textContent = `Responde todas las preguntas antes de comprobar (te faltan ${unanswered} de ${qs.length}).`;
        }
        announce(`Faltan ${unanswered} preguntas por responder.`);
        return;
      }

      let score = 0;
      qs.forEach((q) => {
        const ans = q.dataset.answer;
        const sel = q.querySelector("input[type='radio']:checked");
        const fbEl = q.querySelector(".quiz-feedback");
        const ok = sel.value === ans;
        if (ok) score += 1;
        const optLabel = sel.closest(".quiz-option");
        const fb = (optLabel && optLabel.dataset.feedback) || (ok ? "¡Correcto!" : "Revisa el texto.");
        if (fbEl) {
          fbEl.textContent = fb;
          fbEl.className = ok ? "quiz-feedback is-ok" : "quiz-feedback is-err";
        }
      });
      if (summaryEl) {
        summaryEl.textContent = `Resultado: ${score}/${qs.length} respuestas correctas.`;
      }
      const lessonId = document.body.dataset.lessonId;
      if (score >= 4 && lessonId) markLessonCompleted(lessonId);
      announce(`Comprensión comprobada: ${score} de ${qs.length}.`);
    });
  }

  /* Botones de revelar (con bloqueo suave >= 12 chars en #summary-model) y guardado masivo */
  function initRevealsAndSave() {
    document.querySelectorAll("[data-reveal-target]").forEach((btn) => {
      const target = document.getElementById(btn.dataset.revealTarget);
      if (!target) return;
      target.classList.add("is-concealed");
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", () => {
        const minChars = Number(btn.dataset.minChars || 0);
        const inputId = btn.dataset.requiresInput;
        const hintEl = btn.dataset.hintEl ? document.getElementById(btn.dataset.hintEl) : null;
        if (minChars > 0 && inputId && target.classList.contains("is-concealed")) {
          const inputEl = document.getElementById(inputId);
          const len = (inputEl && inputEl.value ? inputEl.value.trim().length : 0);
          if (len < minChars) {
            if (hintEl) {
              hintEl.textContent = `Escribe primero una frase breve en español (al menos ${minChars} caracteres) para comprobar tu comprensión antes de revelar el modelo.`;
            }
            if (inputEl) inputEl.focus();
            announce("Escribe primero una frase breve antes de revelar el resumen modelo.");
            return;
          }
          if (hintEl) hintEl.textContent = "";
        }
        const hidden = target.classList.toggle("is-concealed");
        btn.setAttribute("aria-expanded", String(!hidden));
        btn.textContent = hidden ? btn.dataset.labelShow : btn.dataset.labelHide;
      });
    });

    const saveAllBtn = document.getElementById("save-all-vocab-btn");
    const saveStatus = document.getElementById("save-vocab-status");
    if (saveAllBtn) {
      saveAllBtn.addEventListener("click", () => {
        const cards = Array.from(document.querySelectorAll(".vocab-card[data-vocab-term]"));
        let st = loadLeitner();
        cards.forEach((el) => {
          const term = el.dataset.vocabTerm;
          if (evalMod) {
            st = evalMod.addLeitnerCard(st, `en:${term.toLowerCase()}`, {
              es: el.dataset.vocabEs || el.querySelector(".vocab-es")?.textContent?.trim() || "",
              colloc: el.querySelector(".vocab-colloc")?.textContent?.trim() || "",
            });
          }
        });
        saveLeitner(st);
        renderWarmup();
        if (saveStatus) saveStatus.textContent = `✓ ${cards.length} tarjetas guardadas en Leitner (primer repaso en 24 h).`;
        announce(`${cards.length} tarjetas guardadas en Leitner.`);
      });
    }
  }

  let globalListenersWired = false;
  let onProgressChangeCb = null;

  function ensurePopoverElement() {
    let pop = document.getElementById("gloss-popover");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "gloss-popover";
      pop.className = "gloss-popover hidden";
      pop.setAttribute("role", "dialog");
      pop.setAttribute("aria-modal", "false");
      pop.setAttribute("aria-label", "Glosa de vocabulario");
      document.body.appendChild(pop);
    }
    return pop;
  }

  function mountLesson(lessonId, onProgressChange) {
    practiceAllMode = false;
    onProgressChangeCb = typeof onProgressChange === "function" ? onProgressChange : null;
    if (lessonId) document.body.dataset.lessonId = lessonId;
    const pop = ensurePopoverElement();
    pop.classList.add("hidden");
    vocabCatalog = buildCatalogFromDom();
    initGlosses();
    renderWarmup();
    renderCompletedBadges();
    initQuiz();
    initRevealsAndSave();
    initBackupControls();
  }

  window.ReadBook = window.ReadBook || {};
  window.ReadBook.mountLesson = mountLesson;

  // Solo auto-inicializar cuando se abre una página standalone de ingles/*.html
  if (document.body && document.body.dataset && document.body.dataset.lessonId) {
    const startStandalone = () => {
      initThemeAndFov();
      mountLesson(document.body.dataset.lessonId);
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", startStandalone);
    } else {
      startStandalone();
    }
  }
})();
