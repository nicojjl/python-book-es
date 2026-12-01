import fs from "node:fs";
import path from "node:path";

const DRY_RUN = process.argv.includes("--dry-run");
const DATA_DIR = path.resolve("data");

const ENGLISH_TERMS = [
  "stack trace",
  "duck typing",
  "garbage collector",
  "race condition",
  "deep copy",
  "shallow copy",
  "monkey patching",
  "list comprehension",
  "dict comprehension",
  "set comprehension",
  "context manager",
  "type hints",
  "type hint",
  "event loop",
  "traceback",
  "bytecode",
  "runtime",
  "deadlock",
  "callback",
  "closure",
  "boilerplate",
  "refactoring",
  "debugging",
  "docstring",
  "dunder",
  "namespace",
  "middleware",
  "endpoints",
  "endpoint",
  "payload",
  "framework",
  "backend",
  "frontend",
  "overhead",
  "benchmark",
  "offline",
  "slicing",
  "hashable",
  "f-strings",
  "f-string",
];

const TERM_RE = new RegExp(
  `\\b(${ENGLISH_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);

const SKIP_TAGS = new Set(["pre", "code", "textarea", "script", "style"]);

function transformHtmlFragment(html) {
  let thUpdated = 0;
  let langAdded = 0;
  const samples = [];

  const out = [];
  let i = 0;
  const n = html.length;
  const skipStack = [];

  while (i < n) {
    if (html[i] === "<") {
      // Scan tag linearly respecting quotes
      let j = i + 1;
      let quote = null;
      while (j < n) {
        const ch = html[j];
        if (quote) {
          if (ch === quote) quote = null;
        } else {
          if (ch === '"' || ch === "'") quote = ch;
          else if (ch === ">") {
            j++;
            break;
          }
        }
        j++;
      }
      let tag = html.slice(i, j);

      // Parse tag name
      const mClose = tag.match(/^<\/\s*([a-zA-Z0-9-]+)/);
      const mOpen = !mClose && tag.match(/^<\s*([a-zA-Z0-9-]+)/);
      if (mClose) {
        const name = mClose[1].toLowerCase();
        if (skipStack.length && skipStack[skipStack.length - 1] === name) {
          skipStack.pop();
        }
      } else if (mOpen) {
        const name = mOpen[1].toLowerCase();
        const isSelfClosing = /\/>\s*$/.test(tag);
        if (name === "th" && !/\bscope\s*=/i.test(tag)) {
          tag = tag.replace(/^<th\b/i, '<th scope="col"');
          thUpdated++;
        }
        if (!isSelfClosing) {
          if (SKIP_TAGS.has(name) || (name === "span" && /\blang\s*=/i.test(tag))) {
            skipStack.push(name);
          } else if (skipStack.length && skipStack[skipStack.length - 1] === name) {
            skipStack.push(name);
          }
        }
      }

      out.push(tag);
      i = j;
    } else {
      let j = html.indexOf("<", i);
      if (j === -1) j = n;
      let text = html.slice(i, j);
      if (skipStack.length === 0 && text.trim()) {
        text = text.replace(TERM_RE, (match) => {
          langAdded++;
          if (samples.length < 15) samples.push(match);
          return `<span lang="en">${match}</span>`;
        });
      }
      out.push(text);
      i = j;
    }
  }

  return { out: out.join(""), thUpdated, langAdded, samples };
}

const files = fs
  .readdirSync(DATA_DIR)
  .filter((f) => f.endsWith(".js") && f.startsWith("mod"))
  .sort();

let totalTh = 0;
let totalLang = 0;
const allSamples = [];

for (const f of files) {
  const fullPath = path.join(DATA_DIR, f);
  const src = fs.readFileSync(fullPath, "utf8");
  let fileTh = 0;
  let fileLang = 0;

  const updated = src.replace(
    /(\b(?:html|description)\s*:\s*`)([\s\S]*?)(`(?:\s*,|\s*\}))/g,
    (full, prefix, body, suffix) => {
      const res = transformHtmlFragment(body);
      fileTh += res.thUpdated;
      fileLang += res.langAdded;
      for (const s of res.samples) {
        if (allSamples.length < 20) allSamples.push(`${f}: ${s}`);
      }
      return prefix + res.out + suffix;
    }
  );

  totalTh += fileTh;
  totalLang += fileLang;

  if (!DRY_RUN && updated !== src) {
    fs.writeFileSync(fullPath, updated, "utf8");
  }
}

console.log(
  `${DRY_RUN ? "[DRY-RUN] " : ""}th scope="col" añadidos: ${totalTh} | <span lang="en"> añadidos: ${totalLang}`
);
console.log("Muestra de términos envueltos:", allSamples);
