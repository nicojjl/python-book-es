"use strict";

(function (mount) {
  window.ReadBookExamWorkspace = { mount };
  const theme = document.querySelector("#exam-theme");
  const app = document.querySelector("#exam-app");
  if (app && theme) mount(app, { theme });
})(function mountExamWorkspace(app, { theme, iconBase = "../../assets/sidebar-icons.svg", assetBase = "../" } = {}) {
  const resolveAsset = (src) => (!src || assetBase === "../") ? src : src.replace(/^\.\.\//, assetBase);
  const bank = window.ReadBookExamBank;
  const currentRevision = 2;
  const revisedShortRevision = 3;
  const archivedPartFiveRevision = 4;
  const archive = window.ReadBookExamArchive;
  const versions = ["A", "B", "C"];
  const modesInfo = [
    ["Reading", "book", "Comprensión lectora", "Lee textos y responde preguntas sobre detalles, ideas e inferencias.", "Corrección al entregar"],
    ["Listening", "speaker", "Comprensión auditiva", "Escucha diálogos, identifica información y completa datos.", "Dos escuchas por audio"],
    ["Writing", "certamen-prep", "Expresión escrita", "Escribe según la consigna y revisa tu texto con una pauta.", "Pauta de revisión"],
    ["Speaking", "microphone", "Expresión oral", "Responde en voz alta y revisa tu respuesta.", "Micrófono opcional"],
    ["Use of English", "glossary", "Gramática y vocabulario · B2–C2", "Completa huecos, forma palabras y transforma oraciones.", "Cuatro formatos"],
    ["complete", "certamen", "Todas las destrezas (abreviada)", "Combina las secciones de tu nivel en una práctica abreviada con reloj opcional.", "Tiempo configurable"],
  ];
  let mode = null;
  let selectedLevel = "A1";
  const extendedRevision = 5;
  const fullRevision = 6;
  const levels = {
    A1: { title: "Básico", minutes: 25 },
    A2: { title: "Elemental", minutes: 30 },
    B1: { title: "Intermedio", minutes: 35 },
    B2: { title: "Intermedio alto", minutes: 40 },
    C1: { title: "Avanzado", minutes: 45 },
    C2: { title: "Maestría", minutes: 45 },
  };
  const PAPER_SPECS = {
    A1: { Reading: 30, Writing: 30, Listening: 25, Speaking: 7, complete: 45, audioPlays: 2 },
    A2: { Reading: 60, Writing: 60, Listening: 30, Speaking: 10, complete: 60, audioPlays: 2 },
    B1: { Reading: 45, Writing: 45, Listening: 30, Speaking: 17, complete: 60, audioPlays: 2 },
    B2: { Reading: 75, "Use of English": 75, Writing: 80, Listening: 40, Speaking: 14, complete: 75, audioPlays: 2 },
    C1: { Reading: 90, "Use of English": 90, Writing: 90, Listening: 40, Speaking: 15, complete: 90, audioPlays: 2 },
    C2: { Reading: 90, "Use of English": 90, Writing: 90, Listening: 40, Speaking: 16, complete: 90, audioPlays: 2 },
  };
  const paperMinutes = (lvl, currentMode, isExt, spec) =>
    (isExt && spec?.minutes) || PAPER_SPECS[lvl]?.[currentMode] || levels[lvl]?.minutes || 30;
  const maxAudioPlays = lvl => PAPER_SPECS[lvl]?.audioPlays || 2;
  const integratedGrammar = level => level === "A1" || level === "A2" || level === "B1";
  const LEVEL_RATES = { A1: 0.82, A2: 0.88, B1: 0.94, B2: 1.0, C1: 1.05, C2: 1.08 };
  const store = window.ReadBook?.storage;
  const storageKey = store?.KEYS?.EXAM_PRACTICE?.key || "readbook_exam_practice_v1";
  const normalize = text => String(text || "").trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/[.,]$/, "").trim();
  const heard = new Map();
  let selection = null;
  let index = 0;
  let clock = null;
  let prepClock = null;
  let activeAudioEl = null;
  let itemEnteredAt = Date.now();
  let recognizer = null;

  function migrateRecordEntry(entry) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
    if (!Array.isArray(entry.answers)) entry.answers = [];
    if (typeof entry.schemaVersion !== "number") entry.schemaVersion = 2;
    return entry;
  }

  function loadRecords() {
    const raw = store ? store.get(storageKey, {}) : {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
    const out = {};
    for (const [k, v] of Object.entries(raw)) {
      const migrated = migrateRecordEntry(v);
      if (migrated) out[k] = migrated;
    }
    return out;
  }

  let records = loadRecords();

  function save() {
    if (!store) return false;
    const latest = loadRecords();
    if (selection && records[selection.key]) {
      const currentEntry = records[selection.key];
      currentEntry.contentRevision = selection.revision;
      const latestEntry = latest[selection.key];
      if (latestEntry && latestEntry.attempts === currentEntry.attempts) {
        currentEntry.plays = Math.max(latestEntry.plays || 0, currentEntry.plays || 0);
        if (latestEntry.trackPlays || currentEntry.trackPlays) {
          const merged = { ...(latestEntry.trackPlays || {}) };
          for (const [k, v] of Object.entries(currentEntry.trackPlays || {})) {
            merged[k] = Math.max(merged[k] || 0, v || 0);
          }
          currentEntry.trackPlays = merged;
        }
      }
      records = { ...latest, [selection.key]: currentEntry };
    } else {
      records = { ...latest, ...records };
    }
    return store.set(storageKey, records);
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function button(text, action, className) {
    const node = element("button", text, className);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  }

  const heading = text => Object.assign(element("h1", text), { tabIndex: -1 });

  function stop() {
    const audio = activeAudioEl;
    activeAudioEl = null;
    if (audio) { try { audio.pause(); audio.currentTime = 0; } catch {} }
    window.ReadBookVoices?.cancelAll();
    recognizer?.destroy();
    recognizer = null;
    clearInterval(clock);
    clock = null;
    clearInterval(prepClock);
    prepClock = null;
  }

  window.addEventListener("pagehide", stop);
  const syncRecords = event => {
    if (event.key !== storageKey) return;
    const before = selection ? records[selection.key] : null;
    const prevStatus = before?.status;
    const prevPlays = selection ? records[selection.key]?.plays || 0 : 0;
    records = loadRecords();
    if (!selection) {
      if (mode) catalog();
      return;
    }
    const current = attempt();
    if (!current) {
      introduction();
      return;
    }
    if (before && (before.contentRevision !== current.contentRevision || before.attempts !== current.attempts)) {
      openExam(selection.level, selection.version, selection.versionIndex);
      return;
    }
    if (current.status !== "active") {
      if (prevStatus === "active" || current.status !== prevStatus) {
        review();
      }
      return;
    }
    if (current.plays !== prevPlays) {
      const playBtn = app.querySelector("[data-exam-play]");
      if (playBtn) {
        const count = Math.min(current.plays || 0, 2);
        playBtn.disabled = count >= 2;
        playBtn.textContent = ["Escuchar audio · 2 disponibles", "Escuchar audio · 1 disponible", "Dos escuchas utilizadas"][count];
      }
    }
  };
  window.addEventListener("storage", syncRecords);
  if (theme) {
    const preferred = store?.getTheme?.() || store?.get("readbook_theme_v1");
    if (Array.from(theme.options).some(option => option.value === preferred)) theme.value = preferred;
    document.documentElement.dataset.theme = theme.value;
    theme.addEventListener("change", () => {
      document.documentElement.dataset.theme = theme.value;
      if (store?.setTheme) store.setTheme(theme.value);
      else store?.set("readbook_theme_v1", theme.value);
    });
  }

  const keyOf = (level, version) => version === "Ext"
    ? `${level}-Ext-ReadingUoE`
    : version === "Full"
      ? [level, "Full", ...(mode === "complete" ? [] : [mode])].join("-")
      : [level, version, ...(mode === "complete" ? [] : [mode])].join("-");
  const attempt = () => records[selection.key];
  const usedListeningTranscript = entry =>
    entry?.listeningContingency === true || entry?.listeningMode === "reading-contingency";
  const finished = key => records[key]?.status === "passed" && !usedListeningTranscript(records[key]);

  function iconLabel(icon, label, className) {
    const item = element("span", "", className);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS(svg.namespaceURI, "use");
    svg.setAttribute("class", "exam-icon");
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", iconBase + "#" + icon);
    svg.append(use);
    item.append(svg, label);
    return item;
  }

  function catalog() {
    const hadContent = app.children.length > 0;
    stop();
    selection = null;
    const title = heading("Certámenes de Inglés A1–C2");
    const intro = element("p", "Elige una destreza para practicarla por separado o combina todas en una práctica abreviada. Material 100 % original alineado al MCER, sin afiliación, patrocinio ni aval de Cambridge University Press & Assessment ni de entidades certificadoras. Los puntajes son orientativos del curso y no equivalen a un puntaje oficial.");
    const hero = element("div", "", "exam-hero");
    hero.append(iconLabel("diploma", "Práctica de certificación · Niveles MCER A1–C2", "exam-eyebrow"), title, intro);
    const modes = element("nav", "", "exam-modes");
    modes.setAttribute("aria-label", "Elegir destreza");
    for (const [choice, icon, subtitle, description, detail] of modesInfo) {
      const complete = choice === "complete";
      const name = complete ? "Práctica completa (abreviada)" : choice;
      const option = button("", () => {
        mode = choice;
        catalog();
        app.querySelector(".exam-picker select")?.focus();
      }, complete ? "exam-mode-card exam-mode-complete" : "exam-mode-card");
      option.append(iconLabel(icon, name, "exam-mode-title"),
        element("span", subtitle, "exam-mode-subtitle"),
        element("span", description, "exam-mode-description"),
        element("span", detail, "exam-mode-detail"),
        element("span", complete ? "Elegir práctica abreviada →" : "Practicar →", "exam-mode-action"));
      if (choice === mode) option.setAttribute("aria-current", "true");
      modes.append(option);
    }
    if (!mode) {
      app.replaceChildren(hero, modes);
      if (hadContent) title.focus();
      return;
    }
    const picker = element("section", "", "exam-picker exam-card");
    const levelSelect = element("select");
    const levelLabel = element("label", "Nivel ");
    const pickerTitle = element("h2", "Selecciona tu nivel y versión de certamen");
    const header = element("div", "", "exam-picker-header");
    const meter = element("div", "", "exam-picker-meter");
    const count = element("span");
    const percent = element("span");
    const progress = element("progress");
    progress.max = versions.length;
    const meterLabel = element("div", "", "exam-picker-meter-label");
    meterLabel.append(count, percent);
    meter.append(meterLabel, progress);
    const links = element("div", "", "exam-versions");
    for (const [level, info] of Object.entries(levels)) {
      if (mode === "Use of English" && integratedGrammar(level)) continue;
      const option = element("option", level + " · " + info.title);
      option.value = level;
      levelSelect.append(option);
    }
    if (Array.from(levelSelect.options).some(option => option.value === selectedLevel)) {
      levelSelect.value = selectedLevel;
    }
    function updateVersions() {
      const level = levelSelect.value;
      const completed = versions.filter(version => finished(keyOf(level, version))).length;
      const rGate = window.ReadBookReadiness?.evaluateLevelReadiness(level, records);
      const rTag = rGate ? ` · Semáforo: ${rGate.statusLabel} (${rGate.qualifyingCount}/2 simulacros)` : "";
      count.textContent = completed + " de " + versions.length + " versiones completadas" + rTag;
      percent.textContent = Math.round(completed / versions.length * 100) + "%";
      progress.value = completed;
      progress.setAttribute("aria-label", "Versiones completadas de " + level);
      const full = mode === "complete";
      links.replaceChildren(...versions.map((version, i) => {
        const entry = records[keyOf(level, version)];
        const state = entry?.status;
        const title = "Versión " + version;
        const card = element("article", "", "exam-version-card");
        const tags = element("div", "", "exam-version-tags");
        tags.append(iconLabel("certamen-prep", full ? "Práctica abreviada" : mode), element("span", title));
        const status = state === "practiced" || (state === "passed" && usedListeningTranscript(entry))
          ? "Practicada con transcripción"
          : ({ passed: "Completada", active: "En curso", expired: "Tiempo agotado", submitted: "Entregada" }[state]
            || "Disponible · Sin iniciar");
        const action = state === "active" ? "Continuar" : state ? "Abrir" : "Iniciar";
        card.append(tags, element("h3", title),
          element("p", full ? "Todas las destrezas · Práctica abreviada" : "Práctica de " + mode),
          element("span", status, "exam-version-status"),
          button(action + " " + title, () => openExam(level, version, i)));
        return card;
      }));
    }
    levelSelect.addEventListener("change", () => {
      selectedLevel = levelSelect.value;
      refreshVersions();
    });
    levelLabel.append(levelSelect);
    header.append(levelLabel, meter);
    const extendedSlot = element("div");
    const refreshVersions = () => {
      updateVersions();
      const lvl = levelSelect.value;
      const fullSpec = window.ReadBookFullExams?.[lvl];
      const extSpec = window.ReadBookExtendedReading?.[lvl]?.[0];
      const cards = [];
      if (fullSpec && mode !== "Use of English") {
        const fullKey = keyOf(lvl, "Full");
        const fullState = records[fullKey]?.status;
        const fullAction = fullState === "active" ? "Continuar" : fullState ? "Abrir" : "Iniciar";
        const fullStatus = ({ passed: "Completada", active: "En curso", expired: "Tiempo agotado", submitted: "Entregada" }[fullState] || "Disponible · Sin iniciar");
        const fullCard = element("article", "", "exam-extended-card");
        const info = element("div");
        info.append(
          element("span", `Simulacro completo · ${lvl} · ${fullStatus}`, "exam-extended-badge"),
          element("h3", fullSpec.title),
          element("p", "Formato completo según especificaciones: 32 ítems Reading & Writing, 25 ítems Listening y 2 partes Speaking.")
        );
        fullCard.append(info, button(`${fullAction} Simulacro Completo`, () => openExam(lvl, "Full", 0, fullRevision), "exam-primary"));
        cards.push(fullCard);
      }
      if ((mode === "Reading" || mode === "Use of English") && extSpec) {
        const extKey = keyOf(lvl, "Ext");
        const extState = records[extKey]?.status;
        const extAction = extState === "active" ? "Continuar" : extState ? "Abrir" : "Iniciar";
        const extStatus = ({ passed: "Completada", active: "En curso", expired: "Tiempo agotado", submitted: "Entregada" }[extState] || "Disponible · Sin iniciar");
        const extCard = element("article", "", "exam-extended-card");
        const info = element("div");
        info.append(
          element("span", `Simulacro extendido · ${lvl} · ${extStatus}`, "exam-extended-badge"),
          element("h3", extSpec.title),
          element("p", "7 partes completas (Cloze, Formación, Transformación, Lectura, Párrafos extraídos y Emparejamiento). Puntaje orientativo.")
        );
        extCard.append(info, button(`${extAction} Versión Extendida`, () => openExam(lvl, "Ext", 0, extendedRevision), "exam-primary"));
        cards.push(extCard);
      }
      extendedSlot.replaceChildren(...cards);
    };
    picker.append(pickerTitle, header, links, extendedSlot);
    refreshVersions();
    app.replaceChildren(hero, modes, picker);
    if (hadContent) title.focus();
  }

  function buildExtendedReadingItems(extSpec) {
    const items = [];
    const p1 = extSpec.part1;
    const p1Group = { groupId: "ext-p1", title: p1.title, instruction: p1.instruction, passageTitle: p1.passageTitle, passage: p1.passage };
    for (const it of p1.items) {
      items.push({
        section: "Use of English",
        title: p1.title,
        partLabel: p1.title,
        gapNum: it.num,
        passageGroup: p1Group,
        prompt: `Hueco [${it.num}]`,
        options: it.options,
        expected: [it.options[it.correct]],
        points: 1,
      });
    }
    const p2 = extSpec.part2;
    const p2Group = { groupId: "ext-p2", title: p2.title, instruction: p2.instruction, passageTitle: p2.passageTitle, passage: p2.passage };
    for (const it of p2.items) {
      items.push({
        section: "Use of English",
        title: p2.title,
        partLabel: p2.title,
        gapNum: it.num,
        passageGroup: p2Group,
        prompt: `Hueco [${it.num}]`,
        expected: it.expected,
        points: 1,
      });
    }
    const p3 = extSpec.part3;
    const p3Group = { groupId: "ext-p3", title: p3.title, instruction: p3.instruction, passageTitle: p3.passageTitle, passage: p3.passage };
    for (const it of p3.items) {
      items.push({
        section: "Use of English",
        title: p3.title,
        partLabel: p3.title,
        gapNum: it.num,
        passageGroup: p3Group,
        prompt: `Hueco [${it.num}]`,
        keyword: it.keyword,
        expected: it.expected,
        points: 1,
      });
    }
    const p4 = extSpec.part4;
    p4.items.forEach((it, idx) => {
      items.push({
        section: "Use of English",
        title: `${p4.title} · Ítem ${idx + 1}`,
        partLabel: p4.title,
        text: it.before,
        keyword: it.keyword,
        after: it.after,
        expected: it.expected,
        partialExpected: it.partialExpected,
        range: it.range,
        points: 2,
      });
    });
    const p5 = extSpec.part5;
    const p5Paper = { title: p5.passageTitle, passage: p5.passage, questions: p5.questions };
    for (const [q, opts, corr] of p5.questions) {
      items.push({
        section: "Reading",
        title: p5.title,
        readingPart5: p5Paper,
        prompt: q,
        options: opts,
        expected: [opts[corr]],
        points: 2,
      });
    }
    const p6 = extSpec.part6;
    const g6Group = { groupId: "ext-p6", title: p6.title, instruction: p6.instruction, passageTitle: p6.passageTitle, passage: p6.passage, pool: p6.pool };
    for (const it of p6.items) {
      items.push({
        section: "Reading",
        title: p6.title,
        partLabel: p6.title,
        gapNum: it.num,
        gappedGroup: g6Group,
        prompt: `Hueco [${it.num}]`,
        poolLabels: p6.pool.map(x => x.label),
        expected: [it.expected],
        points: 2,
      });
    }
    const p7 = extSpec.part7;
    const m7Group = { groupId: "ext-p7", title: p7.title, instruction: p7.instruction, passageTitle: p7.passageTitle, texts: p7.texts };
    for (const it of p7.items) {
      items.push({
        section: "Reading",
        title: p7.title,
        matchingGroup: m7Group,
        prompt: it.prompt,
        matchLabels: p7.texts.map(x => x.label),
        expected: [it.expected],
        points: 1,
      });
    }
    return items;
  }

  function buildFullExamItems(fullSpec, currentMode) {
    const items = [];
    const rw = fullSpec.readingAndWriting;
    if (rw) {
      if (rw.part1) {
        rw.part1.items.forEach((it, idx) => {
          items.push({
            section: "Reading",
            title: `${rw.part1.title} · Ítem ${idx + 1}`,
            partLabel: rw.part1.title,
            notice: it.notice,
            prompt: it.prompt,
            options: it.options,
            expected: [it.options[it.correct]],
            points: 1,
          });
        });
      }
      if (rw.part2) {
        const m2Group = { groupId: "full-rw-p2", title: rw.part2.title, instruction: rw.part2.instruction, passageTitle: rw.part2.passageTitle, texts: rw.part2.texts };
        rw.part2.items.forEach(it => {
          items.push({
            section: "Reading",
            title: rw.part2.title,
            partLabel: rw.part2.title,
            matchingGroup: m2Group,
            prompt: it.prompt,
            matchLabels: rw.part2.texts.map(t => t.label),
            expected: [it.expected],
            points: 1,
          });
        });
      }
      if (rw.part3) {
        const p3Paper = { title: rw.part3.passageTitle, passage: rw.part3.passage, questions: rw.part3.questions };
        rw.part3.questions.forEach(([q, opts, corr]) => {
          items.push({
            section: "Reading",
            title: rw.part3.title,
            partLabel: rw.part3.title,
            readingPart5: p3Paper,
            prompt: q,
            options: opts,
            expected: [opts[corr]],
            points: 1,
          });
        });
      }
      if (rw.part4) {
        const p4Group = { groupId: "full-rw-p4", title: rw.part4.title, instruction: rw.part4.instruction, passageTitle: rw.part4.passageTitle, passage: rw.part4.passage };
        rw.part4.items.forEach(it => {
          items.push({
            section: "Reading",
            title: rw.part4.title,
            partLabel: rw.part4.title,
            gapNum: it.num,
            passageGroup: p4Group,
            prompt: `Hueco [${it.num}]`,
            options: it.options,
            expected: [it.options[it.correct]],
            points: 1,
          });
        });
      }
      if (rw.part5) {
        const p5Group = { groupId: "full-rw-p5", title: rw.part5.title, instruction: rw.part5.instruction, passageTitle: rw.part5.passageTitle, passage: rw.part5.passage };
        rw.part5.items.forEach(it => {
          items.push({
            section: "Reading",
            title: rw.part5.title,
            partLabel: rw.part5.title,
            gapNum: it.num,
            passageGroup: p5Group,
            prompt: `Hueco [${it.num}]`,
            expected: it.expected,
            points: 1,
          });
        });
      }
      if (rw.part6) {
        items.push({
          section: "Writing",
          title: rw.part6.title,
          text: rw.part6.prompt,
          open: true,
          taskIndex: 0,
        });
      }
      if (rw.part7) {
        items.push({
          section: "Writing",
          title: rw.part7.title,
          text: rw.part7.prompt,
          pictureStory: rw.part7.pictures,
          open: true,
          taskIndex: 1,
        });
      }
    }
    const lis = fullSpec.listening;
    if (lis) {
      const joinTurns = turns => turns.map(t => `${t.speaker}: ${t.text}`).join(" ");
      for (const pk of ["part1", "part4"]) {
        const part = lis[pk];
        if (!part) continue;
        part.items.forEach(it => {
          items.push({
            section: "Listening",
            title: part.title,
            partLabel: part.title,
            listeningTrackId: it.id,
            turns: it.turns,
            audio: joinTurns(it.turns),
            prompt: it.prompt,
            options: it.options,
            expected: [it.options[it.correct]],
            points: 1,
            evidence: it.evidence,
            typicalError: it.typicalError,
          });
        });
      }
      for (const pk of ["part2", "part3", "part5"]) {
        const part = lis[pk];
        if (!part) continue;
        const audioStr = joinTurns(part.turns);
        if (pk === "part5") {
          part.items.forEach(it => {
            items.push({
              section: "Listening",
              title: part.title,
              partLabel: part.title,
              listeningTrackId: part.id,
              listeningGroup: part.id,
              turns: part.turns,
              audio: audioStr,
              prompt: it.prompt,
              matchLabels: part.options.map(o => o.label),
              matchOptions: part.options,
              expected: [it.expected],
              points: 1,
              evidence: it.evidence,
              typicalError: it.typicalError,
            });
          });
        } else {
          part.questions.forEach(q => {
            items.push({
              section: "Listening",
              title: part.title,
              partLabel: part.title,
              listeningTrackId: part.id,
              listeningGroup: part.id,
              turns: part.turns,
              audio: audioStr,
              prompt: q.prompt,
              ...(q.type === "mc"
                ? { options: q.options, expected: [q.options[q.correct]] }
                : { expected: q.expected }),
              points: 1,
              evidence: q.evidence,
              typicalError: q.typicalError,
            });
          });
        }
      }
    }
    const spk = fullSpec.speaking;
    if (spk?.parts) {
      spk.parts.forEach((pt, idx) => {
        items.push({
          section: "Speaking",
          title: pt.title,
          text: pt.text,
          open: true,
          taskIndex: idx,
        });
      });
    }
    return currentMode === "complete" ? items : items.filter(it => it.section === currentMode);
  }

  function questions(level, spec, versionIndex, revision) {
    if (revision === fullRevision && spec?.readingAndWriting) {
      return buildFullExamItems(spec, mode);
    }
    if (revision === extendedRevision && spec?.part1) {
      return buildExtendedReadingItems(spec);
    }
    const grammarSection = integratedGrammar(level) ? "Reading" : "Use of English";
    const [sentence, options, correct] = spec.grammar;
    const [cloze, gap] = spec.cloze;
    const [passage, prompt, choices, right] = spec.read;
    const reading = { section: "Reading", title: "Comprensión de lectura", text: passage, prompt,
      options: choices, expected: [choices[right]] };
    const items = [
      { section: grammarSection, title: `Parte ${level === "B1" ? 5 : 1} · Opción múltiple`, text: sentence, options, expected: [options[correct]] },
      { section: grammarSection, title: `Parte ${level === "B1" ? 6 : 2} · Completar sin opciones`, text: cloze, expected: gap.split("|") },
    ];
    if (spec.formation) {
      const [text, keyword, answer] = spec.formation;
      items.push({ section: grammarSection, title: "Parte 3 · Formación de palabras", text, keyword, expected: [answer] });
    }
    if (spec.transform) {
      const [before, keyword, after, expected] = spec.transform;
      const range = { B2: [2, 5], C1: [3, 6], C2: [3, 8] }[level];
      items.push({ section: grammarSection, title: "Parte 4 · Transformación", text: before, keyword, after, expected, range });
    }
    if (integratedGrammar(level)) items.unshift(reading);
    else if (revision >= 1) {
      const papers = (revision === 1 || revision === archivedPartFiveRevision) && archive
        ? archive.partFive : window.ReadBookPartFive;
      const paper = papers[level][versionIndex];
      items.push(...paper.questions.map(([question, options, correct]) => ({
        section: "Reading", title: "Parte 5 · Comprensión de lectura", readingPart5: paper,
        prompt: question, options, expected: [options[correct]],
      })));
    } else items.push(reading);
    const listenSpec = revision === currentRevision ? window.ReadBookExamListening?.[level]?.[versionIndex] : null;
    if (listenSpec) {
      const joinTurns = turns => turns.map(t => `${t.speaker}: ${t.text}`).join(" ");
      listenSpec.extracts.forEach((exItem, ei) => {
        items.push({
          section: "Listening",
          title: `Parte 1 · ${exItem.title || `Extracto ${ei + 1}`}`,
          listeningTrackId: exItem.id,
          turns: exItem.turns,
          audio: joinTurns(exItem.turns),
          prompt: exItem.prompt,
          options: exItem.options,
          expected: [exItem.options[exItem.correct]],
          evidence: exItem.evidence,
          typicalError: exItem.typicalError,
        });
      });
      for (const partKey of ["monologue", "dialogue", "interview"]) {
        const part = listenSpec[partKey];
        if (!part) continue;
        const audioStr = joinTurns(part.turns);
        part.questions.forEach(q => {
          items.push({
            section: "Listening",
            title: part.title,
            listeningTrackId: part.id,
            listeningGroup: part.id,
            turns: part.turns,
            audio: audioStr,
            prompt: q.prompt,
            ...(q.type === "mc"
              ? { options: q.options, expected: [q.options[q.correct]] }
              : { expected: q.expected }),
            evidence: q.evidence,
            typicalError: q.typicalError,
          });
        });
      }
      if (listenSpec.dualMatching) {
        const dm = listenSpec.dualMatching;
        const dmAudio = joinTurns(dm.turns);
        const dmGroup = {
          groupId: dm.id || "dual-matching",
          title: dm.title,
          instruction: dm.instruction,
          task1: dm.task1,
          task2: dm.task2,
          speakers: dm.speakers,
        };
        for (const taskKey of ["task1", "task2"]) {
          const task = dm[taskKey];
          task.items.forEach((it, si) => {
            items.push({
              section: "Listening",
              title: dm.title,
              partLabel: `${dm.title} · ${task.title}`,
              listeningTrackId: dm.id || "dual-matching",
              dualMatchingGroup: dmGroup,
              taskKey,
              speakerIndex: si,
              turns: dm.turns,
              audio: dmAudio,
              prompt: `${dm.speakers[si]?.label || `Hablante ${si + 1}`} · ${task.title}`,
              matchLabels: task.options.map(o => o.label),
              matchOptions: task.options,
              expected: [it.expected],
              points: 1,
              evidence: it.evidence,
              typicalError: it.typicalError,
            });
          });
        }
      }
    } else {
      const [audio, question, answers, answerIndex, detail, detailAnswers] = spec.listen;
      items.push(
        { section: "Listening", title: "Intención e idea principal", listeningTrackId: "legacy", listeningGroup: "legacy", audio, prompt: question, options: answers, expected: [answers[answerIndex]] },
        { section: "Listening", title: "Completar un dato", listeningTrackId: "legacy", listeningGroup: "legacy", audio, prompt: detail, expected: detailAnswers },
      );
    }
    spec.write.forEach((text, i) => items.push({ section: "Writing", title: "Tarea escrita " + (i + 1), text, open: true, taskIndex: i }));
    spec.speak.forEach((text, i) => items.push({ section: "Speaking", title: "Consigna oral " + (i + 1), text, open: true, taskIndex: i }));
    return items;
  }

  function selectItems(level, spec, versionIndex, revision) {
    const items = questions(level, spec, versionIndex, revision);
    if (revision === extendedRevision || revision === fullRevision) return items;
    return mode === "complete" ? items : items.filter(item => item.section === mode);
  }

  function openExam(level, version, i, chosenRevision) {
    stop();
    const key = keyOf(level, version);
    const previous = records[key];
    let revision = chosenRevision ?? previous?.contentRevision ?? 0;
    const oldSpec = archive?.bank[level][i] || bank[level][i];
    if (version === "Full") {
      revision = fullRevision;
    } else if (version === "Ext") {
      revision = extendedRevision;
    } else if (!previous || (revision === 1 && previous.trackPlays)) {
      revision = currentRevision;
    } else if (chosenRevision === undefined && revision === 1 && Array.isArray(previous.answers)) {
      // The rebalanced bank reused revision 1 before multiparte Listening was released.
      // A saved choice that belongs only to the rebalanced options identifies that short form.
      const candidates = [
        [1, selectItems(level, oldSpec, i, 1), "Banco original · audio breve"],
        [revisedShortRevision, selectItems(level, bank[level][i], i, revisedShortRevision), "Banco revisado · audio breve"],
        [currentRevision, selectItems(level, bank[level][i], i, currentRevision), "Banco revisado · audio en varias partes"],
      ];
      const matches = items => items.filter((item, position) =>
        item.options?.includes(previous.answers[position])).length;
      const relevant = previous.answers.flatMap((answer, position) => answer?.trim() ? [position] : []);
      const complete = candidates.filter(([, items]) => relevant.every(position => position < items.length));
      const eligible = complete.length ? complete : candidates;
      const best = Math.max(...eligible.map(([, items]) => matches(items)));
      const plausible = eligible.filter(([, items]) => matches(items) === best);
      const questionAt = (items, position) => {
        const item = items[position];
        return JSON.stringify([item?.section, item?.prompt, item?.text, item?.audio]);
      };
      revision = plausible[0][0];
      if (plausible.length > 1 && relevant.some(position =>
        new Set(plausible.map(([, items]) => questionAt(items, position))).size > 1)) {
        const title = heading(`${level} · Versión ${version}`);
        const choose = value => openExam(level, version, i, value === 1 ? archivedPartFiveRevision : value);
        app.replaceChildren(title, element("p", "Este respaldo usó un número de revisión compartido. Elige el formato que recuerdas para recuperar las preguntas correctas."),
          ...plausible.map(([value, , label]) => button(label, () => choose(value))),
          button("Volver al catálogo", catalog));
        title.focus();
        return;
      }
    }
    const spec = version === "Full"
      ? window.ReadBookFullExams?.[level]
      : version === "Ext"
        ? window.ReadBookExtendedReading?.[level]?.[i]
        : (revision < currentRevision || revision === archivedPartFiveRevision ? oldSpec : bank[level][i]);
    selection = { level, version, key, spec, revision, versionIndex: i,
      items: selectItems(level, spec, i, revision) };
    index = 0;
    if (!attempt()?.status || !Array.isArray(attempt().answers)) return introduction();
    index = Math.max(0, Math.min(attempt().index || 0, selection.items.length - 1));
    if (chosenRevision !== undefined && !save()) {
      const notice = element("p", "La revisión elegida está disponible durante esta sesión. El navegador no pudo guardarla.");
      notice.setAttribute("role", "status");
      if (attempt().status === "active") render();
      else review();
      app.prepend(notice);
      return;
    }
    return attempt().status === "active" ? render() : review();
  }

  function introduction() {
    stop();
    const { level, version } = selection;
    const isExt = version === "Ext";
    const isFull = version === "Full";
    const title = heading(`${level} · ${isFull ? "Simulacro Completo" : isExt ? "Versión Extendida" : "Versión " + version}`);
    const duration = element("select");
    duration.id = "exam-duration";
    const label = element("label", "Tiempo ");
    label.htmlFor = duration.id;
    const defaultMins = paperMinutes(level, mode, isExt, selection.spec);
    const timeChoices = Array.from(new Set(isExt ? [0, 45, defaultMins] : [0, 10, 20, defaultMins])).sort((a, b) => a - b);
    for (const minutes of timeChoices) {
      const option = element("option", minutes ? `${minutes} min` : "Sin límite");
      option.value = String(minutes);
      duration.append(option);
    }
    duration.value = String(mode === "complete" || isExt ? defaultMins : 0);
    const start = button("Empezar certamen", () => {
      const previous = attempt();
      const rev = isFull ? fullRevision : isExt ? extendedRevision : currentRevision;
      records[selection.key] = {
        status: "active", answers: [], plays: 0, index: 0, contentRevision: rev, schemaVersion: 2,
        attempts: (previous?.attempts || 0) + 1,
        deadline: Number(duration.value) ? Date.now() + Number(duration.value) * 60000 : null,
      };
      selection.revision = rev;
      selection.spec = isFull ? window.ReadBookFullExams?.[level] : isExt ? window.ReadBookExtendedReading?.[level]?.[selection.versionIndex] : bank[level][selection.versionIndex];
      selection.items = selectItems(level, selection.spec, selection.versionIndex, rev);
      index = 0;
      save();
      render();
    }, "exam-primary");
    app.replaceChildren(title, element("p", selection.spec.title),
      element("p", isFull
        ? "Simulacro completo alineado a especificaciones oficiales (formato íntegro por destreza). El reloj sigue corriendo al salir."
        : isExt
          ? "Simulacro extendido de Reading & Use of English (52 ítems · 70 puntos orientativos). El reloj sigue corriendo al salir."
          : mode === "complete"
            ? "Todas las destrezas son obligatorias en esta práctica abreviada. El reloj sigue corriendo al salir."
            : `Práctica abreviada de ${mode}. Puedes elegir el tiempo o trabajar a tu ritmo. El avance se guarda por separado.`),
      element("p", `Tiempo de referencia según especificaciones (${level}): ${defaultMins} min · Máximo ${maxAudioPlays(level)} reproducciones de audio.`),
      element("p", "Material 100 % original alineado al MCER, sin afiliación ni equivalencia de puntaje oficial."),
      label, duration, button("Volver al catálogo", catalog), start);
    title.focus();
  }

  function move(next) {
    index = next;
    attempt().index = index;
    save();
    render();
  }

  function statusNotice() {
    const notice = element("p");
    notice.setAttribute("role", "status");
    return notice;
  }

  function optionsFor(question, index, state, remember) {
    return question.options.map((option, i) => {
      const label = element("label", "", "exam-option");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "exam-answer-" + index;
      radio.value = option;
      radio.checked = state.answers[index] === option;
      radio.addEventListener("change", () => remember(option, index));
      const optionText = element("span", String.fromCharCode(65 + i) + " · " + option);
      optionText.lang = "en";
      label.append(radio, optionText);
      return label;
    });
  }


  const CRITERIA = ["Contenido", "Logro comunicativo", "Organización", "Lenguaje"];
  const STOP_WORDS = new Set(["about","after","again","against","already","also","although","among","another","around","because","before","being","between","both","could","during","each","either","every","first","found","from","have","having","however","into","just","many","might","more","most","much","must","neither","never","only","other","others","over","should","since","some","still","such","than","that","their","them","then","there","these","they","this","those","though","through","under","until","very","were","what","when","where","whether","which","while","with","within","without","would","your"]);

  function rubricData() {
    return window.ReadBookExamRubrics || { levels: {}, writing: {}, speaking: {} };
  }

  function taskMeta(level, versionIndex, item) {
    const r = rubricData();
    const key = `${level}-${versionIndex}-${item.taskIndex}`;
    if (item.section === "Writing") return r.writing?.[key] || r.writing?.[level]?.[key] || null;
    if (item.section === "Speaking") return r.speaking?.[key] || r.speaking?.[level]?.[key] || null;
    return null;
  }

  function analyzeWriting(text, meta) {
    const words = (text || "").trim().match(/[a-zA-Z'’-]+/g) || [];
    const wordCount = words.length;
    const sents = (text || "").split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
    const sentLengths = sents.map(s => (s.match(/[a-zA-Z'’-]+/g) || []).length).filter(Boolean);
    const avgSent = sentLengths.length ? (sentLengths.reduce((a, b) => a + b, 0) / sentLengths.length) : 0;
    const minSent = sentLengths.length ? Math.min(...sentLengths) : 0;
    const maxSent = sentLengths.length ? Math.max(...sentLengths) : 0;
    const freq = new Map();
    for (const raw of words) {
      const w = raw.toLowerCase().replace(/^'+|'+$/g, "");
      if (w.length >= 4 && !STOP_WORDS.has(w)) freq.set(w, (freq.get(w) || 0) + 1);
    }
    const repeated = [...freq.entries()].filter(([, n]) => n >= 4).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const low = (text || "").toLowerCase();
    const covered = meta?.pointKeywords
      ? meta.pointKeywords.filter(group => group.some(kw => low.includes(kw.toLowerCase()))).length
      : 0;
    const totalPoints = meta?.pointKeywords?.length || 0;
    let rangeMsg = `${wordCount} palabras`;
    if (meta?.wordRange) {
      const [minW, maxW] = meta.wordRange;
      if (wordCount < minW) rangeMsg = `${wordCount} palabras (faltan ${minW - wordCount} para el rango ${minW}–${maxW})`;
      else if (wordCount > maxW) rangeMsg = `${wordCount} palabras (excede en ${wordCount - maxW} el rango ${minW}–${maxW})`;
      else rangeMsg = `${wordCount} palabras (dentro del rango ${minW}–${maxW})`;
    }
    return { wordCount, rangeMsg, covered, totalPoints, repeated, avgSent, minSent, maxSent };
  }

  function analyzeSpeaking(text, meta) {
    const words = (text || "").trim().match(/[a-zA-Z'’-]+/g) || [];
    const wordCount = words.length;
    const estSeconds = Math.round(wordCount / 2); // ~120 palabras/minuto
    const low = (text || "").toLowerCase();
    const kws = meta?.contentKeywords || [];
    const matched = kws.filter(kw => low.includes(kw.toLowerCase()));
    const missing = kws.filter(kw => !low.includes(kw.toLowerCase()));
    return { wordCount, estSeconds, matched, missing, totalKw: kws.length };
  }

  function render() {
    stop();
    const state = attempt();
    if (state.deadline !== null && state.deadline <= Date.now()) return expire();
    const { level, version, spec, items } = selection;
    const item = items[index];
    const paper = item.readingPart5;
    const lGroup = item.listeningGroup;
    const pGroup = item.passageGroup;
    const gGroup = item.gappedGroup;
    const mGroup = item.matchingGroup;
    const dGroup = item.dualMatchingGroup;
    const groupKey = paper ? "readingPart5" : lGroup ? "listeningGroup" : pGroup ? "passageGroup" : gGroup ? "gappedGroup" : mGroup ? "matchingGroup" : dGroup ? "dualMatchingGroup" : null;
    const groupObj = item[groupKey];
    const first = groupKey ? items.findIndex(q => q[groupKey] === groupObj) : index;
    const last = groupKey ? items.reduce((acc, q, qi) => (q[groupKey] === groupObj ? qi : acc), first) : index;
    const title = heading(`${level} · ${version === "Full" ? "Simulacro Completo" : version === "Ext" ? "Versión Extendida" : "Versión " + version}`);
    const timer = element("time", "", "exam-clock");
    timer.setAttribute("aria-label", "Tiempo restante");
    const header = element("div", "", "exam-bar");
    header.append(button("Volver al catálogo", catalog), title, timer);
    const progress = element("progress");
    progress.max = items.length;
    progress.value = index + 1;
    progress.setAttribute("aria-label", "Pregunta " + (index + 1) + " de " + items.length);
    const location = element("p", groupKey && last > first ? `Preguntas ${first + 1}–${last + 1} de ${items.length}` : `Pregunta ${index + 1} de ${items.length}`);
    const tabbar = element("nav", "", "exam-sections");
    tabbar.setAttribute("aria-label", "Secciones del certamen");
    for (const section of new Set(items.map(q => q.section))) {
      const link = button(section, () => move(items.findIndex(q => q.section === section)));
      if (section === item.section) link.setAttribute("aria-current", "true");
      tabbar.append(link);
    }

    const columns = element("div", "", "exam-columns");
    const prompt = element("section", "", "exam-card exam-prompt");
    prompt.append(element("h2", item.title));
    if (paper) {
      const passage = element("div", "", "exam-reading-passage");
      passage.lang = "en";
      passage.append(element("h3", paper.title), ...paper.passage.map(text => element("p", text)));
      prompt.append(passage);
    }
    if (pGroup) {
      if (pGroup.instruction) prompt.append(element("p", pGroup.instruction));
      const passage = element("div", "", "exam-reading-passage exam-passage-group");
      passage.lang = "en";
      passage.append(element("h3", pGroup.passageTitle));
      for (const para of pGroup.passage) {
        const pEl = element("p");
        const parts = para.split(/(\[\d+\]\s*___)/g);
        for (const part of parts) {
          if (/^\[\d+\]\s*___$/.test(part)) {
            const gapNum = part.match(/\[(\d+)\]/)?.[1];
            const badge = element("span", part, "exam-gap-badge");
            if (gapNum) badge.setAttribute("data-gap-badge", gapNum);
            pEl.append(badge);
          } else if (part) pEl.append(part);
        }
        passage.append(pEl);
      }
      prompt.append(passage);
    }
    if (gGroup) {
      if (gGroup.instruction) prompt.append(element("p", gGroup.instruction));
      const passage = element("div", "", "exam-reading-passage");
      passage.lang = "en";
      passage.append(element("h3", gGroup.passageTitle));
      for (const para of gGroup.passage) {
        if (/^\[\d+\]\s*___$/.test(para.trim())) {
          const gapP = element("p");
          const gapNum = para.trim().match(/\[(\d+)\]/)?.[1];
          const badge = element("span", para.trim(), "exam-gap-badge");
          if (gapNum) badge.setAttribute("data-gap-badge", gapNum);
          gapP.append(badge);
          passage.append(gapP);
        } else {
          passage.append(element("p", para));
        }
      }
      const poolBox = element("div", "", "exam-gapped-pool");
      poolBox.lang = "en";
      for (const entry of gGroup.pool) {
        const card = element("div", "", "exam-pool-item");
        const status = element("span", "Disponible", "exam-pool-status");
        status.setAttribute("data-pool-status", entry.label);
        card.append(element("strong", `Párrafo ${entry.label}`), status, element("p", entry.text));
        poolBox.append(card);
      }
      prompt.append(passage, poolBox);
    }
    if (mGroup) {
      if (mGroup.instruction) prompt.append(element("p", mGroup.instruction));
      const box = element("div", "", "exam-matching-texts");
      box.lang = "en";
      box.append(element("h3", mGroup.passageTitle));
      for (const tx of mGroup.texts) {
        const card = element("div", "", "exam-match-card");
        card.append(element("strong", `${tx.label} · ${tx.heading}`), element("p", tx.body));
        box.append(card);
      }
      prompt.append(box);
    }
    if (dGroup) {
      if (dGroup.instruction) prompt.append(element("p", dGroup.instruction));
      const tasksGrid = element("div", "", "exam-dual-tasks");
      tasksGrid.lang = "en";
      for (const [taskLabel, taskObj] of [["Tarea 1", dGroup.task1], ["Tarea 2", dGroup.task2]]) {
        if (!taskObj) continue;
        const card = element("div", "", "exam-match-card");
        card.append(element("strong", `${taskLabel} · ${taskObj.title}`));
        const list = element("ul", "", "exam-dual-options");
        for (const opt of taskObj.options) {
          const li = element("li");
          li.append(element("strong", `${opt.label} `), opt.text);
          list.append(li);
        }
        card.append(list);
        tasksGrid.append(card);
      }
      prompt.append(tasksGrid);
    }
    if (item.notice) {
      const nBox = element("pre", item.notice, "exam-short-notice");
      nBox.lang = "en";
      prompt.append(nBox);
    }
    if (Array.isArray(item.pictureStory)) {
      const strip = element("div", "", "exam-picture-story");
      for (const pic of item.pictureStory) {
        const fig = element("figure", "", "exam-story-panel");
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 160 110");
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", `Imagen ${pic.label}: ${pic.caption}`);
        const bg = document.createElementNS(svg.namespaceURI, "rect");
        bg.setAttribute("x", "2"); bg.setAttribute("y", "2"); bg.setAttribute("width", "156"); bg.setAttribute("height", "106");
        bg.setAttribute("rx", "8"); bg.setAttribute("fill", "none"); bg.setAttribute("stroke", "currentColor");
        const badge = document.createElementNS(svg.namespaceURI, "circle");
        badge.setAttribute("cx", "22"); badge.setAttribute("cy", "22"); badge.setAttribute("r", "12");
        badge.setAttribute("fill", "none"); badge.setAttribute("stroke", "currentColor");
        const num = document.createElementNS(svg.namespaceURI, "text");
        num.setAttribute("x", "22"); num.setAttribute("y", "26"); num.setAttribute("text-anchor", "middle");
        num.setAttribute("font-size", "12"); num.setAttribute("fill", "currentColor");
        num.textContent = pic.label;
        const cap = document.createElementNS(svg.namespaceURI, "text");
        cap.setAttribute("x", "80"); cap.setAttribute("y", "66"); cap.setAttribute("text-anchor", "middle");
        cap.setAttribute("font-size", "11"); cap.setAttribute("fill", "currentColor");
        cap.textContent = pic.scene;
        svg.append(bg, badge, num, cap);
        const figCap = element("figcaption", `${pic.label}. ${pic.caption}`);
        figCap.lang = "en";
        fig.append(svg, figCap);
        strip.append(fig);
      }
      prompt.append(strip);
    }
    if (item.text) {
      const text = element("p", item.text);
      text.lang = "en";
      prompt.append(text);
    }
    if (item.keyword) prompt.append(element("strong", item.keyword));
    if (item.after) {
      const text = element("p", item.after);
      text.lang = "en";
      prompt.append(text);
    }
    if (item.range) prompt.append(element("p", `Usa de ${item.range[0]} a ${item.range[1]} palabras, incluida la palabra clave sin modificar.`));
    const notice = statusNotice();
    if (item.audio) {
      const trackId = item.listeningTrackId || "legacy";
      const allowedPlays = maxAudioPlays(level);
      const getTrackPlays = () => Math.min(
        trackId === "legacy" ? state.plays || 0 : state.trackPlays?.[trackId] || 0,
        allowedPlays
      );
      const levelRate = LEVEL_RATES[level] || 1;
      const trackQuestions = items.filter(q => (q.listeningTrackId || "legacy") === trackId && q.audio === item.audio);
      const audioGuide = element("ul");
      for (const question of trackQuestions) {
        const text = element("li", question.prompt);
        text.lang = "en";
        audioGuide.append(text);
      }
      prompt.append(
        element("p", `Ritmo del nivel (${level}): ${levelRate.toFixed(2)}× · Máximo ${allowedPlays} escuchas · Transcripción oculta hasta entregar.`),
        element("p", trackQuestions.length > 1 ? "Lee las preguntas antes de escuchar:" : "Lee la pregunta antes de escuchar:"),
        audioGuide
      );

      const audioEntry = window.ReadBookAudioManifest?.tracks?.[trackId]
        || window.ReadBookAudioManifest?.tracks?.[`${level.toLowerCase()}-${trackId}`]
        || null;
      const synthSupported = Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
      const audioSupported = Boolean(audioEntry || synthSupported);
      const voiceStatusEl = element("p", "", "exam-voice-status");
      if (audioEntry) {
        const acc = (audioEntry.accents || []).join(", ") || "en-GB";
        voiceStatusEl.textContent = `Audio real pregenerado (${acc}) · ${audioEntry.durationSec}s · Respaldo automático con síntesis de voz.`;
      } else if (synthSupported && item.turns && window.ReadBookVoices?.assignDialogueVoices) {
        const dialogue = window.ReadBookVoices.assignDialogueVoices(window.speechSynthesis.getVoices?.() || [], item.turns);
        voiceStatusEl.textContent = dialogue.summaryText;
      }

      const prepRow = element("div", "", "exam-prep-row");
      const contingencyBox = element("div", "", "exam-contingency-box");
      contingencyBox.hidden = audioSupported && !state.listeningContingency;

      const renderContingency = () => {
        contingencyBox.hidden = false;
        if (state.listeningContingency) {
          const badge = element("span", "Práctica de lectura (contingencia sin síntesis de voz — no cuenta como comprensión auditiva)", "exam-contingency-badge");
          const list = element("ol", "", "exam-transcript-list");
          const rows = item.turns || [{ speaker: "Audio", accent: "en-GB", text: item.audio }];
          for (const tr of rows) {
            const li = element("li");
            const p = element("span", `${tr.speaker}: ${tr.text}`);
            p.lang = "en";
            li.append(p);
            list.append(li);
          }
          contingencyBox.replaceChildren(badge, list);
        } else {
          const msg = element("p", "La síntesis de voz no está disponible o falló en este navegador. Si no tienes audio pregrabado, puedes activar el modo de lectura (etiquetado como práctica de lectura, no comprensión auditiva).");
          const actBtn = button("Activar modo lectura (contingencia)", () => {
            state.listeningContingency = true;
            save();
            renderContingency();
          });
          contingencyBox.replaceChildren(msg, actBtn);
        }
      };

      function consumePlay() {
        const consumed = getTrackPlays() + 1;
        if (trackId !== "legacy") (state.trackPlays ??= {})[trackId] = consumed;
        state.plays = Math.max(state.plays || 0, consumed);
        save();
        playbackLabel();
      }

      function speakWithSynth(onFail, shouldConsume = true) {
        const handle = item.turns && window.ReadBookVoices?.speakTurns
          ? window.ReadBookVoices.speakTurns(item.turns, { rate: levelRate, onError: onFail })
          : window.ReadBookVoices?.speakText(item.audio, { accent: "en-GB", rate: levelRate, onError: onFail });
        if (handle) {
          if (shouldConsume) consumePlay();
          return true;
        }
        return false;
      }

      let pendingAudio = false;

      function triggerPlayback() {
        clearInterval(prepClock);
        prepClock = null;
        if (pendingAudio || getTrackPlays() >= allowedPlays) return;
        const onFail = () => {
          notice.textContent = "El navegador no pudo reproducir el audio.";
          renderContingency();
        };
        if (audioEntry && typeof Audio === "function") {
          const previous = activeAudioEl;
          activeAudioEl = null;
          if (previous) { try { previous.pause(); } catch {} }
          const el = new Audio(resolveAsset(audioEntry.src));
          el.playbackRate = levelRate;
          activeAudioEl = el;
          pendingAudio = true;
          playbackLabel();
          let playConsumed = false;
          const consumeOnce = () => {
            if (playConsumed) return;
            playConsumed = true;
            consumePlay();
          };
          const fallbackToSynth = () => {
            if (activeAudioEl !== el) return;
            activeAudioEl = null;
            pendingAudio = false;
            if (speakWithSynth(onFail, false)) consumeOnce();
            else onFail();
            playbackLabel();
          };
          el.addEventListener("error", fallbackToSynth, { once: true });
          const started = () => {
            if (activeAudioEl !== el) return;
            pendingAudio = false;
            consumeOnce();
          };
          try {
            const playback = el.play();
            if (playback && typeof playback.then === "function") playback.then(started, fallbackToSynth);
            else started();
          } catch {
            fallbackToSynth();
          }
          return;
        }
        if (!speakWithSynth(onFail)) onFail();
      }

      const start = button("Escuchar audio", triggerPlayback);
      start.dataset.examPlay = "";
      const prepBtn = button("Pausa de lectura previa (15 s)", () => {
        if (prepClock) {
          clearInterval(prepClock);
          prepClock = null;
          prepBtn.textContent = "Pausa de lectura previa (15 s)";
          return;
        }
        let rem = 15;
        prepBtn.textContent = `Leyendo preguntas: ${rem} s (pulsa para cancelar)`;
        prepClock = setInterval(() => {
          rem -= 1;
          if (rem <= 0) {
            prepBtn.textContent = "Pausa de lectura previa (15 s)";
            triggerPlayback();
          } else {
            prepBtn.textContent = `Leyendo preguntas: ${rem} s (pulsa para cancelar)`;
          }
        }, 1000);
      });

      function playbackLabel() {
        const count = getTrackPlays();
        start.disabled = pendingAudio || !audioSupported || count >= allowedPlays;
        prepBtn.disabled = pendingAudio || !audioSupported || count >= allowedPlays;
        start.textContent = ["Escuchar audio · 2 disponibles", "Escuchar audio · 1 disponible", "Dos escuchas utilizadas"][count];
      }
      playbackLabel();
      prepRow.append(start, prepBtn);
      prompt.append(prepRow);
      if (voiceStatusEl.textContent) prompt.append(voiceStatusEl);
      if (!audioSupported || state.listeningContingency) renderContingency();
      prompt.append(contingencyBox);
    }
    if (item.section === "Speaking") {
      prompt.append(button("Escuchar consigna", () => window.ReadBookVoices?.speakText(item.text, { accent: "en-GB" })));
      const spMeta = taskMeta(level, selection.versionIndex, item);
      const lvlRub = rubricData().levels?.[level];
      if (spMeta || lvlRub) {
        const guide = element("div", "", "exam-guide-box");
        if (spMeta) guide.append(element("p", `Pauta de tiempo: ${spMeta.turnLabel}`));
        if (lvlRub?.speakingPhrases?.length) {
          const det = element("details", "", "exam-details");
          const ul = element("ul");
          lvlRub.speakingPhrases.forEach(ph => ul.append(element("li", ph)));
          det.append(element("summary", `Frases funcionales útiles (${level})`), ul);
          guide.append(det);
        }
        prompt.append(guide);
      }
    }

    const form = element("section", "", "exam-card");
    const isMultiGroup = Boolean(paper || (lGroup && last > first) || pGroup || gGroup || mGroup || dGroup);
    const fieldTitle = element("h2", paper ? "Preguntas de comprensión" : (pGroup || gGroup || mGroup || dGroup) ? "Tus respuestas" : item.prompt || "Respuesta");
    if (!isMultiGroup && item.prompt) fieldTitle.lang = "en";
    form.append(fieldTitle);
    const answered = paper ? element("p") : null;
    function updateReadingCount() {
      if (!answered) return;
      const count = items.slice(first, last + 1).filter((_, offset) => state.answers[first + offset]?.trim()).length;
      answered.textContent = `${count} de ${paper.questions.length} respondidas`;
    }
    const remember = (value, position = index) => {
      state.answers[position] = value;
      updateReadingCount();
      if (!save()) notice.textContent = "El navegador no pudo guardar el borrador.";
    };
    if (isMultiGroup) {
      const groupCount = last - first + 1;
      const updateGroupCount = () => {
        if (!answered) return;
        const count = items.slice(first, last + 1).filter((_, offset) => state.answers[first + offset]?.trim()).length;
        answered.textContent = `${count} de ${groupCount} respondidas`;
      };
      const groupRemember = (value, position = index) => {
        state.answers[position] = value;
        updateGroupCount();
        if (!save()) notice.textContent = "El navegador no pudo guardar el borrador.";
      };
      const countEl = answered || element("p");
      const syncGroupIndicators = () => {
        if (pGroup || gGroup) {
          const gapBadges = prompt.querySelectorAll(".exam-gap-badge");
          for (const badge of gapBadges) {
            const gNum = badge.getAttribute("data-gap-badge");
            const pos = items.findIndex((q, qi) => qi >= first && qi <= last && (String(q.gapNum || "") === gNum || q.prompt === `Hueco [${gNum}]`));
            const ans = pos >= 0 ? state.answers[pos]?.trim() : "";
            badge.textContent = ans ? `[${gNum}] ${ans}` : `[${gNum}] ___`;
            badge.className = ans ? "exam-gap-badge is-filled" : "exam-gap-badge";
          }
        }
        if (gGroup) {
          const poolStatuses = prompt.querySelectorAll(".exam-pool-status");
          for (const stEl of poolStatuses) {
            const lbl = stEl.getAttribute("data-pool-status");
            const usedBy = [];
            for (let qi = first; qi <= last; qi++) {
              if ((state.answers[qi] || "").trim() === lbl) {
                usedBy.push(`[${items[qi].gapNum || (qi - first + 1)}]`);
              }
            }
            stEl.textContent = usedBy.length ? `Usado en ${usedBy.join(", ")}` : "Disponible";
            stEl.className = usedBy.length ? "exam-pool-status is-used" : "exam-pool-status";
          }
        }
      };
      const updateAll = () => {
        const count = items.slice(first, last + 1).filter((_, offset) => state.answers[first + offset]?.trim()).length;
        countEl.textContent = `${count} de ${groupCount} respondidas`;
        syncGroupIndicators();
      };
      updateAll();
      form.append(countEl);
      for (let i = first; i <= last; i++) {
        const question = items[i];
        const field = element("fieldset", "", "exam-reading-question");
        const legend = element("legend", `${i - first + 1}. ${question.prompt}`);
        legend.lang = "en";
        if (question.poolLabels || question.matchLabels) {
          const choices = question.poolLabels || question.matchLabels;
          const sel = document.createElement("select");
          sel.className = "exam-select";
          sel.setAttribute("aria-label", question.prompt);
          const emptyOpt = element("option", "Elegir opción");
          emptyOpt.value = "";
          sel.append(emptyOpt);
          for (const ch of choices) {
            const optObj = question.matchOptions?.find(o => o.label === ch);
            const opt = element("option", optObj ? `${ch} · ${optObj.text}` : ch);
            opt.value = ch;
            sel.append(opt);
          }
          sel.value = state.answers[i] || "";
          sel.addEventListener("change", () => {
            state.answers[i] = sel.value;
            updateAll();
            if (!save()) notice.textContent = "El navegador no pudo guardar el borrador.";
          });
          field.append(legend, sel);
        } else if (question.options) {
          field.append(legend, ...optionsFor(question, i, state, (val, pos) => {
            state.answers[pos] = val;
            updateAll();
            if (!save()) notice.textContent = "El navegador no pudo guardar el borrador.";
          }));
        } else {
          if (question.keyword) field.append(element("strong", question.keyword));
          const inp = document.createElement("input");
          inp.type = "text";
          inp.lang = "en";
          inp.autocomplete = "off";
          inp.setAttribute("aria-label", question.prompt);
          inp.value = state.answers[i] || "";
          inp.addEventListener("input", () => {
            state.answers[i] = inp.value;
            updateAll();
            if (!save()) notice.textContent = "El navegador no pudo guardar el borrador.";
          });
          field.append(legend, inp);
        }
        form.append(field);
      }
    } else if (item.options) {
      fieldTitle.id = "exam-question-heading";
      const group = element("div");
      group.setAttribute("role", "radiogroup");
      group.setAttribute("aria-labelledby", fieldTitle.id);
      group.append(...optionsFor(item, index, state, remember));
      form.append(group);
    } else {
      const input = document.createElement(item.open ? "textarea" : "input");
      if (item.open) input.rows = 7;
      else input.type = "text";
      input.lang = "en";
      input.autocomplete = "off";
      input.setAttribute("aria-label", item.section === "Speaking" ? "Transcripción o respuesta oral anotada" : "Respuesta en inglés");
      input.value = state.answers[index] || "";
      input.addEventListener("input", () => remember(input.value));
      form.append(input);
      if (item.section === "Writing") {
        const meta = taskMeta(level, selection.versionIndex, item);
        const words = element("p");
        const count = () => {
          const n = input.value.trim().split(/\s+/).filter(Boolean).length;
          words.textContent = meta?.wordRange ? `${n} palabras · rango objetivo ${meta.wordRange[0]}–${meta.wordRange[1]}` : `${n} palabras`;
        };
        input.addEventListener("input", count);
        count();
        form.append(words);
        if (meta) {
          const guide = element("div", "", "exam-guide-box");
          guide.append(element("p", `Registro esperado: ${meta.register}`));
          const ul = element("ul");
          meta.points.forEach(pt => ul.append(element("li", pt)));
          guide.append(element("p", "Puntos a cubrir:"), ul);
          prompt.append(guide);
        }
        const aiDetails = element("details", "", "exam-details");
        const aiSummary = element("summary", "Corrección orientativa con IA (sin claves de API)");
        const aiIntro = element("p", "Arma un prompt con tu consigna, borrador y rúbrica para pegarlo en un asistente externo. La nota resultante es orientativa.");
        const aiPromptArea = element("textarea", "", "exam-textarea");
        aiPromptArea.readOnly = true;
        aiPromptArea.rows = 5;
        const buildPromptText = () => {
          const crit = rubricData().levels?.[level]?.criteria || {};
          const critLines = Object.entries(crit).map(([k, v]) => `- ${k} (0–5): ${v?.["3"] || ""} | ${v?.["5"] || ""}`);
          return [
            `Evalúa este texto de nivel ${level} (${item.title}). Indica que la nota es orientativa.`,
            `Consigna: ${item.text || ""}`,
            ...(critLines.length ? ["Rúbrica (0–5):", ...critLines] : ["Rúbrica: Contenido, Logro comunicativo, Organización, Lenguaje (0–5)"]),
            `Texto del estudiante:
${input.value || "(Vacío)"}`
          ].join("\n\n");
        };
        aiPromptArea.value = buildPromptText();
        const aiStatus = element("p");
        const aiCopyBtn = button("Armar y copiar prompt para IA", async () => {
          aiPromptArea.value = buildPromptText();
          try {
            await navigator.clipboard.writeText(aiPromptArea.value);
            aiStatus.textContent = "Prompt copiado. Pégalo en tu asistente y trae la respuesta abajo.";
          } catch {
            aiPromptArea.select();
            aiStatus.textContent = "Prompt seleccionado: cópialo con Ctrl+C.";
          }
        });
        const aiPasteLabel = element("label", "Pega aquí la evaluación del asistente:");
        const aiPaste = element("textarea", "", "exam-textarea");
        aiPaste.rows = 4;
        aiPaste.value = state.aiFeedback?.[index] || "";
        aiPaste.addEventListener("input", () => {
          (state.aiFeedback ??= {})[index] = aiPaste.value;
          save();
        });
        aiDetails.append(aiSummary, aiIntro, aiCopyBtn, aiStatus, aiPromptArea, aiPasteLabel, aiPaste);
        form.append(aiDetails);
      }
      if (item.section === "Speaking") {
        form.append(element("p", "Tu navegador puede enviar el audio a su proveedor de reconocimiento."));
        const mic = button("Grabar respuesta", () => {
          if (recognizer) {
            recognizer.stop();
            return;
          }
          window.ReadBookVoices?.cancelAll();
          recognizer = window.ReadBookSpeechRec.createRecognizer({
            lang: "en-GB",
            onResult: ({ transcript }) => {
              input.value = [input.value.trim(), transcript].filter(Boolean).join(" ");
              remember(input.value);
            },
            onError: error => { notice.textContent = error?.message || "No se pudo transcribir."; },
            onEnd() {
              recognizer?.destroy();
              recognizer = null;
              mic.textContent = "Grabar respuesta";
            },
          });
          mic.textContent = "Detener grabación";
          recognizer.start();
        });
        mic.disabled = !window.ReadBookSpeechRec?.isSupported();
        if (mic.disabled) form.append(element("p", "Responde en voz alta y anota tu respuesta si el navegador no admite micrófono."));
        form.append(mic);
      }
    }
    columns.append(prompt, form);

    const actions = element("div", "", "exam-actions");
    const previous = button("Anterior", () => move(first - 1));
    const next = button("Siguiente", () => move(last + 1));
    previous.disabled = first === 0;
    next.disabled = last === items.length - 1;
    actions.append(previous, next, button("Entregar", () => {
      const missing = items.findIndex((_, i) => !state.answers[i]?.trim());
      if (missing !== -1) {
        move(missing);
        app.querySelector("[data-exam-notice]").textContent = "Completa todas las preguntas y tareas antes de entregar.";
        return;
      }
      state.status = "submitted";
      save();
      review();
    }, "exam-primary"));
    notice.dataset.examNotice = "";
    app.replaceChildren(header, progress, location, tabbar, columns, actions, notice);
    title.focus();
    if (state.deadline === null) {
      timer.textContent = "Sin límite";
      return;
    }
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
      timer.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
      if (!seconds) expire();
    };
    clock = setInterval(tick, 1000);
    tick();
  }

  function expire() {
    attempt().status = "expired";
    save();
    review();
  }

  function grade(item, value) {
    const normalized = normalize(value || "");
    if (!normalized) return false;
    if (item.range) {
      const words = normalized.split(" ");
      if (words.length < item.range[0] || words.length > item.range[1] || !words.includes(normalize(item.keyword))) return false;
    }
    return item.expected.some(answer => normalize(answer) === normalized);
  }

  function gradePoints(item, value) {
    const maxPoints = item.points || 1;
    const normalized = normalize(value || "");
    if (!normalized) return { points: 0, maxPoints, isFull: false, isPartial: false };
    if (grade(item, value)) return { points: maxPoints, maxPoints, isFull: true, isPartial: false };
    if (maxPoints === 2 && item.range && item.keyword) {
      if (Array.isArray(item.partialExpected) && item.partialExpected.some(p => normalize(p) === normalized)) {
        return { points: 1, maxPoints, isFull: false, isPartial: true };
      }
      const words = normalized.split(" ").filter(Boolean);
      const kw = normalize(item.keyword);
      if (words.includes(kw) && words.length >= Math.max(1, item.range[0] - 1) && words.length <= item.range[1] + 1) {
        const userSet = new Set(words);
        const bestOverlap = Math.max(0, ...item.expected.map(ans => {
          const ansWords = normalize(ans).split(" ").filter(Boolean);
          const shared = ansWords.filter(w => userSet.has(w)).length;
          return shared / Math.max(words.length, ansWords.length, 1);
        }));
        if (bestOverlap >= 0.5) {
          return { points: 1, maxPoints, isFull: false, isPartial: true };
        }
      }
    }
    return { points: 0, maxPoints, isFull: false, isPartial: false };
  }

  function review() {
    stop();
    const state = attempt();
    if (!state.selfEval || typeof state.selfEval !== "object") state.selfEval = {};
    const { level, version, items, spec, versionIndex } = selection;
    const title = heading(`Resultado · ${level} · ${version === "Full" ? "Simulacro Completo" : version === "Ext" ? "Versión Extendida" : "Versión " + version}`);
    const transcriptPractice = usedListeningTranscript(state);
    const countsAsObjective = item => !item.open && !(transcriptPractice && item.section === "Listening");
    const objective = items.filter(countsAsObjective).length;
    const itemResults = items.map((item, i) => countsAsObjective(item) ? gradePoints(item, state.answers[i]) : null);
    const hits = itemResults.reduce((total, r) => total + Number(Boolean(r?.isFull)), 0);
    const totalPts = itemResults.reduce((total, r) => total + (r ? r.maxPoints : 0), 0);
    const hitPts = itemResults.reduce((total, r) => total + (r ? r.points : 0), 0);
    const openItems = items.map((item, i) => ({ item, i })).filter(({ item }) => item.open);
    const skillStats = {};
    items.forEach((item, idx) => {
      const r = itemResults[idx];
      if (!r || !item.section) return;
      const sk = skillStats[item.section] || (skillStats[item.section] = { hit: 0, total: 0 });
      sk.hit += r.points;
      sk.total += r.maxPoints;
    });
    state.skillPcts = Object.fromEntries(Object.entries(skillStats).map(([k, v]) => [k, v.total ? Math.round((v.hit / v.total) * 100) : 100]));
    state.examConditions = Boolean(state.deadline && !transcriptPractice);
    state.scope = version === "Full" ? "full" : (version === "Ext" ? "extended" : "abbreviated");
    state.objPct = totalPts ? Math.round((hitPts / totalPts) * 100) : 100;
    save();
    window.ReadBookErrorBank?.recordExamErrors({ level, items, answers: state.answers, results: itemResults });
    if (window.ReadBookPilot?.isOptedIn()) {
      items.forEach((it, idx) => {
        const r = itemResults[idx];
        if (!r) return;
        window.ReadBookPilot.recordItemAttempt({
          itemId: `${level}-${version}-${it.id || idx}`,
          level,
          section: it.section || "",
          part: it.part || "",
          correct: r.isFull,
          points: r.points,
          maxPoints: r.maxPoints,
          timeSpentMs: state.itemTimes?.[idx] || 0
        });
      });
    }

    function computeScores() {
      let openPoints = 0;
      let scoredCount = 0;
      for (const { i } of openItems) {
        const sc = state.selfEval?.[i]?.scores || {};
        const vals = CRITERIA.map(c => sc[c]);
        if (vals.every(v => Number.isInteger(v) && v >= 0 && v <= 5)) {
          scoredCount++;
          openPoints += vals.reduce((a, b) => a + b, 0);
        }
      }
      const openMax = openItems.length * 20;
      const allOpenScored = openItems.length === 0 || scoredCount === openItems.length;
      const objPct = totalPts ? Math.round((hitPts / totalPts) * 100) : 100;
      const openPct = openMax ? Math.round((openPoints / openMax) * 100) : 100;
      const finalPct = (objective && openMax) ? Math.round((objPct + openPct) / 2) : (openMax ? openPct : objPct);
      return { openPoints, openMax, scoredCount, allOpenScored, objPct, openPct, finalPct };
    }

    const score = element("p");
    const outcome = statusNotice();
    const controls = element("div", "", "exam-actions");
    let updateControls = () => {};
    function updateSummary() {
      const s = computeScores();
      if (objective && s.openMax) {
        score.textContent = s.allOpenScored
          ? `${hits} de ${objective} respuestas objetivas correctas (${s.objPct} %) · Producción: ${s.openPoints} de ${s.openMax} pts (${s.openPct} %) · Nota combinada: ${s.finalPct} %`
          : `${hits} de ${objective} respuestas objetivas correctas · Autoevaluación pendiente (${s.scoredCount} de ${openItems.length} tareas puntuadas)`;
      } else if (objective) {
        score.textContent = totalPts !== objective
          ? `${hits} de ${objective} ítems correctos · ${hitPts} de ${totalPts} pts orientativos (${s.objPct} % · sin equivalencia oficial)`
          : `${hits} de ${objective} respuestas objetivas correctas`;
      } else if (transcriptPractice && !s.openMax) {
        score.textContent = "Práctica de lectura con transcripción, sin nota auditiva.";
      } else {
        score.textContent = s.allOpenScored
          ? `Autoevaluación guiada: ${s.openPoints} de ${s.openMax} pts (${s.openPct} %)`
          : `Práctica de respuesta libre · completa la autoevaluación (${s.scoredCount} de ${openItems.length} tareas puntuadas)`;
      }
      updateControls();
    }
    updateSummary();

    const reviewList = element("ol", "", "exam-review");
    const lvlRubric = rubricData().levels?.[level];

    for (const [i, item] of items.entries()) {
      const row = element("li");
      row.append(element("strong", item.prompt || item.title), element("p", "Tu respuesta: " + (state.answers[i] || "Sin respuesta")));
      if (!item.open) {
        const gp = itemResults[i];
        if (gp && gp.maxPoints > 1) {
          const scoreTxt = gp.isFull
            ? `Puntuación: ${gp.points} / ${gp.maxPoints} pts`
            : gp.isPartial
              ? `Puntuación: ${gp.points} / ${gp.maxPoints} pts (crédito parcial)`
              : `Puntuación: 0 / ${gp.maxPoints} pts`;
          row.append(element("p", scoreTxt, "exam-item-score"));
        }
        row.append(element("p", "Respuesta esperada: " + item.expected.join(" / ")));
        if (item.typicalError) row.append(element("p", item.typicalError, "exam-typical-error"));
        if (item.section === "Listening" && (item.turns || item.audio)) {
          const det = element("details", "", "exam-details");
          det.append(element("summary", "Transcripción con fragmento clave resaltado"));
          const list = element("ol", "", "exam-transcript-list");
          const rows = item.turns || [{ speaker: "Audio", accent: "en-GB", text: item.audio }];
          const ev = item.evidence || "";
          for (const tr of rows) {
            const li = element("li");
            const spk = element("strong", `${tr.speaker} (${tr.accent}): `);
            const span = element("span");
            span.lang = "en";
            const pos = ev ? tr.text.indexOf(ev) : -1;
            if (pos >= 0) {
              span.append(
                tr.text.slice(0, pos),
                element("mark", ev, "exam-evidence"),
                tr.text.slice(pos + ev.length)
              );
            } else {
              span.textContent = tr.text;
            }
            li.append(spk, span);
            list.append(li);
          }
          det.append(list);
          row.append(det);
        }
        reviewList.append(row);
        continue;
      }

      const meta = taskMeta(level, versionIndex, item);
      if (!state.selfEval[i]) state.selfEval[i] = { checks: {}, scores: {} };
      const evalState = state.selfEval[i];

      // Revisión automática de apoyo
      const autoBox = element("div", "", "exam-auto-box");
      if (item.section === "Writing") {
        const st = analyzeWriting(state.answers[i], meta);
        const repTxt = st.repeated.length ? st.repeated.map(([w, n]) => `${w} (${n})`).join(", ") : "sin repeticiones excesivas";
        autoBox.append(
          element("p", "Revisión automática de apoyo (no sustituye al criterio humano):"),
          element("p", `• Extensión: ${st.rangeMsg}`),
          element("p", meta ? `• Puntos de la consigna detectados por palabras clave: ${st.covered} de ${st.totalPoints} (verifica manualmente si usaste sinónimos)` : "• Verifica los puntos pedidos en la consigna."),
          element("p", `• Repetición léxica: ${repTxt}`),
          element("p", `• Longitud de frases: promedio ${st.avgSent.toFixed(1)} pal./frase (mín. ${st.minSent}, máx. ${st.maxSent})`)
        );
      } else {
        const st = analyzeSpeaking(state.answers[i], meta);
        autoBox.append(
          element("p", "Comparación con transcripción (palabras clave de contenido; no evalúa pronunciación):"),
          element("p", meta ? `• Pauta de tiempo: ${meta.turnLabel} · duración estimada de tu transcripción: ~${st.estSeconds} s (${st.wordCount} palabras)` : `• Duración estimada: ~${st.estSeconds} s (${st.wordCount} palabras)`),
          element("p", `• Palabras clave de contenido detectadas (${st.matched.length} de ${st.totalKw}): ${st.matched.length ? st.matched.join(", ") : "ninguna detectada"}`),
          ...(st.missing.length ? [element("p", `• Conceptos clave sugeridos para ampliar: ${st.missing.join(", ")}`)] : [])
        );
      }
      row.append(autoBox);

      // Lista de verificación específica de la tarea
      const checkItems = item.section === "Writing"
        ? [...(meta?.points || ["Cubrí todos los puntos pedidos"]), `Registro adecuado (${meta?.register || "acorde a la tarea"})`, "Conectores y párrafos claros", `Rango de palabras (${meta?.wordRange ? `${meta.wordRange[0]}–${meta.wordRange[1]}` : "adecuado"})`]
        : (meta?.points || ["Respondí a toda la consigna", "Sostuve el turno con razones o ejemplos", "Usé conectores adecuados al nivel"]);
      const checklist = element("div", "", "exam-checklist");
      checklist.append(element("strong", "Lista de verificación:"));
      checkItems.forEach((labelTxt, ci) => {
        const lbl = document.createElement("label");
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = Boolean(evalState.checks?.[ci]);
        cb.addEventListener("change", () => {
          evalState.checks[ci] = cb.checked;
          save();
        });
        lbl.append(cb, element("span", labelTxt));
        checklist.append(lbl);
      });
      row.append(checklist);

      // Autoevaluación con los 4 criterios (bandas 0–5)
      const rubricGrid = element("div", "", "exam-rubric-grid");
      CRITERIA.forEach(crit => {
        const box = element("div", "", "exam-rubric-field");
        const sel = element("select");
        sel.id = `exam-rubric-${i}-${crit.replace(/\s+/g, "-")}`;
        sel.dataset.examRubric = `${i}:${crit}`;
        const optEmpty = element("option", "Elegir banda (0–5)");
        optEmpty.value = "";
        sel.append(optEmpty);
        for (let b = 0; b <= 5; b++) {
          const opt = element("option", `Banda ${b}`);
          opt.value = String(b);
          sel.append(opt);
        }
        const savedVal = evalState.scores?.[crit];
        sel.value = Number.isInteger(savedVal) ? String(savedVal) : "";
        const desc = element("p", Number.isInteger(savedVal) && lvlRubric?.bands?.[crit]?.[savedVal] ? lvlRubric.bands[crit][savedVal] : "Selecciona una banda de 0 a 5.", "exam-rubric-desc");
        sel.addEventListener("change", () => {
          if (sel.value === "") delete evalState.scores[crit];
          else evalState.scores[crit] = Number(sel.value);
          const v = evalState.scores[crit];
          desc.textContent = Number.isInteger(v) && lvlRubric?.bands?.[crit]?.[v] ? lvlRubric.bands[crit][v] : "Selecciona una banda de 0 a 5.";
          save();
          updateSummary();
        });
        const lbl = element("label", crit);
        lbl.htmlFor = sel.id;
        box.append(lbl, sel, desc);
        rubricGrid.append(box);
      });
      row.append(rubricGrid);

      // Rúbrica completa del nivel (0–5)
      if (lvlRubric?.bands) {
        const rubDet = element("details", "", "exam-details");
        rubDet.append(element("summary", `Rúbrica completa ${level} (bandas 0–5)`));
        for (const crit of CRITERIA) {
          const ul = element("ul");
          lvlRubric.bands[crit].forEach(d => ul.append(element("li", d)));
          rubDet.append(element("p", crit), ul);
        }
        row.append(rubDet);
      }

      // Respuesta modelo (Writing) y mapa de criterios
      if (item.section === "Writing" && meta?.model) {
        const modDet = element("details", "", "exam-details");
        const modelP = element("p", meta.model);
        modelP.lang = "en";
        const ul = element("ul");
        ul.append(
          element("li", `Contenido: ${meta.modelMap.content}`),
          element("li", `Logro comunicativo: ${meta.modelMap.communicative}`),
          element("li", `Organización: ${meta.modelMap.organisation}`),
          element("li", `Lenguaje: ${meta.modelMap.language}`)
        );
        modDet.append(element("summary", "Respuesta modelo y mapa de criterios"), modelP, ul);
        row.append(modDet);
      }

      // Ejemplos anotados (insuficiente, adecuada, sobresaliente)
      if (meta?.examples) {
        const exDet = element("details", "", "exam-details");
        exDet.append(element("summary", "Ejemplos anotados (insuficiente, adecuada, sobresaliente)"));
        for (const [tier, titleTier] of [["low", "Insuficiente"], ["mid", "Adecuada"], ["high", "Sobresaliente"]]) {
          const [exTxt, exNote] = meta.examples[tier];
          const wrap = element("div", "", "exam-example");
          const pTxt = element("p", exTxt);
          pTxt.lang = "en";
          wrap.append(element("strong", titleTier), pTxt, element("p", exNote));
          exDet.append(wrap);
        }
        row.append(exDet);
      }

      reviewList.append(row);
    }

    const transcript = element("details");
    if (spec?.listen?.[0]) {
      transcript.append(element("summary", "Transcripción de Listening"), element("p", spec.listen[0]));
      transcript.lastChild.lang = "en";
    }
    updateControls = () => {
      const btns = [button("Volver al catálogo", catalog)];
      const scores = computeScores();
      const needsRetry = totalPts > 0 && hitPts / totalPts < .75;
      const openFailed = openItems.length > 0 && scores.allOpenScored && scores.openPct < 60;

      if (transcriptPractice) state.listeningMode = "reading-contingency";
      const completed = state.status === "passed" || state.status === "practiced";
      if (completed) outcome.textContent = transcriptPractice
        ? "Práctica con transcripción guardada." : "Versión completada.";
      else if (state.status === "expired") outcome.textContent = "Se acabó el tiempo. Puedes revisar e iniciar un nuevo intento.";
      else if (needsRetry) outcome.textContent = "Para completar la versión necesitas al menos el 75 % en las preguntas objetivas.";
      else if (openFailed) outcome.textContent = "Tu autoevaluación de producción está por debajo del 60 % (banda 3/5 promedio). Mejora tu respuesta o inicia un nuevo intento.";
      else {
        outcome.textContent = "";
        const confirmLabel = mode === "complete" ? "Confirmar revisión de Writing y Speaking" : "Guardar práctica revisada";
        btns.push(button(confirmLabel, () => {
          const latest = computeScores();
          if (!latest.allOpenScored) {
            outcome.textContent = "Completa las 4 bandas (0–5) de autoevaluación en cada tarea de Writing y Speaking antes de confirmar.";
            return;
          }
          if (openItems.length > 0 && latest.openPct < 60) {
            updateControls();
            return;
          }
          state.openPoints = latest.openPoints;
          state.openMax = latest.openMax;
          if (objective || latest.openMax) state.finalPercent = latest.finalPct;
          state.status = transcriptPractice ? "practiced" : "passed";
          save();
          review();
        }, "exam-primary"));
      }
      if (state.status === "expired" || needsRetry || openFailed || (completed && transcriptPractice)) {
        btns.push(button("Nuevo intento", introduction));
      }
      controls.replaceChildren(...btns);
    };
    updateControls();
    const contingencyNote = transcriptPractice ? [element("p", "Modo contingencia activado: la sección de Listening se realizó como práctica de lectura sin síntesis de voz y no cuenta como comprensión auditiva.", "exam-contingency-badge")] : [];
    const partStats = new Map();
    items.forEach((item, i) => {
      const gp = itemResults[i];
      if (!gp) return;
      const partName = item.partLabel || item.title || item.section;
      const cur = partStats.get(partName) || { name: partName, points: 0, maxPoints: 0 };
      cur.points += gp.points;
      cur.maxPoints += gp.maxPoints;
      partStats.set(partName, cur);
    });
    const breakdownNodes = [];
    if (partStats.size > 0) {
      const bd = element("section", "", "exam-card exam-part-breakdown");
      bd.append(element("h2", "Desglose por parte y debilidades"));
      const bdList = element("ul", "", "exam-part-list");
      const weakParts = [];
      for (const st of partStats.values()) {
        const pct = st.maxPoints ? Math.round((st.points / st.maxPoints) * 100) : 0;
        const tag = pct < 60 ? "Debilidad prioritaria" : pct < 75 ? "Reforzar" : "Sólido";
        if (pct < 75) weakParts.push(`${st.name} (${pct} %)`);
        const li = element("li");
        li.append(
          element("strong", `${st.name}: `),
          `${st.points} / ${st.maxPoints} pts (${pct} %) · `,
          element("span", tag, pct < 60 ? "exam-weak-tag is-high" : pct < 75 ? "exam-weak-tag is-mid" : "exam-weak-tag is-ok")
        );
        bdList.append(li);
      }
      const weakSummary = weakParts.length
        ? `Debilidades detectadas: ${weakParts.join("; ")}. Repasa estos formatos con práctica focalizada.`
        : "Sin debilidades críticas: todas las partes superan el 75 % en esta práctica.";
      bd.append(
        element("p", `${weakSummary} Porcentaje orientativo del curso; no equivale a una nota de la escala Cambridge.`),
        bdList
      );
      breakdownNodes.push(bd);
    }
    app.replaceChildren(title, score, ...contingencyNote, outcome, controls, ...breakdownNodes, reviewList,
      ...(items.some(item => item.audio && !item.turns) ? [transcript] : []));
    title.focus();
  }

  catalog();
  return () => {
    stop();
    window.removeEventListener("pagehide", stop);
    window.removeEventListener("storage", syncRecords);
  };
});
