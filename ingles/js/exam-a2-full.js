"use strict";

window.ReadBookFullExams = window.ReadBookFullExams || {};
window.ReadBookFullExams.A2 = {
  level: "A2",
  scope: "full",
  title: "Simulacro completo A2 · Reading, Writing, Listening & Speaking",
  minutes: 60,
  readingAndWriting: {
    minutes: 60,
    part1: {
      title: "Parte 1 · Textos breves (6 ítems · 1 pt c/u)",
      instruction: "Lee cada aviso o mensaje y elige la opción correcta.",
      items: [
        {
          notice: "TOWN LIBRARY\nClosed on Thursday afternoon for new shelves.\nReturn books using the blue box outside the front door.",
          prompt: "What should people do on Thursday afternoon?",
          options: [
            "Put their books in the box outside",
            "Wait inside the library for the shelves",
            "Come back on Friday to use the blue box"
          ],
          correct: 0
        },
        {
          notice: "From: Leo\nTo: Maya\nHi Maya, the 4:15 bus is full, so I'm walking home along Park Road. Save some pasta for me!",
          prompt: "Why is Leo walking home?",
          options: [
            "He missed the 4:15 bus",
            "There were no free seats on the bus",
            "He wants to buy pasta on Park Road"
          ],
          correct: 1
        },
        {
          notice: "RIVERSIDE CAFÉ\nHot soup & bread: £4.50\nFree tea with any sandwich before 11:30 a.m.",
          prompt: "When can customers get a free tea?",
          options: [
            "When they order hot soup and bread",
            "Only after 11:30 in the morning",
            "If they buy a sandwich before 11:30 a.m."
          ],
          correct: 2
        },
        {
          notice: "SWIMMING POOL\nPlease leave wet shoes on the bench before entering the changing rooms.",
          prompt: "Where must swimmers put their wet shoes?",
          options: [
            "On a bench outside the changing rooms",
            "Inside the changing room lockers",
            "Next to the swimming pool water"
          ],
          correct: 0
        },
        {
          notice: "Notice: Art Club\nRoom 12 is being painted today. Meet in the school garden if it is sunny, or Room 4 if it rains.",
          prompt: "Where will Art Club meet if the weather is wet?",
          options: [
            "In Room 12",
            "In Room 4",
            "In the school garden"
          ],
          correct: 1
        },
        {
          notice: "BOOKSHOP SALE\nBuy two notebooks and get the third one at half price. Offer ends Sunday.",
          prompt: "What does the bookshop offer?",
          options: [
            "Three notebooks for the price of one",
            "Half-price notebooks only on Sunday",
            "A cheaper third notebook when you buy two"
          ],
          correct: 2
        }
      ]
    },
    part2: {
      title: "Parte 2 · Emparejamiento múltiple (7 ítems · 1 pt c/u)",
      instruction: "Lee la información sobre tres talleres de fin de semana (A, B, C) y responde las 7 preguntas.",
      passageTitle: "Weekend Workshops in Oakwood",
      texts: [
        {
          label: "A",
          heading: "Clay & Cups Studio",
          body: "Learn how to make bowls and mugs from clay every Saturday morning from 10:00 to 12:30. All tools and clay are included in the £18 ticket. Beginners are very welcome, and you can take your painted cup home the following week after it dries in our oven."
        },
        {
          label: "B",
          heading: "Oakwood Bike Repair",
          body: "Bring your own bicycle on Sunday afternoon (2:00–4:30 p.m.) to learn how to fix tyres, brakes, and chains. The class is free for students under 18, and adults pay £10. Please wear old clothes because oil can mark your sleeves."
        },
        {
          label: "C",
          heading: "Green Kitchen Baking",
          body: "Join chef Nora Patel on Saturday evenings from 5:30 to 7:30 p.m. to bake wholemeal bread and fruit tarts. You only need to bring a clean apron; flour, fruit, and bowls are waiting for you. Everyone eats together at the end and takes a small loaf home."
        }
      ],
      items: [
        { prompt: "Which workshop takes place on a Sunday?", expected: "B" },
        { prompt: "Which workshop gives you something to eat at the end?", expected: "C" },
        { prompt: "Which workshop asks you to bring your own equipment from home?", expected: "B" },
        { prompt: "Which workshop lets you collect your finished item a week later?", expected: "A" },
        { prompt: "Which workshop is free for young people?", expected: "B" },
        { prompt: "Which workshop starts in the morning?", expected: "A" },
        { prompt: "Which workshop asks you to bring something to wear while working?", expected: "C" }
      ]
    },
    part3: {
      title: "Parte 3 · Lectura larga (5 ítems · 1 pt c/u)",
      passageTitle: "A Summer at the Hilltop Weather Station",
      passage: [
        "Last July, nineteen-year-old student Nadia Gomez spent four weeks working at a small weather station on top of Green Hill. Her uncle works there as an engineer, and when his regular assistant broke his wrist, he asked Nadia if she wanted to help for the summer.",
        "Every morning at six o'clock, Nadia walked out to the white wooden boxes in the field to read the thermometers and check how much rain had fallen overnight. Although waking up so early was hard during the first three days, she soon enjoyed watching the mist lift from the valley below.",
        "In the afternoon, Nadia typed the numbers into a simple computer table and sent them to the local radio station. Once, a sudden storm knocked down a branch onto the power cable, so she had to send the daily report by phone from a nearby farmhouse.",
        "At first, Nadia worried that four weeks on a quiet hill would feel lonely. Instead, walkers often stopped near the gate to ask about the forecast for the next day. By the end of August, she knew the names of half the people in the village and decided to study environmental science at university."
      ],
      questions: [
        [
          "Why did Nadia get the summer job?",
          [
            "Her uncle needed someone to replace an injured worker",
            "She applied through her university science department",
            "The local radio station asked her to write reports"
          ],
          0
        ],
        [
          "What did Nadia find difficult at the start?",
          [
            "Reading the thermometers in the field",
            "Getting out of bed at six o'clock",
            "Walking up Green Hill in the rain"
          ],
          1
        ],
        [
          "Why did Nadia use a farmhouse phone one day?",
          [
            "Her computer table had the wrong numbers",
            "The radio station wanted an earlier report",
            "A fallen branch cut the electricity"
          ],
          2
        ],
        [
          "How did Nadia feel about meeting walkers near the gate?",
          [
            "She was glad because it stopped her from feeling lonely",
            "She found it annoying when she was busy",
            "She wished they would stay in the village"
          ],
          0
        ],
        [
          "What did Nadia decide after finishing her four weeks?",
          [
            "To become an engineer like her uncle",
            "To study environmental science at university",
            "To move permanently to the farmhouse"
          ],
          1
        ]
      ]
    },
    part4: {
      title: "Parte 4 · Cloze de opción múltiple (6 ítems · 1 pt c/u)",
      instruction: "Lee el texto y elige la palabra correcta para cada hueco.",
      passageTitle: "Public Clocks in Old Towns",
      passage: [
        "Before watches became cheap, most people [19] ___ the time by looking at large clocks on town halls or railway stations. Clockmakers [20] ___ the faces wide and bright so workers in nearby streets could read them easily.",
        "In many towns, one person had the job [21] ___ climbing the tower every few days to wind the heavy weights inside. Today, electric motors do that work, [22] ___ people still meet under the town clock before catching a train or [23] ___ a friend for coffee. These clocks remind us [24] ___ daily life moved in the past."
      ],
      items: [
        { num: 19, options: ["checked", "visited", "spoke"], correct: 0 },
        { num: 20, options: ["did", "made", "took"], correct: 1 },
        { num: 21, options: ["for", "at", "of"], correct: 2 },
        { num: 22, options: ["but", "because", "so"], correct: 0 },
        { num: 23, options: ["meeting", "looking", "staying"], correct: 0 },
        { num: 24, options: ["what", "how", "who"], correct: 1 }
      ]
    },
    part5: {
      title: "Parte 5 · Cloze abierto (6 ítems · 1 pt c/u)",
      instruction: "Escribe UNA sola palabra en cada hueco para completar el correo.",
      passageTitle: "Email from Dan",
      passage: [
        "Hi Tessa,",
        "Thanks [25] ___ sending me the photos from our school trip! I really like [26] ___ picture of us standing near the waterfall. Yesterday I went [27] ___ the sports shop to buy new trainers, [28] ___ they didn't have my size.",
        "I am going to try another shop [29] ___ Saturday morning. Would you like [30] ___ come with me and have lunch afterwards?",
        "Dan"
      ],
      items: [
        { num: 25, expected: ["for"] },
        { num: 26, expected: ["the", "that"] },
        { num: 27, expected: ["to"] },
        { num: 28, expected: ["but"] },
        { num: 29, expected: ["on"] },
        { num: 30, expected: ["to"] }
      ]
    },
    part6: {
      title: "Parte 6 · Escritura guiada (1 ítem · mín. 25 palabras)",
      prompt: "You want to invite your English friend Sam to a picnic in the park on Saturday. Write an email to Sam. Say: what time to meet, what food you are bringing, and what Sam should bring. (Write 25 words or more.)"
    },
    part7: {
      title: "Parte 7 · Historia en 3 imágenes (1 ítem · mín. 35 palabras)",
      prompt: "Look at the three pictures. Write the story shown in the pictures. (Write 35 words or more.)",
      pictures: [
        { label: "1", scene: "bus-miss", caption: "8:15 · Running for the bus in the rain" },
        { label: "2", scene: "umbrella-walk", caption: "Walking under an umbrella past the park" },
        { label: "3", scene: "warm-cafe", caption: "Drinking hot tea with a friend in a café" }
      ]
    }
  },
  listening: {
    minutes: 30,
    part1: {
      title: "Parte 1 · Diálogos breves (5 ítems · 1 pt c/u)",
      items: [
        {
          id: "a2f-l1-1",
          title: "Diálogo 1 · Hora del tren",
          prompt: "What time does the train to Brighton leave?",
          turns: [
            { speaker: "Woman", accent: "en-GB", text: "Excuse me, does the Brighton train leave at ten fifteen?" },
            { speaker: "Clerk", accent: "en-GB", text: "That one goes to Oxford. Your train leaves at ten forty from platform three." }
          ],
          options: ["10:15", "10:40", "10:03"],
          correct: 1,
          evidence: "Your train leaves at ten forty",
          typicalError: "Confundir la hora preguntada (10:15, tren a Oxford) o el número de andén (3) con la hora real."
        },
        {
          id: "a2f-l1-2",
          title: "Diálogo 2 · Regalo de cumpleaños",
          prompt: "What did Ben buy for his sister?",
          turns: [
            { speaker: "Friend", accent: "en-GB", text: "Did you get your sister that blue scarf?" },
            { speaker: "Ben", accent: "en-GB", text: "They only had green ones, so I bought her a silver notebook instead." }
          ],
          options: ["A blue scarf", "A green scarf", "A silver notebook"],
          correct: 2,
          evidence: "I bought her a silver notebook instead",
          typicalError: "Elegir un distractor mencionado antes de 'instead'."
        },
        {
          id: "a2f-l1-3",
          title: "Diálogo 3 · Clima de la tarde",
          prompt: "What will the weather be like this afternoon?",
          turns: [
            { speaker: "Boy", accent: "en-GB", text: "Shall we play tennis? It's cloudy right now." },
            { speaker: "Girl", accent: "en-GB", text: "Wait an hour—the forecast says it will be sunny and warm all afternoon." }
          ],
          options: ["Rainy", "Cloudy", "Sunny"],
          correct: 2,
          evidence: "it will be sunny and warm all afternoon",
          typicalError: "Confundir el clima actual ('cloudy right now') con el de la tarde."
        },
        {
          id: "a2f-l1-4",
          title: "Diálogo 4 · Almuerzo en el trabajo",
          prompt: "Where are they going to eat lunch?",
          turns: [
            { speaker: "Man", accent: "en-GB", text: "Let's try the new noodle bar across the street." },
            { speaker: "Woman", accent: "en-GB", text: "It's closed on Mondays. Let's sit in the square and eat our sandwiches." }
          ],
          options: ["At a noodle bar", "In the square", "In the office"],
          correct: 1,
          evidence: "Let's sit in the square and eat our sandwiches",
          typicalError: "Elegir la primera sugerencia sin notar que está cerrada."
        },
        {
          id: "a2f-l1-5",
          title: "Diálogo 5 · Cómo llegar al museo",
          prompt: "How will the woman travel to the museum?",
          turns: [
            { speaker: "Man", accent: "en-GB", text: "Are you taking the underground to the museum?" },
            { speaker: "Woman", accent: "en-GB", text: "No, the station is under repair, so I'm cycling there along the river path." }
          ],
          options: ["By underground", "By bicycle", "On foot"],
          correct: 1,
          evidence: "I'm cycling there along the river path",
          typicalError: "Confundir la pregunta del interlocutor ('underground') con la decisión final."
        }
      ]
    },
    part2: {
      id: "a2f-l2",
      title: "Parte 2 · Monólogo con notas (5 ítems · 1 pt c/u)",
      turns: [
        { speaker: "Guide", accent: "en-GB", text: "Welcome to Greenwood Community Centre. This Saturday we are holding our Summer Book Fair." },
        { speaker: "Guide", accent: "en-GB", text: "Doors open at nine thirty in the morning, and the fair takes place in the Main Hall on the first floor." },
        { speaker: "Guide", accent: "en-GB", text: "Entry costs two pounds for adults, while children enter free. Every visitor gets a free bookmark." },
        { speaker: "Guide", accent: "en-GB", text: "At eleven o'clock, local writer Owen Harris will read from his travel book. If you have questions, call 01865 442910." }
      ],
      questions: [
        { type: "gap", prompt: "Event name: Summer Book ___", expected: ["fair"], evidence: "holding our Summer Book Fair", typicalError: "Escribir una palabra extra o confundir con 'Centre'." },
        { type: "gap", prompt: "Opening time: ___", expected: ["9:30", "nine thirty", "09:30"], evidence: "Doors open at nine thirty", typicalError: "Confundir las 9:30 con las 11:00 de la lectura." },
        { type: "gap", prompt: "Room: Main ___", expected: ["hall"], evidence: "in the Main Hall", typicalError: "Escribir 'floor' en lugar de 'Hall'." },
        { type: "gap", prompt: "Adult ticket price: £___", expected: ["2", "two", "2.00"], evidence: "Entry costs two pounds for adults", typicalError: "Poner 'free' (que corresponde a niños)." },
        { type: "gap", prompt: "Writer's surname: Owen ___", expected: ["harris"], evidence: "local writer Owen Harris", typicalError: "Escribir el nombre 'Owen' en vez del apellido 'Harris'." }
      ]
    },
    part3: {
      id: "a2f-l3",
      title: "Parte 3 · Diálogo extenso (5 ítems · 1 pt c/u)",
      turns: [
        { speaker: "Hugo", accent: "en-GB", text: "Hi Priya! Are you still coming on the photography walk tomorrow?" },
        { speaker: "Priya", accent: "en-GB", text: "Yes, definitely! Where are we meeting? At the train station?" },
        { speaker: "Hugo", accent: "en-GB", text: "No, it's too noisy there. Let's meet by the stone bridge at eight thirty." },
        { speaker: "Priya", accent: "en-GB", text: "Great. Should I bring my heavy tripod?" },
        { speaker: "Hugo", accent: "en-GB", text: "Leave the tripod at home because we'll walk five kilometres. Just bring a light camera and water." },
        { speaker: "Priya", accent: "en-GB", text: "Good idea. What are we photographing first?" },
        { speaker: "Hugo", accent: "en-GB", text: "The early morning boats on the canal, then the flower market around ten." },
        { speaker: "Priya", accent: "en-GB", text: "And what if it starts raining?" },
        { speaker: "Hugo", accent: "en-GB", text: "Then we'll go inside the glasshouse at the botanical garden—the light there is wonderful." }
      ],
      questions: [
        { type: "mc", prompt: "Where will Hugo and Priya meet?", options: ["At the train station", "By the stone bridge", "At the flower market"], correct: 1, evidence: "Let's meet by the stone bridge", typicalError: "Elegir la estación que Priya pregunta primero." },
        { type: "mc", prompt: "Why shouldn't Priya bring a tripod?", options: ["They are going to walk a long way", "Tripods are not allowed on the bridge", "Hugo already has two tripods"], correct: 0, evidence: "we'll walk five kilometres", typicalError: "Inferir una prohibición no mencionada." },
        { type: "mc", prompt: "What will they photograph first?", options: ["Flowers at the market", "Boats on the canal", "Plants in the glasshouse"], correct: 1, evidence: "The early morning boats on the canal", typicalError: "Confundir el primer tema con el de las diez." },
        { type: "mc", prompt: "Around what time will they visit the flower market?", options: ["8:30", "10:00", "11:30"], correct: 1, evidence: "then the flower market around ten", typicalError: "Elegir la hora de encuentro (8:30)." },
        { type: "mc", prompt: "What is their plan if it rains?", options: ["Go home early", "Visit a botanical glasshouse", "Wait at the train station"], correct: 1, evidence: "go inside the glasshouse at the botanical garden", typicalError: "Suponer que cancelan la caminata." }
      ]
    },
    part4: {
      title: "Parte 4 · Idea principal y propósito (5 ítems · 1 pt c/u)",
      items: [
        {
          id: "a2f-l4-1",
          title: "Extracto 1 · Nuevo trabajo",
          prompt: "You hear a man talking about his new job. What does he like best about it?",
          turns: [{ speaker: "Speaker", accent: "en-GB", text: "The salary is similar to my old job and the office is smaller, but my new teammates are so friendly that every morning feels easy." }],
          options: ["The higher salary", "The friendly colleagues", "The bigger office"],
          correct: 1,
          evidence: "my new teammates are so friendly",
          typicalError: "No notar que el salario es igual y la oficina es más pequeña."
        },
        {
          id: "a2f-l4-2",
          title: "Extracto 2 · Mensaje telefónico",
          prompt: "You hear a woman leaving a phone message. Why is she calling?",
          turns: [{ speaker: "Caller", accent: "en-GB", text: "Hi Sam, it's Claire. I left my blue coat in your car yesterday. Could I pick it up after work today?" }],
          options: ["To invite Sam to dinner", "To ask for something she forgot", "To cancel a car journey"],
          correct: 1,
          evidence: "I left my blue coat in your car yesterday",
          typicalError: "Confundir el medio (coche) con el motivo de la llamada."
        },
        {
          id: "a2f-l4-3",
          title: "Extracto 3 · Curso de cocina",
          prompt: "You hear a teenager talking about a cooking class. How did she feel after the first lesson?",
          turns: [{ speaker: "Teen", accent: "en-GB", text: "I burned the first pancake and felt nervous, yet by the end I was proud because my soup tasted delicious." }],
          options: ["Proud of what she made", "Angry with the teacher", "Bored by the simple recipes"],
          correct: 0,
          evidence: "by the end I was proud",
          typicalError: "Quedarse solo con el nerviosismo del inicio."
        },
        {
          id: "a2f-l4-4",
          title: "Extracto 4 · Aviso en la estación",
          prompt: "You hear an announcement at a bus station. What must passengers do?",
          turns: [{ speaker: "Announcer", accent: "en-GB", text: "Passengers for the 14:20 coach to Leeds: please move from Gate 2 to Gate 6 due to a late arrival." }],
          options: ["Buy a new ticket", "Wait at a different gate", "Take the 14:20 train instead"],
          correct: 1,
          evidence: "please move from Gate 2 to Gate 6",
          typicalError: "Confundir 'coach' con 'train'."
        },
        {
          id: "a2f-l4-5",
          title: "Extracto 5 · Hotel de vacaciones",
          prompt: "You hear a couple talking about a hotel. What did they dislike?",
          turns: [{ speaker: "Speaker", accent: "en-GB", text: "Our room was clean and the breakfast fruit was fresh, though the street outside stayed noisy until midnight." }],
          options: ["The dirty room", "The poor breakfast", "The noise from outside"],
          correct: 2,
          evidence: "the street outside stayed noisy until midnight",
          typicalError: "Elegir los aspectos positivos mencionados antes de 'though'."
        }
      ]
    },
    part5: {
      id: "a2f-l5",
      title: "Parte 5 · Emparejamiento (5 ítems · 1 pt c/u)",
      instruction: "Escucha a Ana y David decidir qué actividad deportiva hará cada amigo (A–H).",
      turns: [
        { speaker: "Ana", accent: "en-GB", text: "Let's check the sports club list for our friends this Saturday." },
        { speaker: "David", accent: "en-GB", text: "Sure! Paul wants something in the water, so swimming is perfect for him." },
        { speaker: "Ana", accent: "en-GB", text: "And Mia loves ball games on a court—she already signed up for tennis." },
        { speaker: "David", accent: "en-GB", text: "What about Omar? He hurt his knee last month, so he prefers gentle stretching in yoga." },
        { speaker: "Ana", accent: "en-GB", text: "Good choice. Sofia is training for a city race, so she'll join the running group." },
        { speaker: "David", accent: "en-GB", text: "And Leo wants to try climbing on the indoor wall." }
      ],
      options: [
        { label: "A", text: "Cycling" },
        { label: "B", text: "Swimming" },
        { label: "C", text: "Tennis" },
        { label: "D", text: "Yoga" },
        { label: "E", text: "Running" },
        { label: "F", text: "Climbing" },
        { label: "G", text: "Rowing" },
        { label: "H", text: "Table tennis" }
      ],
      items: [
        { prompt: "Paul", expected: "B", evidence: "swimming is perfect for him", typicalError: "Confundir con otro deporte acuático (Rowing)." },
        { prompt: "Mia", expected: "C", evidence: "signed up for tennis", typicalError: "Confundir 'tennis' con 'table tennis'." },
        { prompt: "Omar", expected: "D", evidence: "gentle stretching in yoga", typicalError: "Elegir ciclismo por la lesión." },
        { prompt: "Sofia", expected: "E", evidence: "join the running group", typicalError: "Confundir carrera con ciclismo." },
        { prompt: "Leo", expected: "F", evidence: "try climbing on the indoor wall", typicalError: "Elegir un distractor no mencionado." }
      ]
    }
  },
  speaking: {
    minutes: 10,
    parts: [
      {
        title: "Parte 1 · Entrevista (3–4 min)",
        text: "Answer these personal questions in complete sentences: 1) What is your name and where do you live? 2) Tell me about your daily routine on weekdays. 3) What do you like doing in your free time?"
      },
      {
        title: "Parte 2 · Discusión colaborativa (5–6 min)",
        text: "Talk about these five weekend activities in town: visiting a street market, going to a small cinema, riding a bike in the park, cooking with friends, and visiting a local museum. Which do you like best, and why?"
      }
    ]
  }
};
