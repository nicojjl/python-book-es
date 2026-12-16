import { readFileSync } from "node:fs";

function load(name) {
  return JSON.parse(readFileSync(new URL(`../optimizacion/data/${name}.json`, import.meta.url), "utf8"));
}

const { exercises } = load("ejercicios-bank");
const { controls } = load("controles");
const { versions } = load("certamen-final");
const collections = [
  ["Banco", exercises],
  ["Controles", controls.flatMap(({ versions }) => Object.values(versions).flat())],
  ["Simulacro", Object.values(versions).flatMap(({ problemas }) => problemas)],
];

const draftMarkers = [
  /(?<![\p{L}\p{N}_])(?:espera|perd[oó]n|ups|rectifico|corrijo|errata|borrador|fixme|tbd)(?![\p{L}\p{N}_])/iu,
  /(?<![\p{L}\p{N}_])(?:no|en realidad)\s*,/iu,
  /(?<![\p{L}\p{N}_])(?:mejor dicho|quise decir|quer[ií]a decir|deber[ií]a decir|nota (?:para edici[oó]n|del editor))(?![\p{L}\p{N}_])/iu,
  /(?<![\p{L}\p{N}_])TODO(?=\s*:)/u,
  /¡|\?{2,}|\?!|!\?|~~[^~]+~~/u,
  /\?\s*(?:no|s[ií])\s*[.:;]/iu,
];

const fields = [
  "enunciado", "opciones", "feedback", "diagnostico", "solucion", "solucionDesarrollada",
  "pistas", "rubrica", "rubricaApartados", "desarrollo",
];

function lint(value, path) {
  if (typeof value === "string") {
    const match = draftMarkers.map((pattern) => value.match(pattern)).find(Boolean);
    if (match) {
      console.error(`${path}: texto de borrador (${JSON.stringify(match[0])})\n  ${value}`);
      process.exitCode = 1;
    }
  } else if (Array.isArray(value)) {
    for (const [index, entry] of value.entries()) lint(entry, `${path}[${entry?.id ?? index}]`);
  } else if (value && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) lint(entry, `${path}.${key}`);
  }
}

for (const [label, items] of collections) {
  for (const item of items) {
    for (const field of fields) lint(item[field], `${label}/${item.id}.${field}`);
  }
}

if (!process.exitCode) {
  console.log(`Texto de Optimización verificado · ${collections.map(([label, items]) => `${label} ${items.length}`).join(" · ")}`);
}
