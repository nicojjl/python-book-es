# Estado de la Fase 3 — Cierre de M1–M12 (`python-book-es`)

> Fecha de corte: 2026-11-30 | Rama de cierre: `fase-3-3m` | Total del libro: **112 capítulos**, **243 ejercicios**, **272 playgrounds**.

## 1. Qué se logró

- **Infraestructura de calidad y validación (`tools/validate.mjs`, `js/judge.js`, `js/pyodide.worker.js`, `tools/test-ast.mjs`):**
  - Validador automático sin dependencias con contrato `v: 2`, `data-expected-error`, `data-inputs` (0 `SKIP` en módulos migrados), `test.vars`, `test.appendCode` (pruebas reales de funciones y clases) y `test.filesOverride` (chequeo real por mutantes en `unittest`).
  - Suite de **31 pruebas unitarias AST** (`test:ast`), **7** de pistas/niveles (`test:hints`) y **7** de dependencias (`test:algo`), todas en verde.
- **Módulos migrados al 100 % a plantilla v2 (con 0 warnings y 0 SKIP propios):**
  - **M0**, **M1** (3B), **M2** (3C), **M3 + Proyecto Integrador 1** (3D), **M4** (3E), **M5** (hogar único de referencias/copias, 3F), **M6 + Proyecto Integrador 2** (3G), **M7** (3H), **M8** (3I), **M10** (ampliado de 3 a 9 ejercicios con mutantes, 3K) y **M12 + Proyecto Integrador 4 "Mini Banco"** (puente directo hacia M13, 3M).
- **Integridad:** `0` IDs de capítulos, ejercicios o widgets perdidos respecto a `main`; todos los playgrounds migrados son 100 % deterministas.

## 2. Qué quedó pendiente o no se pudo verificar

- **Módulos de M1–M12 aún sin migrar (lotes saltados en el historial de `main`):**
  - **Lote 3J (Módulo 9 + Proyecto Integrador 3):** `mod-9` sigue en `0/5` v2, concentra los `4` `SKIP` de playgrounds (`pi_cumple.py`, `division_segura.py`, `recordar_usuario.py`, `refactor_json.py`) y `5` starters pre-resueltos (`ej-10-3`, `ej-10-4`, `ej-10-6`, `ej-10-9`, `ej-10-11`).
  - **Lote 3L (Módulo 11):** `mod-11` sigue en `0/5` v2 (`m11-resumen` tiene `192` palabras).
- **Verificaciones pendientes fuera de CLI:**
  - `docs/PILOTO.md` aún no cuenta con resultados de sesiones reales con estudiantes (riesgo pedagógico abierto).
  - Revisión visual e interactiva con teclado en los 4 temas dentro de un navegador gráfico real.

## 3. Pendientes detectados para M13–M18 (sin modificar en Fase 3)

- `data/exercises.js` (`ej-e15-5`): starter pre-resuelto (`[WARN:starter]`).
- `M13–M18`: `62` ejercicios legacy sin migrar a `v: 2` (sin pistas escalonadas ni múltiples pruebas variables/mutantes), `m13`–`m18` en `0 %` de cobertura `v: 2`.

## 4. Próximos pasos recomendados

1. Ejecutar los dos lotes pendientes de M1–M12 (**3J: M9 + Proyecto 3** y **3L: M11**) para alcanzar 100 % `v: 2`, `0` `SKIP` y `0` warnings en todo M0–M12.
2. Realizar una sesión piloto real con 3–5 estudiantes y registrar los hallazgos en `docs/PILOTO.md`.
3. Iniciar la Fase 4 sobre **M13–M18** extendiendo directamente el **Mini Banco** de `m12-proyecto-4` y corrigiendo `ej-e15-5`.
