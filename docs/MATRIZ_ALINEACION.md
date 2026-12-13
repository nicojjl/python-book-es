# Matriz de Alineación Constructiva y Carga Cognitiva (`python-book-es`)

> **Alcance:** 26 módulos de Python (`M0`–`M18`, 4 rutas `mdb`/`mauto`/`mweb`/`mdatos`, `mportafolio`, `mdiag`, `mexam`) + `portada` (`165` capítulos, `376` ejercicios, `446` playgrounds).
> **Salida tabular completa:** [`docs/matriz-alineacion.csv`](matriz-alineacion.csv) (incluye los objetivos declarados completos por lección).
> **Estado:** solo diagnóstico; **ninguna lección fue modificada**.

---

## 1. Resumen Ejecutivo

- **Capítulos auditados:** `165` (`141` con objetivos declarados en `.lesson-meta-objectives`; `24` sin objetivos: `portada`, `m0-diagnostico` y `22` páginas `*-resumen`).
- **Distribución Bloom revisada (sobre `476` objetivos):** **Recordar** `27`, **Comprender** `211`, **Aplicar** `151`, **Analizar** `29`, **Evaluar** `21`, **Crear** `37`.
- **Defectos detectados:**
  - `USO_PREMATURO`: **5** capítulos (`13` ocurrencias AST en playgrounds, starters y soluciones).
  - `ACT_SIN_OBJETIVO`: **20** capítulos (`1` lección con playground opcional fuera de objetivos en `m1-leccion-1`, más `m0-diagnostico` y `18` capítulos `*-resumen` que incluyen quizzes/playgrounds sin `.lesson-meta-objectives`).
  - `OBJ_SIN_ACTIVIDAD`: **0** capítulos (todas las lecciones con objetivos prácticos tienen al menos un playground, ejercicio o widget; `mexam-competencias` usa paneles interactivos de Leitner y respaldo JSON).
- **Sobrecarga cognitiva (percentil > 90 del libro):** **40** capítulos superan al menos un umbral (`palabras >= 1250`, `código >= 100 L`, `actividades >= 15` o `conceptos >= 55`).

## 2. Metodología y Umbrales

1. **Taxonomía de Bloom revisada:** clasificación automática por verbo rector en español de cada `<li>` en `.lesson-meta-objectives` (`Recordar` → `Comprender` → `Aplicar` → `Analizar` → `Evaluar` → `Crear`).
2. **Criterios de defecto:**
   - `OBJ_SIN_ACTIVIDAD`: objetivo declarado de nivel `Aplicar+` sin playground, ejercicio ni widget que lo practique, o lección con objetivos sin actividades.
   - `ACT_SIN_OBJETIVO`: actividad presente en un capítulo sin objetivos declarados, o playground/ejercicio cuyo constructo no corresponde a los objetivos declarados.
   - `USO_PREMATURO`: escaneo AST (`ast.parse`) sobre `playgrounds`, `starterCode` y `solution` de `M0`–`M18` frente al mapa oficial de `docs/AUDITORIA_M1_M12.md` y `tools/test-concept-order.mjs`.
3. **Umbral de sobrecarga cognitiva (calibrado sobre p90 del corpus):**
   - Prosa visible `>= 1250` palabras (mediana `1107`, p90 `1237`).
   - Código (playgrounds + bloques `<pre>` + `starterCode`) `>= 100` líneas (mediana `42`, p90 `83`).
   - Actividades totales `>= 15` o términos técnicos únicos en prosa `>= 55`.

## 3. Diagnóstico de Defectos

### 3.1 Usos prematuros detectados por AST (`USO_PREMATURO`)

| Capítulo | Ubicación / Artefacto | Concepto prematuro | Enseñado formalmente en |
| :--- | :--- | :--- | :--- |
| `m0-leccion-4` | playground `verificar_python.py` | `import` | M7-L6 (`m7-leccion-6`) |
| `m0-leccion-4` | starterCode `ej-m0-4-1` | `import` | M7-L6 (`m7-leccion-6`) |
| `m0-leccion-4` | solution `ej-m0-4-1` | `import` | M7-L6 (`m7-leccion-6`) |
| `m0-leccion-4` | starterCode `ej-m0-4-2` | `import` | M7-L6 (`m7-leccion-6`) |
| `m0-leccion-4` | solution `ej-m0-4-2` | `import` | M7-L6 (`m7-leccion-6`) |
| `m0-leccion-4` | starterCode `ej-m0-4-3` | `import` | M7-L6 (`m7-leccion-6`) |
| `m0-leccion-4` | solution `ej-m0-4-3` | `import` | M7-L6 (`m7-leccion-6`) |
| `m1-leccion-1` | playground `inspeccionar_bytecode.py` | `import` | M7-L6 (`m7-leccion-6`) |
| `m5-leccion-4` | playground `deepcopy_demo.py` | `import` | M7-L6 (`m7-leccion-6`) |
| `m5-leccion-4` | starterCode `ej-m5-p12` | `import` | M7-L6 (`m7-leccion-6`) |
| `m5-leccion-4` | solution `ej-m5-p12` | `import` | M7-L6 (`m7-leccion-6`) |
| `m9-leccion-2` | solution `ej-m9-p5` | `try` | M9-L3 (`m9-leccion-3`) |
| `m9-leccion-3` | solution `ej-m9-p8` | `comprensiones` | M11-L2 (`m11-leccion-2`) |

> **Hallazgo adicional sobre `docs/AUDITORIA_M1_M12.md`:** además de los 3 casos ya conocidos (`m1-leccion-1` `inspeccionar_bytecode.py` y `m5-leccion-4` `deepcopy_demo.py` / `ej-m5-p12`), al extender el escaneo AST a `M0` y a las `solution` de todos los ejercicios aparecen `import sys` en `m0-leccion-4` (`ej-m0-4-1..3`, pre-cargado en el starter), `try` en `solution` de `ej-m9-p5` (`m9-leccion-2`, antes de `M9-L3`) y `comprensiones` en `solution` de `ej-m9-p8` (`m9-leccion-3`, antes de `M11-L2`).

### 3.2 Actividades sin objetivo declarado (`ACT_SIN_OBJETIVO`)

- **`m1-leccion-1`:** el bloque opcional `<details class="under-the-hood">` (`inspeccionar_bytecode.py`) introduce `import dis`, `import sys` y `dis.dis()`, que no corresponden a los 4 objetivos de la lección.
- **`m0-diagnostico` y `m1-resumen`..`m18-resumen` (19 capítulos):** contienen quizzes de repaso/diagnóstico (y en `*-resumen` enlazan a certámenes) sin bloque `.lesson-meta-objectives`. Los resúmenes de las 4 rutas (`mdb-resumen`, `mauto-resumen`, `mweb-resumen`, `mdatos-resumen`) no tienen quizzes ni objetivos.

## 4. Lecciones con Sobrecarga Cognitiva (Sobre Umbral)

Se detectaron **40** capítulos que superan el umbral en al menos un eje:

| Módulo | Capítulo | Palabras | Código (L) | Actividades | Conceptos | Motivo(s) |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `mod-1` | `m1-leccion-1` | 1303 | 26 | 13 | 41 | palabras=1303>=1250 |
| `mod-1` | `m1-leccion-3` | 1067 | 36 | 16 | 62 | actividades=16>=15; conceptos=62>=55 |
| `mod-1` | `m1-leccion-4` | 1190 | 28 | 14 | 64 | conceptos=64>=55 |
| `mod-2` | `m2-leccion-1` | 1172 | 28 | 12 | 65 | conceptos=65>=55 |
| `mod-3` | `m3-leccion-3` | 1227 | 29 | 17 | 59 | actividades=17>=15; conceptos=59>=55 |
| `mod-3` | `m3-leccion-4` | 1119 | 24 | 12 | 57 | conceptos=57>=55 |
| `mod-4` | `m4-leccion-2` | 1215 | 32 | 11 | 64 | conceptos=64>=55 |
| `mod-5` | `m5-leccion-2` | 1137 | 37 | 13 | 57 | conceptos=57>=55 |
| `mod-5` | `m5-leccion-4` | 1151 | 74 | 16 | 42 | actividades=16>=15 |
| `mod-9` | `m9-leccion-3` | 1220 | 55 | 16 | 39 | actividades=16>=15 |
| `mod-11` | `m11-leccion-2` | 1225 | 40 | 15 | 56 | actividades=15>=15; conceptos=56>=55 |
| `mod-11` | `m11-leccion-3` | 1232 | 44 | 13 | 60 | conceptos=60>=55 |
| `mod-12` | `m12-proyecto-4` | 1059 | 107 | 11 | 35 | código=107L>=100 |
| `mod-13` | `m13-leccion-1` | 1267 | 70 | 12 | 65 | palabras=1267>=1250; conceptos=65>=55 |
| `mod-13` | `m13-l2` | 1277 | 61 | 10 | 87 | palabras=1277>=1250; conceptos=87>=55 |
| `mod-13` | `m13-leccion-2` | 1189 | 63 | 10 | 59 | conceptos=59>=55 |
| `mod-13` | `m13-proyecto-minibanco` | 1452 | 118 | 14 | 60 | palabras=1452>=1250; código=118L>=100; conceptos=60>=55 |
| `mod-14` | `m14-leccion-4` | 1224 | 44 | 10 | 63 | conceptos=63>=55 |
| `mod-14` | `m14-proyecto-minibanco-v2` | 1443 | 176 | 13 | 62 | palabras=1443>=1250; código=176L>=100; conceptos=62>=55 |
| `mod-15` | `m15-leccion-3` | 1206 | 44 | 11 | 65 | conceptos=65>=55 |
| `mod-15` | `m15-proyecto-minibanco-v3` | 1379 | 79 | 12 | 43 | palabras=1379>=1250 |
| `mod-16` | `m16-leccion-2` | 1181 | 148 | 12 | 45 | código=148L>=100 |
| `mod-16` | `m16-l3` | 1274 | 73 | 10 | 44 | palabras=1274>=1250 |
| `mod-16` | `m16-leccion-4` | 1167 | 125 | 12 | 26 | código=125L>=100 |
| `mod-16` | `m16-proyecto-minibanco-v4` | 1340 | 80 | 13 | 38 | palabras=1340>=1250 |
| `mod-17` | `m17-leccion-2` | 1223 | 42 | 11 | 55 | conceptos=55>=55 |
| `mod-17` | `m17-proyecto-minibanco-v5` | 1335 | 126 | 10 | 31 | palabras=1335>=1250; código=126L>=100 |
| `mod-18` | `m18-proyecto-minibanco-v6` | 1286 | 139 | 10 | 25 | palabras=1286>=1250; código=139L>=100 |
| `mdb` | `mdb-proyecto-minibanco-v7` | 1333 | 154 | 11 | 30 | palabras=1333>=1250; código=154L>=100 |
| `mauto` | `mauto-leccion-5` | 1131 | 111 | 10 | 21 | código=111L>=100 |
| `mauto` | `mauto-proyecto-minibanco-v8` | 1358 | 142 | 11 | 39 | palabras=1358>=1250; código=142L>=100 |
| `mweb` | `mweb-proyecto-minibanco-v9` | 1365 | 129 | 11 | 37 | palabras=1365>=1250; código=129L>=100 |
| `mdatos` | `mdatos-proyecto-minibanco-v10` | 1261 | 101 | 11 | 29 | palabras=1261>=1250; código=101L>=100 |
| `mportafolio` | `mportafolio-guia` | 1281 | 87 | 12 | 26 | palabras=1281>=1250 |
| `mdiag` | `mdiag-inicial` | 1109 | 19 | 20 | 21 | actividades=20>=15 |
| `mexam` | `mexam-fundamentos` | 1039 | 15 | 16 | 17 | actividades=16>=15 |
| `mexam` | `mexam-programador` | 1086 | 20 | 16 | 15 | actividades=16>=15 |
| `mexam` | `mexam-profesional` | 1097 | 19 | 16 | 15 | actividades=16>=15 |
| `mexam` | `mexam-algoritmico` | 1101 | 17 | 16 | 8 | actividades=16>=15 |
| `mexam` | `mexam-experto` | 1206 | 20 | 16 | 15 | actividades=16>=15 |

## 5. Lista Priorizada de Cambios (Propuesta para Bloque B)

| Prioridad | Alcance | Cambio propuesto | Justificación |
| :---: | :--- | :--- | :--- |
| **P0** | `m5-leccion-4` (`ej-m5-p12`, `deepcopy_demo.py`) | Enseñar explícitamente `from copy import deepcopy` o mover el ejercicio de copia profunda después de `M7-L6` (`import`). | Único ejercicio evaluado en M1–M12 cuyo `starterCode` y `solution` exigen `import` antes de `M7-L6`. |
| **P0** | `m9-leccion-2` (`ej-m9-p5`) y `m9-leccion-3` (`ej-m9-p8`) | Reescribir la solución oficial de `ej-m9-p5` sin `try` (usando `Path.exists()` ya visto en `M9-L1/L2`) y la de `ej-m9-p8` sin comprensión de listas (usando `for` + `.append()`). | Evita que las soluciones modelo usen constructos enseñados después (`M9-L3` y `M11-L2`). |
| **P1** | `m1-leccion-1` (`inspeccionar_bytecode.py`) | Convertir el bloque *under-the-hood* en texto/salida ilustrada sin `import dis`/`sys` ejecutable, o declararlo explícitamente como demostración pasiva sin `import` en playground. | Elimina el uso prematuro de `import` en la primera lección del curso y reduce la sobrecarga (`1303` palabras). |
| **P1** | `m0-leccion-4` (`ej-m0-4-1..3`) | Documentar que `import sys` viene pre-escrito como plantilla fija o sustituir la verificación de versión por literales/variables sin `import` si se busca pureza estricta pre-M7. | `m0-leccion-4` introduce el entorno con `import sys` en los 3 starters antes de `M7-L6`. |
| **P2** | `m14-proyecto-minibanco-v2`, `mdb-proyecto-minibanco-v7`, `m16-leccion-2`, `m13-proyecto-minibanco` | Dividir o aligerar código inicial y prosa en los 4 picos más altos de carga cognitiva (`1452` palabras / `176 L` de código). | Superan simultáneamente el p90 en palabras, líneas de código y conceptos únicos. |
| **P2** | `m13-l2`, `m1-leccion-3`, `m1-leccion-4`, `m2-leccion-1`, `m4-leccion-2`, `m15-leccion-3` | Reducir términos técnicos simultáneos (`>= 59` conceptos únicos en una sola lección) moviendo detalles secundarios a `under-the-hood` o a la lección siguiente. | Concentran la mayor densidad terminológica del curso introductorio y avanzado. |
| **P3** | `m1-resumen`..`m18-resumen` vs `mdb..mdatos-resumen` | Unificar el contrato de capítulos resumen: añadir 1 objetivo de síntesis/repaso en los que tienen quiz y decidir si las 4 rutas llevan quiz de cierre. | Hoy 18 resúmenes tienen quiz sin objetivos y 4 rutas no tienen ni quiz ni objetivos. |

## 6. Matriz Completa por Lección (165 capítulos)

> Los textos literales de cada objetivo están en [`docs/matriz-alineacion.csv`](matriz-alineacion.csv).

| Módulo | Capítulo | Obj | Bloom máx. | PG / Pred / Quiz / Ej / Wid | Evaluación | Palabras / Cód / Conc | Carga | Defectos |
| :--- | :--- | :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| `intro` | `portada` | 0 | — | 0 / 0 / 0 / 0 / 0 | Ninguna | 126p / 0L / 0c | Baja | Ninguno |
| `mod-0` | `m0-leccion-1` | 4 | Aplicar | 3 / 2 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1065p / 19L / 21c | Media | Ninguno |
| `mod-0` | `m0-leccion-2` | 3 | Analizar | 0 / 2 / 3 / 0 / 2 | Formativa (3 quiz) + PRIMM (2 pred.) | 1065p / 5L / 11c | Media | Ninguno |
| `mod-0` | `m0-leccion-3` | 4 | Aplicar | 0 / 2 / 3 / 0 / 0 | Formativa (3 quiz) + PRIMM (2 pred.) | 1131p / 0L / 13c | Media | Ninguno |
| `mod-0` | `m0-leccion-4` | 4 | Crear | 3 / 2 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1062p / 15L / 33c | Media | USO_PREMATURO |
| `mod-0` | `m0-leccion-5` | 3 | Aplicar | 6 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1010p / 14L / 25c | Media | Ninguno |
| `mod-0` | `m0-diagnostico` | 0 | — | 0 / 0 / 8 / 0 / 0 | Formativa (8 quiz) + Diagnóstica | 289p / 0L / 2c | Baja | ACT_SIN_OBJETIVO |
| `mod-1` | `m1-leccion-1` | 4 | Analizar | 4 / 2 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1303p / 26L / 41c | Sobrecarga | ACT_SIN_OBJETIVO, USO_PREMATURO |
| `mod-1` | `m1-leccion-2` | 4 | Crear | 4 / 2 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1090p / 27L / 49c | Media | Ninguno |
| `mod-1` | `m1-leccion-3` | 4 | Aplicar | 4 / 2 / 3 / 5 / 2 | Autocorregible (5 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1067p / 36L / 62c | Sobrecarga | Ninguno |
| `mod-1` | `m1-leccion-4` | 4 | Aplicar | 4 / 2 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1190p / 28L / 64c | Sobrecarga | Ninguno |
| `mod-1` | `m1-leccion-5` | 3 | Aplicar | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1039p / 22L / 23c | Media | Ninguno |
| `mod-1` | `m1-leccion-6` | 3 | Crear | 3 / 2 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1000p / 27L / 20c | Media | Ninguno |
| `mod-1` | `m1-resumen` | 0 | — | 0 / 0 / 13 / 0 / 0 | Formativa (13 quiz) | 822p / 0L / 33c | Media | ACT_SIN_OBJETIVO |
| `mod-2` | `m2-leccion-1` | 4 | Crear | 4 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1172p / 28L / 65c | Sobrecarga | Ninguno |
| `mod-2` | `m2-leccion-2` | 4 | Evaluar | 4 / 1 / 3 / 4 / 1 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1143p / 36L / 54c | Media | Ninguno |
| `mod-2` | `m2-leccion-3` | 4 | Crear | 4 / 1 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1101p / 23L / 44c | Media | Ninguno |
| `mod-2` | `m2-leccion-4` | 4 | Analizar | 3 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1150p / 31L / 45c | Media | Ninguno |
| `mod-2` | `m2-resumen` | 0 | — | 0 / 0 / 13 / 0 / 1 | Formativa (13 quiz) | 835p / 0L / 35c | Media | ACT_SIN_OBJETIVO |
| `mod-3` | `m3-leccion-1` | 4 | Aplicar | 3 / 1 / 3 / 2 / 2 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1098p / 21L / 38c | Media | Ninguno |
| `mod-3` | `m3-leccion-2` | 4 | Evaluar | 3 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1056p / 23L / 27c | Media | Ninguno |
| `mod-3` | `m3-leccion-3` | 4 | Aplicar | 4 / 1 / 3 / 7 / 2 | Autocorregible (7 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1227p / 29L / 59c | Sobrecarga | Ninguno |
| `mod-3` | `m3-leccion-4` | 4 | Crear | 3 / 1 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1119p / 24L / 57c | Sobrecarga | Ninguno |
| `mod-3` | `m3-leccion-5` | 4 | Crear | 4 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1093p / 28L / 48c | Media | Ninguno |
| `mod-3` | `m3-leccion-6` | 4 | Crear | 3 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1031p / 30L / 24c | Media | Ninguno |
| `mod-3` | `m3-resumen` | 0 | — | 0 / 0 / 13 / 0 / 1 | Formativa (13 quiz) | 759p / 0L / 23c | Media | ACT_SIN_OBJETIVO |
| `mod-3` | `m3-proyecto-1` | 4 | Crear | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1054p / 50L / 38c | Media | Ninguno |
| `mod-4` | `m4-leccion-1` | 4 | Aplicar | 4 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1090p / 32L / 40c | Media | Ninguno |
| `mod-4` | `m4-leccion-2` | 4 | Aplicar | 4 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1215p / 32L / 64c | Sobrecarga | Ninguno |
| `mod-4` | `m4-leccion-3` | 4 | Analizar | 3 / 1 / 3 / 5 / 2 | Autocorregible (5 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1100p / 39L / 43c | Media | Ninguno |
| `mod-4` | `m4-leccion-4` | 4 | Analizar | 4 / 1 / 3 / 4 / 1 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1135p / 40L / 43c | Media | Ninguno |
| `mod-4` | `m4-leccion-5` | 4 | Aplicar | 3 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1142p / 40L / 48c | Media | Ninguno |
| `mod-4` | `m4-resumen` | 0 | — | 0 / 0 / 13 / 0 / 1 | Formativa (13 quiz) | 704p / 0L / 22c | Media | ACT_SIN_OBJETIVO |
| `mod-5` | `m5-leccion-1` | 4 | Crear | 3 / 1 / 3 / 2 / 2 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1068p / 21L / 46c | Media | Ninguno |
| `mod-5` | `m5-leccion-2` | 4 | Comprender | 4 / 1 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1137p / 37L / 57c | Sobrecarga | Ninguno |
| `mod-5` | `m5-leccion-3` | 4 | Aplicar | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1160p / 39L / 41c | Media | Ninguno |
| `mod-5` | `m5-leccion-4` | 4 | Crear | 4 / 1 / 3 / 6 / 2 | Autocorregible (6 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1151p / 74L / 42c | Sobrecarga | USO_PREMATURO |
| `mod-5` | `m5-resumen` | 0 | — | 0 / 0 / 13 / 0 / 1 | Formativa (13 quiz) | 791p / 0L / 28c | Media | ACT_SIN_OBJETIVO |
| `mod-6` | `m6-leccion-1` | 4 | Aplicar | 4 / 2 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1131p / 28L / 51c | Media | Ninguno |
| `mod-6` | `m6-leccion-2` | 4 | Evaluar | 4 / 1 / 3 / 4 / 2 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1054p / 50L / 33c | Media | Ninguno |
| `mod-6` | `m6-leccion-3` | 4 | Comprender | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1089p / 41L / 38c | Media | Ninguno |
| `mod-6` | `m6-resumen` | 0 | — | 0 / 0 / 13 / 0 / 1 | Formativa (13 quiz) | 885p / 0L / 24c | Media | ACT_SIN_OBJETIVO |
| `mod-6` | `m6-proyecto-2` | 4 | Aplicar | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1042p / 62L / 32c | Media | Ninguno |
| `mod-7` | `m7-leccion-1` | 4 | Analizar | 4 / 1 / 3 / 2 / 2 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1009p / 31L / 37c | Media | Ninguno |
| `mod-7` | `m7-leccion-2` | 4 | Aplicar | 4 / 1 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1052p / 30L / 32c | Media | Ninguno |
| `mod-7` | `m7-leccion-3` | 4 | Analizar | 3 / 1 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1036p / 39L / 22c | Media | Ninguno |
| `mod-7` | `m7-leccion-4` | 4 | Comprender | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1087p / 35L / 38c | Media | Ninguno |
| `mod-7` | `m7-leccion-5` | 4 | Comprender | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1053p / 30L / 42c | Media | Ninguno |
| `mod-7` | `m7-leccion-6` | 4 | Evaluar | 3 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1065p / 17L / 33c | Media | Ninguno |
| `mod-7` | `m7-leccion-7` | 4 | Crear | 3 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1026p / 51L / 26c | Media | Ninguno |
| `mod-7` | `m7-resumen` | 0 | — | 0 / 0 / 13 / 0 / 1 | Formativa (13 quiz) | 840p / 0L / 23c | Media | ACT_SIN_OBJETIVO |
| `mod-8` | `m8-leccion-1` | 4 | Analizar | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1032p / 52L / 36c | Media | Ninguno |
| `mod-8` | `m8-leccion-2` | 4 | Comprender | 3 / 1 / 3 / 2 / 2 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1052p / 62L / 38c | Media | Ninguno |
| `mod-8` | `m8-leccion-3` | 4 | Crear | 3 / 1 / 3 / 4 / 1 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1039p / 61L / 33c | Media | Ninguno |
| `mod-8` | `m8-leccion-4` | 4 | Aplicar | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1071p / 20L / 36c | Media | Ninguno |
| `mod-8` | `m8-leccion-5` | 4 | Aplicar | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1098p / 36L / 43c | Media | Ninguno |
| `mod-8` | `m8-leccion-6` | 4 | Crear | 3 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1006p / 72L / 39c | Media | Ninguno |
| `mod-8` | `m8-resumen` | 0 | — | 0 / 0 / 13 / 0 / 1 | Formativa (13 quiz) | 869p / 0L / 20c | Media | ACT_SIN_OBJETIVO |
| `mod-9` | `m9-leccion-1` | 3 | Evaluar | 4 / 3 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1174p / 34L / 44c | Media | Ninguno |
| `mod-9` | `m9-leccion-2` | 3 | Evaluar | 3 / 3 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1138p / 34L / 32c | Media | USO_PREMATURO |
| `mod-9` | `m9-leccion-3` | 3 | Evaluar | 4 / 2 / 3 / 5 / 2 | Autocorregible (5 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1220p / 55L / 39c | Sobrecarga | USO_PREMATURO |
| `mod-9` | `m9-leccion-4` | 3 | Crear | 4 / 3 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1190p / 86L / 36c | Media | Ninguno |
| `mod-9` | `m9-resumen` | 0 | — | 0 / 0 / 13 / 0 / 1 | Formativa (13 quiz) | 935p / 0L / 21c | Media | ACT_SIN_OBJETIVO |
| `mod-9` | `m9-proyecto-3` | 3 | Crear | 3 / 3 / 3 / 4 / 0 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1131p / 83L / 39c | Media | Ninguno |
| `mod-10` | `m10-leccion-1` | 4 | Aplicar | 3 / 1 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1066p / 17L / 35c | Media | Ninguno |
| `mod-10` | `m10-leccion-2` | 4 | Crear | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1092p / 25L / 35c | Media | Ninguno |
| `mod-10` | `m10-leccion-3` | 4 | Aplicar | 3 / 1 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 979p / 16L / 28c | Media | Ninguno |
| `mod-10` | `m10-resumen` | 0 | — | 0 / 0 / 13 / 0 / 1 | Formativa (13 quiz) | 818p / 0L / 18c | Media | ACT_SIN_OBJETIVO |
| `mod-11` | `m11-leccion-1` | 3 | Analizar | 4 / 3 / 3 / 2 / 2 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1204p / 52L / 50c | Media | Ninguno |
| `mod-11` | `m11-leccion-2` | 3 | Evaluar | 4 / 3 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1225p / 40L / 56c | Sobrecarga | Ninguno |
| `mod-11` | `m11-leccion-3` | 3 | Aplicar | 4 / 3 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1232p / 44L / 60c | Sobrecarga | Ninguno |
| `mod-11` | `m11-leccion-4` | 3 | Comprender | 3 / 3 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1242p / 58L / 49c | Media | Ninguno |
| `mod-11` | `m11-resumen` | 0 | — | 0 / 0 / 10 / 0 / 1 | Formativa (10 quiz) | 769p / 0L / 29c | Media | ACT_SIN_OBJETIVO |
| `mod-12` | `m12-leccion-1` | 4 | Aplicar | 4 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1044p / 41L / 39c | Media | Ninguno |
| `mod-12` | `m12-leccion-2` | 4 | Crear | 4 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1028p / 37L / 30c | Media | Ninguno |
| `mod-12` | `m12-leccion-3` | 4 | Crear | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1055p / 58L / 39c | Media | Ninguno |
| `mod-12` | `m12-leccion-4` | 4 | Aplicar | 4 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1003p / 25L / 24c | Media | Ninguno |
| `mod-12` | `m12-leccion-5` | 4 | Crear | 4 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 991p / 35L / 20c | Media | Ninguno |
| `mod-12` | `m12-resumen` | 0 | — | 0 / 0 / 10 / 0 / 1 | Formativa (10 quiz) | 557p / 0L / 21c | Media | ACT_SIN_OBJETIVO |
| `mod-12` | `m12-proyecto-4` | 4 | Aplicar | 3 / 1 / 3 / 4 / 0 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1059p / 107L / 35c | Sobrecarga | Ninguno |
| `mod-13` | `m13-leccion-1` | 3 | Aplicar | 4 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1267p / 70L / 65c | Sobrecarga | Ninguno |
| `mod-13` | `m13-l2` | 3 | Crear | 3 / 2 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1277p / 61L / 87c | Sobrecarga | Ninguno |
| `mod-13` | `m13-leccion-2` | 3 | Crear | 3 / 2 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1189p / 63L / 59c | Sobrecarga | Ninguno |
| `mod-13` | `m13-leccion-3` | 3 | Crear | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1102p / 72L / 36c | Media | Ninguno |
| `mod-13` | `m13-l5` | 3 | Evaluar | 3 / 2 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1116p / 98L / 45c | Media | Ninguno |
| `mod-13` | `m13-leccion-4` | 3 | Crear | 3 / 2 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1195p / 56L / 50c | Media | Ninguno |
| `mod-13` | `m13-resumen` | 0 | — | 0 / 0 / 10 / 0 / 1 | Formativa (10 quiz) | 601p / 0L / 36c | Media | ACT_SIN_OBJETIVO |
| `mod-13` | `m13-proyecto-minibanco` | 3 | Aplicar | 3 / 3 / 3 / 4 / 1 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1452p / 118L / 60c | Sobrecarga | Ninguno |
| `mod-14` | `m14-leccion-1` | 3 | Evaluar | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1132p / 49L / 35c | Media | Ninguno |
| `mod-14` | `m14-l2` | 3 | Crear | 3 / 2 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1140p / 67L / 49c | Media | Ninguno |
| `mod-14` | `m14-leccion-2` | 3 | Aplicar | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1135p / 54L / 29c | Media | Ninguno |
| `mod-14` | `m14-leccion-3` | 3 | Evaluar | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1154p / 56L / 42c | Media | Ninguno |
| `mod-14` | `m14-leccion-4` | 3 | Aplicar | 3 / 2 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1224p / 44L / 63c | Sobrecarga | Ninguno |
| `mod-14` | `m14-l6` | 3 | Analizar | 3 / 2 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1229p / 44L / 43c | Media | Ninguno |
| `mod-14` | `m14-resumen` | 0 | — | 0 / 0 / 10 / 0 / 1 | Formativa (10 quiz) | 554p / 0L / 29c | Media | ACT_SIN_OBJETIVO |
| `mod-14` | `m14-proyecto-minibanco-v2` | 3 | Comprender | 3 / 3 / 3 / 4 / 0 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1443p / 176L / 62c | Sobrecarga | Ninguno |
| `mod-15` | `m15-leccion-1` | 3 | Analizar | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1107p / 42L / 36c | Media | Ninguno |
| `mod-15` | `m15-l2` | 3 | Aplicar | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1199p / 47L / 53c | Media | Ninguno |
| `mod-15` | `m15-leccion-2` | 3 | Analizar | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1131p / 53L / 36c | Media | Ninguno |
| `mod-15` | `m15-leccion-3` | 3 | Analizar | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1206p / 44L / 65c | Sobrecarga | Ninguno |
| `mod-15` | `m15-leccion-4` | 3 | Aplicar | 3 / 2 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1114p / 68L / 39c | Media | Ninguno |
| `mod-15` | `m15-leccion-5` | 3 | Analizar | 3 / 3 / 3 / 3 / 2 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1189p / 56L / 44c | Media | Ninguno |
| `mod-15` | `m15-resumen` | 0 | — | 0 / 0 / 10 / 0 / 1 | Formativa (10 quiz) | 553p / 0L / 28c | Media | ACT_SIN_OBJETIVO |
| `mod-15` | `m15-proyecto-minibanco-v3` | 3 | Aplicar | 3 / 3 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1379p / 79L / 43c | Sobrecarga | Ninguno |
| `mod-16` | `m16-leccion-1` | 3 | Aplicar | 3 / 2 / 3 / 2 / 2 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1214p / 51L / 37c | Media | Ninguno |
| `mod-16` | `m16-leccion-2` | 3 | Evaluar | 3 / 2 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1181p / 148L / 45c | Sobrecarga | Ninguno |
| `mod-16` | `m16-l3` | 3 | Aplicar | 3 / 2 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1274p / 73L / 44c | Sobrecarga | Ninguno |
| `mod-16` | `m16-leccion-3` | 3 | Aplicar | 3 / 2 / 3 / 4 / 2 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1215p / 72L / 48c | Media | Ninguno |
| `mod-16` | `m16-leccion-4` | 3 | Analizar | 3 / 2 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1167p / 125L / 26c | Sobrecarga | Ninguno |
| `mod-16` | `m16-leccion-5` | 3 | Aplicar | 3 / 2 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1076p / 88L / 29c | Media | Ninguno |
| `mod-16` | `m16-l7` | 3 | Aplicar | 3 / 2 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1162p / 67L / 40c | Media | Ninguno |
| `mod-16` | `m16-leccion-6` | 3 | Aplicar | 3 / 2 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1174p / 50L / 25c | Media | Ninguno |
| `mod-16` | `m16-resumen` | 0 | — | 0 / 0 / 10 / 0 / 1 | Formativa (10 quiz) | 630p / 0L / 2c | Media | ACT_SIN_OBJETIVO |
| `mod-16` | `m16-proyecto-minibanco-v4` | 3 | Aplicar | 3 / 3 / 3 / 4 / 0 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (3 pred.) | 1340p / 80L / 38c | Sobrecarga | Ninguno |
| `mod-17` | `m17-leccion-1` | 3 | Analizar | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1237p / 47L / 44c | Media | Ninguno |
| `mod-17` | `m17-l2` | 3 | Aplicar | 3 / 2 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (2 pred.) | 1164p / 50L / 17c | Media | Ninguno |
| `mod-17` | `m17-leccion-2` | 3 | Evaluar | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1223p / 42L / 55c | Sobrecarga | Ninguno |
| `mod-17` | `m17-l4` | 3 | Aplicar | 3 / 1 / 3 / 4 / 1 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1154p / 64L / 53c | Media | Ninguno |
| `mod-17` | `m17-leccion-3` | 3 | Crear | 3 / 1 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1102p / 64L / 16c | Media | Ninguno |
| `mod-17` | `m17-resumen` | 0 | — | 0 / 0 / 10 / 0 / 1 | Formativa (10 quiz) | 569p / 0L / 16c | Media | ACT_SIN_OBJETIVO |
| `mod-17` | `m17-proyecto-minibanco-v5` | 3 | Aplicar | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1335p / 126L / 31c | Sobrecarga | Ninguno |
| `mod-18` | `m18-leccion-1` | 3 | Evaluar | 3 / 1 / 3 / 2 / 2 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1115p / 45L / 13c | Media | Ninguno |
| `mod-18` | `m18-leccion-2` | 3 | Aplicar | 3 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1103p / 79L / 29c | Media | Ninguno |
| `mod-18` | `m18-leccion-3` | 3 | Comprender | 3 / 1 / 3 / 2 / 1 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1128p / 46L / 24c | Media | Ninguno |
| `mod-18` | `m18-leccion-4` | 3 | Aplicar | 3 / 1 / 3 / 2 / 2 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1183p / 70L / 25c | Media | Ninguno |
| `mod-18` | `m18-l5` | 3 | Aplicar | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1141p / 75L / 32c | Media | Ninguno |
| `mod-18` | `m18-leccion-5` | 3 | Crear | 3 / 1 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1034p / 77L / 14c | Media | Ninguno |
| `mod-18` | `m18-resumen` | 0 | — | 0 / 0 / 10 / 0 / 1 | Formativa (10 quiz) | 651p / 0L / 3c | Media | ACT_SIN_OBJETIVO |
| `mod-18` | `m18-proyecto-minibanco-v6` | 3 | Crear | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1286p / 139L / 25c | Sobrecarga | Ninguno |
| `mdb` | `mdb-leccion-1` | 3 | Crear | 3 / 1 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1164p / 55L / 46c | Media | Ninguno |
| `mdb` | `mdb-leccion-2` | 3 | Aplicar | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1214p / 64L / 42c | Media | Ninguno |
| `mdb` | `mdb-leccion-3` | 3 | Aplicar | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1139p / 62L / 25c | Media | Ninguno |
| `mdb` | `mdb-leccion-4` | 3 | Comprender | 3 / 1 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1202p / 72L / 29c | Media | Ninguno |
| `mdb` | `mdb-leccion-5` | 3 | Crear | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1107p / 71L / 21c | Media | Ninguno |
| `mdb` | `mdb-resumen` | 0 | — | 0 / 0 / 0 / 0 / 0 | Ninguna | 522p / 0L / 23c | Baja | Ninguno |
| `mdb` | `mdb-proyecto-minibanco-v7` | 3 | Crear | 3 / 1 / 3 / 4 / 0 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1333p / 154L / 30c | Sobrecarga | Ninguno |
| `mauto` | `mauto-leccion-1` | 3 | Comprender | 3 / 1 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1187p / 52L / 25c | Media | Ninguno |
| `mauto` | `mauto-leccion-2` | 3 | Analizar | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1210p / 49L / 54c | Media | Ninguno |
| `mauto` | `mauto-leccion-3` | 3 | Aplicar | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1180p / 69L / 46c | Media | Ninguno |
| `mauto` | `mauto-leccion-4` | 3 | Crear | 3 / 1 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1143p / 74L / 25c | Media | Ninguno |
| `mauto` | `mauto-leccion-5` | 3 | Crear | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1131p / 111L / 21c | Sobrecarga | Ninguno |
| `mauto` | `mauto-resumen` | 0 | — | 0 / 0 / 0 / 0 / 0 | Ninguna | 512p / 0L / 13c | Baja | Ninguno |
| `mauto` | `mauto-proyecto-minibanco-v8` | 3 | Crear | 3 / 1 / 3 / 4 / 0 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1358p / 142L / 39c | Sobrecarga | Ninguno |
| `mweb` | `mweb-leccion-1` | 3 | Aplicar | 3 / 1 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1160p / 42L / 41c | Media | Ninguno |
| `mweb` | `mweb-leccion-2` | 3 | Crear | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1139p / 51L / 36c | Media | Ninguno |
| `mweb` | `mweb-leccion-3` | 3 | Aplicar | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1084p / 67L / 24c | Media | Ninguno |
| `mweb` | `mweb-leccion-4` | 3 | Aplicar | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1073p / 62L / 20c | Media | Ninguno |
| `mweb` | `mweb-leccion-5` | 3 | Aplicar | 3 / 1 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1076p / 48L / 19c | Media | Ninguno |
| `mweb` | `mweb-resumen` | 0 | — | 0 / 0 / 0 / 0 / 0 | Ninguna | 509p / 0L / 18c | Baja | Ninguno |
| `mweb` | `mweb-proyecto-minibanco-v9` | 3 | Aplicar | 3 / 1 / 3 / 4 / 0 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1365p / 129L / 37c | Sobrecarga | Ninguno |
| `mdatos` | `mdatos-leccion-1` | 3 | Aplicar | 3 / 1 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1118p / 43L / 32c | Media | Ninguno |
| `mdatos` | `mdatos-leccion-2` | 3 | Evaluar | 3 / 1 / 3 / 3 / 1 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1066p / 65L / 20c | Media | Ninguno |
| `mdatos` | `mdatos-leccion-3` | 3 | Aplicar | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1098p / 36L / 23c | Media | Ninguno |
| `mdatos` | `mdatos-leccion-4` | 3 | Aplicar | 3 / 1 / 3 / 3 / 0 | Autocorregible (3 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1133p / 57L / 34c | Media | Ninguno |
| `mdatos` | `mdatos-leccion-5` | 3 | Aplicar | 3 / 1 / 3 / 2 / 0 | Autocorregible (2 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1090p / 53L / 27c | Media | Ninguno |
| `mdatos` | `mdatos-resumen` | 0 | — | 0 / 0 / 0 / 0 / 0 | Ninguna | 478p / 0L / 9c | Baja | Ninguno |
| `mdatos` | `mdatos-proyecto-minibanco-v10` | 3 | Analizar | 3 / 1 / 3 / 4 / 0 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1261p / 101L / 29c | Sobrecarga | Ninguno |
| `mportafolio` | `mportafolio-guia` | 3 | Crear | 3 / 1 / 3 / 4 / 1 | Autocorregible (4 ej.) + Formativa (3 quiz) + PRIMM (1 pred.) | 1281p / 87L / 26c | Sobrecarga | Ninguno |
| `mdiag` | `mdiag-inicial` | 3 | Analizar | 3 / 1 / 16 / 0 / 0 | Formativa (16 quiz) + PRIMM (1 pred.) + Diagnóstica | 1109p / 19L / 21c | Sobrecarga | Ninguno |
| `mexam` | `mexam-fundamentos` | 3 | Comprender | 3 / 1 / 10 / 2 / 0 | Autocorregible (2 ej.) + Formativa (10 quiz) + PRIMM (1 pred.) + Simulacro examen | 1039p / 15L / 17c | Sobrecarga | Ninguno |
| `mexam` | `mexam-programador` | 3 | Comprender | 3 / 1 / 10 / 2 / 0 | Autocorregible (2 ej.) + Formativa (10 quiz) + PRIMM (1 pred.) + Simulacro examen | 1086p / 20L / 15c | Sobrecarga | Ninguno |
| `mexam` | `mexam-profesional` | 3 | Comprender | 3 / 1 / 10 / 2 / 0 | Autocorregible (2 ej.) + Formativa (10 quiz) + PRIMM (1 pred.) + Simulacro examen | 1097p / 19L / 15c | Sobrecarga | Ninguno |
| `mexam` | `mexam-algoritmico` | 3 | Comprender | 3 / 1 / 10 / 2 / 0 | Autocorregible (2 ej.) + Formativa (10 quiz) + PRIMM (1 pred.) + Simulacro examen | 1101p / 17L / 8c | Sobrecarga | Ninguno |
| `mexam` | `mexam-experto` | 3 | Comprender | 3 / 1 / 10 / 2 / 0 | Autocorregible (2 ej.) + Formativa (10 quiz) + PRIMM (1 pred.) + Simulacro examen | 1206p / 20L / 15c | Sobrecarga | Ninguno |
| `mexam` | `mexam-competencias` | 3 | Aplicar | 0 / 0 / 0 / 0 / 0 | Panel Leitner/Respaldo | 323p / 0L / 6c | Baja | Ninguno |
