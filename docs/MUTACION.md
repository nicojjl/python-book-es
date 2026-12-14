# Auditoría de mutación del juez de Python

Ejecuta `npm run test:mutation`. CI exige al menos un 90 % de detección global y un máximo del 5 % de mutantes inconclusos. La prueba reutiliza el ejecutor aislado, los archivos virtuales, la evaluación AST y las comparaciones de salida de `tools/validate.mjs`.

Se genera como máximo un mutante de cada clase aplicable por solución principal. Se cambia una frontera de comparación, un índice constante, un retorno, una operación aritmética o se imprime una salida visible fija. Para un ejercicio sin candidatos se prueba una implementación vacía. Los fallos de infraestructura detienen la auditoría. El límite de pasos local evita bloqueos y queda como inconcluso cuando ningún otro caso rechaza el mutante.

**Medición inicial:** 723/782 (92.5 %) · 376 ejercicios con solución y casos · 2 pruebas inconclusas.

**Revisión:** 769/783 (98,2 %) · 376 ejercicios · 1 variante inconclusa por el límite de pasos.

Se revisaron las 61 variantes pendientes. Se añadieron 39 casos ocultos, incluidos retiros por el stock exacto, el doble de la mediana, entradas vacías y errores del parser de la CLI. Cuatro ejercicios básicos ahora comprueban con el AST los argumentos de `print()` que pide el enunciado. Un vector corto distingue la mutación aritmética de Kadane incluso cuando el caso grande agota el presupuesto de pasos.

## Variantes que quedan en la métrica

| Ejercicio | Variante | Motivo |
| --- | --- | --- |
| `ej-m6-p2-3` | Frontera | Con cantidades enteras y precios múltiplos de 300, el subtotal no llega exactamente a 5000. |
| `ej-m7-p7` | Frontera | Con cero tramos, el cálculo de tarifa entera produce el mismo cero que el retorno anticipado. |
| `ej-m8-p4` | Frontera y retorno | Fijar el conteo al mismo valor conserva el estado. Los retornos de ambas operaciones quedan fuera del enunciado. |
| `ej-m12-p4-2`, `ej-m14-mb-2` | Frontera | La mutación afecta al depósito entregado en el código inicial. La transferencia rechaza montos no positivos en el retiro. |
| `ej-e13-1` | Frontera | La guarda anterior ya rechaza el denominador cero. |
| `ej-m13-4-2` | Frontera | El ejercicio evalúa MRO y auditoría. El rechazo de un depósito de cero queda fuera del enunciado. |
| `ej-e16-6` | Frontera | Con límite cero, el corte devuelve la misma lista vacía. |
| `ej-e16-11` | Frontera | La guarda anterior ya devuelve el resultado para la igualdad. |
| `ej-e16-16` | Operación | Sumar o restar los desplazamientos verticales simétricos visita los mismos vecinos. |
| `ej-m16-7-2` | Frontera | La guarda anterior ya devuelve el resultado para cero. |
| `ej-m16-mb-2` | Frontera | Un límite cero genera un rango vacío y conserva el resultado vacío. |
| `ej-pset-portafolio` | Frontera | Muta la función proporcionada como parte del enunciado. La entrega evaluada es una suite contra ocho mutantes ya definidos. |
| `ej-e16-19` | Frontera, inconclusa en ejecución | Cuando la suma actual iguala la mejor suma, reasignar la misma cifra deja el resultado intacto para las listas de enteros del contrato. |

## Resultados por módulo

| Módulo | Detectados | Evaluados |
| --- | ---: | ---: |
| mauto | 34 | 34 |
| mdatos | 50 | 50 |
| mdb | 40 | 40 |
| mexam | 31 | 31 |
| mod-0 | 11 | 11 |
| mod-1 | 25 | 25 |
| mod-10 | 9 | 9 |
| mod-11 | 23 | 23 |
| mod-12 | 23 | 24 |
| mod-13 | 47 | 49 |
| mod-14 | 40 | 41 |
| mod-15 | 39 | 39 |
| mod-16 | 79 | 84 |
| mod-17 | 38 | 38 |
| mod-18 | 46 | 46 |
| mod-2 | 17 | 17 |
| mod-3 | 24 | 24 |
| mod-4 | 22 | 22 |
| mod-5 | 15 | 15 |
| mod-6 | 13 | 14 |
| mod-7 | 20 | 21 |
| mod-8 | 19 | 21 |
| mod-9 | 40 | 40 |
| mportafolio | 15 | 16 |
| mweb | 49 | 49 |
