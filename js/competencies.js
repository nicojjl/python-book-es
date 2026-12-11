(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  const COMPETENCIES = [
    {
      level: "1. Fundamentos (M1–M7)",
      id: "comp-vars-io",
      name: "Variables, entrada/salida y aritmética",
      lessons: ["m1-leccion-1", "m1-leccion-2", "m1-leccion-3", "m2-leccion-1"],
      exercises: ["ej-m1-1-2", "ej-m1-p1"],
      nextLesson: "m1-leccion-1"
    },
    {
      level: "1. Fundamentos (M1–M7)",
      id: "comp-flujo",
      name: "Control de flujo y bucles",
      lessons: ["m4-leccion-1", "m4-leccion-2", "m6-leccion-1", "m6-leccion-2"],
      exercises: ["ej-m4-1-1", "ej-m6-p1"],
      nextLesson: "m4-leccion-1"
    },
    {
      level: "1. Fundamentos (M1–M7)",
      id: "comp-datos",
      name: "Estructuras de datos básicas",
      lessons: ["m3-leccion-1", "m3-leccion-2", "m5-leccion-1", "m7-leccion-1"],
      exercises: ["ej-m3-1-1", "ej-m5-p12"],
      nextLesson: "m3-leccion-1"
    },
    {
      level: "1. Fundamentos (M1–M7)",
      id: "comp-funciones",
      name: "Funciones puras y composición",
      lessons: ["m5-leccion-1", "m5-leccion-2", "m5-leccion-3", "m5-leccion-4"],
      exercises: ["ej-m5-1-1", "ej-mexam-fundamentos-1"],
      nextLesson: "m5-leccion-1"
    },
    {
      level: "2. Programador (M8–M12)",
      id: "comp-poo",
      name: "Programación orientada a objetos",
      lessons: ["m8-leccion-1", "m8-leccion-2", "m8-leccion-4", "m8-leccion-6"],
      exercises: ["ej-m8-6-1", "ej-m8-p1"],
      nextLesson: "m8-leccion-1"
    },
    {
      level: "2. Programador (M8–M12)",
      id: "comp-archivos",
      name: "Archivos, JSON y excepciones",
      lessons: ["m9-leccion-1", "m9-leccion-2", "m9-leccion-3", "m9-proyecto-3"],
      exercises: ["ej-m9-p3-1", "ej-m9-p1"],
      nextLesson: "m9-leccion-1"
    },
    {
      level: "2. Programador (M8–M12)",
      id: "comp-testing-py",
      name: "Pruebas unitarias y estilo pythónico",
      lessons: ["m10-leccion-1", "m11-leccion-1", "m12-leccion-1", "m12-leccion-4"],
      exercises: ["ej-m10-p1", "ej-mexam-programador-1"],
      nextLesson: "m10-leccion-1"
    },
    {
      level: "3. Profesional (M13–M15)",
      id: "comp-poo-adv",
      name: "POO avanzada y modelos de datos",
      lessons: ["m13-leccion-1", "m13-leccion-2", "m13-leccion-4", "m13-proyecto-minibanco"],
      exercises: ["ej-m13-mb-1", "ej-m13-mb-2"],
      nextLesson: "m13-leccion-1"
    },
    {
      level: "3. Profesional (M13–M15)",
      id: "comp-ingenieria",
      name: "Ingeniería, logging, config y calidad",
      lessons: ["m14-leccion-1", "m14-leccion-2", "m15-leccion-1", "m15-leccion-3"],
      exercises: ["ej-m14-mb-1", "ej-mexam-profesional-1"],
      nextLesson: "m14-leccion-1"
    },
    {
      level: "4. Algorítmico (M16)",
      id: "comp-algos",
      name: "Complejidad y estructuras clásicas",
      lessons: ["m16-leccion-1", "m16-leccion-3", "m16-leccion-5", "m16-l7"],
      exercises: ["ej-m16-mb-1", "ej-mexam-algoritmico-1"],
      nextLesson: "m16-leccion-1"
    },
    {
      level: "5. Experto (M17–M18)",
      id: "comp-unicode",
      name: "Texto Unicode y expresiones regulares",
      lessons: ["m17-leccion-1", "m17-leccion-2", "m17-l4", "m17-proyecto-minibanco-v5"],
      exercises: ["ej-m17-mb-1", "ej-m17-mb-2"],
      nextLesson: "m17-leccion-1"
    },
    {
      level: "5. Experto (M17–M18)",
      id: "comp-async",
      name: "Concurrencia segura con asyncio",
      lessons: ["m18-leccion-1", "m18-leccion-4", "m18-l5", "m18-proyecto-minibanco-v6"],
      exercises: ["ej-m18-mb-1", "ej-mexam-experto-1"],
      nextLesson: "m18-leccion-1"
    }
  ];

  function getSets() {
    const st = PyBook.storage;
    const completed = new Set(Array.isArray(st?.get(st.KEYS.PROGRESS.key, [])) ? st.get(st.KEYS.PROGRESS.key, []) : []);
    const solved = new Set(Array.isArray(st?.get(st.KEYS.SOLVED_EXERCISES.key, [])) ? st.get(st.KEYS.SOLVED_EXERCISES.key, []) : []);
    return { completed, solved };
  }

  function evaluateCompetency(comp, sets) {
    const doneLessons = comp.lessons.filter((id) => sets.completed.has(id));
    const doneEx = comp.exercises.filter((id) => sets.solved.has(id));
    const total = comp.lessons.length + comp.exercises.length;
    const done = doneLessons.length + doneEx.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const status = pct >= 80 ? "Dominada" : pct > 0 ? "En progreso" : "Pendiente";
    const nextPendingLesson = comp.lessons.find((id) => !sets.completed.has(id)) || comp.nextLesson;
    return { done, total, pct, status, nextLesson: nextPendingLesson };
  }

  function getEnglishTrackProgress() {
    const manifestIds = PyBook._ctx?.manifest?.englishLessonIds;
    if (!manifestIds || typeof manifestIds !== "object") return [];
    const getDoneSet = (track, fallbackKey) => {
      if (typeof PyBook.progress?.getInglesCompletedSet === "function") {
        return PyBook.progress.getInglesCompletedSet(track);
      }
      const raw = PyBook.storage?.get(fallbackKey, []);
      return new Set(Array.isArray(raw) ? raw : []);
    };
    const tracks = [
      { id: "texto", name: "Inglés · Lectura (Texto)", key: "readbook_completed_v1", href: "#ingles-diagnostico" },
      { id: "listening", name: "Inglés · Listening", key: "readbook_listening_completed_v1", href: "#ingles-listening-a1-u1-l1" },
      { id: "speaking", name: "Inglés · Speaking", key: "readbook_speaking_completed_v1", href: "#ingles-speaking-a1-u1-l1" }
    ];
    return tracks.map((t) => {
      const ids = Array.isArray(manifestIds[t.id]) ? manifestIds[t.id] : [];
      const doneSet = getDoneSet(t.id, t.key);
      const done = ids.filter((id) => doneSet.has(id)).length;
      const total = ids.length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const nextId = ids.find((id) => !doneSet.has(id));
      const href = nextId
        ? (t.id === "texto" ? (nextId === "diagnostico" ? "#ingles-diagnostico" : `#ingles-${nextId}`)
          : t.id === "listening" ? `#ingles-listening-${nextId.replace(/^listening-/, "")}`
          : `#ingles-speaking-${nextId.replace(/^speaking-/, "")}`)
        : t.href;
      return { ...t, done, total, pct, href };
    }).filter((t) => t.total > 0);
  }

  function getWeeklyStats() {
    const st = PyBook.storage;
    const goalKey = st?.KEYS?.WEEKLY_GOAL?.key || "pybook_weekly_goal_v1";
    const cfg = st ? st.get(goalKey, { target: 5 }) : { target: 5 };
    const target = Math.max(0, Math.min(21, Number(cfg?.target ?? 5)));

    const cal = st ? st.get(st.KEYS.STUDY_CALENDAR.key, {}) : {};
    const now = new Date();
    let weekUnits = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(now.getTime() - i * 86400000);
      const iso = d.toISOString().slice(0, 10);
      const entry = cal && typeof cal === "object" ? cal[iso] : null;
      if (entry && typeof entry === "object") {
        weekUnits += Number(entry.rounds || entry.sessions || 0) > 0 ? 1 : 0;
      } else if (typeof entry === "number" && entry > 0) {
        weekUnits += 1;
      }
    }
    const sets = getSets();
    const activeTotal = sets.completed.size + sets.solved.size;
    return { target, weekDays: weekUnits, activeTotal };
  }

  function renderPage(article) {
    if (!article) return;
    article.replaceChildren();
    const sets = getSets();
    const rows = COMPETENCIES.map((c) => ({ comp: c, eval: evaluateCompetency(c, sets) }));
    const recommended = rows.find((r) => r.eval.status !== "Dominada") || rows[0];

    const h1 = document.createElement("h1");
    h1.textContent = "Mi progreso por competencias";
    h1.setAttribute("tabindex", "-1");

    const intro = document.createElement("p");
    intro.textContent = "Dominio observable basado en las 12 competencias de la rúbrica oficial del libro (lecciones completadas y ejercicios resueltos).";

    // Weekly goal panel
    const goalCard = document.createElement("section");
    goalCard.className = "comp-goal-card";
    goalCard.setAttribute("aria-label", "Meta semanal opcional");

    const goalH2 = document.createElement("h2");
    goalH2.textContent = "Meta semanal opcional y siguiente paso";

    const weekly = getWeeklyStats();
    const goalControls = document.createElement("div");
    goalControls.className = "comp-goal-row";

    const goalLabel = document.createElement("label");
    goalLabel.setAttribute("for", "weekly-goal-select");
    goalLabel.textContent = "Objetivo semanal (días o sesiones): ";

    const goalSelect = document.createElement("select");
    goalSelect.id = "weekly-goal-select";
    goalSelect.className = "comp-goal-select";
    [
      [0, "Sin meta semanal"],
      [3, "3 sesiones / semana"],
      [5, "5 sesiones / semana"],
      [7, "7 sesiones / semana"]
    ].forEach(([val, lbl]) => {
      const opt = document.createElement("option");
      opt.value = String(val);
      opt.textContent = lbl;
      if (weekly.target === val) opt.selected = true;
      goalSelect.appendChild(opt);
    });

    const goalStatus = document.createElement("span");
    goalStatus.className = "comp-goal-status";
    goalStatus.setAttribute("role", "status");
    goalStatus.setAttribute("aria-live", "polite");

    const updateGoalText = (t) => {
      goalStatus.textContent = t === 0
        ? `Sin meta activa · Progreso total acumulado: ${weekly.activeTotal} hitos.`
        : `Esta semana: ${weekly.weekDays} de ${t} días activos · Total acumulado: ${weekly.activeTotal} hitos.`;
    };
    updateGoalText(weekly.target);

    goalSelect.addEventListener("change", () => {
      const val = Number(goalSelect.value) || 0;
      const st = PyBook.storage;
      if (st?.KEYS?.WEEKLY_GOAL) {
        st.set(st.KEYS.WEEKLY_GOAL.key, { target: val });
      }
      updateGoalText(val);
    });

    goalControls.append(goalLabel, goalSelect, goalStatus);

    const recP = document.createElement("p");
    recP.className = "comp-next-step";
    recP.textContent = "Siguiente paso recomendado: ";
    const recLink = document.createElement("a");
    recLink.href = `#${recommended.eval.nextLesson}`;
    recLink.textContent = `${recommended.comp.name} (${recommended.eval.pct}%)`;
    recP.appendChild(recLink);

    goalCard.append(goalH2, goalControls, recP);

    // Visual cards
    const cardsSection = document.createElement("section");
    cardsSection.className = "comp-cards-grid";
    cardsSection.setAttribute("aria-label", "Tarjetas de dominio por competencia");

    for (const { comp, eval: ev } of rows) {
      const card = document.createElement("article");
      card.className = "comp-card";

      const levelSpan = document.createElement("span");
      levelSpan.className = "comp-card-level";
      levelSpan.textContent = comp.level;

      const title = document.createElement("h3");
      title.className = "comp-card-title";
      title.textContent = comp.name;

      const meta = document.createElement("div");
      meta.className = "comp-card-meta";
      meta.textContent = `${ev.status} · ${ev.pct}% (${ev.done}/${ev.total})`;

      const track = document.createElement("div");
      track.className = "comp-bar-track";
      track.setAttribute("aria-hidden", "true");
      const fill = document.createElement("div");
      fill.className = "comp-bar-fill";
      fill.style.width = `${ev.pct}%`;
      track.appendChild(fill);

      const nextA = document.createElement("a");
      nextA.href = `#${ev.nextLesson}`;
      nextA.className = "comp-card-link";
      nextA.textContent = ev.status === "Dominada" ? "Repasar competencia" : "Continuar aquí";

      card.append(levelSpan, title, meta, track, nextA);
      cardsSection.appendChild(card);
    }

    // Accessible table alternative
    const tableWrap = document.createElement("section");
    tableWrap.className = "comp-table-wrap";
    tableWrap.setAttribute("aria-label", "Tabla accesible de competencias");

    const tableH2 = document.createElement("h2");
    tableH2.textContent = "Resumen en tabla accesible";

    const table = document.createElement("table");
    table.className = "comp-table";
    const thead = document.createElement("thead");
    const trHead = document.createElement("tr");
    ["Competencia", "Nivel", "Estado", "Avance", "Siguiente paso"].forEach((col) => {
      const th = document.createElement("th");
      th.setAttribute("scope", "col");
      th.textContent = col;
      trHead.appendChild(th);
    });
    thead.appendChild(trHead);

    const tbody = document.createElement("tbody");
    for (const { comp, eval: ev } of rows) {
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      th.setAttribute("scope", "row");
      th.textContent = comp.name;

      const tdLvl = document.createElement("td");
      tdLvl.textContent = comp.level;

      const tdStatus = document.createElement("td");
      tdStatus.textContent = ev.status;

      const tdPct = document.createElement("td");
      tdPct.textContent = `${ev.pct}% (${ev.done}/${ev.total})`;

      const tdNext = document.createElement("td");
      const a = document.createElement("a");
      a.href = `#${ev.nextLesson}`;
      a.textContent = ev.nextLesson;
      tdNext.appendChild(a);

      tr.append(th, tdLvl, tdStatus, tdPct, tdNext);
      tbody.appendChild(tr);
    }
    table.append(thead, tbody);
    tableWrap.append(tableH2, table);

    const engTracks = getEnglishTrackProgress();
    const engSection = document.createElement("section");
    engSection.className = "comp-english-section";
    engSection.setAttribute("aria-label", "Progreso en el curso de inglés");
    if (engTracks.length) {
      const engH2 = document.createElement("h2");
      engH2.textContent = "Curso de inglés (A1–C2)";
      const engGrid = document.createElement("div");
      engGrid.className = "comp-cards-grid";
      for (const tr of engTracks) {
        const card = document.createElement("article");
        card.className = "comp-card";
        const levelSpan = document.createElement("span");
        levelSpan.className = "comp-card-level";
        levelSpan.textContent = "Inglés · A1–C2";
        const title = document.createElement("h3");
        title.className = "comp-card-title";
        title.textContent = tr.name;
        const meta = document.createElement("div");
        meta.className = "comp-card-meta";
        meta.textContent = `${tr.pct}% (${tr.done}/${tr.total})`;
        const track = document.createElement("div");
        track.className = "comp-bar-track";
        track.setAttribute("aria-hidden", "true");
        const fill = document.createElement("div");
        fill.className = "comp-bar-fill";
        fill.style.width = `${tr.pct}%`;
        track.appendChild(fill);
        const nextA = document.createElement("a");
        nextA.href = tr.href;
        nextA.className = "comp-card-link";
        nextA.textContent = tr.done > 0 ? "Continuar aquí" : "Comenzar";
        card.append(levelSpan, title, meta, track, nextA);
        engGrid.appendChild(card);
      }
      engSection.append(engH2, engGrid);
    }

    if (engTracks.length) {
      article.append(h1, intro, goalCard, cardsSection, engSection, tableWrap);
    } else {
      article.append(h1, intro, goalCard, cardsSection, tableWrap);
    }
    h1.focus({ preventScroll: true });
  }

  PyBook.competencies = {
    COMPETENCIES,
    renderPage
  };
})();
