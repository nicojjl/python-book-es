(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  let timerInterval = null;

  const BLOCK_DEFAULT_LESSONS = {
    "mexam-fundamentos": ["m1-leccion-1", "m3-leccion-2", "m5-leccion-1"],
    "mexam-programador": ["m8-leccion-1", "m9-leccion-2", "m10-leccion-1"],
    "mexam-profesional": ["m13-leccion-2", "m14-leccion-1", "m15-leccion-1"],
    "mexam-algoritmico": ["m16-leccion-1", "m16-leccion-3", "m16-leccion-5"],
    "mexam-experto": ["m17-leccion-1", "m17-leccion-2", "m18-leccion-4"],
    "mexam-competencias": ["m1-leccion-1", "m8-leccion-1", "m13-leccion-1"]
  };

  function mulberry32(a) {
    let t = a >>> 0;
    return function () {
      t += 0x6d2b79f5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithSeed(items, seed) {
    const arr = [...items];
    const rand = mulberry32(seed);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function getHistory() {
    const st = PyBook.storage;
    const key = st?.KEYS?.MEXAM_HISTORY?.key || "pybook_mexam_history_v1";
    const data = st ? st.get(key, {}) : {};
    return data && typeof data === "object" ? data : {};
  }

  function saveAttempt(examId, attempt) {
    const st = PyBook.storage;
    const key = st?.KEYS?.MEXAM_HISTORY?.key || "pybook_mexam_history_v1";
    const all = getHistory();
    const list = Array.isArray(all[examId]) ? all[examId] : [];
    list.unshift(attempt);
    all[examId] = list.slice(0, 10);
    if (st) st.set(key, all);
    return all[examId];
  }

  function pickFreshSeed(examId, count) {
    const hist = getHistory()[examId] || [];
    const lastSeed = hist.length ? Number(hist[0].seed) : 0;
    const lastOrder = hist.length ? String(hist[0].orderSig || "") : "";
    let seed = ((Date.now() ^ Math.floor(Math.random() * 1e6)) >>> 0) || 1337;
    for (let k = 0; k < 8; k++) {
      if (seed !== lastSeed) {
        const order = shuffleWithSeed([...Array(count).keys()], seed).join(",");
        if (order !== lastOrder || count <= 1) break;
      }
      seed = (seed + 7919) >>> 0;
    }
    return seed;
  }

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function enhanceExam(article, examId) {
    clearTimer();
    if (!article || !examId || !examId.startsWith("mexam-")) return;
    const quizEl = article.querySelector(".quiz-container");
    if (!quizEl) return;

    const originalQuestions = Array.from(quizEl.querySelectorAll(".quiz-question"));
    if (!originalQuestions.length) return;
    originalQuestions.forEach((q, idx) => {
      if (!q.dataset.origIdx) q.dataset.origIdx = String(idx);
    });

    const footer = quizEl.querySelector(".quiz-footer");
    const submitBtn = quizEl.querySelector(".quiz-submit-btn");

    // Toolbar: seed + new attempt + optional timer
    const toolbar = document.createElement("div");
    toolbar.className = "mexam-toolbar";

    let currentSeed = pickFreshSeed(examId, originalQuestions.length);
    const seedBadge = document.createElement("span");
    seedBadge.className = "mexam-seed-badge";

    const newSeedBtn = document.createElement("button");
    newSeedBtn.type = "button";
    newSeedBtn.className = "code-btn";
    newSeedBtn.textContent = "🎲 Nuevo intento (semilla nueva)";

    const timerBtn = document.createElement("button");
    timerBtn.type = "button";
    timerBtn.className = "code-btn";
    timerBtn.textContent = "⏱ Activar temporizador (20:00)";

    const timerReadout = document.createElement("span");
    timerReadout.className = "mexam-timer-readout";
    timerReadout.setAttribute("role", "timer");
    timerReadout.textContent = "";

    let timerRunning = false;
    let remainingSec = 20 * 60;
    let elapsedSec = 0;

    const applyOrder = (seed) => {
      currentSeed = seed;
      seedBadge.textContent = `Semilla #${seed % 100000}`;
      const shuffled = shuffleWithSeed(originalQuestions, seed);
      const anchor = footer || null;
      shuffled.forEach((qEl, i) => {
        qEl.classList.remove("is-correct", "is-wrong");
        qEl.querySelectorAll("input[type='radio']").forEach((r) => {
          r.checked = false;
        });
        qEl.querySelectorAll(".quiz-option").forEach((o) => o.classList.remove("is-correct-answer"));
        const fb = qEl.querySelector(".quiz-feedback");
        if (fb) {
          fb.textContent = "";
          fb.className = "quiz-feedback";
        }
        const prompt = qEl.querySelector(".quiz-prompt");
        if (prompt) {
          prompt.innerHTML = prompt.innerHTML.replace(/^\s*\d+\.\s*/, `${i + 1}. `);
        }
        quizEl.insertBefore(qEl, anchor);
      });
    };

    applyOrder(currentSeed);

    newSeedBtn.addEventListener("click", () => {
      const nextSeed = pickFreshSeed(examId, originalQuestions.length);
      applyOrder(nextSeed);
      elapsedSec = 0;
      const rep = quizEl.querySelector(".mexam-report");
      if (rep) rep.remove();
      PyBook.announce?.(`Nuevo intento generado con semilla ${nextSeed % 100000}.`);
    });

    timerBtn.addEventListener("click", () => {
      if (timerRunning) {
        clearTimer();
        timerRunning = false;
        timerBtn.textContent = "▶ Reanudar temporizador";
      } else {
        timerRunning = true;
        timerBtn.textContent = "⏸ Pausar temporizador";
        timerReadout.textContent = `Restante: ${formatTime(remainingSec)}`;
        timerInterval = setInterval(() => {
          if (!article.isConnected) {
            clearTimer();
            return;
          }
          elapsedSec += 1;
          if (remainingSec > 0) remainingSec -= 1;
          timerReadout.textContent = remainingSec > 0
            ? `Restante: ${formatTime(remainingSec)}`
            : "Tiempo cumplido (puedes terminar y revisar)";
        }, 1000);
      }
    });

    toolbar.append(seedBadge, newSeedBtn, timerBtn, timerReadout);
    quizEl.insertBefore(toolbar, quizEl.firstChild);

    // Report container rendered after submit
    const renderReport = (historyList, analysis) => {
      let rep = quizEl.querySelector(".mexam-report");
      if (rep) rep.remove();
      rep = document.createElement("section");
      rep.className = "mexam-report";
      rep.setAttribute("aria-label", "Diagnóstico del examen");

      const h3 = document.createElement("h3");
      h3.textContent = `Diagnóstico del intento (${analysis.score}/${analysis.total})`;

      // 1. Competency breakdown
      const compTitle = document.createElement("h4");
      compTitle.textContent = "Desglose por área";
      const compUl = document.createElement("ul");
      compUl.className = "mexam-report-list";
      analysis.areas.forEach((a) => {
        const li = document.createElement("li");
        li.textContent = `${a.name}: ${a.hits}/${a.total} (${Math.round((a.hits / a.total) * 100)}%)`;
        compUl.appendChild(li);
      });

      // 2. Misconceptions
      const miscTitle = document.createElement("h4");
      miscTitle.textContent = "Malentendidos detectados";
      const miscP = document.createElement("p");
      miscP.textContent = analysis.misconceptions.length
        ? analysis.misconceptions.join(" · ")
        : "Sin malentendidos recurrentes detectados en este intento.";

      // 3. 3-lesson review plan
      const planTitle = document.createElement("h4");
      planTitle.textContent = "Plan de repaso (3 lecciones)";
      const planOl = document.createElement("ol");
      planOl.className = "mexam-report-list";
      analysis.reviewLessons.slice(0, 3).forEach((lid) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#${lid}`;
        a.textContent = `Repasar lección ${lid}`;
        li.appendChild(a);
        planOl.appendChild(li);
      });

      // 4. History
      const histTitle = document.createElement("h4");
      histTitle.textContent = `Historial de intentos (${historyList.length})`;
      const histUl = document.createElement("ul");
      histUl.className = "mexam-report-list";
      historyList.slice(0, 5).forEach((h) => {
        const li = document.createElement("li");
        const dt = new Date(h.ts).toLocaleDateString("es-CL");
        li.textContent = `${dt} · Semilla #${h.seed % 100000} · ${h.score}/${h.total}${h.elapsedSec ? ` (${formatTime(h.elapsedSec)})` : ""}`;
        histUl.appendChild(li);
      });

      rep.append(h3, compTitle, compUl, miscTitle, miscP, planTitle, planOl, histTitle, histUl);
      quizEl.appendChild(rep);
    };

    const existingHist = getHistory()[examId] || [];
    if (existingHist.length) {
      const hNote = document.createElement("p");
      hNote.className = "mexam-last-attempt";
      const last = existingHist[0];
      hNote.textContent = `Último intento registrado: ${last.score}/${last.total} (Semilla #${last.seed % 100000}).`;
      toolbar.after(hNote);
    }

    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        const qs = Array.from(quizEl.querySelectorAll(".quiz-question"));
        let score = 0;
        const areaMap = new Map();
        const miscSet = new Set();
        const lessonSet = new Set();

        qs.forEach((qEl) => {
          const expected = qEl.dataset.answer;
          const selected = qEl.querySelector("input[type='radio']:checked");
          const ok = Boolean(selected && selected.value === expected);
          if (ok) score += 1;

          const allFb = Array.from(qEl.querySelectorAll(".quiz-option"))
            .map((o) => o.dataset.feedback || "")
            .join(" ");
          const modMatch = allFb.match(/M[óo]dulo\s*(\d+)/i);
          const areaName = modMatch ? `Módulo ${modMatch[1]}` : "Bloque general";
          const area = areaMap.get(areaName) || { name: areaName, hits: 0, total: 0 };
          area.total += 1;
          if (ok) area.hits += 1;
          areaMap.set(areaName, area);

          if (!ok && selected) {
            const opt = selected.closest(".quiz-option");
            const misc = opt?.dataset.misconception || "";
            if (misc) miscSet.add(misc.replace(/[-_]+/g, " "));
            const fb = opt?.dataset.feedback || "";
            const lMatch = fb.match(/M[óo]dulo\s*(\d+)/i);
            if (lMatch) lessonSet.add(`m${lMatch[1]}-leccion-1`);
          }
        });

        const defaults = BLOCK_DEFAULT_LESSONS[examId] || ["m1-leccion-1", "m5-leccion-1", "m8-leccion-1"];
        defaults.forEach((d) => {
          if (lessonSet.size < 3) lessonSet.add(d);
        });

        const orderSig = qs.map((q) => q.dataset.origIdx).join(",");
        const hist = saveAttempt(examId, {
          ts: Date.now(),
          seed: currentSeed,
          orderSig,
          score,
          total: qs.length,
          elapsedSec
        });

        renderReport(hist, {
          score,
          total: qs.length,
          areas: Array.from(areaMap.values()),
          misconceptions: Array.from(miscSet),
          reviewLessons: Array.from(lessonSet)
        });
      });
    }
  }

  PyBook.mexam = {
    enhanceExam,
    clearTimer
  };
})();
