# Avisos de Terceros (`THIRD_PARTY_NOTICES`)

## 1. Tipografía local autoalojada (`../assets/fonts/`)
- **STIX Two Text** (`../assets/fonts/stix-two-text-latin-*.woff2` y `../assets/fonts/stix-two-text-latin-ext-*.woff2`, 8 archivos) — **SIL Open Font License 1.1 (OFL-1.1)**.
- **JetBrains Mono** (`../assets/fonts/jetbrains-mono-latin-*.woff2` y `../assets/fonts/jetbrains-mono-latin-ext-*.woff2`, 6 archivos) — **SIL Open Font License 1.1 (OFL-1.1)**.

## 2. Listas de frecuencia léxica empaquetadas y previstas para calibración
Las listas empaquetadas en `ingles/tools/lists/` se mantienen aisladas exclusivamente para herramientas de validación/calibración, separadas del contenido textual original del curso y respetando su licencia correspondiente:
- **New General Service List (NGSL 1.2)** — Browne, C., Culligan, B., & Phillips, J. — **CC BY-SA 4.0** (`https://creativecommons.org/licenses/by-sa/4.0/`, fuente oficial: `https://www.newgeneralservicelist.com/`).
  - Archivos empaquetados: `ingles/tools/lists/NGSL_1.2_stats.csv` (2.809 lemas, SHA-256 `2098bab8955a120a9766c6282a51d7d578c6cb0a7d946600d2ffb73ba25a0b44`) y derivación normalizada `ingles/tools/lists/ngsl-1.2.json` bajo la misma licencia **CC BY-SA 4.0**.
- **NGSL-Graded Reader (NGSL-GR 1.0)** — Browne, C., & Culligan, B. (2024) — **CC BY-SA 4.0** (`https://creativecommons.org/licenses/by-sa/4.0/`, fuente oficial: `https://www.newgeneralservicelist.com/ngsl-graded-reader`).
  - Archivos empaquetados: `ingles/tools/lists/NGSL-GR_rank.csv` (5050 lemas, SHA-256 `5c4f7bb84b5d74d7481d43483b811f1591bd667b86a6131f1566fdf07cade91e`) y derivación normalizada `ingles/tools/lists/ngsl-gr-1.0.json` bajo la misma licencia **CC BY-SA 4.0**.
- **New Academic Word List (NAWL)** — Browne, C., Culligan, B., & Phillips, J. — **CC BY-SA 4.0** (prevista para calibración B2–C2).

## 3. Componentes reutilizados de `python-book-es`
- `js/storage.js`, `js/eval.js` y `css/base.css` (temas WCAG 2.2 AA `paper`, `light`, `coal`, `ayu`).
