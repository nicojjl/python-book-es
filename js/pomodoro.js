(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function initPomodoro() {
    const STORAGE_POMO = "pybook_pomodoro_cfg";
    const CIRC = 2 * Math.PI * 64;

    const toggleBtn = document.getElementById("pomodoro-toggle");
    const menuEl = document.getElementById("pomodoro-menu");
    const pillEl = document.getElementById("pomodoro-pill");
    const soundBtn = document.getElementById("pomo-sound-btn");
    const resetBtn = document.getElementById("pomo-reset-btn");
    const ringFg = document.getElementById("pomo-ring-progress");
    const phaseEl = document.getElementById("pomo-phase-label");
    const timeEl = document.getElementById("pomo-time-display");
    const dotsEl = document.getElementById("pomo-dots");
    const startBtn = document.getElementById("pomo-start-btn");
    const skipBtn = document.getElementById("pomo-skip-btn");
    const focusInput = document.getElementById("pomo-focus-input");
    const breakInput = document.getElementById("pomo-break-input");
    const toastEl = document.getElementById("pomodoro-toast");
    if (!toggleBtn || !menuEl) return;

    let cfg = { focusMin: 25, breakMin: 5, soundEnabled: true };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_POMO) || "{}");
      if (saved.focusMin >= 1 && saved.focusMin <= 120) cfg.focusMin = saved.focusMin;
      if (saved.breakMin >= 1 && saved.breakMin <= 120) cfg.breakMin = saved.breakMin;
      if (typeof saved.soundEnabled === "boolean") cfg.soundEnabled = saved.soundEnabled;
    } catch {
      // Ignorar si el almacenamiento está restringido
    }

    const saveCfg = () => {
      try {
        localStorage.setItem(STORAGE_POMO, JSON.stringify(cfg));
      } catch {
        // Ignorar si el almacenamiento está restringido
      }
    };

    let phase = "focus";
    let totalSec = cfg.focusMin * 60;
    let remainingSec = totalSec;
    let running = false;
    let hasStarted = false;
    let cycles = 0;
    let timerId = null;
    let toastTimer = null;
    let audioCtx = null;

    const unlockAudio = () => {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      } catch {
        return null;
      }
    };

    const fmtTime = (sec) => {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${m}:${s}`;
    };

    const playChime = async () => {
      if (!cfg.soundEnabled) return;
      try {
        const ctx = unlockAudio();
        if (!ctx) return;
        if (ctx.state === "suspended") {
          await ctx.resume();
        }
        const now = ctx.currentTime;
        [523.25, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + i * 0.18);
          gain.gain.setValueAtTime(0.001, now + i * 0.18);
          gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.18 + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.18 + 0.32);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.18);
          osc.stop(now + i * 0.18 + 0.35);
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
      toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 5000);
    };

    const renderUI = () => {
      const text = fmtTime(remainingSec);
      timeEl.textContent = text;
      pillEl.textContent = text;
      pillEl.classList.toggle("hidden", !hasStarted);
      phaseEl.textContent = phase === "focus" ? "Enfoque" : "Descanso";
      startBtn.textContent = running ? "Pausar" : "Iniciar";
      soundBtn.textContent = cfg.soundEnabled ? "🔊" : "🔇";
      focusInput.value = String(cfg.focusMin);
      breakInput.value = String(cfg.breakMin);

      const progress = totalSec > 0 ? remainingSec / totalSec : 0;
      ringFg.setAttribute("stroke-dasharray", CIRC.toFixed(2));
      ringFg.setAttribute("stroke-dashoffset", (CIRC * (1 - progress)).toFixed(2));

      dotsEl.querySelectorAll(".pomo-dot").forEach((dot, idx) => {
        dot.classList.toggle("is-filled", idx < cycles);
      });
    };

    const stopInterval = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      running = false;
    };

    const switchPhase = (notify) => {
      stopInterval();
      if (phase === "focus") {
        cycles = (cycles % 4) + 1;
        phase = "break";
        totalSec = cfg.breakMin * 60;
        if (notify) {
          playChime();
          showToast("¡Tiempo de enfoque terminado! Toma un descanso.");
        }
      } else {
        phase = "focus";
        totalSec = cfg.focusMin * 60;
        if (notify) {
          playChime();
          showToast("¡Descanso terminado! Listo para volver.");
        }
      }
      remainingSec = totalSec;
      hasStarted = false;
      renderUI();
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

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      menuEl.classList.toggle("hidden");
    });

    menuEl.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", () => menuEl.classList.add("hidden"));

    startBtn.addEventListener("click", () => {
      unlockAudio();
      if (running) {
        stopInterval();
        renderUI();
      } else {
        startTimer();
      }
    });

    skipBtn.addEventListener("click", () => switchPhase(false));

    resetBtn.addEventListener("click", () => {
      stopInterval();
      hasStarted = false;
      totalSec = (phase === "focus" ? cfg.focusMin : cfg.breakMin) * 60;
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
        const mins = Number(btn.dataset.pomoMin);
        if (!mins) return;
        stopInterval();
        hasStarted = false;
        if (phase === "focus") cfg.focusMin = mins;
        else cfg.breakMin = mins;
        saveCfg();
        totalSec = mins * 60;
        remainingSec = totalSec;
        renderUI();
      });
    });

    const handleInputChange = () => {
      const f = Math.min(120, Math.max(1, Number(focusInput.value) || 25));
      const b = Math.min(120, Math.max(1, Number(breakInput.value) || 5));
      cfg.focusMin = f;
      cfg.breakMin = b;
      saveCfg();
      if (!running) {
        totalSec = (phase === "focus" ? cfg.focusMin : cfg.breakMin) * 60;
        remainingSec = totalSec;
        hasStarted = false;
      }
      renderUI();
    };

    focusInput.addEventListener("change", handleInputChange);
    breakInput.addEventListener("change", handleInputChange);

    renderUI();
  }

  PyBook.initPomodoro = initPomodoro;
})();
