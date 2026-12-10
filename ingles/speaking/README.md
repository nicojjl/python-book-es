# Plantilla de lección de Speaking

Usa [Saludos y presentación](a1/u1-l1.html) como plantilla. Registra la página en `../data/speaking.json`. El `lessonId` del catálogo debe coincidir con `data-speaking-lesson`. Usa identificadores únicos para los controles y paneles dentro del artículo.

## 1. Estructura HTML de una lección

1. Abre con el nivel CEFR, el tema comunicativo, los acentos modelo y un objetivo de producción oral en español de hasta 40 palabras.
2. Incluye `[data-speaking-session]` con el atributo `data-exercises` en formato JSON (un arreglo de ejercicios que sigue el esquema de la sección 2).
3. En la página independiente (`ingles/speaking/<nivel>/<archivo>.html`), añade `data-speaking-standalone` al `body`, carga `themes.css`, `base.css` y `speaking.css`, y carga `storage.js`, `tts-voices.js`, `speech-recognition.js`, `speaking-score.js` y `speaking-engine.js` con `defer`.
4. La SPA monta la misma lección desde `article.lesson-article`.

## 2. Esquema de cada ejercicio

Cada elemento de `data-exercises` es un objeto JSON con esta forma:

```json
{
  "id": "sp-a1-u1-l1-e1",
  "type": "repeat",
  "prompt_es": "Saluda y di tu nombre con claridad.",
  "target_en": "Hello! My name is Sam.",
  "accent": "en-US",
  "ipa": "/həˈloʊ maɪ neɪm ɪz sæm/",
  "hints_es": "Une «My name is» sin pausar demasiado entre palabras.",
  "vocab": [
    { "w": "hello", "es": "hola", "ipa": "/həˈloʊ/", "pos": "interj." }
  ],
  "slow_rate": 0.85,
  "pass_threshold": 70,
  "audio_models": ["en-US", "en-GB"]
}
```

### Campos

- `id` (string, obligatorio): identificador único del ejercicio dentro de la lección.
- `type` (string, obligatorio): uno de los 11 tipos de actividad admitidos:
  - `repeat`: escucha el modelo y repite exactamente.
  - `read-aloud`: lee en voz alta el texto objetivo cuidando ritmo y pausas.
  - `shadowing`: habla casi al mismo tiempo que el audio modelo.
  - `minimal-pair`: distingue y produce pares mínimos fonéticos.
  - `tongue-twister`: trabalenguas enfocado en articulación y fluidez.
  - `answer`: responde oralmente a una pregunta o situación cotidiana.
  - `describe`: describe una escena, rutina o proceso con vocabulario clave.
  - `roleplay`: participa en un turno de diálogo con rol asignado.
  - `translate-say`: traduce mentalmente desde la consigna en español y dilo en inglés.
  - `number-say`: pronuncia cifras, horas, fechas, precios o porcentajes.
  - `stress-intonation`: practica acento léxico y entonación de pregunta/énfasis.
- `prompt_es` (string, obligatorio): consigna breve en español para el estudiante.
- `target_en` (string, obligatorio): frase o respuesta esperada en inglés.
- `accent` (string, obligatorio): acento principal del ejercicio (`en-US`, `en-GB`, `en-AU`, `en-CA`, `en-IE`, `en-IN`).
- `ipa` (string, opcional): transcripción fonética orientativa.
- `hints_es` (string, opcional): pista de pronunciación o ritmo en español.
- `vocab` (array, obligatorio): lista de palabras clave `[{ "w", "es", "ipa", "pos" }]`.
- `slow_rate` (number, opcional): velocidad lenta sugerida para el modelo (por defecto `0.85`).
- `pass_threshold` (number, opcional): porcentaje mínimo de acierto `0–100` (por defecto `70`).
- `audio_models` (array de strings, obligatorio): acentos disponibles para escuchar el modelo (`["en-US", "en-GB"]`).

## 3. Persistencia y respaldo

El progreso se guarda únicamente en `ReadBook.storage` bajo las claves `SPEAKING_COMPLETED` (`readbook_speaking_completed_v1`) y `SPEAKING_STATS` (`readbook_speaking_stats_v1`), incluidas en el respaldo JSON general de la plataforma.

## 4. Evaluación y límites de la puntuación

La puntuación calculada por `ingles/js/speaking-score.js` es una **estimación** basada exclusivamente en la transcripción, las alternativas y la confianza global que devuelve el reconocedor de voz del navegador (Web Speech API), **no** una evaluación fonética acústica real de tu voz.
