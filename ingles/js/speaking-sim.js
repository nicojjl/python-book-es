"use strict";

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookSpeakingSim = factory();
    if (typeof document !== "undefined") {
      document.addEventListener("DOMContentLoaded", () => root.ReadBookSpeakingSim.mount());
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const PRONUNCIATION_NOTICE =
    "Aviso importante: el reconocimiento de voz del navegador NO evalúa pronunciación, entonación ni fluidez comunicativa. Usa la grabación local para escucharte y practica siempre que puedas con otra persona.";

  const SCRIPTS = {
    A1: {
      level: "A1",
      title: "Simulación oral A1 · Escena y preferencias",
      parts: [
        {
          id: "a1-p1",
          title: "Parte 1 · Diferencias en lámina (90 s)",
          seconds: 90,
          visualTitle: "En el parque de la ciudad",
          visualNodes: ["Bicicleta roja", "Banco verde", "Estanque con patos", "Puesto de fruta"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Hello! Look at the park scene. Where is the red bicycle, and what are the ducks doing?" },
            { role: "Tu turno", accent: "user", text: "Describe dónde está la bicicleta, qué hacen los patos y menciona un objeto más." }
          ]
        },
        {
          id: "a1-p2",
          title: "Parte 2 · Preguntas personales (90 s)",
          seconds: 90,
          visualTitle: "Rutina y tiempo libre",
          visualNodes: ["Desayuno", "Escuela / trabajo", "Deporte", "Fines de semana"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Now tell me about your weekends. What do you like doing on Saturday morning?" },
            { role: "Tu turno", accent: "user", text: "Responde con dos o tres oraciones completas." }
          ]
        }
      ]
    },
    A2: {
      level: "A2",
      title: "Simulación oral A2 · Entrevista y diálogo con compañero",
      parts: [
        {
          id: "a2-p1",
          title: "Parte 1 · Entrevista (120 s)",
          seconds: 120,
          visualTitle: "Vida cotidiana",
          visualNodes: ["Ciudad", "Comida favorita", "Estudios", "Viajes"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Good morning. What is your name, and where do you live?" },
            { role: "Tu turno", accent: "user", text: "Presenta tu nombre, ciudad y un detalle de tu barrio." },
            { role: "Examinador", accent: "en-GB", text: "Tell me about a meal you enjoy cooking or eating with your family." },
            { role: "Tu turno", accent: "user", text: "Explica cuál es el plato y cuándo lo comen." }
          ]
        },
        {
          id: "a2-p2",
          title: "Parte 2 · Discusión colaborativa (150 s)",
          seconds: 150,
          visualTitle: "Actividades de fin de semana",
          visualNodes: ["Mercado callejero", "Cine pequeño", "Paseo en bici", "Cocinar en casa", "Museo local"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Here are five weekend activities. Talk together about which ones you like and why." },
            { role: "Compañero", accent: "en-US", text: "I really like riding a bike in the park when it's sunny. What about you—do you prefer going to the cinema or visiting the street market?" },
            { role: "Tu turno", accent: "user", text: "Responde a tu compañero, da una razón y pregúntale su opinión sobre otra actividad." },
            { role: "Compañero", accent: "en-US", text: "That makes sense! Cooking with friends is fun too because it's cheaper than eating out." },
            { role: "Tu turno", accent: "user", text: "Acuerda o discrepa con cortesía y elige tu actividad favorita." }
          ]
        }
      ]
    },
    B1: {
      level: "B1",
      title: "Simulación oral B1 · Turno individual y tarea colaborativa",
      parts: [
        {
          id: "b1-p1",
          title: "Parte 1 · Entrevista (90 s)",
          seconds: 90,
          visualTitle: "Hábitos y aprendizaje",
          visualNodes: ["Inglés diario", "Transporte", "Música", "Planes"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "How do you usually practise English outside class?" },
            { role: "Tu turno", accent: "user", text: "Menciona dos formas concretas y con qué frecuencia las usas." }
          ]
        },
        {
          id: "b1-p2",
          title: "Parte 2 · Descripción de escena (60 s)",
          seconds: 60,
          visualTitle: "Estudio en biblioteca",
          visualNodes: ["Mesa compartida", "Portátil y cuadernos", "Estanterías", "Lámpara cálida"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Please describe the study scene for one minute: who is there, what they are doing, and what the atmosphere looks like." },
            { role: "Tu turno", accent: "user", text: "Habla durante 60 segundos describiendo personas, objetos y ambiente." }
          ]
        },
        {
          id: "b1-p3",
          title: "Parte 3 · Decisión con compañero (150 s)",
          seconds: 150,
          visualTitle: "Regalo para un compañero que se muda",
          visualNodes: ["Álbum de fotos", "Taza térmica", "Libro de cocina", "Mochila urbana", "Planta pequeña"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Your classmate is moving to another city. Discuss these five gifts and decide which one is best." },
            { role: "Compañero", accent: "en-US", text: "A photo album is very personal, though a travel mug might be more practical every morning. What do you think?" },
            { role: "Tu turno", accent: "user", text: "Compara dos opciones y propón otra alternativa de la lámina." },
            { role: "Compañero", accent: "en-US", text: "Good point. Shall we agree on the photo album or the backpack?" },
            { role: "Tu turno", accent: "user", text: "Cierra el acuerdo con una frase clara." }
          ]
        }
      ]
    },
    B2: {
      level: "B2",
      title: "Simulación oral B2 · Comparación y negociación",
      parts: [
        {
          id: "b2-p2",
          title: "Parte 2 · Turno largo comparativo (60 s)",
          seconds: 60,
          visualTitle: "Dos formas de trabajar en equipo",
          visualNodes: ["Reunión presencial con pizarra", "Videollamada con documentos compartidos"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Compare these two ways of collaborating and say what advantages each environment offers." },
            { role: "Tu turno", accent: "user", text: "Compara ambos formatos durante 60 segundos usando conectores de contraste." }
          ]
        },
        {
          id: "b2-p3",
          title: "Parte 3 · Tarea colaborativa (180 s)",
          seconds: 180,
          visualTitle: "¿Cómo atraer más lectores jóvenes a una biblioteca?",
          visualNodes: ["Club de lectura nocturno", "Zona de pódcast", "Préstamo de cómics", "Talleres de escritura", "Horario extendido"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Discuss how each idea might attract young readers, then decide which two are most effective." },
            { role: "Compañero", accent: "en-US", text: "Extending opening hours is practical for university students, whereas a podcast corner sounds more appealing to teenagers. Where should we start?" },
            { role: "Tu turno", accent: "user", text: "Evalúa esa idea y analiza al menos dos opciones más con tu compañero." },
            { role: "Compañero", accent: "en-US", text: "I see what you mean about budget. Which two options would you prioritise?" },
            { role: "Tu turno", accent: "user", text: "Negocia y justifica las dos mejores opciones." }
          ]
        }
      ]
    },
    C1: {
      level: "C1",
      title: "Simulación oral C1 · Argumentación y consenso",
      parts: [
        {
          id: "c1-p2",
          title: "Parte 2 · Turno largo (60 s)",
          seconds: 60,
          visualTitle: "Uso del espacio público urbano",
          visualNodes: ["Plaza peatonal con árboles", "Mercado vecinal cubierto", "Anfiteatro al aire libre"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Compare two of these public spaces and explain how each shapes daily community life." },
            { role: "Tu turno", accent: "user", text: "Estructura tu respuesta con hipótesis y matices durante 60 segundos." }
          ]
        },
        {
          id: "c1-p3",
          title: "Parte 3 · Debate colaborativo (180 s)",
          seconds: 180,
          visualTitle: "¿Qué impulsa más la innovación en un equipo?",
          visualNodes: ["Autonomía horaria", "Equipos interdisciplinarios", "Presupuesto para prototipos", "Retroalimentación continua", "Formación externa"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Discuss how much each factor drives innovation and select the single most decisive one." },
            { role: "Compañero", accent: "en-GB", text: "Cross-disciplinary teams often spark unexpected solutions, though without time or budget for prototypes those ideas rarely materialise. Would you agree?" },
            { role: "Tu turno", accent: "user", text: "Matiza la postura de tu compañero y contrasta dos factores." },
            { role: "Compañero", accent: "en-GB", text: "Fair enough—if we had to pick just one driver, which one carries the greatest weight?" },
            { role: "Tu turno", accent: "user", text: "Defiende una elección final con criterio." }
          ]
        }
      ]
    },
    C2: {
      level: "C2",
      title: "Simulación oral C2 · Debate matizado y turno sostenido",
      parts: [
        {
          id: "c2-p2",
          title: "Parte 2 · Decisión conjunta (180 s)",
          seconds: 180,
          visualTitle: "Campaña cultural sobre memoria histórica local",
          visualNodes: ["Archivo oral vecinal", "Exposición fotográfica", "Rutas guiadas", "Documental breve"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "Discuss which formats would best preserve local history for future generations and agree on a primary initiative." },
            { role: "Compañero", accent: "en-US", text: "An oral history archive captures voices that photographs alone miss, yet a short documentary reaches a much wider audience online. How do you weigh reach against intimacy?" },
            { role: "Tu turno", accent: "user", text: "Responde con precisión léxica, contrasta enfoques y propone un consenso." }
          ]
        },
        {
          id: "c2-p3",
          title: "Parte 3 · Turno largo y réplica (120 s)",
          seconds: 120,
          visualTitle: "Tesis: La rapidez informativa reduce la profundidad del debate público",
          visualNodes: ["Inmediatez", "Verificación", "Atención sostenida"],
          turns: [
            { role: "Examinador", accent: "en-GB", text: "You have two minutes to speak on how immediacy shapes public debate, and then respond to your partner's follow-up." },
            { role: "Tu turno", accent: "user", text: "Desarrolla una postura matizada con ejemplos concretos." }
          ]
        }
      ]
    }
  };

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined && text !== null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function buildPromptSvg(title, nodes) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 640 220");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", title);

    const bg = document.createElementNS(ns, "rect");
    bg.setAttribute("x", "2");
    bg.setAttribute("y", "2");
    bg.setAttribute("width", "636");
    bg.setAttribute("height", "216");
    bg.setAttribute("rx", "12");
    bg.setAttribute("fill", "#f4f2ec");
    bg.setAttribute("stroke", "#c9c4b8");
    svg.append(bg);

    const head = document.createElementNS(ns, "text");
    head.setAttribute("x", "320");
    head.setAttribute("y", "34");
    head.setAttribute("text-anchor", "middle");
    head.setAttribute("font-size", "16");
    head.setAttribute("font-weight", "700");
    head.setAttribute("fill", "#1f2328");
    head.textContent = title;
    svg.append(head);

    const count = Math.max(nodes.length, 1);
    const cols = count <= 3 ? count : 3;
    nodes.forEach((label, idx) => {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const w = 185;
      const h = 58;
      const gapX = 20;
      const totalRowW = cols * w + (cols - 1) * gapX;
      const startX = (640 - totalRowW) / 2;
      const x = startX + col * (w + gapX);
      const y = 58 + row * 74;

      const box = document.createElementNS(ns, "rect");
      box.setAttribute("x", String(x));
      box.setAttribute("y", String(y));
      box.setAttribute("width", String(w));
      box.setAttribute("height", String(h));
      box.setAttribute("rx", "10");
      box.setAttribute("fill", "#ffffff");
      box.setAttribute("stroke", "#1e4d8c");
      box.setAttribute("stroke-width", "1.5");

      const txt = document.createElementNS(ns, "text");
      txt.setAttribute("x", String(x + w / 2));
      txt.setAttribute("y", String(y + 34));
      txt.setAttribute("text-anchor", "middle");
      txt.setAttribute("font-size", "13");
      txt.setAttribute("font-weight", "600");
      txt.setAttribute("fill", "#1f2328");
      txt.textContent = label.length > 26 ? label.slice(0, 25) + "…" : label;

      svg.append(box, txt);
    });
    return svg;
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Number(sec) || 0);
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function mount() {
    const app = document.getElementById("sp-app");
    const themeSel = document.getElementById("sp-theme");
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

    let activeLevel = "A2";
    let activePartIdx = 0;
    let activeTurnIdx = 0;
    let remainingSec = SCRIPTS.A2.parts[0].seconds;
    let timerId = null;
    let mediaRecorder = null;
    let mediaStream = null;
    let chunks = [];
    const recordings = [];

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function stopAudioAndRec() {
      stopTimer();
      window.ReadBookVoices?.cancelAll();
      if (mediaRecorder && mediaRecorder.state === "recording") {
        try { mediaRecorder.stop(); } catch {}
      }
      if (mediaStream) {
        mediaStream.getTracks().forEach((t) => t.stop());
        mediaStream = null;
      }
    }

    window.addEventListener("pagehide", () => {
      stopAudioAndRec();
      recordings.forEach((r) => { try { URL.revokeObjectURL(r.url); } catch {} });
    });

    const render = () => {
      app.replaceChildren();
      const spec = SCRIPTS[activeLevel];
      if (activePartIdx >= spec.parts.length) activePartIdx = 0;
      const part = spec.parts[activePartIdx];

      app.append(
        el("h1", "Speaking simulado A1–C2"),
        el("div", PRONUNCIATION_NOTICE, "sp-notice")
      );

      const controls = el("section", "", "sp-controls");
      const lvlField = el("div", "", "sp-field");
      const lvlLabel = el("label", "Nivel MCER");
      lvlLabel.htmlFor = "sp-level";
      const lvlSel = el("select");
      lvlSel.id = "sp-level";
      for (const lvl of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
        const opt = el("option", lvl);
        opt.value = lvl;
        lvlSel.append(opt);
      }
      lvlSel.value = activeLevel;

      const partField = el("div", "", "sp-field");
      const partLabel = el("label", "Parte del examen");
      partLabel.htmlFor = "sp-part";
      const partSel = el("select");
      partSel.id = "sp-part";
      spec.parts.forEach((p, idx) => {
        const opt = el("option", p.title);
        opt.value = String(idx);
        partSel.append(opt);
      });
      partSel.value = String(activePartIdx);

      lvlSel.addEventListener("change", () => {
        stopAudioAndRec();
        activeLevel = lvlSel.value;
        activePartIdx = 0;
        activeTurnIdx = 0;
        remainingSec = SCRIPTS[activeLevel].parts[0].seconds;
        render();
      });
      partSel.addEventListener("change", () => {
        stopAudioAndRec();
        activePartIdx = Number(partSel.value);
        activeTurnIdx = 0;
        remainingSec = spec.parts[activePartIdx].seconds;
        render();
      });

      lvlField.append(lvlLabel, lvlSel);
      partField.append(partLabel, partSel);
      controls.append(lvlField, partField);
      app.append(controls);

      const grid = el("div", "", "sp-grid");

      // Left card: Visual prompt + scripted turns + TTS
      const scriptCard = el("section", "", "sp-card");
      scriptCard.append(el("h2", spec.title), el("h3", part.title));
      const svgWrap = el("div", "", "sp-svg-wrap");
      svgWrap.append(buildPromptSvg(part.visualTitle, part.visualNodes));
      scriptCard.append(svgWrap);

      const turnList = el("ol", "", "sp-turn-list");
      part.turns.forEach((t, i) => {
        const li = el("li", "", i === activeTurnIdx ? "sp-turn is-active" : "sp-turn");
        const role = el("div", t.role, "sp-role");
        const txt = el("p", t.text);
        if (t.role !== "Tu turno") txt.lang = "en";
        li.append(role, txt);
        turnList.append(li);
      });
      scriptCard.append(turnList);

      const turnBtns = el("div", "", "sp-btn-row");
      const speakBtn = el("button", "Escuchar turno actual", "sp-btn");
      speakBtn.type = "button";
      const currentTurn = part.turns[activeTurnIdx];
      speakBtn.disabled = !currentTurn || currentTurn.role === "Tu turno" || !window.ReadBookVoices?.speakText;
      speakBtn.addEventListener("click", () => {
        if (currentTurn && currentTurn.role !== "Tu turno") {
          window.ReadBookVoices?.speakText(currentTurn.text, { accent: currentTurn.accent || "en-GB" });
        }
      });
      const nextTurnBtn = el("button", "Siguiente turno", "sp-btn sp-btn-sec");
      nextTurnBtn.type = "button";
      nextTurnBtn.addEventListener("click", () => {
        activeTurnIdx = (activeTurnIdx + 1) % part.turns.length;
        render();
      });
      turnBtns.append(speakBtn, nextTurnBtn);
      scriptCard.append(turnBtns);

      // Right card: Timer + MediaRecorder local recording & playback
      const recCard = el("section", "", "sp-card");
      recCard.append(el("h2", "Turno cronometrado y grabación local"));
      const timerEl = el("div", `Tiempo restante: ${formatSeconds(remainingSec)}`, "sp-timer");
      const timerRow = el("div", "", "sp-btn-row");
      const startTimerBtn = el("button", timerId ? "Pausar cronómetro" : "Iniciar cronómetro", "sp-btn");
      startTimerBtn.type = "button";
      startTimerBtn.addEventListener("click", () => {
        if (timerId) {
          stopTimer();
          startTimerBtn.textContent = "Reanudar cronómetro";
          return;
        }
        startTimerBtn.textContent = "Pausar cronómetro";
        timerId = setInterval(() => {
          remainingSec = Math.max(0, remainingSec - 1);
          timerEl.textContent = `Tiempo restante: ${formatSeconds(remainingSec)}`;
          if (remainingSec === 0) stopTimer();
        }, 1000);
      });
      const resetTimerBtn = el("button", "Reiniciar tiempo", "sp-btn sp-btn-sec");
      resetTimerBtn.type = "button";
      resetTimerBtn.addEventListener("click", () => {
        stopTimer();
        remainingSec = part.seconds;
        timerEl.textContent = `Tiempo restante: ${formatSeconds(remainingSec)}`;
        startTimerBtn.textContent = "Iniciar cronómetro";
      });
      timerRow.append(startTimerBtn, resetTimerBtn);

      const recSupported = typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia) && typeof MediaRecorder === "function";
      const recStatus = el("p", recSupported ? "Graba tu respuesta en el navegador para reescucharte (no se envía a ningún servidor)." : "MediaRecorder no está disponible en este navegador; practica leyendo en voz alta.");
      const recRow = el("div", "", "sp-btn-row");
      const recBtn = el("button", "Grabar mi voz", "sp-btn");
      recBtn.type = "button";
      recBtn.disabled = !recSupported;

      const audioList = el("div", "", "sp-audio-list");
      const renderAudioList = () => {
        audioList.replaceChildren();
        recordings.forEach((rec, idx) => {
          const item = el("div", "", "sp-audio-item");
          item.append(el("strong", `Toma ${idx + 1} · ${rec.label}`));
          const audio = document.createElement("audio");
          audio.controls = true;
          audio.src = rec.url;
          item.append(audio);
          audioList.append(item);
        });
      };
      renderAudioList();

      recBtn.addEventListener("click", async () => {
        if (mediaRecorder && mediaRecorder.state === "recording") {
          mediaRecorder.stop();
          recBtn.textContent = "Grabar mi voz";
          recStatus.textContent = "Grabación guardada localmente. Pulsa reproducir abajo para escucharte.";
          return;
        }
        try {
          mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          chunks = [];
          mediaRecorder = new MediaRecorder(mediaStream);
          mediaRecorder.addEventListener("dataavailable", (e) => {
            if (e.data && e.data.size > 0) chunks.push(e.data);
          });
          mediaRecorder.addEventListener("stop", () => {
            const blob = new Blob(chunks, { type: mediaRecorder.mimeType || "audio/webm" });
            const url = URL.createObjectURL(blob);
            recordings.unshift({ label: `${activeLevel} · ${part.title}`, url });
            if (mediaStream) {
              mediaStream.getTracks().forEach((t) => t.stop());
              mediaStream = null;
            }
            renderAudioList();
          });
          mediaRecorder.start();
          recBtn.textContent = "Detener grabación";
          recStatus.textContent = "Grabando localmente...";
        } catch {
          recStatus.textContent = "No se pudo acceder al micrófono. Revisa los permisos del navegador.";
        }
      });

      recRow.append(recBtn);
      recCard.append(timerEl, timerRow, recStatus, recRow, audioList);
      grid.append(scriptCard, recCard);
      app.append(grid);
    };

    render();
  }

  return {
    PRONUNCIATION_NOTICE,
    SCRIPTS,
    formatSeconds,
    mount
  };
});
