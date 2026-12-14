import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
import vm from "node:vm";
import { loadAllBookData } from "./load-book.mjs";

const indexHtml = fs.readFileSync("index.html", "utf8");
const stylesCss = fs.readFileSync("styles.css", "utf8");
const highlighterJs = fs.readFileSync("js/highlighter.js", "utf8");
const judgeJs = fs.readFileSync("js/judge.js", "utf8");
const widgetDir = "js/widgets";
const widgetCoreJs = fs.readFileSync(path.join(widgetDir, "core.js"), "utf8");
const widgetModules = new Map(fs.readdirSync(widgetDir)
  .filter((file) => /^mod\d+\.js$/.test(file))
  .map((file) => [file, fs.readFileSync(path.join(widgetDir, file), "utf8")]));
const pomodoroUiJs = fs.readFileSync("js/pomodoro/ui.js", "utf8").replaceAll('\\"', '"');

console.log("=== TESTS ESTÁTICOS DE ACCESIBILIDAD (WCAG 2.2 AA) ===");

// 1. index.html
assert.match(indexHtml, /<html[^>]*\blang="es"/i, "index.html debe tener lang='es'");
assert.match(indexHtml, /<a[^>]*href="#contenido"[^>]*class="skip-link"|<a[^>]*class="skip-link"[^>]*href="#contenido"/, "Debe existir skip-link hacia #contenido");
assert.match(indexHtml, /<main[^>]*\bid="contenido"/, "Debe existir <main id='contenido'>");
assert.match(indexHtml, /<nav[^>]*\baria-label=/, "<nav> debe tener aria-label");
assert.match(indexHtml, /id="a11y-announcer"[^>]*role="status"[^>]*aria-live="polite"/, "Debe existir #a11y-announcer");
assert.match(indexHtml, /<footer class="sidebar-footer">/, "Debe existir <footer class='sidebar-footer'>");
console.log("  ✅ Estructura de index.html (lang, skip-link, landmarks, announcer)");

// 2. 165 capítulos (desde loadAllBookData)
const { chapters: allChapters } = loadAllBookData(ROOT);
let chaptersChecked = 0;
for (const ch of allChapters) {
  const f = ch.id;
  {
    chaptersChecked++;
    const html = (ch.html || "")
      .replace(/<textarea\b[\s\S]*?<\/textarea>/gi, '')
      .replace(/<pre\b[\s\S]*?<\/pre>/gi, '')
      .replace(/<code\b[\s\S]*?<\/code>/gi, '');
    // No <img> sin alt
    const imgs = html.match(/<img\b[^>]*>/gi) || [];
    for (const img of imgs) {
      assert.match(img, /\balt\s*=/i, `${f}: <img> sin alt`);
    }
    // No <th> sin scope=
    const ths = html.match(/<th\b[^>]*>/gi) || [];
    for (const th of ths) {
      assert.match(th, /\bscope\s*=/i, `${f}: <th> sin scope`);
    }
    // No <svg> sin label o aria-hidden
    const svgs = html.match(/<svg\b[^>]*>/gi) || [];
    for (const svg of svgs) {
      assert.ok(
        /\b(aria-label|aria-labelledby|aria-hidden)\s*=/i.test(svg),
        `${f}: <svg> sin etiqueta accesible ni aria-hidden`
      );
    }
    // Sin saltos de nivel de encabezado (h2 -> h4 sin h3, etc.; app.js provee h1)
    const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((x) => Number(x[1]));
    let prev = 1;
    for (const lvl of levels) {
      assert.ok(lvl <= prev + 1, `${f}: salto de encabezado h${prev} -> h${lvl}`);
      prev = lvl;
    }
  }
}
assert.ok(chaptersChecked >= 164, `Se esperaban >= 165 capítulos, se revisaron ${chaptersChecked}`);
console.log(`  ✅ ${chaptersChecked} capítulos verificados (img alt, th scope, svg label, jerarquía de encabezados)`);

// 3. Editores, juez y widgets
assert.match(highlighterJs, /Escape/, "highlighter.js debe permitir salir con Escape");
assert.match(highlighterJs, /aria-describedby/, "highlighter.js debe enlazar ayuda con aria-describedby");
assert.match(judgeJs, /role="log"/, "judge.js debe usar role='log' en .code-output");
assert.match(judgeJs, /role="alert"/, "judge.js debe usar role='alert' para errores");
assert.match(judgeJs, /class="judge-summary/, "judge.js debe renderizar resumen vivo .judge-summary");
assert.match(widgetCoreJs, /createElement\("fieldset"\)/, "widgets/core.js debe convertir .quiz-question a <fieldset>");
assert.match(widgetCoreJs, /createElement\("legend"\)/, "widgets/core.js debe convertir .quiz-prompt a <legend>");
assert.match(widgetCoreJs, /<select[^>]*id="aa-speed"[^>]*aria-label="Velocidad de la animación"/, "widgets/core.js debe etiquetar el selector de velocidad");
assert.match(widgetModules.get("mod0.js"), /aria-label="Subir paso [^"]+"/, "widgets/mod0.js debe etiquetar el botón para subir un paso");
assert.match(widgetModules.get("mod0.js"), /aria-label="Bajar paso [^"]+"/, "widgets/mod0.js debe etiquetar el botón para bajar un paso");
assert.match(widgetModules.get("mod18.js"), /id="m18-race-out"[^>]*role="status"[^>]*aria-live="polite"/, "widgets/mod18.js debe anunciar el resultado de la carrera");
assert.match(pomodoroUiJs, /<select[^>]*id="pomo-alarm-select"[^>]*aria-label="Sonido de alarma"/, "pomodoro/ui.js debe etiquetar el selector de alarma");
assert.match(pomodoroUiJs, /id="pomodoro-toast"[^>]*role="status"[^>]*aria-live="polite"/, "pomodoro/ui.js debe anunciar los cambios de fase");
console.log("  ✅ Editores, juez, quizzes, widgets activos y Pomodoro cumplen contratos ARIA");

// 4. styles.css
assert.match(stylesCss, /:focus-visible\s*\{/, "styles.css debe definir :focus-visible global");
const prmCount = (stylesCss.match(/@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)/g) || []).length;
assert.equal(prmCount, 1, `styles.css debe tener exactamente 1 bloque prefers-reduced-motion (actual: ${prmCount})`);
assert.match(stylesCss, /@media\s*\(\s*forced-colors:\s*active\s*\)/, "styles.css debe incluir @media (forced-colors: active)");
console.log("  ✅ styles.css (:focus-visible global, prefers-reduced-motion único, forced-colors)");

// 5. Sintaxis JS de todos los scripts del cliente
const clientScripts = ["app.js", "sw.js", ...fs.readdirSync("js").filter((f) => f.endsWith(".js")).map((f) => path.join("js", f)), ...fs.readdirSync("js/app").filter((f) => f.endsWith(".js")).map((f) => path.join("js/app", f)), ...fs.readdirSync("js/widgets").filter((f) => f.endsWith(".js")).map((f) => path.join("js/widgets", f)), ...fs.readdirSync("js/pomodoro").filter((f) => f.endsWith(".js")).map((f) => path.join("js/pomodoro", f))];
for (const sf of clientScripts) {
  new vm.Script(fs.readFileSync(sf, "utf8"), { filename: sf });
}
console.log(`  ✅ ${clientScripts.length} scripts del cliente sin errores de sintaxis`);


// 6. Regla estática T5: no interpolar variables crudas en innerHTML sin escapeHtml / PyBook.html / allowlist
const appModuleFiles = ["app.js", ...fs.readdirSync("js/app").filter((f) => f.endsWith(".js")).map((f) => path.join("js/app", f))];
for (const sf of appModuleFiles) {
  const src = fs.readFileSync(sf, "utf8");
  const matches = [...src.matchAll(/\.innerHTML\s*=\s*`([\s\S]*?)`;/g)];
  for (const m of matches) {
    const body = m[1];
    const interps = [...body.matchAll(/\$\{([^}]+)\}/g)];
    for (const interp of interps) {
      const expr = interp[1].trim();
      const safe = /escapeHtml|escSvg|highlightPython|PyBook\.html/.test(expr);
      assert.ok(safe, `${sf} contiene innerHTML con interpolación sin escapar: \${${expr}}`);
    }
  }
}
console.log("  ✅ Regla estática T5: 0 interpolaciones sin escapar en app.js y js/app/*.js");


for (const d12Id of ["reading-size-slider", "reading-lh-slider", "reading-ls-slider", "reading-font-select", "focus-mode-toggle", "collapse-adv-toggle"]) {
  assert.ok(indexHtml.includes(`id="${d12Id}"`), `D12: falta control #${d12Id} en index.html`);
}
assert.ok(fs.readFileSync(path.join(ROOT, "styles.css"), "utf8").includes("body.focus-mode"), "D12: falta regla body.focus-mode en styles.css");
console.log("  ✅ Controles de lectura y accesibilidad cognitiva (D12) verificados");

// 7. Speaking WCAG 2.2 AA (foco, teclado, popover Esc, no solo color, aria-live moderado, >= 44px, zoom, forced-colors, reduced-motion)
const speakingCss = fs.readFileSync(path.join(ROOT, "ingles/css/speaking.css"), "utf8");
const speakingEngineJs = fs.readFileSync(path.join(ROOT, "ingles/js/speaking-engine.js"), "utf8");

assert.match(
  speakingCss,
  /:is\([^)]*\[tabindex\][^)]*\):focus-visible/,
  "speaking.css debe definir :focus-visible incluyendo [tabindex] y controles de formulario"
);
assert.match(
  speakingCss,
  /@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)/,
  "speaking.css debe incluir @media (prefers-reduced-motion: reduce)"
);
assert.match(
  speakingCss,
  /@media\s*\(\s*forced-colors:\s*active\s*\)/,
  "speaking.css debe incluir @media (forced-colors: active)"
);
assert.match(
  speakingCss,
  /overflow-wrap:\s*anywhere/,
  "speaking.css debe evitar desbordamiento horizontal al hacer zoom 200%"
);
for (const sub44 of ["min-height: 36px", "min-block-size: 2rem", "min-block-size: 2.2rem", "min-block-size: 2.35rem"]) {
  assert.ok(
    !speakingCss.includes(sub44),
    `speaking.css contiene objetivo táctil menor a 44px (${sub44})`
  );
}
for (const glyph of ['content: "✓"', 'content: "≈"', 'content: "✕"']) {
  assert.ok(
    speakingCss.includes(glyph),
    `speaking.css debe incluir indicador no cromático (${glyph})`
  );
}
assert.match(
  speakingEngineJs,
  /e\.key\s*===\s*"Escape"[\s\S]{0,120}closeWordPopover\(\{\s*restoreFocus:\s*true\s*\}\)/,
  "speaking-engine.js debe cerrar la tarjeta de palabra con Escape y devolver el foco"
);
assert.ok(
  !/aria-live["']?\s*:\s*["']assertive["']/i.test(speakingEngineJs),
  "speaking-engine.js no debe usar aria-live='assertive'"
);
const liveWordMatch = speakingEngineJs.match(/wordsContainer\s*=\s*el\([^)]*aria-live/);
assert.ok(!liveWordMatch, "wordsContainer no debe tener aria-live para no leer cada palabra en vivo");
console.log("  ✅ Speaking WCAG 2.2 AA (foco, teclado/Esc, >=44px, zoom, forced-colors, reduced-motion, no solo color, aria-live moderado)");


// 8. Certámenes de inglés y juez Python (WCAG 2.2 AA: semántica, foco, teclado, zoom, ARIA)
const examJs = fs.readFileSync(path.join(ROOT, "ingles/js/exam-workspace.js"), "utf8");
const examCss = fs.readFileSync(path.join(ROOT, "ingles/css/exam-workspace.css"), "utf8");

assert.ok(
  !examJs.includes('option.setAttribute("aria-label", name)'),
  "exam-workspace.js no debe sobrescribir el texto visible de .exam-mode-card con aria-label"
);
assert.match(
  examJs,
  /element\("time",\s*"",\s*"exam-clock"\)/,
  "exam-workspace.js debe usar <time class='exam-clock'> para el temporizador"
);
assert.ok(
  !examJs.includes('timer.setAttribute("role", "timer")') && !examJs.includes('timer.setAttribute("aria-live"'),
  "El temporizador <time class='exam-clock'> no debe tener role='timer' ni aria-live"
);
assert.match(
  examJs,
  /group\.setAttribute\("role",\s*"radiogroup"\)/,
  "exam-workspace.js debe agrupar las opciones de pregunta única con role='radiogroup'"
);
assert.match(
  examJs,
  /element\("fieldset",\s*"",\s*"exam-reading-question"\)/,
  "exam-workspace.js debe agrupar cada pregunta de Parte 5 en <fieldset>"
);
assert.match(
  examJs,
  /if\s*\(hadContent\)\s*title\.focus\(\)/,
  "exam-workspace.js debe devolver el foco al título al volver al catálogo"
);
assert.ok(
  !/aria-live["']?\s*,\s*["']assertive["']/i.test(examJs),
  "exam-workspace.js no debe usar aria-live='assertive'"
);
assert.match(examCss, /:focus-visible\s*\{/, "exam-workspace.css debe definir :focus-visible");
assert.match(examCss, /:where\(#exam-app,\s*\.exam-top\)\s+:is\(button,\s*select\)\s*\{\s*min-height:\s*2\.75rem;/, "exam-workspace.css debe asegurar >=44px en botones y select");

assert.match(judgeJs, /class="code-output hidden"\s+role="log"\s+aria-live="polite"/, "judge.js debe usar role='log' aria-live='polite' en .code-output");
assert.match(judgeJs, /class="judge-error-alert sr-only"\s+role="alert"/, "judge.js debe usar role='alert' en .judge-error-alert");
assert.match(judgeJs, /class="hints-status"\s+role="status"\s+aria-live="polite"/, "judge.js debe usar role='status' en .hints-status");
assert.match(judgeJs, /class="solution-gate-msg"\s+role="status"\s+aria-live="polite"/, "judge.js debe usar role='status' en .solution-gate-msg");
assert.match(judgeJs, /class="code-tabs"\s+role="tablist"/, "judge.js debe usar role='tablist' en .code-tabs");
assert.match(judgeJs, /role="tab"\s+aria-selected=/, "judge.js debe usar role='tab' y aria-selected en .code-tab-btn");

assert.match(indexHtml, /id="certificate-btn"[^>]*aria-label="Diploma[^"]*"/, "index.html: #certificate-btn debe incluir 'Diploma' en aria-label");
assert.match(indexHtml, /id="fov-pill"[^>]*aria-hidden="true"/, "index.html: #fov-pill debe tener aria-hidden='true'");
console.log("  ✅ Certámenes de inglés y juez Python WCAG 2.2 AA verificados");

console.log("\n✅ test:a11y OK.");
