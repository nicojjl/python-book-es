"use strict";

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookErrorBank = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const STORAGE_KEY = "pybook.ingles.errorBank.v1";

  const CATEGORIES = Object.freeze({
    gramatica: {
      key: "gramatica",
      label: "Gramática",
      tip: "Revisa concordancia, tiempo verbal, voz pasiva, condicionales o estructura de transformación."
    },
    lexico: {
      key: "lexico",
      label: "Léxico",
      tip: "Presta atención a colocaciones, phrasal verbs, prefijos/sufijos y falsos amigos."
    },
    inferencia: {
      key: "inferencia",
      label: "Inferencia",
      tip: "Busca la intención, actitud o implicación del autor/hablante más allá de las palabras literales."
    },
    distractor: {
      key: "distractor",
      label: "Distractor",
      tip: "Desconfía de opciones que repiten una palabra del texto/audio pero cambian el sentido o niegan el hecho."
    }
  });

  const FOLLOWUP_BANK = {
    gramatica: [
      { level: "A1", prompt: "Completa: 'She ____ (go) to school by bus every morning.'", options: ["goes", "go", "going"], expected: "goes", explanation: "Con 'she/he/it' en presente simple se añade -es." },
      { level: "A2", prompt: "Completa: 'Yesterday we ____ (buy) two tickets at the station.'", options: ["bought", "buyed", "buys"], expected: "bought", explanation: "'Buy' es verbo irregular en pasado simple: 'bought'." },
      { level: "B1", prompt: "Transforma: 'People speak English here.' → 'English ____ here.'", options: ["is spoken", "speaks", "was spoke"], expected: "is spoken", explanation: "Voz pasiva en presente: 'is/are' + participio ('spoken')." },
      { level: "B2", prompt: "Transforma con 'DESPITE': 'Although it rained, we walked.' → '____, we walked.'", options: ["Despite the rain", "Despite of the rain", "Despite it rained"], expected: "Despite the rain", explanation: "'Despite' va seguido de sustantivo o gerundio, nunca de 'of'." },
      { level: "C1", prompt: "Completa la inversión: 'Not only ____ late, but he also forgot the report.'", options: ["did he arrive", "he arrived", "arrived he"], expected: "did he arrive", explanation: "Tras 'Not only' al inicio va inversión auxiliar + sujeto + verbo." },
      { level: "C2", prompt: "Completa: 'Had she ____ earlier, the archive would have been saved.'", options: ["intervened", "intervene", "intervening"], expected: "intervened", explanation: "Condicional mixto/3.º invertido: 'Had + sujeto + participio'." }
    ],
    lexico: [
      { level: "A1", prompt: "Elige la colocación correcta: '____ a photo'", options: ["take", "make", "do"], expected: "take", explanation: "En inglés se dice 'take a photo', no 'make a photo'." },
      { level: "A2", prompt: "Elige la palabra correcta para 'biblioteca':", options: ["library", "bookshop", "librarian"], expected: "library", explanation: "'Library' es biblioteca; 'bookshop' es librería." },
      { level: "B1", prompt: "Completa el phrasal verb: 'We need to ____ the meeting until Friday.' (posponer)", options: ["put off", "put on", "put up"], expected: "put off", explanation: "'Put off' significa posponer." },
      { level: "B2", prompt: "Formación de palabras: 'The plan proved highly ____.' (EFFECT)", options: ["effective", "effectively", "effectualness"], expected: "effective", explanation: "Se necesita un adjetivo tras 'proved': 'effective'." },
      { level: "C1", prompt: "Colocación formal: 'The measures aim to ____ pressure on hospitals.'", options: ["alleviate", "soften", "cure"], expected: "alleviate", explanation: "'Alleviate pressure' es la colocación idiomática formal." },
      { level: "C2", prompt: "Matiz léxico: 'The report ____ over the budget deficit instead of explaining it.'", options: ["glossed", "polished", "brushed"], expected: "glossed", explanation: "'Gloss over' significa maquillar o pasar por alto un fallo." }
    ],
    inferencia: [
      { level: "A1", prompt: "Audio: 'The shop closes at 6, and it is 5:55.' ¿Qué implica?", options: ["Hay que apurarse", "La tienda abre pronto", "Está cerrada desde ayer"], expected: "Hay que apurarse", explanation: "Faltan solo 5 minutos para el cierre." },
      { level: "A2", prompt: "Texto: 'Sam looked at his umbrella and sighed at the grey sky.' ¿Cómo se siente?", options: ["Decepcionado por la lluvia", "Entusiasmado por nadar", "Sorprendido por el calor"], expected: "Decepcionado por la lluvia", explanation: "'Sighed' (suspiró) + cielo gris indica frustración." },
      { level: "B1", prompt: "Texto: 'I expected the course to be dry, yet the workshops flew by.' ¿Qué opina?", options: ["Le resultó más ameno de lo previsto", "Fue demasiado difícil", "No asistió a los talleres"], expected: "Le resultó más ameno de lo previsto", explanation: "'Flew by' implica que el tiempo pasó rápido por interés." },
      { level: "B2", prompt: "Autor: 'While the app boasts sleek charts, its data sources remain opaque.' Actitud:", options: ["Escéptica respecto a su fiabilidad", "Totalmente entusiasta", "Indiferente al diseño"], expected: "Escéptica respecto a su fiabilidad", explanation: "Contrasta diseño atractivo con falta de transparencia en los datos." },
      { level: "C1", prompt: "Texto: 'Such optimism, however comforting, rests on fragile assumptions.' ¿Qué concluye?", options: ["La postura optimista carece de base sólida", "Las cifras confirman el optimismo", "No hace falta revisar los datos"], expected: "La postura optimista carece de base sólida", explanation: "'Fragile assumptions' cuestiona la validez del argumento." },
      { level: "C2", prompt: "Texto: 'His praise was conspicuous by its brevity.' ¿Qué sugiere?", options: ["Su aprobación fue tibia o reservada", "Elogió el proyecto extensamente", "Rechazó leer la propuesta"], expected: "Su aprobación fue tibia o reservada", explanation: "'Conspicuous by its brevity' señala frialdad o reserva." }
    ],
    distractor: [
      { level: "A1", prompt: "Audio: 'I wanted the blue coat, so I didn't buy the red one.' ¿Cuál compró?", options: ["El azul", "El rojo", "Ninguno"], expected: "El azul", explanation: "El distractor menciona 'red', pero con negación ('didn't buy')." },
      { level: "A2", prompt: "Audio: 'Meet me at 4:15—actually, make it 4:30.' ¿A qué hora se ven?", options: ["4:30", "4:15", "4:00"], expected: "4:30", explanation: "'Actually' corrige la primera hora (distractor de autocorrección)." },
      { level: "B1", prompt: "Texto: 'Unlike last year's concert, this venue had great acoustics.' ¿Cómo fue el de este año?", options: ["Tuvo buena acústica", "Tuvo mala acústica", "Se canceló"], expected: "Tuvo buena acústica", explanation: "'Unlike last year' contrasta el pasado negativo con el presente positivo." },
      { level: "B2", prompt: "Audio: 'I used to commute by train, though now I cycle.' ¿Cómo viaja hoy?", options: ["En bicicleta", "En tren", "En autobús"], expected: "En bicicleta", explanation: "'Used to' indica hábito pasado (distractor temporal)." },
      { level: "C1", prompt: "Texto: 'Far from solving the bottleneck, the update shifted it elsewhere.' ¿Qué hizo la actualización?", options: ["No resolvió el problema, solo lo desplazó", "Eliminó el cuello de botella", "Aceleró todo el sistema"], expected: "No resolvió el problema, solo lo desplazó", explanation: "'Far from solving' niega la mejora aparente." },
      { level: "C2", prompt: "Audio: 'Had we relied on the initial forecast, we'd have overstocked.' ¿Siguieron el pronóstico inicial?", options: ["No, evitaron el exceso de inventario", "Sí, compraron demasiado", "No había pronóstico"], expected: "No, evitaron el exceso de inventario", explanation: "El condicional pasado contrafactual indica que NO lo siguieron." }
    ]
  };

  function loadStore() {
    try {
      const raw = typeof window !== "undefined" && window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      return raw ? JSON.parse(raw) : { schemaVersion: 1, errors: [] };
    } catch {
      return { schemaVersion: 1, errors: [] };
    }
  }

  function saveStore(store) {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      }
    } catch {
      // Sin almacenamiento disponible
    }
  }

  function classifyItemError(item) {
    const part = String(item?.part || "").toLowerCase();
    const sec = String(item?.section || "").toLowerCase();
    const tip = String(item?.typicalError || "").toLowerCase();
    const prompt = String(item?.prompt || "").toLowerCase();

    if (/distractor|negaci|autocorrec|no menciona|confundir|trampa/.test(tip)) return "distractor";
    if (item?.keyword || /uoe-part2|uoe-part3|uoe-part4/.test(part) || /tiempo verbal|pasiva|concordancia|gramát|preposic|transform|hueco/.test(tip + " " + prompt)) {
      if (/prefij|sufij|familia|colocac|léxic/.test(tip)) return "lexico";
      return "gramatica";
    }
    if (/uoe-part1/.test(part) || /falso amigo|vocabulario|colocac|léxic|sinónim|ortograf/.test(tip)) return "lexico";
    if (/infer|actitud|propósito|tono|implica|intención/.test(tip + " " + prompt)) return "inferencia";
    if (sec === "use of english") return "gramatica";
    if (sec === "listening" || sec === "reading") return "distractor";
    return "lexico";
  }

  function generateFollowupExercise(entry) {
    const cat = CATEGORIES[entry?.category] ? entry.category : "gramatica";
    const lvl = entry?.level || "B1";
    const pool = FOLLOWUP_BANK[cat] || FOLLOWUP_BANK.gramatica;
    const exact = pool.find((x) => x.level === lvl) || pool[0];
    return {
      category: cat,
      level: exact.level,
      prompt: exact.prompt,
      options: exact.options.slice(),
      expected: exact.expected,
      explanation: exact.explanation
    };
  }

  function createFsrsCardFromError(entry, nowMs = Date.now()) {
    const expected = Array.isArray(entry.expected) ? entry.expected.join(" / ") : String(entry.expected || "");
    return {
      cardId: `err-fsrs-${entry.id}`,
      front: `[${entry.level} · ${CATEGORIES[entry.category]?.label || entry.category}] ${entry.prompt || entry.title || ""}`.trim(),
      back: `Respuesta correcta: ${expected}${entry.typicalError ? ` · Nota: ${entry.typicalError}` : ""}`,
      state: "new",
      stability: 1,
      difficulty: 5,
      reps: 0,
      lapses: 0,
      dueAt: new Date(nowMs).toISOString(),
      lastReviewedAt: null
    };
  }

  function recordExamErrors({ level, items, answers, results, nowMs = Date.now() }) {
    const store = loadStore();
    const added = [];
    (items || []).forEach((item, idx) => {
      if (item.open) return;
      const res = results?.[idx];
      if (res && res.isFull) return;
      const category = classifyItemError(item);
      const id = `${level}-${item.id || item.prompt || idx}`.slice(0, 80);
      let existing = store.errors.find((e) => e.id === id);
      const userAnswer = String(answers?.[idx] || "").trim() || "(Sin respuesta)";
      if (!existing) {
        existing = {
          id,
          level,
          category,
          section: item.section || "",
          prompt: item.prompt || item.title || "",
          expected: Array.isArray(item.expected) ? item.expected : [String(item.expected || "")],
          userAnswer,
          typicalError: item.typicalError || "",
          count: 1,
          lastSeenAt: new Date(nowMs).toISOString()
        };
        existing.fsrsCard = createFsrsCardFromError(existing, nowMs);
        existing.followup = generateFollowupExercise(existing);
        store.errors.push(existing);
      } else {
        existing.count += 1;
        existing.userAnswer = userAnswer;
        existing.lastSeenAt = new Date(nowMs).toISOString();
      }
      added.push(existing);
    });
    saveStore(store);
    return added;
  }

  function reviewFsrsCard(errorId, rating, nowMs = Date.now()) {
    const store = loadStore();
    const entry = store.errors.find((e) => e.id === errorId);
    if (!entry || !entry.fsrsCard) return null;
    const card = entry.fsrsCard;
    const r = Math.min(4, Math.max(1, Number(rating) || 3));
    if (r === 1) {
      card.lapses += 1;
      card.stability = Math.max(0.5, card.stability * 0.5);
      card.state = "relearning";
      card.dueAt = new Date(nowMs + 10 * 60 * 1000).toISOString();
    } else {
      card.reps += 1;
      const factor = r === 2 ? 1.2 : r === 3 ? 2.2 : 3.4;
      card.stability = Math.round(Math.max(1, card.stability * factor) * 10) / 10;
      card.state = "review";
      card.dueAt = new Date(nowMs + card.stability * 24 * 60 * 60 * 1000).toISOString();
    }
    card.lastReviewedAt = new Date(nowMs).toISOString();
    saveStore(store);
    return card;
  }

  function getErrors(filterCategory) {
    const store = loadStore();
    if (!filterCategory || filterCategory === "all") return store.errors;
    return store.errors.filter((e) => e.category === filterCategory);
  }

  function clearErrors() {
    saveStore({ schemaVersion: 1, errors: [] });
  }

  return {
    STORAGE_KEY,
    CATEGORIES,
    classifyItemError,
    generateFollowupExercise,
    createFsrsCardFromError,
    recordExamErrors,
    reviewFsrsCard,
    getErrors,
    clearErrors
  };
});
