import fs from "node:fs";
import { createRequire } from "node:module";
import { decodeHtml } from "./build-speaking-lexicon.mjs";

const require = createRequire(import.meta.url);
const { tokenize } = require("../ingles/js/speaking-score.js");
const read = (relativePath) => fs.readFileSync(new URL(relativePath, import.meta.url), "utf8");
const catalog = JSON.parse(read("../ingles/data/speaking.json"));
const lexicon = JSON.parse(read("../ingles/data/speaking-lexicon.json")).words;

export function collectMissingByLevel() {
  return Object.fromEntries(catalog.levels.map((level) => {
    const words = new Set();
    for (const lesson of level.units.flatMap((unit) => unit.lessons)) {
      const html = read(`../${lesson.file}`);
      for (const match of html.matchAll(/data-exercises=(?:'([^']*)'|"([^"]*)")/gi)) {
        for (const exercise of JSON.parse(decodeHtml(match[1] ?? match[2]))) {
          const texts = [exercise.target_en, ...(exercise.sentences || [])];
          for (const word of texts.flatMap(tokenize)) {
            if (/^[a-z]+$/.test(word) && !Object.hasOwn(lexicon, word)) words.add(word);
          }
        }
      }
    }
    return [level.code, [...words].sort()];
  }));
}

if (process.argv.includes("--json")) console.log(JSON.stringify(collectMissingByLevel()));
