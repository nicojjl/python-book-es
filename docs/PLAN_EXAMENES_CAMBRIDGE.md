# Plan de Alineación y Escalamiento: Simulacros de Inglés (B1–C2)

> **Estado:** Opción B (etiquetas MCER sin marcas comerciales), Fase 1 del motor UI (*cloze* multi-hueco, *gapped text*, *multiple matching* y puntuación ponderada) y B2 Reading & Use of English extendido (52 ítems · 70 pts) implementados. Pendientes: versiones extendidas de Reading & UoE para B1/C1/C2, ampliación de Listening/Speaking a formato completo y láminas visuales SVG.  
> **Archivos auditados:** `ingles/js/exam-bank.js`, `ingles/js/exam-reading-part5.js`, `ingles/js/exam-workspace.js`.  
> **Referencia oficial consultada:** Especificaciones públicas y *Exam Format* / *Handbooks for Teachers* de Cambridge English para **B1 Preliminary**, **B2 First**, **C1 Advanced** y **C2 Proficiency**.

---

## 1. Diagnóstico actual del módulo en el repositorio

Actualmente `ingles/js/exam-bank.js` (`window.ReadBookExamBank`) contiene **3 versiones por nivel** (`B1`, `B2`, `C1`, `C2`). En `ingles/js/exam-workspace.js`, cuando el estudiante inicia un intento (`contentRevision: 1`), el motor ensambla por cada versión:

- **B1 (`Reading` integrado, sin `formation` ni `transform`):**
  - 1 pregunta de comprensión lectora (`spec.read`, 1 párrafo + 1 MCQ de 4 opciones).
  - 1 ítem de *Multiple-choice cloze* (`spec.grammar`, 1 oración + 1 hueco, etiquetado `Parte 5 · Opción múltiple`).
  - 1 ítem de *Open cloze* (`spec.cloze`, 1 oración + 1 hueco, etiquetado `Parte 6 · Completar sin opciones`).
  - **Total Reading B1 hoy:** **3 ítems objetivos** (vs. 32 oficiales).
- **B2, C1 y C2 (`Use of English` + `Reading` separados):**
  - `Parte 1 · Opción múltiple`: **1 ítem** (`spec.grammar`, 1 oración con 1 hueco).
  - `Parte 2 · Completar sin opciones`: **1 ítem** (`spec.cloze`, 1 oración con 1 hueco).
  - `Parte 3 · Formación de palabras`: **1 ítem** (`spec.formation`, 1 oración con 1 palabra clave).
  - `Parte 4 · Transformación`: **1 ítem** (`spec.transform`, rango de palabras B2: 2–5, C1: 3–6, C2: 3–8).
  - `Parte 5 · Comprensión de lectura`: **6 ítems** (`ingles/js/exam-reading-part5.js`, texto completo de 4 párrafos con 6 preguntas MCQ de 4 opciones — **única parte ya alineada en volumen con el formato real**).
  - **Total Reading & Use of English hoy (B2/C1/C2):** **10 ítems objetivos** (vs. 52 en B2, 56 en C1 y 53 en C2).
- **Listening (B1–C2):**
  - **1 solo audio breve** (`spec.listen[0]`) con **2 preguntas**: 1 MCQ (*Intención e idea principal*) + 1 respuesta escrita breve (*Completar un dato*).
  - **Total Listening hoy:** **2 ítems** (vs. 25 en B1 y 30 en B2/C1/C2).
- **Writing (B1–C2):**
  - **2 consignas abiertas** (`spec.write`, sin conteo de palabras obligatorio, sin textos de entrada en C2 Part 1 ni elección entre 3–4 opciones en Part 2).
- **Speaking (B1–C2):**
  - **4 consignas abiertas** en B1/B2/C1 y **3 consignas abiertas** en C2 (`spec.speak`), presentadas como texto individual sin láminas visuales, sin turno colaborativo ni interacción en pareja/examinador.
- **Tiempo y puntaje:**
  - Reloj global único (`B1: 35 min`, `B2: 40 min`, `C1: 45 min`, `C2: 45 min`).
  - Puntaje simple por aciertos objetivos (`5` en B1; `12` en B2/C1/C2), sin ponderación oficial por prueba ni doble puntaje en las partes que valen 2 puntos.

---

## 2. Tablas comparativas por nivel y prueba (Oficial vs. Implementación actual)

### 2.1. B1 Preliminary (MCER B1 · Escala 140–170)

| Prueba | Parte oficial | Ítems oficiales | Tarea oficial | Tiempo y peso oficial | Qué hay hoy en el repo | Brecha |
| :--- | :--- | :---: | :--- | :--- | :--- | :---: |
| **Reading** | Part 1 · Multiple choice | 5 | 5 avisos/mensajes cortos (3 opciones c/u) | **45 min** total<br>32 ítems · 1 pt c/u<br>**25%** del examen | No existe | -5 ítems |
| | Part 2 · Matching | 5 | Emparejar 5 perfiles con 8 textos cortos | | No existe | -5 ítems |
| | Part 3 · Multiple choice | 5 | 1 texto largo + 5 MCQ (4 opciones) | | `spec.read`: 1 texto corto + **1 MCQ** | -4 ítems |
| | Part 4 · Gapped text | 5 | 1 texto con 5 oraciones extraídas (de 8) | | No existe | -5 ítems |
| | Part 5 · Multiple-choice cloze | 6 | 1 texto corto con 6 huecos (4 opciones) | | `spec.grammar`: 1 oración con **1 hueco** | -5 ítems |
| | Part 6 · Open cloze | 6 | 1 texto corto con 6 huecos (1 palabra) | | `spec.cloze`: 1 oración con **1 hueco** | -5 ítems |
| **Writing** | Part 1 · Email | 1 | Responder email con notas (~100 palabras) | **45 min** total<br>20 pts c/u · **25%** | `write[0]`: 1 prompt de email (sin rúbrica/límite) | Formato parcial |
| | Part 2 · Article or Story | 1 (elige 1 de 2) | Artículo o historia (~100 palabras) | | `write[1]`: 1 prompt fijo (sin elección) | Sin elección |
| **Listening** | Part 1 · Multiple choice (visual) | 7 | 7 audios cortos + 3 imágenes c/u | **~30 min** (incl. 6 min copia)<br>25 ítems · 1 pt c/u<br>**25%** del examen | 1 audio único + 1 MCQ texto (`listen[1..3]`) | -6 ítems / sin visual |
| | Part 2 · Multiple choice | 6 | 6 diálogos cortos (gist, 3 opciones) | | No existe | -6 ítems |
| | Part 3 · Gap fill | 6 | 1 monólogo + 6 huecos (1–2 palabras/dato) | | 1 dato abierto sobre el mismo audio (`listen[4..5]`) | -5 ítems |
| | Part 4 · Multiple choice | 6 | 1 entrevista + 6 MCQ (actitud/opinión) | | No existe | -6 ítems |
| **Speaking** | Part 1 · Interview | 2 min | Preguntas personales con examinador | **10–12 min** (pareja)<br>**25%** del examen | `speak[0]`: 1 pregunta escrita | Sin interacción |
| | Part 2 · Extended turn | 3 min | Describir 1 fotografía (~1 min c/u) | | `speak[1]`: prompt textual sin foto | Sin foto |
| | Part 3 · Discussion | 4 min | Negociar con pareja usando lámina visual | | `speak[2]`: prompt textual individual | Sin pareja/lámina |
| | Part 4 · General conversation | 3 min | Conversación relacionada con Part 3 | | `speak[3]`: 1 pregunta escrita | Sin interacción |

---

### 2.2. B2 First (MCER B2 · Escala 160–190)

| Prueba | Parte oficial | Ítems oficiales | Tarea oficial | Tiempo y peso oficial | Qué hay hoy en el repo | Brecha |
| :--- | :--- | :---: | :--- | :--- | :--- | :---: |
| **Reading & UoE** | Part 1 · Multiple-choice cloze (R) | 8 (1 pt) | 1 texto, 8 huecos (4 opciones) | **75 min** total<br>52 ítems · 70 pts<br>(2.200–2.500 pal.)<br>**40%** del examen | `spec.grammar`: 1 oración, **1 hueco** | -7 ítems |
| | Part 2 · Open cloze (UoE) | 8 (1 pt) | 1 texto, 8 huecos (sin opciones) | | `spec.cloze`: 1 oración, **1 hueco** | -7 ítems |
| | Part 3 · Word formation (UoE) | 8 (1 pt) | 1 texto, 8 huecos con raíz léxica | | `spec.formation`: 1 oración, **1 hueco** | -7 ítems |
| | Part 4 · Key word transf. (UoE) | 6 (2 pts) | 6 ítems, 2–5 palabras con palabra clave | | `spec.transform`: **1 ítem** (2–5 pal.) | -5 ítems |
| | Part 5 · Multiple choice (R) | 6 (2 pts) | 1 texto largo + 6 MCQ (4 opciones) | | `exam-reading-part5.js`: **1 texto + 6 MCQ** | **Cubierta (0)** |
| | Part 6 · Gapped text (R) | 6 (2 pts) | 1 texto con 6 párrafos extraídos (de 7) | | No existe | -6 ítems |
| | Part 7 · Multiple matching (R) | 10 (1 pt) | Emparejar 10 enunciados con textos/secciones | | No existe | -10 ítems |
| **Writing** | Part 1 · Compulsory essay | 1 | Ensayo de opinión (140–190 pal., 2+1 ideas) | **80 min** total<br>2 partes · **20%** | `write[0]`: prompt de ensayo (sin conteo) | Formato parcial |
| | Part 2 · Choice of 3 (o 4) | 1 (elige 1 de 3) | Artículo, email/carta, informe o reseña (140–190 pal.) | | `write[1]`: 1 prompt fijo (sin elección) | Sin elección |
| **Listening** | Part 1 · Multiple choice | 8 (1 pt) | 8 extractos cortos (~30s) + 1 MCQ (3 opc.) | **~40 min** total<br>30 ítems · 1 pt c/u<br>**20%** del examen | 1 audio único + 1 MCQ (`listen[1..3]`) | -7 ítems |
| | Part 2 · Sentence completion | 10 (1 pt) | Monólogo (3–4 min) + 10 huecos | | 1 dato abierto sobre el mismo audio (`listen[4..5]`) | -9 ítems |
| | Part 3 · Multiple matching | 5 (1 pt) | 5 monólogos (~30s) vs. 8 enunciados | | No existe | -5 ítems |
| | Part 4 · Multiple choice | 7 (1 pt) | Entrevista/diálogo (3–4 min) + 7 MCQ (3 opc.) | | No existe | -7 ítems |
| **Speaking** | Part 1 · Interview | 2 min | Conversación breve con examinador | **14 min** (pareja)<br>**20%** del examen | `speak[0]`: 1 pregunta escrita | Sin interacción |
| | Part 2 · Long turn | 4 min | Comparar 2 fotos (1 min) + respuesta breve (30s) | | `speak[1]`: prompt textual sin fotos | Sin fotos |
| | Part 3 · Collaborative task | 4 min | Discusión (2 min) + decisión (1 min) con mapa mental | | `speak[2]`: prompt textual | Sin diagrama/pareja |
| | Part 4 · Discussion | 4 min | Preguntas abstractas ligadas a Part 3 | | `speak[3]`: 1 pregunta escrita | Sin interacción |

---

### 2.3. C1 Advanced (MCER C1 · Escala 180–210)

| Prueba | Parte oficial | Ítems oficiales | Tarea oficial | Tiempo y peso oficial | Qué hay hoy en el repo | Brecha |
| :--- | :--- | :---: | :--- | :--- | :--- | :---: |
| **Reading & UoE** | Part 1 · Multiple-choice cloze (R) | 8 (1 pt) | 1 texto, 8 huecos (4 opciones) | **90 min** total<br>56 ítems · 78 pts<br>(3.000–3.500 pal.)<br>**40%** del examen | `spec.grammar`: 1 oración, **1 hueco** | -7 ítems |
| | Part 2 · Open cloze (UoE) | 8 (1 pt) | 1 texto, 8 huecos (sin opciones) | | `spec.cloze`: 1 oración, **1 hueco** | -7 ítems |
| | Part 3 · Word formation (UoE) | 8 (1 pt) | 1 texto, 8 huecos con raíz léxica | | `spec.formation`: 1 oración, **1 hueco** | -7 ítems |
| | Part 4 · Key word transf. (UoE) | 6 (2 pts) | 6 ítems, 3–6 palabras con palabra clave | | `spec.transform`: **1 ítem** (3–6 pal.) | -5 ítems |
| | Part 5 · Multiple choice (R) | 6 (2 pts) | 1 texto largo + 6 MCQ (4 opciones) | | `exam-reading-part5.js`: **1 texto + 6 MCQ** | **Cubierta (0)** |
| | Part 6 · Cross-text matching (R) | 4 (2 pts) | Comparar opiniones de 4 textos cortos | | No existe | -4 ítems |
| | Part 7 · Gapped text (R) | 6 (2 pts) | 1 texto con 6 párrafos extraídos (de 7) | | No existe | -6 ítems |
| | Part 8 · Multiple matching (R) | 10 (1 pt) | Emparejar 10 enunciados con textos/secciones | | No existe | -10 ítems |
| **Writing** | Part 1 · Compulsory essay | 1 | Ensayo evaluando 2 de 3 puntos (220–260 pal.) | **90 min** total<br>40 pts · **20%** | `write[0]`: prompt de ensayo | Formato parcial |
| | Part 2 · Choice of 3 | 1 (elige 1 de 3) | Carta/email, propuesta, informe o reseña (220–260 pal.) | | `write[1]`: 1 prompt fijo | Sin elección |
| **Listening** | Part 1 · Multiple choice | 6 (1 pt) | 3 extractos dialogados, 2 MCQ c/u (3 opc.) | **~40 min** total<br>30 ítems · 1 pt c/u<br>**20%** del examen | 1 audio único + 1 MCQ (`listen[1..3]`) | -5 ítems |
| | Part 2 · Sentence completion | 8 (1 pt) | Monólogo (~3 min) + 8 huecos | | 1 dato abierto (`listen[4..5]`) | -7 ítems |
| | Part 3 · Multiple choice | 6 (1 pt) | Entrevista/discusión (~4 min) + 6 MCQ (4 opc.) | | No existe | -6 ítems |
| | Part 4 · Multiple matching | 10 (1 pt) | 5 monólogos (~30s): **2 tareas simultáneas** (5+5 de 8) | | No existe | -10 ítems |
| **Speaking** | Part 1 · Interview | 2 min | Preguntas personales y de opinión | **15 min** (pareja)<br>**20%** del examen | `speak[0]`: 1 pregunta escrita | Sin interacción |
| | Part 2 · Long turn | 4 min | Comparar 2 de 3 fotos (1 min) + respuesta (30s) | | `speak[1]`: prompt textual sin fotos | Sin fotos |
| | Part 3 · Collaborative task | 3 min | Discusión (2 min) + decisión (1 min) con prompts | | `speak[2]`: prompt textual | Sin diagrama/pareja |
| | Part 4 · Discussion | 5 min | Discusión profunda ligada a Part 3 | | `speak[3]`: 1 pregunta escrita | Sin interacción |

---

### 2.4. C2 Proficiency (MCER C2 · Escala 200–230)

| Prueba | Parte oficial | Ítems oficiales | Tarea oficial | Tiempo y peso oficial | Qué hay hoy en el repo | Brecha |
| :--- | :--- | :---: | :--- | :--- | :--- | :---: |
| **Reading & UoE** | Part 1 · Multiple-choice cloze | 8 (1 pt) | 1 texto, 8 huecos (4 opciones) | **90 min** total<br>53 ítems<br>(~3.000 palabras)<br>**40%** del examen | `spec.grammar`: 1 oración, **1 hueco** | -7 ítems |
| | Part 2 · Open cloze | 8 (1 pt) | 1 texto, 8 huecos (sin opciones) | | `spec.cloze`: 1 oración, **1 hueco** | -7 ítems |
| | Part 3 · Word formation | 8 (1 pt) | 1 texto, 8 huecos con raíz léxica | | `spec.formation`: 1 oración, **1 hueco** | -7 ítems |
| | Part 4 · Key word transf. | 6 (2 pts) | 6 ítems, 3–8 palabras con palabra clave | | `spec.transform`: **1 ítem** (3–8 pal.) | -5 ítems |
| | Part 5 · Multiple choice | 6 (2 pts) | 1 texto largo + 6 MCQ (4 opciones) | | `exam-reading-part5.js`: **1 texto + 6 MCQ** | **Cubierta (0)** |
| | Part 6 · Gapped text | 7 (2 pts) | 1 texto con 7 párrafos extraídos (de 8) | | No existe | -7 ítems |
| | Part 7 · Multiple matching | 10 (1 pt) | Emparejar 10 enunciados con textos/secciones | | No existe | -10 ítems |
| **Writing** | Part 1 · Compulsory essay | 1 | Resumir y evaluar **2 textos de ~100 pal.** (240–280 pal.) | **90 min** total<br>2 partes · **20%** | `write[0]`: prompt sin los 2 textos fuente | Sin textos fuente |
| | Part 2 · Choice of 3 | 1 (elige 1 de 3) | Artículo, carta, informe o reseña (280–320 pal.) | | `write[1]`: 1 prompt fijo | Sin elección |
| **Listening** | Part 1 · Multiple choice | 6 (1 pt) | 3 extractos (~1 min), 2 MCQ c/u (3 opc.) | **~40 min** total<br>30 ítems · 1 pt c/u<br>**20%** del examen | 1 audio único + 1 MCQ (`listen[1..3]`) | -5 ítems |
| | Part 2 · Sentence completion | 9 (1 pt) | Monólogo (3–4 min) + 9 huecos (1–3 palabras) | | 1 dato abierto (`listen[4..5]`) | -8 ítems |
| | Part 3 · Multiple choice | 5 (1 pt) | Diálogo/entrevista (3–4 min) + 5 MCQ (4 opc.) | | No existe | -5 ítems |
| | Part 4 · Multiple matching | 10 (1 pt) | 5 monólogos (~35s): 2 tareas simultáneas (5+5 de 8) | | No existe | -10 ítems |
| **Speaking** | Part 1 · Interview | 2 min | Preguntas personales y especulación | **16 min** (pareja)<br>**20%** del examen | `speak[0]`: 1 pregunta escrita | Sin interacción |
| | Part 2 · Collaborative task | 4 min | Reacción a imágenes (1 min) + decisión conjunta | | `speak[1]`: prompt textual sin fotos | Sin fotos/pareja |
| | Part 3 · Long turn & discussion | 10 min | Tarjeta temática (2 min c/u) + discusión (6 min) | | `speak[2]`: prompt textual | Sin tarjeta/interacción |

---

## 3. Definición de "estilo Cambridge" vs. "práctica abreviada" y recomendación

### Las dos opciones de producto

1. **Opción A — Simulacro completo fiel a la estructura ("estilo Cambridge" literal):**
   - Cada versión del examen reproduce **todas las partes** de cada prueba con su número real de ítems (52–56 en Reading & UoE, 30 en Listening, 2 tareas con elección en Writing, 3–4 fases en Speaking), sus tiempos reales (127–236 minutos totales) y su ponderación oficial.
   - **Pros:** Prepara para la fatiga cognitiva, la gestión real del reloj y la variedad completa de tipos de tarea (como *Gapped text*, *Multiple matching* o *Cross-text matching*).
   - **Contras:** Exige producir **~100+ ítems originales nuevos por cada versión completa** (más de 300–400 ítems nuevos solo para cubrir 1 versión completa en los 4 niveles, o más de 1.200 si se escalan las 3 versiones actuales), además de audio multi-locutor de calidad y nueva UI para emparejamiento y textos con párrafos faltantes.

2. **Opción B — Renombrar honestamente como "práctica abreviada" con ruta progresiva al simulacro completo:**
   - En la portada y tarjetas del catálogo, dejar claro desde el primer vistazo que las versiones actuales son **prácticas abreviadas por destrezas** (15–35 min), manteniendo la palabra "Simulacro completo" reservada únicamente para versiones que sí cubran todas las partes y tiempos reales.
   - **Pros:** Honestidad inmediata con el estudiante (evita que crea que aprobar 12 ítems equivale a aprobar un B2/C1 oficial), cero deuda técnica inmediata y permite construir el simulacro completo de forma incremental (primero Reading & Use of English, luego Listening, luego Writing/Speaking).
   - **Contras:** No ofrece todavía un simulacro completo de 2–3 horas en el catálogo actual.

### Recomendación: **Opción B ahora, como puente hacia la Opción A por fases**

Se recomienda adoptar **Opción B de inmediato** en la comunicación del producto y usar una **hoja de ruta modular** hacia la **Opción A**:
- Hoy `exam-workspace.js` ya admite en la línea 332 que *"Cada versión es una práctica abreviada"*, pero la cabecera superior (`"Simulacros · Estilo Cambridge English"`) y el botón `"Elegir simulacro →"` prometen otra cosa. Alinear la UI con **"Práctica abreviada MCER"** elimina esa contradicción de inmediato.
- Luego se puede habilitar **1 simulacro completo oficial ("Versión Completa 1") por nivel** (empezando por **B2** y **C1**, que concentran la mayor demanda) en lugar de intentar inflar las 3 versiones abreviadas a la vez. Las 3 versiones actuales quedan como **prácticas rápidas (15–30 min)** y la nueva versión completa se ofrece como **Simulacro extendido (2,5–3,5 h)**.

---

## 4. Plan de contenido para llegar a un simulacro completo por nivel

### 4.1. Ítems nuevos necesarios para **1 simulacro completo por nivel**

*(Contando lo que ya existe hoy en `Versión 1` de cada nivel: 1 ítem de grammar/cloze/formation/transform, 6 ítems de Part 5 en B2–C2, 2 ítems de Listening, 2 prompts de Writing y 3–4 de Speaking).*

| Nivel | Reading & Use of English (faltantes) | Listening (faltantes) | Writing (faltantes / ajustes) | Speaking (faltantes / soporte UI) | Total ítems objetivos nuevos (1 versión) |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **B1** | **+29 ítems:** Part 1 (5), Part 2 (5), Part 3 (+4), Part 4 (5), Part 5 (+5), Part 6 (+5) | **+23 ítems:** Part 1 (7 con 21 visuales SVG), Part 2 (6), Part 3 (+5), Part 4 (6) *(reemplaza o amplía los 2 actuales)* | Ajustar Part 1 (email con notas + guía ~100 pal.) y añadir elección en Part 2 (artículo vs. historia) | Añadir lámina foto (Part 2) y tarjeta visual de discusión (Part 3) + guías de tiempo | **+52 ítems** |
| **B2** | **+42 ítems:** Part 1 (+7), Part 2 (+7), Part 3 (+7), Part 4 (+5), Part 5 (**0**, ya tiene 6), Part 6 (6), Part 7 (10) | **+28 ítems:** Part 1 (+7), Part 2 (+9), Part 3 (5), Part 4 (7) | Añadir 2 ideas guía + conteo 140–190 pal. en Part 1; añadir **2 opciones extra** en Part 2 (elegir 1 de 3) | Añadir 2 pares de fotos (Part 2) + diagrama colaborativo (Part 3) | **+70 ítems** |
| **C1** | **+46 ítems:** Part 1 (+7), Part 2 (+7), Part 3 (+7), Part 4 (+5), Part 5 (**0**, ya tiene 6), Part 6 (4), Part 7 (6), Part 8 (10) | **+28 ítems:** Part 1 (+5), Part 2 (+7), Part 3 (6), Part 4 (10) | Añadir 3 puntos guía + conteo 220–260 pal. en Part 1; añadir **2 opciones extra** en Part 2 (elegir 1 de 3) | Añadir 3 fotos por candidato (Part 2) + diagrama colaborativo (Part 3) | **+74 ítems** |
| **C2** | **+43 ítems:** Part 1 (+7), Part 2 (+7), Part 3 (+7), Part 4 (+5), Part 5 (**0**, ya tiene 6), Part 6 (7), Part 7 (10) | **+28 ítems:** Part 1 (+5), Part 2 (+8), Part 3 (5), Part 4 (10) | Redactar **2 textos fuente (~100 pal. c/u)** para Part 1 (240–280 pal.); añadir **2 opciones extra** en Part 2 (280–320 pal.) | Añadir set de imágenes (Part 2) + tarjetas de turno largo (Part 3) | **+71 ítems** |
| **Total (1 versión × 4 niveles)** | **+160 ítems** | **+107 ítems** | **+8 opciones + 2 textos fuente** | **+10 sets visuales/tarjetas** | **+267 ítems objetivos** |

*(Si en lugar de 1 versión completa por nivel se quisieran convertir las **3 versiones actuales** en simulacros completos, el volumen se triplica a **801 ítems objetivos nuevos** + 24 opciones de Writing + 30 sets visuales de Speaking).*

### 4.2. Nuevos componentes de interfaz necesarios en `exam-workspace.js`

1. **Soporte *Gapped text* (B1 Part 4, B2/C2 Part 6, C1 Part 7):** texto con huecos numerados y selector de párrafos/oraciones desordenados (con 1 distractor extra).
2. **Soporte *Multiple matching* y *Cross-text matching* (B1 Part 2, B2/C2 Part 7, C1 Part 6 y Part 8):** vista dividida con textos etiquetados (`A–D` o `A–H`) y matriz de selección rápida por pregunta.
3. **Soporte *Cloze* multi-hueco en un mismo pasaje (Parts 1, 2 y 3):** hoy `exam-workspace.js` muestra 1 oración por pantalla; debe renderizar un pasaje continuo con 6 u 8 huecos numerados en línea.
4. **Reproductor Listening multi-pista con 2 reproducciones:** control de "2 escuchas máximo" por parte (no por intento global), soporte multi-voz (TTS o archivos MP3/OGG locales pregenerados) y *Listening Part 4* doble tarea simultánea en C1/C2.
5. **Writing con contador de palabras en vivo y selector de tarea en Part 2**, más textos de entrada en C2 Part 1.
6. **Speaking guiado por fases y cronómetro:** temporizador de preparación/turno (1 min / 2 min), tarjetas SVG/ilustraciones libres de derechos y autoevaluación guiada con rúbrica de 4–5 criterios.
7. **Motor de puntuación ponderada:** distinguir ítems de 1 punto vs. 2 puntos (Parts 4, 5, 6 en B2–C2) y calcular banda estimada por destreza.

### 4.3. Estimación de trabajo (para 1 simulacro completo por nivel = 4 niveles)

| Fase | Alcance | Esfuerzo estimado |
| :--- | :--- | :---: |
| **Fase 1 · Motor UI y tipos de pregunta** | Renderizadores de cloze multi-hueco, *gapped text*, *multiple matching*, *cross-text*, contador Writing, Speaking por fases y cálculo ponderado | **24–32 horas** |
| **Fase 2 · Autoría original Reading & UoE + Writing** | Redacción, calibración MCER y revisión de 160 ítems nuevos + textos largos (~11.000 palabras originales) + prompts Writing | **36–48 horas** |
| **Fase 3 · Guiones y audio Listening** | Guiones originales para 16 partes de audio (monólogos, entrevistas y 5-speaker themes) + síntesis/grabación multi-voz + 107 ítems | **28–40 horas** |
| **Fase 4 · Láminas Speaking y QA psicométrico** | Diagramas/ilustraciones SVG originales, revisión cruzada de claves y pruebas de usuario | **16–22 horas** |
| **Total estimado (4 simulacros completos)** | | **104–142 horas** (~3–4 semanas a tiempo completo) |

---

## 5. Política estricta de originalidad (Propiedad Intelectual)

Todo el contenido nuevo (textos, oraciones de transformación, guiones de audio, preguntas, distractores y láminas visuales) **debe ser 100 % original**:
- **Prohibido** copiar, traducir, reescribir o parafrasear pasajes, ítems o audios de *Past Papers*, *Sample Papers*, *Handbooks* o libros comerciales de preparación (Cambridge University Press & Assessment, Oxford, Macmillan, etc.).
- Los temas deben diseñarse desde cero usando contextos cotidianos, académicos o profesionales genéricos (como ya hace el banco actual con títulos propios: *"A library of things"*, *"Measuring public value"*, *"The case for repair"*).
- Las especificaciones públicas (número de preguntas, límites de palabras, tiempos y tipos de tarea) son hechos funcionales no protegidos por copyright y son la única referencia que se replica.

---

## 6. Análisis de riesgo de marca ("Cambridge English") y redacciones seguras

### 6.1. Hallazgos actuales en el código

1. **`ingles/js/exam-workspace.js:164`:**
   ```js
   hero.append(iconLabel("diploma", "Simulacros · Estilo Cambridge English", "exam-eyebrow"), title, intro);
   ```
2. **`ingles/listening/a1/simulacro-movers.html:82`, `ingles/speaking/a1/simulacro-movers.html:61` y `ingles/tools/build-movers-a1.mjs:181`:** incluyen enlaces a `cambridgeenglish.org` con la frase *"Práctica independiente con materiales propios. Formato oficial A1 Movers"*.

### 6.2. Riesgos legales de marca

- **"Cambridge English"**, **"B1 Preliminary"**, **"B2 First"**, **"C1 Advanced"**, **"C2 Proficiency"** y **"A1 Movers"** son marcas registradas de *Cambridge University Press & Assessment* (The Chancellor, Masters and Scholars of the University of Cambridge).
- Usar `"Simulacros · Estilo Cambridge English"` en un encabezado destacado (`exam-eyebrow`) junto a un ícono de diploma puede interpretarse como **sugerencia de afiliación, patrocinio, respaldo oficial o equivalencia certificada**, especialmente si el usuario no lee la nota secundaria dentro de la pantalla de inicio.
- Además, como los exámenes actuales tienen solo 5–12 ítems objetivos, asociar la marca `"Cambridge English"` a un "simulacro" abreviado aumenta el riesgo de reclamo por publicidad engañosa o confusión de origen (*trademark confusion*).

### 6.3. Redacciones seguras recomendadas (para revisión legal)

**Regla general:** centrar la interfaz en los **niveles públicos del MCER / CEFR (`A1`–`C2`)**, que son estándar abierto del Consejo de Europa, y evitar el nombre `"Cambridge English"` en títulos, botones o encabezados principales. Si en una nota informativa o pie de página se menciona compatibilidad de formato, usar uso nominativo estricto con descargo explícito.

| Ubicación | Texto actual | Redacción segura recomendada (Principal, sin marca) | Alternativa nominativa (sujeta a revisión legal) |
| :--- | :--- | :--- | :--- |
| **Encabezado principal** (`exam-workspace.js:164`) | `Simulacros · Estilo Cambridge English` | **`Práctica de certificación · Niveles MCER A1–C2`** *(o `Práctica por destrezas · Formato internacional A1–C2`)* | No usar marca en el encabezado principal; reservar cualquier referencia para el pie/ayuda. |
| **Subtítulos de nivel** (`exam-workspace.js:19-24`) | `Acceso`, `Key`, `Preliminary`, `First`, `Advanced`, `Proficiency` | **`A1 Básico`**, **`A2 Elemental`**, **`B1 Intermedio`**, **`B2 Intermedio alto`**, **`C1 Avanzado`**, **`C2 Maestría`** | Si se mantiene referencia orientativa en tooltip: *"Orientado al nivel B2 del MCER (equivalente en formato a exámenes internacionales B2)"*. |
| **Botón / modo** (`exam-workspace.js:179`) | `Elegir simulacro →` | **`Elegir práctica abreviada →`** *(y reservar `Simulacro completo →` solo cuando tenga 100 % de las partes)* | Igual que la columna principal. |
| **Descargo estándar en pantalla de inicio y pie** | *"Cada versión es una práctica abreviada, con material original y criterios propios del curso."* | *"Práctica independiente con material 100 % original alineado al Marco Común Europeo de Referencia (MCER). Este sitio no está afiliado, patrocinado ni avalado por Cambridge University Press & Assessment ni por ninguna entidad certificadora."* | Mismo descargo explícito si en algún enlace externo se menciona el examen oficial de referencia. |

> **Nota:** Las redacciones anteriores constituyen recomendaciones técnicas y de producto orientadas a minimizar exposición marcaria y deben validarse con asesoría legal antes de su publicación comercial.
