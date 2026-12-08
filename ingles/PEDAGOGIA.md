# Contrato Pedagógico · Lectura en Inglés A1–C2

Reglas operativas para diseñar, calibrar y revisar lecciones del curso **Lectura en Inglés A1–C2** (comprensión escrita local-first).

## 1. Alcance y promesa honesta
- **Habilidad entrenada:** únicamente **lectura (comprensión escrita)**. No entrena escucha, habla ni escritura en inglés.
- **Formulación recomendada:** *"leo con nivel B2"*, nunca *"tengo inglés B2"*.
- **Hilo técnico transversal:** etiquetas de interfaz (A1) → mensajes de error (A2) → tutoriales y FAQs (B1) → README y documentación (B2) → textos de ingeniería y redes (C1) → papers y RFCs (C2).

## 2. Estructura exacta de los 6 niveles (212 lecciones, 0 huérfanas)
Cada nivel se organiza en unidades completas, repasos acumulativos dedicados y una **Evaluación de cierre** exclusiva en la última lección (con versión paralela **B** para reintento):

| Nivel | Unidades × lecc. | Lecc. de contenido | Repasos acumulativos | Evaluación (A/B) | Total | Ubicación de repasos y cierre |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **A1** | 9 × 3 | 27 | 2 | 1 | **30** | R1 tras U3 (L10), R2 tras U6 (L20), Eval tras U9 (L30) |
| **A2** | 11 × 3 | 33 | 2 | 1 | **36** | R1 tras U4 (L13), R2 tras U8 (L26), Eval tras U11 (L36) |
| **B1** | 9 × 4 | 36 | 3 | 1 | **40** | R1 tras U3 (L13), R2 tras U6 (L26), R3 tras U9 (L39), Eval (L40) |
| **B2** | 9 × 4 | 36 | 3 | 1 | **40** | R1 tras U3 (L13), R2 tras U6 (L26), R3 tras U9 (L39), Eval (L40) |
| **C1** | 8 × 4 | 32 | 3 | 1 | **36** | R1 tras U3 (L13), R2 tras U6 (L26), R3 tras U8 (L35), Eval (L36) |
| **C2** | 9 × 3 | 27 | 2 | 1 | **30** | R1 tras U3 (L10), R2 tras U6 (L20), Eval tras U9 (L30) |
| **TOTAL** | **55 unidades** | **191** | **15** | **6** | **212** | **0 unidades partidas · 0 lecciones huérfanas** |

- **Nota curricular (antigua U10 de A1):** los mensajes cortos y botones de interfaz de la antigua U10 del borrador inicial se absorbieron de forma progresiva desde U1 hasta U9 (ya presentes desde `a1-u1-l1`).
- **Convención de IDs:** `<nivel>-u<U>-l<L>` (p. ej. `a1-u1-l1`), `<nivel>-repaso-<R>` y `<nivel>-evaluacion-a` / `<nivel>-evaluacion-b`.

## 3. Tiempos y formato
### Lección estándar (25 min)
1. **Calentamiento (3 min):** repaso espaciado Leitner de 3 cajas con vencimiento real (`dueAt`: Caja 1 = +1 día, Caja 2 = +3 días, Caja 3 = +7 días), botón **"👁 Ver significado"** antes de autoevaluar y orden por `box` → `dueAt` más antiguo → `lookups`.
2. **Pre-lectura (2 min):** predicción a partir del título y tipo de texto antes de leer (sin bloqueo).
3. **Lectura (8 min):** texto original calibrado con glosas accesibles.
   - En **A1 (U1–U5)**: **2 o 3 microtextos emparejados** (80–120 palabras totales).
4. **Comprensión (6 min):** 5 preguntas con retroalimentación específica por opción (en A1 U1–U5: escaneo, detalle, gramática para leer, vocabulario en contexto y V/F o interfaz; la **inferencia** entra desde **A1-U6**).
5. **Vocabulario (4 min):** 8–12 palabras nuevas con colocación frecuente y ejemplo en contexto.
6. **Cierre (2 min):** resumen en una frase en español + botón **"👁 Revelar resumen modelo"** (requiere escribir una frase breve `>= 12` caracteres para activar la recuperación; visible sin JS en `<noscript>`).

### Evaluaciones de nivel (fuera del formato de 25 min)
- **A1:** 2 textos nuevos (~80 palabras c/u), 10 preguntas, 20 min, pase 80 %.
- **A2:** 3 textos nuevos (~200 palabras c/u), 15 preguntas, 25 min, pase 80 %.
- **B1:** 3 textos nuevos (~400 palabras c/u), 20 preguntas, 30 min, pase 75 %.
- **B2 y C1:** **2 textos nuevos** + **~20 preguntas** en **35–40 minutos**, pase 75 %.
- **C2** incluye **2 textos nuevos** de **1.200–1.500 palabras** y **20 preguntas** en **40–45 minutos**, con pase al 75 %.

## 4. Regla de glosas y peso suave en Leitner
- **Qué se glosa de forma visible:** únicamente las **8–12 palabras nuevas** de la lección + **1–2 trampas** (falsos amigos o modismos).
- **Palabras ya vistas en lecciones previas:** marcadas sutilmente (`data-kind="seen"`), ocultas tras un clic/tap. Si ya están en Leitner, consultarlas suma `lookups += 1` sin degradar caja ni crear tarjetas silenciosamente.
- **Accesibilidad obligatoria:** cada glosa es un `<button>` operable por clic, tap y teclado (`Enter`/`Espacio` abre y mueve foco al popover, `Tab`/`Shift+Tab` queda contenido, `Escape` cierra y devuelve foco al botón origen).

## 5. Cobertura léxica y licencias
- **Umbral de cobertura (Hu & Nation / Laufer):** **≥ 95 %** en B1–C2 y **≥ 98 %** en A1–A2 (contando base A1 + cognados transparentes + vocabulario acumulado de lecciones previas + glosas de la lección).
- **Listas de frecuencia y licencias:** **NGSL 1.2** (2.809 palabras), **NGSL-Graded Reader** (Browne & Culligan, 2024; 5.000 palabras) y **NAWL** (957 palabras) bajo **CC BY-SA 4.0**, separadas del contenido original y atribuidas en `THIRD_PARTY_NOTICES.md`.
