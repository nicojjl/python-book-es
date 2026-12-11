import assert from "node:assert/strict";
import fs from "node:fs";

const css = fs.readFileSync("styles.css", "utf8");

function parseLuminance(hex) {
  const h = hex.replace("#", "").trim();
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const rgb = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrastRatio(hexA, hexB) {
  const l1 = parseLuminance(hexA);
  const l2 = parseLuminance(hexB);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function extractThemeVarsFrom(sourceCss, themeSelector) {
  const idx = sourceCss.indexOf(themeSelector);
  assert.ok(idx !== -1, `No se encontró el bloque de tema: ${themeSelector}`);
  const start = sourceCss.indexOf("{", idx);
  const end = sourceCss.indexOf("}", start);
  const block = sourceCss.slice(start + 1, end);
  const vars = {};
  for (const m of block.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\s*;/g)) {
    vars[m[1]] = m[2];
  }
  return vars;
}

function extractThemeVars(themeSelector) {
  return extractThemeVarsFrom(css, themeSelector);
}

const themes = [
  { name: "paper", sel: '[data-theme="paper"]' },
  { name: "light", sel: '[data-theme="light"]' },
  { name: "coal", sel: '[data-theme="coal"]' },
  { name: "ayu", sel: '[data-theme="ayu"]' },
];

console.log("=== TESTS DE CONTRASTE WCAG 2.2 AA (4 TEMAS) ===");

for (const t of themes) {
  const v = extractThemeVars(t.sel);
  const pairs = [
    ["--fg vs --bg", v["--fg"], v["--bg"], 4.5],
    ["--fg-muted vs --bg", v["--fg-muted"], v["--bg"], 4.5],
    ["--accent-link vs --bg", v["--accent-link"], v["--bg"], 4.5],
    ["--accent-link vs --callout-bg", v["--accent-link"], v["--callout-bg"], 4.5],
    ["--sidebar-fg vs --sidebar-bg", v["--sidebar-fg"], v["--sidebar-bg"], 4.5],
    ["--code-fg vs --code-card-bg", v["--code-fg"], v["--code-card-bg"], 4.5],
    ["--output-fg vs --output-bg", v["--output-fg"], v["--output-bg"], 4.5],
    ["--control-border vs --bg", v["--control-border"], v["--bg"], 3.0],
    ["--control-border vs --code-card-bg", v["--control-border"], v["--code-card-bg"], 3.0],
  ];

  for (const [label, fg, bg, minRatio] of pairs) {
    assert.ok(fg && bg, `${t.name}: falta variable en ${label}`);
    const ratio = contrastRatio(fg, bg);
    assert.ok(
      ratio >= minRatio,
      `${t.name} ${label}: ${ratio.toFixed(2)}:1 < ${minRatio}:1 (${fg} sobre ${bg})`
    );
  }
  console.log(`  ✅ Tema ${t.name}: 9/9 pares de contraste cumplen WCAG AA`);
}


for (const reqVar of ["--reading-font-size", "--reading-line-height", "--reading-letter-spacing", "--reading-font-family"]) {
  assert.ok(css.includes(reqVar), `Falta variable de lectura D12 en styles.css: ${reqVar}`);
}
console.log("  ✅ Variables tipográficas de lectura D12 verificadas en styles.css");

const inglesThemesCss = fs.readFileSync("ingles/css/themes.css", "utf8");
console.log("\n=== TESTS DE CONTRASTE SPEAKING (VERDE / AMARILLO / ROJO EN 4 TEMAS) ===");

for (const t of themes) {
  const v = extractThemeVarsFrom(inglesThemesCss, t.sel);
  const speakingPairs = [
    ["--fg vs --bg", v["--fg"], v["--bg"], 4.5],
    ["--fg-muted vs --bg", v["--fg-muted"], v["--bg"], 4.5],
    ["--accent-link vs --bg", v["--accent-link"], v["--bg"], 4.5],
    ["--success (verde) vs --bg", v["--success"], v["--bg"], 4.5],
    ["--success (verde) vs --code-card-bg", v["--success"], v["--code-card-bg"], 4.5],
    ["--success (verde) vs --success-bg", v["--success"], v["--success-bg"], 4.5],
    ["--warn (amarillo) vs --bg", v["--warn"], v["--bg"], 4.5],
    ["--warn (amarillo) vs --code-card-bg", v["--warn"], v["--code-card-bg"], 4.5],
    ["--warn (amarillo) vs --warn-bg", v["--warn"], v["--warn-bg"], 4.5],
    ["--danger (rojo) vs --bg", v["--danger"], v["--bg"], 4.5],
    ["--danger (rojo) vs --code-card-bg", v["--danger"], v["--code-card-bg"], 4.5],
    ["--danger (rojo) vs --danger-bg", v["--danger"], v["--danger-bg"], 4.5],
  ];

  for (const [label, fg, bg, minRatio] of speakingPairs) {
    assert.ok(fg && bg, `ingles/css/themes.css ${t.name}: falta variable en ${label}`);
    const ratio = contrastRatio(fg, bg);
    assert.ok(
      ratio >= minRatio,
      `ingles ${t.name} ${label}: ${ratio.toFixed(2)}:1 < ${minRatio}:1 (${fg} sobre ${bg})`
    );
  }
  console.log(`  ✅ Speaking tema ${t.name}: 12/12 pares (incluyendo verde/amarillo/rojo) >= 4.5:1`);
}

console.log("\n✅ test:contrast OK.");
