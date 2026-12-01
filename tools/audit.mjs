#!/usr/bin/env node
/**
 * Script reproducible de auditoría para M1–M12 (Fase 3).
 * Sin dependencias externas (solo módulos estándar de Node + python3).
 *
 * Uso:
 *   npm run audit  (o node tools/audit.mjs) -> genera docs/AUDITORIA_M1_M12.md
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT_FILE = path.join(ROOT, "docs/AUDITORIA_M1_M12.md");

function decodeHtmlEntities(str) {
  return String(str)
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&");
}

function countPureProseWords(html) {
  let clean = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<textarea[\s\S]*?<\/textarea>/gi, " ")
    .replace(/<pre[\s\S]*?<\/pre>/gi, " ")
    .replace(/<code[\s\S]*?<\/code>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  clean = decodeHtmlEntities(clean);
  const words = clean.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/g);
  return words ? words.length : 0;
}

// mantener sincronizado con js/judge.js
function matchTestOutput(actualRaw, test) {
  const actual = actualRaw.replace(/\r\n/g, "\n").trim();
  const actualLines = actual ? actual.split("\n").map((l) => l.trim()) : [];
  if (test.requireDistinctLines && new Set(actualLines).size !== actualLines.length) return false;
  if (Array.isArray(test.expectedNumericLines)) {
    return (
      actualLines.length === test.expectedNumericLines.length &&
      test.expectedNumericLines.every(
        (val, i) => actualLines[i] !== "" && Number(actualLines[i]) === Number(val)
      )
    );
  }
  if (Array.isArray(test.expectedLines)) {
    const expected = test.expectedLines.map((l) => String(l).trim());
    return actualLines.length === expected.length && expected.every((val, i) => actualLines[i] === val);
  }
  if (test.regex) {
    let pat = String(test.regex);
    let flags = "";
    if (pat.startsWith("(?i)")) {
      pat = pat.slice(4);
      flags = "i";
    }
    return new RegExp(pat, flags).test(actual);
  }
  return actual === String(test.expectedOutput ?? "").trim();
}

function loadBookData() {
  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const scripts = [...indexHtml.matchAll(/<script\s+src="(data\/[^"]+)"><\/script>/g)].map((m) => m[1]);
  const sb = { window: {} };
  sb.window = sb;
  vm.createContext(sb);
  for (const rel of scripts) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), sb, { filename: rel });
  }
  const pyodideJs = fs.readFileSync(path.join(ROOT, "js/pyodide.js"), "utf8");
  const vmMatch = pyodideJs.match(/const\s+DEFAULT_VFS_FILES\s*=\s*(\{[\s\S]*?\n\s*\});/);
  const vfs = vmMatch ? vm.runInNewContext(`(${vmMatch[1]})`) : {};
  return {
    chapters: sb.BOOK_CHAPTERS || [],
    modules: sb.BOOK_MODULES || [],
    exercises: sb.BOOK_EXERCISES || {},
    vfs
  };
}

function detectPreSolvedStarters(exercises, vfs) {
  const tasks = [];
  for (const [exId, ex] of Object.entries(exercises)) {
    const isMulti = Boolean(ex.starterFiles && typeof ex.starterFiles === "object");
    const fns = isMulti ? Object.keys(ex.starterFiles) : [ex.filename || "ej.py"];
    const mainFile = ex.mainFile || (isMulti ? fns[fns.length - 1] : fns[0]);
    const code = isMulti ? ex.starterFiles[mainFile] || "" : ex.starterCode || "";
    const extraFiles = {};
    if (isMulti) {
      for (const [fn, c] of Object.entries(ex.starterFiles)) {
        if (fn !== mainFile) extraFiles[fn] = c;
      }
    }
    (ex.tests || []).forEach((t, ti) => {
      tasks.push({ exId, ti, code, files: extraFiles, useVfs: Boolean(ex.useVfs), inputs: t.inputs || [], test: t });
    });
  }

  const pyRunner = `
import ast, asyncio, builtins, importlib, io, json, os, shutil, sys, tempfile, types
payload = json.load(sys.stdin)
vfs = payload["vfs"]
res_out = []
for t in payload["tasks"]:
    tmp = tempfile.mkdtemp(prefix="pybook_aud_")
    orig_cwd, orig_path = os.getcwd(), list(sys.path)
    orig_so, orig_se, orig_in = sys.stdout, sys.stderr, builtins.input
    buf = io.StringIO()
    try:
        os.chdir(tmp); sys.path.insert(0, tmp)
        files = {}
        if t.get("useVfs"): files.update(vfs)
        files.update(t.get("files") or {})
        for fn, ct in files.items():
            d = os.path.dirname(fn)
            if d: os.makedirs(d, exist_ok=True)
            with open(fn, "w", encoding="utf-8") as f: f.write(ct)
        importlib.invalidate_caches()
        it = iter(t.get("inputs") or [])
        def fake_in(prompt=""):
            try:
                v = next(it)
                if prompt: print(f"{prompt}{v}")
                return v
            except StopIteration:
                raise EOFError("EOF")
        builtins.input = fake_in
        sys.stdout = sys.stderr = buf
        compiled = compile(t["code"], "<s.py>", "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        orig_main = sys.modules.get("__main__")
        tm = types.ModuleType("__main__"); tm.__file__ = "<s.py>"
        sys.modules["__main__"] = tm
        try:
            r = eval(compiled, tm.__dict__)
            if asyncio.iscoroutine(r): asyncio.run(r)
        finally:
            if orig_main is not None: sys.modules["__main__"] = orig_main
        res_out.append({"ok": True, "out": buf.getvalue()})
    except Exception:
        res_out.append({"ok": False, "out": ""})
    finally:
        builtins.input = orig_in; sys.stdout, sys.stderr = orig_so, orig_se
        os.chdir(orig_cwd); sys.path[:] = orig_path
        for mn, mod in list(sys.modules.items()):
            mf = getattr(mod, "__file__", None)
            if mf and mf.startswith(tmp): sys.modules.pop(mn, None)
        shutil.rmtree(tmp, ignore_errors=True)
sys.stdout.write(json.dumps(res_out))
`;

  const byEx = new Map();
  const BATCH = 35;
  for (let i = 0; i < tasks.length; i += BATCH) {
    const chunk = tasks.slice(i, i + BATCH);
    const proc = spawnSync("python3", ["-c", pyRunner], {
      input: JSON.stringify({ vfs, tasks: chunk }),
      encoding: "utf8",
      timeout: 30000,
      maxBuffer: 20 * 1024 * 1024
    });
    const arr = proc.status === 0 ? JSON.parse(proc.stdout) : chunk.map(() => ({ ok: false, out: "" }));
    arr.forEach((r, idx) => {
      const meta = chunk[idx];
      const ok = r.ok && matchTestOutput(r.out, meta.test);
      if (!byEx.has(meta.exId)) byEx.set(meta.exId, []);
      byEx.get(meta.exId).push(ok);
    });
  }
  const preSolved = new Set();
  for (const [id, arr] of byEx.entries()) {
    if (arr.length > 0 && arr.every(Boolean)) preSolved.add(id);
  }
  return preSolved;
}

function scanAstDependencies(m1m12Chapters, exercises) {
  const items = [];
  for (const ch of m1m12Chapters) {
    const modNum = Number(ch.moduleId.replace("mod-", ""));
    const lm = ch.id.match(/leccion-(\d+)/);
    const lesNum = lm ? Number(lm[1]) : 99;
    // Strip optional <details class="under-the-hood"> when checking core curriculum flow,
    // OR inspect all playgrounds and flag whether inside under-the-hood.
    const pgs = [...ch.html.matchAll(/<div\s+class="code-playground"[^>]*data-filename="([^"]+)"[^>]*>[\s\S]*?<textarea[^>]*>([\s\S]*?)<\/textarea>/gi)];
    for (const pg of pgs) {
      items.push({
        chapterId: ch.id,
        modNum,
        lesNum,
        source: `playground \`${pg[1]}\``,
        code: decodeHtmlEntities(pg[2])
      });
    }
    for (const m of ch.html.matchAll(/data-exercise-id="([^"]+)"/g)) {
      const ex = exercises[m[1]];
      if (!ex) continue;
      const starter = ex.starterFiles
        ? Object.values(ex.starterFiles).join("\n")
        : ex.starterCode || "";
      items.push({
        chapterId: ch.id,
        modNum,
        lesNum,
        source: `starter \`${ex.id}\``,
        code: starter
      });
    }
  }

  const pyScanner = `
import ast, json, sys

items = json.load(sys.stdin)
out = []
for it in items:
    found = set()
    try:
        tree = ast.parse(it["code"])
        for n in ast.walk(tree):
            if isinstance(n, (ast.For, ast.AsyncFor)): found.add("for")
            elif isinstance(n, ast.While): found.add("while")
            elif isinstance(n, (ast.If, ast.IfExp)): found.add("if")
            elif isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef)): found.add("def")
            elif isinstance(n, ast.ClassDef): found.add("class")
            elif isinstance(n, (ast.Import, ast.ImportFrom)): found.add("import")
            elif isinstance(n, ast.Try): found.add("try")
            elif isinstance(n, (ast.With, ast.AsyncWith)): found.add("with")
            elif isinstance(n, ast.Lambda): found.add("lambda")
            elif isinstance(n, ast.JoinedStr): found.add("f-strings")
            elif isinstance(n, (ast.ListComp, ast.DictComp, ast.SetComp, ast.GeneratorExp)): found.add("comprensiones")
            elif isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == "input": found.add("input")
    except SyntaxError:
        pass
    out.append(sorted(found))
sys.stdout.write(json.dumps(out))
`;

  const proc = spawnSync("python3", ["-c", pyScanner], {
    input: JSON.stringify(items),
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024
  });
  const detected = proc.status === 0 ? JSON.parse(proc.stdout) : items.map(() => []);

  const TAUGHT = {
    "f-strings": { mod: 1, les: 3, label: "M1-L3 (`m1-leccion-3`)" },
    for: { mod: 3, les: 1, label: "M3-L1 (`m3-leccion-1`)" },
    if: { mod: 4, les: 1, label: "M4-L1 (`m4-leccion-1`)" },
    input: { mod: 6, les: 1, label: "M6-L1 (`m6-leccion-1`)" },
    while: { mod: 6, les: 2, label: "M6-L2 (`m6-leccion-2`)" },
    def: { mod: 7, les: 1, label: "M7-L1 (`m7-leccion-1`)" },
    import: { mod: 7, les: 6, label: "M7-L6 (`m7-leccion-6`)" },
    class: { mod: 8, les: 1, label: "M8-L1 (`m8-leccion-1`)" },
    with: { mod: 9, les: 1, label: "M9-L1 (`m9-leccion-1`)" },
    try: { mod: 9, les: 3, label: "M9-L3 (`m9-leccion-3`)" },
    comprensiones: { mod: 11, les: 2, label: "M11-L2 (`m11-leccion-2`)" },
    lambda: { mod: 12, les: 1, label: "M12-L1 (`m12-leccion-1`)" }
  };

  const firstSeen = {};
  const prematureRows = [];

  items.forEach((it, idx) => {
    for (const concept of detected[idx]) {
      const t = TAUGHT[concept];
      if (!t) continue;
      if (!firstSeen[concept]) {
        firstSeen[concept] = { ...it, taught: t };
      }
      const isBefore = it.modNum < t.mod || (it.modNum === t.mod && it.lesNum < t.les);
      if (isBefore) {
        prematureRows.push(`| \`${it.chapterId}\` (${it.source}) | \`${concept}\` | ${t.label} |`);
      }
    }
  });

  return { firstSeen, prematureRows, TAUGHT };
}

function isTrivialRegex(regexStr) {
  if (!regexStr) return false;
  return /^(\^)?(\.|\[\\s\\S\]|\\S)(\+|\*)(\$)?$/.test(String(regexStr));
}

const { chapters, modules, exercises, vfs } = loadBookData();
const preSolvedSet = detectPreSolvedStarters(exercises, vfs);

const M1_M12_IDS = new Set(Array.from({ length: 12 }, (_, i) => `mod-${i + 1}`));
const m1m12Chapters = chapters.filter((c) => M1_M12_IDS.has(c.moduleId));

const exToChapter = new Map();
for (const ch of chapters) {
  for (const m of ch.html.matchAll(/data-exercise-id="([^"]+)"/g)) {
    exToChapter.set(m[1], { chapterId: ch.id, moduleId: ch.moduleId });
  }
}

// 1. Tabla por lección (M1–M12)
const lessonRows = [];
for (const ch of m1m12Chapters) {
  const html = ch.html;
  const words = countPureProseWords(html);
  const h2 = (html.match(/<h2\b/gi) || []).length;
  const callouts = (html.match(/class="[^"]*\bcallout\b/gi) || []).length;
  const traps = (html.match(/class="[^"]*\bcallout-trap\b/gi) || []).length;
  const playgrounds = (html.match(/class="[^"]*\bcode-playground\b/gi) || []).length;
  const widgets = (html.match(/class="[^"]*\b(?:viz-card|interactive-widget|flow-diagram)\b/gi) || []).length;
  const exCount = (html.match(/data-exercise-id="[^"]+"/gi) || []).length;
  const hasHook = /class="[^"]*\blesson-hook\b/i.test(html) ? "Sí" : "No";
  const hasMeta = /class="[^"]*\blesson-meta\b/i.test(html) ? "Sí" : "No";
  const hasPredict = /class="[^"]*\bpredict-box\b/i.test(html) ? "Sí" : "No";
  const hasQuizFb = /data-feedback="/i.test(html) ? "Sí" : "No";
  const isV2 = ch.v === 2 ? "Sí" : "No";
  lessonRows.push(
    `| \`${ch.id}\` | ${ch.moduleId} | ${isV2} | ${words} | ${h2} | ${callouts} | ${traps} | ${playgrounds} | ${widgets} | ${exCount} | ${hasHook} | ${hasMeta} | ${hasPredict} | ${hasQuizFb} |`
  );
}

// 2. Separación M1–M12 vs M13–M18 + tabla detallada de ejercicios legacy M1–M12
const legacyM1M12Rows = [];
const statsM1M12 = { total: 0, hidden: 0, hints: 0, level: 0, singleTest: 0, regexOnly: 0, withInputs: 0, preSolved: 0, trivial: 0 };
const statsM13M18 = { total: 0, preSolved: 0 };

for (const [id, ex] of Object.entries(exercises)) {
  const loc = exToChapter.get(id) || { chapterId: "?", moduleId: "?" };
  const isLegacy = !(Array.isArray(ex.hints) && ex.hints.length >= 3 && [1, 2, 3].includes(Number(ex.level)));
  if (!isLegacy) continue;
  const tests = ex.tests || [];
  const hasHidden = tests.some((t) => Boolean(t.hidden));
  const hasHints = Array.isArray(ex.hints) && ex.hints.length > 0;
  const hasLevel = [1, 2, 3].includes(Number(ex.level));
  const isSingleTest = tests.length === 1;
  const isRegexOnly = tests.length > 0 && tests.every((t) => Boolean(t.regex));
  const hasInputs = tests.some((t) => Array.isArray(t.inputs) && t.inputs.length > 0);
  const isPreSolved = preSolvedSet.has(id);
  const trivialTests = tests.filter((t) => isTrivialRegex(t.regex)).map((t) => `\`${t.regex}\``);

  if (M1_M12_IDS.has(loc.moduleId)) {
    statsM1M12.total += 1;
    if (hasHidden) statsM1M12.hidden += 1;
    if (hasHints) statsM1M12.hints += 1;
    if (hasLevel) statsM1M12.level += 1;
    if (isSingleTest) statsM1M12.singleTest += 1;
    if (isRegexOnly) statsM1M12.regexOnly += 1;
    if (hasInputs) statsM1M12.withInputs += 1;
    if (isPreSolved) statsM1M12.preSolved += 1;
    if (trivialTests.length > 0) statsM1M12.trivial += 1;

    legacyM1M12Rows.push(
      `| \`${id}\` | \`${loc.chapterId}\` | ${tests.length} | ${hasHidden ? "Sí" : "No"} | ${hasHints ? "Sí" : "No"} | ${hasLevel ? ex.level : "No"} | ${isPreSolved ? "**Sí**" : "No"} | ${trivialTests.length ? trivialTests.join(", ") : "No"} |`
    );
  } else {
    statsM13M18.total += 1;
    if (isPreSolved) statsM13M18.preSolved += 1;
  }
}

// 3. Escaneo AST real de dependencias conceptuales
const { firstSeen, prematureRows, TAUGHT } = scanAstDependencies(m1m12Chapters, exercises);
const firstSeenRows = Object.entries(TAUGHT).map(([concept, t]) => {
  const fsItem = firstSeen[concept];
  if (!fsItem) return `| \`${concept}\` | ${t.label} | (no aparece) | — |`;
  const isBefore = fsItem.modNum < t.mod || (fsItem.modNum === t.mod && fsItem.lesNum < t.les);
  return `| \`${concept}\` | ${t.label} | \`${fsItem.chapterId}\` (${fsItem.source}) | ${isBefore ? "⚠️ Prematuro" : "✅ En orden"} |`;
});

// 6. Plan de lotes 3B–3M con estimación de esfuerzo y M5-L4 como hogar único de referencias/copias
const lotMeta = [
  { lot: "3B", mod: "mod-1", effort: "M (~2–3 h)", note: "L2–L6 + resumen (M1-L1 ya en v2); eliminar `input()` en `ej-suma-input` y `import` en `ej-2-11`; reescribir `ej-2-*` con contextos propios; ampliar L5/L6 a ≥2 ejercicios." },
  { lot: "3C", mod: "mod-2", effort: "M (~2 h)", note: "L1–L4 + resumen; reemplazar contexto invitados/lugares; limpiar `if`/`for` prematuros en M2-L4." },
  { lot: "3D", mod: "mod-3", effort: "L (~3 h)", note: "L1–L6 + resumen + **Proyecto integrador 1** (boleta/resumen con listas, bucles y tuplas); corregir starters `ej-4-14`, `ej-4-15`." },
  { lot: "3E", mod: "mod-4", effort: "M (~2 h)", note: "L1–L5 + resumen; corregir starter `ej-5-12` y tests triviales `ej-5-12`, `ej-5-13`; reemplazar alienígenas." },
  { lot: "3F", mod: "mod-5", effort: "M (~2.5 h)", note: "L1–L4 + resumen; **hogar único de referencias, `is` vs `==` y copias (`copy`/`deepcopy`) en M5-L4** (junto a `deepcopy_demo.py`); limpiar `lambda` prematuro en M5-L3; corregir `ej-6-12`." },
  { lot: "3G", mod: "mod-6", effort: "M (~2.5 h)", note: "L1–L3 + resumen + **Proyecto integrador 2** (encuesta/gestor interactivo); añadir `data-inputs` a los 6 playgrounds de M6 hoy en `SKIP`." },
  { lot: "3H", mod: "mod-7", effort: "L (~3 h)", note: "L1–L7 + resumen; corregir starter `ej-8-17` y test trivial `ej-8-1`; integrar práctica guiada de documentación oficial y puente de depuración." },
  { lot: "3I", mod: "mod-8", effort: "L (~3 h)", note: "L1–L6 + resumen; corregir test trivial `ej-9-15`; reemplazar Restaurante/Usuarios/Helados por dominio propio; práctica de docs stdlib." },
  { lot: "3J", mod: "mod-9", effort: "L (~3 h)", note: "L1–L4 + resumen + **Proyecto integrador 3** (gestor persistente JSON/archivos); corregir 5 starters (`ej-10-3/4/6/9/11`) y añadir `data-inputs` a 4 playgrounds en `SKIP`." },
  { lot: "3K", mod: "mod-10", effort: "M (~2.5 h)", note: "L1–L3 + resumen; **reforzar práctica** (de 3 a 6–9 ejercicios); corregir starters `ej-11-1`, `ej-11-3`; puente de depuración guiada por pruebas." },
  { lot: "3L", mod: "mod-11", effort: "M (~2 h)", note: "L1–L4 + resumen; todos los ejercicios con `hints` + `level` y contextos propios (referencias/copias ya cubiertas en M5-L4)." },
  { lot: "3M", mod: "mod-12", effort: "L (~3 h)", note: "L1–L5 + resumen + **Proyecto integrador 4 (Mini banco)** preparado para continuar con POO avanzada en M13." }
];

const lotRows = lotMeta.map((lm) => {
  const chs = m1m12Chapters.filter((c) => c.moduleId === lm.mod);
  const toMigrate = chs.filter((c) => !c.id.endsWith("-resumen") && c.v !== 2).length;
  const exIds = chs.flatMap((c) => [...c.html.matchAll(/data-exercise-id="([^"]+)"/g)].map((m) => m[1]));
  const preCount = exIds.filter((id) => preSolvedSet.has(id)).length;
  const trivCount = exIds.filter((id) => (exercises[id]?.tests || []).some((t) => isTrivialRegex(t.regex))).length;
  return `| **${lm.lot}** | \`${lm.mod}\` | ${toMigrate} lecc. + 1 res. | ${exIds.length} | ${preCount} | ${trivCount} | ${lm.effort} | ${lm.note} |`;
});

const md = `# Auditoría Integral M1–M12 (Fase 3)

> Generado automáticamente con \`npm run audit\` (\`tools/audit.mjs\`).
> Base auditada: **${chapters.length} capítulos totales** (${m1m12Chapters.length} en M1–M12) y **${Object.keys(exercises).length} ejercicios totales** (**${statsM1M12.total} legacy en M1–M12** y **${statsM13M18.total} legacy en M13–M18**; fuera de alcance en Fase 3).

---

## 1. Tabla por lección (M1–M12)

> **Leyenda:** *Trampas* cuenta únicamente bloques con la clase v2 \`callout-trap\` (los callouts legacy sin \`callout-trap\` figuran en *Callouts*). *Widgets* incluye \`.viz-card\`, \`.interactive-widget\` y \`.flow-diagram\`.

| ID | Módulo | v2 | Palabras | h2 | Callouts | Trampas | Playgrounds | Widgets | Ejercicios | Gancho | Objetivos | Predice | Quiz c/ feedback |
| :--- | :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: | :---: | :---: | :---: |
${lessonRows.join("\n")}

---

## 2. Ejercicios legacy: M1–M12 frente a M13–M18

- **M1–M12 (alcance Fase 3):** **${statsM1M12.total}** ejercicios legacy → con test oculto: **${statsM1M12.hidden}** | con \`hints\`: **${statsM1M12.hints}** | con \`level\`: **${statsM1M12.level}** | con **1 solo test**: **${statsM1M12.singleTest}** | **solo regex**: **${statsM1M12.regexOnly}** | **con \`inputs\`**: **${statsM1M12.withInputs}** | starters pre-resueltos: **${statsM1M12.preSolved}** | con test trivial: **${statsM1M12.trivial}**.
- **M13–M18 (fuera de alcance en Fase 3):** **${statsM13M18.total}** ejercicios legacy (starters pre-resueltos: **${statsM13M18.preSolved}**, correspondiente a \`ej-e15-5\`).

| ID | Lección | Tests | Oculto | Hints | Level | Starter pasa tests | Test trivial |
| :--- | :--- | ---: | :---: | :---: | :---: | :---: | :--- |
${legacyM1M12Rows.join("\n")}

---

## 3. Mapa de dependencias conceptuales (escaneo AST real de playgrounds y starters en M1–M12)

### 3.1 Primera aparición de cada concepto frente al orden oficial

| Concepto | Enseñado en | Primera aparición (AST) | Estado |
| :--- | :--- | :--- | :---: |
${firstSeenRows.join("\n")}

### 3.2 Todas las apariciones prematuras detectadas por AST (${prematureRows.length})

| Ubicación | Concepto usado prematuramente | Dónde se enseña formalmente |
| :--- | :--- | :--- |
${prematureRows.join("\n")}

---

## 4. Revisión de cobertura conceptual

| Tema revisado | Estado actual | Decisión única para Fase 3 |
| :--- | :--- | :--- |
| **(a) Referencias, \`is\` vs \`==\` y copia superficial vs profunda** | M1-L2 introduce referencias e \`id()\`; M5-L4 ya incluye \`deepcopy_demo.py\`, pero falta explicación dedicada de \`is\` vs \`==\` y \`copy\` vs \`deepcopy\`. | **Lugar único elegido: M5-L4 (Lote 3F)**, integrando \`is\` vs \`==\` y copia superficial/profunda junto a \`deepcopy_demo.py\` (sin duplicarlo en M2 ni M11). |
| **(b) Cómo leer documentación oficial** | Mencionada en M0-L3 (\`docs.python.org/es/3/\`), sin taller guiado en M1–M12. | Integrar práctica guiada de firmas y documentación stdlib en **M7-L6 (Lote 3H)** y **M8-L5 (Lote 3I)**. |
| **(c) Depuración metódica** | M0-L5 (4 pasos) y M15-L2 (\`pdb\`), sin puente intermedio en M1–M12. | Añadir refuerzo de trazas en funciones (**Lote 3H / M7**) y depuración guiada por pruebas (**Lote 3K / M10**). |

---

## 5. Riesgo de originalidad (M1–M10)

Enunciados y secuencias que siguen de cerca *Python Crash Course* (Eric Matthes) y deben reescribirse con contextos latinoamericanos originales conservando todos los IDs:
- **M1 (\`ej-2-1\`–\`ej-2-11\`), M2 (\`ej-3-1\`–\`ej-3-11\`), M3 (\`ej-4-1\`–\`ej-4-15\`), M4 (\`ej-5-1\`–\`ej-5-13\`), M5 (\`ej-6-1\`–\`ej-6-12\`), M6 (\`ej-7-1\`–\`ej-7-10\`), M7 (\`ej-8-1\`–\`ej-8-17\`), M8 (\`ej-9-1\`–\`ej-9-15\`), M9 (\`ej-10-1\`–\`ej-10-13\`), M10 (\`ej-11-1\`–\`ej-11-3\`).**

---

## 6. Plan de lotes de migración (3B–3M)

| Lote | Módulo | Alcance | Ejercicios | Starters rotos | Tests triviales | Esfuerzo | Notas y entregables clave |
| :---: | :--- | :--- | ---: | ---: | ---: | :---: | :--- |
${lotRows.join("\n")}
`;

fs.writeFileSync(OUT_FILE, md, "utf8");
console.log(`✅ Generado ${path.relative(ROOT, OUT_FILE)} (M1–M12 legacy=${statsM1M12.total}, M13–M18 legacy=${statsM13M18.total}, AST prematuras=${prematureRows.length}).`);

if (statsM1M12.total > 0 || statsM1M12.preSolved > 0 || statsM1M12.trivial > 0 || statsM13M18.total > 0 || statsM13M18.preSolved > 0 || preSolvedSet.size > 0) {
  console.error("❌ Auditoría fallida: existen ejercicios legacy, tests triviales o starters pre-resueltos.");
  process.exit(1);
}
