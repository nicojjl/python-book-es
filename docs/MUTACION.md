# Auditoría de mutación del juez de Python

Ejecuta `npm run test:mutation`. CI exige al menos un 90 % de detección global y un máximo del 5 % de mutantes inconclusos. La prueba reutiliza el ejecutor aislado, los archivos virtuales, la evaluación AST y las comparaciones de salida de `tools/validate.mjs`.

Se genera como máximo un mutante de cada clase aplicable por solución principal. Se cambia una frontera de comparación, un índice constante, un retorno, una operación aritmética o se imprime una salida visible fija. Para un ejercicio sin candidatos se prueba una implementación vacía. Los fallos de infraestructura detienen la auditoría. El límite de pasos local evita bloqueos y queda como inconcluso cuando ningún otro caso rechaza el mutante.

**Medición inicial:** 723/782 (92.5 %) · 376 ejercicios con solución y casos · 2 pruebas inconclusas.

El caso oculto de una fila o una celda de `ej-e16-16` detecta el desplazamiento de índice que pasaba anteriormente. Un mutante superviviente requiere revisar su equivalencia con la solución o encontrar una entrada que produzca un resultado distinto.

## Resultados por módulo

| Módulo | Detectados | Evaluados |
| --- | ---: | ---: |
| mauto | 33 | 34 |
| mdatos | 46 | 50 |
| mdb | 38 | 40 |
| mexam | 30 | 31 |
| mod-0 | 9 | 11 |
| mod-1 | 23 | 25 |
| mod-10 | 9 | 9 |
| mod-11 | 22 | 23 |
| mod-12 | 23 | 24 |
| mod-13 | 40 | 49 |
| mod-14 | 38 | 41 |
| mod-15 | 38 | 39 |
| mod-16 | 75 | 83 |
| mod-17 | 37 | 38 |
| mod-18 | 43 | 46 |
| mod-2 | 17 | 17 |
| mod-3 | 24 | 24 |
| mod-4 | 22 | 22 |
| mod-5 | 15 | 15 |
| mod-6 | 13 | 14 |
| mod-7 | 20 | 21 |
| mod-8 | 16 | 21 |
| mod-9 | 39 | 40 |
| mportafolio | 12 | 16 |
| mweb | 41 | 49 |

## Variantes que requieren revisión

- Sobrevive: mod-0 · ej-m0-1-1 · salida fija
- Sobrevive: mod-0 · ej-m0-1-2 · salida fija
- Sobrevive: mod-1 · ej-m1-1-1 · salida fija
- Sobrevive: mod-1 · ej-m1-1-3 · salida fija
- Sobrevive: mod-6 · ej-m6-p2-3 · frontera
- Sobrevive: mod-7 · ej-m7-p7 · frontera
- Sobrevive: mod-8 · ej-m8-p2 · frontera
- Sobrevive: mod-8 · ej-m8-p2 · retorno
- Sobrevive: mod-8 · ej-m8-p4 · frontera
- Sobrevive: mod-8 · ej-m8-p4 · retorno
- Sobrevive: mod-8 · ej-m8-p9 · frontera
- Sobrevive: mod-9 · ej-m9-p3-3 · frontera
- Sobrevive: mod-11 · ej-m11-4-2 · frontera
- Sobrevive: mod-12 · ej-m12-p4-2 · frontera
- Sobrevive: mod-13 · ej-e13-1 · frontera
- Sobrevive: mod-13 · ej-e13-1 · operacion
- Sobrevive: mod-13 · ej-m13-1-2 · frontera
- Sobrevive: mod-13 · ej-e13-3 · frontera
- Sobrevive: mod-13 · ej-e13-4 · frontera
- Sobrevive: mod-13 · ej-m13-4-2 · frontera
- Sobrevive: mod-13 · ej-m13-mb-2 · frontera
- Sobrevive: mod-13 · ej-m13-mb-3 · frontera
- Sobrevive: mod-14 · ej-e14-1 · frontera
- Sobrevive: mod-14 · ej-m14-mb-1 · frontera
- Sobrevive: mod-14 · ej-m14-mb-2 · frontera
- Sobrevive: mod-15 · ej-m15-mb-2 · frontera
- Sobrevive: mod-16 · ej-e16-6 · frontera
- Sobrevive: mod-16 · ej-m16-3-2 · indice
- Sobrevive: mod-16 · ej-e16-11 · frontera
- Sobrevive: mod-16 · ej-e16-16 · operacion
- Sobrevive: mod-16 · ej-m16-7-2 · frontera
- Sobrevive: mod-16 · ej-m16-7-2 · operacion
- Inconcluso por límite local: mod-16 · ej-e16-19 · frontera
- Inconcluso por límite local: mod-16 · ej-e16-19 · operacion
- Sobrevive: mod-16 · ej-m16-mb-1 · frontera
- Sobrevive: mod-16 · ej-m16-mb-2 · frontera
- Sobrevive: mod-17 · ej-m17-mb-2 · frontera
- Sobrevive: mod-18 · ej-e18-1 · frontera
- Sobrevive: mod-18 · ej-e18-2 · frontera
- Sobrevive: mod-18 · ej-e18-4 · frontera
- Sobrevive: mdb · ej-mdb-mb-3 · frontera
- Sobrevive: mauto · ej-mauto-mb-3 · retorno
- Sobrevive: mweb · ej-mweb-1-2 · frontera
- Sobrevive: mweb · ej-mweb-3-2 · frontera
- Sobrevive: mweb · ej-mweb-4-2 · frontera
- Sobrevive: mweb · ej-mweb-4-2 · retorno
- Sobrevive: mweb · ej-mweb-5-1 · frontera
- Sobrevive: mweb · ej-mweb-mb-1 · frontera
- Sobrevive: mweb · ej-mweb-mb-2 · frontera
- Sobrevive: mweb · ej-mweb-mb-3 · frontera
- Sobrevive: mdatos · ej-mdatos-mb-1 · frontera
- Sobrevive: mdatos · ej-mdatos-mb-2 · frontera
- Sobrevive: mdatos · ej-mdatos-mb-2 · operacion
- Sobrevive: mdatos · ej-mdatos-mb-3 · frontera
- Sobrevive: mportafolio · ej-mportafolio-1 · frontera
- Sobrevive: mportafolio · ej-mportafolio-2 · frontera
- Sobrevive: mportafolio · ej-mportafolio-3 · frontera
- Sobrevive: mexam · ej-mexam-fundamentos-2 · frontera
- Sobrevive: mod-13 · ej-pset-m13 · frontera
- Sobrevive: mportafolio · ej-pset-portafolio · frontera
- Sobrevive: mdb · ej-pset-mdb · frontera
