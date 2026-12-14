// Original multi-part Listening bank for A1-C2 exams.
window.ReadBookExamListening = {
  "A1": [
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · En la cafetería del parque",
          "turns": [
            {
              "speaker": "Waiter",
              "accent": "en-GB",
              "text": "Good morning. The orange juice is two pounds and the apple cake is three pounds. Would you like a table outside?"
            },
            {
              "speaker": "Customer",
              "accent": "en-US",
              "text": "Just the apple cake, please. I already have a bottle of water."
            }
          ],
          "prompt": "What does the customer order?",
          "options": [
            "Orange juice",
            "Apple cake",
            "A bottle of water"
          ],
          "correct": 1,
          "evidence": "Just the apple cake, please.",
          "typicalError": "Error típico: elegir 'Orange juice' porque aparece primero con su precio, o 'water' porque ya la trae consigo."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Horario de alquiler",
          "turns": [
            {
              "speaker": "Staff",
              "accent": "en-AU",
              "text": "Bike hire closes at five on weekdays, but on Sunday we stay open until six. Helmets are free with every bike."
            }
          ],
          "prompt": "When does bike hire close on Sunday?",
          "options": [
            "At five",
            "At six",
            "At four"
          ],
          "correct": 1,
          "evidence": "on Sunday we stay open until six.",
          "typicalError": "Error típico: quedarse con 'five', que corresponde a los días de semana."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: aviso del club deportivo",
        "turns": [
          {
            "speaker": "Guide",
            "accent": "en-GB",
            "text": "Welcome to Green Park Sports Club. Our Saturday walking group meets at the south gate at 9:30. Please wear comfortable shoes and bring a small towel. Membership costs 12 pounds a month for students."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "Where does the walking group meet?",
            "expected": [
              "south gate",
              "the south gate"
            ],
            "evidence": "meets at the south gate",
            "typicalError": "Error típico: olvidar el punto cardinal 'south' y escribir solo 'gate'."
          },
          {
            "type": "gap",
            "prompt": "What time does the group meet?",
            "expected": [
              "9:30",
              "nine thirty",
              "half past nine"
            ],
            "evidence": "at 9:30.",
            "typicalError": "Error típico: confundir la hora con el precio de 12 libras que se menciona después."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: planes para el picnic",
        "turns": [
          {
            "speaker": "Mia",
            "accent": "en-GB",
            "text": "Let's have a picnic by the lake on Saturday."
          },
          {
            "speaker": "Leo",
            "accent": "en-US",
            "text": "The weather forecast says rain on Saturday. How about Sunday afternoon?"
          },
          {
            "speaker": "Tom",
            "accent": "en-IE",
            "text": "Sunday works for me. I can bring sandwiches and Mia can bring fruit."
          },
          {
            "speaker": "Mia",
            "accent": "en-GB",
            "text": "Great idea. Let's meet near the bridge instead of the café because the café is noisy."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "When will they have the picnic?",
            "options": [
              "Saturday morning",
              "Saturday afternoon",
              "Sunday afternoon"
            ],
            "correct": 2,
            "evidence": "Sunday works for me.",
            "typicalError": "Error típico: marcar 'Saturday', que fue la primera propuesta antes de revisar el pronóstico."
          },
          {
            "type": "mc",
            "prompt": "Why do they choose the bridge?",
            "options": [
              "It has big tables",
              "The café is noisy",
              "It is next to the bus stop"
            ],
            "correct": 1,
            "evidence": "because the café is noisy.",
            "typicalError": "Error típico: confundir el lugar descartado con el motivo de la elección."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: voluntaria del parque",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "Clara, you help in the park every weekend. What do you do there?"
          },
          {
            "speaker": "Clara",
            "accent": "en-GB",
            "text": "I water the new flowers and show visitors the map. My favourite part is teaching children the names of the birds."
          },
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "Is it hard work?"
          },
          {
            "speaker": "Clara",
            "accent": "en-GB",
            "text": "Only when it is very cold in winter, so I always wear warm gloves."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What does Clara like most about her work?",
            "options": [
              "Watering flowers",
              "Reading maps",
              "Teaching children about birds"
            ],
            "correct": 2,
            "evidence": "My favourite part is teaching children the names of the birds.",
            "typicalError": "Error típico: elegir las tareas iniciales ('water the new flowers') en lugar de su parte favorita."
          },
          {
            "type": "mc",
            "prompt": "When is the work difficult for Clara?",
            "options": [
              "In cold winter weather",
              "When the park is full",
              "Early in the morning"
            ],
            "correct": 0,
            "evidence": "when it is very cold in winter",
            "typicalError": "Error típico: inferir que el problema son los visitantes cuando menciona el frío del invierno."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Cambio de sala",
          "turns": [
            {
              "speaker": "Teacher",
              "accent": "en-GB",
              "text": "Listen carefully, class. Today's music lesson is in room eight, not room four. Please bring your workbook."
            }
          ],
          "prompt": "Which room is the music lesson in today?",
          "options": [
            "Room four",
            "Room eight",
            "Room ten"
          ],
          "correct": 1,
          "evidence": "in room eight, not room four.",
          "typicalError": "Error típico: anotar 'room four', que es la sala habitual descartada hoy."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · En la biblioteca escolar",
          "turns": [
            {
              "speaker": "Librarian",
              "accent": "en-CA",
              "text": "You can borrow three books for two weeks. Magazines stay in the reading room."
            }
          ],
          "prompt": "How many books can a student borrow?",
          "options": [
            "Two",
            "Three",
            "Four"
          ],
          "correct": 1,
          "evidence": "You can borrow three books",
          "typicalError": "Error típico: confundir la cantidad de libros ('three') con las semanas de préstamo ('two')."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: excursión escolar",
        "turns": [
          {
            "speaker": "Principal",
            "accent": "en-US",
            "text": "Next Friday our class is visiting the Science Museum. The school bus leaves at 8:15 from the main door. Every student needs a blue notebook for the quiz."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "What time does the school bus leave?",
            "expected": [
              "8:15",
              "eight fifteen",
              "quarter past eight"
            ],
            "evidence": "leaves at 8:15",
            "typicalError": "Error típico: escribir una hora redondeada o confundir el día con la hora."
          },
          {
            "type": "gap",
            "prompt": "What colour notebook do students need?",
            "expected": [
              "blue",
              "a blue notebook"
            ],
            "evidence": "a blue notebook",
            "typicalError": "Error típico: omitir el color pedido y escribir solo 'notebook'."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: proyecto de arte",
        "turns": [
          {
            "speaker": "Sara",
            "accent": "en-GB",
            "text": "We need to make a poster about animals. Should we draw a lion?"
          },
          {
            "speaker": "Ben",
            "accent": "en-AU",
            "text": "Everyone draws lions. Let's draw a sea turtle instead."
          },
          {
            "speaker": "Nora",
            "accent": "en-US",
            "text": "Good idea! I have green paper at home for the poster."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Which animal do they decide to draw?",
            "options": [
              "A lion",
              "A sea turtle",
              "A bird"
            ],
            "correct": 1,
            "evidence": "Let's draw a sea turtle instead.",
            "typicalError": "Error típico: elegir 'lion', que es la primera idea que Ben descarta."
          },
          {
            "type": "mc",
            "prompt": "What will Nora bring?",
            "options": [
              "Coloured pencils",
              "Animal photos",
              "Green paper"
            ],
            "correct": 2,
            "evidence": "I have green paper at home",
            "typicalError": "Error típico: atribuir a Nora algo que no se menciona en el diálogo."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: estudiante nuevo",
        "turns": [
          {
            "speaker": "Reporter",
            "accent": "en-GB",
            "text": "Mateo, how is your first week at this school?"
          },
          {
            "speaker": "Mateo",
            "accent": "en-US",
            "text": "Everyone is very friendly. My favourite subject is geography because we use big maps."
          },
          {
            "speaker": "Reporter",
            "accent": "en-GB",
            "text": "What do you do after school?"
          },
          {
            "speaker": "Mateo",
            "accent": "en-US",
            "text": "I play table tennis on Tuesdays with two classmates."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why does Mateo like geography?",
            "options": [
              "The teacher is funny",
              "They use big maps",
              "There is no homework"
            ],
            "correct": 1,
            "evidence": "because we use big maps.",
            "typicalError": "Error típico: elegir una razón general ('friendly') que corresponde al ambiente escolar, no a la asignatura."
          },
          {
            "type": "mc",
            "prompt": "What sport does Mateo play on Tuesdays?",
            "options": [
              "Football",
              "Basketball",
              "Table tennis"
            ],
            "correct": 2,
            "evidence": "I play table tennis on Tuesdays",
            "typicalError": "Error típico: seleccionar un deporte común que no aparece en la entrevista."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · En el café",
          "turns": [
            {
              "speaker": "Clerk",
              "accent": "en-GB",
              "text": "The cheese sandwich is four pounds and the chicken sandwich is five pounds."
            },
            {
              "speaker": "Buyer",
              "accent": "en-IE",
              "text": "I'll have the cheese one and a small tea, please."
            }
          ],
          "prompt": "How much does the sandwich cost?",
          "options": [
            "Three pounds",
            "Four pounds",
            "Five pounds"
          ],
          "correct": 1,
          "evidence": "The cheese sandwich is four pounds",
          "typicalError": "Error típico: recordar 'five pounds', que corresponde al sándwich de pollo."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Frutería",
          "turns": [
            {
              "speaker": "Seller",
              "accent": "en-US",
              "text": "Fresh strawberries are ready today. Apples are sold out, but we have plenty of bananas."
            }
          ],
          "prompt": "Which fruit is NOT available today?",
          "options": [
            "Strawberries",
            "Apples",
            "Bananas"
          ],
          "correct": 1,
          "evidence": "Apples are sold out",
          "typicalError": "Error típico: no notar la negación 'sold out' y marcar una fruta que sí hay."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: anuncio del supermercado",
        "turns": [
          {
            "speaker": "Announcer",
            "accent": "en-GB",
            "text": "Welcome to Fresh Market. Today's special offer is fresh bread for 2 pounds. Our bakery counter is on floor one, right next to the cheese section."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "How much is the fresh bread today?",
            "expected": [
              "2",
              "two",
              "2 pounds",
              "two pounds",
              "£2"
            ],
            "evidence": "for 2 pounds.",
            "typicalError": "Error típico: olvidar la unidad o confundir el precio con el número de piso."
          },
          {
            "type": "gap",
            "prompt": "What is next to the bakery counter?",
            "expected": [
              "cheese",
              "the cheese section",
              "cheese section"
            ],
            "evidence": "next to the cheese section.",
            "typicalError": "Error típico: escribir 'floor one' en lugar de la sección vecina."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: preparando la cena",
        "turns": [
          {
            "speaker": "Emma",
            "accent": "en-GB",
            "text": "Do we have enough rice for dinner?"
          },
          {
            "speaker": "Paul",
            "accent": "en-US",
            "text": "Yes, there is a big bag in the cupboard, but we have no tomatoes."
          },
          {
            "speaker": "Emma",
            "accent": "en-GB",
            "text": "I'll walk to the corner shop now. It closes at seven."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What does Emma need to buy?",
            "options": [
              "Rice",
              "Tomatoes",
              "Pasta"
            ],
            "correct": 1,
            "evidence": "we have no tomatoes.",
            "typicalError": "Error típico: pensar que falta arroz por la pregunta inicial de Emma."
          },
          {
            "type": "mc",
            "prompt": "How will Emma go to the shop?",
            "options": [
              "By bus",
              "By car",
              "On foot"
            ],
            "correct": 2,
            "evidence": "I'll walk to the corner shop",
            "typicalError": "Error típico: no asociar 'walk' con 'on foot'."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: cocinero joven",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-AU",
            "text": "Sam, you cook lunch for your family every Sunday. What do you make?"
          },
          {
            "speaker": "Sam",
            "accent": "en-GB",
            "text": "Usually vegetable soup and warm bread. Cooking helps me relax after a busy week."
          },
          {
            "speaker": "Host",
            "accent": "en-AU",
            "text": "Who washes the dishes?"
          },
          {
            "speaker": "Sam",
            "accent": "en-GB",
            "text": "My brother always does that while I put the food away."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why does Sam enjoy cooking?",
            "options": [
              "It saves money",
              "It helps him relax",
              "He wants to be famous"
            ],
            "correct": 1,
            "evidence": "Cooking helps me relax",
            "typicalError": "Error típico: asumir un motivo práctico que no dice el entrevistado."
          },
          {
            "type": "mc",
            "prompt": "Who washes the dishes?",
            "options": [
              "Sam",
              "Sam's mother",
              "Sam's brother"
            ],
            "correct": 2,
            "evidence": "My brother always does that",
            "typicalError": "Error típico: elegir a Sam por ser el protagonista de la entrevista."
          }
        ]
      }
    }
  ],
  "A2": [
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Reserva del museo",
          "turns": [
            {
              "speaker": "Owen",
              "accent": "en-GB",
              "text": "The ten o'clock tour is full, so I booked us on the noon tour instead. Meet me at the desk at eleven thirty."
            }
          ],
          "prompt": "When does their tour start?",
          "options": [
            "At 10:00",
            "At 11:30",
            "At 12:00"
          ],
          "correct": 2,
          "evidence": "booked us on the noon tour",
          "typicalError": "Error típico: confundir la hora del recorrido ('noon' = 12:00) con la hora de encuentro (11:30)."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Mensaje telefónico",
          "turns": [
            {
              "speaker": "Nina",
              "accent": "en-US",
              "text": "Hi! Don't wait at the train station. My bus was delayed, so I'll meet you outside the bookshop."
            }
          ],
          "prompt": "Where will Nina meet her friend?",
          "options": [
            "At the train station",
            "At the bus stop",
            "Outside the bookshop"
          ],
          "correct": 2,
          "evidence": "meet you outside the bookshop.",
          "typicalError": "Error típico: quedarse con 'train station', mencionado solo para decir que no espere ahí."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: visita guiada al castillo",
        "turns": [
          {
            "speaker": "Guide",
            "accent": "en-GB",
            "text": "Good afternoon. Before we enter the castle, please leave large backpacks in the lockers by the courtyard. Photography is allowed in the garden, but not inside the gallery. The gift shop offers a 15 percent discount for students."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "Where should visitors leave large backpacks?",
            "expected": [
              "lockers",
              "the lockers",
              "lockers by the courtyard"
            ],
            "evidence": "in the lockers",
            "typicalError": "Error típico: escribir 'courtyard' solo o confundirlo con 'gallery'."
          },
          {
            "type": "gap",
            "prompt": "What percentage discount do students get at the gift shop?",
            "expected": [
              "15",
              "15%",
              "15 percent",
              "fifteen",
              "fifteen percent"
            ],
            "evidence": "a 15 percent discount",
            "typicalError": "Error típico: no captar el número exacto al final del anuncio."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: organizar un viaje",
        "turns": [
          {
            "speaker": "Liam",
            "accent": "en-IE",
            "text": "If we take the early train, we'll save money on tickets."
          },
          {
            "speaker": "Chloe",
            "accent": "en-GB",
            "text": "True, though we'd have to wake up at five. What about the coach? It's cheaper and leaves at eight."
          },
          {
            "speaker": "Mark",
            "accent": "en-US",
            "text": "The coach takes twice as long. Let's pay a bit more for the nine o'clock train."
          },
          {
            "speaker": "Chloe",
            "accent": "en-GB",
            "text": "Fine, I'll book the nine o'clock train tonight."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why does Mark reject the coach?",
            "options": [
              "It is too expensive",
              "It leaves too early",
              "It is much slower"
            ],
            "correct": 2,
            "evidence": "The coach takes twice as long.",
            "typicalError": "Error típico: atribuir al autobús el problema del horario temprano del primer tren."
          },
          {
            "type": "mc",
            "prompt": "Which option do they finally choose?",
            "options": [
              "The early train",
              "The coach",
              "The nine o'clock train"
            ],
            "correct": 2,
            "evidence": "book the nine o'clock train tonight.",
            "typicalError": "Error típico: elegir la opción más barata discutida al principio."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: guía turístico local",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "David, you've led walking tours here for five years. What has changed most?"
          },
          {
            "speaker": "David",
            "accent": "en-AU",
            "text": "Visitors used to ask only about old buildings, whereas now many want to know where local artists work."
          },
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "How do you prepare a new route?"
          },
          {
            "speaker": "David",
            "accent": "en-AU",
            "text": "I always walk it twice on a rainy day to check where people can shelter."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What are visitors more interested in today?",
            "options": [
              "Old buildings",
              "Local artists' workplaces",
              "Cheap restaurants"
            ],
            "correct": 1,
            "evidence": "want to know where local artists work.",
            "typicalError": "Error típico: elegir 'old buildings', que representa el interés pasado ('used to')."
          },
          {
            "type": "mc",
            "prompt": "Why does David test new routes in the rain?",
            "options": [
              "To avoid crowds",
              "To find places to shelter",
              "To take better photos"
            ],
            "correct": 1,
            "evidence": "to check where people can shelter.",
            "typicalError": "Error típico: no conectar 'rainy day' con 'shelter' (refugiarse)."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Recepción del gimnasio",
          "turns": [
            {
              "speaker": "Receptionist",
              "accent": "en-GB",
              "text": "The evening swimming class used to be on Monday, but we moved it to Wednesday at six. Your first visit is free."
            }
          ],
          "prompt": "When does the evening class meet now?",
          "options": [
            "Monday",
            "Wednesday",
            "Friday"
          ],
          "correct": 1,
          "evidence": "moved it to Wednesday at six.",
          "typicalError": "Error típico: marcar 'Monday', que era el día antiguo."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Club de lectura",
          "turns": [
            {
              "speaker": "Member",
              "accent": "en-US",
              "text": "This month we're reading a short travel book. Please finish the first four chapters before Thursday's meeting."
            }
          ],
          "prompt": "What kind of book is the club reading?",
          "options": [
            "A history book",
            "A travel book",
            "A cookery book"
          ],
          "correct": 1,
          "evidence": "reading a short travel book.",
          "typicalError": "Error típico: confundir la temática del libro con el número de capítulos."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: taller de fotografía",
        "turns": [
          {
            "speaker": "Organiser",
            "accent": "en-CA",
            "text": "Welcome to the weekend camera club. We meet in studio four every Saturday morning. You don't need an expensive camera; a smartphone is fine. Please bring a spare battery and a small notebook."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "Which studio does the club meet in?",
            "expected": [
              "4",
              "four",
              "studio 4",
              "studio four"
            ],
            "evidence": "in studio four",
            "typicalError": "Error típico: confundir el número de estudio con la frecuencia semanal."
          },
          {
            "type": "gap",
            "prompt": "Besides a notebook, what should members bring?",
            "expected": [
              "spare battery",
              "a spare battery",
              "battery"
            ],
            "evidence": "bring a spare battery",
            "typicalError": "Error típico: escribir 'camera', cuando explícitamente dice que un teléfono sirve."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: elegir un curso",
        "turns": [
          {
            "speaker": "Eva",
            "accent": "en-GB",
            "text": "I want to join either the cooking class or the guitar group."
          },
          {
            "speaker": "Dan",
            "accent": "en-US",
            "text": "The cooking class is full until next month, and the guitar group needs you to bring your own instrument."
          },
          {
            "speaker": "Eva",
            "accent": "en-GB",
            "text": "I can borrow my cousin's guitar, so I'll sign up for that."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why can't Eva join the cooking class now?",
            "options": [
              "It is too expensive",
              "It has no free places",
              "It is on the wrong day"
            ],
            "correct": 1,
            "evidence": "The cooking class is full until next month",
            "typicalError": "Error típico: no asociar 'full' con 'no free places'."
          },
          {
            "type": "mc",
            "prompt": "How will Eva get a guitar?",
            "options": [
              "She will buy one",
              "The club lends them",
              "She will borrow her cousin's"
            ],
            "correct": 2,
            "evidence": "borrow my cousin's guitar",
            "typicalError": "Error típico: asumir que el club presta guitarras."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: coordinadora de voluntarios",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Rosa, what do new volunteers find most surprising about your club?"
          },
          {
            "speaker": "Rosa",
            "accent": "en-IE",
            "text": "They expect strict rules, yet the atmosphere is relaxed and people share snacks after every session."
          },
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "What advice would you give someone shy?"
          },
          {
            "speaker": "Rosa",
            "accent": "en-IE",
            "text": "Arrive ten minutes early so you can chat with one person before the room gets busy."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What surprises new volunteers?",
            "options": [
              "The strict rules",
              "The relaxed atmosphere",
              "The long sessions"
            ],
            "correct": 1,
            "evidence": "the atmosphere is relaxed",
            "typicalError": "Error típico: elegir 'strict rules', que es lo que esperaban antes de llegar."
          },
          {
            "type": "mc",
            "prompt": "What does Rosa advise shy people to do?",
            "options": [
              "Bring snacks",
              "Arrive ten minutes early",
              "Sit near the door"
            ],
            "correct": 1,
            "evidence": "Arrive ten minutes early",
            "typicalError": "Error típico: confundir una costumbre del grupo ('share snacks') con el consejo."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Megafonía ferroviaria",
          "turns": [
            {
              "speaker": "Announcer",
              "accent": "en-GB",
              "text": "The train for Westfield is ten minutes late and will now depart at nine twenty from platform five instead of platform two."
            }
          ],
          "prompt": "Which platform will the train use?",
          "options": [
            "Platform two",
            "Platform five",
            "Platform nine"
          ],
          "correct": 1,
          "evidence": "from platform five instead of platform two.",
          "typicalError": "Error típico: anotar la plataforma habitual ('two') o confundir la hora ('nine') con el andén."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Taquilla",
          "turns": [
            {
              "speaker": "Clerk",
              "accent": "en-US",
              "text": "A single ticket costs six pounds, while a day return is ten pounds. The return is valid on any evening bus."
            }
          ],
          "prompt": "How much is a day return ticket?",
          "options": [
            "Six pounds",
            "Ten pounds",
            "Twelve pounds"
          ],
          "correct": 1,
          "evidence": "a day return is ten pounds.",
          "typicalError": "Error típico: elegir 'six pounds', que es el boleto de solo ida."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: excursión en ferry",
        "turns": [
          {
            "speaker": "Captain",
            "accent": "en-AU",
            "text": "Good morning, passengers. Today's boat trip to Seal Island takes 45 minutes. Hot drinks are available on the upper deck, and life jackets are stored under every seat. Please return to the boat by four o'clock."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "How many minutes does the boat trip take?",
            "expected": [
              "45",
              "forty-five",
              "45 minutes"
            ],
            "evidence": "takes 45 minutes.",
            "typicalError": "Error típico: confundir la duración del viaje con la hora de regreso."
          },
          {
            "type": "gap",
            "prompt": "Where are the life jackets kept?",
            "expected": [
              "under every seat",
              "under the seats",
              "under seats"
            ],
            "evidence": "stored under every seat.",
            "typicalError": "Error típico: escribir 'upper deck', que es donde venden bebidas."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: equipaje perdido",
        "turns": [
          {
            "speaker": "Alex",
            "accent": "en-GB",
            "text": "Excuse me, my blue suitcase didn't arrive on the coach."
          },
          {
            "speaker": "Staff",
            "accent": "en-US",
            "text": "Let's check the tag. Was it put in the back compartment?"
          },
          {
            "speaker": "Alex",
            "accent": "en-GB",
            "text": "No, the driver put it on the left side because it was quite small."
          },
          {
            "speaker": "Staff",
            "accent": "en-US",
            "text": "Ah, here it is! Someone moved it behind the bicycles."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why did the driver put the suitcase on the left side?",
            "options": [
              "It was very heavy",
              "It was quite small",
              "The back was full"
            ],
            "correct": 1,
            "evidence": "because it was quite small.",
            "typicalError": "Error típico: inventar que el compartimento trasero estaba lleno."
          },
          {
            "type": "mc",
            "prompt": "Where was the suitcase found?",
            "options": [
              "In the back compartment",
              "Inside the station",
              "Behind the bicycles"
            ],
            "correct": 2,
            "evidence": "moved it behind the bicycles.",
            "typicalError": "Error típico: responder con el lugar donde se guardó inicialmente."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: conductora de autobús nocturno",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Helen, what do you enjoy about driving the night bus?"
          },
          {
            "speaker": "Helen",
            "accent": "en-CA",
            "text": "The streets are quiet, so I rarely get stuck in traffic, and regular passengers are always polite."
          },
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "How do you stay awake?"
          },
          {
            "speaker": "Helen",
            "accent": "en-CA",
            "text": "I avoid heavy meals before my shift and drink plenty of cold water."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What does Helen like about night driving?",
            "options": [
              "Higher pay",
              "Less traffic",
              "Longer breaks"
            ],
            "correct": 1,
            "evidence": "rarely get stuck in traffic",
            "typicalError": "Error típico: inferir un beneficio salarial que no menciona."
          },
          {
            "type": "mc",
            "prompt": "How does Helen stay alert?",
            "options": [
              "She drinks strong coffee",
              "She eats a big dinner",
              "She avoids heavy meals"
            ],
            "correct": 2,
            "evidence": "I avoid heavy meals before my shift",
            "typicalError": "Error típico: asumir que toma café cuando solo menciona agua fría y comidas ligeras."
          }
        ]
      }
    }
  ],
  "B1": [
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Mensaje de encuentro",
          "turns": [
            {
              "speaker": "Jade",
              "accent": "en-GB",
              "text": "We planned to meet near the station at nine, but I have to finish a report until nine thirty. Let's meet outside the library at ten instead."
            }
          ],
          "prompt": "Where will they meet now?",
          "options": [
            "Near the station",
            "Outside the library",
            "At the office"
          ],
          "correct": 1,
          "evidence": "meet outside the library at ten",
          "typicalError": "Error típico: quedarse con 'station', que formaba parte del plan original cancelado."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Carril bici",
          "turns": [
            {
              "speaker": "Presenter",
              "accent": "en-US",
              "text": "The riverside cycle path will be closed for tree pruning until Wednesday. Cyclists should use the Park Lane route, which adds about five minutes."
            }
          ],
          "prompt": "Why is the riverside path closed?",
          "options": [
            "Roadworks",
            "Tree pruning",
            "A cycle race"
          ],
          "correct": 1,
          "evidence": "closed for tree pruning",
          "typicalError": "Error típico: asumir 'roadworks' por costumbre en avisos de tránsito."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: servicio de bicicletas compartidas",
        "turns": [
          {
            "speaker": "Coordinator",
            "accent": "en-GB",
            "text": "Our town has added 40 electric bikes at twelve stations. You can unlock a bike using the CityRide app or a travel card. The first 30 minutes of each trip are free, provided you dock the bike properly at a station."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "How many electric bikes were added?",
            "expected": [
              "40",
              "forty"
            ],
            "evidence": "added 40 electric bikes",
            "typicalError": "Error típico: confundir el número de bicicletas (40) con las estaciones (12)."
          },
          {
            "type": "gap",
            "prompt": "How many minutes are free per trip?",
            "expected": [
              "30",
              "thirty",
              "30 minutes"
            ],
            "evidence": "The first 30 minutes",
            "typicalError": "Error típico: no distinguir entre cantidad de estaciones y tiempo gratuito."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: mejorar el trayecto escolar",
        "turns": [
          {
            "speaker": "Maya",
            "accent": "en-GB",
            "text": "Too many cars stop right outside the school gate at eight thirty."
          },
          {
            "speaker": "Owen",
            "accent": "en-IE",
            "text": "If we ask parents to drop students two streets away, it will be much safer."
          },
          {
            "speaker": "Zoe",
            "accent": "en-US",
            "text": "Some younger kids carry heavy bags, though. Maybe older students could walk with them from the corner."
          },
          {
            "speaker": "Maya",
            "accent": "en-GB",
            "text": "That solves both problems. Let's propose that walking bus idea to the headteacher."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What concern does Zoe raise?",
            "options": [
              "The weather is too bad",
              "Younger children have heavy bags",
              "Parents will arrive late"
            ],
            "correct": 1,
            "evidence": "Some younger kids carry heavy bags",
            "typicalError": "Error típico: no notar el matiz que introduce Zoe con 'though'."
          },
          {
            "type": "mc",
            "prompt": "What do they agree to propose?",
            "options": [
              "Banning all buses",
              "A supervised walking route from the corner",
              "Changing school start times"
            ],
            "correct": 1,
            "evidence": "walk with them from the corner.",
            "typicalError": "Error típico: elegir la idea inicial de Owen sin la solución combinada."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: planificador urbano",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "Dr Patel, why did your city widen the pavements instead of adding parking spaces?"
          },
          {
            "speaker": "Patel",
            "accent": "en-GB",
            "text": "Shopkeepers feared losing customers, yet foot traffic rose by twenty percent once people felt comfortable walking."
          },
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "What was the hardest part?"
          },
          {
            "speaker": "Patel",
            "accent": "en-GB",
            "text": "Convincing residents to try the new layout for three months before judging it."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What happened after pavements were widened?",
            "options": [
              "Shops lost customers",
              "More people walked past shops",
              "Parking fees doubled"
            ],
            "correct": 1,
            "evidence": "foot traffic rose by twenty percent",
            "typicalError": "Error típico: confundir el miedo inicial de los comerciantes con el resultado real."
          },
          {
            "type": "mc",
            "prompt": "What was most difficult for Dr Patel?",
            "options": [
              "Funding the project",
              "Getting people to test the change patiently",
              "Finding enough builders"
            ],
            "correct": 1,
            "evidence": "Convincing residents to try the new layout for three months",
            "typicalError": "Error típico: inferir problemas presupuestarios que no se mencionan."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Cambio de actividad",
          "turns": [
            {
              "speaker": "Noah",
              "accent": "en-GB",
              "text": "I bought two tickets for the pool, but it's closed for repairs. Luckily, the sports centre has a free skating lesson at half past three."
            }
          ],
          "prompt": "What will the friends do?",
          "options": [
            "Go swimming",
            "Take a skating lesson",
            "Visit a café"
          ],
          "correct": 1,
          "evidence": "has a free skating lesson",
          "typicalError": "Error típico: elegir 'swimming', que es la actividad cancelada por reparaciones."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Reserva natural",
          "turns": [
            {
              "speaker": "Ranger",
              "accent": "en-AU",
              "text": "Please stay on the wooden boardwalks so the wild orchids aren't damaged. Dogs are welcome on the outer trail only."
            }
          ],
          "prompt": "Where are dogs allowed?",
          "options": [
            "On the boardwalks",
            "Near the orchids",
            "On the outer trail"
          ],
          "correct": 2,
          "evidence": "on the outer trail only.",
          "typicalError": "Error típico: confundir dónde deben caminar las personas con dónde pueden ir los perros."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: voluntariado de limpieza costera",
        "turns": [
          {
            "speaker": "Leader",
            "accent": "en-GB",
            "text": "Thanks for joining our beach clean-up. Please collect a pair of thick gloves and a blue bag from the van. Avoid touching any glass bottles with bare hands, and bring everything back to the weighing tent by 12:30."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "What colour bag should volunteers collect?",
            "expected": [
              "blue",
              "a blue bag"
            ],
            "evidence": "a blue bag",
            "typicalError": "Error típico: confundir el adjetivo de los guantes ('thick') con el color de la bolsa."
          },
          {
            "type": "gap",
            "prompt": "By what time should items return to the tent?",
            "expected": [
              "12:30",
              "twelve thirty",
              "half past twelve"
            ],
            "evidence": "by 12:30.",
            "typicalError": "Error típico: escribir una hora aproximada sin precisión."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: excursión de fin de semana",
        "turns": [
          {
            "speaker": "Lucas",
            "accent": "en-US",
            "text": "The mountain trail has amazing views, even though the climb is steep."
          },
          {
            "speaker": "Hannah",
            "accent": "en-GB",
            "text": "My knee hurts after steep climbs. What about kayaking on the lake?"
          },
          {
            "speaker": "Eli",
            "accent": "en-CA",
            "text": "The forecast warns of strong wind on the lake. The forest loop is flat and sheltered."
          },
          {
            "speaker": "Hannah",
            "accent": "en-GB",
            "text": "A flat forest walk sounds perfect for all of us."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why do they reject kayaking?",
            "options": [
              "It costs too much",
              "Strong wind is forecast",
              "The lake is closed"
            ],
            "correct": 1,
            "evidence": "strong wind on the lake.",
            "typicalError": "Error típico: atribuir a Hannah el rechazo del lago cuando fue Eli por el viento."
          },
          {
            "type": "mc",
            "prompt": "Why is the forest loop chosen?",
            "options": [
              "It has mountain views",
              "It is flat and sheltered",
              "It is shorter than the lake"
            ],
            "correct": 1,
            "evidence": "The forest loop is flat and sheltered.",
            "typicalError": "Error típico: mezclar características de la ruta de montaña con el bosque."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: observadora de aves",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Priya, what equipment does a beginner actually need for birdwatching?"
          },
          {
            "speaker": "Priya",
            "accent": "en-IN",
            "text": "People rush to buy expensive cameras, yet a basic pair of binoculars and a pocket field guide are plenty."
          },
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "When is the best time to start?"
          },
          {
            "speaker": "Priya",
            "accent": "en-IN",
            "text": "Just after dawn, because birds sing actively before traffic noise builds up."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What does Priya recommend for beginners?",
            "options": [
              "An expensive camera",
              "Basic binoculars and a guide",
              "A recording microphone"
            ],
            "correct": 1,
            "evidence": "a basic pair of binoculars and a pocket field guide",
            "typicalError": "Error típico: elegir la cámara cara que Priya menciona como error común."
          },
          {
            "type": "mc",
            "prompt": "Why does she suggest going out after dawn?",
            "options": [
              "The light is softer",
              "Birds are active and traffic is quiet",
              "Parks are free early"
            ],
            "correct": 1,
            "evidence": "birds sing actively before traffic noise builds up.",
            "typicalError": "Error típico: suponer motivos fotográficos ('light') que no menciona."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Ensayo del concierto",
          "turns": [
            {
              "speaker": "Musician",
              "accent": "en-GB",
              "text": "We thought the concert was on Saturday, but the hall is booked. We're playing on Sunday afternoon instead, and visitors should bring a chair."
            }
          ],
          "prompt": "What changed about the concert?",
          "options": [
            "The ticket price",
            "The day it takes place",
            "The band members"
          ],
          "correct": 1,
          "evidence": "playing on Sunday afternoon instead",
          "typicalError": "Error típico: elegir 'Saturday', que era la fecha anterior."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Taller de cerámica",
          "turns": [
            {
              "speaker": "Tutor",
              "accent": "en-US",
              "text": "Your clay bowls need a full week to dry before we fire them. Come back next Tuesday to paint them."
            }
          ],
          "prompt": "When can students paint their bowls?",
          "options": [
            "Immediately",
            "The next day",
            "Next Tuesday"
          ],
          "correct": 2,
          "evidence": "next Tuesday to paint them.",
          "typicalError": "Error típico: pasar por alto el tiempo de secado de una semana."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: feria de artesanía",
        "turns": [
          {
            "speaker": "Organiser",
            "accent": "en-IE",
            "text": "The neighbourhood craft fair opens at ten in the community hall. Entry costs 3 pounds, and children under twelve enter free. All money from the cake stall will buy new art supplies for the youth centre."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "How much does adult entry cost?",
            "expected": [
              "3",
              "three",
              "3 pounds",
              "three pounds",
              "£3"
            ],
            "evidence": "costs 3 pounds",
            "typicalError": "Error típico: confundir el precio de entrada (3) con la edad límite (12)."
          },
          {
            "type": "gap",
            "prompt": "What will the cake stall money buy?",
            "expected": [
              "art supplies",
              "new art supplies"
            ],
            "evidence": "buy new art supplies",
            "typicalError": "Error típico: escribir 'cakes' o 'youth centre' sin especificar los materiales."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: mural comunitario",
        "turns": [
          {
            "speaker": "Toby",
            "accent": "en-GB",
            "text": "Should our mural show historical buildings from the town?"
          },
          {
            "speaker": "Elena",
            "accent": "en-US",
            "text": "Buildings look static. Showing local people working and playing music feels livelier."
          },
          {
            "speaker": "Sam",
            "accent": "en-AU",
            "text": "We could paint musicians in front of the old market arch so both ideas fit."
          },
          {
            "speaker": "Elena",
            "accent": "en-US",
            "text": "That's a clever compromise!"
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why does Elena hesitate about historical buildings?",
            "options": [
              "They are hard to paint",
              "They look static",
              "Nobody remembers them"
            ],
            "correct": 1,
            "evidence": "Buildings look static.",
            "typicalError": "Error típico: inventar dificultad técnica cuando el argumento es visual/expresivo."
          },
          {
            "type": "mc",
            "prompt": "How do they combine their ideas?",
            "options": [
              "Painting two separate walls",
              "Adding musicians in front of the market arch",
              "Leaving the arch out"
            ],
            "correct": 1,
            "evidence": "paint musicians in front of the old market arch",
            "typicalError": "Error típico: pensar que descartan por completo los edificios."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: carpintero comunitario",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Arthur, why did you open a shared wood workshop?"
          },
          {
            "speaker": "Arthur",
            "accent": "en-GB",
            "text": "Most people only need a drill twice a year, so sharing tools saves space and builds friendships."
          },
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "What is your golden rule?"
          },
          {
            "speaker": "Arthur",
            "accent": "en-GB",
            "text": "Never rush a cut; measuring twice prevents wasting good timber."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why did Arthur create a shared workshop?",
            "options": [
              "To sell expensive timber",
              "Because people rarely use tools alone",
              "To train professional builders"
            ],
            "correct": 1,
            "evidence": "only need a drill twice a year",
            "typicalError": "Error típico: asumir un objetivo comercial en vez de ahorro y comunidad."
          },
          {
            "type": "mc",
            "prompt": "What is Arthur's golden rule?",
            "options": [
              "Clean up immediately",
              "Measure carefully before cutting",
              "Work in pairs"
            ],
            "correct": 1,
            "evidence": "measuring twice prevents wasting good timber.",
            "typicalError": "Error típico: elegir una regla plausible ('clean up') que no dijo."
          }
        ]
      }
    }
  ],
  "B2": [
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Biblioteca de herramientas",
          "turns": [
            {
              "speaker": "Manager",
              "accent": "en-GB",
              "text": "I assumed people would complain about returning tools on time, yet most drop-offs went smoothly. What stopped them borrowing again was not seeing online when an item would be free."
            }
          ],
          "prompt": "What was the biggest barrier to borrowing again?",
          "options": [
            "Late return fines",
            "Unclear online availability",
            "Damaged tools"
          ],
          "correct": 1,
          "evidence": "not seeing online when an item would be free.",
          "typicalError": "Error típico: marcar 'return', mencionado como suposición falsa del gestor."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Café de reparaciones",
          "turns": [
            {
              "speaker": "Volunteer",
              "accent": "en-US",
              "text": "Visitors often expect us to fix their appliances while they wait elsewhere. Actually, the point is sitting together so they learn to diagnose simple faults themselves."
            }
          ],
          "prompt": "What is the main aim of the repair café?",
          "options": [
            "Fast drop-off repairs",
            "Teaching visitors basic diagnostics",
            "Selling spare parts"
          ],
          "correct": 1,
          "evidence": "so they learn to diagnose simple faults themselves.",
          "typicalError": "Error típico: confundir la expectativa errónea de los visitantes con el propósito real."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: economía circular local",
        "turns": [
          {
            "speaker": "Speaker",
            "accent": "en-CA",
            "text": "Since our tool library launched in March, 640 items have been lent across the city. The most requested object is a carpet cleaner, booked almost every weekend. To keep maintenance affordable, volunteers inspect electrical cables every Monday morning."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "How many items have been lent since March?",
            "expected": [
              "640",
              "six hundred forty",
              "six hundred and forty"
            ],
            "evidence": "640 items have been lent",
            "typicalError": "Error típico: no captar números de tres cifras en inglés hablado."
          },
          {
            "type": "gap",
            "prompt": "Which day do volunteers inspect electrical cables?",
            "expected": [
              "Monday",
              "Monday morning",
              "every Monday"
            ],
            "evidence": "every Monday morning.",
            "typicalError": "Error típico: confundir el mes de lanzamiento ('March') con el día de revisión."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: ampliar el catálogo",
        "turns": [
          {
            "speaker": "Kira",
            "accent": "en-GB",
            "text": "We have spare budget for ten new items. Should we buy camping tents?"
          },
          {
            "speaker": "Ben",
            "accent": "en-AU",
            "text": "Tents take ages to dry and check for tears between loans. Sewing machines or pressure washers are far easier to turn around."
          },
          {
            "speaker": "Nadia",
            "accent": "en-US",
            "text": "Sewing machines also attract people who never borrow power tools, which widens our membership."
          },
          {
            "speaker": "Kira",
            "accent": "en-GB",
            "text": "Good point. Let's order six sewing machines and four pressure washers."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why does Ben argue against camping tents?",
            "options": [
              "They are rarely requested",
              "They take too long to dry and inspect",
              "They are too expensive"
            ],
            "correct": 1,
            "evidence": "Tents take ages to dry and check for tears",
            "typicalError": "Error típico: asumir un problema de costo en lugar de mantenimiento."
          },
          {
            "type": "mc",
            "prompt": "What advantage of sewing machines does Nadia highlight?",
            "options": [
              "They never break",
              "They attract a new group of borrowers",
              "They are easy to store"
            ],
            "correct": 1,
            "evidence": "attract people who never borrow power tools",
            "typicalError": "Error típico: confundir el argumento de Ben (mantenimiento) con el de Nadia (público nuevo)."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: fundadora del proyecto",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Sonia, how did you persuade local shops not to see your library as a rival?"
          },
          {
            "speaker": "Sonia",
            "accent": "en-IE",
            "text": "We showed them that borrowers who test a sewing machine for a weekend often end up buying fabric, thread and needles from nearby retailers."
          },
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "What surprised you in year one?"
          },
          {
            "speaker": "Sonia",
            "accent": "en-IE",
            "text": "How much advice borrowers traded at the counter—social connection mattered as much as saving money."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "How do local shops benefit from the library?",
            "options": [
              "The library buys stock from them",
              "Borrowers buy related supplies nearby",
              "Shops advertise inside the library"
            ],
            "correct": 1,
            "evidence": "end up buying fabric, thread and needles from nearby retailers.",
            "typicalError": "Error típico: creer que la biblioteca misma financia a las tiendas."
          },
          {
            "type": "mc",
            "prompt": "What surprised Sonia during the first year?",
            "options": [
              "Low repair costs",
              "Borrowers exchanging advice and connecting",
              "High demand for gardening tools"
            ],
            "correct": 1,
            "evidence": "social connection mattered as much as saving money.",
            "typicalError": "Error típico: centrarse solo en el ahorro económico."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Medir el impacto del huerto",
          "turns": [
            {
              "speaker": "Coordinator",
              "accent": "en-GB",
              "text": "We expected longer opening hours to help most, yet the real turning point was installing tool lockers so people didn't have to carry spades on the bus."
            }
          ],
          "prompt": "What improved attendance most?",
          "options": [
            "Longer opening hours",
            "On-site tool storage",
            "Free bus passes"
          ],
          "correct": 1,
          "evidence": "installing tool lockers",
          "typicalError": "Error típico: marcar 'longer opening hours', que era la hipótesis inicial."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Riego comunitario",
          "turns": [
            {
              "speaker": "Gardener",
              "accent": "en-US",
              "text": "Collecting rainwater from the shed roof cut our summer water bill in half, though we still had to limit hose use during the August heatwave."
            }
          ],
          "prompt": "What reduced the water bill?",
          "options": [
            "Banning hoses all year",
            "Collecting rainwater",
            "Planting fewer flowers"
          ],
          "correct": 1,
          "evidence": "Collecting rainwater from the shed roof",
          "typicalError": "Error típico: confundir la restricción temporal de agosto con la solución principal."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: huertos escolares",
        "turns": [
          {
            "speaker": "Teacher",
            "accent": "en-GB",
            "text": "Our school garden now supplies herbs and salad leaves for the canteen twice a week. Each class looks after one raised bed and records growth in a shared logbook. Next term we plan to build a small greenhouse from recycled bottles."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "How often does the garden supply the canteen?",
            "expected": [
              "twice a week",
              "2 times a week"
            ],
            "evidence": "twice a week.",
            "typicalError": "Error típico: escribir 'every day' por suposición."
          },
          {
            "type": "gap",
            "prompt": "What material will they use for the greenhouse?",
            "expected": [
              "recycled bottles",
              "bottles"
            ],
            "evidence": "from recycled bottles.",
            "typicalError": "Error típico: escribir 'wood' o 'glass' sin escuchar el detalle final."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: asignar la subvención",
        "turns": [
          {
            "speaker": "Gina",
            "accent": "en-GB",
            "text": "We have one grant left: should it fund a shaded seating corner or a new compost bay?"
          },
          {
            "speaker": "Omar",
            "accent": "en-US",
            "text": "Older volunteers struggle without shade in July, so seating would help them stay longer."
          },
          {
            "speaker": "Tess",
            "accent": "en-AU",
            "text": "True, and our current compost bins still work fine if we turn them regularly."
          },
          {
            "speaker": "Gina",
            "accent": "en-GB",
            "text": "Agreed. Shaded seating gives us the biggest immediate benefit."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Who would benefit especially from shaded seating?",
            "options": [
              "Schoolchildren",
              "Older volunteers",
              "Delivery drivers"
            ],
            "correct": 1,
            "evidence": "Older volunteers struggle without shade",
            "typicalError": "Error típico: generalizar a todos los visitantes cuando Omar menciona un grupo concreto."
          },
          {
            "type": "mc",
            "prompt": "Why is the compost bay postponed?",
            "options": [
              "It smells too strong",
              "The existing bins still work",
              "There is no space"
            ],
            "correct": 1,
            "evidence": "our current compost bins still work fine",
            "typicalError": "Error típico: asumir falta de espacio."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: arquitecta paisajista",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "Marta, why do some urban pocket parks end up empty?"
          },
          {
            "speaker": "Marta",
            "accent": "en-GB",
            "text": "Designers sometimes treat them like ornaments with neat grass and nowhere comfortable to sit, instead of flexible spaces where neighbours can gather."
          },
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "What makes a small park succeed?"
          },
          {
            "speaker": "Marta",
            "accent": "en-GB",
            "text": "Movable chairs and clear sightlines so people feel both welcome and safe."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "According to Marta, why do some small parks fail?",
            "options": [
              "They lack rare plants",
              "They feel decorative rather than usable",
              "They are too noisy"
            ],
            "correct": 1,
            "evidence": "treat them like ornaments",
            "typicalError": "Error típico: asociar fracaso con mantenimiento o ruido en vez de diseño rígido."
          },
          {
            "type": "mc",
            "prompt": "What helps visitors feel welcome and safe?",
            "options": [
              "Tall fences",
              "Movable chairs and clear sightlines",
              "Security cameras"
            ],
            "correct": 1,
            "evidence": "Movable chairs and clear sightlines",
            "typicalError": "Error típico: elegir medidas de vigilancia que no se mencionan."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Reducir interrupciones",
          "turns": [
            {
              "speaker": "Analyst",
              "accent": "en-GB",
              "text": "I don't mind background noise if I can predict it. Starting to give two minutes' notice before a call solved more than buying acoustic screens ever would have."
            }
          ],
          "prompt": "What helped the speaker most?",
          "options": [
            "Buying acoustic screens",
            "Advance notice before calls",
            "Banning calls altogether"
          ],
          "correct": 1,
          "evidence": "give two minutes' notice before a call",
          "typicalError": "Error típico: marcar 'acoustic screens', mencionado precisamente como medida ineficaz."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Horario sin reuniones",
          "turns": [
            {
              "speaker": "Lead",
              "accent": "en-CA",
              "text": "Blocking Wednesday mornings as meeting-free sounded rigid at first, yet staff finished deep tasks faster and stopped working late on Thursdays."
            }
          ],
          "prompt": "What unexpected result did meeting-free mornings have?",
          "options": [
            "More emails were sent",
            "Fewer people worked late on Thursdays",
            "Wednesdays became stressful"
          ],
          "correct": 1,
          "evidence": "stopped working late on Thursdays.",
          "typicalError": "Error típico: quedarse con la impresión inicial ('rigid at first')."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: rediseño de biblioteca",
        "turns": [
          {
            "speaker": "Director",
            "accent": "en-GB",
            "text": "Our study floor is now divided into three zones: silent desks by the north windows, collaborative booths in the centre, and a phone area near the stairs. Power sockets were added to 80 percent of seats after student feedback."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "Where is the phone area located?",
            "expected": [
              "near the stairs",
              "by the stairs",
              "stairs"
            ],
            "evidence": "near the stairs.",
            "typicalError": "Error típico: confundir la ubicación con 'north windows' (zona silenciosa)."
          },
          {
            "type": "gap",
            "prompt": "What percentage of seats now have power sockets?",
            "expected": [
              "80",
              "80%",
              "80 percent",
              "eighty",
              "eighty percent"
            ],
            "evidence": "80 percent of seats",
            "typicalError": "Error típico: no distinguir porcentajes de zonas."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: normas de oficina abierta",
        "turns": [
          {
            "speaker": "Phil",
            "accent": "en-GB",
            "text": "Using headphones works, except people tap your shoulder when they can't tell if you're free."
          },
          {
            "speaker": "Cara",
            "accent": "en-US",
            "text": "What if we put small green or red desk cards to show when we're open to questions?"
          },
          {
            "speaker": "Jon",
            "accent": "en-IE",
            "text": "Simple and cheap—no need for a complex calendar app."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What problem remains even with headphones?",
            "options": [
              "They hurt people's ears",
              "Colleagues still interrupt with taps",
              "Batteries run out"
            ],
            "correct": 1,
            "evidence": "people tap your shoulder",
            "typicalError": "Error típico: inventar un problema técnico con los auriculares."
          },
          {
            "type": "mc",
            "prompt": "Why does Jon like Cara's desk-card idea?",
            "options": [
              "It looks colourful",
              "It avoids complex software",
              "It tracks working hours"
            ],
            "correct": 1,
            "evidence": "no need for a complex calendar app.",
            "typicalError": "Error típico: no captar el contraste entre tarjetas simples y una app compleja."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: investigadora en acústica",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Dr Lin, is total silence always best for productivity?"
          },
          {
            "speaker": "Lin",
            "accent": "en-AU",
            "text": "Not necessarily. Complete silence makes every cough or keyboard click distracting, whereas steady, low-level hum can actually mask sudden sounds."
          },
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "What about music?"
          },
          {
            "speaker": "Lin",
            "accent": "en-AU",
            "text": "Instrumental tracks help routine work, though lyrics often compete with reading comprehension."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why can total silence be distracting?",
            "options": [
              "People feel sleepy",
              "Small sudden sounds stand out",
              "Air conditioning gets louder"
            ],
            "correct": 1,
            "evidence": "makes every cough or keyboard click distracting",
            "typicalError": "Error típico: asumir somnolencia en vez de sensibilidad a ruidos puntuales."
          },
          {
            "type": "mc",
            "prompt": "When does Dr Lin warn against music with lyrics?",
            "options": [
              "During routine data entry",
              "During reading comprehension tasks",
              "During team meetings"
            ],
            "correct": 1,
            "evidence": "lyrics often compete with reading comprehension.",
            "typicalError": "Error típico: pensar que descarta toda la música sin distinguir el tipo de tarea."
          }
        ]
      }
    }
  ],
  "C1": [
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Métricas engañosas",
          "turns": [
            {
              "speaker": "Researcher",
              "accent": "en-GB",
              "text": "Counting only complaints made the new portal look troubled, until we realised users could finally submit issues in seconds instead of giving up half-way."
            }
          ],
          "prompt": "Why did complaint numbers rise after the update?",
          "options": [
            "The portal broke frequently",
            "Reporting became much easier",
            "Staff stopped replying"
          ],
          "correct": 1,
          "evidence": "users could finally submit issues in seconds",
          "typicalError": "Error típico: interpretar un aumento de reportes como empeoramiento del servicio."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Política de devoluciones",
          "turns": [
            {
              "speaker": "Analyst",
              "accent": "en-US",
              "text": "Tightening return deadlines cut minor claims slightly, yet it eroded trust among repeat buyers who account for most long-term revenue."
            }
          ],
          "prompt": "What was the unintended cost of stricter return deadlines?",
          "options": [
            "Higher shipping fees",
            "Lost trust among loyal customers",
            "Slower warehouse sorting"
          ],
          "correct": 1,
          "evidence": "eroded trust among repeat buyers",
          "typicalError": "Error típico: centrarse en el ahorro a corto plazo e ignorar el efecto en compradores habituales."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: evaluación de transporte",
        "turns": [
          {
            "speaker": "Planner",
            "accent": "en-GB",
            "text": "For decades, planners judged road upgrades by average vehicle speed. However, once we measured door-to-door journey reliability, buses with dedicated lanes outperformed wider motorways. Our pilot corridor cut late arrivals by 34 percent and lowered fuel consumption across the fleet."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "Which factor replaced average vehicle speed in the evaluation?",
            "expected": [
              "journey reliability",
              "door-to-door journey reliability",
              "reliability"
            ],
            "evidence": "door-to-door journey reliability",
            "typicalError": "Error típico: escribir 'speed' (el criterio antiguo) en lugar de 'reliability'."
          },
          {
            "type": "gap",
            "prompt": "By what percentage did late arrivals fall?",
            "expected": [
              "34",
              "34%",
              "34 percent",
              "thirty-four"
            ],
            "evidence": "by 34 percent",
            "typicalError": "Error típico: confundir el porcentaje con otro indicador."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: indicadores en educación",
        "turns": [
          {
            "speaker": "Clara",
            "accent": "en-GB",
            "text": "Standardised scores give us quick comparisons across districts."
          },
          {
            "speaker": "Dev",
            "accent": "en-IN",
            "text": "Quick, yes, but teachers narrow the syllabus whenever a single score decides funding."
          },
          {
            "speaker": "Paula",
            "accent": "en-US",
            "text": "Pairing test data with portfolio reviews takes longer, yet it keeps creative subjects intact."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What risk does Dev associate with single-score funding?",
            "options": [
              "Administrative delays",
              "Narrowing what is taught",
              "Lower attendance"
            ],
            "correct": 1,
            "evidence": "teachers narrow the syllabus",
            "typicalError": "Error típico: confundir el argumento de tiempo (Paula) con el de Dev (currículo)."
          },
          {
            "type": "mc",
            "prompt": "What solution does Paula favour?",
            "options": [
              "Removing all tests",
              "Combining test data with portfolios",
              "Reducing district comparisons"
            ],
            "correct": 1,
            "evidence": "Pairing test data with portfolio reviews",
            "typicalError": "Error típico: extremar su postura hacia la eliminación total de exámenes."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: economista conductual",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "Professor Vance, why do teams cling to metrics they know are flawed?"
          },
          {
            "speaker": "Vance",
            "accent": "en-GB",
            "text": "Because an imperfect number feels defensible in a meeting, whereas qualitative judgement requires taking personal responsibility."
          },
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "How can organisations break that habit?"
          },
          {
            "speaker": "Vance",
            "accent": "en-GB",
            "text": "By reviewing every metric annually and retiring any indicator whose original purpose has faded."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why do teams keep flawed metrics?",
            "options": [
              "They are cheap to collect",
              "Numbers feel safer to defend than judgement",
              "Software cannot be updated"
            ],
            "correct": 1,
            "evidence": "an imperfect number feels defensible",
            "typicalError": "Error típico: atribuirlo a limitaciones técnicas en lugar de responsabilidad profesional."
          },
          {
            "type": "mc",
            "prompt": "What does Vance recommend doing every year?",
            "options": [
              "Auditing and retiring outdated indicators",
              "Doubling sample sizes",
              "Hiding raw figures from managers"
            ],
            "correct": 0,
            "evidence": "retiring any indicator whose original purpose has faded.",
            "typicalError": "Error típico: proponer recolectar más datos en vez de depurar métricas."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Diseño modular",
          "turns": [
            {
              "speaker": "Engineer",
              "accent": "en-GB",
              "text": "Gluing batteries saves two millimetres of thickness, yet turns a five-minute swap into an expensive disposal problem."
            }
          ],
          "prompt": "What trade-off does the engineer criticise?",
          "options": [
            "Speed versus safety",
            "Thinness versus repairability",
            "Weight versus battery life"
          ],
          "correct": 1,
          "evidence": "saves two millimetres of thickness, yet turns a five-minute swap into an expensive disposal problem.",
          "typicalError": "Error típico: no traducir 'two millimetres of thickness' a la prioridad de delgadez."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Garantía extendida",
          "turns": [
            {
              "speaker": "Lawyer",
              "accent": "en-CA",
              "text": "Providing spare parts for seven years sounds burdensome to manufacturers, until they discover that durable brands command higher resale loyalty."
            }
          ],
          "prompt": "What benefit of spare-part rules does the lawyer note?",
          "options": [
            "Lower factory wages",
            "Stronger brand loyalty and resale value",
            "Simpler packaging"
          ],
          "correct": 1,
          "evidence": "durable brands command higher resale loyalty.",
          "typicalError": "Error típico: quedarse con 'burdensome' (la objeción inicial)."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: derecho a reparar",
        "turns": [
          {
            "speaker": "Speaker",
            "accent": "en-GB",
            "text": "When a municipal school switched to modular laptops, annual replacement costs dropped by 28 percent. Technicians replaced cracked screens and worn keyboards in under twenty minutes using standard screws rather than proprietary tools."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "By what percentage did replacement costs drop?",
            "expected": [
              "28",
              "28%",
              "28 percent",
              "twenty-eight"
            ],
            "evidence": "by 28 percent.",
            "typicalError": "Error típico: confundir el porcentaje (28 %) con el tiempo de reparación (20 min)."
          },
          {
            "type": "gap",
            "prompt": "What type of screws made repairs faster?",
            "expected": [
              "standard",
              "standard screws"
            ],
            "evidence": "using standard screws",
            "typicalError": "Error típico: escribir 'proprietary' (que es justamente lo que evitaron)."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: etiquetado de reparabilidad",
        "turns": [
          {
            "speaker": "Hugo",
            "accent": "en-GB",
            "text": "Consumers rarely read long technical manuals before buying."
          },
          {
            "speaker": "Mei",
            "accent": "en-US",
            "text": "That's why a simple colour-coded score on the box works—people grasp it in three seconds."
          },
          {
            "speaker": "Tariq",
            "accent": "en-AU",
            "text": "As long as independent labs verify the score, rather than letting brands grade themselves."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why does Mei support a colour-coded score?",
            "options": [
              "It looks attractive online",
              "Shoppers understand it immediately",
              "It replaces manuals completely"
            ],
            "correct": 1,
            "evidence": "people grasp it in three seconds.",
            "typicalError": "Error típico: exagerar su función como reemplazo total de manuales."
          },
          {
            "type": "mc",
            "prompt": "What condition does Tariq insist on?",
            "options": [
              "Lower prices on spare parts",
              "Independent verification of scores",
              "Mandatory recycling bins"
            ],
            "correct": 1,
            "evidence": "independent labs verify the score",
            "typicalError": "Error típico: pasar por alto la crítica a la autoevaluación de las marcas."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: diseñadora industrial",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Elena, what changes when a designer knows an object will be opened later?"
          },
          {
            "speaker": "Elena",
            "accent": "en-IE",
            "text": "You stop hiding fasteners behind fragile clips and start labelling internal parts clearly so any technician can orient themselves."
          },
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Does that limit aesthetics?"
          },
          {
            "speaker": "Elena",
            "accent": "en-IE",
            "text": "Quite the opposite—honest construction often ages far more gracefully than sealed plastic."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "How does repair-focused design affect internal layout?",
            "options": [
              "Parts are glued tightly",
              "Fasteners stay accessible and parts are labelled",
              "Cases become much heavier"
            ],
            "correct": 1,
            "evidence": "labelling internal parts clearly",
            "typicalError": "Error típico: asociar diseño reparable con mayor peso no mencionado."
          },
          {
            "type": "mc",
            "prompt": "How does Elena view the aesthetic impact?",
            "options": [
              "It ruins sleek shapes",
              "Honest construction ages better",
              "Only industrial tools suit it"
            ],
            "correct": 1,
            "evidence": "honest construction often ages far more gracefully",
            "typicalError": "Error típico: asumir que reconoce una pérdida estética."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Fricción y hábitos",
          "turns": [
            {
              "speaker": "Psychologist",
              "accent": "en-GB",
              "text": "Motivational posters fade into the wallpaper within days; shifting where the fruit bowl sits changes behaviour without a single lecture."
            }
          ],
          "prompt": "What does the psychologist say works best?",
          "options": [
            "Weekly lectures",
            "Changing the physical environment",
            "Larger posters"
          ],
          "correct": 1,
          "evidence": "shifting where the fruit bowl sits changes behaviour",
          "typicalError": "Error típico: elegir mensajes visuales ('posters') que critica como ineficaces."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Meta realista",
          "turns": [
            {
              "speaker": "Coach",
              "accent": "en-US",
              "text": "Ambitious January targets collapse when one missed day feels like total failure. Building a tiny floor—say, ten minutes—keeps the streak alive."
            }
          ],
          "prompt": "Why does the coach recommend a tiny minimum target?",
          "options": [
            "To finish faster",
            "To prevent one slip from ending the habit",
            "To impress friends"
          ],
          "correct": 1,
          "evidence": "keeps the streak alive.",
          "typicalError": "Error típico: interpretar la meta mínima como pereza en vez de continuidad."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: estudio sobre lectura nocturna",
        "turns": [
          {
            "speaker": "Lecturer",
            "accent": "en-AU",
            "text": "In our six-week trial, participants placed their phones on a hallway shelf at nine thirty each evening. Average sleep onset improved by 19 minutes, and nearly three quarters reported reading more printed pages before bed."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "Where did participants leave their phones?",
            "expected": [
              "hallway shelf",
              "a hallway shelf",
              "the hallway",
              "hallway"
            ],
            "evidence": "on a hallway shelf",
            "typicalError": "Error típico: escribir 'bedroom' por hábito cuando el estudio los sacaba al pasillo."
          },
          {
            "type": "gap",
            "prompt": "By how many minutes did sleep onset improve?",
            "expected": [
              "19",
              "19 minutes",
              "nineteen"
            ],
            "evidence": "improved by 19 minutes",
            "typicalError": "Error típico: confundir semanas (6) con minutos (19)."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: reducir envases descartables",
        "turns": [
          {
            "speaker": "Nora",
            "accent": "en-GB",
            "text": "Charging five pence for paper cups barely changed behaviour."
          },
          {
            "speaker": "Liam",
            "accent": "en-IE",
            "text": "Offering a fifty-pence discount for reusable mugs worked much better at our campus café."
          },
          {
            "speaker": "Sasha",
            "accent": "en-US",
            "text": "True, though providing clean borrow-a-cup stations helped students who forgot theirs."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What worked better than a tiny cup charge?",
            "options": [
              "Banning coffee",
              "A meaningful discount for reusable mugs",
              "Free paper lids"
            ],
            "correct": 1,
            "evidence": "a fifty-pence discount for reusable mugs worked much better",
            "typicalError": "Error típico: confundir el cargo pequeño ineficaz con el descuento."
          },
          {
            "type": "mc",
            "prompt": "Who did the borrow-a-cup stations help?",
            "options": [
              "Café staff",
              "Students who forgot their mug",
              "Visiting parents"
            ],
            "correct": 1,
            "evidence": "students who forgot theirs.",
            "typicalError": "Error típico: no identificar a qué grupo específico ayudó la medida."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: autora sobre atención",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "Dr Kim, why do productivity apps sometimes make distraction worse?"
          },
          {
            "speaker": "Kim",
            "accent": "en-CA",
            "text": "Configuring dashboards gives the illusion of progress while postponing the uncomfortable task itself."
          },
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "What is your alternative?"
          },
          {
            "speaker": "Kim",
            "accent": "en-CA",
            "text": "A plain paper index card listing just three priorities before opening a browser."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What trap do productivity apps create?",
            "options": [
              "They crash too often",
              "Setting them up feels like work while delaying real tasks",
              "They cost too much"
            ],
            "correct": 1,
            "evidence": "gives the illusion of progress while postponing the uncomfortable task",
            "typicalError": "Error típico: buscar fallos de software en lugar de procrastinación disfrazada."
          },
          {
            "type": "mc",
            "prompt": "What does Dr Kim use instead?",
            "options": [
              "A paper card with three priorities",
              "A strict browser blocker",
              "Two separate monitors"
            ],
            "correct": 0,
            "evidence": "A plain paper index card listing just three priorities",
            "typicalError": "Error típico: elegir una herramienta digital cuando propone papel."
          }
        ]
      }
    }
  ],
  "C2": [
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Periodismo reposado",
          "turns": [
            {
              "speaker": "Editor",
              "accent": "en-GB",
              "text": "Speed rewards repeating the loudest rumour first; slow reporting earns authority by verifying what happened after the cameras packed up."
            }
          ],
          "prompt": "How does slow reporting earn authority?",
          "options": [
            "By publishing breaking rumours",
            "By following up after initial attention fades",
            "By quoting anonymous posts"
          ],
          "correct": 1,
          "evidence": "verifying what happened after the cameras packed up.",
          "typicalError": "Error típico: confundir 'loudest rumour' (crítica) con la propuesta editorial."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Archivo público",
          "turns": [
            {
              "speaker": "Archivist",
              "accent": "en-IE",
              "text": "Digitising newspapers looks straightforward until fragile ink bleeds through pages and optical readers turn dates into plausible nonsense."
            }
          ],
          "prompt": "What caveat does the archivist highlight?",
          "options": [
            "Lack of public interest",
            "OCR errors on fragile paper",
            "Copyright fees"
          ],
          "correct": 1,
          "evidence": "optical readers turn dates into plausible nonsense.",
          "typicalError": "Error típico: subestimar el problema técnico detrás de 'straightforward'."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: redacción trimestral",
        "turns": [
          {
            "speaker": "Publisher",
            "accent": "en-GB",
            "text": "Our quarterly print journal relies on 14,000 paying subscribers rather than click-driven advertising. Each feature undergoes a three-stage fact check before layout, allowing reporters to spend up to six weeks on a single regional investigation."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "How many paying subscribers support the journal?",
            "expected": [
              "14000",
              "14,000",
              "fourteen thousand"
            ],
            "evidence": "14,000 paying subscribers",
            "typicalError": "Error típico: confundir miles con cientos o con las semanas de investigación."
          },
          {
            "type": "gap",
            "prompt": "How many stages are in the fact-checking process?",
            "expected": [
              "3",
              "three",
              "three-stage"
            ],
            "evidence": "a three-stage fact check",
            "typicalError": "Error típico: escribir 'six' (semanas) en vez de 'three' (etapas)."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: notas de corrección",
        "turns": [
          {
            "speaker": "Arthur",
            "accent": "en-GB",
            "text": "Quietly editing an online article without a note makes readers distrustful if they notice."
          },
          {
            "speaker": "Bea",
            "accent": "en-US",
            "text": "An explicit correction box at the top shows accountability, even if it stings our pride."
          },
          {
            "speaker": "Neil",
            "accent": "en-AU",
            "text": "Just keep the phrasing factual—explaining what changed, rather than writing an essay of excuses."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why does Arthur oppose silent edits?",
            "options": [
              "They break search links",
              "They undermine reader trust",
              "They slow down servers"
            ],
            "correct": 1,
            "evidence": "makes readers distrustful",
            "typicalError": "Error típico: atribuir el rechazo a razones técnicas."
          },
          {
            "type": "mc",
            "prompt": "What tone does Neil recommend for correction notes?",
            "options": [
              "Apologetic and detailed",
              "Concise and factual",
              "Humorous"
            ],
            "correct": 1,
            "evidence": "keep the phrasing factual",
            "typicalError": "Error típico: elegir 'apologetic' cuando advierte contra excusas largas."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: corresponsal veterana",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Miriam, what separates a memorable profile from mere flattery?"
          },
          {
            "speaker": "Miriam",
            "accent": "en-GB",
            "text": "Listening for the small contradiction between what someone claims to value and how they actually spend an ordinary Tuesday."
          },
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "And when an interviewee objects to a quote?"
          },
          {
            "speaker": "Miriam",
            "accent": "en-GB",
            "text": "If the recording is exact and the context fair, standing firm protects every future reader."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What reveals character most clearly in Miriam's profiles?",
            "options": [
              "Dramatic crises",
              "Gaps between stated values and daily habits",
              "Childhood anecdotes"
            ],
            "correct": 1,
            "evidence": "contradiction between what someone claims to value and how they actually spend an ordinary Tuesday.",
            "typicalError": "Error típico: buscar hechos espectaculares cuando valora lo cotidiano."
          },
          {
            "type": "mc",
            "prompt": "Why does she refuse to alter accurate quotes?",
            "options": [
              "To save editing time",
              "To protect readers' trust",
              "Because legal teams forbid it"
            ],
            "correct": 1,
            "evidence": "protects every future reader.",
            "typicalError": "Error típico: suponer una norma legal en lugar de ética periodística."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Pronósticos complejos",
          "turns": [
            {
              "speaker": "Statistician",
              "accent": "en-GB",
              "text": "Saying a storm has a thirty percent chance isn't hedging; it's an honest summary of uncertainty that binary forecasts conceal."
            }
          ],
          "prompt": "What does the statistician defend?",
          "options": [
            "Binary yes-or-no forecasts",
            "Probabilistic expressions of uncertainty",
            "Ignoring rare storms"
          ],
          "correct": 1,
          "evidence": "an honest summary of uncertainty that binary forecasts conceal.",
          "typicalError": "Error típico: interpretar 'thirty percent' como falta de rigor."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Modelos históricos",
          "turns": [
            {
              "speaker": "Economist",
              "accent": "en-US",
              "text": "Models trained exclusively on calm decades treat rare shocks as statistical noise—right until the shock arrives."
            }
          ],
          "prompt": "Why can calm-era models fail?",
          "options": [
            "They use too many variables",
            "They underestimate rare shocks",
            "They ignore inflation"
          ],
          "correct": 1,
          "evidence": "treat rare shocks as statistical noise",
          "typicalError": "Error típico: no identificar que 'noise' implica descartar eventos extremos."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: evaluación climática",
        "turns": [
          {
            "speaker": "Scientist",
            "accent": "en-CA",
            "text": "Rather than issuing one brittle target, our hydrologists run 500 simulations across varying rainfall scenarios. Reservoir gates are adjusted whenever groundwater drops below the seasonal threshold, giving municipalities a twelve-week buffer before rationing."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "How many simulations do the hydrologists run?",
            "expected": [
              "500",
              "five hundred"
            ],
            "evidence": "run 500 simulations",
            "typicalError": "Error típico: confundir el número de simulaciones con las semanas de margen."
          },
          {
            "type": "gap",
            "prompt": "How many weeks of buffer does the system provide?",
            "expected": [
              "12",
              "twelve",
              "12-week",
              "twelve-week"
            ],
            "evidence": "a twelve-week buffer",
            "typicalError": "Error típico: omitir el número exacto del margen preventivo."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: comunicar riesgos al público",
        "turns": [
          {
            "speaker": "Sora",
            "accent": "en-GB",
            "text": "If we issue an evacuation alert and the flood misses town, people call it a false alarm."
          },
          {
            "speaker": "Victor",
            "accent": "en-US",
            "text": "Only if we fail to explain beforehand that preparation protects against a real probability, not a guarantee."
          },
          {
            "speaker": "Gail",
            "accent": "en-IE",
            "text": "Sharing what triggered the alert—like river gauge readings—helps residents judge it fairly."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What causes people to dismiss precautionary alerts?",
            "options": [
              "Charts are too colourful",
              "Confusing probability with certainty",
              "Alerts arrive by text"
            ],
            "correct": 1,
            "evidence": "protects against a real probability, not a guarantee.",
            "typicalError": "Error típico: centrarse en el canal de envío en vez de la interpretación del riesgo."
          },
          {
            "type": "mc",
            "prompt": "What does Gail suggest sharing alongside alerts?",
            "options": [
              "Historical maps",
              "Concrete measurements like river gauges",
              "Insurance advice"
            ],
            "correct": 1,
            "evidence": "river gauge readings",
            "typicalError": "Error típico: generalizar a mapas o seguros no mencionados."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: historiador de la ciencia",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "Dr Cole, why do hindsight narratives make past breakthroughs look inevitable?"
          },
          {
            "speaker": "Cole",
            "accent": "en-GB",
            "text": "Biographies edit out the dead ends and lucky accidents, leaving students convinced that real research marches in a straight line."
          },
          {
            "speaker": "Host",
            "accent": "en-US",
            "text": "What harm does that cause?"
          },
          {
            "speaker": "Cole",
            "accent": "en-GB",
            "text": "Young researchers panic at normal setbacks instead of recognising them as part of the craft."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "What do tidy biographies often omit?",
            "options": [
              "Funding sources",
              "Failed attempts and fortunate accidents",
              "Dates of publication"
            ],
            "correct": 1,
            "evidence": "edit out the dead ends and lucky accidents",
            "typicalError": "Error típico: quedarse con un detalle editorial menor en vez del proceso real."
          },
          {
            "type": "mc",
            "prompt": "How does that distortion affect young researchers?",
            "options": [
              "They work too slowly",
              "They misread normal setbacks as personal failure",
              "They avoid reading history"
            ],
            "correct": 1,
            "evidence": "panic at normal setbacks",
            "typicalError": "Error típico: no conectar 'panic at normal setbacks' con su impacto formativo."
          }
        ]
      }
    },
    {
      "extracts": [
        {
          "id": "p1-0",
          "title": "Extracto 1 · Patrimonio cotidiano",
          "turns": [
            {
              "speaker": "Architect",
              "accent": "en-GB",
              "text": "Cities rush to preserve grand palaces while quietly demolishing corner cinemas and laundries where daily community memory actually lived."
            }
          ],
          "prompt": "What does the architect regret?",
          "options": [
            "Palaces are too expensive to heat",
            "Everyday gathering places are overlooked",
            "Modern buildings lack glass"
          ],
          "correct": 1,
          "evidence": "demolishing corner cinemas and laundries where daily community memory actually lived.",
          "typicalError": "Error típico: pensar que critica conservar palacios en sí, en vez del olvido de lo cotidiano."
        },
        {
          "id": "p1-1",
          "title": "Extracto 2 · Nombres de calles",
          "turns": [
            {
              "speaker": "Historian",
              "accent": "en-AU",
              "text": "Old street names outlasted the trades they described—tanners, weavers, rope-makers—offering pedestrians an unintended map of vanished work."
            }
          ],
          "prompt": "What do old street names preserve?",
          "options": [
            "Ancient tax rates",
            "A record of former trades",
            "Original building heights"
          ],
          "correct": 1,
          "evidence": "an unintended map of vanished work.",
          "typicalError": "Error típico: asociar los nombres con arquitectura física en vez de oficios."
        }
      ],
      "monologue": {
        "id": "p2",
        "title": "Parte 2 · Monólogo: archivo oral de barrio",
        "turns": [
          {
            "speaker": "Curator",
            "accent": "en-GB",
            "text": "Over two summers, volunteers recorded 180 interviews with retired market traders, bus conductors and bakers. Each recording is indexed by street name and stored at the central library, where visitors can listen at listening booths on floor two."
          }
        ],
        "questions": [
          {
            "type": "gap",
            "prompt": "How many interviews were recorded?",
            "expected": [
              "180",
              "one hundred eighty",
              "one hundred and eighty"
            ],
            "evidence": "recorded 180 interviews",
            "typicalError": "Error típico: confundir los dos veranos con el total de entrevistas."
          },
          {
            "type": "gap",
            "prompt": "On which floor are the listening booths?",
            "expected": [
              "2",
              "two",
              "floor 2",
              "floor two",
              "second"
            ],
            "evidence": "on floor two.",
            "typicalError": "Error típico: escribir 'central library' sin indicar el piso pedido."
          }
        ]
      },
      "dialogue": {
        "id": "p3",
        "title": "Parte 3 · Diálogo: rehabilitar una fábrica",
        "turns": [
          {
            "speaker": "Helena",
            "accent": "en-GB",
            "text": "Stripping out the brick arches would make room for sleek offices."
          },
          {
            "speaker": "Mateo",
            "accent": "en-US",
            "text": "Yet keeping the arches gives the co-working space character no new glass block can buy."
          },
          {
            "speaker": "Ruth",
            "accent": "en-IE",
            "text": "We can retain the brick shell while upgrading insulation and acoustics inside."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "Why does Mateo want to keep the brick arches?",
            "options": [
              "They are cheaper to clean",
              "They give the building unique character",
              "City law forbids touching them"
            ],
            "correct": 1,
            "evidence": "gives the co-working space character",
            "typicalError": "Error típico: suponer una obligación legal que no se menciona."
          },
          {
            "type": "mc",
            "prompt": "What does Ruth propose?",
            "options": [
              "Demolishing the shell",
              "Preserving the exterior while modernising the interior",
              "Turning it into a museum"
            ],
            "correct": 1,
            "evidence": "retain the brick shell while upgrading insulation and acoustics inside.",
            "typicalError": "Error típico: polarizar entre demoler todo o dejarlo sin mejoras."
          }
        ]
      },
      "interview": {
        "id": "p4",
        "title": "Parte 4 · Entrevista: geógrafa cultural",
        "turns": [
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Nadia, can a city preserve memory without turning into a museum?"
          },
          {
            "speaker": "Nadia",
            "accent": "en-CA",
            "text": "Only when old buildings remain affordable for active workshops, bakeries and studios rather than becoming glass-cased monuments."
          },
          {
            "speaker": "Host",
            "accent": "en-GB",
            "text": "Who keeps that balance alive?"
          },
          {
            "speaker": "Nadia",
            "accent": "en-CA",
            "text": "Long-term leases that protect everyday makers alongside heritage rules."
          }
        ],
        "questions": [
          {
            "type": "mc",
            "prompt": "According to Nadia, how do historic buildings stay alive?",
            "options": [
              "By charging entrance tickets",
              "By housing active everyday businesses",
              "By banning renovations"
            ],
            "correct": 1,
            "evidence": "affordable for active workshops, bakeries and studios",
            "typicalError": "Error típico: elegir el modelo de museo que justamente rechaza."
          },
          {
            "type": "mc",
            "prompt": "What practical tool does she highlight?",
            "options": [
              "Long-term leases for makers",
              "Higher tourist taxes",
              "Monthly street festivals"
            ],
            "correct": 0,
            "evidence": "Long-term leases that protect everyday makers",
            "typicalError": "Error típico: inventar medidas turísticas o fiscales."
          }
        ]
      }
    }
  ]
};
