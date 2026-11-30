#!/usr/bin/env node
/**
 * Script reproducible de auditoría para M1–M12 (Fase 3 — Lote 3A).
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

function isTrivialRegex(regexStr) {
  if (!regexStr) return false;
  return /^(\^)?(\.|\[\\s\\S\]|\\S)(\+|\*)(\$)?$/.test(String(regexStr));
}

const { chapters, modules, exercises, vfs } = loadBookData();
const preSolvedSet = detectPreSolvedStarters(exercises, vfs);

const M1_M12_IDS = new Set(Array.from({ length: 12 }, (_, i) => `mod-${i + 1}`));
const m1m12Chapters = chapters.filter((c) => M1_M12_IDS.has(c.moduleId));

// Map exercise -> chapterId & moduleId
const exToChapter = new Map();
for (const ch of chapters) {
  for (const m of ch.html.matchAll(/data-exercise-id="([^"]+)"/g)) {
    exToChapter.set(m[1], { chapterId: ch.id, moduleId: ch.moduleId });
  }
}

// ---------------------------------------------------------------------------
// 1. TABLA POR LECCIÓN (M1–M12)
// ---------------------------------------------------------------------------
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

// ---------------------------------------------------------------------------
// 2. TABLA POR EJERCICIO (todos los legacy sin v2 en M1–M12 + conteo global)
// ---------------------------------------------------------------------------
const legacyExRows = [];
let totalLegacy = 0;
let legacyWithHidden = 0;
let legacyWithHints = 0;
let legacyWithLevel = 0;
let legacyTrivialCount = 0;

for (const [id, ex] of Object.entries(exercises)) {
  const loc = exToChapter.get(id) || { chapterId: "?", moduleId: "?" };
  const isLegacy = !(Array.isArray(ex.hints) && ex.hints.length >= 3 && [1, 2, 3].includes(Number(ex.level)));
  if (!isLegacy) continue;
  totalLegacy += 1;
  const tests = ex.tests || [];
  const hasHidden = tests.some((t) => Boolean(t.hidden));
  const hasHints = Array.isArray(ex.hints) && ex.hints.length > 0;
  const hasLevel = [1, 2, 3].includes(Number(ex.level));
  const isPreSolved = preSolvedSet.has(id);
  const trivialTests = tests.filter((t) => isTrivialRegex(t.regex)).map((t) => `\`${t.regex}\``);
  if (hasHidden) legacyWithHidden += 1;
  if (hasHints) legacyWithHints += 1;
  if (hasLevel) legacyWithLevel += 1;
  if (trivialTests.length > 0) legacyTrivialCount += 1;

  legacyExRows.push(
    `| \`${id}\` | \`${loc.chapterId}\` | ${tests.length} | ${hasHidden ? "Sí" : "No"} | ${hasHints ? "Sí" : "No"} | ${hasLevel ? ex.level : "No"} | ${isPreSolved ? "**Sí**" : "No"} | ${trivialTests.length ? trivialTests.join(", ") : "No"} |`
  );
}

// ---------------------------------------------------------------------------
// 3. MAPA DE DEPENDENCIAS CONCEPTUALES (conceptos usados antes de enseñarse)
// ---------------------------------------------------------------------------
const CONCEPT_INTRO = [
  { name: "`input()`", re: /\binput\s*\(/, taughtIn: "M6-L1 (`m6-leccion-1`)", taughtMod: 6 },
  { name: "`import` / módulos", re: /^\s*(?:import|from)\s+\w+/m, taughtIn: "M7-L6 / M8-L5 (`m7-leccion-6`)", taughtMod: 7 },
  { name: "`def` (funciones)", re: /^\s*def\s+\w+\s*\(/m, taughtIn: "M7-L1 (`m7-leccion-1`)", taughtMod: 7 },
  { name: "`class` (clases)", re: /^\s*class\s+\w+/m, taughtIn: "M8-L1 (`m8-leccion-1`)", taughtMod: 8 },
  { name: "`open()` / archivos", re: /\bopen\s*\(/, taughtIn: "M9-L1 (`m9-leccion-1`)", taughtMod: 9 },
  { name: "`try / except`", re: /^\s*try\s*:/m, taughtIn: "M9-L3 (`m9-leccion-3`)", taughtMod: 9 },
  { name: "f-strings (`f\"...\"`)", re: /\bf["']/, taughtIn: "M1-L3 (`m1-leccion-3`)", taughtMod: 1, taughtLesson: 3 }
];

const depFindings = [];
for (const ch of m1m12Chapters) {
  const modNum = Number(ch.moduleId.replace("mod-", ""));
  const lesMatch = ch.id.match(/leccion-(\d+)/);
  const lesNum = lesMatch ? Number(lesMatch[1]) : 99;

  // Check playgrounds
  const pgs = [...ch.html.matchAll(/<div\s+class="code-playground"[^>]*data-filename="([^"]+)"[^>]*>[\s\S]*?<textarea[^>]*>([\s\S]*?)<\/textarea>/gi)];
  for (const pg of pgs) {
    const fn = pg[1];
    const code = decodeHtmlEntities(pg[2]);
    for (const c of CONCEPT_INTRO) {
      const before = modNum < c.taughtMod || (c.taughtLesson && modNum === c.taughtMod && lesNum < c.taughtLesson);
      if (before && c.re.test(code)) {
        depFindings.push(`| \`${ch.id}\` (playground \`${fn}\`) | ${c.name} | ${c.taughtIn} |`);
      }
    }
  }
  // Check mounted exercises
  for (const m of ch.html.matchAll(/data-exercise-id="([^"]+)"/g)) {
    const ex = exercises[m[1]];
    if (!ex) continue;
    const code = (ex.starterCode || "") + "\n" + (ex.solution || "");
    for (const c of CONCEPT_INTRO) {
      const before = modNum < c.taughtMod || (c.taughtLesson && modNum === c.taughtMod && lesNum < c.taughtLesson);
      if (before && c.re.test(code)) {
        depFindings.push(`| \`${ch.id}\` (ejercicio \`${ex.id}\`) | ${c.name} | ${c.taughtIn} |`);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 6. PLAN DE LOTES (3B–3M) CON CONTEOS REALES POR MÓDULO
// ---------------------------------------------------------------------------
const lotMeta = [
  { lot: "3B", mod: "mod-1", note: "L2–L6 + resumen (M1-L1 ya está en v2); eliminar `input()` prematuro en `ej-suma-input` o contextualizar; reescribir `ej-2-*` con contextos propios." },
  { lot: "3C", mod: "mod-2", note: "L1–L4 + resumen; reemplazar contexto de invitados/lugares; añadir subsección de referencias/copias." },
  { lot: "3D", mod: "mod-3", note: "L1–L6 + resumen + **Proyecto integrador 1** (boleta/resumen con listas, bucles y tuplas); corregir starters `ej-4-14`, `ej-4-15`." },
  { lot: "3E", mod: "mod-4", note: "L1–L5 + resumen; corregir starter `ej-5-12` y tests triviales `ej-5-12`, `ej-5-13`; reemplazar ejercicios de alienígenas." },
  { lot: "3F", mod: "mod-5", note: "L1–L4 + resumen; corregir test trivial `ej-6-12`; reemplazar ejercicios de ríos/glosario/mascotas." },
  { lot: "3G", mod: "mod-6", note: "L1–L3 + resumen + **Proyecto integrador 2** (encuesta/gestor interactivo); añadir `data-inputs` a los 6 playgrounds de M6 hoy en `SKIP`." },
  { lot: "3H", mod: "mod-7", note: "L1–L7 + resumen; corregir starter `ej-8-17` y test trivial `ej-8-1`; integrar práctica guiada de documentación oficial." },
  { lot: "3I", mod: "mod-8", note: "L1–L6 + resumen; corregir test trivial `ej-9-15`; reemplazar Restaurante/Usuarios/Helados por dominio propio; reforzar lectura de docs stdlib." },
  { lot: "3J", mod: "mod-9", note: "L1–L4 + resumen + **Proyecto integrador 3** (gestor persistente JSON/archivos); corregir 5 starters (`ej-10-3/4/6/9/11`) y añadir `data-inputs` a 4 playgrounds hoy en `SKIP`." },
  { lot: "3K", mod: "mod-10", note: "L1–L3 + resumen; **reforzar práctica** (hoy solo 3 ejercicios → llevar a 6–9); corregir starters `ej-11-1`, `ej-11-3`; puente de depuración metódica." },
  { lot: "3L", mod: "mod-11", note: "L1–L4 + resumen; reforzar `is` vs `==` y copias `copy`/`deepcopy`; todos los ejercicios con `hints` + `level`." },
  { lot: "3M", mod: "mod-12", note: "L1–L5 + resumen + **Proyecto integrador 4 (Mini banco)** preparado para continuar con POO avanzada en M13." }
];

const lotRows = lotMeta.map((lm) => {
  const chs = m1m12Chapters.filter((c) => c.moduleId === lm.mod);
  const toMigrate = chs.filter((c) => !c.id.endsWith("-resumen") && c.v !== 2).length;
  const exIds = chs.flatMap((c) => [...c.html.matchAll(/data-exercise-id="([^"]+)"/g)].map((m) => m[1]));
  const preCount = exIds.filter((id) => preSolvedSet.has(id)).length;
  const trivCount = exIds.filter((id) => (exercises[id]?.tests || []).some((t) => isTrivialRegex(t.regex))).length;
  return `| **${lm.lot}** | \`${lm.mod}\` | ${toMigrate} lecc. + 1 res. | ${exIds.length} | ${preCount} | ${trivCount} | ${lm.note} |`;
});

const md = `# Auditoría Integral M1–M12 (Fase 3 — Lote 3A)

> Generado automáticamente con \`npm run audit\` (\`tools/audit.mjs\`).
> Estado base auditado: **${chapters.length} capítulos totales** (${m1m12Chapters.length} en M1–M12) y **${Object.keys(exercises).length} ejercicios totales** (**${totalLegacy} ejercicios legacy** aún sin contrato v2 completo).

---

## 1. Tabla por lección (M1–M12)

| ID | Módulo | v2 | Palabras | h2 | Callouts | Trampas | Playgrounds | Widgets | Ejercicios | Gancho | Objetivos | Predice | Quiz c/ feedback |
| :--- | :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: | :---: | :---: | :---: |
${lessonRows.join("\n")}

---

## 2. Tabla por ejercicio legacy (todos los ejercicios sin contrato v2)

Resumen de los **${totalLegacy} ejercicios legacy**: con test oculto = **${legacyWithHidden}**, con \`hints\` = **${legacyWithHints}**, con \`level\` = **${legacyWithLevel}**, con starter pre-resuelto = **${preSolvedSet.size}** (los 12 conocidos), con test trivial (\`^.+\`, \`^[\\s\\S]+$\`, \`\\S\`) = **${legacyTrivialCount}**.

| ID | Lección | Tests | Oculto | Hints | Level | Starter pasa tests | Test trivial |
| :--- | :--- | ---: | :---: | :---: | :---: | :---: | :--- |
${legacyExRows.join("\n")}

---

## 3. Mapa de dependencias conceptuales (conceptos usados antes de enseñarse en M1–M12)

Se detectaron **${depFindings.length}** apariciones de conceptos en playgrounds o ejercicios anteriores al módulo/lección donde se enseñan formalmente:

| Ubicación | Concepto usado prematuramente | Dónde se enseña formalmente |
| :--- | :--- | :--- |
${depFindings.join("\n")}

**Hallazgos prioritarios:**
- **\`input()\` en \`ej-suma-input\` (M1-L4):** se usa en Módulo 1 pese a enseñarse recién en M6-L1. Debe corregirse en el Lote 3B (sin \`input()\`, con \`noVariableInput: true\` y \`astChecks\`).
- **\`f-strings\` en \`m1-leccion-2\` (\`keywords_y_constantes.py\`):** usados en M1-L2 una lección antes de enseñarlos en M1-L3.
- **\`import\` en M1–M6:** varios playgrounds demostrativos importan \`dis\`, \`sys\`, \`keyword\`, \`math\` o \`copy\` antes de M7-L6/M8-L5; deben moverse a bloques opcionales \`<details>\` ("Mira bajo el capó") o contextualizarse en 1 línea.

---

## 4. Revisión de cobertura conceptual

| Tema revisado | Estado actual en el libro | Propuesta para Fase 3 |
| :--- | :--- | :--- |
| **(a) Referencias, \`is\` vs \`==\` y copia superficial vs profunda** | M1-L2 explica etiquetas e \`id()\`; M2/M3 mencionan slicing \`[:]\` como copia superficial. **No existe una lección o sección dedicada** que contraste \`is\` vs \`==\` y \`copy.copy\` vs \`copy.deepcopy\`. | Incorporar sección explícita de referencias y \`is\` vs \`==\` en **Lote 3C (M2)** y contraste \`copy\` / \`deepcopy\` en **Lote 3D (M3)** o **Lote 3L (M11)**. |
| **(b) Cómo leer documentación oficial** | Mencionada conceptualmente en M0-L3 (\`docs.python.org/es/3/\`), pero **sin práctica guiada** en M1–M12. | Añadir mini-taller guiado de lectura de firmas y documentación de la biblioteca estándar en **Lote 3H (M7-L6)** y **Lote 3I (M8-L5)**. |
| **(c) Depuración metódica** | Introducida en nivel inicial en M0-L5 (4 pasos) y en nivel profesional en M15-L2 (\`pdb\`), pero **sin puente intermedio** en M1–M12. | Reforzar depuración paso a paso con trazas de funciones en **Lote 3H (M7)** y depuración guiada por pruebas unitarias en **Lote 3K (M10)**. |

---

## 5. Riesgo de originalidad (M1–M10)

Los siguientes módulos y ejercicios siguen de cerca la secuencia de títulos y enunciados clásicos de *Python Crash Course* (Eric Matthes) y deben **reescribirse con contextos latinoamericanos originales conservando sus IDs exactos** en cada lote:

- **M1 (\`ej-2-1\` a \`ej-2-11\`):** mensaje simple, cita famosa, nombre con espacios, número ocho, número favorito → rehacer con contextos locales (avisos, boletas, horarios, temperaturas).
- **M2 (\`ej-3-1\` a \`ej-3-11\`):** lista de invitados a cenar, cambiar invitado, reducir lista, lugares del mundo → rehacer con logística de eventos, rutas regionales y catálogos propios.
- **M3 (\`ej-4-1\` a \`ej-4-15\`):** pizzas, animales, contar hasta veinte, un millón, buffet → rehacer con inventarios, series numéricas aplicadas y menús locales.
- **M4 (\`ej-5-1\` a \`ej-5-13\`):** colores de alienígenas, etapas de la vida, frutas favoritas, hola admin, nombres de usuario → rehacer con tarifas de transporte, alertas climáticas y permisos reales.
- **M5 (\`ej-6-1\` a \`ej-6-12\`):** glosario, ríos, encuesta de lenguajes, mascotas → rehacer con fichas de productos, regiones/ciudades y registros de estudio.
- **M6 (\`ej-7-1\` a \`ej-7-10\`):** alquiler de auto, mesa en restaurante, ingredientes de pizza, entradas de cine, charcutería/sándwiches → rehacer con reservas locales, caja registradora y encuestas reales.
- **M7 (\`ej-8-1\` a \`ej-8-17\`):** camiseta, ciudades, álbum, mensajes cortos, sándwiches (\`*args\`), perfil de usuario (\`**kwargs\`) → rehacer con funciones de cálculo de boletas, envíos y reportes.
- **M8 (\`ej-9-1\` a \`ej-9-15\`):** \`Restaurante\`, \`Usuarios\`, \`CarritoDeHelados\`, \`Admin\`, \`Dado\`, \`Lotería\` → rehacer con modelos propios (biblioteca, cuenta de transporte, inventario, turnos).
- **M9 (\`ej-10-1\` a \`ej-10-13\`):** \`pi_digits.txt\`, \`learning_python.txt\`, \`cats.txt\`, \`dogs.txt\`, \`alicia.txt\`, número favorito JSON → conservar archivos VFS para retrocompatibilidad o ampliar con enunciados y tareas originales (registrando cambios semánticos en \`docs/DECISIONES.md\`).
- **M10 (\`ej-11-1\` a \`ej-11-3\`):** \`ciudad_pais\` y \`Empleado\` → ampliar a 6–9 ejercicios originales manteniendo los 3 IDs heredados.

---

## 6. Plan de lotes de migración (3B–3M)

| Lote | Módulo | Alcance a migrar | Ejercicios actuales | Starters rotos | Tests triviales | Notas y entregables clave |
| :---: | :--- | :--- | ---: | ---: | ---: | :--- |
${lotRows.join("\n")}

**Criterio de avance:** cada lote se ejecuta en su propia rama (\`fase-3-3b\`, \`fase-3-3c\`, …) con Pull Request a \`main\`, CI verde, cobertura v2 = 100 % del módulo y verificación de que ningún \`data-exercise-id\` ni ID de widget desapareció respecto a \`main\`.
`;

fs.writeFileSync(OUT_FILE, md, "utf8");
console.log(`✅ Generado ${path.relative(ROOT, OUT_FILE)} (${md.length} bytes, ${m1m12Chapters.length} capítulos M1–M12, ${totalLegacy} ejercicios legacy, ${depFindings.length} dependencias prematuras).`);
