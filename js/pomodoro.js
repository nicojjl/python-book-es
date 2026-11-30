(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function initPomodoro() {
    const STORAGE_CFG = "pybook_pomodoro_cfg";
    const STORAGE_HIST = "pybook_pomodoro_history";
    const CIRC = 2 * Math.PI * 68;
    const MONTHS_ES = [
      "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    const toggleBtn = document.getElementById("pomodoro-toggle");
    const statusDot = document.getElementById("pomodoro-status-dot");
    const menuEl = document.getElementById("pomodoro-menu");
    const pillEl = document.getElementById("pomodoro-pill");
    const closeBtn = document.getElementById("pomo-close-btn");
    const settingsBtn = document.getElementById("pomo-settings-btn");
    const calBtn = document.getElementById("pomo-cal-btn");
    const settingsPanel = document.getElementById("pomo-settings-panel");
    const calPanel = document.getElementById("pomo-cal-panel");
    const soundBtn = document.getElementById("pomo-sound-btn");
    const resetBtn = document.getElementById("pomo-reset-btn");
    const prevBtn = document.getElementById("pomo-prev-btn");
    const ringFg = document.getElementById("pomo-ring-progress");
    const phaseEl = document.getElementById("pomo-phase-label");
    const timeEl = document.getElementById("pomo-time-display");
    const roundTextEl = document.getElementById("pomo-round-text");
    const dotsEl = document.getElementById("pomo-dots");
    const startBtn = document.getElementById("pomo-start-btn");
    const playIcon = document.getElementById("pomo-play-icon");
    const pauseIcon = document.getElementById("pomo-pause-icon");
    const skipBtn = document.getElementById("pomo-skip-btn");
    const focusInput = document.getElementById("pomo-focus-input");
    const breakInput = document.getElementById("pomo-break-input");
    const longInput = document.getElementById("pomo-long-input");
    const roundsInput = document.getElementById("pomo-rounds-input");
    const autoStartInput = document.getElementById("pomo-autostart-input");
    const calPrevBtn = document.getElementById("pomo-cal-prev");
    const calNextBtn = document.getElementById("pomo-cal-next");
    const calMonthEl = document.getElementById("pomo-cal-month");
    const calGridEl = document.getElementById("pomo-cal-grid");
    const calDetailEl = document.getElementById("pomo-cal-detail");
    const statTodayEl = document.getElementById("pomo-stat-today");
    const statStreakEl = document.getElementById("pomo-stat-streak");
    const statMonthEl = document.getElementById("pomo-stat-month");
    const toastEl = document.getElementById("pomodoro-toast");
    if (!toggleBtn || !menuEl) return;
    if (toggleBtn.dataset.pomoInit) return;
    toggleBtn.dataset.pomoInit = "1";

    const baseTitle = document.title;

    let cfg = {
      focusMin: 25,
      breakMin: 5,
      longBreakMin: 15,
      rounds: 4,
      soundEnabled: true,
      autoStart: false
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_CFG) || "{}");
      if (saved.focusMin >= 1 && saved.focusMin <= 120) cfg.focusMin = saved.focusMin;
      if (saved.breakMin >= 1 && saved.breakMin <= 60) cfg.breakMin = saved.breakMin;
      if (saved.longBreakMin >= 1 && saved.longBreakMin <= 60) cfg.longBreakMin = saved.longBreakMin;
      if (saved.rounds >= 2 && saved.rounds <= 8) cfg.rounds = saved.rounds;
      if (typeof saved.soundEnabled === "boolean") cfg.soundEnabled = saved.soundEnabled;
      if (typeof saved.autoStart === "boolean") cfg.autoStart = saved.autoStart;
    } catch {
      // Ignorar si el almacenamiento está restringido
    }

    let history = {};
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_HIST) || "{}");
      if (raw && typeof raw === "object") history = raw;
    } catch {
      history = {};
    }

    const saveCfg = () => {
      try {
        localStorage.setItem(STORAGE_CFG, JSON.stringify(cfg));
      } catch {
        // Ignorar
      }
    };

    const saveHistory = () => {
      try {
        localStorage.setItem(STORAGE_HIST, JSON.stringify(history));
      } catch {
        // Ignorar
      }
    };

    const dateKey = (d) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${y}-${m}-${day}`;
    };

    const logCompletedFocus = (minutes) => {
      const key = dateKey(new Date());
      const prev = history[key] || { count: 0, minutes: 0 };
      history[key] = {
        count: (prev.count || 0) + 1,
        minutes: (prev.minutes || 0) + minutes
      };
      saveHistory();
      if (activeSide === "calendar") renderCalendar();
    };

    const calcStreak = () => {
      let streak = 0;
      const cur = new Date();
      const todayKey = dateKey(cur);
      if (!(history[todayKey] && history[todayKey].count > 0)) {
        cur.setDate(cur.getDate() - 1);
      }
      while (true) {
        const k = dateKey(cur);
        if (history[k] && history[k].count > 0) {
          streak += 1;
          cur.setDate(cur.getDate() - 1);
        } else {
          break;
        }
      }
      return streak;
    };

    // Estado del temporizador
    let phase = "focus"; // "focus" | "short" | "long"
    let round = 1; // 1..cfg.rounds
    let totalSec = cfg.focusMin * 60;
    let remainingSec = totalSec;
    let running = false;
    let hasStarted = false;
    let timerId = null;
    let toastTimer = null;
    let audioCtx = null;

    // Estado de paneles opcionales (ambos cerrados por defecto)
    let activeSide = null; // null | "calendar" | "settings"
    const nowInit = new Date();
    let calYear = nowInit.getFullYear();
    let calMonth = nowInit.getMonth();
    let selectedDayKey = dateKey(nowInit);

    const phaseDurationSec = (p) => {
      if (p === "focus") return cfg.focusMin * 60;
      if (p === "short") return cfg.breakMin * 60;
      return cfg.longBreakMin * 60;
    };

    const phaseLabelText = (p) => {
      if (p === "focus") return "Enfoque";
      if (p === "short") return "Descanso corto";
      return "Descanso largo";
    };

    const phaseColor = (p) => {
      if (p === "focus") return "var(--pomo-focus, #e84855)";
      if (p === "short") return "var(--pomo-short, #2e9e6b)";
      return "var(--pomo-long, #0ea5c6)";
    };

    const unlockAudio = () => {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
        return audioCtx;
      } catch {
        return null;
      }
    };

    const playChime = async (kind) => {
      if (!cfg.soundEnabled) return;
      try {
        const ctx = unlockAudio();
        if (!ctx) return;
        if (ctx.state === "suspended") await ctx.resume();
        const now = ctx.currentTime;
        const notes = kind === "focus-done" ? [523.25, 659.25, 783.99] : [659.25, 523.25];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + i * 0.16);
          gain.gain.setValueAtTime(0.001, now + i * 0.16);
          gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.16 + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.16 + 0.34);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.16);
          osc.stop(now + i * 0.16 + 0.36);
        });
      } catch {
        // Ignorar si AudioContext no está disponible
      }
    };

    const showToast = (msg) => {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.remove("hidden");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 4500);
    };

    const fmtTime = (sec) => {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${m}:${s}`;
    };

    const syncSidePanel = () => {
      const showCal = activeSide === "calendar";
      const showSet = activeSide === "settings";
      if (calPanel) calPanel.classList.toggle("hidden", !showCal);
      if (settingsPanel) settingsPanel.classList.toggle("hidden", !showSet);
      menuEl.classList.toggle("has-side", showCal || showSet);
      if (calBtn) calBtn.setAttribute("aria-pressed", String(showCal));
      if (settingsBtn) settingsBtn.setAttribute("aria-pressed", String(showSet));
      if (showCal) renderCalendar();
    };

    const renderCalendar = () => {
      if (!calGridEl || !calMonthEl) return;
      calMonthEl.textContent = `${MONTHS_ES[calMonth]} ${calYear}`;
      calGridEl.innerHTML = "";

      const firstDay = new Date(calYear, calMonth, 1);
      const startOffset = (firstDay.getDay() + 6) % 7; // Lunes = 0
      const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
      const todayKey = dateKey(new Date());

      let monthTotal = 0;

      for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement("span");
        empty.className = "pomo-cal-cell is-empty";
        calGridEl.appendChild(empty);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const dObj = new Date(calYear, calMonth, day);
        const key = dateKey(dObj);
        const entry = history[key];
        const count = entry ? entry.count || 0 : 0;
        monthTotal += count;

        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "pomo-cal-cell";
        cell.textContent = String(day);
        if (count >= 6) cell.classList.add("lvl-4");
        else if (count >= 4) cell.classList.add("lvl-3");
        else if (count >= 2) cell.classList.add("lvl-2");
        else if (count >= 1) cell.classList.add("lvl-1");

        if (key === todayKey) cell.classList.add("is-today");
        if (key === selectedDayKey) cell.classList.add("is-selected");
        cell.title = `${day} ${MONTHS_ES[calMonth].slice(0, 3).toLowerCase()}: ${count} pomodoro${count === 1 ? "" : "s"}`;

        cell.addEventListener("click", (e) => {
          e.stopPropagation();
          selectedDayKey = key;
          renderCalendar();
        });
        calGridEl.appendChild(cell);
      }

      const sel = history[selectedDayKey] || { count: 0, minutes: 0 };
      const isToday = selectedDayKey === todayKey;
      const parts = selectedDayKey.split("-");
      const labelDia = isToday
        ? "Hoy"
        : `${Number(parts[2])} ${MONTHS_ES[Number(parts[1]) - 1].slice(0, 3).toLowerCase()}`;
      if (calDetailEl) {
        calDetailEl.textContent = `${labelDia}: ${sel.count} pomodoro${sel.count === 1 ? "" : "s"} · ${sel.minutes} min`;
      }

      const todayEntry = history[todayKey] || { count: 0 };
      if (statTodayEl) statTodayEl.textContent = String(todayEntry.count || 0);
      if (statStreakEl) statStreakEl.textContent = `${calcStreak()}d`;
      if (statMonthEl) statMonthEl.textContent = String(monthTotal);
    };

    const renderDots = () => {
      if (!dotsEl) return;
      if (dotsEl.children.length !== cfg.rounds) {
        dotsEl.innerHTML = "";
        for (let i = 0; i < cfg.rounds; i++) {
          const sp = document.createElement("span");
          sp.className = "pomo-dot";
          dotsEl.appendChild(sp);
        }
      }
      const completedInCycle = phase === "focus" ? round - 1 : round;
      dotsEl.querySelectorAll(".pomo-dot").forEach((dot, idx) => {
        dot.classList.toggle("is-filled", idx < completedInCycle);
      });
    };

    const renderUI = () => {
      const text = fmtTime(remainingSec);
      menuEl.setAttribute("data-phase", phase);
      toggleBtn.style.setProperty("--pomo-accent", phaseColor(phase));

      timeEl.textContent = text;
      pillEl.textContent = text;
      pillEl.classList.toggle("hidden", !hasStarted);
      if (statusDot) statusDot.classList.toggle("hidden", !running);
      phaseEl.textContent = phaseLabelText(phase);

      if (playIcon && pauseIcon) {
        playIcon.classList.toggle("hidden", running);
        pauseIcon.classList.toggle("hidden", !running);
      }
      startBtn.setAttribute("aria-label", running ? "Pausar" : "Iniciar");
      soundBtn.textContent = cfg.soundEnabled ? "🔊" : "🔇";

      if (roundTextEl) roundTextEl.textContent = `${round} / ${cfg.rounds}`;
      if (focusInput) focusInput.value = String(cfg.focusMin);
      if (breakInput) breakInput.value = String(cfg.breakMin);
      if (longInput) longInput.value = String(cfg.longBreakMin);
      if (roundsInput) roundsInput.value = String(cfg.rounds);
      if (autoStartInput) autoStartInput.checked = cfg.autoStart;

      const progress = totalSec > 0 ? remainingSec / totalSec : 0;
      ringFg.setAttribute("stroke-dasharray", CIRC.toFixed(2));
      ringFg.setAttribute("stroke-dashoffset", (CIRC * (1 - progress)).toFixed(2));

      renderDots();

      if (running) {
        document.title = `(${text}) ${baseTitle}`;
      } else if (document.title !== baseTitle) {
        document.title = baseTitle;
      }
    };

    const stopInterval = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      running = false;
    };

    const startTimer = () => {
      stopInterval();
      running = true;
      hasStarted = true;
      renderUI();
      timerId = setInterval(() => {
        if (remainingSec > 1) {
          remainingSec -= 1;
          renderUI();
        } else {
          remainingSec = 0;
          switchPhase(true);
        }
      }, 1000);
    };

    const switchPhase = (completedNaturally) => {
      stopInterval();
      if (phase === "focus") {
        if (completedNaturally) {
          logCompletedFocus(cfg.focusMin);
          playChime("focus-done");
        }
        if (round >= cfg.rounds) {
          phase = "long";
          if (completedNaturally) showToast("¡Ciclo completo! Disfruta tu descanso largo.");
        } else {
          phase = "short";
          if (completedNaturally) showToast("¡Enfoque terminado! Toma un descanso corto.");
        }
      } else {
        if (phase === "long") {
          round = 1;
        } else {
          round = Math.min(cfg.rounds, round + 1);
        }
        phase = "focus";
        if (completedNaturally) {
          playChime("break-done");
          showToast("¡Descanso terminado! Listo para el siguiente enfoque.");
        }
      }

      totalSec = phaseDurationSec(phase);
      remainingSec = totalSec;
      hasStarted = false;
      renderUI();

      if (completedNaturally && cfg.autoStart) {
        startTimer();
      }
    };

    const closeMenu = () => {
      menuEl.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menuEl.classList.contains("hidden");
      menuEl.classList.toggle("hidden", !willOpen);
      toggleBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && activeSide === "calendar") renderCalendar();
    });

    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    menuEl.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", closeMenu);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menuEl.classList.contains("hidden")) {
        closeMenu();
      }
    });

    if (calBtn) {
      calBtn.addEventListener("click", () => {
        activeSide = activeSide === "calendar" ? null : "calendar";
        syncSidePanel();
      });
    }

    if (settingsBtn) {
      settingsBtn.addEventListener("click", () => {
        activeSide = activeSide === "settings" ? null : "settings";
        syncSidePanel();
      });
    }

    if (calPrevBtn) {
      calPrevBtn.addEventListener("click", () => {
        calMonth -= 1;
        if (calMonth < 0) {
          calMonth = 11;
          calYear -= 1;
        }
        renderCalendar();
      });
    }

    if (calNextBtn) {
      calNextBtn.addEventListener("click", () => {
        calMonth += 1;
        if (calMonth > 11) {
          calMonth = 0;
          calYear += 1;
        }
        renderCalendar();
      });
    }

    startBtn.addEventListener("click", () => {
      unlockAudio();
      if (running) {
        stopInterval();
        renderUI();
      } else {
        startTimer();
      }
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        stopInterval();
        hasStarted = false;
        totalSec = phaseDurationSec(phase);
        remainingSec = totalSec;
        renderUI();
      });
    }

    skipBtn.addEventListener("click", () => switchPhase(false));

    resetBtn.addEventListener("click", () => {
      stopInterval();
      phase = "focus";
      round = 1;
      hasStarted = false;
      totalSec = phaseDurationSec("focus");
      remainingSec = totalSec;
      renderUI();
    });

    soundBtn.addEventListener("click", () => {
      cfg.soundEnabled = !cfg.soundEnabled;
      saveCfg();
      renderUI();
    });

    menuEl.querySelectorAll(".pomo-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = Number(btn.dataset.pomoFocus);
        const s = Number(btn.dataset.pomoShort);
        const l = Number(btn.dataset.pomoLong);
        if (!f || !s || !l) return;
        stopInterval();
        cfg.focusMin = f;
        cfg.breakMin = s;
        cfg.longBreakMin = l;
        saveCfg();
        phase = "focus";
        round = 1;
        hasStarted = false;
        totalSec = phaseDurationSec("focus");
        remainingSec = totalSec;
        renderUI();
      });
    });

    const handleSettingsChange = () => {
      cfg.focusMin = Math.min(120, Math.max(1, Number(focusInput.value) || 25));
      cfg.breakMin = Math.min(60, Math.max(1, Number(breakInput.value) || 5));
      if (longInput) cfg.longBreakMin = Math.min(60, Math.max(1, Number(longInput.value) || 15));
      if (roundsInput) cfg.rounds = Math.min(8, Math.max(2, Number(roundsInput.value) || 4));
      if (autoStartInput) cfg.autoStart = Boolean(autoStartInput.checked);
      saveCfg();
      if (round > cfg.rounds) round = cfg.rounds;
      if (!running) {
        totalSec = phaseDurationSec(phase);
        remainingSec = totalSec;
        hasStarted = false;
      }
      renderUI();
    };

    focusInput.addEventListener("change", handleSettingsChange);
    breakInput.addEventListener("change", handleSettingsChange);
    if (longInput) longInput.addEventListener("change", handleSettingsChange);
    if (roundsInput) roundsInput.addEventListener("change", handleSettingsChange);
    if (autoStartInput) autoStartInput.addEventListener("change", handleSettingsChange);

    syncSidePanel();
    renderUI();
  }

  PyBook.initPomodoro = initPomodoro;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPomodoro);
  } else {
    initPomodoro();
  }
})();
