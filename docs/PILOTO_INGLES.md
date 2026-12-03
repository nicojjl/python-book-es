# Protocolo de Piloto con Personas Reales — Lectura en Inglés (A1–C2)

Este documento define el guion práctico de prueba **think-aloud** (pensar en voz alta) para validar 2–3 textos reales del Nivel A1/A2 con personas antes de iniciar la producción del Nivel B1. El objetivo es calibrar longitud, cobertura léxica, claridad de glosas y carga cognitiva con datos reales, sin depender solo de validadores automáticos.

---

## 1. Selección de participantes (3–5 personas)

Busca entre **3 y 5 participantes** representativos del público objetivo (hispanohablantes sin inmersión diaria en inglés):

- **Perfil A (1–2 personas):** principiante absoluto o A1 bajo (para probar `a1-u1-l1` y `a1-u4-l1`).
- **Perfil B (1–2 personas):** A1 alto / A2 inicial (para probar `a1-u6-l1`, `a1-repaso-2` y `a1-evaluacion-a`).
- **Perfil C (1 persona):** usuario móvil en pantalla de 360–390 px (para validar ergonomía táctil de glosas y quiz).

> **Regla de oro:** no elijas solo a personas con nivel B2/C1; ellas no detectan fricción léxica ni confusión con falsos amigos básicos.

---

## 2. Materiales y preparación (5 min previos)

1. Abrir el curso en navegador real (desktop `1280px` o móvil `390px`) en una sesión limpia (`localStorage` vacío).
2. Seleccionar **2 o 3 lecciones** según el perfil (p. ej., `a1-u1-l1`, `a1-u6-l1` y `a1-evaluacion-a`).
3. Preparar cronómetro y la hoja de registro de fricción (Sección 5).
4. Recordar al participante: **«Estamos probando los textos y la interfaz, nunca a ti. Si algo no se entiende o molesta, el error es del diseño, no tuyo».**

---

## 3. Guion de sesión think-aloud (25–30 min por participante)

### Bloque 0 · Encuadre (2 min)
- Explicar que el curso entrena **solo comprensión lectora** y pedirle que diga en voz alta todo lo que piensa mientras lee: qué palabra le frena, qué supone que significa y por qué elige cada respuesta.
- No corregir ni ayudar salvo que se quede bloqueado más de 60 segundos.

### Bloque 1 · Pre-lectura y lectura con glosas (10 min)
- **Consigna:** «Abre la lección y recórrela a tu ritmo natural, diciendo en voz alta lo que vas entendiendo y tocando una glosa solo cuando la necesites».
- **Observar en silencio:**
  - ¿Entiende la diferencia visual entre palabra nueva (punteado), falso amigo (rojo) y palabra vista (gris)?
  - ¿Se traba en alguna palabra **sin glosa** que el curso asumió como cognado transparente?
  - ¿El popover de glosa tapa texto que necesita leer o cuesta cerrarlo en móvil/teclado?
  - Registrar **tiempo real de lectura** (en segundos) para calcular velocidad (palabras/minuto).

### Bloque 2 · Comprensión y cierre en español (8 min)
- **Consigna:** «Responde las preguntas diciendo por qué descartas las otras opciones y luego escribe tu resumen de 1 frase en español».
- **Observar en silencio:**
  - ¿Acierta por comprensión real o por pistas superficiales (longitud de la opción, palabras repetidas)?
  - En U6+ (inferencia simple): ¿localiza las dos pistas del texto necesarias para deducir la respuesta?
  - ¿La retroalimentación de cada opción aclara el error sin generar confusión?

### Bloque 3 · Modo examen (`a1-evaluacion-a`) — opcional (5–10 min)
- Probar al menos 1 texto + 5 preguntas sin glosas usando el temporizador orientativo de 20 minutos.
- Observar si la ausencia de glosas genera bloqueo o ansiedad excesiva.

### Bloque 4 · Cierre rápido (3 preguntas) (3 min)
1. *¿Qué palabra o frase te hizo detenerte más de la cuenta?*
2. *¿Sentiste que el texto era demasiado corto, justo o pesado para 25 minutos?*
3. *¿Qué cambiarías de las glosas o las preguntas antes de seguir con las siguientes unidades?*

---

## 4. Métricas de calibración y criterios Go / No-Go antes de B1

| Métrica | Rango saludable (Go) | Señal de ajuste (No-Go / Recalibrar) |
|---|---|---|
| **Tiempo total de lección** | 18–28 minutos | > 32 min (recortar texto o bajar densidad de glosas) |
| **Palabras sin glosa que bloquean** | 0–1 por texto (~98 % real) | >= 3 palabras no glosadas causan duda → glosar o simplificar |
| **Consultas de glosas (`seen`)** | <= 40 % de las vistas | > 60 % → reforzar reciclaje y repaso Leitner previo |
| **Puntaje en quiz (primer intento)** | 4/5 – 5/5 (80–100 %) | <= 2/5 en > 1 participante → revisar redacción o distractor ambiguo |
| **Evaluación L30 (sin glosas)** | >= 8/10 en <= 20 min | < 7/10 tras completar U1–U9 → ampliar Repasos 1–2 |
| **Fricción de UI (móvil/teclado)** | 0 bloqueos críticos | Popover fuera de pantalla, foco perdido o botón ambiguo |

---

## 5. Plantilla de registro por sesión

```markdown
- Participante / Perfil: [P1 · A1 bajo | desktop 1280 / móvil 390]
- Lecciones probadas: [a1-u1-l1, a1-u6-l1, a1-evaluacion-a]
- Tiempo lectura (seg) / Palabras: [___ s / ___ pal. -> ___ WPM]
- Palabras sin glosa que frenaron: [lista exacta]
- Falsos amigos que confundieron: [lista exacta]
- Preguntas falladas o ambiguas: [Q# + motivo dicho en voz alta]
- Fricción de interfaz (glosas, scroll, botones): [detalle]
- Decisión: [Aprobar tal cual | Ajustar texto/glosas | Reescribir pregunta]
```
