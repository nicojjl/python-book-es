import fs from "node:fs";
const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const listening = [
  {
    title: "Une los nombres con las personas",
    intro: "Mira la lámina. Elige la letra de la persona que corresponde a cada nombre. Ejemplo: Ben es A.",
    scene: ["A · Persona con casco junto a una bicicleta 🚲", "B · Persona sentada bajo el árbol 📖", "C · Persona junto a la fuente 🧢", "D · Persona que lleva una cesta 🧺", "E · Persona con una cometa 🪁", "F · Persona a la derecha del puente 🐕", "G · Persona con gafas en el banco 🎨"],
    turns: [
      "Look at the park. Who is the boy next to the bike?",
      "That's Ben. He has his helmet on. The girl under the tree is reading. Her name is Lily.",
      "Is Paul the boy at the fountain?",
      "Yes. He's wearing a cap. And that's Anna with the basket.",
      "I can see a kite. Is that Dan?",
      "Yes, that's Dan with the kite. The woman with the dog is Eva. She's to the right of the bridge.",
    ],
    questions: [["Anna", "D"], ["Eva", "F"], ["Lily", "B"], ["Dan", "E"], ["Paul", "C"]].map(([name, key]) => [name, key, ["A", "B", "C", "D", "E", "F", "G"]]),
  },
  {
    title: "Completa la ficha",
    intro: "Escribe una palabra o un número en cada espacio de la ficha del club.",
    turns: [
      "Good afternoon. Are you here for the art club? What's your last name?",
      "My last name is Hall. That's H, A, L, L.",
      "Right. How old are you, and what day can you come?",
      "I'm nine. I can come on Tuesday. Is the club in room twelve?",
      "It was in room twelve last year. Now it's in room sixteen. Please bring a pencil.",
      "So I need a pencil. Thanks!",
    ],
    questions: [["Apellido", "hall"], ["Edad", "9|nine"], ["Día", "tuesday"], ["Sala", "16|sixteen"], ["Objeto que debe traer", "pencil"]],
  },
  {
    title: "Empareja a cada persona con su regalo",
    intro: "Cada regalo tiene una letra. Escucha y elige qué regalo recibió cada persona.",
    scene: ["A · 🎁⚽ Balón", "B · 🎁🧩 Rompecabezas", "C · 🎁⌚ Reloj", "D · 🎁🧤 Guantes", "E · 🎁📚 Libro", "F · 🎁🎨 Pinturas", "G · 🎁📷 Cámara"],
    turns: [
      "Did your cousins like their presents, Zoe?",
      "Yes. Tom wanted a ball, but we gave him a watch. May got paints and made us a picture.",
      "And what about Nick and Sue?",
      "Nick got gloves. Sue opened a book about cats.",
      "Who got the camera?",
      "Sam. He took a photo of us. The puzzle was for me.",
    ],
    questions: [["Tom", "C"], ["May", "F"], ["Nick", "D"], ["Sue", "E"], ["Sam", "G"]].map(([name, key]) => [name, key, ["A", "B", "C", "D", "E", "F", "G"]]),
  },
  {
    title: "Elige una imagen por conversación",
    intro: "Lee la pregunta y escucha la conversación correspondiente. Marca una de las tres imágenes.",
    clips: [
      ["Shall we go by bus?", "There isn't a bus now. Let's go by train. Our bikes are at home."],
      ["Did you buy milk?", "There was no milk. I bought juice. There is still water at home."],
      ["Was your cap in your bag?", "No. I found it under the chair, not on the table."],
      ["It's cloudy now. Did it rain yesterday?", "No, we played outside all day. It was sunny."],
      ["Is the dog eating or sleeping?", "Look at him! He's running after the ball."],
    ],
    questions: [
      ["¿Cómo van a ir?", "C", ["🚌 Autobús", "🚲 Bicicleta", "🚆 Tren"]],
      ["¿Qué compró?", "B", ["🥛 Leche", "🧃 Jugo", "💧 Agua"]],
      ["¿Dónde encontró la gorra?", "A", ["🪑 Bajo la silla", "🎒 En la mochila", "🍽 Sobre la mesa"]],
      ["¿Cómo estuvo el tiempo ayer?", "B", ["🌧 Lluvia", "☀ Sol", "☁ Nubes"]],
      ["¿Qué está haciendo el perro?", "C", ["🥣 Come", "💤 Duerme", "🐕 Corre"]],
    ],
  },
  {
    title: "Sigue las instrucciones en la lámina",
    intro: "Escucha. Selecciona el color para cuatro zonas y escribe una palabra en el cartel.",
    scene: ["🌳 Árbol grande", "🧺 Cesta bajo el árbol", "🪁 Cometa detrás del banco", "🧢 Gorra sobre el puente", "▱ Caja junto a la fuente", "▤ Cartel en la entrada"],
    turns: [
      "Let's finish the picture. Can you see the basket under the big tree?",
      "Yes. Which colour?",
      "Colour it yellow. Now colour the kite behind the bench blue.",
      "There's a cap on the bridge. Do I colour it green?",
      "No, colour it red. The box by the fountain is green.",
      "What do I write on the sign by the gate?",
      "Write PARK. P, A, R, K.",
    ],
    questions: [
      ["Cesta bajo el árbol", "C", ["Azul", "Rojo", "Amarillo", "Verde"]],
      ["Cometa detrás del banco", "A", ["Azul", "Rojo", "Amarillo", "Verde"]],
      ["Gorra sobre el puente", "B", ["Azul", "Rojo", "Amarillo", "Verde"]],
      ["Caja junto a la fuente", "D", ["Azul", "Rojo", "Amarillo", "Verde"]],
      ["Palabra del cartel", "park"],
    ],
  },
];

const speaking = [
  ["Encuentra cuatro diferencias", "Compara las dos escenas y di cuatro diferencias completas.", "Hello. What's your first name? How old are you? Now look at the two pictures. Tell me four things that are different.", [
    ["Imagen A", "☀️　🌳　🐕", "🟦🪁　 🪑📕　 🍎🍎"],
    ["Imagen B", "☁️　🌳　🐕", "🟥🪁　 📕 debajo del banco　 🍎"],
  ], "La escena A tiene sol, cometa azul, un libro sobre el banco y dos manzanas. La escena B cambia esas cuatro cosas."],
  ["Continúa la historia", "Cuenta lo que pasa en las tres escenas siguientes.", "This story is called The Picnic. In the first picture, Mia and Tom are in the park. They have a picnic basket. Now tell me what happens in the next three pictures.", [
    ["1", "👧 🧒 🧺 🌳"], ["2", "🌧 👧 🧒 🧺"], ["3", "🏠 👧 🧒 🧺"], ["4", "👧 🧒 🥪 🙂"],
  ], "Una secuencia posible conecta estos tres hechos: empieza a llover, se refugian, comen juntos. Usa frases sencillas y conserva el orden de las escenas."],
  ["Encuentra el intruso", "En cada fila, di qué imagen es distinta y explica por qué. Se aceptan otras clasificaciones coherentes.", "Look at each row. Which picture is different? Tell me why.", [
    ["A", "🍓 🍌 🚌 🍐"], ["B", "👟 🧦 🧤 🐈"], ["C", "🚲 🚆 🍎 🛶"], ["D", "🖍 📕 ✏️ 🖊"],
  ], "Posibles categorías: frutas y transporte, ropa y animales, transporte y comida, instrumentos para escribir y libro."],
  ["Entrevista breve", "Responde sobre ti con una frase y, cuando puedas, añade un detalle.", "What do you do after school? Who do you play with? What is your favourite food? What do you like doing at the weekend?", [], "Comprueba que respondiste las cuatro preguntas. Usa tus datos. Una respuesta puede mencionar qué haces y dónde, con quién o cuándo."],
];

function head(track, title, scripts) {
  return `<!doctype html>
<html lang="es" data-theme="paper">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'none'">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="stylesheet" href="../../css/themes.css">
  <link rel="stylesheet" href="../../css/base.css">
  <link rel="stylesheet" href="../../css/${track}.css">
  ${scripts.map(src => `<script defer src="../../js/${src}.js"></script>`).join("\n  ")}
</head>
<body data-${track}-standalone><main class="reading-main"><article class="lesson-article">`;
}

function player(turns, title) {
  return `<div data-listening-player data-movers-audio aria-label="${escape(title)}"><div hidden>${turns.map((text, i) =>
    `<p class="turn-item" lang="en" data-speaker="${i % 2 ? "Sam" : "Mia"}" data-accent="${i % 2 ? "en-US" : "en-GB"}" data-pitch="${i % 2 ? 0.95 : 1.1}" data-rate="0.88">${escape(text)}</p>`).join("")}</div></div>`;
}

function question([label, answer, options], index) {
  const name = `movers-q${index}`;
  const key = answer.split("|")[0];
  const correctLabel = options && options.length <= 4 ? options[key.charCodeAt(0) - 65] : key;
  const solution = `La respuesta esperada es ${correctLabel}.`;
  const fields = options ? options.map((option, i) => {
    const value = String.fromCharCode(65 + i);
    return `<label><input type="radio" name="${name}" value="${value}" data-feedback="${value === answer ? "Coincide con el audio." : escape(`Elegiste ${value}. ${solution}`)}"> ${escape(option)}</label>`;
  }).join("") : `<input type="text" name="${name}" aria-label="${escape(label)}" autocomplete="off">`;
  return `<fieldset data-listening-question data-answer="${answer}" data-correct-feedback="Coincide con el audio." data-incorrect-feedback="${escape(solution)}"><legend>${index}. ${escape(label)}</legend><div class="movers-choices">${fields}</div><p data-listening-feedback></p></fieldset>`;
}

function partsMenu(titles, detail) {
  return `<nav class="movers-parts" aria-label="Partes del simulacro">${titles.map((title, i) =>
    `<button type="button" data-movers-jump="${i + 1}"><small>Parte ${i + 1}</small><strong>${escape(title)}</strong>${detail ? `<span>${detail}</span>` : ""}</button>`).join("")}</nav>`;
}

let index = 0;
const listeningBody = listening.map((part, i) => `<section class="listening-audio-card" data-movers-part="${i + 1}">
<h2 tabindex="-1">Parte ${i + 1} · ${part.title}</h2><p>${part.intro}</p>
${part.scene ? `<ul class="listening-key-phrases">${part.scene.map(item => `<li>${escape(item)}</li>`).join("")}</ul>` : ""}
${part.turns ? player(part.turns, part.title) : ""}
${part.questions.map((item, j) => (part.clips ? player(part.clips[j], `Conversación ${j + 1}`) : "") + question(item, ++index)).join("\n")}
</section>`).join("\n");

const pictures = panels => `<div class="movers-panels">${panels.map(([label, ...rows]) => `<figure><figcaption>${label}</figcaption>${rows.map(row => `<p>${row}</p>`).join("")}</figure>`).join("")}</div>`;
const speakingBody = speaking.map(([title, intro, prompt, panels, feedback], i) => `<section class="speaking-stage" data-movers-speaking-part="${i + 1}">
<h2 tabindex="-1">Parte ${i + 1} · ${title}</h2><p>${intro}</p>${pictures(panels)}
<button type="button" data-movers-say>Escuchar al examinador</button>
<p lang="en" data-movers-prompt>${escape(prompt)}</p>
<button type="button" data-movers-mic>Grabar respuesta</button>
<label for="movers-answer-${i}">Respuesta o transcripción</label>
<textarea id="movers-answer-${i}" lang="en" rows="3"></textarea>
<p data-movers-status role="status"></p>
<details><summary>Revisar mi respuesta</summary><p>${feedback}</p><p>Revisa si se entiende tu idea, si completaste la tarea y si puedes responder sin leer un modelo.</p><label><input type="checkbox" data-movers-reviewed> Revisé esta parte</label></details>
</section>`).join("\n");

for (const track of ["listening", "speaking"]) {
  const isListening = track === "listening";
  const title = `Inglés · ${isListening ? "Listening" : "Speaking"} A1 · Simulacro Movers`;
  const id = `${track}-a1-simulacro-movers`;
  const scripts = isListening ? ["storage", "tts-voices", "listening-player"] : ["storage", "tts-voices", "speech-recognition", "speaking-engine"];
  const body = isListening
    ? `<div class="listening-lesson" data-listening-lesson="${id}">
<header class="lesson-header"><h1>Listening A1 · Simulacro Movers</h1><p>Práctica original de 25 preguntas. Dedica unos 25 minutos y escucha dos veces cada audio. La corrección aparece al entregar.</p></header>
${partsMenu(listening.map(part => part.title), "5 preguntas")}
<form class="listening-exercises" data-movers-listening data-listening-quiz novalidate>
<p data-movers-answered>0 de 25 respondidas</p>
${listeningBody}
<button type="submit" class="ctrl-btn">Corregir mis respuestas</button><p data-listening-result role="status"></p><p data-listening-completion></p>
</form>
<div class="listening-summary-drawer"><button type="button" data-listening-review data-lock-until-submit disabled aria-disabled="true" aria-expanded="false" aria-controls="movers-review">Revisar transcripción</button>
<div id="movers-review" data-listening-summary hidden>
${listening.map((part, index) => `<details data-listening-transcript><summary>Parte ${index + 1}</summary><ol lang="en">${(part.turns || part.clips.flat()).map(turn => `<li>${escape(turn)}</li>`).join("")}</ol></details>`).join("\n")}
</div></div></div>`
    : `<div class="speaking-lesson" data-speaking-lesson="${id}" data-movers-speaking>
<header class="lesson-header"><h1>Speaking A1 · Simulacro Movers</h1><p>Cuatro tareas para responder en voz alta en 5 a 7 minutos. Usa la transcripción como apoyo. Revisa el contenido de tu respuesta con la pauta, con un compañero o con un profesor.</p><p>Tu navegador puede enviar el audio a su proveedor de reconocimiento.</p></header>
${partsMenu(speaking.map(part => part[0]))}
${speakingBody}<button type="button" data-movers-finish>Guardar práctica revisada</button><p data-movers-finish-status role="status"></p></div>`;
  const footer = '<footer><p>Práctica independiente con materiales propios. <a href="https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/movers/format/">Formato oficial A1 Movers</a>.</p></footer>';
  const file = `ingles/${track}/a1/simulacro-movers.html`;
  fs.writeFileSync(file, head(track, title, scripts) + "\n" + body + "\n" + footer + "\n</article></main></body></html>\n");
  const manifestPath = `ingles/data/${track}.json`;
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const group = manifest.levels.find(level => level.code === "A1").units.find(unit => unit.kind === "evaluation");
  if (!group.lessons.some(lesson => lesson.lessonId === id)) {
    group.lessons.push({ id: "ingles-" + id, lessonId: id, kind: "evaluation", title, shortTitle: "Simulacro Movers A1", file,
      description: isListening ? "Cinco partes y 25 preguntas originales de comprensión auditiva." : "Cuatro tareas orales originales con autoevaluación." });
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  }
}
