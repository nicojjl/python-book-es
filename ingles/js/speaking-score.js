/**
 * Alineación y puntuación estimada de pronunciación para Inglés · Speaking.
 * Módulo UMD 100 % puro (sin DOM, testeable en Node).
 *
 * IMPORTANTE: Este módulo calcula una ESTIMACIÓN basada en la transcripción y
 * confianza global que devuelve el reconocedor del navegador, NO una evaluación
 * fonética acústica real.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else if (typeof define === "function" && define.amd) {
    define([], factory);
  } else {
    const scoring = factory();
    root.ReadBookSpeakingScore = scoring;
    const source = root.document?.currentScript?.src;
    if (root.PyBook && source && root.WebAssembly) {
      scoring.bloodReady = import(new URL("./speaking-blood.mjs", source).href)
        .then(async ({ createSpeakingKernel }) => {
          const response = await fetch(new URL("../assets/speaking-blood.wasm", source));
          if (!response.ok) throw new Error("No se pudo cargar Blood");
          const { instance } = await WebAssembly.instantiate(await response.arrayBuffer());
          scoring.setDistanceKernel(createSpeakingKernel(instance));
          return true;
        })
        .catch(() => false);
    }
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const LEVEL_CONFIG = Object.freeze({
    A1: { confidenceThreshold: 0.45, similarityThreshold: 0.55 },
    A2: { confidenceThreshold: 0.52, similarityThreshold: 0.58 },
    B1: { confidenceThreshold: 0.60, similarityThreshold: 0.60 },
    B2: { confidenceThreshold: 0.68, similarityThreshold: 0.65 },
    C1: { confidenceThreshold: 0.75, similarityThreshold: 0.70 },
    C2: { confidenceThreshold: 0.82, similarityThreshold: 0.75 },
  });

  const CONTRACTIONS = Object.freeze({
    "im": ["i", "am"],
    "youre": ["you", "are"],
    "theyre": ["they", "are"],
    "ive": ["i", "have"],
    "youve": ["you", "have"],
    "weve": ["we", "have"],
    "theyve": ["they", "have"],
    "youll": ["you", "will"],
    "itll": ["it", "will"],
    "theyll": ["they", "will"],
    "youd": ["you", "would"],
    "theyd": ["they", "would"],
    "dont": ["do", "not"],
    "doesnt": ["does", "not"],
    "didnt": ["did", "not"],
    "cant": ["can", "not"],
    "cannot": ["can", "not"],
    "wont": ["will", "not"],
    "wouldnt": ["would", "not"],
    "couldnt": ["could", "not"],
    "shouldnt": ["should", "not"],
    "isnt": ["is", "not"],
    "arent": ["are", "not"],
    "wasnt": ["was", "not"],
    "werent": ["were", "not"],
    "havent": ["have", "not"],
    "hasnt": ["has", "not"],
    "hadnt": ["had", "not"],
    "mustnt": ["must", "not"],
    "neednt": ["need", "not"],
    "lets": ["let", "us"],
    "whats": ["what", "is"],
    "thats": ["that", "is"],
    "theres": ["there", "is"],
    "heres": ["here", "is"],
    "whos": ["who", "is"],
    "wheres": ["where", "is"],
    "whens": ["when", "is"],
    "hows": ["how", "is"],
    "gonna": ["going", "to"],
    "wanna": ["want", "to"],
    "gotta": ["got", "to"],
    "kinda": ["kind", "of"],
    "sorta": ["sort", "of"],
  });

  // Solo contracciones inequívocas con apóstrofe (p.ej. we're vs were, he'll vs hell, we'll vs well)
  const APOSTROPHE_CONTRACTIONS = Object.freeze({
    "i'm": ["i", "am"],
    "you're": ["you", "are"],
    "he's": ["he", "is"],
    "she's": ["she", "is"],
    "it's": ["it", "is"],
    "we're": ["we", "are"],
    "they're": ["they", "are"],
    "i've": ["i", "have"],
    "you've": ["you", "have"],
    "we've": ["we", "have"],
    "they've": ["they", "have"],
    "i'll": ["i", "will"],
    "you'll": ["you", "will"],
    "he'll": ["he", "will"],
    "she'll": ["she", "will"],
    "it'll": ["it", "will"],
    "we'll": ["we", "will"],
    "they'll": ["they", "will"],
    "i'd": ["i", "would"],
    "you'd": ["you", "would"],
    "he'd": ["he", "would"],
    "she'd": ["she", "would"],
    "we'd": ["we", "would"],
    "they'd": ["they", "would"],
    "don't": ["do", "not"],
    "doesn't": ["does", "not"],
    "didn't": ["did", "not"],
    "can't": ["can", "not"],
    "won't": ["will", "not"],
    "wouldn't": ["would", "not"],
    "couldn't": ["could", "not"],
    "shouldn't": ["should", "not"],
    "isn't": ["is", "not"],
    "aren't": ["are", "not"],
    "wasn't": ["was", "not"],
    "weren't": ["were", "not"],
    "haven't": ["have", "not"],
    "hasn't": ["has", "not"],
    "hadn't": ["had", "not"],
    "mustn't": ["must", "not"],
    "let's": ["let", "us"],
    "what's": ["what", "is"],
    "that's": ["that", "is"],
    "there's": ["there", "is"],
    "here's": ["here", "is"],
    "who's": ["who", "is"],
    "where's": ["where", "is"],
    "when's": ["when", "is"],
    "how's": ["how", "is"],
  });

  const UK_TO_US = Object.freeze({
    colour: "color",
    colours: "colors",
    coloured: "colored",
    favour: "favor",
    favours: "favors",
    favourite: "favorite",
    flavour: "flavor",
    flavours: "flavors",
    honour: "honor",
    humour: "humor",
    labour: "labor",
    neighbour: "neighbor",
    neighbours: "neighbors",
    centre: "center",
    centres: "centers",
    theatre: "theater",
    theatres: "theaters",
    metre: "meter",
    metres: "meters",
    litre: "liter",
    litres: "liters",
    kilometre: "kilometer",
    kilometres: "kilometers",
    travelling: "traveling",
    travelled: "traveled",
    traveller: "traveler",
    cancelled: "canceled",
    cancelling: "canceling",
    labelled: "labeled",
    programme: "program",
    programmes: "programs",
    catalogue: "catalog",
    dialogue: "dialog",
    apologise: "apologize",
    organise: "organize",
    realise: "realize",
    recognise: "recognize",
    defence: "defense",
    offence: "offense",
    licence: "license",
    practise: "practice",
    grey: "gray",
    cheque: "check",
    tyre: "tire",
    aeroplane: "airplane",
    pyjamas: "pajamas",
    jewellery: "jewelry",
    aluminium: "aluminum",
    autumn: "autumn",
  });

  const ONES = [
    "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen",
  ];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const ORDINAL_ONES = {
    1: "first", 2: "second", 3: "third", 4: "fourth", 5: "fifth",
    6: "sixth", 7: "seventh", 8: "eighth", 9: "ninth", 10: "tenth",
    11: "eleventh", 12: "twelfth", 13: "thirteenth", 14: "fourteenth", 15: "fifteenth",
    16: "sixteenth", 17: "seventeenth", 18: "eighteenth", 19: "nineteenth",
  };
  const ORDINAL_TENS = {
    20: "twentieth", 30: "thirtieth", 40: "fortieth", 50: "fiftieth",
    60: "sixtieth", 70: "seventieth", 80: "eightieth", 90: "ninetieth",
  };

  function numberToWords(n) {
    if (!Number.isFinite(n) || n < 0 || n > 9999) return [String(n)];
    n = Math.floor(n);
    if (n < 20) return [ONES[n]];
    if (n < 100) {
      const t = Math.floor(n / 10);
      const u = n % 10;
      return u === 0 ? [TENS[t]] : [TENS[t], ONES[u]];
    }
    if (n < 1000) {
      const h = Math.floor(n / 100);
      const rem = n % 100;
      return rem === 0 ? [ONES[h], "hundred"] : [ONES[h], "hundred", ...numberToWords(rem)];
    }
    const th = Math.floor(n / 1000);
    const rem = n % 1000;
    return rem === 0 ? [ONES[th], "thousand"] : [ONES[th], "thousand", ...numberToWords(rem)];
  }

  function ordinalToWords(n) {
    if (ORDINAL_ONES[n]) return [ORDINAL_ONES[n]];
    if (ORDINAL_TENS[n]) return [ORDINAL_TENS[n]];
    if (n > 20 && n < 100) {
      const t = Math.floor(n / 10) * 10;
      const u = n % 10;
      return [TENS[t / 10], ORDINAL_ONES[u] || ONES[u]];
    }
    return numberToWords(n);
  }

  // Tabla de confusiones típicas de hispanohablantes y pares mínimos / homófonos frecuentes
  const SPANISH_CONFUSIONS = Object.freeze({
    "ship|sheep": "Distingue la vocal corta /ɪ/ de 'ship' frente a la vocal larga /iː/ de 'sheep'.",
    "bit|beat": "Distingue la vocal corta /ɪ/ de 'bit' frente a la vocal larga /iː/ de 'beat'.",
    "live|leave": "En 'live' (vivir) la vocal es corta /ɪ/, distinta de 'leave' (/iː/).",
    "sit|seat": "En 'sit' la vocal es corta /ɪ/, en 'seat' es larga /iː/.",
    "fit|feet": "En 'fit' la vocal es corta /ɪ/, en 'feet' es larga /iː/.",
    "slip|sleep": "En 'slip' la vocal es corta /ɪ/, en 'sleep' es larga /iː/.",
    "very|berry": "En 'very' usa /v/ (dientes superiores sobre el labio inferior), distinto de /b/.",
    "vowel|bowel": "En 'vowel' el inicio es /v/ (labiodental), distinto de /b/.",
    "vet|bet": "En 'vet' pronuncia /v/ labiodental en lugar de /b/.",
    "van|ban": "En 'van' pronuncia /v/ labiodental en lugar de /b/.",
    "vote|boat": "En 'vote' pronuncia /v/ labiodental en lugar de /b/.",
    "think|sink": "La 'th' de 'think' sonó como 's': pon la punta de la lengua entre los dientes.",
    "thank|sank": "La 'th' de 'thank' sonó como 's': pon la lengua entre los dientes sin vibrar.",
    "thin|sin": "La 'th' de 'thin' sonó como 's': coloca la lengua entre los dientes.",
    "thick|sick": "La 'th' de 'thick' sonó como 's': coloca la lengua entre los dientes.",
    "three|tree": "La 'th' de 'three' lleva aire entre la lengua y los dientes, no es /t/.",
    "they|day": "La 'th' sonora de 'they' (/ð/) vibra con la lengua entre los dientes, no es /d/.",
    "there|dare": "La 'th' sonora de 'there' (/ð/) lleva la lengua entre los dientes, no es /d/.",
    "then|den": "La 'th' sonora de 'then' (/ð/) lleva la lengua entre los dientes, no es /d/.",
    "chair|share": "En 'chair' marca el golpe inicial /tʃ/ (ch), distinto de /ʃ/ (sh).",
    "cheap|sheep": "En 'cheap' inicia con /tʃ/ (ch), no con /ʃ/ (sh).",
    "chip|ship": "En 'chip' inicia con /tʃ/ (ch), no con /ʃ/ (sh).",
    "watch|wash": "En 'watch' termina con /tʃ/ (ch), no con /ʃ/ (sh).",
    "catch|cash": "En 'catch' termina con /tʃ/ (ch), no con /ʃ/ (sh).",
    "hat|at": "Aspira suavemente la 'h' inicial de 'hat' exhalando aire.",
    "hear|ear": "Aspira la 'h' inicial de 'hear' para distinguirla de 'ear'.",
    "his|is": "Aspira la 'h' inicial de 'his' para distinguirla de 'is'.",
    "hair|air": "Aspira la 'h' inicial de 'hair' para distinguirla de 'air'.",
    "heat|eat": "Aspira la 'h' inicial de 'heat' para distinguirla de 'eat'.",
    "their|there": "Suena igual que 'their' (homófono); el reconocedor escribió 'there'.",
    "to|too": "Suena igual que 'to' (homófono); el reconocedor escribió 'too'.",
    "to|two": "Suena igual que 'to' (homófono); el reconocedor escribió 'two'.",
    "too|two": "Suena igual que 'too' (homófono); el reconocedor escribió 'two'.",
    "for|four": "Suena igual que 'for' (homófono); el reconocedor escribió 'four'.",
    "see|sea": "Suena igual que 'see' (homófono); el reconocedor escribió 'sea'.",
    "hear|here": "Suena igual que 'hear' (homófono); el reconocedor escribió 'here'.",
    "know|no": "Suena igual que 'know' (homófono); el reconocedor escribió 'no'.",
    "right|write": "Suena igual que 'right' (homófono); el reconocedor escribió 'write'.",
    "one|won": "Suena igual que 'one' (homófono); el reconocedor escribió 'won'.",
    "wear|where": "Suena igual que 'wear' (homófono); el reconocedor escribió 'where'.",
    "meet|meat": "Suena igual que 'meet' (homófono); el reconocedor escribió 'meat'.",
    "week|weak": "Suena igual que 'week' (homófono); el reconocedor escribió 'weak'.",
    "ate|eight": "Suena igual que 'ate' (homófono); el reconocedor escribió 'eight'.",
    "buy|by": "Suena igual que 'buy' (homófono); el reconocedor escribió 'by'.",
    "new|knew": "Suena igual que 'new' (homófono); el reconocedor escribió 'knew'.",
  });

  function getConfusionTip(target, heard) {
    const k1 = `${target}|${heard}`;
    const k2 = `${heard}|${target}`;
    if (SPANISH_CONFUSIONS[k1]) return SPANISH_CONFUSIONS[k1];
    if (SPANISH_CONFUSIONS[k2]) return SPANISH_CONFUSIONS[k2];
    if (/^es[ptcklmn]/.test(heard) && heard.slice(1) === target) {
      return `Evita añadir una 'e-' antes de '${target}': empieza directo con el sonido /s/.`;
    }
    if (target.endsWith("ed") && target.length > 3 && (heard === target.slice(0, -2) || heard === target.slice(0, -1))) {
      return `Marca claramente la terminación '-ed' al final de '${target}'.`;
    }
    if (target.startsWith("th") && /^[szdt]/.test(heard)) {
      return `La 'th' de '${target}' sonó como '${heard[0]}': pon la lengua entre los dientes.`;
    }
    return null;
  }

  /**
   * Normaliza una cadena cruda en tokens canónicos en minúsculas.
   */
  function normalizeTokensDetailed(text) {
    let raw = String(text || "")
      .toLowerCase()
      .replace(/[’‘ʼ`]/g, "'")
      .replace(/\$(\d+(?:\.\d+)?)/g, (_, num) => {
        const n = Number(num);
        const unit = n === 1 ? "dollar" : "dollars";
        return ` ${num} ${unit} `;
      })
      .replace(/(\d+)\s*%/g, " $1 percent ")
      .replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h, m) => {
        const hn = Number(h);
        const mn = Number(m);
        if (mn === 0) return ` ${hn} oclock `;
        return ` ${hn} ${mn < 10 ? "oh " + mn : mn} `;
      })
      .replace(/[-–—/]/g, " ");

    const rawChunks = raw.split(/\s+/).filter(Boolean);
    const out = [];

    for (let chunk of rawChunks) {
      // Quitar puntuación externa conservando apóstrofe interno
      chunk = chunk.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");
      if (!chunk) continue;

      if (APOSTROPHE_CONTRACTIONS[chunk]) {
        for (const t of APOSTROPHE_CONTRACTIONS[chunk]) out.push(t);
        continue;
      }

      const noApos = chunk.replace(/'/g, "");
      if (!noApos) continue;

      if (CONTRACTIONS[noApos]) {
        for (const t of CONTRACTIONS[noApos]) out.push(t);
        continue;
      }

      // Ordinales tipo 1st, 2nd, 3rd, 4th...
      const ordMatch = noApos.match(/^(\d+)(?:st|nd|rd|th)$/);
      if (ordMatch) {
        for (const t of ordinalToWords(Number(ordMatch[1]))) out.push(t);
        continue;
      }

      // Números enteros
      if (/^\d+$/.test(noApos)) {
        for (const t of numberToWords(Number(noApos))) out.push(t);
        continue;
      }

      // Variantes UK -> US
      const mapped = UK_TO_US[noApos] || noApos;
      out.push(mapped);
    }

    return out;
  }

  function normalizeText(text) {
    return normalizeTokensDetailed(text).join(" ");
  }

  function tokenize(text) {
    return normalizeTokensDetailed(text);
  }

  let distanceKernel;
  function setDistanceKernel(kernel) {
    distanceKernel = kernel;
  }

  function editDistance(a, b) {
    if (distanceKernel) {
      try {
        const value = distanceKernel(a, b);
        if (value !== null) return value;
      } catch {
        distanceKernel = undefined;
      }
    }
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  /**
   * Fonetizador ligero propio tipo Metaphone simplificado para inglés (sin dependencias).
   */
  function simplePhonetic(word) {
    let w = String(word || "").toLowerCase().replace(/[^a-z]/g, "");
    if (!w) return "";
    if (w === "the" || w === "they" || w === "there" || w === "their") return "0" + w.slice(2);
    w = w
      .replace(/^kn/, "n")
      .replace(/^wr/, "r")
      .replace(/^wh/, "w")
      .replace(/^ph/, "f")
      .replace(/^x/, "s")
      .replace(/^es([ptcklmn])/, "s$1")
      .replace(/tion/g, "shn")
      .replace(/sion/g, "shn")
      .replace(/ph/g, "f")
      .replace(/ck/g, "k")
      .replace(/qu/g, "kw")
      .replace(/sh/g, "X")
      .replace(/ch/g, "X")
      .replace(/th/g, "T")
      .replace(/gh/g, "")
      .replace(/c([eiy])/g, "s$1")
      .replace(/c/g, "k")
      .replace(/g([eiy])/g, "j$1")
      .replace(/v/g, "b")
      .replace(/z/g, "s")
      .replace(/y/g, "i");

    // Colapsar letras repetidas
    w = w.replace(/(.)\1+/g, "$1");
    // Conservar vocal inicial para distinguir patrones como at/hat, ship/sheep
    const first = w[0];
    const rest = w.slice(1).replace(/[aeiou]/g, "");
    return first + rest;
  }

  /**
   * Similitud fonética + ortográfica combinada en [0, 1].
   */
  function phoneticSimilarity(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;

    const k1 = `${a}|${b}`;
    const k2 = `${b}|${a}`;
    if (SPANISH_CONFUSIONS[k1] || SPANISH_CONFUSIONS[k2]) {
      // Homófonos o confusiones conocidas hispanohablantes tienen similitud alta
      return 0.85;
    }
    if ((/^es[ptcklmn]/.test(b) && b.slice(1) === a) || (/^es[ptcklmn]/.test(a) && a.slice(1) === b)) {
      return 0.85;
    }
    if (
      (a.endsWith("ed") && (b === a.slice(0, -2) || b === a.slice(0, -1))) ||
      (b.endsWith("ed") && (a === b.slice(0, -2) || a === b.slice(0, -1)))
    ) {
      return 0.78;
    }

    const maxLen = Math.max(a.length, b.length);
    const charSim = maxLen > 0 ? 1 - editDistance(a, b) / maxLen : 0;

    const pa = simplePhonetic(a);
    const pb = simplePhonetic(b);
    const maxPh = Math.max(pa.length, pb.length);
    const phSim = maxPh > 0 ? 1 - editDistance(pa, pb) / maxPh : 0;

    return Math.max(charSim, 0.35 * charSim + 0.65 * phSim);
  }

  /**
   * Alineación Needleman-Wunsch a nivel de palabra + detección de transposiciones.
   */
  function alignTokens(targetTokens, spokenTokens, similarityThreshold) {
    const m = targetTokens.length;
    const n = spokenTokens.length;
    const GAP = -1.2;

    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    const bt = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)); // 1=diag, 2=up(del), 3=left(ins)

    for (let i = 1; i <= m; i++) {
      dp[i][0] = dp[i - 1][0] + GAP;
      bt[i][0] = 2;
    }
    for (let j = 1; j <= n; j++) {
      dp[0][j] = dp[0][j - 1] + GAP;
      bt[0][j] = 3;
    }

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const t = targetTokens[i - 1];
        const s = spokenTokens[j - 1];
        let matchScore;
        if (t === s) {
          matchScore = 2.0;
        } else {
          const sim = phoneticSimilarity(t, s);
          matchScore = sim >= similarityThreshold ? 0.8 + sim * 0.6 : -1.5;
        }

        const diag = dp[i - 1][j - 1] + matchScore;
        const up = dp[i - 1][j] + GAP;
        const left = dp[i][j - 1] + GAP;

        if (diag >= up && diag >= left) {
          dp[i][j] = diag;
          bt[i][j] = 1;
        } else if (up >= left) {
          dp[i][j] = up;
          bt[i][j] = 2;
        } else {
          dp[i][j] = left;
          bt[i][j] = 3;
        }
      }
    }

    const ops = [];
    let i = m;
    let j = n;
    while (i > 0 || j > 0) {
      const move = bt[i][j];
      if (move === 1 && i > 0 && j > 0) {
        const t = targetTokens[i - 1];
        const s = spokenTokens[j - 1];
        ops.push({ type: t === s ? "match" : "sub", target: t, heard: s, ti: i - 1, si: j - 1 });
        i -= 1;
        j -= 1;
      } else if (move === 2 && i > 0) {
        ops.push({ type: "del", target: targetTokens[i - 1], heard: null, ti: i - 1, si: -1 });
        i -= 1;
      } else {
        ops.push({ type: "ins", target: null, heard: spokenTokens[j - 1], ti: -1, si: j - 1 });
        j -= 1;
      }
    }
    ops.reverse();

    // Detectar transposiciones adyacentes: [del A, ins B] o [sub A->B, sub B->A] o [ins B, del A]
    for (let k = 0; k < ops.length - 1; k++) {
      const a = ops[k];
      const b = ops[k + 1];
      if (a.type === "sub" && b.type === "sub" && a.target === b.heard && b.target === a.heard) {
        a.type = "transposition";
        b.type = "transposition";
      } else if (
        a.type === "del" && b.type === "ins" &&
        k + 2 < ops.length && ops[k + 2].type === "match" && a.target === b.heard
      ) {
        // Caso ins/del separado
      }
    }

    // Caso clásico en Needleman-Wunsch: [ins(X), match(Y), del(X)] -> transposición de X e Y
    for (let k = 0; k < ops.length - 2; k++) {
      const o1 = ops[k];
      const o2 = ops[k + 1];
      const o3 = ops[k + 2];
      if (o1.type === "ins" && o2.type === "match" && o3.type === "del" && o1.heard === o3.target) {
        o2.type = "transposition";
        o2.heard = o2.target;
        o3.type = "transposition";
        o3.heard = o1.heard;
        ops.splice(k, 1);
      } else if (o1.type === "del" && o2.type === "match" && o3.type === "ins" && o1.target === o3.heard) {
        o1.type = "transposition";
        o1.heard = o3.heard;
        o2.type = "transposition";
        o2.heard = o2.target;
        ops.splice(k + 2, 1);
      }
    }

    return ops;
  }

  function resolveLevelConfig(level, customConfidenceThreshold) {
    const key = String(level || "A1").toUpperCase();
    const base = LEVEL_CONFIG[key] || LEVEL_CONFIG.A1;
    return {
      level: LEVEL_CONFIG[key] ? key : "A1",
      confidenceThreshold: typeof customConfidenceThreshold === "number" ? customConfidenceThreshold : base.confidenceThreshold,
      similarityThreshold: base.similarityThreshold,
    };
  }

  function evaluateSingleCandidate(targetTokens, spokenText, globalConfidence, options) {
    const spokenTokens = tokenize(spokenText);
    const { confidenceThreshold, similarityThreshold } = resolveLevelConfig(options.level, options.confidenceThreshold);
    const passThreshold = typeof options.passThreshold === "number" ? options.passThreshold : 70;

    if (targetTokens.length === 0) {
      return {
        words: [],
        score: 0,
        passed: false,
        tips_es: [],
        wordStats: {},
        insertions: spokenTokens.length,
        globalConfidence,
        candidateText: spokenText,
      };
    }

    const ops = alignTokens(targetTokens, spokenTokens, similarityThreshold);
    const words = [];
    const wordStats = {};
    const tipsSet = new Set();
    let totalPoints = 0;
    let insertions = 0;

    const hasConfidence = typeof globalConfidence === "number" && Number.isFinite(globalConfidence);
    const lowGlobalConf = hasConfidence && globalConfidence < confidenceThreshold;

    for (const op of ops) {
      if (op.type === "ins") {
        insertions += 1;
        continue;
      }

      let state = "bad";
      let reason_es = "";

      if (op.type === "match") {
        if (lowGlobalConf) {
          state = "warn";
          reason_es = "Palabra reconocida, pero el reconocedor reportó baja seguridad global en la frase.";
          totalPoints += 0.5;
        } else {
          state = "ok";
          reason_es = "Coincidencia exacta.";
          totalPoints += 1;
        }
      } else if (op.type === "transposition") {
        state = "warn";
        reason_es = `Orden invertido alrededor de '${op.target}'.`;
        totalPoints += 0.5;
        tipsSet.add(`Revisa el orden de las palabras alrededor de '${op.target}'.`);
      } else if (op.type === "sub") {
        const sim = phoneticSimilarity(op.target, op.heard);
        const specificTip = getConfusionTip(op.target, op.heard);
        if (sim >= similarityThreshold) {
          state = "warn";
          reason_es = specificTip || `El reconocedor entendió '${op.heard}' en lugar de '${op.target}' (sonido cercano).`;
          totalPoints += 0.5;
          tipsSet.add(specificTip || `Pronuncia con más claridad '${op.target}' (se entendió '${op.heard}').`);
        } else {
          state = "bad";
          reason_es = `Se escuchó '${op.heard}' en lugar de '${op.target}'.`;
          tipsSet.add(`Practica '${op.target}' por separado (se reconoció como '${op.heard}').`);
        }
      } else if (op.type === "del") {
        state = "bad";
        reason_es = `No se reconoció '${op.target}'.`;
        tipsSet.add(`Faltó pronunciar con claridad '${op.target}'.`);
      }

      words.push({
        target: op.target,
        word: op.target,
        heard: op.heard,
        state,
        status: state,
        reason_es,
      });

      if (!wordStats[op.target]) wordStats[op.target] = { ok: 0, warn: 0, bad: 0 };
      wordStats[op.target][state] += 1;
    }

    const baseScore = (totalPoints / targetTokens.length) * 100;
    const insertionPenalty = insertions * 3;
    const score = Math.max(0, Math.min(100, Math.round(baseScore - insertionPenalty)));

    return {
      words,
      score,
      passed: score >= passThreshold,
      tips_es: Array.from(tipsSet),
      wordStats,
      insertions,
      globalConfidence: hasConfidence ? globalConfidence : null,
      candidateText: spokenText,
    };
  }

  /**
   * Evalúa la frase objetivo contra la transcripción o el objeto de reconocimiento completo
   * ({ transcript, alternatives: [{ text, confidence }], finalConfidence }).
   */
  function scoreUtterance(target, recognition, options = {}) {
    const targetTokens = tokenize(target);
    const candidates = [];

    if (typeof recognition === "string" || recognition == null) {
      candidates.push({
        text: String(recognition || ""),
        confidence: typeof options.finalConfidence === "number" ? options.finalConfidence : null,
      });
    } else {
      const mainConf = typeof recognition.finalConfidence === "number" ? recognition.finalConfidence : null;
      if (recognition.transcript !== undefined) {
        candidates.push({ text: String(recognition.transcript || ""), confidence: mainConf });
      }
      if (Array.isArray(recognition.alternatives)) {
        for (const alt of recognition.alternatives) {
          if (alt && typeof alt.text === "string") {
            const c = typeof alt.confidence === "number" ? alt.confidence : mainConf;
            candidates.push({ text: alt.text, confidence: c });
          }
        }
      }
      if (candidates.length === 0) {
        candidates.push({ text: "", confidence: mainConf });
      }
    }

    let best = null;
    for (const cand of candidates) {
      const res = evaluateSingleCandidate(targetTokens, cand.text, cand.confidence, options);
      if (!best || res.score > best.score || (res.score === best.score && (res.globalConfidence || 0) > (best.globalConfidence || 0))) {
        best = res;
      }
    }

    return {
      words: best.words,
      score: best.score,
      passed: best.passed,
      tips_es: best.tips_es,
      wordStats: best.wordStats,
      insertions: best.insertions,
      chosenAlternative: best.candidateText,
      globalConfidence: best.globalConfidence,
    };
  }

  /**
   * Modo en vivo: evalúa el texto interino parcial y marca:
   * - palabras ya dichas: ok | warn | bad
   * - palabra actual en curso: current
   * - palabras aún no alcanzadas: pending
   */
  function scoreLive(target, interimText, options = {}) {
    const targetTokens = tokenize(target);
    const spokenTokens = tokenize(interimText);
    const { similarityThreshold } = resolveLevelConfig(options.level, options.confidenceThreshold);

    if (targetTokens.length === 0) {
      return { words: [], currentIndex: -1 };
    }

    if (spokenTokens.length === 0) {
      return {
        words: targetTokens.map((t, idx) => ({
          target: t,
          word: t,
          heard: null,
          state: idx === 0 ? "current" : "pending",
          status: idx === 0 ? "current" : "pending",
          reason_es: idx === 0 ? "Palabra actual." : "Aún no dicha.",
        })),
        currentIndex: 0,
      };
    }

    // Alinear contra prefijo del objetivo de longitud <= spokenTokens.length (+1 tolerancia)
    const prefixLen = Math.min(targetTokens.length, spokenTokens.length);
    const ops = alignTokens(targetTokens.slice(0, prefixLen), spokenTokens, similarityThreshold);
    const words = [];

    for (const op of ops) {
      if (op.type === "ins") continue;
      let state = "bad";
      let reason_es = "";
      if (op.type === "match") {
        state = "ok";
        reason_es = "Coincidencia exacta.";
      } else if (op.type === "transposition") {
        state = "warn";
        reason_es = "Orden invertido.";
      } else if (op.type === "sub") {
        const sim = phoneticSimilarity(op.target, op.heard);
        state = sim >= similarityThreshold ? "warn" : "bad";
        reason_es = state === "warn" ? `Sonido cercano ('${op.heard}').` : `Se escuchó '${op.heard}'.`;
      } else {
        state = "bad";
        reason_es = "Omitida por ahora.";
      }
      words.push({ target: op.target, word: op.target, heard: op.heard, state, status: state, reason_es });
    }

    const currentIndex = words.length < targetTokens.length ? words.length : -1;
    for (let i = words.length; i < targetTokens.length; i++) {
      const isCurrent = i === currentIndex;
      words.push({
        target: targetTokens[i],
        word: targetTokens[i],
        heard: null,
        state: isCurrent ? "current" : "pending",
        status: isCurrent ? "current" : "pending",
        reason_es: isCurrent ? "Palabra actual." : "Aún no dicha.",
      });
    }

    return { words, currentIndex };
  }

  return {
    LEVEL_CONFIG,
    normalizeText,
    tokenize,
    editDistance,
    setDistanceKernel,
    simplePhonetic,
    phoneticSimilarity,
    scoreUtterance,
    scoreLive,
  };
});
