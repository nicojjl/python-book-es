# Informe de Mutation Testing del Juez (`python-book-es`)

> **Motor:** `tools/test-mutation.mjs` (mismo analizador AST `_analyze` de `js/pyodide.worker.js` y ejecutor aislado de `tools/validate.mjs` / `js/judge.js`).
> **Cobertura:** `376` ejercicios con solución en `data/solutions/*.js`.
> **Rama con correcciones aplicadas:** `fix/mutation-hardening` (`npm run test:mutation`, umbral mínimo `90.00%`).

## 1. Resumen Global (Antes vs. Después)

| Métrica | Línea base (`main`) | Endurecido (`fix/mutation-hardening`) |
| :--- | :---: | :---: |
| Mutantes generados | 1386 | 1386 |
| Mutantes matados | 1163 | 1250 |
| Mutantes que sobrevivieron (huecos) | 223 | 136 |
| **Puntuación de mutación** | **83.91%** | **90.19%** |

### Mutantes aplicados (9 familias)
- **Automáticos AST (5):** `lt_to_le` (`<`/`<=`/`>`/`>=`), `index_shift` (índices/slices/`range` ±1), `drop_base_case` (elimina `if ...: return ...`), `identity_return` (devuelve el primer parámetro sin transformar), `wrong_type` (cambia `int`/`float`/`set`/`tuple`/`Decimal` o envuelve retorno en `str`/`list`).
- **Trampas típicas (4):** `hardcode_visible` (salida fija de casos visibles), `eval_cheat` (uso de `eval(...)`), `sorted_cheat` (`sorted()` cuando se pide algoritmo manual), `print_instead_of_return` (`print()` en vez de `return`).

## 2. Puntuación por Módulo

| Módulo | Base (Matados/Total) | Score Base | Endurecido (Matados/Total) | Score Final |
| :--- | :---: | :---: | :---: | :---: |
| `mod-0` | 16/18 | 88.9% | 18/18 | **100.0%** |
| `mod-1` | 8/9 | 88.9% | 9/9 | **100.0%** |
| `mod-2` | 7/8 | 87.5% | 7/8 | **87.5%** |
| `mod-3` | 16/16 | 100.0% | 16/16 | **100.0%** |
| `mod-4` | 37/38 | 97.4% | 37/38 | **97.4%** |
| `mod-5` | 29/29 | 100.0% | 29/29 | **100.0%** |
| `mod-6` | 14/15 | 93.3% | 14/15 | **93.3%** |
| `mod-7` | 32/38 | 84.2% | 36/38 | **94.7%** |
| `mod-8` | 40/56 | 71.4% | 50/56 | **89.3%** |
| `mod-9` | 71/81 | 87.7% | 77/81 | **95.1%** |
| `mod-11` | 41/48 | 85.4% | 44/48 | **91.7%** |
| `mod-12` | 40/49 | 81.6% | 47/49 | **95.9%** |
| `mod-13` | 36/52 | 69.2% | 41/52 | **78.8%** |
| `mod-14` | 65/79 | 82.3% | 73/79 | **92.4%** |
| `mod-15` | 66/79 | 83.5% | 72/79 | **91.1%** |
| `mod-16` | 134/163 | 82.2% | 143/163 | **87.7%** |
| `mod-17` | 69/81 | 85.2% | 74/81 | **91.4%** |
| `mod-18` | 52/72 | 72.2% | 56/72 | **77.8%** |
| `mdb` | 78/88 | 88.6% | 84/88 | **95.5%** |
| `mauto` | 72/86 | 83.7% | 74/86 | **86.0%** |
| `mweb` | 90/106 | 84.9% | 92/106 | **86.8%** |
| `mdatos` | 90/102 | 88.2% | 91/102 | **89.2%** |
| `mportafolio` | 21/25 | 84.0% | 21/25 | **84.0%** |
| `mexam` | 39/48 | 81.2% | 45/48 | **93.8%** |

## 3. Ejercicios con Huecos Detectados y Cierre Aplicado

| Ejercicio | Módulo | Mutantes que pasaron (base) | Estado en `fix/mutation-hardening` |
| :--- | :--- | :--- | :--- |
| `ej-mauto-1-1` | `mauto` | `wrong_type` | Residual: `wrong_type` |
| `ej-mauto-1-2` | `mauto` | `wrong_type` | Residual: `wrong_type` |
| `ej-mauto-2-2` | `mauto` | `wrong_type` | Residual: `wrong_type` |
| `ej-mauto-2-3` | `mauto` | `wrong_type` | Residual: `wrong_type` |
| `ej-mauto-3-1` | `mauto` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mauto-3-2` | `mauto` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mauto-5-1` | `mauto` | `wrong_type` | Residual: `wrong_type` |
| `ej-mauto-5-2` | `mauto` | `wrong_type` | Residual: `wrong_type` |
| `ej-mauto-5-3` | `mauto` | `wrong_type` | Residual: `wrong_type` |
| `ej-mauto-mb-2` | `mauto` | `wrong_type` | Residual: `wrong_type` |
| `ej-mauto-mb-3` | `mauto` | `identity_return`, `wrong_type`, `print_instead_of_return` | Residual: `identity_return`, `wrong_type`, `print_instead_of_return` |
| `ej-pset-mauto` | `mauto` | `wrong_type` | Residual: `wrong_type` |
| `ej-mdatos-2-3` | `mdatos` | `wrong_type` | Residual: `wrong_type` |
| `ej-mdatos-3-2` | `mdatos` | `identity_return`, `wrong_type` | Residual: `identity_return`, `wrong_type` |
| `ej-mdatos-3-3` | `mdatos` | `drop_base_case`, `identity_return`, `wrong_type` | Residual: `drop_base_case`, `identity_return`, `wrong_type` |
| `ej-mdatos-4-2` | `mdatos` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mdatos-5-2` | `mdatos` | `wrong_type` | Residual: `wrong_type` |
| `ej-mdatos-mb-1` | `mdatos` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-mdatos-mb-2` | `mdatos` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-mdatos-mb-3` | `mdatos` | `lt_to_le`, `index_shift` | Residual: `lt_to_le`, `index_shift` |
| `ej-mdb-2-1` | `mdb` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mdb-2-2` | `mdb` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mdb-3-1` | `mdb` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mdb-3-2` | `mdb` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mdb-3-3` | `mdb` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mdb-4-2` | `mdb` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mdb-5-1` | `mdb` | `wrong_type` | Residual: `wrong_type` |
| `ej-mdb-5-2` | `mdb` | `wrong_type` | Residual: `wrong_type` |
| `ej-mdb-mb-3` | `mdb` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-pset-mdb` | `mdb` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-mexam-algoritmico-1` | `mexam` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mexam-algoritmico-2` | `mexam` | `wrong_type` | Residual: `wrong_type` |
| `ej-mexam-experto-1` | `mexam` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mexam-experto-2` | `mexam` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mexam-fundamentos-1` | `mexam` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mexam-fundamentos-2` | `mexam` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-mexam-profesional-2` | `mexam` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mexam-programador-1` | `mexam` | `wrong_type` | Residual: `wrong_type` |
| `ej-mexam-programador-2` | `mexam` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m0-1-1` | `mod-0` | `hardcode_visible` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m0-1-2` | `mod-0` | `hardcode_visible` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m1-1-1` | `mod-1` | `hardcode_visible` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e11-1` | `mod-11` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e11-2` | `mod-11` | `wrong_type` | Residual: `wrong_type` |
| `ej-e11-4` | `mod-11` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e11-6` | `mod-11` | `drop_base_case`, `wrong_type` | Residual: `drop_base_case`, `wrong_type` |
| `ej-e11-7` | `mod-11` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m11-4-2` | `mod-11` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-e12-3` | `mod-12` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e12-4` | `mod-12` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e12-5` | `mod-12` | `wrong_type` | Residual: `wrong_type` |
| `ej-e12-6` | `mod-12` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e12-7` | `mod-12` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m12-p4-1` | `mod-12` | `wrong_type`, `print_instead_of_return` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m12-p4-2` | `mod-12` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-e13-1` | `mod-13` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-e13-3` | `mod-13` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-e13-4` | `mod-13` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-e13-6` | `mod-13` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m13-1-2` | `mod-13` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-m13-2-2` | `mod-13` | `drop_base_case` | Residual: `drop_base_case` |
| `ej-m13-4-2` | `mod-13` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-m13-mb-1` | `mod-13` | `drop_base_case`, `wrong_type` | Residual: `drop_base_case`, `wrong_type` |
| `ej-m13-mb-2` | `mod-13` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-m13-mb-3` | `mod-13` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-pset-m13` | `mod-13` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-e14-1` | `mod-14` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-e14-2` | `mod-14` | `identity_return` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e14-5` | `mod-14` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e14-7` | `mod-14` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m14-4-2` | `mod-14` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m14-5-2` | `mod-14` | `drop_base_case`, `wrong_type` | Residual: `drop_base_case`, `wrong_type` |
| `ej-m14-6-2` | `mod-14` | `wrong_type` | Residual: `wrong_type` |
| `ej-m14-mb-1` | `mod-14` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-m14-mb-2` | `mod-14` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-m14-mb-3` | `mod-14` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e15-1` | `mod-15` | `wrong_type` | Residual: `wrong_type` |
| `ej-e15-11` | `mod-15` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e15-12` | `mod-15` | `wrong_type` | Residual: `wrong_type` |
| `ej-e15-2` | `mod-15` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e15-3` | `mod-15` | `wrong_type` | Residual: `wrong_type` |
| `ej-e15-6` | `mod-15` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e15-8` | `mod-15` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m15-2-1` | `mod-15` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m15-2-2` | `mod-15` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m15-mb-1` | `mod-15` | `drop_base_case`, `wrong_type` | Residual: `drop_base_case`, `wrong_type` |
| `ej-m15-mb-2` | `mod-15` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le`, `wrong_type` |
| `ej-e16-1` | `mod-16` | `index_shift`, `wrong_type` | Residual: `index_shift` |
| `ej-e16-11` | `mod-16` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-e16-13` | `mod-16` | `wrong_type` | Residual: `wrong_type` |
| `ej-e16-15` | `mod-16` | `drop_base_case`, `wrong_type` | Residual: `drop_base_case`, `wrong_type` |
| `ej-e16-16` | `mod-16` | `index_shift` | Residual: `index_shift` |
| `ej-e16-17` | `mod-16` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e16-18` | `mod-16` | `drop_base_case`, `wrong_type` | Residual: `drop_base_case` |
| `ej-e16-19` | `mod-16` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-e16-20` | `mod-16` | `drop_base_case` | Residual: `drop_base_case` |
| `ej-e16-3` | `mod-16` | `wrong_type` | Residual: `wrong_type` |
| `ej-e16-4` | `mod-16` | `wrong_type` | Residual: `wrong_type` |
| `ej-e16-5` | `mod-16` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e16-6` | `mod-16` | `lt_to_le`, `drop_base_case`, `wrong_type` | Residual: `lt_to_le`, `drop_base_case`, `wrong_type` |
| `ej-e16-7` | `mod-16` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e16-8` | `mod-16` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e16-9` | `mod-16` | `identity_return` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m16-7-2` | `mod-16` | `lt_to_le`, `drop_base_case`, `wrong_type` | Residual: `lt_to_le`, `drop_base_case`, `wrong_type` |
| `ej-m16-mb-2` | `mod-16` | `lt_to_le`, `drop_base_case`, `wrong_type` | Residual: `lt_to_le`, `drop_base_case`, `wrong_type` |
| `ej-e17-1` | `mod-17` | `wrong_type` | Residual: `wrong_type` |
| `ej-e17-2` | `mod-17` | `wrong_type` | Residual: `wrong_type` |
| `ej-e17-3` | `mod-17` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e17-4` | `mod-17` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e17-5` | `mod-17` | `wrong_type` | Residual: `wrong_type` |
| `ej-e17-6` | `mod-17` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e17-7` | `mod-17` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m17-1-2` | `mod-17` | `wrong_type` | Residual: `wrong_type` |
| `ej-m17-2-2` | `mod-17` | `wrong_type` | Residual: `wrong_type` |
| `ej-m17-mb-1` | `mod-17` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m17-mb-2` | `mod-17` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-m17-mb-3` | `mod-17` | `wrong_type` | Residual: `wrong_type` |
| `ej-e18-1` | `mod-18` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-e18-2` | `mod-18` | `lt_to_le`, `identity_return`, `wrong_type` | Residual: `lt_to_le`, `identity_return`, `wrong_type` |
| `ej-e18-4` | `mod-18` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le`, `wrong_type` |
| `ej-e18-5` | `mod-18` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-e18-6` | `mod-18` | `wrong_type` | Residual: `wrong_type` |
| `ej-e18-7` | `mod-18` | `index_shift`, `drop_base_case`, `wrong_type` | Residual: `index_shift`, `drop_base_case`, `wrong_type` |
| `ej-e18-8` | `mod-18` | `wrong_type` | Residual: `wrong_type` |
| `ej-m18-1-2` | `mod-18` | `drop_base_case`, `wrong_type` | Residual: `drop_base_case`, `wrong_type` |
| `ej-m18-2-2` | `mod-18` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m18-3-2` | `mod-18` | `wrong_type` | Residual: `wrong_type` |
| `ej-m18-4-2` | `mod-18` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m18-mb-1` | `mod-18` | `drop_base_case`, `wrong_type` | Residual: `drop_base_case`, `wrong_type` |
| `ej-m2-4-2` | `mod-2` | `index_shift` | Residual: `index_shift` |
| `ej-m4-p11` | `mod-4` | `index_shift` | Residual: `index_shift` |
| `ej-m6-p2-3` | `mod-6` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-m7-p16` | `mod-7` | `wrong_type` | Residual: `wrong_type` |
| `ej-m7-p7` | `mod-7` | `lt_to_le`, `drop_base_case`, `identity_return`, `print_instead_of_return` | Residual: `lt_to_le` |
| `ej-m7-p9` | `mod-7` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m8-p10` | `mod-8` | `wrong_type` | Residual: `wrong_type` |
| `ej-m8-p12` | `mod-8` | `wrong_type` | Residual: `wrong_type` |
| `ej-m8-p2` | `mod-8` | `lt_to_le`, `identity_return`, `wrong_type`, `print_instead_of_return` | Residual: `lt_to_le` |
| `ej-m8-p4` | `mod-8` | `lt_to_le`, `identity_return`, `wrong_type`, `print_instead_of_return` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m8-p5` | `mod-8` | `wrong_type` | Residual: `wrong_type` |
| `ej-m8-p6` | `mod-8` | `wrong_type` | Residual: `wrong_type` |
| `ej-m8-p7` | `mod-8` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m8-p8` | `mod-8` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m8-p9` | `mod-8` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-m9-p1` | `mod-9` | `wrong_type` | Residual: `wrong_type` |
| `ej-m9-p10` | `mod-9` | `wrong_type` | Residual: `wrong_type` |
| `ej-m9-p12` | `mod-9` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m9-p3` | `mod-9` | `wrong_type` | Residual: `wrong_type` |
| `ej-m9-p3-1` | `mod-9` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m9-p3-3` | `mod-9` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-m9-p4` | `mod-9` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m9-p8` | `mod-9` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-m9-p9` | `mod-9` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-pset-m9` | `mod-9` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mportafolio-1` | `mportafolio` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-mportafolio-2` | `mportafolio` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-mportafolio-3` | `mportafolio` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-pset-portafolio` | `mportafolio` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-mweb-1-2` | `mweb` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le` |
| `ej-mweb-2-3` | `mweb` | `drop_base_case` | Residual: `drop_base_case` |
| `ej-mweb-3-1` | `mweb` | `wrong_type` | Residual: `wrong_type` |
| `ej-mweb-3-2` | `mweb` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le`, `wrong_type` |
| `ej-mweb-3-3` | `mweb` | `wrong_type` | Residual: `wrong_type` |
| `ej-mweb-4-1` | `mweb` | `wrong_type` | ✅ Cerrado (100% matado con caso oculto / regla AST) |
| `ej-mweb-4-2` | `mweb` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-mweb-5-1` | `mweb` | `lt_to_le`, `wrong_type` | Residual: `lt_to_le`, `wrong_type` |
| `ej-mweb-5-2` | `mweb` | `wrong_type` | Residual: `wrong_type` |
| `ej-mweb-mb-1` | `mweb` | `lt_to_le` | Residual: `lt_to_le` |
| `ej-mweb-mb-2` | `mweb` | `lt_to_le`, `drop_base_case` | Residual: `lt_to_le`, `drop_base_case` |
| `ej-mweb-mb-3` | `mweb` | `lt_to_le` | Residual: `lt_to_le` |
