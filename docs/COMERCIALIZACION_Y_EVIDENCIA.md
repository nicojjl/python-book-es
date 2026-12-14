# Protocolo de Calidad, Privacidad y Dossier de Evidencia Comercial

## 1. Protocolo de publicación de contenido (Release Gate)

Antes de publicar una nueva lección, ejercicio o certamen:

1. **Revisión técnica:**
   - Sin errores sintácticos ni *sinks* inseguros (`npm run test:xss`).
   - Presupuesto de rendimiento intacto (`npm run test:budget`: shell <= 1.5 MB, núcleo JS <= 120 KB).
   - Service Worker y manifiestos reconstruidos (`npm run build`).
2. **Revisión pedagógica:**
   - Python: objetivos declarados en `.lesson-meta-objectives`, orden estricto de conceptos (`npm run test:concept-order`), pistas graduadas (`npm run test:hints`) y validación de soluciones (`npm run validate`, `npm run test:certamenes`).
   - Inglés: alineación MCER (`A1–C2`), calibración léxica y sesgo de longitud <= 40 % (`npm run test:ingles`).
3. **Accesibilidad (WCAG 2.2 AA):**
   - Contraste >= 4.5:1 en los 4 temas (`paper`, `light`, `coal`, `ayu` mediante `npm run test:contrast`).
   - Semántica, foco visible, `aria-live` y `prefers-reduced-motion` (`node tools/test-a11y-static.mjs`).
4. **Registro de versión:**
   - Actualizar `version` en `package.json`, registrar cambios en `CHANGELOG.md` (fecha, alcance, validaciones ejecutadas) y etiquetar el release en `git`.

---

## 2. Estado de datos y privacidad

- **Arquitectura actual (100 % local):** todo el progreso se guarda únicamente en `localStorage` del navegador (`pybook_*` en `js/storage.js` para Python y `readbook_*` en `ingles/js/storage.js` para Inglés). No existen cuentas, backend propio ni cookies de rastreo. El único tráfico externo por defecto es la descarga de Pyodide desde `cdn.jsdelivr.net` (evitable con `npm run setup:offline`).
- **Requisitos si se incorporan cuentas o pagos (revisión legal requerida):**
  - Publicar Política de Privacidad y Términos de Servicio adaptados a la jurisdicción aplicable (p. ej., Ley 19.628 / Ley 21.719 en Chile; GDPR si aplica en UE).
  - Declarar: responsable del tratamiento, datos locales vs. datos en servidor (correo, nombre, notas, facturación), subprocesadores (CDN, autenticación, pasarela de pagos), plazos de retención, derechos de acceso/rectificación/eliminación/portabilidad y reglas para menores en contextos escolares.

---

## 3. Paquete de evidencia para compradores (instituciones y docentes)

| Dimensión | Evidencia verificable en el repositorio |
| :--- | :--- |
| **Cobertura temática** | Python (`M0–M18`, 4 rutas, `mportafolio`, `mdiag`, `mexam`: **165** capítulos, **376** ejercicios, **446** playgrounds) + Inglés (**218** lecturas `A1–C2`, **62** Listening, **62** Speaking, **18** versiones de examen). |
| **Matriz de alineación** | [`docs/MATRIZ_ALINEACION.md`](MATRIZ_ALINEACION.md) y [`docs/matriz-alineacion.csv`](matriz-alineacion.csv): `165` capítulos auditados, `476` objetivos Bloom (`Recordar` 27, `Comprender` 211, `Aplicar` 151, `Analizar` 29, `Evaluar` 21, `Crear` 37) y `0` objetivos sin actividad (`OBJ_SIN_ACTIVIDAD`). |
| **Rúbricas** | [`docs/RUBRICA_EJERCICIOS.md`](RUBRICA_EJERCICIOS.md) y [`docs/rubrica-ejercicios.csv`](rubrica-ejercicios.csv): `376` ejercicios evaluados en 5 dimensiones (0–2 pts): `razona` 185 (49.2 %), `aplica` 118 (31.4 %), `recita sintaxis` 73 (19.4 %); más rúbricas 0–5 de Writing y Speaking en `ingles/js/exam-rubrics.js`. |
| **Verificación por mutantes** | Ejercicios de testing en M10 (`ej-11-1`, `ej-11-3`, `ej-m10-1-3`, `ej-m10-2-2`, `ej-m10-3-1`, `ej-m10-3-2`), M15 (`ej-e15-7`, `ej-m15-mb-3`) y Portafolio (`ej-pset-portafolio`) validados contra `>= 2` mutantes defectuosos ocultos vía `test.filesOverride` (además de `tools/test-certamen-solutions.mjs`). *(No se calcula un porcentaje global de mutation score sobre todo el código del juez.)* |
| **Pruebas automatizadas** | `npm run validate`, `npm run test:certamenes`, `npm run test:hints`, `npm run test:ingles`, `node tools/test-a11y-static.mjs`, `npm run test:contrast`, `npm run test:xss`, `npm run test:sw` y `npm run test:budget`. |
