(function () {
  "use strict";

  const storage = window.ReadBook && window.ReadBook.storage;
  const evalMod = window.ReadBookEval;

  const LEITNER_KEY = (storage && storage.KEYS.LEITNER.key) || "readbook_leitner_v1";
  const COMPLETED_KEY = (storage && storage.KEYS.COMPLETED.key) || "readbook_completed_v1";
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

    const footer = exportBtn?.closest("footer");
    if (footer && !footer.querySelector(".readbook-backup-label")) {
      const label = document.createElement("span");
      label.className = "readbook-backup-label";
      label.textContent = "Herramientas de progreso";
      footer.prepend(label);
      const closing = footer.parentElement.querySelector("#summary-input")?.closest(".stage-card");
      if (closing?.parentElement === footer.parentElement) closing.after(footer);
    }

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
    const savedTheme = storage?.getTheme?.() || storage?.get("readbook_theme_v1", "paper") || "paper";
    document.documentElement.setAttribute("data-theme", savedTheme);
    if (themeSel) {
      themeSel.value = savedTheme;
      themeSel.addEventListener("change", () => {
        document.documentElement.setAttribute("data-theme", themeSel.value);
        if (storage?.setTheme) storage.setTheme(themeSel.value);
        else storage?.set("readbook_theme_v1", themeSel.value);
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


  function extractSentenceContext(btn) {
    const block = btn?.closest("p, li, td, blockquote");
    if (!block) return "";
    const full = (block.textContent || "").replace(/\s+/g, " ").trim();
    if (!full) return "";
    const term = (btn.dataset.term || btn.textContent || "").trim().toLowerCase();
    const parts = full.split(/(?<=[.!?])\s+/);
    const hit = parts.find((s) => term && s.toLowerCase().includes(term)) || parts[0] || full;
    return hit.length > 180 ? hit.slice(0, 177) + "..." : hit;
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
    const hintEn = (btn.dataset.hintEn || "").trim();
    const colloc = btn.dataset.colloc || "";
    const note = btn.dataset.note || "";
    const kind = btn.dataset.kind || "new";
    const termId = `en:${term.toLowerCase()}`;

    const levelAttr = (
      document.body.dataset.level ||
      document.querySelector(".lesson-article[data-level], #chapter-article[data-level]")?.dataset.level ||
      ((document.body.dataset.lessonId || "").match(/^(a1|a2|b1|b2|c1|c2)/i) || [])[1] ||
      ""
    ).toUpperCase();
    const isStagedUpper = /^(B1|B2|C1|C2)$/.test(levelAttr) && Boolean(hintEn);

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

    const esBlockHtml = `
      <p class="gloss-pop-es">${escapeHtml(es)}</p>
      ${colloc ? `<p class="gloss-pop-meta"><strong>Colocación:</strong> ${escapeHtml(colloc)}</p>` : ""}
      ${note ? `<p class="gloss-pop-meta">${escapeHtml(note)}</p>` : ""}
    `;

    popover.innerHTML = `
      <div class="gloss-pop-head">
        <span class="gloss-pop-term">${escapeHtml(term)}</span>
        <span class="${tagClass}">${tagLabel}</span>
      </div>
      ${isStagedUpper ? `<p class="gloss-pop-hint-en"><strong>Pista (EN):</strong> ${escapeHtml(hintEn)}</p><div id="gloss-es-reveal" class="gloss-es-reveal hidden">${esBlockHtml}</div>` : esBlockHtml}
      ${lookupNote ? `<p class="gloss-pop-meta">${escapeHtml(lookupNote)}</p>` : ""}
      <div class="gloss-pop-actions">
        ${isStagedUpper ? `<button type="button" class="ctrl-btn" id="gloss-reveal-es-btn" aria-expanded="false">Ver en español</button>` : ""}
        <button type="button" class="ctrl-btn" id="gloss-save-btn">${alreadySaved ? "✓ En Leitner" : "+ Guardar a Leitner"}</button>
        <button type="button" class="ctrl-btn" id="gloss-close-btn" aria-label="Cerrar glosa">✕</button>
      </div>
    `;

    popover.classList.remove("hidden");
    positionGlossPopover(popover, btn);

    const revealEsBtn = popover.querySelector("#gloss-reveal-es-btn");
    const esRevealDiv = popover.querySelector("#gloss-es-reveal");
    const saveBtn = popover.querySelector("#gloss-save-btn");
    const closeBtn = popover.querySelector("#gloss-close-btn");

    revealEsBtn?.addEventListener("click", () => {
      if (!esRevealDiv) return;
      const nowHidden = esRevealDiv.classList.toggle("hidden");
      revealEsBtn.setAttribute("aria-expanded", String(!nowHidden));
      revealEsBtn.textContent = nowHidden ? "Ver en español" : "Ocultar español";
      positionGlossPopover(popover, btn);
      if (!nowHidden) announce(`Traducción al español de "${term}": ${es}`);
    });

    saveBtn?.addEventListener("click", () => {
      const context = extractSentenceContext(btn);
      const next = evalMod ? evalMod.addLeitnerCard(loadLeitner(), termId, { es, colloc, context }) : loadLeitner();
      saveLeitner(next);
      renderWarmup();
      announce(`"${term}" guardada en tu repaso Leitner.`);
      saveBtn.textContent = "✓ En Leitner";
    });
    closeBtn?.addEventListener("click", () => closeGlossPopover(true));

    (revealEsBtn || saveBtn || closeBtn)?.focus();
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


  /* Toggle "Modo lectura limpia" en la sección 3 (oculta subrayados de glosas para segunda pasada) */
  function initCleanReadingMode() {
    const container =
      document.querySelector(".chapter-article") ||
      document.querySelector(".lesson-article") ||
      document.body;
    if (container) container.classList.remove("clean-reading-mode");

    const glosses = document.querySelectorAll(".microtext-body .gloss-btn");
    if (!glosses.length) return; // En modo examen sin glosas no se necesita

    let toolbar = document.querySelector(".reading-controls");
    if (!toolbar) {
      const stage3 = document.getElementById("stage-3");
      const section = stage3 ? stage3.closest("section.stage-card") : document.querySelector(".microtext-card")?.closest("section");
      if (section) {
        toolbar = document.createElement("div");
        toolbar.className = "reading-controls";
        toolbar.setAttribute("role", "toolbar");
        toolbar.setAttribute("aria-label", "Controles de lectura");
        const firstCard = section.querySelector(".microtext-card, .microtexts-grid");
        if (firstCard) section.insertBefore(toolbar, firstCard);
        else section.appendChild(toolbar);
      }
    }

    let cleanBtn = document.getElementById("toggle-clean-reading-btn") || document.getElementById("toggle-glosses-btn");
    if (!cleanBtn && toolbar) {
      cleanBtn = document.createElement("button");
      cleanBtn.type = "button";
      cleanBtn.id = "toggle-clean-reading-btn";
      cleanBtn.className = "ctrl-btn";
      cleanBtn.setAttribute("aria-pressed", "false");
      cleanBtn.textContent = "📖 Modo lectura limpia";
      toolbar.prepend(cleanBtn);
    } else if (cleanBtn && cleanBtn.id === "toggle-glosses-btn") {
      // Unificar etiqueta y comportamiento del botón existente en A1-A2
      cleanBtn.textContent = "📖 Modo lectura limpia";
      cleanBtn.setAttribute("aria-pressed", "false");
    }

    if (!cleanBtn || cleanBtn.dataset.cleanWired) return;
    cleanBtn.dataset.cleanWired = "1";
    cleanBtn.addEventListener("click", () => {
      const active = container.classList.toggle("clean-reading-mode");
      cleanBtn.setAttribute("aria-pressed", String(active));
      cleanBtn.classList.toggle("is-active", active);
      cleanBtn.textContent = active ? "👁 Mostrar pistas de glosa" : "📖 Modo lectura limpia";
      if (active) closeGlossPopover(false);
      announce(active ? "Modo lectura limpia activado: subrayados de glosas ocultos." : "Pistas de glosa visibles nuevamente.");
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
            ${info.context ? `<div class="vocab-context" lang="en">«${escapeHtml(info.context)}»</div>` : ""}
            <div id="${ansId}" class="vocab-es model-reveal is-concealed ing-u-30">
              ${escapeHtml(es)}${colloc ? ` · <span class="ing-u-31">${escapeHtml(colloc)}</span>` : ""}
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

  /* Quiz de comprensión (incluye soporte True / False / Not Given + evidencia en B1+) */

  function classifyReadingQuestionType(q) {
    const explicit = (q.dataset.skillType || q.dataset.questionType || "").trim().toLowerCase();
    if (explicit) return explicit;
    const legendText = (q.querySelector("legend")?.textContent || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    if (/falso amigo|false friend/.test(legendText)) return "falso_amigo";
    if (/escaneo|scan/.test(legendText)) return "escaneo";
    if (/vocabulario|vocab/.test(legendText)) return "vocabulario";
    if (/gramatica|grammar/.test(legendText)) return "gramatica";
    if (/true\s*\/\s*false|not given|tfng/.test(legendText)) return "tfng";
    if (/inferencia|implica|tono|proposito/.test(legendText)) return "inferencia";
    if (/idea principal|resumen/.test(legendText)) return "idea_principal";
    return "comprension_lectora";
  }

  let reportScriptPromise = null;
  function ensureReportScript() {
    if (window.ReadBookReport) return Promise.resolve(window.ReadBookReport);
    if (reportScriptPromise) return reportScriptPromise;
    const baseScript = document.querySelector('script[src*="lectura-glosas.js"]');
    const srcUrl = baseScript
      ? baseScript.src.replace(/lectura-glosas\.js(?:\?.*)?$/, "learning-report.js")
      : "ingles/js/learning-report.js";
    reportScriptPromise = new Promise((resolve) => {
      const existing = document.querySelector('script[src*="learning-report.js"]');
      if (existing) {
        if (window.ReadBookReport) return resolve(window.ReadBookReport);
        existing.addEventListener("load", () => resolve(window.ReadBookReport || null), { once: true });
        existing.addEventListener("error", () => resolve(null), { once: true });
        return;
      }
      const sc = document.createElement("script");
      sc.src = srcUrl;
      sc.onload = () => resolve(window.ReadBookReport || null);
      sc.onerror = () => resolve(null);
      document.head.appendChild(sc);
    });
    return reportScriptPromise;
  }

  function renderLearningReportIfPresent() {
    const rootEl = document.getElementById("learning-report-root");
    if (!rootEl) return;
    if (window.ReadBookReport) {
      window.ReadBookReport.render(rootEl, { storage });
      return;
    }
    ensureReportScript().then((mod) => {
      if (mod && document.body.contains(rootEl)) {
        mod.render(rootEl, { storage });
      }
    });
  }

  function initLearningReportSection() {
    const existingRoot = document.getElementById("learning-report-root");
    if (existingRoot) {
      renderLearningReportIfPresent();
      return;
    }
    const article = document.querySelector("article.lesson-article") || document.querySelector(".lesson-article");
    if (!article || document.getElementById("diagnostic-app")) return;
    const details = document.createElement("details");
    details.id = "learning-report-details";
    details.className = "stage-card learning-report-details";
    const summary = document.createElement("summary");
    summary.className = "learning-report-summary-toggle";
    summary.textContent = "📊 Mi informe de aprendizaje (errores frecuentes, palabras difíciles y destreza más débil)";
    const rootEl = document.createElement("div");
    rootEl.id = "learning-report-root";
    details.append(summary, rootEl);
    details.addEventListener("toggle", () => {
      if (details.open) renderLearningReportIfPresent();
    });
    const footer = article.querySelector('footer[aria-label*="Respaldo"]');
    const closing = article.querySelector("#summary-input")?.closest(".stage-card");
    if (closing) closing.before(details);
    else if (footer) footer.before(details);
    else article.appendChild(details);
  }

  function initQuiz() {
    const btn = document.getElementById("check-quiz-btn");
    const summaryEl = document.getElementById("quiz-summary");
    if (!btn) return;

    // Montar selector de evidencia en preguntas con data-evidence="..."
    const allQs = Array.from(document.querySelectorAll(".quiz-question"));
    const paraCount = Math.max(2, document.querySelectorAll(".microtext-body p").length);
    allQs.forEach((q, idx) => {
      const expectedEv = (q.dataset.evidence || "").trim();
      if (!expectedEv || q.querySelector(".quiz-evidence-select")) return;
      const rawOpts = (q.dataset.evidenceOptions || "").split("|").map((s) => s.trim()).filter(Boolean);
      const options = rawOpts.length
        ? rawOpts
        : [
            ...Array.from({ length: Math.min(paraCount, 6) }, (_, i) => `Párrafo ${i + 1}`),
            "No aparece en el texto",
          ];
      if (!options.some((o) => o.toLowerCase() === expectedEv.toLowerCase())) {
        options.unshift(expectedEv);
      }
      const box = document.createElement("div");
      box.className = "quiz-evidence-box";
      const selId = `quiz-evidence-${idx + 1}`;
      box.innerHTML = `
        <label for="${selId}"><strong>Evidencia de respaldo:</strong></label>
        <select id="${selId}" class="quiz-evidence-select" aria-label="Selecciona la cita o párrafo de respaldo">
          <option value="">— Elige párrafo o cita —</option>
          ${options.map((o) => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join("")}
        </select>
      `;
      const fbEl = q.querySelector(".quiz-feedback");
      if (fbEl) q.insertBefore(box, fbEl);
      else q.appendChild(box);
    });

    btn.addEventListener("click", () => {
      const qs = Array.from(document.querySelectorAll(".quiz-question"));
      const unanswered = qs.filter((q) => !q.querySelector("input[type='radio']:checked")).length;
      const missingEvidence = qs.filter((q) => {
        if (!q.dataset.evidence) return false;
        const evSel = q.querySelector(".quiz-evidence-select");
        return !evSel || !evSel.value.trim();
      }).length;

      if (unanswered > 0 || missingEvidence > 0) {
        qs.forEach((q) => {
          const sel = q.querySelector("input[type='radio']:checked");
          const evSel = q.dataset.evidence ? q.querySelector(".quiz-evidence-select") : null;
          const fbEl = q.querySelector(".quiz-feedback");
          if (!fbEl) return;
          if (!sel) {
            fbEl.textContent = "Selecciona una opción antes de comprobar.";
            fbEl.className = "quiz-feedback is-err";
          } else if (evSel && !evSel.value.trim()) {
            fbEl.textContent = "Selecciona la cita o párrafo de respaldo antes de ver el feedback.";
            fbEl.className = "quiz-feedback is-err";
          }
        });
        if (summaryEl) {
          summaryEl.textContent =
            unanswered > 0
              ? `Responde todas las preguntas antes de comprobar (te faltan ${unanswered} de ${qs.length}).`
              : "Selecciona la evidencia (cita o párrafo de respaldo) antes de comprobar.";
        }
        announce("Completa las respuestas y evidencias antes de comprobar.");
        return;
      }

      let score = 0;
      const byType = {};
      const trackType = (typeKey, isOk) => {
        if (!byType[typeKey]) byType[typeKey] = { ok: 0, miss: 0 };
        if (isOk) byType[typeKey].ok += 1;
        else byType[typeKey].miss += 1;
      };
      qs.forEach((q) => {
        const ans = q.dataset.answer;
        const sel = q.querySelector("input[type='radio']:checked");
        const fbEl = q.querySelector(".quiz-feedback");
        const expectedEv = (q.dataset.evidence || "").trim();
        const evSel = expectedEv ? q.querySelector(".quiz-evidence-select") : null;
        const chosenEv = evSel ? evSel.value.trim() : "";

        const ansOk = sel.value === ans;
        const evOk = !expectedEv || chosenEv.toLowerCase() === expectedEv.toLowerCase();
        const ok = ansOk && evOk;
        if (ok) score += 1;
        trackType(classifyReadingQuestionType(q), ansOk);
        if (expectedEv) trackType("evidencia", evOk);

        const optLabel = sel.closest(".quiz-option");
        const baseFb = (optLabel && optLabel.dataset.feedback) || (ansOk ? "¡Correcto!" : "Revisa el texto.");
        let finalFb = baseFb;
        if (expectedEv) {
          if (ansOk && evOk) {
            finalFb = `✓ Evidencia confirmada (${expectedEv}). ${baseFb}`;
          } else if (ansOk && !evOk) {
            finalFb = `Respuesta correcta, pero la evidencia no coincide (respaldo esperado: ${expectedEv}). ${baseFb}`;
          } else {
            finalFb = `${baseFb} (Evidencia esperada: ${expectedEv}.)`;
          }
        }
        if (fbEl) {
          fbEl.textContent = finalFb;
          fbEl.className = ok ? "quiz-feedback is-ok" : "quiz-feedback is-err";
        }
      });
      const passThreshold = Number(btn.dataset.passThreshold || 0.8);
      const passPercent = Math.round(passThreshold * 100);
      const pct = Math.round((100 * score) / Math.max(1, qs.length));
      const passed = qs.length > 0 && score / qs.length >= passThreshold;
      if (summaryEl) {
        summaryEl.textContent = `Resultado: ${score}/${qs.length} respuestas correctas (${pct}%).` +
          (btn.dataset.examMode === "true"
            ? (passed ? ` ¡Aprobado (>= ${passPercent}%)!` : ` No alcanzado el ${passPercent}% (mínimo ${Math.ceil(qs.length * passThreshold)}/${qs.length}). Puedes intentar la versión paralela.`)
            : "");
      }
      const passBox = document.getElementById("exam-pass-box");
      const retryBox = document.getElementById("exam-retry-box");
      if (passBox && retryBox) {
        passBox.classList.toggle("hidden", !passed);
        retryBox.classList.toggle("hidden", passed);
        stopExamTimer();
      }
      const lessonId = document.body.dataset.lessonId;
      if (lessonId && storage && typeof storage.recordQuizResult === "function") {
        storage.recordQuizResult(lessonId, { track: "reading", score: pct, byType });
        const detailsEl = document.getElementById("learning-report-details");
        if (!detailsEl || detailsEl.open) renderLearningReportIfPresent();
      }
      if (passed && lessonId) markLessonCompleted(lessonId);
      announce(`Comprensión comprobada: ${score} de ${qs.length} (${pct}%).`);
    });
  }

  /* Botones de revelar y guardado masivo */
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
        if (target.id === "summary-model" && target.classList.contains("is-concealed")) {
          const unchecked = btn.closest(".lesson-article, #chapter-article")?.querySelector(
            'fieldset.summary-checklist input[type="checkbox"]:not(:checked)'
          );
          if (unchecked) {
            if (hintEl) hintEl.textContent = "Marca los tres criterios de la lista antes de revelar el resumen modelo.";
            unchecked.focus();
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


  /* ========================================================================
     Diagnóstico adaptativo en hasta 4 etapas (readbook_diagnostic_v1)
     ======================================================================== */
  const DIAG_KEY = evalMod?.PROGRESS_KEYS?.diagnostic || "readbook_diagnostic_v1";

  function loadDiagnostic() {
    if (storage && typeof storage.get === "function") return storage.get(DIAG_KEY, null);
    try {
      const raw = localStorage.getItem(DIAG_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveDiagnostic(result) {
    if (storage && typeof storage.set === "function") {
      storage.set(DIAG_KEY, result);
      return;
    }
    try {
      localStorage.setItem(DIAG_KEY, JSON.stringify(result));
    } catch {
      // noop
    }
  }

  function initDiagnostic() {
    if (typeof window !== "undefined" && window.ReadBookDiagnostic) return;
    const app = document.getElementById("diagnostic-app");
    if (!app) return;

    const savedBanner = document.getElementById("diag-saved-banner");
    const finalSection = document.getElementById("diag-final-result");
    const resultTitle = document.getElementById("diag-result-title");
    const resultSummary = document.getElementById("diag-result-summary");
    const resultBreakdown = document.getElementById("diag-result-breakdown");
    const startLink = document.getElementById("diag-start-link");
    const retryBtn = document.getElementById("diag-retry-btn");
    const goC1Btn = document.getElementById("diag-go-c1-btn");
    const stopB2Btn = document.getElementById("diag-stop-b2-btn");
    const b2ChoiceMsg = document.getElementById("diag-b2-choice-msg");

    const stages = {
      a2b1: document.getElementById("diag-stage-a2b1"),
      a1: document.getElementById("diag-stage-a1"),
      b2: document.getElementById("diag-stage-b2"),
      b2choice: document.getElementById("diag-stage-b2-choice"),
      c1: document.getElementById("diag-stage-c1"),
    };

    const sessionScores = {};

    function setActiveStage(key) {
      Object.entries(stages).forEach(([k, el]) => {
        if (!el) return;
        el.classList.toggle("hidden", k !== key);
      });
      document.querySelectorAll("#diag-progress-bar .diag-pill").forEach((pill) => {
        const pillKey = pill.dataset.pill;
        pill.classList.toggle("is-active", pillKey === key || (key === "b2choice" && pillKey === "b2"));
      });
    }

    function renderSavedBanner(saved) {
      if (!savedBanner) return;
      if (!saved || !saved.recommendedLevel) {
        savedBanner.classList.add("hidden");
        return;
      }
      const dateStr = saved.completedAt ? new Date(saved.completedAt).toLocaleDateString("es-ES") : "";
      savedBanner.innerHTML =
        `<strong>Último diagnóstico guardado${dateStr ? ` (${escapeHtml(dateStr)})` : ""}:</strong> ` +
        `Recomendación <strong>${escapeHtml(saved.recommendedLevel)} · ${escapeHtml(saved.recommendedUnit)}</strong> ` +
        `— ${escapeHtml(saved.summary || "")}`;
      savedBanner.classList.remove("hidden");
    }

    function finishDiagnostic({ level, startUnit = 1, unit, summary }) {
      const targetHash = "#ingles-" + level.toLowerCase() + "-u" + startUnit + "-l1";
      const action = level === "A1" && startUnit === 1 ? "Empezar" : "Comenzar";
      const targetLabel = action + " en Inglés " + level + " · Unidad " + startUnit + " →";
      const record = {
        schemaVersion: 1,
        recommendedLevel: level,
        recommendedUnit: unit,
        targetHash,
        summary,
        scores: { ...sessionScores },
        completedAt: new Date().toISOString(),
      };
      saveDiagnostic(record);
      markLessonCompleted("diagnostico");
      renderSavedBanner(record);

      Object.values(stages).forEach((el) => el && el.classList.add("hidden"));
      if (resultTitle) resultTitle.textContent = `Recomendación: ${level} · ${unit}`;
      if (resultSummary) resultSummary.textContent = summary;
      if (resultBreakdown) {
        const parts = Object.entries(sessionScores).map(([st, sc]) => `${st.toUpperCase()}: ${sc.correct}/${sc.total} (${Math.round(sc.pct)}%)`);
        resultBreakdown.textContent = `Detalle de etapas completadas: ${parts.join(" · ")}.`;
      }
      if (startLink) {
        startLink.href = record.targetHash;
        startLink.textContent = targetLabel;
      }
      if (finalSection) finalSection.classList.remove("hidden");
      announce(`Diagnóstico completado. Recomendación: ${level} ${unit}.`);
    }

    function gradeStageForm(form) {
      const questions = Array.from(form.querySelectorAll("fieldset.quiz-question"));
      const errEl = form.querySelector(".diag-error");
      const unanswered = [];
      questions.forEach((fs, idx) => {
        if (!fs.querySelector('input[type="radio"]:checked')) unanswered.push(idx + 1);
      });
      if (unanswered.length) {
        if (errEl) errEl.textContent = `Responde todas las preguntas antes de continuar (faltan: ${unanswered.join(", ")}).`;
        return null;
      }
      if (errEl) errEl.textContent = "";

      let correct = 0;
      questions.forEach((fs) => {
        const expected = fs.dataset.answer;
        const checked = fs.querySelector('input[type="radio"]:checked');
        const label = checked?.closest("label.quiz-option");
        const fb = fs.querySelector(".quiz-feedback");
        const isOk = checked && checked.value === expected;
        if (isOk) correct++;
        if (fb) {
          fb.textContent = (isOk ? "✓ " : "✗ ") + (label?.dataset.feedback || "");
          fb.className = `quiz-feedback ${isOk ? "is-ok" : "is-err"}`;
        }
      });
      return { correct, total: questions.length, pct: (100 * correct) / Math.max(1, questions.length) };
    }

    function resetDiagnostic() {
      Object.keys(sessionScores).forEach((k) => delete sessionScores[k]);
      app.querySelectorAll("form.diag-form").forEach((form) => {
        form.reset();
        form.querySelectorAll(".quiz-feedback").forEach((fb) => {
          fb.textContent = "";
          fb.className = "quiz-feedback";
        });
        const errEl = form.querySelector(".diag-error");
        if (errEl) errEl.textContent = "";
      });
      if (finalSection) finalSection.classList.add("hidden");
      setActiveStage("a2b1");
    }

    app.querySelectorAll("form.diag-form").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const stage = form.dataset.stageForm;
        const res = gradeStageForm(form);
        if (!res) return;
        sessionScores[stage] = res;

        if (stage === "a2b1") {
          if (res.pct < 50) {
            setActiveStage("a1");
          } else if (res.pct < 75) {
            finishDiagnostic({
              level: "A2",
              unit: "Unidad 1 (A2-U1)",
              summary: "Tienes una base A1 funcional y comprendes ideas generales de textos cotidianos. Tu punto ideal de inicio es Nivel A2 · Unidad 1.",
            });
          } else {
            setActiveStage("b2");
          }
        } else if (stage === "a1") {
          if (res.pct < 50) {
            finishDiagnostic({
              level: "A1",
              unit: "Unidad 1 (A1-U1)",
              summary: "Conviene construir vocabulario base desde cero con cognados, verbos esenciales y microtextos guiados en Nivel A1 · Unidad 1.",
            });
          } else {
            finishDiagnostic({
              level: "A1",
              startUnit: 4,
              unit: "Unidad 4+ (A1-U4+)",
              summary: "Ya resuelves carteles, horarios y presentaciones básicas. Te corresponde iniciar en A1 · Unidad 4.",
            });
          }
        } else if (stage === "b2") {
          if (res.pct < 50) {
            finishDiagnostic({
              level: "B1",
              unit: "Unidad 1 (B1-U1)",
              summary: "Comprendes textos cotidianos con soltura, pero el vocabulario argumentativo B2 aún genera fricción. Tu punto óptimo es Nivel B1 · Unidad 1.",
            });
          } else if (res.pct < 75) {
            finishDiagnostic({
              level: "B2",
              unit: "Unidad 1 (B2-U1)",
              summary: "Manejas textos informativos intermedios-altos con buena precisión. Te recomendamos empezar en Nivel B2 · Unidad 1.",
            });
          } else {
            if (b2ChoiceMsg) {
              b2ChoiceMsg.textContent = `Obtuviste ${res.correct}/${res.total} (${Math.round(res.pct)}%) en el texto B2. Puedes continuar al microtexto analítico C1 para afinar tu ubicación o guardar B2 avanzado ahora mismo.`;
            }
            setActiveStage("b2choice");
          }
        } else if (stage === "c1") {
          if (res.pct < 75) {
            finishDiagnostic({
              level: "C1",
              unit: "Unidad 1 (C1-U1)",
              summary: "Dominas lectura B2 con solvencia y estás listo para textos académicos y matices implícitos en Nivel C1 · Unidad 1.",
            });
          } else {
            finishDiagnostic({
              level: "C2",
              unit: "Unidad 1 (C1 avanzado / C2)",
              summary: "Excelente comprensión de argumentos complejos y matices retóricos. Tu nivel de lectura es C1 avanzado / C2.",
            });
          }
        }
      });
    });

    goC1Btn?.addEventListener("click", () => setActiveStage("c1"));
    stopB2Btn?.addEventListener("click", () => {
      finishDiagnostic({
        level: "B2",
        startUnit: 6,
        unit: "Unidad 6+ (B2 avanzado)",
        summary: "Dominas textos B2 con alta precisión. Puedes comenzar en B2 avanzado o retomar el diagnóstico cuando quieras medir C1.",
      });
    });
    retryBtn?.addEventListener("click", resetDiagnostic);

    renderSavedBanner(loadDiagnostic());
    setActiveStage("a2b1");
  }


  let examTimerInterval = null;
  function stopExamTimer() {
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
  }

  function initExamTimer() {
    stopExamTimer();
    const display = document.getElementById("exam-timer-display");
    if (!display) return;
    const durationMin = Number(display.dataset.minutes || 20);
    const totalSec = durationMin * 60;
    let remaining = totalSec;
    const startBtn = document.getElementById("exam-timer-start");
    const pauseBtn = document.getElementById("exam-timer-pause");
    const resetBtn = document.getElementById("exam-timer-reset");
    const statusEl = document.getElementById("exam-timer-status");

    const fmt = (sec) => {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const r = String(sec % 60).padStart(2, "0");
      return `${m}:${r}`;
    };
    const render = () => {
      display.textContent = fmt(remaining);
    };
    render();

    startBtn?.addEventListener("click", () => {
      if (examTimerInterval || remaining <= 0) return;
      if (statusEl) statusEl.textContent = "En curso (orientativo)";
      examTimerInterval = setInterval(() => {
        remaining = Math.max(0, remaining - 1);
        render();
        if (remaining === 0) {
          stopExamTimer();
          if (statusEl) statusEl.textContent = "Tiempo orientativo cumplido (puedes terminar y comprobar).";
          announce(`Tiempo orientativo de ${durationMin} minutos cumplido.`);
        }
      }, 1000);
    });
    pauseBtn?.addEventListener("click", () => {
      stopExamTimer();
      if (statusEl) statusEl.textContent = "En pausa";
    });
    resetBtn?.addEventListener("click", () => {
      stopExamTimer();
      remaining = totalSec;
      render();
      if (statusEl) statusEl.textContent = `Listo (${durationMin} min)`;
    });
  }

  function mountLesson(lessonId, onProgressChange) {
    practiceAllMode = false;
    onProgressChangeCb = typeof onProgressChange === "function" ? onProgressChange : null;
    if (lessonId) document.body.dataset.lessonId = lessonId;
    const pop = ensurePopoverElement();
    pop.classList.add("hidden");
    vocabCatalog = buildCatalogFromDom();
    initGlosses();
    initCleanReadingMode();
    renderWarmup();
    document.querySelectorAll("[data-practice-leitner]").forEach((button) => {
      button.addEventListener("click", () => {
        document.getElementById("warmup-practice-now")?.click();
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("stage-1")?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
      });
    });
    renderCompletedBadges();
    initQuiz();
    initRevealsAndSave();
    initBackupControls();
    initDiagnostic();
    initExamTimer();
    initLearningReportSection();
  }

  window.ReadBook = window.ReadBook || {};
  window.ReadBook.mountLesson = mountLesson;
  window.ReadBook.stopExamTimer = stopExamTimer;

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
