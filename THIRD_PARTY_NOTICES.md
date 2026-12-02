# Avisos de Terceros (`THIRD_PARTY_NOTICES`)

Este documento detalla las dependencias externas y los materiales de práctica incluidos o referenciados en `python-book-es`.

## 1. Dependencias de ejecución y tipografía (CDN)

| Componente | Versión / Referencia | Origen | Licencia | Notas |
| --- | --- | --- | --- | --- |
| **Pyodide** | `v0.26.4` | `https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js` (`js/pyodide.worker.js`) | **MPL-2.0** (Mozilla Public License 2.0) | Incluye CPython 3.12 compilado a WebAssembly y su biblioteca estándar. |
| **JetBrains Mono** | Autoalojada local (`.woff2`) | `assets/fonts/JetBrainsMono-*.woff2` (`css/base.css`) | **SIL Open Font License 1.1** (OFL-1.1) | Fuente monoespaciada autoalojada 100 % offline para editores y bloques de código. |
| **STIX Two Text** | Autoalojada local (`.woff2`) | `assets/fonts/STIXTwoText-*.woff2` (`css/base.css`) | **SIL Open Font License 1.1** (OFL-1.1) | Fuente tipográfica académica autoalojada 100 % offline para lectura principal. |

*(No se utilizan otras librerías de `unpkg`, `cdnjs` ni paquetes externos en `package.json`.)*

---

## 2. Archivos de práctica del Sistema de Archivos Virtual (VFS)

Los archivos precargados en `DEFAULT_VFS_FILES` (`js/pyodide.js`) son fragmentos breves creados con fines didácticos en español:

- `constantes_pi.txt`: primeros 30 dígitos decimales de $\pi$ (`3.1415926535...`), dato matemático de dominio público.
- `bitacora_python.txt`, `gatos.txt`, `perros.txt`, `text_files/saludo.txt`, `numeros.json`: ejemplos sintéticos propios del libro.
- `alicia.txt`: fragmento inicial de 2 oraciones en español inspirado en *Alice's Adventures in Wonderland* (Lewis Carroll, 1865 — obra en **dominio público**; no incluye texto ni encabezados de Project Gutenberg).

---

## 3. Recursos gráficos propios

- `assets/python-logo.png`, `assets/icon-192.png`, `assets/icon-512.png`, `assets/og-image.svg`, `assets/og-image.png`: recursos generados para el proyecto.

## Inspiración curricular

- La progresión introductoria de temas en los módulos básicos (M1–M10: variables, listas, bucles, condicionales, diccionarios, `while`, funciones, clases, archivos y pruebas) sigue la secuencia didáctica habitual de textos introductorios de Python como *Python Crash Course* (Eric Matthes, No Starch Press). Todo el código, las explicaciones, los contextos locales y los conjuntos de pruebas han sido redactados y adaptados en español para uso educativo local.
