# Matriz de Cobertura Curricular · Optimización (`INF30625`)

- **Versión:** `1.0.0` (rama `optimizacion`)
- **Fuente oficial:** Programa de Asignatura `INF30625` — Departamento de Informática, USM (`5 SCT-Chile`, `129,36` h totales, `17` semanas; prerrequisitos `INF129` y `MAT061`).
- **Archivo estructurado:** [`docs/matriz-cobertura-optimizacion.json`](matriz-cobertura-optimizacion.json)
- **Validador automático:** `node tools/validate-optimizacion-matriz.mjs`

---

## 1. Tablero de verificación docente (de un vistazo)

Todos los contenidos oficiales declarados en los 3 Resultados de Aprendizaje (`RdA1`–`RdA3`) tienen al menos una clase, una práctica y una evaluación sumativa asignada (`14/14` cubiertos, `0` sin enseñar, `0` sin evaluar):

| ID Oficial | RdA | Contenido oficial del programa `INF30625` | Unidad | Clases | Práctica | Evaluación | Enseñado | Evaluado |
| :--- | :---: | :--- | :---: | :--- | :--- | :--- | :---: | :---: |
| `INF-O-01` | `RdA1` | Modelamiento: CSP y optimización con satisfacción de restricciones (COP) | `O1` | `O1-2` | `P-O1-2` | `C1` | ✅ | ✅ |
| `INF-O-02` | `RdA1` | Conceptos de parámetros, variables, restricciones y función objetivo | `O1` | `O1-1` | `P-O1-1` | `C1`, `P1` | ✅ | ✅ |
| `INF-O-03` | `RdA1` | Conceptos de solución, solución factible, óptima local y óptima global | `O1` | `O1-3` | `P-O1-3` | `C1` | ✅ | ✅ |
| `INF-O-04` | `RdA1` | Ejemplos de modelos (distribución, planificación, multiperíodo) | `O2` | `O2-1`, `O2-2`, `O2-3` | `P-O2-1`, `P-O2-2`, `P-O2-3` | `C1`, `P1` | ✅ | ✅ |
| `INF-O-05` | `RdA2` | Técnicas completas en PL: método gráfico | `O3` | `O3-1`, `O3-2` | `P-O3-1`, `P-O3-2` | `C2`, `P1` | ✅ | ✅ |
| `INF-O-06` | `RdA2` | Técnicas completas en PL: método simplex | `O4` | `O4-1`, `O4-2`, `O4-3` | `P-O4-1`, `P-O4-2`, `P-O4-3` | `C2`, `C3`, `P1` | ✅ | ✅ |
| `INF-O-07` | `RdA2` | PLE: método gráfico | `O6` | `O6-1`, `O6-2` | `P-O6-1`, `P-O6-2` | `C4`, `P2` | ✅ | ✅ |
| `INF-O-08` | `RdA2` | PLE: técnica de ramificación y acotamiento (*Branch & Bound*) | `O7` | `O7-1`, `O7-2` | `P-O7-1`, `P-O7-2` | `C4`, `P2` | ✅ | ✅ |
| `INF-O-09` | `RdA2` | Técnicas de programación con restricciones (CP) | `O8` | `O8-1`, `O8-2` | `P-O8-1`, `P-O8-2` | `C5`, `P2` | ✅ | ✅ |
| `INF-O-10` | `RdA3` | Problemas especiales de PL y PLE: problema de transporte | `O9` | `O9-1`, `O9-2` | `P-O9-1` | `C6`, `P3` | ✅ | ✅ |
| `INF-O-11` | `RdA3` | Problemas especiales de PL y PLE: problema de transbordo | `O9` | `O9-2` | `P-O9-2` | `C6`, `P3` | ✅ | ✅ |
| `INF-O-12` | `RdA3` | El problema de asignación | `O10` | `O10-1` | `P-O10-1` | `C6`, `P3` | ✅ | ✅ |
| `INF-O-13` | `RdA3` | El problema del vendedor viajero (TSP) | `O10` | `O10-2` | `P-O10-2` | `C7`, `P3` | ✅ | ✅ |
| `INF-O-14` | `RdA3` | Modelos y algoritmos específicos + implementación computacional para decisiones | `O11` | `O11-1`, `O11-2` | `P-O11-1`, `P-O11-2` | `C7`, `P1`–`P3` | ✅ | ✅ |

---

## 2. Separación de alcance: Repaso previo, Cobertura oficial y Extensiones

| Categoría | Unidades | Propósito respecto al programa `INF30625` |
| :--- | :---: | :--- |
| **Repaso previo** | `O0` | Nivela los prerrequisitos formales (`INF129` algoritmos/colecciones y `MAT061` sistemas lineales/pivoteo) sin consumir semanas de contenidos nuevos. |
| **Cobertura oficial** | `O1`–`O4`, `O6`–`O11` | Cubre íntegramente `RdA1`, `RdA2` y `RdA3` (`INF-O-01` a `INF-O-14`), junto con las competencias `CTS2` y `CTS6`. |
| **Extensiones del curso** | `O5`, `O12` | Profundizan análisis de sensibilidad/dualidad (`O5`, puente entre `RdA2` y toma de decisiones) y optimización no lineal/metaheurísticas (`O12`, contraste local vs. global y TSP a escala). |

---

## 3. Decisiones del curso (donde el programa no especifica método, herramienta o alcance)

1. **`DEC-01` · Herramienta computacional:** El programa exige herramientas computacionales sin imponer un paquete propietario. **Decisión del curso:** se usa Python 3 en navegador (Pyodide) con implementaciones propias en Python puro para algoritmos pedagógicos (Simplex, AC-3, Vogel/MODI, Húngaro) y `scipy.optimize` (`linprog` / `milp`) para resolución numérica.
2. **`DEC-02` · Cantidad exacta de evaluaciones:** El programa fija `6 a 8` controles y `2 a 3` proyectos. **Decisión del curso:** `7` controles (`C1`–`C7`, `50%`) y `3` proyectos (`P1`–`P3`, `50%`).
3. **`DEC-03` · Alcance de Programación con Restricciones (CP):** El programa solo nombra *técnicas de programación con restricciones*. **Decisión del curso:** dominios finitos, propagación por consistencia de arco (`AC-3`), restricciones globales (`all-different`) y *backtracking* con heurística `MRV`.
4. **`DEC-04` · Algoritmos específicos en `RdA3`:** El programa deja abierto *modelos y algoritmos específicos*. **Decisión del curso:** Vogel + MODI (`u-v`) para transporte, Algoritmo Húngaro para asignación, formulaciones `MTZ`/`DFJ` para TSP, y flujo máximo / ruta más corta en redes.
5. **`DEC-05` · Aislamiento de nivelación y extensiones:** Los temas de entrada (`INF129`, `MAT061`) y ampliaciones (`O5`, `O12`) se separan explícitamente para que un revisor distinga de inmediato qué es exigencia mínima de `INF30625` y qué es valor agregado.

---

## 4. Detalle por unidad y clase (`O0`–`O12`)

### `O0` · Nivelación: Álgebra Lineal y Estructuras en Python *(Repaso previo · Semana 1)*
- **`O0-1` · Sistemas lineales, matrices y pivoteo gaussiano**
  - *Objetivo verificable:* Resolver un sistema de 3 ecuaciones lineales mediante operaciones elementales de fila identificando variables básicas y libres.
  - *Prerrequisitos:* `MAT061` (matrices y sistemas lineales).
  - *Ejercicio de comprobación:* `ej-opt-o0-1` · *Práctica:* `P-O0-1` (Ayudantía 1: pivoteo en Python) · *Evaluación:* Diagnóstico `O0` (formativo).
- **`O0-2` · Semiplanos, convexidad básica y grafos en Python**
  - *Objetivo verificable:* Evaluar factibilidad de un punto frente a desigualdades lineales y representar una red dirigida como diccionario de adyacencia.
  - *Prerrequisitos:* `INF129` (colecciones y funciones), `O0-1`.
  - *Ejercicio de comprobación:* `ej-opt-o0-2` · *Práctica:* `P-O0-2` (Verificador de restricciones) · *Evaluación:* Diagnóstico `O0` (formativo).

### `O1` · Fundamentos de Modelamiento Matemático *(Cobertura oficial · Semana 2)*
- **`O1-1` · Anatomía del modelo: parámetros, variables, restricciones y función objetivo** (`INF-O-02`)
  - *Objetivo verificable:* Distinguir parámetros, variables de decisión, restricciones y función objetivo en un enunciado de ruteo o manufactura.
  - *Prerrequisitos:* `O0-1`, `O0-2`.
  - *Ejercicio:* `ej-opt-o1-1` · *Práctica:* `P-O1-1` · *Evaluación:* `C1`, `P1`.
- **`O1-2` · Problemas CSP vs. problemas COP** (`INF-O-01`)
  - *Objetivo verificable:* Clasificar y formular una asignación de frecuencias o turnos como CSP y extenderla a COP agregando una función objetivo.
  - *Prerrequisitos:* `O1-1`.
  - *Ejercicio:* `ej-opt-o1-2` · *Práctica:* `P-O1-2` · *Evaluación:* `C1`.
- **`O1-3` · Factibilidad, óptimo local y óptimo global** (`INF-O-03`)
  - *Objetivo verificable:* Identificar soluciones infactibles, factibles subóptimas, óptimos locales y globales sobre un dominio dado.
  - *Prerrequisitos:* `O1-1`.
  - *Ejercicio:* `ej-opt-o1-3` · *Práctica:* `P-O1-3` · *Evaluación:* `C1`.

### `O2` · Modelos Clásicos de Operaciones y Sistemas Multiperíodo *(Cobertura oficial · Semana 3)*
- **`O2-1` · Modelos de mezcla, capacidad y planificación de actividades** (`INF-O-04`)
  - *Objetivo verificable:* Formular un modelo lineal completo de planificación de servidores o mezcla de producción respetando cotas de capacidad.
  - *Prerrequisitos:* `O1-1`, `O1-3`.
  - *Ejercicio:* `ej-opt-o2-1` · *Práctica:* `P-O2-1` · *Evaluación:* `C1`, `P1`.
- **`O2-2` · Modelos de distribución y sistemas multiperíodo** (`INF-O-04`)
  - *Objetivo verificable:* Escribir ecuaciones de conservación de inventario entre períodos $t$ y $t+1$ con costos de producción, almacenamiento y demanda.
  - *Prerrequisitos:* `O2-1`.
  - *Ejercicio:* `ej-opt-o2-2` · *Práctica:* `P-O2-2` · *Evaluación:* `C1`, `P1`.
- **`O2-3` · Consistencia dimensional y suficiencia de datos** (`INF-O-04`, `INF-O-14`)
  - *Objetivo verificable:* Detectar inconsistencias de unidades o datos faltantes que invalidan o dejan subdeterminado un modelo antes de resolverlo.
  - *Prerrequisitos:* `O2-2`.
  - *Ejercicio:* `ej-opt-o2-3` · *Práctica:* `P-O2-3` · *Evaluación:* `C1`, `P1`.

### `O3` · Programación Lineal: Método Gráfico *(Cobertura oficial · Semana 4)*
- **`O3-1` · Región factible poliedral y rectas de nivel** (`INF-O-05`)
  - *Objetivo verificable:* Trazar la región factible de un PL en 2 variables, calcular sus vértices y determinar el óptimo mediante rectas de isoutilidad.
  - *Prerrequisitos:* `O0-2`, `O2-1`.
  - *Ejercicio:* `ej-opt-o3-1` · *Práctica:* `P-O3-1` · *Evaluación:* `C2`, `P1`.
- **`O3-2` · Casos especiales en PL: múltiples óptimos, infactibilidad y no acotación** (`INF-O-05`)
  - *Objetivo verificable:* Diagnosticar geométricamente si un PL es infactible, no acotado o posee infinitas soluciones óptimas en una arista.
  - *Prerrequisitos:* `O3-1`.
  - *Ejercicio:* `ej-opt-o3-2` · *Práctica:* `P-O3-2` · *Evaluación:* `C2`.

### `O4` · Programación Lineal: Método Simplex *(Cobertura oficial · Semanas 5–6)*
- **`O4-1` · Forma estándar, holguras y soluciones básicas factibles** (`INF-O-06`)
  - *Objetivo verificable:* Convertir un modelo PL general a forma estándar y enumerar variables básicas y no básicas de una base inicial.
  - *Prerrequisitos:* `O0-1`, `O3-1`.
  - *Ejercicio:* `ej-opt-o4-1` · *Práctica:* `P-O4-1` · *Evaluación:* `C2`, `P1`.
- **`O4-2` · Simplex tabular: costos reducidos, razón mínima y pivoteo** (`INF-O-06`)
  - *Objetivo verificable:* Ejecutar iteraciones completas de tabla Simplex seleccionando variable entrante, razón mínima y actualizando la base hasta optimalidad.
  - *Prerrequisitos:* `O4-1`.
  - *Ejercicio:* `ej-opt-o4-2` · *Práctica:* `P-O4-2` · *Evaluación:* `C2`, `C3`, `P1`.
- **`O4-3` · Variables artificiales (Dos Fases) y degeneración** (`INF-O-06`)
  - *Objetivo verificable:* Resolver un PL con restricciones $\ge$ o $=$ mediante el método de Dos Fases y detectar infactibilidad o degeneración.
  - *Prerrequisitos:* `O4-2`.
  - *Ejercicio:* `ej-opt-o4-3` · *Práctica:* `P-O4-3` · *Evaluación:* `C3`, `P1`.

### `O5` · Dualidad y Análisis de Sensibilidad en PL *(Extensión del curso · Semana 7)*
- **`O5-1` · Problema dual y precios sombra**
  - *Objetivo verificable:* Construir el dual de un PL primal e interpretar económicamente el precio sombra de una restricción activa.
  - *Prerrequisitos:* `O4-2`.
  - *Ejercicio:* `ej-opt-o5-1` · *Práctica:* `P-O5-1` · *Evaluación:* `C3` (extensión), `P1`.
- **`O5-2` · Sensibilidad en coeficientes objetivo y recursos**
  - *Objetivo verificable:* Calcular intervalos de variación de un lado derecho o costo objetivo sin perder la base óptima actual.
  - *Prerrequisitos:* `O5-1`.
  - *Ejercicio:* `ej-opt-o5-2` · *Práctica:* `P-O5-2` · *Evaluación:* `P1`.

### `O6` · Programación Lineal Entera: Modelado y Método Gráfico *(Cobertura oficial · Semana 8)*
- **`O6-1` · Variables enteras, binarias y restricciones lógicas** (`INF-O-07`)
  - *Objetivo verificable:* Modelar decisiones sí/no, costos fijos (Big-M) y exclusión mutua usando variables binarias.
  - *Prerrequisitos:* `O2-1`, `O4-1`.
  - *Ejercicio:* `ej-opt-o6-1` · *Práctica:* `P-O6-1` · *Evaluación:* `C4`, `P2`.
- **`O6-2` · Método gráfico en PLE y trampa del redondeo** (`INF-O-07`)
  - *Objetivo verificable:* Resolver un PLE de 2 variables sobre la retícula entera y demostrar mediante contraejemplo cuándo el redondeo de la relajación lineal falla.
  - *Prerrequisitos:* `O3-1`, `O6-1`.
  - *Ejercicio:* `ej-opt-o6-2` · *Práctica:* `P-O6-2` · *Evaluación:* `C4`, `P2`.

### `O7` · Programación Lineal Entera: Ramificación y Acotamiento *(Cobertura oficial · Semanas 9–10)*
- **`O7-1` · Árbol de ramificación, relajación y reglas de poda** (`INF-O-08`)
  - *Objetivo verificable:* Construir el árbol completo de *Branch & Bound* para un PLE pequeño justificando cada poda por cota, infactibilidad o integralidad.
  - *Prerrequisitos:* `O4-2`, `O6-2`.
  - *Ejercicio:* `ej-opt-o7-1` · *Práctica:* `P-O7-1` · *Evaluación:* `C4`, `P2`.
- **`O7-2` · Estrategias de búsqueda y brecha de optimalidad (MIP Gap)** (`INF-O-08`)
  - *Objetivo verificable:* Calcular el *gap* relativo entre cota dual y mejor solución incumbente y comparar búsqueda por mejor cota vs. profundidad.
  - *Prerrequisitos:* `O7-1`.
  - *Ejercicio:* `ej-opt-o7-2` · *Práctica:* `P-O7-2` · *Evaluación:* `C4`, `P2`.

### `O8` · Programación con Restricciones (CP) *(Cobertura oficial · Semana 11)*
- **`O8-1` · Dominios finitos, restricciones globales y propagación** (`INF-O-09`)
  - *Objetivo verificable:* Reducir iterativamente los dominios de un problema de horarios o asignación de canales mediante propagación de restricciones binarias y `all-different`.
  - *Prerrequisitos:* `O1-2`.
  - *Ejercicio:* `ej-opt-o8-1` · *Práctica:* `P-O8-1` · *Evaluación:* `C5`, `P2`.
- **`O8-2` · Consistencia de arco (AC-3) y backtracking con MRV** (`INF-O-09`)
  - *Objetivo verificable:* Aplicar `AC-3` sobre un grafo de restricciones y ejecutar *backtracking* con heurística `MRV` (mínimos valores restantes).
  - *Prerrequisitos:* `O8-1`.
  - *Ejercicio:* `ej-opt-o8-2` · *Práctica:* `P-O8-2` · *Evaluación:* `C5`, `P2`.

### `O9` · Problemas Especiales: Transporte y Transbordo *(Cobertura oficial · Semanas 12–13)*
- **`O9-1` · Problema de transporte y soluciones iniciales (Vogel)** (`INF-O-10`)
  - *Objetivo verificable:* Formular un modelo de transporte balanceado (o con nodo ficticio) y obtener una solución básica inicial con el método de aproximación de Vogel.
  - *Prerrequisitos:* `O2-2`, `O4-1`.
  - *Ejercicio:* `ej-opt-o9-1` · *Práctica:* `P-O9-1` · *Evaluación:* `C6`, `P3`.
- **`O9-2` · Optimalidad en transporte (MODI) y modelo de transbordo** (`INF-O-10`, `INF-O-11`)
  - *Objetivo verificable:* Verificar optimalidad mediante multiplicadores $u$-$v$ (MODI) y formular un problema de transbordo con nodos intermedios capacitados.
  - *Prerrequisitos:* `O9-1`.
  - *Ejercicio:* `ej-opt-o9-2` · *Práctica:* `P-O9-2` · *Evaluación:* `C6`, `P3`.

### `O10` · Asignación y Problema del Vendedor Viajero (TSP) *(Cobertura oficial · Semana 14)*
- **`O10-1` · Problema de asignación y algoritmo Húngaro** (`INF-O-12`)
  - *Objetivo verificable:* Resolver una matriz de costos $N \times N$ mediante reducción por filas/columnas y cobertura mínima de ceros (Húngaro).
  - *Prerrequisitos:* `O9-1`.
  - *Ejercicio:* `ej-opt-o10-1` · *Práctica:* `P-O10-1` · *Evaluación:* `C6`, `P3`.
- **`O10-2` · Problema del Vendedor Viajero (TSP) y eliminación de subtours** (`INF-O-13`)
  - *Objetivo verificable:* Formular el TSP como PLE con eliminación de subtours (`MTZ`) y detectar subtours en una relajación lineal.
  - *Prerrequisitos:* `O7-1`, `O10-1`.
  - *Ejercicio:* `ej-opt-o10-2` · *Práctica:* `P-O10-2` · *Evaluación:* `C7`, `P3`.

### `O11` · Implementación Computacional y Algoritmos Específicos *(Cobertura oficial · Semana 15)*
- **`O11-1` · Implementación de PL y PLE en Python (`linprog` / `milp`)** (`INF-O-14`)
  - *Objetivo verificable:* Codificar un modelo de transporte/asignación/PLE en Python, resolverlo con `scipy.optimize` y verificar factibilidad y convergencia.
  - *Prerrequisitos:* `O9-2`, `O10-2`.
  - *Ejercicio:* `ej-opt-o11-1` · *Práctica:* `P-O11-1` · *Evaluación:* `C7`, `P3`.
- **`O11-2` · Algoritmos específicos de redes y análisis para toma de decisiones** (`INF-O-14`)
  - *Objetivo verificable:* Aplicar ruta más corta / flujo máximo o heurística constructiva de TSP e interpretar calidad y suficiencia de los datos del reporte.
  - *Prerrequisitos:* `O11-1`.
  - *Ejercicio:* `ej-opt-o11-2` · *Práctica:* `P-O11-2` · *Evaluación:* `C7`, `P3`.

### `O12` · Extensiones: Optimización No Lineal y Metaheurísticas *(Extensión del curso · Semanas 16–17)*
- **`O12-1` · Optimización no lineal y descenso de gradiente**
  - *Objetivo verificable:* Ejecutar 3 pasos de descenso de gradiente sobre una función cuadrática convexa y contrastar con óptimos locales no convexos.
  - *Prerrequisitos:* `O1-3`, `O11-1`.
  - *Ejercicio:* `ej-opt-o12-1` · *Práctica:* `P-O12-1` · *Evaluación:* Formativa / extensión.
- **`O12-2` · Búsqueda local 2-opt y recocido simulado para TSP**
  - *Objetivo verificable:* Mejorar un tour TSP mediante intercambios `2-opt` y medir la brecha frente a la cota entera obtenida en `O10-2`.
  - *Prerrequisitos:* `O10-2`, `O11-2`.
  - *Ejercicio:* `ej-opt-o12-2` · *Práctica:* `P-O12-2` · *Evaluación:* `P3` (sección comparativa).

---

## 5. Ruta de 17 semanas, 7 controles y 3 proyectos

### Regla de calificación oficial (`INF30625`)
$$\text{NF} = 0{,}50 \cdot \text{Con} + 0{,}50 \cdot \text{Pro}$$
- **Aprobación:** $\text{Con} \ge 50$, $\text{Pro} \ge 50$ y $\text{NF} \ge 55$.
- **Reprobación:** si $\text{Con} < 50$ o $\text{Pro} < 50$, entonces $\text{NF} = \min(\text{Con}, \text{Pro})$.

| Semana | Unidad(es) | Foco semanal | Hitos evaluativos |
| :---: | :---: | :--- | :--- |
| 1 | `O0` | Nivelación `INF129` + `MAT061` (pivoteo, semiplanos, grafos en Python) | Diagnóstico `O0` (formativo) |
| 2 | `O1` | Modelamiento: parámetros, variables, restricciones, objetivo, CSP/COP, óptimo local/global | — |
| 3 | `O2` | Modelos de operaciones, distribución, multiperíodo y consistencia de datos | **Control 1 (`C1`)** · `O1`–`O2` |
| 4 | `O3` | PL Método Gráfico y casos especiales | — |
| 5 | `O4` | PL Forma estándar y Simplex tabular | **Control 2 (`C2`)** · `O3` + `O4-1`/`O4-2` |
| 6 | `O4` | Simplex Dos Fases y degeneración | — |
| 7 | `O5` | Extensión: Dualidad, precios sombra y sensibilidad | **Control 3 (`C3`)** · `O4-3` + `O5` · **Proyecto 1 (`P1`)** |
| 8 | `O6` | PLE: Variables binarias, Big-M, método gráfico y relajación | — |
| 9 | `O7` | PLE: Ramificación y acotamiento (*Branch & Bound*) | — |
| 10 | `O7` | Estrategias B&B y brecha de optimalidad | **Control 4 (`C4`)** · `O6`–`O7` |
| 11 | `O8` | Programación con Restricciones (CP): propagación, `AC-3`, *backtracking* `MRV` | **Control 5 (`C5`)** · `O8` · **Proyecto 2 (`P2`)** |
| 12 | `O9` | Problema de Transporte: balance y Vogel | — |
| 13 | `O9` | MODI (`u-v`) y Problema de Transbordo | **Control 6 (`C6`)** · `O9` + `O10-1` |
| 14 | `O10` | Asignación (Húngaro) y Vendedor Viajero (TSP con `MTZ`) | — |
| 15 | `O11` | Implementación en Python (`scipy.optimize`) y algoritmos de redes | **Control 7 (`C7`)** · `O10-2` + `O11` |
| 16 | `O12` | Extensión: No lineal (gradiente) y `2-opt` para TSP | — |
| 17 | `O12` | Cierre integrador, defensa de proyecto y evaluación recuperativa | **Proyecto 3 (`P3`)** |
