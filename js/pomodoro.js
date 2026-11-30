(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function initPomodoro() {
    const STORAGE_CFG = "pybook_pomodoro_cfg";
    const STORAGE_HIST = "pybook_pomodoro_history";
    const STORAGE_STUDY = "pybook_study_calendar";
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
    const statStreakEl = document.getElementById("pomo-stat-streak");
    const statMonthEl = document.getElementById("pomo-stat-month");
    const statTotalEl = document.getElementById("pomo-stat-total");
    const dayToggleBtn = document.getElementById("pomo-day-toggle-btn");
    const courseChipsEl = document.getElementById("pomo-course-chips");
    const dayNoteInput = document.getElementById("pomo-day-note-input");
    const daySaveBtn = document.getElementById("pomo-day-save-btn");
    const daySummaryEl = document.getElementById("pomo-day-summary");
    const toastEl = document.getElementById("pomodoro-toast");
    const toastMsgEl = document.getElementById("pomodoro-toast-msg");
    const stopAlarmBtn = document.getElementById("pomodoro-stop-alarm-btn");
    const alarmSelect = document.getElementById("pomo-alarm-select");
    const alarmTestBtn = document.getElementById("pomo-alarm-test-btn");
    const volumeInput = document.getElementById("pomo-volume-input");
    const volumeValueEl = document.getElementById("pomo-volume-value");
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
      autoStart: false,
      alarmSound: "campana",
      volume: 75
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_CFG) || "{}");
      if (saved.focusMin >= 1 && saved.focusMin <= 120) cfg.focusMin = saved.focusMin;
      if (saved.breakMin >= 1 && saved.breakMin <= 60) cfg.breakMin = saved.breakMin;
      if (saved.longBreakMin >= 1 && saved.longBreakMin <= 60) cfg.longBreakMin = saved.longBreakMin;
      if (saved.rounds >= 2 && saved.rounds <= 8) cfg.rounds = saved.rounds;
      if (typeof saved.soundEnabled === "boolean") cfg.soundEnabled = saved.soundEnabled;
      if (typeof saved.autoStart === "boolean") cfg.autoStart = saved.autoStart;
      if (["campana", "digital", "marimba", "radar", "acorde"].includes(saved.alarmSound)) {
        cfg.alarmSound = saved.alarmSound;
      }
      if (typeof saved.volume === "number" && saved.volume >= 0 && saved.volume <= 100) {
        cfg.volume = saved.volume;
      }
    } catch {
      // Ignorar si el almacenamiento está restringido
    }

    let studyLog = {};
    try {
      const rawStudy = JSON.parse(localStorage.getItem(STORAGE_STUDY) || "{}");
      if (rawStudy && typeof rawStudy === "object") studyLog = rawStudy;
      // Migrar días previos del historial Pomodoro si aún no están en la bitácora
      const legacy = JSON.parse(localStorage.getItem(STORAGE_HIST) || "{}");
      if (legacy && typeof legacy === "object") {
        Object.keys(legacy).forEach((k) => {
          if (!studyLog[k] && legacy[k] && legacy[k].count > 0) {
            studyLog[k] = { studied: true, course: "Python", note: "" };
          }
        });
      }
    } catch {
      studyLog = {};
    }

    const saveCfg = () => {
      try {
        localStorage.setItem(STORAGE_CFG, JSON.stringify(cfg));
      } catch {
        // Ignorar
      }
    };

    const saveStudyLog = () => {
      try {
        localStorage.setItem(STORAGE_STUDY, JSON.stringify(studyLog));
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

    const isDayStudied = (key) => Boolean(studyLog[key] && studyLog[key].studied);

    const logCompletedFocus = () => {
      const key = dateKey(new Date());
      const prev = studyLog[key] || { studied: false, course: "", note: "" };
      studyLog[key] = { ...prev, studied: true };
      saveStudyLog();
      if (activeSide === "calendar") renderCalendar();
    };

    const calcStreak = () => {
      let streak = 0;
      const cur = new Date();
      const todayKey = dateKey(cur);
      if (!isDayStudied(todayKey)) {
        cur.setDate(cur.getDate() - 1);
      }
      while (isDayStudied(dateKey(cur))) {
        streak += 1;
        cur.setDate(cur.getDate() - 1);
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
    let masterGain = null;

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
      if (p === "short") return "var(--pomo-short, #2563eb)";
      return "var(--pomo-long, #1d4ed8)";
    };

    const syncMasterVolume = () => {
      if (masterGain && audioCtx) {
        const vol = cfg.soundEnabled ? Math.max(0, Math.min(1, cfg.volume / 100)) : 0;
        masterGain.gain.setValueAtTime(vol, audioCtx.currentTime);
      }
    };

    const unlockAudio = () => {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) {
          audioCtx = new Ctx();
          masterGain = audioCtx.createGain();
          masterGain.connect(audioCtx.destination);
        }
        syncMasterVolume();
        if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
        return audioCtx;
      } catch {
        return null;
      }
    };

    const ALARM_MAX_MS = 30000;
    const ALARM_PATTERNS = {
      campana: {
        intervalMs: 1800,
        wave: "sine",
        notes: [
          [523.25, 0.0, 0.45, 0.13],
          [659.25, 0.22, 0.45, 0.13],
          [783.99, 0.44, 0.65, 0.14]
        ]
      },
      digital: {
        intervalMs: 1200,
        wave: "square",
        notes: [
          [880.0, 0.0, 0.11, 0.07],
          [880.0, 0.16, 0.11, 0.07],
          [880.0, 0.32, 0.11, 0.07],
          [880.0, 0.48, 0.11, 0.07]
        ]
      },
      marimba: {
        intervalMs: 1600,
        wave: "triangle",
        notes: [
          [440.0, 0.0, 0.22, 0.14],
          [554.37, 0.18, 0.22, 0.14],
          [659.25, 0.36, 0.26, 0.14],
          [880.0, 0.56, 0.35, 0.13]
        ]
      },
      radar: {
        intervalMs: 1500,
        wave: "sine",
        notes: [
          [740.0, 0.0, 0.35, 0.12],
          [987.77, 0.4, 0.45, 0.12]
        ]
      },
      acorde: {
        intervalMs: 2000,
        wave: "triangle",
        notes: [
          [392.0, 0.0, 0.75, 0.11],
          [493.88, 0.12, 0.75, 0.11],
          [587.33, 0.24, 0.75, 0.11],
          [783.99, 0.36, 0.85, 0.12]
        ]
      }
    };

    let alarmRinging = false;
    let alarmLoopId = null;
    let alarmAutoStopId = null;
    let activeOscs = [];
    let pendingPhaseStart = false;
    let alarmButtonLabel = "Detener alarma";

    const playAlarmBurst = async (presetKey) => {
      try {
        const ctx = unlockAudio();
        if (!ctx) return;
        if (ctx.state === "suspended") await ctx.resume();
        const pat = ALARM_PATTERNS[presetKey] || ALARM_PATTERNS.campana;
        const now = ctx.currentTime;
        pat.notes.forEach(([freq, offset, dur, vol]) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = pat.wave;
          const amp = Math.min(0.45, vol * 2.4);
          osc.frequency.setValueAtTime(freq, now + offset);
          gain.gain.setValueAtTime(0.001, now + offset);
          gain.gain.exponentialRampToValueAtTime(amp, now + offset + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
          osc.connect(gain);
          gain.connect(masterGain || ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + dur + 0.02);
          activeOscs.push(osc);
          osc.onended = () => {
            activeOscs = activeOscs.filter((o) => o !== osc);
          };
        });
      } catch {
        // Ignorar si AudioContext no está disponible
      }
    };

    const syncAlarmButtons = () => {
      if (stopAlarmBtn) {
        stopAlarmBtn.textContent = alarmButtonLabel;
        stopAlarmBtn.classList.toggle("hidden", !alarmRinging && !pendingPhaseStart);
      }
      if (alarmTestBtn) {
        alarmTestBtn.textContent = alarmRinging ? "Detener" : "Probar";
        alarmTestBtn.classList.toggle("is-ringing", alarmRinging);
      }
    };

    const stopAlarm = (startPending = false) => {
      const shouldStart = startPending && pendingPhaseStart;
      pendingPhaseStart = false;
      alarmButtonLabel = "Detener alarma";
      if (alarmLoopId) {
        clearInterval(alarmLoopId);
        alarmLoopId = null;
      }
      if (alarmAutoStopId) {
        clearTimeout(alarmAutoStopId);
        alarmAutoStopId = null;
      }
      activeOscs.forEach((osc) => {
        try { osc.stop(); } catch { /* ya detenido */ }
      });
      activeOscs = [];
      alarmRinging = false;
      syncAlarmButtons();
      if (toastEl && !toastEl.classList.contains("hidden")) {
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 1200);
      }
      if (shouldStart && !running) {
        startTimer();
      }
    };

    const startAlarm = (presetKey, forceSound, isPhaseTransition = false) => {
      stopAlarm(false);
      pendingPhaseStart = Boolean(isPhaseTransition);
      alarmButtonLabel = isPhaseTransition
        ? (phase === "focus" ? "Empezar estudio" : "Empezar descanso")
        : "Detener alarma";
      if (!cfg.soundEnabled && !forceSound) {
        syncAlarmButtons();
        return;
      }
      const key = ALARM_PATTERNS[presetKey] ? presetKey : "campana";
      const pat = ALARM_PATTERNS[key];
      alarmRinging = true;
      unlockAudio();
      if (forceSound && masterGain && audioCtx) {
        const previewVol = Math.max(0.2, Math.min(1, (cfg.volume || 75) / 100));
        masterGain.gain.setValueAtTime(previewVol, audioCtx.currentTime);
      }
      syncAlarmButtons();
      playAlarmBurst(key);
      alarmLoopId = setInterval(() => {
        if (alarmRinging) playAlarmBurst(key);
      }, pat.intervalMs);
      alarmAutoStopId = setTimeout(() => {
        stopAlarm(true);
      }, ALARM_MAX_MS);
    };

    const showToast = (msg, keepOpenForAlarm) => {
      if (!toastEl) return;
      toastEl.setAttribute("data-phase", phase);
      if (toastMsgEl) toastMsgEl.textContent = msg;
      else toastEl.textContent = msg;
      toastEl.classList.remove("hidden");
      if (toastTimer) clearTimeout(toastTimer);
      if (!keepOpenForAlarm) {
        toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 4500);
      }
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
      menuEl.style.width = "";
      menuEl.classList.toggle("has-side", showCal || showSet);
      if (calBtn) calBtn.setAttribute("aria-pressed", String(showCal));
      if (settingsBtn) settingsBtn.setAttribute("aria-pressed", String(showSet));
      if (showCal) renderCalendar();
    };

    const syncDayEditor = () => {
      const todayKey = dateKey(new Date());
      const entry = studyLog[selectedDayKey] || { studied: false, course: "", note: "" };
      const parts = selectedDayKey.split("-");
      const labelDia =
        selectedDayKey === todayKey
          ? "Hoy"
          : `${Number(parts[2])} ${MONTHS_ES[Number(parts[1]) - 1].slice(0, 3).toLowerCase()} ${parts[0]}`;

      if (calDetailEl) calDetailEl.textContent = labelDia;
      if (dayToggleBtn) {
        dayToggleBtn.setAttribute("aria-pressed", String(Boolean(entry.studied)));
        dayToggleBtn.textContent = entry.studied ? "Estudiado ✓" : "Marcar estudiado";
      }
      if (courseChipsEl) {
        courseChipsEl.querySelectorAll(".pomo-chip").forEach((chip) => {
          chip.classList.toggle("is-active", chip.dataset.course === entry.course);
        });
      }
      if (dayNoteInput) {
        dayNoteInput.value = entry.note || "";
      }
      if (daySummaryEl) {
        const hasInfo = entry.studied && (entry.course || entry.note);
        daySummaryEl.classList.toggle("hidden", !hasInfo);
        if (hasInfo) {
          daySummaryEl.textContent = entry.course && entry.note
            ? `${entry.course}: ${entry.note}`
            : (entry.note || `Estudiaste ${entry.course}`);
        }
      }
    };

    const renderCalendar = () => {
      if (!calGridEl || !calMonthEl) return;
      calMonthEl.textContent = `${MONTHS_ES[calMonth]} ${calYear}`;
      calGridEl.innerHTML = "";

      const firstDay = new Date(calYear, calMonth, 1);
      const startOffset = (firstDay.getDay() + 6) % 7; // Lunes = 0
      const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
      const todayKey = dateKey(new Date());

      let monthDays = 0;

      for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement("span");
        empty.className = "pomo-cal-cell is-empty";
        calGridEl.appendChild(empty);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const dObj = new Date(calYear, calMonth, day);
        const key = dateKey(dObj);
        const entry = studyLog[key];
        const studied = Boolean(entry && entry.studied);
        const hasNote = Boolean(entry && (entry.note || entry.course));
        if (studied) monthDays += 1;

        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "pomo-cal-cell";
        cell.textContent = String(day);
        if (studied) cell.classList.add("is-studied");
        if (studied && hasNote) cell.classList.add("has-note");
        if (key === todayKey) cell.classList.add("is-today");
        if (key === selectedDayKey) cell.classList.add("is-selected");

        const dayStr = `${day} ${MONTHS_ES[calMonth].slice(0, 3).toLowerCase()}`;
        if (studied) {
          const detail = [entry.course, entry.note].filter(Boolean).join(" — ");
          cell.title = detail ? `${dayStr}: ${detail}` : `${dayStr}: Estudiado`;
        } else {
          cell.title = `${dayStr}: Sin registrar`;
        }

        cell.addEventListener("click", (e) => {
          e.stopPropagation();
          selectedDayKey = key;
          renderCalendar();
        });
        calGridEl.appendChild(cell);
      }

      syncDayEditor();

      const totalDays = Object.keys(studyLog).filter((k) => isDayStudied(k)).length;
      if (statStreakEl) statStreakEl.textContent = `${calcStreak()}d`;
      if (statMonthEl) statMonthEl.textContent = String(monthDays);
      if (statTotalEl) statTotalEl.textContent = String(totalDays);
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
      if (alarmSelect) alarmSelect.value = cfg.alarmSound;
      if (volumeInput) volumeInput.value = String(cfg.volume);
      if (volumeValueEl) volumeValueEl.textContent = `${cfg.volume}%`;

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
          logCompletedFocus();
        }
        if (round >= cfg.rounds) {
          phase = "long";
        } else {
          phase = "short";
        }
      } else {
        if (phase === "long") {
          round = 1;
        } else {
          round = Math.min(cfg.rounds, round + 1);
        }
        phase = "focus";
      }

      totalSec = phaseDurationSec(phase);
      remainingSec = totalSec;
      hasStarted = false;
      renderUI();

      if (completedNaturally) {
        const msg =
          phase === "long"
            ? "¡Ciclo completo! Listo para tu descanso largo."
            : phase === "short"
            ? "¡Enfoque terminado! Listo para tu descanso corto."
            : "¡Descanso terminado! Listo para volver a estudiar.";
        startAlarm(cfg.alarmSound, false, true);
        showToast(msg, true);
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

    const saveCurrentDayNote = () => {
      const prev = studyLog[selectedDayKey] || { studied: false, course: "", note: "" };
      const noteText = dayNoteInput ? dayNoteInput.value.trim() : "";
      studyLog[selectedDayKey] = {
        studied: true,
        course: prev.course || "",
        note: noteText
      };
      saveStudyLog();
      renderCalendar();
    };

    if (dayToggleBtn) {
      dayToggleBtn.addEventListener("click", () => {
        const prev = studyLog[selectedDayKey] || { studied: false, course: "", note: "" };
        if (prev.studied) {
          studyLog[selectedDayKey] = { ...prev, studied: false };
        } else {
          const noteText = dayNoteInput ? dayNoteInput.value.trim() : prev.note;
          studyLog[selectedDayKey] = { studied: true, course: prev.course || "", note: noteText || "" };
        }
        saveStudyLog();
        renderCalendar();
      });
    }

    if (courseChipsEl) {
      courseChipsEl.querySelectorAll(".pomo-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const prev = studyLog[selectedDayKey] || { studied: false, course: "", note: "" };
          const selectedCourse = chip.dataset.course || "";
          const nextCourse = prev.course === selectedCourse ? "" : selectedCourse;
          const noteText = dayNoteInput ? dayNoteInput.value.trim() : prev.note;
          studyLog[selectedDayKey] = {
            studied: nextCourse ? true : prev.studied,
            course: nextCourse,
            note: noteText || ""
          };
          saveStudyLog();
          renderCalendar();
        });
      });
    }

    if (daySaveBtn) {
      daySaveBtn.addEventListener("click", saveCurrentDayNote);
    }

    if (dayNoteInput) {
      dayNoteInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          saveCurrentDayNote();
        }
      });
    }

    if (stopAlarmBtn) {
      stopAlarmBtn.addEventListener("click", () => stopAlarm(true));
    }

    if (alarmSelect) {
      alarmSelect.addEventListener("change", () => {
        cfg.alarmSound = alarmSelect.value;
        saveCfg();
        if (alarmRinging) startAlarm(cfg.alarmSound, true, pendingPhaseStart);
      });
    }

    if (volumeInput) {
      volumeInput.addEventListener("input", () => {
        cfg.volume = Math.min(100, Math.max(0, Number(volumeInput.value) || 0));
        if (volumeValueEl) volumeValueEl.textContent = `${cfg.volume}%`;
        if (cfg.volume > 0 && !cfg.soundEnabled) {
          cfg.soundEnabled = true;
          soundBtn.textContent = "🔊";
        }
        syncMasterVolume();
        saveCfg();
      });
    }

    if (alarmTestBtn) {
      alarmTestBtn.addEventListener("click", () => {
        unlockAudio();
        if (alarmRinging) {
          stopAlarm();
        } else {
          startAlarm(cfg.alarmSound, true, false);
          showToast("Probando alarma (se detiene en 30 s).", true);
        }
      });
    }

    startBtn.addEventListener("click", () => {
      unlockAudio();
      stopAlarm();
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

    skipBtn.addEventListener("click", () => { stopAlarm(); switchPhase(false); });

    resetBtn.addEventListener("click", () => {
      stopAlarm();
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
      if (!cfg.soundEnabled) stopAlarm();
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
