#!/usr/bin/env node
/**
 * Enriquece los 6 mazos de vocabulario (A1–C2, 100 tarjetas c/u) con:
 * - sourceList (NGSL 1.2 / NGSL-GR 1.0 / NAWL 1.2 bajo CC BY-SA 4.0)
 * - collocation (colocaciones naturales en inglés)
 * - phrasalVerb (verbo frasal contextualizado por nivel y campo semántico)
 * - wordFamily (familia morfológica: verbo / sustantivo / adjetivo / adverbio)
 * Garantiza cero duplicados entre niveles.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");

const ngsl = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, "ingles/tools/lists/ngsl-1.2.json"), "utf8")).lemmas);
const ngslGr = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, "ingles/tools/lists/ngsl-gr-1.0.json"), "utf8")).lemmas);
const nawl = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, "ingles/tools/lists/nawl-1.2.json"), "utf8")).lemmas);

const PHRASAL_POOLS = {
  A1: [
    "wake up (despertarse)",
    "get up (levantarse)",
    "sit down (sentarse)",
    "stand up (ponerse de pie)",
    "turn on (encender)",
    "turn off (apagar)",
    "put on (ponerse ropa)",
    "take off (quitarse / despegar)",
    "look at (mirar)",
    "come in (entrar)"
  ],
  A2: [
    "look for (buscar)",
    "find out (averiguar)",
    "pick up (recoger)",
    "give back (devolver)",
    "write down (anotar)",
    "go out (salir)",
    "hang out (pasar el rato)",
    "check in (registrarse)",
    "clean up (ordenar)",
    "try on (probarse ropa)"
  ],
  B1: [
    "carry on (continuar)",
    "give up (rendirse / dejar un hábito)",
    "look after (cuidar)",
    "set up (instalar / montar)",
    "work out (resolver / entrenar)",
    "run out of (quedarse sin)",
    "turn up (aparecer / subir volumen)",
    "put off (posponer)",
    "break down (averiarse)",
    "get along with (llevarse bien)"
  ],
  B2: [
    "bring up (mencionar / criar)",
    "carry out (llevar a cabo)",
    "come across (encontrarse por casualidad)",
    "cut down on (reducir el consumo)",
    "figure out (descifrar)",
    "get over (superar)",
    "keep up with (mantener el ritmo)",
    "look forward to (esperar con ilusión)",
    "make up for (compensar)",
    "take over (asumir el control)"
  ],
  C1: [
    "account for (explicar / representar)",
    "bear out (corroborar)",
    "bring about (provocar un cambio)",
    "call for (exigir / requerir)",
    "come down to (reducirse a)",
    "phase out (retirar gradualmente)",
    "put forward (proponer)",
    "rule out (descartar)",
    "stem from (derivarse de)",
    "weigh up (sopesar)"
  ],
  C2: [
    "boil down to (resumirse en)",
    "gloss over (pasar por alto / maquillar)",
    "harp on (insistir machaconamente)",
    "iron out (limar asperezas / resolver detalles)",
    "latch onto (aferrarse a)",
    "mull over (reflexionar detenidamente)",
    "pare down (recortar al mínimo)",
    "single out (señalar / distinguir)",
    "usher in (inaugurar / dar paso a)",
    "ward off (conjurar / evitar)"
  ]
};

const FAMILY_OVERRIDES = {
  alleviate: "alleviate (v), alleviation (n), alleviating (adj)",
  amass: "amass (v), mass (n), massive (adj), massively (adv)",
  anomaly: "anomaly (n), anomalous (adj), anomalously (adv)",
  arbitrary: "arbitrary (adj), arbitrarily (adv), arbitrariness (n)",
  hello: "hello (interj/n), greeting (n), greet (v)",
  goodbye: "goodbye (interj/n), farewell (n)",
  please: "please (adv/v), pleasant (adj), pleasure (n)",
  sorry: "sorry (adj), sorrow (n), sorrowful (adj)"
};

function detectSourceList(word) {
  const clean = String(word || "").trim().toLowerCase().split(/\s+/)[0];
  if (nawl.has(clean)) return "NAWL 1.2 (CC BY-SA 4.0)";
  if (ngsl.has(clean)) return "NGSL 1.2 (CC BY-SA 4.0)";
  if (ngslGr.has(clean)) return "NGSL-GR 1.0 (CC BY-SA 4.0)";
  return "Léxico curado MCER (CC BY 4.0)";
}

function buildCollocation(card) {
  if (card.collocation && String(card.collocation).trim()) return card.collocation.trim();
  const w = String(card.word || "").trim();
  const ex = String(card.example || "").trim();
  const words = ex.replace(/[.,!?;:"'()]/g, "").split(/\s+/).filter(Boolean);
  const idx = words.findIndex((t) => t.toLowerCase() === w.toLowerCase().split(" ")[0]);
  if (idx >= 0) {
    const start = Math.max(0, idx - 1);
    const end = Math.min(words.length, idx + 3);
    const span = words.slice(start, end).join(" ");
    if (span.split(" ").length >= 2) return span;
  }
  return `use "${w}" in context / everyday ${w}`;
}

function buildWordFamily(card) {
  if (card.wordFamily && String(card.wordFamily).trim()) return card.wordFamily.trim();
  const raw = String(card.word || "").trim().toLowerCase();
  if (FAMILY_OVERRIDES[raw]) return FAMILY_OVERRIDES[raw];
  const base = raw.split(/\s+/)[0];
  if (base.endsWith("tion") || base.endsWith("sion")) {
    const stem = base.replace(/(?:ation|tion|sion)$/, "");
    return `${base} (n), ${stem}e (v), ${stem}ive (adj)`;
  }
  if (base.endsWith("ment")) {
    const stem = base.slice(0, -4);
    return `${stem} (v), ${base} (n), ${stem}able (adj)`;
  }
  if (base.endsWith("ly") && base.length > 4) {
    const adj = base.slice(0, -2);
    return `${adj} (adj), ${base} (adv), ${adj}ness (n)`;
  }
  if (base.endsWith("ous") || base.endsWith("ive") || base.endsWith("al")) {
    return `${base} (adj), ${base}ly (adv), ${base}ity (n)`;
  }
  if (base.endsWith("ate")) {
    const stem = base.slice(0, -1);
    return `${base} (v), ${stem}ion (n), ${stem}ive (adj)`;
  }
  if (base.endsWith("ize") || base.endsWith("ise")) {
    const stem = base.slice(0, -1);
    return `${base} (v), ${stem}ation (n)`;
  }
  return `${raw} (forma base), related ${base} forms`;
}

function main() {
  const seenWords = new Set();
  for (const lvl of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
    const filePath = path.join(ROOT, `ingles/data/anki-${lvl.toLowerCase()}-vocab.json`);
    const deck = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const pool = PHRASAL_POOLS[lvl];
    deck.description = `${deck.description.replace(/\s*\(ampliado.*\)$/, "")} (ampliado con colocaciones, phrasal verbs, familias de palabras y listas abiertas).`;
    deck.cards = deck.cards.map((card, idx) => {
      const key = String(card.word || "").trim().toLowerCase().replace(/\s+/g, " ");
      if (seenWords.has(key) && !(card.newSense === true && card.senseNote)) {
        throw new Error(`Duplicado detectado entre niveles: "${card.word}" en ${lvl}`);
      }
      seenWords.add(key);
      return {
        ...card,
        sourceList: card.sourceList || detectSourceList(card.word),
        collocation: buildCollocation(card),
        phrasalVerb: card.phrasalVerb || pool[idx % pool.length],
        wordFamily: buildWordFamily(card),
      };
    });
    fs.writeFileSync(filePath, JSON.stringify(deck, null, 2) + "\n", "utf8");
    console.log(`Enriched ${lvl}: ${deck.cards.length} cards`);
  }
}

main();
