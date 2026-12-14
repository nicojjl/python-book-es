/**
 * Meta de estudio y Plan semanal adaptativo para Inglés A1–C2 (ReadBookPlanner).
 * 100 % estático, sin innerHTML inseguro, compatible con CSP estricta.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookPlanner = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const LEVEL_HOURS = Object.freeze({
    A1: 70,
    A2: 110,
    B1: 160,
    B2: 200,
    C1: 240,
    C2: 280,
  });

  const DAY_NAMES = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  const A1_AUDIENCE_NOTE =
    "Nota sobre A1 Movers: está pensado para niños (Young Learners). Si eres adulto, puedes usar el nivel A1 como base práctica para avanzar hacia A2 Key.";

  function levelIndex(level) {
    const idx = LEVELS.indexOf(String(level || "A1").toUpperCase());
    return idx === -1 ? 0 : idx;
  }

  function toIsoDate(d) {
    const dt = d instanceof Date ? d : new Date(d);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getWeekStart(now = new Date()) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return d;
  }

  function getDayIndexInWeek(weekStartIso, now = new Date()) {
    const start = new Date(weekStartIso + "T00:00:00");
    const cur = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.floor((cur - start) / (24 * 60 * 60 * 1000));
    return Math.max(0, Math.min(6, diffDays));
  }

  function estimateRequiredHours(currentLevel, targetLevel) {
    const curIdx = levelIndex(currentLevel);
    const tgtIdx = levelIndex(targetLevel);
    if (tgtIdx < curIdx) return 20;
    if (tgtIdx === curIdx) return Math.round(LEVEL_HOURS[LEVELS[tgtIdx]] * 0.45);
    let total = 0;
    for (let i = curIdx + 1; i <= tgtIdx; i++) {
      total += LEVEL_HOURS[LEVELS[i]];
    }
    return total;
  }

  function evaluateDateRealism({ currentLevel = "A1", targetLevel = "B1", targetDate = null, minutesPerDay = 30, now = new Date() } = {}) {
    if (!targetDate) {
      return {
        hasDate: false,
        realistic: true,
        warning: null,
        neededHours: estimateRequiredHours(currentLevel, targetLevel),
      };
    }
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(targetDate + "T00:00:00");
    if (Number.isNaN(target.getTime())) {
      return { hasDate: false, realistic: true, warning: null, neededHours: estimateRequiredHours(currentLevel, targetLevel) };
    }
    const availableDays = Math.floor((target - today) / (24 * 60 * 60 * 1000));
    const neededHours = estimateRequiredHours(currentLevel, targetLevel);
    if (availableDays <= 0) {
      return {
        hasDate: true,
        realistic: false,
        availableDays: 0,
        availableHours: 0,
        neededHours,
        warning: `La fecha meta (${targetDate}) ya pasó o es hoy. Elige una fecha futura para planificar tu avance hacia ${targetLevel}.`,
      };
    }
    const availableHours = Math.round(((availableDays * minutesPerDay) / 60) * 10) / 10;
    const minRealisticHours = neededHours * 0.85;
    if (availableHours < minRealisticHours) {
      const suggestedMinutes = Math.min(240, Math.ceil((neededHours * 60) / availableDays));
      const realisticDays = Math.ceil((neededHours * 60) / Math.max(10, minutesPerDay));
      const realisticWeeks = Math.ceil(realisticDays / 7);
      return {
        hasDate: true,
        realistic: false,
        availableDays,
        availableHours,
        neededHours,
        suggestedMinutes,
        realisticWeeks,
        warning:
          `Meta exigente: con ${minutesPerDay} min/día hasta ${targetDate} sumarías ~${availableHours} h, ` +
          `pero pasar de ${currentLevel} a ${targetLevel} suele requerir ~${neededHours} h orientativas. ` +
          `Necesitarías ~${suggestedMinutes} min/día o unas ${realisticWeeks} semanas a tu ritmo actual.`,
      };
    }
    return {
      hasDate: true,
      realistic: true,
      availableDays,
      availableHours,
      neededHours,
      warning: null,
    };
  }

  function countDueLeitner(leitner, nowMs = Date.now()) {
    const boxes = leitner && leitner.boxes && typeof leitner.boxes === "object" ? leitner.boxes : {};
    return Object.values(boxes).filter((card) => card && (!card.dueAt || card.dueAt <= nowMs)).length;
  }

  function buildWeeklyItems({ goal, currentLevel, dueCards, basePrefix = "" }) {
    const mins = Math.max(10, Math.min(240, Number(goal?.minutesPerDay) || 30));
    const targetLevel = goal?.targetLevel || currentLevel || "A1";
    const practiceLevel = LEVELS[Math.min(levelIndex(targetLevel), Math.max(0, levelIndex(currentLevel)))] || "A1";
    const lvlLower = practiceLevel.toLowerCase();
    const ankiNote = dueCards > 0 ? `${dueCards} tarjetas vencidas en Leitner` : "Mazo de vocabulario y escucha";

    const split = (ratio) => Math.max(5, Math.round(mins * ratio));

    const templates = [
      [
        { skill: "lectura", title: `Lección de Lectura (${practiceLevel})`, detail: "Lee los microtextos, glosas y cuestionario.", minutes: split(0.65), href: `${basePrefix}${practiceLevel === "A1" ? "index.html" : `${lvlLower}/u1-l1.html`}` },
        { skill: "anki", title: `Repaso Anki / Leitner (${practiceLevel})`, detail: ankiNote, minutes: split(0.35), href: `${basePrefix}anki/index.html` },
      ],
      [
        { skill: "listening", title: `Práctica de Listening (${practiceLevel})`, detail: "Escucha activa con audio y dictado.", minutes: split(0.65), href: `${basePrefix}listening/index.html` },
        { skill: "anki", title: `Anki Listening (${practiceLevel})`, detail: "Refuerzo de oído y ortografía.", minutes: split(0.35), href: `${basePrefix}anki/index.html` },
      ],
      [
        { skill: "speaking", title: `Práctica de Speaking (${practiceLevel})`, detail: "Pronunciación y turnos orales guiados.", minutes: split(0.6), href: `${basePrefix}speaking/index.html` },
        { skill: "lectura", title: `Lectura breve o repaso (${practiceLevel})`, detail: "Consolida conectores y falsos amigos.", minutes: split(0.4), href: `${basePrefix}${practiceLevel === "A1" ? "index.html" : `${lvlLower}/u1-l1.html`}` },
      ],
      [
        { skill: "writing", title: `Taller de Writing (${practiceLevel})`, detail: "Redacción guiada y autoevaluación por rúbrica.", minutes: split(0.65), href: `${basePrefix}examenes/index.html` },
        { skill: "anki", title: `Repaso Anki / Leitner (${practiceLevel})`, detail: ankiNote, minutes: split(0.35), href: `${basePrefix}anki/index.html` },
      ],
      [
        { skill: "lectura", title: `Nueva unidad de Lectura (${practiceLevel})`, detail: "Comprensión e inferencia en contexto.", minutes: split(0.6), href: `${basePrefix}${practiceLevel === "A1" ? "a1/u1-l2.html" : `${lvlLower}/u1-l2.html`}` },
        { skill: "listening", title: `Listening breve (${practiceLevel})`, detail: "Segunda escucha a 0.75× si hace falta.", minutes: split(0.4), href: `${basePrefix}listening/index.html` },
      ],
      [
        { skill: "speaking", title: `Speaking y fluidez (${practiceLevel})`, detail: "Graba o autoevalúa 2 consignas.", minutes: split(0.55), href: `${basePrefix}speaking/index.html` },
        { skill: "writing", title: `Revisión de Writing (${practiceLevel})`, detail: "Reescribe mejorando conectores y registro.", minutes: split(0.45), href: `${basePrefix}examenes/index.html` },
      ],
      [
        { skill: "anki", title: `Cierre semanal Anki (${practiceLevel})`, detail: "Limpia tarjetas pendientes de la semana.", minutes: split(0.5), href: `${basePrefix}anki/index.html` },
        { skill: "lectura", title: `Mini simulacro abreviado (${practiceLevel})`, detail: "Integra lectura, uso y escucha.", minutes: split(0.5), href: `${basePrefix}examenes/index.html` },
      ],
    ];

    const items = [];
    templates.forEach((dayTasks, dayIndex) => {
      dayTasks.forEach((task, slot) => {
        items.push({
          id: `w-d${dayIndex}-${slot}-${task.skill}`,
          dayIndex,
          dayName: DAY_NAMES[dayIndex],
          skill: task.skill,
          title: task.title,
          detail: task.detail,
          minutes: task.minutes,
          href: task.href,
        });
      });
    });
    return items;
  }

  function generateWeeklyPlan({ goal, diagnostic = null, leitner = null, now = new Date(), basePrefix = "" } = {}) {
    const cleanGoal = {
      targetLevel: LEVELS.includes(String(goal?.targetLevel || "").toUpperCase())
        ? String(goal.targetLevel).toUpperCase()
        : "A2",
      targetDate: goal?.targetDate || null,
      minutesPerDay: Math.max(10, Math.min(240, Number(goal?.minutesPerDay) || 30)),
    };
    const currentLevel = LEVELS.includes(String(diagnostic?.recommendedLevel || "").toUpperCase())
      ? String(diagnostic.recommendedLevel).toUpperCase()
      : "A1";
    const weekStart = toIsoDate(getWeekStart(now));
    const dueCards = countDueLeitner(leitner, now.getTime());
    const items = buildWeeklyItems({ goal: cleanGoal, currentLevel, dueCards, basePrefix });
    const realism = evaluateDateRealism({
      currentLevel,
      targetLevel: cleanGoal.targetLevel,
      targetDate: cleanGoal.targetDate,
      minutesPerDay: cleanGoal.minutesPerDay,
      now,
    });
    return {
      schemaVersion: 1,
      weekStart,
      currentLevel,
      goalSnapshot: cleanGoal,
      realism,
      items,
      completedIds: [],
      behindCount: 0,
      recalculatedAt: now.toISOString(),
    };
  }

  function recalculateWeeklyPlan(existingPlan, { goal, diagnostic = null, leitner = null, now = new Date(), basePrefix = "" } = {}) {
    if (!existingPlan || !Array.isArray(existingPlan.items)) {
      return generateWeeklyPlan({ goal, diagnostic, leitner, now, basePrefix });
    }
    const currentWeekStart = toIsoDate(getWeekStart(now));
    if (existingPlan.weekStart !== currentWeekStart) {
      return generateWeeklyPlan({ goal, diagnostic, leitner, now, basePrefix });
    }
    const curDay = getDayIndexInWeek(existingPlan.weekStart, now);
    const doneSet = new Set(Array.isArray(existingPlan.completedIds) ? existingPlan.completedIds : []);
    const overdue = existingPlan.items.filter((it) => it.dayIndex < curDay && !doneSet.has(it.id));
    const upcoming = existingPlan.items.filter((it) => it.dayIndex >= curDay || doneSet.has(it.id));

    const maxMinutesPerDay = Math.round((goal?.minutesPerDay || existingPlan.goalSnapshot?.minutesPerDay || 30) * 1.35);
    const dayLoad = {};
    for (let d = curDay; d < 7; d++) dayLoad[d] = 0;
    for (const it of upcoming) {
      if (it.dayIndex >= curDay && !doneSet.has(it.id)) {
        dayLoad[it.dayIndex] = (dayLoad[it.dayIndex] || 0) + (it.minutes || 15);
      }
    }

    const rescheduled = [];
    for (const item of overdue) {
      let targetDay = curDay;
      for (let d = curDay; d < 7; d++) {
        if ((dayLoad[d] || 0) + (item.minutes || 15) <= maxMinutesPerDay) {
          targetDay = d;
          break;
        }
        if ((dayLoad[d] || 0) < (dayLoad[targetDay] || 0)) {
          targetDay = d;
        }
      }
      dayLoad[targetDay] = (dayLoad[targetDay] || 0) + (item.minutes || 15);
      rescheduled.push({
        ...item,
        dayIndex: targetDay,
        dayName: DAY_NAMES[targetDay],
        rescheduledFrom: item.dayName,
      });
    }

    const merged = [...upcoming, ...rescheduled].sort((a, b) => a.dayIndex - b.dayIndex);
    const currentLevel = LEVELS.includes(String(diagnostic?.recommendedLevel || "").toUpperCase())
      ? String(diagnostic.recommendedLevel).toUpperCase()
      : existingPlan.currentLevel || "A1";
    const realism = evaluateDateRealism({
      currentLevel,
      targetLevel: goal?.targetLevel || existingPlan.goalSnapshot?.targetLevel || "A2",
      targetDate: goal?.targetDate ?? existingPlan.goalSnapshot?.targetDate ?? null,
      minutesPerDay: goal?.minutesPerDay || existingPlan.goalSnapshot?.minutesPerDay || 30,
      now,
    });

    return {
      ...existingPlan,
      currentLevel,
      goalSnapshot: goal ? {
        targetLevel: goal.targetLevel,
        targetDate: goal.targetDate || null,
        minutesPerDay: goal.minutesPerDay,
      } : existingPlan.goalSnapshot,
      realism,
      items: merged,
      behindCount: overdue.length,
      recalculatedAt: now.toISOString(),
    };
  }

  function makeEl(doc, tag, className, text) {
    const el = doc.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function mountPlanner(rootEl, { storage, basePrefix = "" } = {}) {
    if (!rootEl || typeof document === "undefined") return;
    const doc = document;
    const st = storage || (typeof window !== "undefined" ? window.ReadBook?.storage : null);
    if (!st) return;

    function getDiag() {
      return typeof st.getDiagnostic === "function"
        ? st.getDiagnostic()
        : st.get(st.KEYS.DIAGNOSTIC.key, null);
    }

    function render(editing = false) {
      const goal = typeof st.getUserGoal === "function" ? st.getUserGoal() : null;
      const diag = getDiag();
      const leitner = st.get(st.KEYS.LEITNER.key, { version: 1, boxes: {} });

      rootEl.replaceChildren();

      const badge = makeEl(doc, "span", "stage-badge", "Meta personal y plan semanal");
      const title = makeEl(doc, "h2", "stage-heading", goal && !editing ? `Tu meta: nivel ${goal.targetLevel}` : "Configura tu meta de inglés (A1–C2)");
      rootEl.append(badge, title);

      if (!goal || editing) {
        const form = makeEl(doc, "form", "planner-goal-form");
        const intro = makeEl(doc, "p", "mb-xs", "Elige a qué nivel quieres llegar, cuántos minutos al día puedes dedicar y una fecha opcional para organizar tu semana.");
        const a1Note = makeEl(doc, "p", "status-bar mt-0", A1_AUDIENCE_NOTE);

        const grid = makeEl(doc, "div", "planner-form-grid");

        // Nivel meta
        const lvlWrap = makeEl(doc, "div", "planner-field");
        const lvlLabel = makeEl(doc, "label", "", "Nivel meta (MCER)");
        lvlLabel.setAttribute("for", "planner-target-level");
        const lvlSelect = makeEl(doc, "select", "ctrl-select");
        lvlSelect.id = "planner-target-level";
        for (const lv of LEVELS) {
          const opt = makeEl(doc, "option", "", lv === "A1" ? "A1 (base · Movers)" : lv === "A2" ? "A2 (Key)" : lv);
          opt.value = lv;
          if ((goal?.targetLevel || "A2") === lv) opt.selected = true;
          lvlSelect.append(opt);
        }
        lvlWrap.append(lvlLabel, lvlSelect);

        // Minutos por día
        const minWrap = makeEl(doc, "div", "planner-field");
        const minLabel = makeEl(doc, "label", "", "Minutos por día");
        minLabel.setAttribute("for", "planner-minutes-day");
        const minInput = makeEl(doc, "input", "ctrl-select");
        minInput.id = "planner-minutes-day";
        minInput.type = "number";
        minInput.min = "10";
        minInput.max = "240";
        minInput.step = "5";
        minInput.value = String(goal?.minutesPerDay || 30);
        minWrap.append(minLabel, minInput);

        // Fecha opcional
        const dateWrap = makeEl(doc, "div", "planner-field");
        const dateLabel = makeEl(doc, "label", "", "Fecha objetivo (opcional)");
        dateLabel.setAttribute("for", "planner-target-date");
        const dateInput = makeEl(doc, "input", "ctrl-select");
        dateInput.id = "planner-target-date";
        dateInput.type = "date";
        if (goal?.targetDate) dateInput.value = goal.targetDate;
        dateWrap.append(dateLabel, dateInput);

        grid.append(lvlWrap, minWrap, dateWrap);

        const actions = makeEl(doc, "div", "planner-actions");
        const saveBtn = makeEl(doc, "button", "ctrl-btn", "Guardar meta y generar plan →");
        saveBtn.type = "submit";
        actions.append(saveBtn);
        if (goal) {
          const cancelBtn = makeEl(doc, "button", "ctrl-btn", "Cancelar");
          cancelBtn.type = "button";
          cancelBtn.addEventListener("click", () => render(false));
          actions.append(cancelBtn);
        }

        form.append(intro, a1Note, grid, actions);
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const nextGoal = st.setUserGoal({
            targetLevel: lvlSelect.value,
            targetDate: dateInput.value || null,
            minutesPerDay: Number(minInput.value) || 30,
            updatedAt: new Date().toISOString(),
          });
          const plan = generateWeeklyPlan({ goal: nextGoal, diagnostic: diag, leitner, basePrefix });
          st.setStudyPlan(plan);
          render(false);
        });
        rootEl.append(form);
        return;
      }

      // Meta guardada: resumen + botón editar + plan semanal
      let plan = typeof st.getStudyPlan === "function" ? st.getStudyPlan() : null;
      if (!plan || plan.goalSnapshot?.targetLevel !== goal.targetLevel || plan.goalSnapshot?.minutesPerDay !== goal.minutesPerDay || plan.goalSnapshot?.targetDate !== goal.targetDate) {
        plan = generateWeeklyPlan({ goal, diagnostic: diag, leitner, basePrefix });
        st.setStudyPlan(plan);
      } else {
        plan = recalculateWeeklyPlan(plan, { goal, diagnostic: diag, leitner, basePrefix });
        st.setStudyPlan(plan);
      }

      const metaLine = makeEl(
        doc,
        "p",
        "mb-xs",
        `Nivel actual estimado: ${plan.currentLevel}${diag ? "" : " (sin diagnóstico aún)"} · Meta: ${goal.targetLevel} · ${goal.minutesPerDay} min/día` +
          (goal.targetDate ? ` · Fecha meta: ${goal.targetDate}` : " · Sin fecha límite")
      );
      rootEl.append(metaLine);

      if (goal.targetLevel === "A1" || plan.currentLevel === "A1") {
        rootEl.append(makeEl(doc, "p", "status-bar mt-0", A1_AUDIENCE_NOTE));
      }

      if (plan.realism && !plan.realism.realistic && plan.realism.warning) {
        const warnBox = makeEl(doc, "div", "diag-result-box", plan.realism.warning);
        warnBox.setAttribute("role", "alert");
        rootEl.append(warnBox);
      }

      if (plan.behindCount > 0) {
        const behindMsg = makeEl(
          doc,
          "p",
          "status-bar",
          `Atraso detectado: se reubicaron ${plan.behindCount} actividades pendientes en los días restantes de esta semana.`
        );
        rootEl.append(behindMsg);
      }

      const btnRow = makeEl(doc, "div", "planner-actions");
      const editBtn = makeEl(doc, "button", "ctrl-btn", "✏️ Editar meta");
      editBtn.type = "button";
      editBtn.addEventListener("click", () => render(true));
      const recalcBtn = makeEl(doc, "button", "ctrl-btn", "🔄 Recalcular semana");
      recalcBtn.type = "button";
      recalcBtn.addEventListener("click", () => {
        const updated = recalculateWeeklyPlan(plan, { goal, diagnostic: diag, leitner, basePrefix });
        st.setStudyPlan(updated);
        render(false);
      });
      const diagLink = makeEl(doc, "a", "ctrl-btn", diag ? "Actualizar diagnóstico" : "Hacer diagnóstico inicial →");
      diagLink.href = `${basePrefix}diagnostico.html`;
      btnRow.append(editBtn, recalcBtn, diagLink);
      rootEl.append(btnRow);

      // Renderizar lista semanal agrupada por día
      const planWrap = makeEl(doc, "div", "planner-week-grid");
      const doneSet = new Set(Array.isArray(plan.completedIds) ? plan.completedIds : []);

      for (let d = 0; d < 7; d++) {
        const dayItems = plan.items.filter((it) => it.dayIndex === d);
        if (!dayItems.length) continue;
        const card = makeEl(doc, "div", "learning-report-card");
        card.append(makeEl(doc, "h3", "learning-report-card-title", DAY_NAMES[d]));
        const list = makeEl(doc, "ul", "planner-task-list");
        for (const item of dayItems) {
          const li = makeEl(doc, "li", "planner-task-item");
          const label = makeEl(doc, "label", "planner-task-label");
          const cb = makeEl(doc, "input");
          cb.type = "checkbox";
          cb.checked = doneSet.has(item.id);
          cb.addEventListener("change", () => {
            if (cb.checked) doneSet.add(item.id);
            else doneSet.delete(item.id);
            plan.completedIds = Array.from(doneSet);
            st.setStudyPlan(plan);
          });
          const text = makeEl(
            doc,
            "span",
            "",
            `${item.title} (${item.minutes} min)${item.rescheduledFrom ? ` · reubicado desde ${item.rescheduledFrom}` : ""}`
          );
          label.append(cb, text);
          const link = makeEl(doc, "a", "planner-task-link", "Ir →");
          link.href = item.href;
          li.append(label, link);
          list.append(li);
        }
        card.append(list);
        planWrap.append(card);
      }
      rootEl.append(planWrap);
    }

    render(false);
  }

  if (typeof document !== "undefined" && typeof window !== "undefined") {
    const autoInit = () => {
      const rootEl = document.getElementById("study-goal-root");
      if (rootEl) mountPlanner(rootEl, { storage: window.ReadBook?.storage, basePrefix: "" });
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", autoInit, { once: true });
    } else {
      autoInit();
    }
  }

  return {
    LEVELS,
    LEVEL_HOURS,
    A1_AUDIENCE_NOTE,
    estimateRequiredHours,
    evaluateDateRealism,
    generateWeeklyPlan,
    recalculateWeeklyPlan,
    mountPlanner,
  };
});
