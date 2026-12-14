"use strict";

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookGrammarMatrix = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const MATRIX = {
    A1: [
      { id: "a1-be-have", topic: "Verbos to be / have got y presente simple", keywords: ["be", "present simple", "have"], prompt: "Produce una oración afirmativa y una negativa sobre tu rutina usando 'does not' o 'do not'.", expected: ["does not", "doesn't", "do not", "don't"], model: "She does not work on Sundays." },
      { id: "a1-there-preps", topic: "There is / are y preposiciones de lugar (in, on, under, next to)", keywords: ["there is", "preposition", "place"], prompt: "Escribe una oración con 'There are' y una preposición de lugar.", expected: ["there are"], model: "There are two books on the desk." },
      { id: "a1-can-prescont", topic: "Can (habilidad) y presente continuo (-ing)", keywords: ["can", "present continuous"], prompt: "Describe una acción que está ocurriendo ahora con 'is' o 'are' + verbo en -ing.", expected: ["ing"], model: "My brother is cooking dinner right now." }
    ],
    A2: [
      { id: "a2-past-simple", topic: "Pasado simple (regulares, irregulares y did/didn't)", keywords: ["past simple", "irregular", "did"], prompt: "Escribe una oración en pasado simple usando 'went', 'bought' o 'didn't'.", expected: ["went", "bought", "didn't", "did not"], model: "We went to the market and bought fresh fruit." },
      { id: "a2-comparatives", topic: "Comparativos y superlativos (-er / more / the -est)", keywords: ["comparative", "superlative"], prompt: "Compara dos medios de transporte usando 'faster than' o 'more comfortable than'.", expected: ["than"], model: "The train is faster than the bus in the morning." },
      { id: "a2-going-to", topic: "Planes futuros con going to y cuantificadores (some/any/much/many)", keywords: ["going to", "future", "quantifier"], prompt: "Escribe un plan para el fin de semana usando 'going to'.", expected: ["going to"], model: "I am going to visit my grandparents this Saturday." }
    ],
    B1: [
      { id: "b1-pres-perf", topic: "Present Perfect vs. Past Simple (for, since, already, yet)", keywords: ["present perfect", "since", "for"], prompt: "Escribe una oración con 'have/has' + participio y 'for' o 'since'.", expected: ["since", "for"], model: "I have lived in this town since 2021." },
      { id: "b1-passive-basic", topic: "Voz pasiva en presente y pasado", keywords: ["passive"], prompt: "Transforma a pasiva: 'They built this bridge in 1995.' → empieza con 'This bridge...'", expected: ["was built"], model: "This bridge was built in 1995." },
      { id: "b1-modals-cond1", topic: "Modales (must, have to, should, might) y 1.º/2.º condicional", keywords: ["modal", "conditional"], prompt: "Escribe un consejo con el 2.º condicional empezando por 'If I were you,'.", expected: ["if i were you", "would", "'d"], model: "If I were you, I would talk to the teacher." }
    ],
    B2: [
      { id: "b2-cond3-wish", topic: "Tercer condicional y estructuras con wish / if only", keywords: ["third conditional", "wish", "conditional"], prompt: "Expresa un arrepentimiento pasado con 'I wish I had...' o 'If I had...'.", expected: ["had"], model: "I wish I had checked the timetable earlier." },
      { id: "b2-reported", topic: "Estilo indirecto (reported speech) y verbos introductorios", keywords: ["reported", "indirect"], prompt: "Pasa a estilo indirecto: 'I will call you tomorrow,' she said. → 'She said she...'", expected: ["would call"], model: "She said she would call me the next day." },
      { id: "b2-relative-participle", topic: "Oraciones de relativo (defining / non-defining) y conectores de contraste", keywords: ["relative", "although", "despite"], prompt: "Une con 'Despite': 'Although it was cold, we went out.'", expected: ["despite"], model: "Despite the cold weather, we went out." }
    ],
    C1: [
      { id: "c1-inversion", topic: "Inversión enfática negativa (Not only, Seldom, Never, Hardly)", keywords: ["inversion", "not only", "seldom"], prompt: "Reescribe con inversión empezando por 'Not only': 'He arrived late and forgot his notes.'", expected: ["not only did"], model: "Not only did he arrive late, but he also forgot his notes." },
      { id: "c1-cleft", topic: "Oraciones hendidas (It was... that / What... is) y énfasis", keywords: ["cleft", "emphasis"], prompt: "Enfatiza 'the noise' empezando por 'What bothered me most was...'", expected: ["what bothered me most was"], model: "What bothered me most was the constant noise." },
      { id: "c1-participle-clauses", topic: "Cláusulas de participio y condicionales mixtos", keywords: ["participle", "mixed conditional"], prompt: "Reduce usando participio al inicio: 'Because she had finished early, she left.'", expected: ["having finished"], model: "Having finished early, she left the office." }
    ],
    C2: [
      { id: "c2-subjunctive-fronting", topic: "Subjuntivo formal, fronting y elipsis estilística", keywords: ["subjunctive", "fronting", "ellipsis"], prompt: "Completa con subjuntivo formal tras 'insisted that': 'The committee insisted that the report ____ (be) published.'", expected: ["be published"], model: "The committee insisted that the report be published immediately." },
      { id: "c2-inversion-cond", topic: "Condicionales invertidos sin 'if' (Were..., Had..., Should...)", keywords: ["were", "had", "should", "inversion"], prompt: "Reescribe sin 'if': 'If they had known the risk, they would have paused.'", expected: ["had they known"], model: "Had they known the risk, they would have paused the trial." },
      { id: "c2-nominalisation", topic: "Nominalización académica y registro de alta densidad", keywords: ["nominalisation", "register", "cohesion"], prompt: "Nominaliza 'People rely heavily on cars' empezando por 'Heavy reliance on...'", expected: ["heavy reliance on"], model: "Heavy reliance on private cars worsens urban congestion." }
    ]
  };

  function auditLessonsCoverage(lessonsData) {
    const levels = lessonsData?.levels || [];
    const byLevelText = {};
    for (const lvlObj of levels) {
      const code = String(lvlObj.code || "").toUpperCase();
      const texts = [];
      for (const u of lvlObj.units || []) {
        texts.push(u.grammar || "", u.title || "");
        for (const l of u.lessons || []) {
          texts.push(l.grammar || "", l.title || "", l.shortTitle || "");
        }
      }
      byLevelText[code] = texts.join(" ").toLowerCase();
    }

    const report = {};
    for (const [lvl, items] of Object.entries(MATRIX)) {
      const corpus = byLevelText[lvl] || "";
      report[lvl] = items.map((item) => {
        const covered = item.keywords.some((kw) => corpus.includes(kw.toLowerCase()));
        return {
          ...item,
          covered,
          status: covered ? "Cubierto en lecciones" : "Hueco detectado · Lección activa generada"
        };
      });
    }
    return report;
  }

  function checkProduction(item, answer) {
    const clean = String(answer || "").trim().toLowerCase();
    if (clean.length < 6) return { ok: false, message: "Escribe una oración completa en inglés." };
    const matched = (item.expected || []).some((tok) => clean.includes(tok.toLowerCase()));
    return {
      ok: matched,
      message: matched
        ? `¡Bien! Incluye la estructura clave (${item.expected[0]}). Modelo de referencia: "${item.model}"`
        : `Revisa la estructura objetivo (${item.expected.join(" / ")}). Modelo: "${item.model}"`
    };
  }

  return {
    MATRIX,
    auditLessonsCoverage,
    checkProduction
  };
});
