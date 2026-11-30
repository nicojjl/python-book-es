# Diseño del Proyecto Integrador 1 — Mini-libreta semanal de gastos

> Ubicación en el libro: cierre del **Módulo 3** (`m3-proyecto-1`, inmediatamente después de `m3-resumen`).  
> Alcance pedagógico: integra únicamente conceptos de **M0–M3** (**0 conceptos nuevos**; no usa `if`, `while`, `dict`, `def`, `import`, `input()` ni comprensiones de listas).

## 1. Contexto real y justificación de la elección

Entre las dos propuestas evaluadas (**mini-libreta de gastos** vs. **ficha de feria**), se eligió la **mini-libreta semanal de gastos (feria, transporte y almacén)** por tres motivos:

1. **Cobertura natural de todos los tipos vistos en M0–M3:** combina textos formateados con f-strings (conceptos), enteros (montos en pesos), listas mutables (registro diario que crece con `append()`), tuplas inmutables (registros `(concepto, monto)` y metas fijas de la semana), bucles `for` con acumuladores, `range()`, `sum()`/`min()`/`max()`/`len()`, `sorted(..., reverse=True)` y *slicing* (`[:3]`, `[-3:]`).
2. **Transferencia inmediata para el estudiante:** cualquier persona entiende al instante qué significa sumar gastos diarios, ver el gasto mayor/menor y comparar la primera mitad de la semana con la segunda, sin jerga comercial ajena.
3. **Continuidad con los módulos previos y siguientes:** retoma el contexto cotidiano de boletas y compras trabajado en M1–M3 y deja la puerta abierta para añadir alertas de presupuesto con `if` en el Módulo 4.

## 2. Objetivos medibles

Al completar las 3 etapas del proyecto, el estudiante podrá:

1. Modelar registros fijos mediante tuplas `(concepto, monto)` almacenadas dentro de una lista mutable y recorrerlas con desempaquetado en un bucle `for`.
2. Calcular indicadores agregados (`sum()`, `min()`, `max()`, `len()` y promedio) acumulando datos en listas auxiliares sin modificar los registros originales.
3. Extraer subconjuntos con *slicing* (`[:3]`, `[3:]`) y generar vistas ordenadas temporales con `sorted(..., reverse=True)`.
4. Escribir scripts legibles y verificables bajo PEP 8 (nombres en `snake_case`, 4 espacios de indentación y cero errores de sintaxis o lógica).

## 3. Mapa de conceptos reutilizados (con lección de origen)

| Concepto aplicado | Lección de origen | Uso concreto en el proyecto |
| :--- | :--- | :--- |
| Ejecución secuencial y `print()` | M0-L1, M1-L1 | Impresión ordenada del reporte semanal |
| Variables en `snake_case` y reasignación | M1-L2 | Acumuladores (`total`), variables descriptivas |
| Strings, `.title()` y f-strings | M1-L3 | Formato de líneas de detalle y montos |
| Enteros, suma y división `/` | M1-L4 | Cálculo de totales y promedios |
| Listas, indexación y `append()` | M2-L1, M2-L2 | Construcción de la lista de montos desde `[]` |
| `sorted(..., reverse=True)` y `len()` | M2-L3 | Top 3 de mayores gastos sin alterar el orden original |
| Bucles `for` e indentación limpia | M3-L1, M3-L2 | Recorrido de registros y totales fuera del bucle |
| `range()`, `min()`, `max()`, `sum()` | M3-L3 | Numeración de filas y estadísticas rápidas |
| *Slicing* (`[:3]`, `[3:]`, `[:]`) | M3-L4 | Copia independiente y corte de la semana en dos mitades |
| Tuplas inmutables y desempaquetado | M3-L5 | Registros `(concepto, monto)` y meta semanal fija |
| Estilo PEP 8 | M3-L6 | 4 espacios, nombres claros, separación por bloques |

## 4. Estructura en 3 etapas con andamiaje

1. **Etapa 1 — Guiada (`ej-m3-p1-1`, nivel ★):** código base casi completo con 4 registros de gastos en tuplas `(concepto, monto)`. El alumno completa el bucle `for` con desempaquetado, acumula `total` y muestra el detalle numerado + total final fuera del bucle.
2. **Etapa 2 — Aplicada (`ej-m3-p1-2`, nivel ★★):** partiendo de 6 gastos diarios en una lista, el alumno construye la lista de montos con `for` + `append()`, calcula `sum()`, `min()`, `max()` y promedio, y muestra los **3 montos más altos** con `sorted(..., reverse=True)[:3]`.
3. **Etapa 3 — Reto (`ej-m3-p1-3`, nivel ★★★):** el alumno crea una copia independiente con `[:]`, agrega un gasto olvidado con `append()`, compara los subtotales de la primera mitad (`[:3]`) y la segunda mitad (`[3:]`), desempaqueta la tupla inmutable `presupuesto_base = (15000, 10000)` y entrega un cierre limpio en formato PEP 8.

## 5. Criterios de aceptación verificables y rúbrica de autoevaluación (5 ítems)

- **Verificación automática:** las 3 etapas se ejecutan en Pyodide 0.26.4 con `noVariableInput: true` (justificado porque `input()` se enseña en M6-L1), salida exacta `expectedLines` y `astChecks` anti-hardcode verificados en `tools/test-ast.mjs`.
- **Rúbrica de autoevaluación (5 ítems):**
  1. Mis variables y tuplas usan nombres claros en `snake_case` (sin tildes ni `ñ` en identificadores).
  2. Todos los totales y promedios se calculan con `for`, `sum()` y `len()`, nunca escritos a mano.
  3. Las instrucciones de resumen final están fuera de la sangría del bucle `for`.
  4. Usé `sorted()` y *slicing* sin destruir el orden cronológico de la lista original.
  5. Respeté la inmutabilidad de las tuplas y el estilo PEP 8 (4 espacios y líneas limpias).
