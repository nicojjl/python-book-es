# Diseño del Proyecto Integrador 2 — Cajero interactivo de kiosco

> Ubicación en el libro: cierre del **Módulo 6** (`m6-proyecto-2`, inmediatamente después de `m6-resumen`).  
> Alcance pedagógico: integra únicamente conceptos de **M0–M6** (**0 conceptos nuevos**; no usa `def`, `class`, `import`, `try/except`, `with`, `lambda` ni comprensiones).

## 1. Contexto real y justificación de la elección

Entre las propuestas evaluadas (**cajero de kiosco**, **trivia con puntuación** y **gestor de tareas en consola**), se eligió el **cajero interactivo de kiosco** por tres motivos:

1. **Integración natural de todas las piezas de M0–M6:** requiere leer pedidos con `input()` en un bucle `while` hasta el centinela `"fin"`, convertir cantidades con `int()`, validar productos contra un diccionario de catálogo (`in` y `.get()`), decidir descuentos con `if-elif-else`, acumular el carrito en una lista y entregar el resumen final con `for` y f-strings.
2. **Pruebas verificables con entradas variables:** a diferencia de una trivia fija, el cajero acepta cualquier secuencia de productos y cantidades, lo que permite evaluar cada etapa con múltiples escenarios (compra típica, productos repetidos o desconocidos, compra vacía y casos ocultos).
3. **Continuidad con el hilo narrativo del libro:** conecta directamente con las boletas y gastos de M1–M3, las reglas de descuento de M4 y los catálogos en diccionarios de M5, dejando lista la motivación para modularizar cada tarea en funciones (`def`) en el Módulo 7.

## 2. Objetivos medibles

Al completar las 3 etapas del proyecto, el estudiante podrá:

1. Leer y sanitizar entradas del usuario con `input().strip().lower()` y convertir cantidades con `int()` sin mezclar `str` e `int`.
2. Controlar una sesión de compra de longitud indefinida mediante un bucle `while` con palabra centinela (`"fin"`) y condición de salida alcanzable.
3. Consultar precios en un diccionario de catálogo, manejar productos inexistentes sin lanzar `KeyError` y registrar cada línea en una lista de carrito.
4. Aplicar reglas de descuento escalonadas con `if-elif-else` sobre el subtotal acumulado e imprimir un comprobante claro y determinista.

## 3. Mapa de conceptos reutilizados (con lección de origen)

| Concepto aplicado | Lección de origen | Uso concreto en el proyecto |
| :--- | :--- | :--- |
| Ejecución secuencial y `print()` | M0-L1, M1-L1 | Emisión del detalle de boleta y mensajes de estado |
| Variables `snake_case` y acumuladores | M1-L2 | `subtotal`, `descuento`, `total` |
| Strings, `.strip()`, `.lower()` y f-strings | M1-L3, M6-L1 | Normalización de productos ingresados y formato de montos |
| Enteros, multiplicación y división entera `//` | M1-L4 | Cálculo de subtotales y descuentos exactos sin flotantes imprecisos |
| Listas y `.append()` | M2-L1, M2-L2 | Carrito de líneas compradas durante la sesión |
| Bucles `for` y `len()` | M3-L1, M3-L3 | Impresión del resumen de ítems al cerrar la venta |
| Condicionales `if-elif-else` e `in` | M4-L1, M4-L2, M4-L4 | Validación de catálogo y tramos de descuento |
| Diccionarios (`clave: valor`, `.get()`, `in`) | M5-L1, M5-L2 | Catálogo de precios del kiosco y conteo por producto |
| `input()` y conversión `int()` | M6-L1 | Lectura de producto y cantidad por teclado |
| `while`, centinela, `break` y `continue` | M6-L2, M6-L3 | Ciclo principal de caja hasta escribir `"fin"` |

## 4. Estructura en 3 etapas con andamiaje

1. **Etapa 1 — Guiada (`ej-m6-p2-1`, nivel ★):** catálogo fijo de 4 productos en un diccionario (`cafe`, `empanada`, `jugo`, `galleta`). El estudiante lee un producto y su cantidad con `input()` / `int()`, verifica si existe en el catálogo con `if producto in catalogo:` e imprime el subtotal o un aviso de producto no encontrado.
2. **Etapa 2 — Aplicada (`ej-m6-p2-2`, nivel ★★):** el estudiante envuelve la caja en un bucle `while` que lee productos hasta recibir `"fin"`, ignora productos que no están en el catálogo avisando al usuario, acumula los productos válidos en una lista `carrito` y suma el `subtotal` total.
3. **Etapa 3 — Reto (`ej-m6-p2-3`, nivel ★★★):** cajero completo multi-iteración: en cada vuelta lee producto (o `"fin"`), si existe lee la cantidad con `int(input())`, acumula unidades por producto en un diccionario `carrito` y el `subtotal`; al cerrar aplica descuento del 10 % si `subtotal >= 5000` (usando `subtotal * 10 // 100`) e imprime unidades totales, subtotal, descuento y total a pagar.

## 5. Criterios de aceptación verificables y rúbrica de autoevaluación (5 ítems)

- **Verificación automática:** cada etapa se evalúa con `≥ 3` pruebas distintas mediante `inputs` (caso típico, caso borde como producto inexistente o compra sin ítems, y al menos 1 caso oculto `hidden: true`) más reglas AST (`requireInputUsed`, `forbidInfiniteWhileTrue`, `requireLoops`, `requireDicts`) probadas en `tools/test-ast.mjs`.
- **Rúbrica de autoevaluación (5 ítems):**
  1. Limpié todas las entradas de texto con `.strip().lower()` y convertí las cantidades con `int()` antes de operar.
  2. Mi bucle `while` siempre termina cuando se ingresa `"fin"`, sin riesgo de bucle infinito.
  3. Verifiqué si el producto existe en el diccionario del catálogo antes de consultar su precio, evitando `KeyError`.
  4. Probé manualmente al menos un caso borde (producto desconocido, cantidad 1 y compra que supera el umbral de descuento).
  5. Mis variables siguen `snake_case` sin tildes ni `ñ`, y todos los cálculos se obtienen a partir de las entradas reales sin valores escritos a mano.
