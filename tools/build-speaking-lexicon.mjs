#!/usr/bin/env node
/**
 * Construye ingles/data/speaking-lexicon.json sin red a partir de:
 * - ingles/data/lessons.json + glosas (.vocab-card / .gloss-btn) de sus HTML
 * - ingles/data/cognates.json
 * - ingles/data/speaking.json + campo vocab de cada ejercicio
 *
 * Uso:
 *   node tools/build-speaking-lexicon.mjs
 *   node tools/build-speaking-lexicon.mjs --check
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_OUT = path.join(ROOT, "ingles/data/speaking-lexicon.json");

const CURATED_PHONETICS = {
  think: {
    ipa: "/θɪŋk/",
    syllables: "THINK",
    respelling: "think → zink NO; mejor: 'tink' con la punta de la lengua entre los dientes",
  },
  thank: {
    ipa: "/θæŋk/",
    syllables: "THANK",
    respelling: "thank → zank NO; mejor: 'tank' con la lengua entre los dientes (sin vibrar)",
  },
  three: {
    ipa: "/θriː/",
    syllables: "THREE",
    respelling: "three → tri NO; mejor: 'zrí' suave con lengua entre dientes + i larga",
  },
  this: {
    ipa: "/ðɪs/",
    syllables: "THIS",
    respelling: "this → dis NO; mejor: 'dis' vibrando la lengua entre los dientes",
  },
  that: {
    ipa: "/ðæt/",
    syllables: "THAT",
    respelling: "that → dat NO; mejor: 'dat' vibrando la lengua entre los dientes",
  },
  the: {
    ipa: "/ðə/",
    syllables: "THE",
    respelling: "the → de NO; mejor: 'da' muy suave con lengua entre dientes",
  },
  with: {
    ipa: "/wɪð/",
    syllables: "WITH",
    respelling: "with → güit NO; mejor: 'uíz' redondeando labios al inicio y lengua al final",
  },
  hello: {
    ipa: "/həˈloʊ/",
    syllables: "he-LLO",
    respelling: "hello → 'jelóu' (h aspirada suave, no muda; acento en -LÓU)",
  },
  name: {
    ipa: "/neɪm/",
    syllables: "NAME",
    respelling: "name → 'néim' (termina cerrando los labios en 'm', no en 'n')",
  },
  is: {
    ipa: "/ɪz/",
    syllables: "IS",
    respelling: "is → 'is' (i corta relajada + s ligeramente sonora)",
  },
  sam: {
    ipa: "/sæm/",
    syllables: "SAM",
    respelling: "Sam → 'sam' (a abierta hacia 'e', labios cerrados en 'm')",
  },
  my: {
    ipa: "/maɪ/",
    syllables: "MY",
    respelling: "my → 'mái' (diptongo claro)",
  },
  nice: {
    ipa: "/naɪs/",
    syllables: "NICE",
    respelling: "nice → 'náis' (c suena como 's', e final muda)",
  },
  meet: {
    ipa: "/miːt/",
    syllables: "MEET",
    respelling: "meet → 'míit' (i larga y tensa, distinta de 'mit')",
  },
  live: {
    ipa: "/lɪv/",
    syllables: "LIVE",
    respelling: "live → 'liv' (i corta relajada + v labiodental, distinta de 'leave')",
  },
  near: {
    ipa: "/nɪr/",
    syllables: "NEAR",
    respelling: "near → 'níer' (r suave sin vibrar la punta)",
  },
  tomorrow: {
    ipa: "/təˈmɒrəʊ/",
    syllables: "to-MOR-row",
    respelling: "tomorrow → 'tu-MÓ-rou' (acento en la sílaba central -MÓ-)",
  },
  very: {
    ipa: "/ˈveri/",
    syllables: "VE-ry",
    respelling: "very → beri NO; mejor: 'véri' mordiendo suavemente el labio inferior",
  },
  ship: {
    ipa: "/ʃɪp/",
    syllables: "SHIP",
    respelling: "ship → chip NO; mejor: 'ship' (sh como pedir silencio + i corta)",
  },
  sheep: {
    ipa: "/ʃiːp/",
    syllables: "SHEEP",
    respelling: "sheep → 'shíip' (sh suave + i larga y tensa)",
  },
  student: {
    ipa: "/ˈstuːdənt/",
    syllables: "STU-dent",
    respelling: "student → estudent NO; mejor: 'stú-dent' sin 'e' inicial",
  },
  school: {
    ipa: "/skuːl/",
    syllables: "SCHOOL",
    respelling: "school → escúl NO; mejor: 'skúul' empezando directo en 's'",
  },
  from: {
    ipa: "/frʌm/",
    syllables: "FROM",
    respelling: "from → 'fram' (vocal corta central + labios cerrados en 'm')",
  },
};

export function decodeHtml(str) {
  return String(str || "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseAttrs(tag) {
  const attrs = {};
  for (const m of String(tag || "").matchAll(/([a-zA-Z0-9_-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    attrs[m[1]] = decodeHtml(m[2] !== undefined ? m[2] : m[3]);
  }
  return attrs;
}

function normalizeKey(word) {
  return String(word || "")
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "")
    .trim();
}

export function splitSyllablesWithStress(word) {
  const key = normalizeKey(word);
  if (!key) return "";
  if (CURATED_PHONETICS[key]?.syllables) return CURATED_PHONETICS[key].syllables;

  const clean = key.replace(/[^a-z]/g, "");
  if (!clean) return key.toUpperCase();
  if (clean.length <= 4) return clean.toUpperCase();

  const chunks = clean.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?=[^aeiouy]))?/gi);
  if (!chunks || chunks.length <= 1) return clean.toUpperCase();
  // Marca la primera sílaba tónica por defecto en palabras de 2 sílabas, o la penúltima en >= 3
  const stressIdx = chunks.length >= 3 ? chunks.length - 2 : 0;
  return chunks.map((part, idx) => (idx === stressIdx ? part.toUpperCase() : part.toLowerCase())).join("-");
}

export function buildSpanishRespelling(word, ipa = "") {
  const key = normalizeKey(word);
  if (!key) return "";
  if (CURATED_PHONETICS[key]?.respelling) return CURATED_PHONETICS[key].respelling;

  const notes = [];
  if (/^s[bcdfghjklmnpqrstvwxz]/i.test(key)) notes.push("sin 'e-' inicial");
  if (/th/i.test(key)) notes.push("'th' con lengua entre dientes");
  if (/^h/i.test(key)) notes.push("'h' suave aspirada");
  if (/v/i.test(key)) notes.push("'v' labiodental (no 'b')");
  if (/sh/i.test(key)) notes.push("'sh' como pedir silencio");
  if (/ee|ea/i.test(key)) notes.push("vocal larga");

  const syl = splitSyllablesWithStress(key);
  const hint = notes.length ? ` (${notes.join(", ")})` : "";
  return ipa ? `${syl} · ${ipa}${hint}` : `${syl}${hint}`;
}

export function buildLexicon(rootDir = ROOT) {
  const words = new Map();

  function upsert(rawWord, patch) {
    const key = normalizeKey(rawWord);
    if (!key || key.includes(" ")) return;
    const prev = words.get(key) || { w: key };
    const next = { ...prev };
    for (const [k, v] of Object.entries(patch)) {
      if (v === undefined || v === null || v === "") continue;
      if (!next[k] || patch._priority === "high") {
        next[k] = v;
      }
    }
    delete next._priority;
    words.set(key, next);
  }

  // 1. Glosas y vocab-cards de las lecciones de lectura (lessons.json -> HTML)
  const lessonsPath = path.join(rootDir, "ingles/data/lessons.json");
  if (fs.existsSync(lessonsPath)) {
    const lessonsData = JSON.parse(fs.readFileSync(lessonsPath, "utf8"));
    for (const lv of lessonsData.levels || []) {
      for (const unit of lv.units || []) {
        for (const lesson of unit.lessons || []) {
          const filePath = path.join(rootDir, lesson.file || "");
          if (!lesson.file || !fs.existsSync(filePath)) continue;
          const html = fs.readFileSync(filePath, "utf8");

          // .vocab-card
          const cardRe = /<div\b[^>]*class="[^"]*\bvocab-card\b[^"]*"[^>]*>([\s\S]*?)<\/div>\s*(?=<div\b|<\/div>)/gi;
          for (const m of html.matchAll(/<div\b([^>]*\bdata-vocab-term="[^"]+"[^>]*)>([\s\S]*?)<\/div>(?:\s*<\/div>)?/gi)) {
            const attrs = parseAttrs(m[1]);
            const inner = m[2] || "";
            const es = attrs["data-vocab-es"] || decodeHtml(inner.match(/class="vocab-es"[^>]*>([\s\S]*?)<\/div>/i)?.[1] || "");
            const colloc = decodeHtml(inner.match(/class="vocab-colloc"[^>]*>([\s\S]*?)<\/div>/i)?.[1] || "");
            const exampleEn = decodeHtml(inner.match(/class="vocab-ex"[^>]*>([\s\S]*?)<\/div>/i)?.[1] || "");
            upsert(attrs["data-vocab-term"], {
              es,
              colloc,
              example_en: exampleEn,
              source: "reading-vocab",
            });
          }

          // .gloss-btn
          for (const m of html.matchAll(/<button\b([^>]*\bclass="[^"]*\bgloss-btn\b[^"]*"[^>]*)>/gi)) {
            const attrs = parseAttrs(m[1]);
            upsert(attrs["data-term"], {
              es: attrs["data-es"] || "",
              colloc: attrs["data-colloc"] || "",
              note: attrs["data-note"] || "",
              source: "reading-gloss",
            });
          }
          void cardRe;
        }
      }
    }
  }

  // 2. Campo vocab de cada ejercicio de Speaking (speaking.json -> HTML)
  const speakingPath = path.join(rootDir, "ingles/data/speaking.json");
  if (fs.existsSync(speakingPath)) {
    const speakingData = JSON.parse(fs.readFileSync(speakingPath, "utf8"));
    for (const lv of speakingData.levels || []) {
      for (const unit of lv.units || []) {
        for (const lesson of unit.lessons || []) {
          const filePath = path.join(rootDir, lesson.file || "");
          if (!lesson.file || !fs.existsSync(filePath)) continue;
          const html = fs.readFileSync(filePath, "utf8");
          const exMatch = html.match(/data-exercises=(?:'([\s\S]*?)'|"([\s\S]*?)")/i);
          if (!exMatch) continue;
          const rawJson = decodeHtml(exMatch[1] ?? exMatch[2] ?? "[]");
          let exercises = [];
          try {
            exercises = JSON.parse(rawJson);
          } catch {
            exercises = [];
          }
          for (const ex of exercises) {
            const exEn = String(ex.target_en || "").trim();
            const exEs = String(ex.translation_es || ex.es || "").trim();
            for (const v of ex.vocab || []) {
              upsert(v.w, {
                es: v.es,
                pos: v.pos,
                ipa: v.ipa,
                example_en: exEn,
                example_es: exEs,
                source: "speaking-vocab",
                _priority: "high",
              });
            }
          }
        }
      }
    }
  }

  // 3. Cognates y palabras funcionales (solo metadatos, nunca inventar traducción)
  const cognatesPath = path.join(rootDir, "ingles/data/cognates.json");
  if (fs.existsSync(cognatesPath)) {
    const cog = JSON.parse(fs.readFileSync(cognatesPath, "utf8"));
    for (const w of cog.transparentCognates || []) {
      const key = normalizeKey(w);
      if (!key || key.includes(" ")) continue;
      if (words.has(key)) {
        words.get(key).cognate = true;
      } else {
        upsert(key, { pos: "cognado", cognate: true, source: "cognates" });
      }
    }
    for (const w of cog.properNouns || []) {
      const key = normalizeKey(w);
      if (!key || key.includes(" ")) continue;
      if (words.has(key)) {
        words.get(key).properNoun = true;
      } else {
        upsert(key, { pos: "nombre propio", properNoun: true, source: "cognates" });
      }
    }
    for (const w of cog.a1BaseFunctionWords || []) {
      const key = normalizeKey(w);
      if (!key || key.includes(" ")) continue;
      if (words.has(key)) {
        words.get(key).baseWord = true;
      }
    }
  }

  // 4. Enriquecer fonética / sílabas / respelling deterministas
  const sortedWords = {};
  for (const key of [...words.keys()].sort()) {
    const entry = words.get(key);
    const curated = CURATED_PHONETICS[key];
    if (curated && !entry.ipa) entry.ipa = curated.ipa;
    entry.syllables = splitSyllablesWithStress(key);
    entry.respelling = buildSpanishRespelling(key, entry.ipa || "");
    sortedWords[key] = entry;
  }

  return {
    schemaVersion: 1,
    totalWords: Object.keys(sortedWords).length,
    words: sortedWords,
  };
}

function main() {
  const checkMode = process.argv.includes("--check");
  const payload = buildLexicon(ROOT);
  const serialized = `${JSON.stringify(payload, null, 2)}\n`;

  if (checkMode) {
    if (!fs.existsSync(DEFAULT_OUT)) {
      console.error("❌ Falta ingles/data/speaking-lexicon.json. Ejecuta: node tools/build-speaking-lexicon.mjs");
      process.exit(1);
    }
    const existing = fs.readFileSync(DEFAULT_OUT, "utf8");
    if (existing !== serialized) {
      console.error("❌ ingles/data/speaking-lexicon.json desactualizado. Ejecuta: node tools/build-speaking-lexicon.mjs");
      process.exit(1);
    }
    console.log(`✅ speaking-lexicon OK (${payload.totalWords} palabras sincronizadas).`);
    return;
  }

  fs.mkdirSync(path.dirname(DEFAULT_OUT), { recursive: true });
  fs.writeFileSync(DEFAULT_OUT, serialized, "utf8");
  console.log(`✅ Generado ingles/data/speaking-lexicon.json (${payload.totalWords} palabras).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
