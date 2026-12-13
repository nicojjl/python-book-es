# Evaluación de Nivel Universitario: Proyectos, Problem Sets, M16 y M18 (`python-book-es`)

> **Alcance:** `45` etapas de proyectos (`M3`, `M6`, `M9`, `M12`, `MiniBanco v1–v10`, `Portafolio`), `10` Problem Sets (`ej-pset-*`), `M16` (`10` capítulos) y `M18` (`8` capítulos).

## 1. Comparación con Syllabus Universitario de Referencia (CS50P, MIT 6.100L, Python Crash Course, ACM/IEEE CS2013)

- **Cobertura equivalente o superior a CS50P / Python Crash Course:** fundamentos (`M0–M8`), archivos/JSON (`M9`), `unittest` (`M10`), estilo pythónico (`M11`), POO avanzada (`M13`), excepciones encadenadas (`M14`), regex (`M17`) y 4 rutas aplicadas (`mdb`, `mauto`, `mweb`, `mdatos`).
- **Temas que faltan para alcanzar CS1/CS2 completo (MIT 6.100L / ACM-IEEE CS2013):**
  1. **Análisis empírico de complejidad:** medición de curvas $T(n)$ y conteo de operaciones en ejercicios de `M16` (solo `m16-leccion-1` usa `perf_counter`).
  2. **Recursión avanzada, Backtracking y Programación Dinámica:** `M16` cubre recursión, Merge Sort, BST y grafos, pero falta programación dinámica (memoización/tabulación sistemática) y *backtracking* con poda.
  3. **Verificación formal ligera:** invariantes de bucle, pre/post-condiciones explícitas y pruebas basadas en propiedades.
  4. **Perfilado de memoria y costo real de E/S:** `tracemalloc` o medición real de asignaciones en `M18`.
  5. **Ecosistema estándar fuera de Pyodide:** `pytest` real (parametrización/fixtures), HTTP real y `pandas`/`numpy` quedan simulados con stdlib (`unittest`, `urllib`/routers en memoria, `csv`/`statistics`).
- **Temas sobredimensionados para CS1 (propios de CS2 / Ingeniería de Software):** `sys.settrace` (`M15`), metaclases/`__slots__` (`M13`) y simulación de GIL + `asyncio.Semaphore` (`M18`). Conviene marcarlos explícitamente como nivel **CS2 / Intermedio**.

## 2. Auditoría de Requisitos en los 55 Proyectos y Problem Sets

| Criterio universitario | Proyectos (`45`) | Problem Sets (`10`) | Diagnóstico |
| :--- | :---: | :---: | :--- |
| **Especificación clara** | 45/45 | 10/10 | Todos tienen enunciado y tests visibles/ocultos. |
| **Diseño previo (`designSteps`)** | **0/45** | 10/10 (solo lectura) | Ningún MiniBanco/Portafolio exige diseño previo; en los Psets no es evaluado. |
| **Pruebas escritas por el estudiante** | **2/45** (`ej-m15-mb-1`, `ej-m15-mb-3`) | **1/10** (`ej-pset-portafolio`) | El 94.5% depende solo de los tests del juez. |
| **Manejo de errores (`try`/`raise`)** | 16/45 | 6/10 | Falta en `m12-p4-2/3`, `mdatos-mb-*`, `mportafolio-*`, `ej-pset-m12`, `ej-pset-m16`, `ej-pset-mdb`, `ej-pset-portafolio`. |
| **Documentación (`requireDocstring`)** | **0/45** | **0/10** | Ningún proyecto o Problem Set exige docstrings vía AST. |
| **Análisis de complejidad (Big-O)** | **1/45** (`ej-m16-mb-1`) | **1/10** (`ej-pset-m16`) | El juez no verifica complejidad temporal real ni conteo de operaciones por tamaño $n$. |
| **Revisión de estilo (`styleCheck`)** | Informativo (no bloquea) | Informativo (no bloquea) | `js/judge.js` muestra el puntaje PEP 8, pero aprueba incluso con advertencias graves. |

## 3. Rúbrica de Evaluación de Proyectos (Nivel Universitario)

| Criterio | 0 · Insuficiente | 1 · Básico | 2 · Competente | 3 · Sobresaliente |
| :--- | :--- | :--- | :--- | :--- |
| **Funcionalidad** | Falla casos visibles o lanza errores no controlados. | Pasa casos visibles; falla bordes u ocultos. | Pasa visibles y ocultos con invariantes básicas. | Pasa 100% de casos, bordes e invariantes de estado. |
| **Diseño y Modularidad** | Código monolítico sin funciones/clases ni separación. | Divide en funciones básicas con acoplamiento alto. | Separa modelo, lógica y E/S con contratos claros. | Diseño cohesivo, extensibilidad limpia y sin estado global. |
| **Pruebas y Manejo de Errores** | Sin `unittest` propio ni validación de entradas. | Valida algún error o prueba solo el camino feliz. | `unittest` propio cubre casos típicos y errores esperados. | Suite propia (`setUp`, bordes, excepciones) con alta cobertura. |
| **Legibilidad y Documentación** | Sin docstrings; nombres crípticos; PEP 8 < 70. | Nombres aceptables; docstrings parciales. | Código pythónico, tipado básico y docstrings claros. | PEP 8 >= 90, docstrings completos y mensajes de error claros. |
| **Complejidad y Rendimiento** | Solución $O(n^2)$ donde aplica $O(n)$/$O(n \log n)$ sin justificar. | Identifica la estructura usada sin analizar costo. | Elige estructura adecuada y acota Big-O correcto. | Justifica complejidad temporal/espacial y valida con `perf_counter`. |

## 4. Revisión de M16 (Algoritmos) y M18 (Concurrencia y Rendimiento)

- **M16 (`10` capítulos):** Solo `m16-leccion-1` ejecuta `time.perf_counter()`. Los capítulos `m16-leccion-2` a `m16-proyecto-minibanco-v4` comparan alternativas en texto/tablas, pero **sin benchmarks ejecutables** (y `m16-leccion-4` carece de comparación explícita entre estructuras).
- **M18 (`8` capítulos):** Solo `m18-leccion-1` y `m18-resumen` usan `perf_counter`/`timeit`. `m18-leccion-2..5` y `m18-proyecto-minibanco-v6` explican `threading`/`multiprocessing`/`asyncio` sin mediciones en el playground, y `m18-l5` no contrasta alternativas. En `ej-m18-1-2` se simula el GIL determinísticamente debido a las restricciones de Pyodide (monohilo WASM).

## 5. Plan de Cierre de Brechas (Ordenado por Impacto)

1. **Exigir pruebas escritas por el estudiante en proyectos clave y Problem Sets:** añadir `requireMinTestMethods` / `forbidEmptyTests` en `m13-mb-3`, `m16-mb-3`, `m18-mb-3`, `mdb-mb-3`, `mauto-mb-3`, `mweb-mb-3`, `mdatos-mb-3` y los 9 Problem Sets faltantes.
2. **Convertir `styleCheck` y `requireDocstring` en requisitos graduales:** exigir `requireDocstring: true` en `m12+` y `ej-pset-*`, y exigir puntaje PEP 8 >= 80 en proyectos finales y Problem Sets.
3. **Agregar benchmarks reales con `perf_counter` y verificación empírica en M16 y M18:** incorporar bloques ejecutables comparando $O(n^2)$ vs. $O(n \log n)$ / `dict` vs. `list` en `m16-leccion-2..6`, y medir `asyncio.gather` vs. secuencial con `perf_counter` en `m18-leccion-4..5` y `m18-proyecto-minibanco-v6`.
4. **Hacer evaluable el diseño previo (`designSteps`):** añadir una lista de verificación interactiva o pregunta de invariantes antes de habilitar la entrega en `MiniBanco v2–v10` y `ej-pset-*`.
5. **Completar cobertura CS2:** agregar una lección o Problem Set de Programación Dinámica / Backtracking en `M16` y etiquetar `M15`/`M18` como nivel CS2.
