# Avisos de Terceros (`THIRD_PARTY_NOTICES`)

Este documento detalla las dependencias externas y los materiales de práctica incluidos o referenciados en `python-book-es`.

## 1. Dependencias de ejecución, tipografía y diccionarios

| Componente | Versión / Referencia | Origen | Licencia | Notas |
| --- | --- | --- | --- | --- |
| **Pyodide** | `v0.26.4` | `https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js` (`js/pyodide.worker.js`) | **MPL-2.0** (Mozilla Public License 2.0) | Incluye CPython 3.12 compilado a WebAssembly y su biblioteca estándar. |
| **JetBrains Mono** | Autoalojada local (`.woff2`) | `assets/fonts/jetbrains-mono-*.woff2` (`css/base.css`) | **SIL Open Font License 1.1** (OFL-1.1) | Fuente monoespaciada autoalojada 100 % offline para editores y bloques de código. |
| **STIX Two Text** | Autoalojada local (`.woff2`) | `assets/fonts/stix-two-text-*.woff2` (`css/base.css`) | **SIL Open Font License 1.1** (OFL-1.1) | Fuente tipográfica académica autoalojada 100 % offline para lectura principal. |
| **Noto Color Emoji** (banderas) | Copyright 2021 Google Inc. | `ingles/assets/fonts/noto-color-emoji-flags.woff2` ([texto OFL-1.1](ingles/assets/fonts/noto-color-emoji-OFL.txt)) | **SIL Open Font License 1.1** (OFL-1.1) | Subconjunto de banderas para indicadores de acento en Inglés. |
| **FreeDict eng-spa** | `2026.12.07` (WikDict / Wiktionary / DBnary) | `ingles/data/speaking-dictionary.json` (generado vía `tools/import-speaking-dictionary.py`) | **CC BY-SA 4.0** | Equivalentes inglés–español para Speaking; detalle completo en [`ingles/THIRD_PARTY_NOTICES.md`](ingles/THIRD_PARTY_NOTICES.md). |
| **Listas NGSL 1.2, NGSL-GR 1.0 y NAWL 1.2** | Browne, Culligan & Phillips | `ingles/tools/lists/` | **CC BY-SA 4.0** | Aisladas exclusivamente en herramientas internas de calibración léxica; ver [`ingles/THIRD_PARTY_NOTICES.md`](ingles/THIRD_PARTY_NOTICES.md). |

*(Las funciones de síntesis de voz y reconocimiento de voz de Inglés usan la Web Speech API local del navegador/sistema operativo del usuario, sin envío de audio a servidores propios. En desarrollo y pruebas automatizadas —no distribuidas en el sitio estático— `package.json` utiliza `playwright` [Apache-2.0] y `acorn` [MIT].)*

## 2. Archivos de práctica del Sistema de Archivos Virtual (VFS)

Los archivos precargados en `DEFAULT_VFS_FILES` (`js/pyodide.js`) son fragmentos breves creados con fines didácticos en español:

- `constantes_pi.txt`: primeros 30 dígitos decimales de $\pi$ (`3.1415926535...`), dato matemático de dominio público.
- `bitacora_python.txt`, `gatos.txt`, `perros.txt`, `text_files/saludo.txt`, `numeros.json`: ejemplos sintéticos propios del libro.
- `alicia.txt`: fragmento inicial de 2 oraciones en español inspirado en *Alice's Adventures in Wonderland* (Lewis Carroll, 1865 — obra en **dominio público**; no incluye texto ni encabezados de Project Gutenberg).

## 3. Recursos gráficos y marcas

- `assets/python-logo.png`, `assets/icon-192.png`, `assets/icon-512.png`, `assets/og-image.svg`, `assets/og-image.png`: recursos gráficos del proyecto. *"Python"* es marca registrada de la Python Software Foundation (PSF); su uso en títulos y descripciones es estrictamente nominativo para identificar el lenguaje enseñado. Para uso comercial, verificar la conformidad visual de `assets/python-logo.png` con la política de marcas de la PSF.
- Las referencias a niveles **A1–C2** siguen el estándar abierto del Marco Común Europeo de Referencia (MCER / CEFR). Los exámenes de práctica usan material 100 % original sin afiliación ni aval de entidades certificadoras externas.

## Inspiración curricular

- La progresión introductoria de temas en los módulos básicos (M1–M10: variables, listas, bucles, condicionales, diccionarios, `while`, funciones, clases, archivos y pruebas) sigue la secuencia didáctica habitual de textos introductorios de Python como *Python Crash Course* (Eric Matthes, No Starch Press). Todo el código, las explicaciones, los contextos locales y los conjuntos de pruebas han sido redactados y adaptados en español para uso educativo local.

## 4. Lecturas literarias C2 de dominio público

Los capítulos y poemas reproducen el texto histórico en inglés. Se han retirado las cabeceras y pies de la edición digital, los números de verso usados como anotación editorial y las llamadas a ilustraciones. Las glosas y los comentarios de lectura son material didáctico original. Entre el fallecimiento de cada autor y la publicación de estas lecciones han transcurrido más de 75 años.

| Lección | Autor y fechas | Obra, año y selección | Texto y cotejo |
| --- | --- | --- | --- |
| C2-U2-L1 | Jane Austen (1775–1817) | *Pride and Prejudice* (1813), capítulo XXXIV íntegro | [Transcripción](https://www.gutenberg.org/ebooks/1342) · [Fechas y obras](https://en.wikisource.org/wiki/Author:Jane_Austen) |
| C2-U2-L2 y repaso 1 | Charles Dickens (1812–1870) | *Great Expectations* (1860–1861, en volumen en 1861), capítulo I íntegro en U2 y sus tres párrafos iniciales en el repaso | [Transcripción](https://www.gutenberg.org/ebooks/1400) · [Fechas y obras](https://en.wikisource.org/wiki/Author:Charles_John_Huffam_Dickens) |
| C2-U2-L3 | Mary Wollstonecraft Shelley (1797–1851) | *Frankenstein; or, The Modern Prometheus* (1818), capítulo XII de la revisión de 1831, íntegro | [Transcripción cotejada con la edición de 1831](https://www.gutenberg.org/ebooks/42324) · [Fechas y obras](https://en.wikisource.org/wiki/Author:Mary_Wollstonecraft_Shelley) |
| C2-U3-L1 y repaso 1 | William Blake (1757–1827) | *The Lamb*, de *Songs of Innocence* (1789); *The Tyger* y *London*, de *Songs of Experience* (1794). La transcripción titula «The Tiger» al segundo poema. La antología añade *Holy Thursday* de cada serie (1789 y 1794), y *The Little Girl Lost*, *The Little Girl Found* y *A Poison Tree* (1794), completos y de la misma transcripción. El repaso vuelve a incluir *London*. | [Transcripción](https://www.gutenberg.org/ebooks/1934) · [Edición histórica, Library of Congress](https://www.loc.gov/item/48031329/) |
| C2-U3-L2 | John Keats (1795–1821) | *Ode to a Nightingale* (1819) y *Ode on a Grecian Urn* (1820), ambas recogidas en el volumen de 1820. Se sigue la transcripción de la edición de Margaret Robertson (1909). | [Transcripción](https://www.gutenberg.org/ebooks/23684) · [Cotejo de Nightingale](https://rpo.library.utoronto.ca/content/ode-nightingale) · [Cotejo de Grecian Urn](https://rpo.library.utoronto.ca/content/ode-grecian-urn) |
| C2-U3-L3 | Emily Dickinson (1830–1886) | *The Chariot* («Because I could not stop for Death», 1890), *Hope* («Hope is the thing with feathers», 1891) y *Dying* («I heard a fly buzz when I died», 1896). La antología añade «I felt a funeral in my brain», «There's a certain slant of light», «I died for beauty, but was scarce», «As imperceptibly as grief», «I measure every grief I meet», «A bird came down the walk» y «The soul selects her own society», completos en las ediciones póstumas de las Series I–III (1890–1896). Se reproducen las lecturas de esa transcripción histórica. | [Transcripción de las tres series](https://www.gutenberg.org/ebooks/12242) · [Bibliografía y cotejo](https://rpo.library.utoronto.ca/poets/dickinson-emily) |

## 5. Discursos históricos C2 de dominio público

Se reproducen los discursos o selecciones en su inglés histórico. Los ensayos de análisis son originales. La selección de Douglass indica dónde se ha omitido un párrafo del extracto publicado por el autor.

| Lección | Autor y fechas | Obra y edición de referencia | Texto y cotejo |
| --- | --- | --- | --- |
| C2-U4-L1 | Abraham Lincoln (1809–1865) | *Gettysburg Address* (19 de noviembre de 1863) y *Second Inaugural Address* (4 de marzo de 1865), íntegros según la transcripción de la recopilación editada por Arthur Brooks Lapsley | [Recopilación digital](https://www.gutenberg.org/cache/epub/3253/pg3253.txt) · [Gettysburg, Library of Congress](https://www.loc.gov/exhibits/gettysburg-address/) · [Segundo discurso inaugural, Library of Congress](https://www.loc.gov/resource/mal.4361300/?st=text) |
| C2-U4-L2 | Frederick Douglass (1818–1895) | *What to the Slave Is the Fourth of July?*, oración del 5 de julio de 1852. Dos selecciones del extracto publicado en *My Bondage and My Freedom* (1855) | [Transcripción digital](https://www.gutenberg.org/ebooks/202) · [Extracto de 1855, UCSB](https://www.presidency.ucsb.edu/documents/what-the-slave-the-fourth-july) · [Fechas, Library of Congress](https://www.loc.gov/collections/frederick-douglass-papers/articles-and-essays/frederick-douglass-timeline/) |

### ts-fsrs (`ingles/js/vendor/ts-fsrs.umd.js`)
- **Versión:** 6.0.1 (incluye `@open-spaced-repetition/srs-kit` 1.0.1 empaquetado).
- **Licencia:** MIT (`ts-fsrs`) y BSD-3-Clause (`@open-spaced-repetition/srs-kit`).
- **Uso:** planificador FSRS en el navegador para el módulo de tarjetas de repaso (`ingles/js/anki-scheduler.js`).

### fflate (`ingles/js/vendor/fflate.umd.js`)
- **Versión:** 0.8.2.
- **Licencia:** MIT.
- **Uso:** descompresión ZIP en el navegador para importar paquetes `.apkg` (`ingles/js/anki-apkg.js`).

### fzstd (`ingles/js/vendor/fzstd.umd.js`)
- **Versión:** 0.1.1.
- **Licencia:** MIT.
- **Uso:** descompresión Zstandard en el navegador para paquetes `.apkg` modernos `collection.anki21b` (`ingles/js/anki-apkg.js`).

### sql.js (`ingles/js/vendor/sql-wasm.js`, `ingles/js/vendor/sql-wasm.wasm`)
- **Versión:** 1.12.0.
- **Licencia:** MIT (SQLite en dominio público compilado a WebAssembly).
- **Uso:** lectura local de bases SQLite dentro de paquetes `.apkg` en Web Worker (`ingles/js/anki-worker.js`).
