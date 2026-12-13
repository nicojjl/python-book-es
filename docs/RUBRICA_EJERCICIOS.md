# Rúbrica de Pensamiento Computacional y Clasificación de los 376 Ejercicios (`python-book-es`)

> **Cobertura:** `376` ejercicios (`tools/fixtures/exercises.js` / `data/exercises/*.js`) distribuidos en `25` módulos con ejercicios prácticos.
> **Tabla completa con justificaciones 0–2 por dimensión:** [`docs/rubrica-ejercicios.csv`](rubrica-ejercicios.csv).

---

## 1. Definición de la Rúbrica (0–2 por dimensión)

| Dimensión | 0 (Nulo / Literal) | 1 (Básico / Guiado) | 2 (Autónomo / Estructural) |
| :--- | :--- | :--- | :--- |
| **Descomposición** | Script lineal único sin funciones ni subdivisión. | Define 1 función/clase simple o bloque iterativo acotado. | Divide en `>= 2` funciones/métodos, clase con métodos o `setUp` + casos. |
| **Reconocimiento de patrones** | Llamadas directas sin patrón reutilizable. | Patrón clásico (bucle, `if`, `try/except`, `with`, suite `unittest`). | Patrón avanzado (comprensión, generador, lambda, regex o stdlib especializada). |
| **Abstracción** | Opera con literales fijos sin generalización. | Parametriza con variables, argumentos o colecciones (`dict`/`list`/`set`). | Modela entidades o contratos reutilizables (`class`, decoradores, múltiples funciones). |
| **Diseño de algoritmos** | Secuencia lineal sin decisiones ni bucles. | Lógica condicional, bucle simple, función o aserciones directas. | Estrategia multi-paso combinada, casos equivalentes, ordenamiento o búsqueda. |
| **Depuración y evaluación** | 1 caso fijo o sin manejo de errores/bordes. | `>= 2` casos de prueba o `>= 2` reglas AST / `styleCheck`. | Casos borde (`hiddenTests >= 2`), excepciones (`try`/`raise`), `assert` o depuración explícita. |

**Clasificación global (`376` ejercicios):** `razona`: **185** (49.2%) · `aplica`: **118** (31.4%) · `recita sintaxis`: **73** (19.4%).

---

## 2. Distribución por Módulo y Dimensiones Menos Practicadas

| Módulo | Ej. | Recita sintaxis | Aplica | Razona | Promedio (Desc / Pat / Abst / Alg / Dep) | Dimensión(es) menos practicada(s) (< 0.60) |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `mod-0` | 9 | 6 (67%) | 0 (0%) | 3 (33%) | 0.00 / 0.00 / 0.00 / 0.00 / 1.33 | Descomposición (0.00), Patrones (0.00), Abstracción (0.00), Diseño de algoritmos (0.00) |
| `mod-1` | 18 | 14 (78%) | 0 (0%) | 4 (22%) | 0.00 / 0.00 / 0.00 / 0.00 / 1.11 | Descomposición (0.00), Patrones (0.00), Abstracción (0.00), Diseño de algoritmos (0.00) |
| `mod-2` | 12 | 8 (67%) | 1 (8%) | 3 (25%) | 0.00 / 0.00 / 0.00 / 0.50 / 1.00 | Descomposición (0.00), Patrones (0.00), Abstracción (0.00), Diseño de algoritmos (0.50) |
| `mod-3` | 21 | 8 (38%) | 8 (38%) | 5 (24%) | 0.33 / 0.71 / 0.00 / 1.00 / 1.05 | Descomposición (0.33), Abstracción (0.00) |
| `mod-4` | 15 | 4 (27%) | 8 (53%) | 3 (20%) | 0.33 / 1.00 / 0.47 / 1.33 / 1.00 | Descomposición (0.33), Abstracción (0.47) |
| `mod-5` | 14 | 6 (43%) | 5 (36%) | 3 (21%) | 0.36 / 0.50 / 1.00 / 1.00 / 1.00 | Descomposición (0.36), Patrones (0.50) |
| `mod-6` | 13 | 2 (15%) | 7 (54%) | 4 (31%) | 0.62 / 0.92 / 0.69 / 1.38 / 1.23 | Ninguna (< 0.60) |
| `mod-7` | 18 | 3 (17%) | 11 (61%) | 4 (22%) | 1.06 / 0.56 / 1.06 / 1.00 / 1.06 | Patrones (0.56) |
| `mod-8` | 17 | 1 (6%) | 5 (29%) | 11 (65%) | 1.71 / 0.71 / 1.71 / 1.00 / 1.06 | Ninguna (< 0.60) |
| `mod-9` | 17 | 2 (12%) | 9 (53%) | 6 (35%) | 1.29 / 1.06 / 1.29 / 1.24 / 1.71 | Ninguna (< 0.60) |
| `mod-10` | 9 | 2 (22%) | 1 (11%) | 6 (67%) | 1.33 / 1.00 / 1.78 / 1.11 / 1.89 | Ninguna (< 0.60) |
| `mod-11` | 9 | 1 (11%) | 6 (67%) | 2 (22%) | 1.11 / 0.89 / 1.11 / 1.22 / 1.00 | Ninguna (< 0.60) |
| `mod-12` | 15 | 0 (0%) | 4 (27%) | 11 (73%) | 1.67 / 1.27 / 1.67 / 1.53 / 1.20 | Ninguna (< 0.60) |
| `mod-13` | 16 | 1 (6%) | 2 (12%) | 13 (81%) | 2.00 / 1.00 / 2.00 / 1.00 / 1.62 | Ninguna (< 0.60) |
| `mod-14` | 16 | 3 (19%) | 3 (19%) | 10 (62%) | 1.44 / 1.25 / 1.56 / 1.44 / 1.69 | Ninguna (< 0.60) |
| `mod-15` | 17 | 1 (6%) | 6 (35%) | 10 (59%) | 1.24 / 1.29 / 1.35 / 1.41 / 1.53 | Ninguna (< 0.60) |
| `mod-16` | 26 | 0 (0%) | 8 (31%) | 18 (69%) | 1.38 / 1.23 / 1.38 / 1.88 / 1.27 | Ninguna (< 0.60) |
| `mod-17` | 16 | 3 (19%) | 7 (44%) | 6 (38%) | 1.19 / 1.69 / 1.25 / 1.25 / 1.12 | Ninguna (< 0.60) |
| `mod-18` | 16 | 1 (6%) | 4 (25%) | 11 (69%) | 1.44 / 1.62 / 1.44 / 1.69 / 1.56 | Ninguna (< 0.60) |
| `mdb` | 17 | 2 (12%) | 7 (41%) | 8 (47%) | 1.24 / 0.76 / 1.24 / 1.59 / 1.35 | Ninguna (< 0.60) |
| `mauto` | 17 | 1 (6%) | 5 (29%) | 11 (65%) | 1.00 / 1.29 / 1.00 / 1.47 / 1.53 | Ninguna (< 0.60) |
| `mweb` | 17 | 2 (12%) | 5 (29%) | 10 (59%) | 1.18 / 1.41 / 1.18 / 1.29 / 1.59 | Ninguna (< 0.60) |
| `mdatos` | 17 | 2 (12%) | 2 (12%) | 13 (76%) | 1.06 / 1.65 / 1.06 / 1.94 / 1.24 | Ninguna (< 0.60) |
| `mportafolio` | 4 | 0 (0%) | 0 (0%) | 4 (100%) | 1.50 / 1.50 / 1.50 / 1.75 / 1.75 | Ninguna (< 0.60) |
| `mexam` | 10 | 0 (0%) | 4 (40%) | 6 (60%) | 1.30 / 1.20 / 1.40 / 1.70 / 1.20 | Ninguna (< 0.60) |

---

## 3. Top 40 Mejoras de Mayor Impacto (de `recita sintaxis` a `razona`)

| # | ID (`módulo`) | Puntaje | Cambio concreto en enunciado | Cambio en tests (`tests` / `hiddenTests`) | Cambio en reglas AST (`astChecks`) |
| :---: | :--- | :---: | :--- | :--- | :--- |
| 1 | `ej-m1-1-1` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-1-1`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 2 | `ej-m1-5-2` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-5-2`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 3 | `ej-m1-p11` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-p11`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 4 | `ej-m1-p3` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-p3`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 5 | `ej-m1-p5` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-p5`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 6 | `ej-m2-p11` (`mod-2`) | 1/10 | Quitar el andamiaje de `ej-m2-p11`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 7 | `ej-m0-1-1` (`mod-0`) | 1/10 | Quitar el andamiaje de `ej-m0-1-1`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 8 | `ej-m0-1-2` (`mod-0`) | 1/10 | Quitar el andamiaje de `ej-m0-1-2`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 9 | `ej-m0-4-1` (`mod-0`) | 1/10 | Quitar el andamiaje de `ej-m0-4-1`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 10 | `ej-m0-4-2` (`mod-0`) | 1/10 | Quitar el andamiaje de `ej-m0-4-2`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 11 | `ej-m0-5-1` (`mod-0`) | 1/10 | Quitar el andamiaje de `ej-m0-5-1`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 12 | `ej-m1-1-2` (`mod-1`) | 2/10 | Quitar el andamiaje de `ej-m1-1-2`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 13 | `ej-m1-6-2` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-6-2`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 14 | `ej-m1-p1` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-p1`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 15 | `ej-m1-p10` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-p10`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 16 | `ej-m1-p2` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-p2`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 17 | `ej-m1-p4` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-p4`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 18 | `ej-m1-p6` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-p6`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 19 | `ej-m1-p8` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-p8`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 20 | `ej-m1-p9` (`mod-1`) | 1/10 | Quitar el andamiaje de `ej-m1-p9`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 21 | `ej-m2-4-2` (`mod-2`) | 1/10 | Quitar el andamiaje de `ej-m2-4-2`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 22 | `ej-m2-p1` (`mod-2`) | 1/10 | Quitar el andamiaje de `ej-m2-p1`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 23 | `ej-m2-p2` (`mod-2`) | 1/10 | Quitar el andamiaje de `ej-m2-p2`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 24 | `ej-m2-p4` (`mod-2`) | 1/10 | Quitar el andamiaje de `ej-m2-p4`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 25 | `ej-m2-p5` (`mod-2`) | 1/10 | Quitar el andamiaje de `ej-m2-p5`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 26 | `ej-m2-p6` (`mod-2`) | 1/10 | Quitar el andamiaje de `ej-m2-p6`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 27 | `ej-m3-p10` (`mod-3`) | 1/10 | Quitar el andamiaje de `ej-m3-p10`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 28 | `ej-m3-p14` (`mod-3`) | 1/10 | Quitar el andamiaje de `ej-m3-p14`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 29 | `ej-m3-p4` (`mod-3`) | 1/10 | Quitar el andamiaje de `ej-m3-p4`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 30 | `ej-m3-p5` (`mod-3`) | 1/10 | Quitar el andamiaje de `ej-m3-p5`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 31 | `ej-m5-1-1` (`mod-5`) | 2/10 | Quitar el andamiaje de `ej-m5-1-1`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 32 | `ej-m5-p3` (`mod-5`) | 2/10 | Quitar el andamiaje de `ej-m5-p3`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 33 | `ej-m5-p9` (`mod-5`) | 2/10 | Quitar el andamiaje de `ej-m5-p9`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 34 | `ej-m0-5-2` (`mod-0`) | 2/10 | Quitar el andamiaje de `ej-m0-5-2`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 35 | `ej-m5-p1` (`mod-5`) | 2/10 | Quitar el andamiaje de `ej-m5-p1`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 36 | `ej-m5-p2` (`mod-5`) | 2/10 | Quitar el andamiaje de `ej-m5-p2`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 37 | `ej-m2-p9` (`mod-2`) | 3/10 | Quitar el andamiaje de `ej-m2-p9`, cambiar el contexto (ej. boleta/registro con valores variables) y exigir cálculo dinámico o caso borde. | Ampliar de 3 a 5 casos con `hiddenTests` usando entradas distintas al ejemplo. | Añadir `forbidHardcoded: true` y exigir variables/operaciones (`requireOps` / `requireVars`) en lugar de literales. |
| 38 | `ej-m3-1-1` (`mod-3`) | 3/10 | Pedir encapsular `ej-m3-1-1` en una función sin plantilla precargada y validar al menos 1 caso borde (entrada vacía, cero o negativa). | Agregar `2` `hiddenTests` de frontera (vacío/cero/extremo) además de los 3 tests visibles. | Añadir `requireDefs`, `requireParamsUsed`, `forbidConstReturn: true` y `forbidHardcoded: true`. |
| 39 | `ej-m3-p1` (`mod-3`) | 4/10 | Pedir encapsular `ej-m3-p1` en una función sin plantilla precargada y validar al menos 1 caso borde (entrada vacía, cero o negativa). | Agregar `2` `hiddenTests` de frontera (vacío/cero/extremo) además de los 3 tests visibles. | Añadir `requireDefs`, `requireParamsUsed`, `forbidConstReturn: true` y `forbidHardcoded: true`. |
| 40 | `ej-m3-p1-1` (`mod-3`) | 4/10 | Pedir encapsular `ej-m3-p1-1` en una función sin plantilla precargada y validar al menos 1 caso borde (entrada vacía, cero o negativa). | Agregar `2` `hiddenTests` de frontera (vacío/cero/extremo) además de los 3 tests visibles. | Añadir `requireDefs`, `requireParamsUsed`, `forbidConstReturn: true` y `forbidHardcoded: true`. |

---

## 4. Tabla Completa de los 376 Ejercicios

> Las justificaciones de una línea por cada dimensión y las 81 variantes propuestas completas están en [`docs/rubrica-ejercicios.csv`](rubrica-ejercicios.csv).

| ID | Módulo | Nivel | Desc | Pat | Abst | Alg | Dep | Total | Clasificación | Vis / Ocul |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |
| `ej-m0-1-1` | `mod-0` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m0-1-2` | `mod-0` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m0-1-3` | `mod-0` | 3 | 0 | 0 | 0 | 0 | 2 | 2 | razona | 3 / 0 |
| `ej-m0-4-1` | `mod-0` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m0-4-2` | `mod-0` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m0-4-3` | `mod-0` | 3 | 0 | 0 | 0 | 0 | 1 | 1 | razona | 3 / 0 |
| `ej-m0-5-1` | `mod-0` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m0-5-2` | `mod-0` | 2 | 0 | 0 | 0 | 0 | 2 | 2 | recita sintaxis | 3 / 0 |
| `ej-m0-5-3` | `mod-0` | 3 | 0 | 0 | 0 | 0 | 2 | 2 | razona | 3 / 0 |
| `ej-m1-1-1` | `mod-1` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-1-2` | `mod-1` | 2 | 0 | 0 | 0 | 0 | 2 | 2 | recita sintaxis | 3 / 0 |
| `ej-m1-1-3` | `mod-1` | 3 | 0 | 0 | 0 | 0 | 2 | 2 | razona | 3 / 0 |
| `ej-m1-p1` | `mod-1` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-p2` | `mod-1` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-2-3` | `mod-1` | 3 | 0 | 0 | 0 | 0 | 1 | 1 | razona | 3 / 0 |
| `ej-m1-p3` | `mod-1` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-p4` | `mod-1` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-p5` | `mod-1` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-p6` | `mod-1` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-p7` | `mod-1` | 3 | 0 | 0 | 0 | 0 | 1 | 1 | razona | 3 / 0 |
| `ej-m1-p8` | `mod-1` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-p9` | `mod-1` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-suma-input` | `mod-1` | 3 | 0 | 0 | 0 | 0 | 1 | 1 | razona | 3 / 0 |
| `ej-m1-p10` | `mod-1` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-5-2` | `mod-1` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-p11` | `mod-1` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m1-6-2` | `mod-1` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m2-p1` | `mod-2` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m2-p2` | `mod-2` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m2-p3` | `mod-2` | 3 | 0 | 0 | 0 | 0 | 1 | 1 | razona | 3 / 0 |
| `ej-m2-p4` | `mod-2` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m2-p5` | `mod-2` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m2-p6` | `mod-2` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m2-p7` | `mod-2` | 3 | 0 | 0 | 0 | 0 | 1 | 1 | razona | 3 / 0 |
| `ej-m2-p8` | `mod-2` | 2 | 0 | 0 | 0 | 2 | 1 | 3 | aplica | 3 / 0 |
| `ej-m2-p9` | `mod-2` | 1 | 0 | 0 | 0 | 2 | 1 | 3 | recita sintaxis | 3 / 0 |
| `ej-m2-p10` | `mod-2` | 3 | 0 | 0 | 0 | 2 | 1 | 3 | razona | 3 / 0 |
| `ej-m2-p11` | `mod-2` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m2-4-2` | `mod-2` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m3-1-1` | `mod-3` | 1 | 0 | 1 | 0 | 1 | 1 | 3 | recita sintaxis | 3 / 0 |
| `ej-m3-1-2` | `mod-3` | 2 | 0 | 1 | 0 | 1 | 1 | 3 | aplica | 3 / 0 |
| `ej-m3-p1` | `mod-3` | 1 | 0 | 1 | 0 | 1 | 2 | 4 | recita sintaxis | 3 / 0 |
| `ej-m3-p2` | `mod-3` | 2 | 1 | 1 | 0 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-m3-p3` | `mod-3` | 1 | 0 | 1 | 0 | 1 | 1 | 3 | recita sintaxis | 3 / 0 |
| `ej-m3-p4` | `mod-3` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m3-p5` | `mod-3` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m3-p6` | `mod-3` | 2 | 0 | 1 | 0 | 1 | 1 | 3 | aplica | 3 / 0 |
| `ej-m3-p7` | `mod-3` | 2 | 0 | 1 | 0 | 1 | 1 | 3 | aplica | 3 / 0 |
| `ej-m3-p8` | `mod-3` | 2 | 0 | 1 | 0 | 2 | 1 | 4 | aplica | 3 / 0 |
| `ej-m3-p9` | `mod-3` | 3 | 1 | 1 | 0 | 1 | 1 | 4 | razona | 3 / 0 |
| `ej-m3-p10` | `mod-3` | 1 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m3-p11` | `mod-3` | 2 | 1 | 1 | 0 | 2 | 1 | 5 | aplica | 3 / 0 |
| `ej-m3-p12` | `mod-3` | 3 | 0 | 0 | 0 | 2 | 1 | 3 | razona | 3 / 0 |
| `ej-m3-p13` | `mod-3` | 2 | 1 | 1 | 0 | 2 | 1 | 5 | aplica | 3 / 0 |
| `ej-m3-5-2` | `mod-3` | 3 | 1 | 1 | 0 | 1 | 1 | 4 | razona | 3 / 0 |
| `ej-m3-p14` | `mod-3` | 2 | 0 | 0 | 0 | 0 | 1 | 1 | recita sintaxis | 3 / 0 |
| `ej-m3-p15` | `mod-3` | 3 | 0 | 1 | 0 | 1 | 1 | 3 | razona | 3 / 0 |
| `ej-m3-p1-1` | `mod-3` | 1 | 1 | 1 | 0 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-m3-p1-2` | `mod-3` | 2 | 1 | 1 | 0 | 2 | 1 | 5 | aplica | 3 / 0 |
| `ej-m3-p1-3` | `mod-3` | 3 | 0 | 0 | 0 | 0 | 1 | 1 | razona | 3 / 0 |
| `ej-m4-1-1` | `mod-4` | 1 | 0 | 1 | 0 | 1 | 1 | 3 | recita sintaxis | 3 / 0 |
| `ej-m4-1-2` | `mod-4` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m4-p1` | `mod-4` | 1 | 0 | 1 | 0 | 1 | 1 | 3 | recita sintaxis | 3 / 0 |
| `ej-m4-p2` | `mod-4` | 2 | 0 | 1 | 0 | 1 | 1 | 3 | aplica | 3 / 0 |
| `ej-m4-p3` | `mod-4` | 1 | 0 | 1 | 0 | 1 | 1 | 3 | recita sintaxis | 3 / 0 |
| `ej-m4-p4` | `mod-4` | 1 | 0 | 1 | 0 | 1 | 1 | 3 | recita sintaxis | 3 / 0 |
| `ej-m4-p5` | `mod-4` | 2 | 0 | 1 | 0 | 1 | 1 | 3 | aplica | 4 / 0 |
| `ej-m4-p6` | `mod-4` | 2 | 0 | 1 | 0 | 1 | 1 | 3 | aplica | 4 / 0 |
| `ej-m4-p7` | `mod-4` | 3 | 0 | 1 | 1 | 1 | 1 | 4 | razona | 3 / 0 |
| `ej-m4-p8` | `mod-4` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m4-p9` | `mod-4` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m4-p10` | `mod-4` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m4-p11` | `mod-4` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-m4-p12` | `mod-4` | 2 | 0 | 1 | 0 | 1 | 1 | 3 | aplica | 4 / 0 |
| `ej-m4-p13` | `mod-4` | 3 | 0 | 1 | 1 | 1 | 1 | 4 | razona | 4 / 0 |
| `ej-m5-1-1` | `mod-5` | 1 | 0 | 0 | 1 | 0 | 1 | 2 | recita sintaxis | 3 / 0 |
| `ej-m5-1-2` | `mod-5` | 2 | 0 | 1 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-m5-p1` | `mod-5` | 1 | 0 | 0 | 1 | 0 | 1 | 2 | recita sintaxis | 3 / 0 |
| `ej-m5-p2` | `mod-5` | 2 | 0 | 0 | 1 | 0 | 1 | 2 | recita sintaxis | 3 / 0 |
| `ej-m5-p3` | `mod-5` | 2 | 0 | 0 | 1 | 0 | 1 | 2 | recita sintaxis | 3 / 0 |
| `ej-m5-p4` | `mod-5` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m5-p5` | `mod-5` | 2 | 0 | 0 | 1 | 2 | 1 | 4 | aplica | 3 / 0 |
| `ej-m5-p6` | `mod-5` | 3 | 0 | 1 | 1 | 2 | 1 | 5 | razona | 3 / 0 |
| `ej-m5-p7` | `mod-5` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | recita sintaxis | 3 / 0 |
| `ej-m5-p8` | `mod-5` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m5-p9` | `mod-5` | 2 | 0 | 0 | 1 | 0 | 1 | 2 | recita sintaxis | 3 / 0 |
| `ej-m5-p10` | `mod-5` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m5-p11` | `mod-5` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-m5-p12` | `mod-5` | 3 | 0 | 0 | 1 | 0 | 1 | 2 | razona | 3 / 0 |
| `ej-m6-p1` | `mod-6` | 1 | 0 | 0 | 1 | 0 | 2 | 3 | recita sintaxis | 3 / 0 |
| `ej-m6-p2` | `mod-6` | 2 | 0 | 1 | 0 | 1 | 1 | 3 | aplica | 3 / 0 |
| `ej-m6-p3` | `mod-6` | 3 | 0 | 1 | 1 | 1 | 1 | 4 | razona | 3 / 0 |
| `ej-m6-p4` | `mod-6` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m6-p5` | `mod-6` | 2 | 1 | 1 | 0 | 2 | 1 | 5 | aplica | 3 / 0 |
| `ej-m6-p6` | `mod-6` | 2 | 1 | 1 | 0 | 2 | 1 | 5 | aplica | 3 / 0 |
| `ej-m6-p7` | `mod-6` | 3 | 1 | 1 | 0 | 1 | 2 | 5 | razona | 3 / 0 |
| `ej-m6-p8` | `mod-6` | 1 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-m6-p9` | `mod-6` | 2 | 0 | 1 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-m6-p10` | `mod-6` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-m6-p2-1` | `mod-6` | 1 | 0 | 1 | 1 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-m6-p2-2` | `mod-6` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m6-p2-3` | `mod-6` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-m7-p1` | `mod-7` | 1 | 1 | 0 | 1 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-m7-p2` | `mod-7` | 2 | 1 | 0 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-m7-p3` | `mod-7` | 1 | 1 | 0 | 1 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-m7-p4` | `mod-7` | 2 | 1 | 0 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-m7-p5` | `mod-7` | 2 | 1 | 0 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-m7-p6` | `mod-7` | 1 | 1 | 0 | 1 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-m7-p7` | `mod-7` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m7-p8` | `mod-7` | 3 | 1 | 1 | 1 | 1 | 1 | 5 | razona | 3 / 0 |
| `ej-m7-p9` | `mod-7` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m7-p10` | `mod-7` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m7-p11` | `mod-7` | 3 | 1 | 1 | 1 | 1 | 1 | 5 | razona | 3 / 0 |
| `ej-m7-p12` | `mod-7` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m7-p13` | `mod-7` | 2 | 1 | 0 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-m7-p14` | `mod-7` | 3 | 1 | 2 | 1 | 1 | 1 | 6 | razona | 3 / 0 |
| `ej-m7-p15` | `mod-7` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m7-p16` | `mod-7` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m7-p17` | `mod-7` | 2 | 1 | 0 | 1 | 1 | 2 | 5 | aplica | 3 / 0 |
| `ej-m7-7-2` | `mod-7` | 3 | 2 | 0 | 2 | 1 | 1 | 6 | razona | 3 / 0 |
| `ej-m8-p1` | `mod-8` | 1 | 2 | 0 | 2 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-m8-p2` | `mod-8` | 2 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-m8-p3` | `mod-8` | 2 | 2 | 2 | 2 | 1 | 1 | 8 | razona | 3 / 0 |
| `ej-m8-p4` | `mod-8` | 2 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-m8-p5` | `mod-8` | 2 | 2 | 0 | 2 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-m8-p6` | `mod-8` | 1 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-m8-p7` | `mod-8` | 2 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-m8-p8` | `mod-8` | 2 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-m8-p9` | `mod-8` | 3 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-m8-p10` | `mod-8` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | recita sintaxis | 3 / 0 |
| `ej-m8-p11` | `mod-8` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m8-p12` | `mod-8` | 3 | 1 | 1 | 1 | 1 | 1 | 5 | razona | 3 / 0 |
| `ej-m8-p13` | `mod-8` | 1 | 2 | 0 | 2 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-m8-p14` | `mod-8` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m8-p15` | `mod-8` | 3 | 1 | 0 | 1 | 1 | 1 | 4 | razona | 3 / 0 |
| `ej-m8-6-1` | `mod-8` | 2 | 2 | 0 | 2 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-m8-6-2` | `mod-8` | 3 | 2 | 0 | 2 | 1 | 1 | 6 | razona | 3 / 0 |
| `ej-m9-p1` | `mod-9` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m9-p2` | `mod-9` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m9-p3` | `mod-9` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m9-p4` | `mod-9` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m9-p5` | `mod-9` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-m9-p6` | `mod-9` | 1 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-m9-p7` | `mod-9` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-m9-p8` | `mod-9` | 2 | 1 | 2 | 1 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-m9-p9` | `mod-9` | 2 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-m9-p10` | `mod-9` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-m9-p11` | `mod-9` | 1 | 2 | 1 | 2 | 1 | 1 | 7 | recita sintaxis | 3 / 0 |
| `ej-m9-p12` | `mod-9` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-m9-p13` | `mod-9` | 3 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m9-p3-1` | `mod-9` | 1 | 2 | 1 | 2 | 1 | 2 | 8 | recita sintaxis | 3 / 0 |
| `ej-m9-p3-2` | `mod-9` | 2 | 2 | 1 | 2 | 2 | 2 | 9 | razona | 3 / 0 |
| `ej-m9-p3-3` | `mod-9` | 3 | 2 | 1 | 2 | 2 | 2 | 9 | razona | 3 / 0 |
| `ej-m10-p1` | `mod-10` | 1 | 1 | 1 | 1 | 1 | 2 | 6 | recita sintaxis | 3 / 0 |
| `ej-m10-p2` | `mod-10` | 2 | 1 | 1 | 2 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-m10-1-3` | `mod-10` | 2 | 1 | 1 | 2 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-m10-p3` | `mod-10` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m10-2-2` | `mod-10` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m10-2-3` | `mod-10` | 3 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m10-3-1` | `mod-10` | 1 | 1 | 1 | 1 | 1 | 2 | 6 | recita sintaxis | 3 / 0 |
| `ej-m10-3-2` | `mod-10` | 3 | 1 | 1 | 2 | 2 | 2 | 8 | razona | 3 / 0 |
| `ej-m10-3-3` | `mod-10` | 3 | 1 | 1 | 2 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-e11-1` | `mod-11` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-e11-2` | `mod-11` | 2 | 2 | 0 | 2 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-e11-3` | `mod-11` | 1 | 1 | 2 | 1 | 1 | 1 | 6 | recita sintaxis | 3 / 0 |
| `ej-e11-4` | `mod-11` | 2 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-e11-5` | `mod-11` | 2 | 1 | 0 | 1 | 2 | 1 | 5 | aplica | 3 / 0 |
| `ej-e11-6` | `mod-11` | 2 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-e11-7` | `mod-11` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-e11-8` | `mod-11` | 2 | 1 | 0 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-m11-4-2` | `mod-11` | 3 | 1 | 0 | 1 | 1 | 1 | 4 | razona | 3 / 0 |
| `ej-e12-1` | `mod-12` | 1 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-e12-2` | `mod-12` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-e12-3` | `mod-12` | 2 | 2 | 0 | 2 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-e12-4` | `mod-12` | 2 | 2 | 0 | 2 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-e12-5` | `mod-12` | 1 | 2 | 0 | 2 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-e12-6` | `mod-12` | 2 | 2 | 1 | 2 | 2 | 2 | 9 | razona | 3 / 0 |
| `ej-e12-7` | `mod-12` | 3 | 2 | 2 | 2 | 1 | 1 | 8 | razona | 3 / 0 |
| `ej-e12-8` | `mod-12` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-e12-9` | `mod-12` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-e12-10` | `mod-12` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-e12-11` | `mod-12` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-m12-p4-1` | `mod-12` | 1 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m12-p4-2` | `mod-12` | 2 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-m12-p4-3` | `mod-12` | 3 | 2 | 2 | 2 | 2 | 1 | 9 | razona | 3 / 0 |
| `ej-e13-1` | `mod-13` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m13-1-2` | `mod-13` | 1 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-e13-2` | `mod-13` | 1 | 2 | 0 | 2 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-m13-2-2` | `mod-13` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-e13-3` | `mod-13` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-e13-4` | `mod-13` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-e13-5` | `mod-13` | 1 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-m13-4-2` | `mod-13` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-e13-6` | `mod-13` | 2 | 2 | 0 | 2 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-m13-5-2` | `mod-13` | 2 | 2 | 2 | 2 | 1 | 1 | 8 | razona | 3 / 0 |
| `ej-e13-7` | `mod-13` | 1 | 2 | 2 | 2 | 1 | 1 | 8 | razona | 3 / 0 |
| `ej-m13-6-2` | `mod-13` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m13-mb-1` | `mod-13` | 1 | 2 | 1 | 2 | 1 | 2 | 8 | recita sintaxis | 3 / 0 |
| `ej-m13-mb-2` | `mod-13` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m13-mb-3` | `mod-13` | 3 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m14-1-1` | `mod-14` | 1 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-m14-1-2` | `mod-14` | 2 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-e14-1` | `mod-14` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-e14-2` | `mod-14` | 2 | 1 | 1 | 2 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-e14-3` | `mod-14` | 2 | 1 | 2 | 2 | 2 | 2 | 9 | razona | 3 / 0 |
| `ej-e14-4` | `mod-14` | 2 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-e14-5` | `mod-14` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-m14-4-2` | `mod-14` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-e14-6` | `mod-14` | 2 | 2 | 2 | 2 | 1 | 2 | 9 | razona | 3 / 0 |
| `ej-m14-5-2` | `mod-14` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | recita sintaxis | 3 / 0 |
| `ej-e14-7` | `mod-14` | 1 | 1 | 0 | 1 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-m14-6-2` | `mod-14` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m14-mb-1` | `mod-14` | 1 | 2 | 1 | 2 | 1 | 2 | 8 | recita sintaxis | 3 / 0 |
| `ej-m14-mb-2` | `mod-14` | 2 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-m14-mb-3` | `mod-14` | 3 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-e15-1` | `mod-15` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-e15-2` | `mod-15` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-m15-2-1` | `mod-15` | 1 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-m15-2-2` | `mod-15` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-e15-3` | `mod-15` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-e15-4` | `mod-15` | 2 | 2 | 1 | 2 | 2 | 2 | 9 | razona | 3 / 0 |
| `ej-e15-5` | `mod-15` | 1 | 2 | 0 | 2 | 1 | 1 | 6 | recita sintaxis | 3 / 0 |
| `ej-e15-6` | `mod-15` | 2 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-e15-7` | `mod-15` | 2 | 1 | 1 | 2 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-e15-8` | `mod-15` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-e15-9` | `mod-15` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-e15-10` | `mod-15` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-e15-11` | `mod-15` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-e15-12` | `mod-15` | 2 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-m15-mb-1` | `mod-15` | 1 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-m15-mb-2` | `mod-15` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-m15-mb-3` | `mod-15` | 3 | 1 | 1 | 2 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-e16-1` | `mod-16` | 1 | 2 | 1 | 2 | 2 | 1 | 8 | razona | 3 / 0 |
| `ej-e16-2` | `mod-16` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-e16-3` | `mod-16` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-e16-4` | `mod-16` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-e16-5` | `mod-16` | 2 | 2 | 1 | 2 | 2 | 1 | 8 | razona | 3 / 0 |
| `ej-e16-6` | `mod-16` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-m16-3-2` | `mod-16` | 2 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-e16-7` | `mod-16` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-e16-8` | `mod-16` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-e16-9` | `mod-16` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-e16-10` | `mod-16` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-e16-11` | `mod-16` | 1 | 2 | 1 | 2 | 2 | 1 | 8 | razona | 3 / 0 |
| `ej-e16-12` | `mod-16` | 2 | 2 | 1 | 2 | 1 | 1 | 7 | razona | 3 / 0 |
| `ej-e16-13` | `mod-16` | 2 | 2 | 1 | 2 | 2 | 1 | 8 | razona | 3 / 0 |
| `ej-e16-14` | `mod-16` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-e16-15` | `mod-16` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-e16-16` | `mod-16` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-e16-20` | `mod-16` | 2 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-m16-7-2` | `mod-16` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-e16-17` | `mod-16` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-e16-18` | `mod-16` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-e16-19` | `mod-16` | 3 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-m16-mb-1` | `mod-16` | 1 | 2 | 1 | 2 | 2 | 2 | 9 | razona | 3 / 0 |
| `ej-m16-mb-2` | `mod-16` | 2 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-m16-mb-3` | `mod-16` | 3 | 2 | 2 | 2 | 2 | 1 | 9 | razona | 3 / 0 |
| `ej-e17-2` | `mod-17` | 1 | 1 | 2 | 1 | 1 | 1 | 6 | recita sintaxis | 3 / 0 |
| `ej-m17-1-2` | `mod-17` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-e17-1` | `mod-17` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-m17-2-2` | `mod-17` | 2 | 2 | 0 | 2 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-e17-3` | `mod-17` | 1 | 1 | 2 | 2 | 1 | 1 | 7 | recita sintaxis | 3 / 0 |
| `ej-e17-4` | `mod-17` | 2 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-m17-3-3` | `mod-17` | 2 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-e17-5` | `mod-17` | 1 | 1 | 2 | 1 | 1 | 1 | 6 | recita sintaxis | 3 / 0 |
| `ej-e17-6` | `mod-17` | 2 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-e17-7` | `mod-17` | 2 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-m17-4-4` | `mod-17` | 3 | 2 | 2 | 2 | 1 | 1 | 8 | razona | 3 / 0 |
| `ej-e17-8` | `mod-17` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-m17-5-2` | `mod-17` | 3 | 1 | 2 | 1 | 1 | 1 | 6 | razona | 3 / 0 |
| `ej-m17-mb-1` | `mod-17` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-m17-mb-2` | `mod-17` | 2 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-m17-mb-3` | `mod-17` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-m18-1-1` | `mod-18` | 1 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-m18-1-2` | `mod-18` | 2 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-e18-1` | `mod-18` | 1 | 2 | 1 | 2 | 1 | 2 | 8 | recita sintaxis | 3 / 0 |
| `ej-m18-2-2` | `mod-18` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-e18-2` | `mod-18` | 1 | 1 | 2 | 1 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-m18-3-2` | `mod-18` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-e18-3` | `mod-18` | 1 | 2 | 2 | 2 | 2 | 1 | 9 | razona | 3 / 0 |
| `ej-m18-4-2` | `mod-18` | 2 | 2 | 2 | 2 | 2 | 1 | 9 | razona | 3 / 0 |
| `ej-e18-4` | `mod-18` | 2 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-e18-5` | `mod-18` | 2 | 2 | 2 | 2 | 2 | 1 | 9 | razona | 3 / 0 |
| `ej-e18-6` | `mod-18` | 3 | 1 | 2 | 1 | 2 | 2 | 8 | razona | 3 / 0 |
| `ej-e18-7` | `mod-18` | 2 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-e18-8` | `mod-18` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-m18-mb-1` | `mod-18` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-m18-mb-2` | `mod-18` | 2 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-m18-mb-3` | `mod-18` | 3 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-mdb-1-1` | `mdb` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-mdb-1-2` | `mdb` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mdb-2-1` | `mdb` | 1 | 1 | 0 | 1 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-mdb-2-2` | `mdb` | 2 | 1 | 0 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-mdb-2-3` | `mdb` | 2 | 1 | 0 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-mdb-3-1` | `mdb` | 1 | 1 | 0 | 1 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-mdb-3-2` | `mdb` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-mdb-3-3` | `mdb` | 2 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-mdb-4-1` | `mdb` | 1 | 1 | 0 | 1 | 2 | 1 | 5 | aplica | 3 / 0 |
| `ej-mdb-4-2` | `mdb` | 2 | 1 | 0 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-mdb-5-1` | `mdb` | 2 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-mdb-5-2` | `mdb` | 2 | 1 | 0 | 1 | 1 | 1 | 4 | aplica | 3 / 0 |
| `ej-mdb-5-3` | `mdb` | 3 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mdb-mb-1` | `mdb` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-mdb-mb-2` | `mdb` | 2 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-mdb-mb-3` | `mdb` | 3 | 2 | 1 | 2 | 2 | 2 | 9 | razona | 3 / 0 |
| `ej-mauto-1-1` | `mauto` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-mauto-1-2` | `mauto` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-mauto-2-1` | `mauto` | 1 | 1 | 0 | 1 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-mauto-2-2` | `mauto` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-mauto-2-3` | `mauto` | 3 | 1 | 1 | 1 | 1 | 2 | 6 | razona | 3 / 0 |
| `ej-mauto-3-1` | `mauto` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mauto-3-2` | `mauto` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mauto-3-3` | `mauto` | 3 | 1 | 1 | 1 | 1 | 2 | 6 | razona | 3 / 0 |
| `ej-mauto-4-1` | `mauto` | 1 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-mauto-4-2` | `mauto` | 2 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-mauto-5-1` | `mauto` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mauto-5-2` | `mauto` | 2 | 1 | 2 | 1 | 2 | 2 | 8 | razona | 3 / 0 |
| `ej-mauto-5-3` | `mauto` | 3 | 1 | 1 | 1 | 1 | 2 | 6 | razona | 3 / 0 |
| `ej-mauto-mb-1` | `mauto` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-mauto-mb-2` | `mauto` | 2 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-mauto-mb-3` | `mauto` | 3 | 1 | 2 | 1 | 2 | 2 | 8 | razona | 3 / 0 |
| `ej-mweb-1-1` | `mweb` | 1 | 1 | 0 | 1 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-mweb-1-2` | `mweb` | 2 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-mweb-2-1` | `mweb` | 1 | 1 | 0 | 1 | 1 | 1 | 4 | recita sintaxis | 3 / 0 |
| `ej-mweb-2-2` | `mweb` | 2 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-mweb-2-3` | `mweb` | 3 | 1 | 2 | 1 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-mweb-3-1` | `mweb` | 1 | 1 | 1 | 1 | 1 | 2 | 6 | aplica | 3 / 0 |
| `ej-mweb-3-2` | `mweb` | 2 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-mweb-3-3` | `mweb` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-mweb-4-1` | `mweb` | 1 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-mweb-4-2` | `mweb` | 2 | 1 | 2 | 1 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-mweb-4-3` | `mweb` | 3 | 1 | 1 | 1 | 1 | 1 | 5 | razona | 3 / 0 |
| `ej-mweb-5-1` | `mweb` | 1 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-mweb-5-2` | `mweb` | 2 | 1 | 2 | 1 | 1 | 2 | 7 | razona | 3 / 0 |
| `ej-mweb-mb-1` | `mweb` | 1 | 2 | 2 | 2 | 1 | 2 | 9 | razona | 3 / 0 |
| `ej-mweb-mb-2` | `mweb` | 2 | 2 | 1 | 2 | 2 | 2 | 9 | razona | 3 / 0 |
| `ej-mweb-mb-3` | `mweb` | 3 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 3 / 0 |
| `ej-mdatos-1-1` | `mdatos` | 1 | 1 | 1 | 1 | 2 | 1 | 6 | recita sintaxis | 3 / 0 |
| `ej-mdatos-1-2` | `mdatos` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-mdatos-2-1` | `mdatos` | 1 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-mdatos-2-2` | `mdatos` | 2 | 2 | 2 | 2 | 2 | 1 | 9 | razona | 3 / 0 |
| `ej-mdatos-2-3` | `mdatos` | 3 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mdatos-3-1` | `mdatos` | 1 | 1 | 1 | 1 | 1 | 1 | 5 | aplica | 3 / 0 |
| `ej-mdatos-3-2` | `mdatos` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mdatos-3-3` | `mdatos` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-mdatos-4-1` | `mdatos` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | recita sintaxis | 3 / 0 |
| `ej-mdatos-4-2` | `mdatos` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mdatos-4-3` | `mdatos` | 3 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mdatos-5-1` | `mdatos` | 1 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mdatos-5-2` | `mdatos` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mdatos-mb-1` | `mdatos` | 1 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-mdatos-mb-2` | `mdatos` | 2 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mdatos-mb-3` | `mdatos` | 3 | 1 | 2 | 1 | 2 | 2 | 8 | razona | 3 / 0 |
| `ej-mportafolio-1` | `mportafolio` | 3 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 3 / 0 |
| `ej-mportafolio-2` | `mportafolio` | 3 | 1 | 2 | 1 | 2 | 1 | 7 | razona | 3 / 0 |
| `ej-mportafolio-3` | `mportafolio` | 3 | 2 | 2 | 2 | 2 | 2 | 10 | razona | 6 / 0 |
| `ej-mexam-fundamentos-1` | `mexam` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-mexam-fundamentos-2` | `mexam` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-mexam-programador-1` | `mexam` | 2 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 3 / 0 |
| `ej-mexam-programador-2` | `mexam` | 3 | 2 | 2 | 2 | 2 | 1 | 9 | razona | 3 / 0 |
| `ej-mexam-profesional-1` | `mexam` | 2 | 1 | 0 | 2 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-mexam-profesional-2` | `mexam` | 3 | 1 | 1 | 1 | 1 | 2 | 6 | razona | 3 / 0 |
| `ej-mexam-algoritmico-1` | `mexam` | 2 | 1 | 1 | 1 | 2 | 1 | 6 | aplica | 3 / 0 |
| `ej-mexam-algoritmico-2` | `mexam` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 3 / 0 |
| `ej-mexam-experto-1` | `mexam` | 2 | 1 | 2 | 1 | 1 | 1 | 6 | aplica | 3 / 0 |
| `ej-mexam-experto-2` | `mexam` | 3 | 2 | 2 | 2 | 2 | 1 | 9 | razona | 3 / 0 |
| `ej-pset-m9` | `mod-9` | 3 | 1 | 1 | 1 | 1 | 2 | 6 | razona | 10 / 0 |
| `ej-pset-m12` | `mod-12` | 3 | 2 | 2 | 2 | 2 | 1 | 9 | razona | 10 / 0 |
| `ej-pset-m13` | `mod-13` | 3 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 10 / 0 |
| `ej-pset-m14` | `mod-14` | 3 | 1 | 1 | 1 | 2 | 2 | 7 | razona | 10 / 0 |
| `ej-pset-m16` | `mod-16` | 3 | 1 | 1 | 1 | 2 | 1 | 6 | razona | 10 / 0 |
| `ej-pset-portafolio` | `mportafolio` | 3 | 2 | 1 | 2 | 1 | 2 | 8 | razona | 10 / 0 |
| `ej-pset-mdb` | `mdb` | 3 | 2 | 1 | 2 | 2 | 2 | 9 | razona | 10 / 0 |
| `ej-pset-mauto` | `mauto` | 3 | 1 | 2 | 1 | 2 | 2 | 8 | razona | 10 / 0 |
| `ej-pset-mweb` | `mweb` | 3 | 1 | 2 | 1 | 2 | 2 | 8 | razona | 10 / 0 |
| `ej-pset-mdatos` | `mdatos` | 3 | 1 | 2 | 1 | 2 | 2 | 8 | razona | 10 / 0 |
