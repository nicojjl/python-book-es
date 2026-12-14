# Avisos de Terceros (`THIRD_PARTY_NOTICES`)

## 1. Tipografía local autoalojada (`../assets/fonts/`)
- **STIX Two Text** (`../assets/fonts/stix-two-text-latin-*.woff2` y `../assets/fonts/stix-two-text-latin-ext-*.woff2`, 8 archivos) — **SIL Open Font License 1.1 (OFL-1.1)**.
- **JetBrains Mono** (`../assets/fonts/jetbrains-mono-latin-*.woff2` y `../assets/fonts/jetbrains-mono-latin-ext-*.woff2`, 6 archivos) — **SIL Open Font License 1.1 (OFL-1.1)**.
- **Noto Color Emoji**, subconjunto de banderas, Copyright 2021 Google Inc. ([fuente original](https://fonts.google.com/specimen/Noto+Color+Emoji), [WOFF2 local](assets/fonts/noto-color-emoji-flags.woff2), [OFL-1.1](assets/fonts/noto-color-emoji-OFL.txt)).

## 2. Listas de frecuencia léxica para calibración
Las listas empaquetadas en `ingles/tools/lists/` se mantienen aisladas exclusivamente para herramientas de validación/calibración, separadas del contenido textual original del curso y respetando su licencia correspondiente:
- **New General Service List (NGSL 1.2)** — Browne, C., Culligan, B., & Phillips, J. — **CC BY-SA 4.0** (`https://creativecommons.org/licenses/by-sa/4.0/`, fuente oficial: `https://www.newgeneralservicelist.com/`).
  - Archivos empaquetados: `ingles/tools/lists/NGSL_1.2_stats.csv` (2.809 lemas, SHA-256 `2098bab8955a120a9766c6282a51d7d578c6cb0a7d946600d2ffb73ba25a0b44`) y derivación normalizada `ingles/tools/lists/ngsl-1.2.json` bajo la misma licencia **CC BY-SA 4.0**.
- **NGSL-Graded Reader (NGSL-GR 1.0)** — Browne, C., & Culligan, B. (2024) — **CC BY-SA 4.0** (`https://creativecommons.org/licenses/by-sa/4.0/`, fuente oficial: `https://www.newgeneralservicelist.com/ngsl-graded-reader`).
  - Archivos empaquetados: `ingles/tools/lists/NGSL-GR_rank.csv` (5050 lemas, SHA-256 `5c4f7bb84b5d74d7481d43483b811f1591bd667b86a6131f1566fdf07cade91e`) y derivación normalizada `ingles/tools/lists/ngsl-gr-1.0.json` bajo la misma licencia **CC BY-SA 4.0**.
- **New Academic Word List (NAWL 1.2)** — Charles Browne, Brent Culligan y Joseph Phillips. Se usa para calibración B2–C2. [Proyecto original](https://www.newgeneralservicelist.com/new-academic-word-list) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
  - `ingles/tools/lists/nawl-1.2.json` contiene las 957 entradas oficiales. Se extrajeron las entradas alfabéticas, se pasaron a minúsculas y se guardaron como JSON bajo la misma licencia. El SHA-256 del archivo fuente es `88a99099e10010ea40992cca4a5119102d05a0f2888ee5d43d4c8b4afd597fef`. [Archivo original](https://www.newgeneralservicelist.com/s/NAWL_12_alphabetized_description.txt)

## 3. Componentes reutilizados de `python-book-es`
- `js/storage.js`, `js/eval.js` y `css/base.css` (temas WCAG 2.2 AA `paper`, `light`, `coal`, `ayu`).

## Lecturas C2 de dominio público

Las atribuciones de autor, obra, año y edición de los capítulos y poemas se encuentran en el [aviso general de terceros](../THIRD_PARTY_NOTICES.md#4-lecturas-literarias-c2-de-dominio-público). Los mínimos de cobertura léxica se ajustan por lección al conservar el vocabulario y la puntuación históricos. El recuento de extensión en las lecciones de poesía incluye el comentario de lectura en inglés.

Los discursos históricos de Lincoln y Douglass tienen sus versiones y fuentes en el [aviso general de terceros](../THIRD_PARTY_NOTICES.md#5-discursos-históricos-c2-de-dominio-público). U4 conserva la transcripción histórica y usa mínimos léxicos específicos para esas dos lecciones.

## Papers C2-U7

Los tres papers, sus arquitecturas, demostraciones, trazas y ejemplos son originales del curso. Las cifras se presentan como simulaciones. Las lecturas no incorporan texto ni figuras de artículos de terceros.

## Diccionario inglés–español de Speaking

`ingles/data/speaking-dictionary.json` adapta **FreeDict eng-spa 2026.12.07**, preparado por Karl Bartel y WikDict (2014–2026) a partir de Wiktionary (sus colaboradores, 2002–2026), mediante DBnary. [Archivo fuente y créditos originales](https://download.freedict.org/dictionaries/eng-spa/2026.12.07/freedict-eng-spa-2026.12.07.src.tar.xz) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

El JSON conserva hasta tres equivalentes breves de las palabras usadas en Speaking. Cuando una forma flexionada remite a una sola entrada compatible, indica la palabra base. La adaptación se distribuye bajo CC BY-SA 4.0. Para regenerarla, extrae `eng-spa/eng-spa.tei` del archivo fuente y ejecuta `python tools/import-speaking-dictionary.py ruta/al/eng-spa.tei`.

## Síntesis de voz pregenerada (`ingles/audio/exams/*.mp3`)

Las pistas de audio pregeneradas en `ingles/audio/exams/` fueron sintetizadas con **Piper TTS** (licencia MIT) y mezcladas con ruido ambiente sutil mediante **FFmpeg** (herramienta de compilación local; los archivos resultantes son MP3 estándar).

Modelos de voz neuronal utilizados (`rhasspy/piper-voices`):
- `en_GB-alba-medium` (`en-GB`) — **CC BY 4.0** (`https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/alba/medium`)
- `en_GB-cori-medium` (`en-GB`) — **CC BY 4.0** (`https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/cori/medium`)
- `en_US-joe-medium` (`en-US`) — **CC0 1.0** (`https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/joe/medium`)
- `en_US-libritts_r-medium` (`en-US`) — **CC BY 4.0** (`https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/libritts_r/medium`)

Cuando el audio pregenerado no esté disponible o falle la reproducción, la aplicación utiliza `window.speechSynthesis` del navegador como respaldo local.
