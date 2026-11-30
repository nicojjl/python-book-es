# Diseño del Proyecto Integrador 4 — Mini Banco (puente hacia M13)

> Ubicación en el libro: cierre del **Módulo 12** (`m12-proyecto-4`, inmediatamente después de `m12-resumen`).  
> Alcance pedagógico: integra conceptos de **M0–M12** (**0 conceptos nuevos**; no usa `@property`, `ABC`, `@dataclass` ni métodos mágicos aritméticos `__add__`/`__eq__`, que se enseñan en M13).

## 1. Contexto real y compatibilidad con M13 ("Mini banco")

Este proyecto construye la base funcional de un **Mini Banco en pesos (`moneda="CLP"`)** que administra cuentas, valida y registra operaciones con un **decorador de auditoría**, recorre el historial de movimientos bajo demanda con un **generador (`yield`)** y calcula comisiones acumuladas mediante una **función recursiva o de orden superior**.

### Compatibilidad directa con el Módulo 13 (POO Avanzada)

Al leer `data/mod13.js` se verificó que M13 trabaja con `Dinero(monto, moneda="CLP")`, encapsulamiento (`Boveda`) y contratos explícitos. Para que M13 extienda este proyecto en lugar de reescribirlo:
- `CuentaBancaria(titular, saldo=0, moneda="CLP")` utiliza exactamente la misma convención `moneda="CLP"` que `Dinero` en M13.
- Los métodos públicos (`depositar(monto)`, `retirar(monto)`, `resumen()`) y la lista `self.movimientos` quedan listos para que en M13 se encapsulen con `@property`, se representen con `Dinero` y se comparen con `__eq__`/`__add__`.

## 2. Objetivos medibles

Al completar las 3 etapas del proyecto, el estudiante podrá:

1. Implementar un decorador con `functools.wraps` que valide montos positivos o registre cada operación bancaria en una bitácora sin duplicar código.
2. Diseñar una clase `CuentaBancaria` y una clase coordinadora `MiniBanco` (composición) con manejo de errores (`ValueError`, `KeyError`) y reglas claras de transferencia.
3. Construir un generador con `yield` que filtre movimientos mayores o iguales a un umbral bajo demanda sin copiar toda la lista en memoria.
4. Verificar cada pieza del sistema mediante casos típicos, casos borde y casos ocultos deterministas.

## 3. Mapa de conceptos reutilizados (con lección de origen)

| Concepto aplicado | Lección de origen | Uso concreto en el proyecto |
| :--- | :--- | :--- |
| Variables, f-strings y enteros | M1-L2..L4 | Montos exactos en pesos y comprobantes |
| Listas, diccionarios y condicionales | M2, M4, M5 | Registro de cuentas por titular e historial de movimientos |
| Bucles `for` / `while` y funciones | M3, M6, M7 | Transferencias, resúmenes y cálculo de totales |
| Clases, instancias y composición | M8-L1..L3 | `CuentaBancaria` y `MiniBanco` |
| Excepciones (`ValueError`) | M9-L3 | Validación de montos inválidos o saldo insuficiente |
| Pruebas y casos borde | M10-L1..L3 | Verificación de depósitos, retiros, transferencias y límites |
| Funciones de orden superior y `lambda` | M12-L1 | Ordenamiento de cuentas por saldo |
| Closures y decoradores (`@wraps`) | M12-L2, M12-L3 | Decorador `@exigir_monto_positivo` para validar operaciones |
| Generadores (`yield`) | M12-L4 | Generador `filtrar_movimientos(movs, minimo)` |

## 4. Estructura en 3 etapas con andamiaje

1. **Etapa 1 — Guiada (`ej-m12-p4-1`, nivel ★):** completar el decorador `exigir_monto_positivo(fn)` usando `@wraps(fn)` para lanzar `ValueError` si `monto <= 0` y aplicarlo a `depositar` y `retirar` de `CuentaBancaria`.
2. **Etapa 2 — Aplicada (`ej-m12-p4-2`, nivel ★★):** ampliar `MiniBanco` con `abrir_cuenta(titular, saldo=0)`, `transferir(origen, destino, monto)` y `ranking_por_saldo()` usando `sorted(..., key=lambda c: c.saldo, reverse=True)`.
3. **Etapa 3 — Reto (`ej-m12-p4-3`, nivel ★★★):** implementar el generador `filtrar_movimientos(movimientos, minimo)` con `yield` y la función recursiva `sumar_montos_anidados(datos)` para totalizar lotes de transferencias anidadas.

## 5. Criterios de aceptación verificables y rúbrica de autoevaluación (5 ítems)

- **Verificación automática:** cada etapa cuenta con `≥ 3` casos distintos con `appendCode` (típico, borde y oculto `hidden: true`) y `astChecks` (`requireDecorator`, `requireLambda`, `requireYield`, `requireClasses`, `requireDefs`) verificados en `tools/test-ast.mjs`.
- **Rúbrica de autoevaluación (5 ítems):**
  1. Mi decorador conserva el nombre original de la función decorada con `@wraps(fn)` y valida montos `<= 0`.
  2. `CuentaBancaria` y `MiniBanco` usan `moneda="CLP"` y métodos claros listos para extenderse en M13.
  3. `ranking_por_saldo()` ordena con `lambda` sin mutar el orden interno de registro.
  4. `filtrar_movimientos()` usa `yield` de forma perezosa y responde bien ante listas vacías.
  5. Probé casos borde: monto `0`, saldo insuficiente, lista vacía y lotes anidados.
