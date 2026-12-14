"use strict";

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookSpanishTraps = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const TRAPS_BY_LEVEL = {
    A1: {
      falseFriends: [
        { word: "library", trap: "No es 'librería' (bookshop), sino 'biblioteca'.", example: "I borrow books from the library." },
        { word: "exit", trap: "No es 'éxito' (success), sino 'salida'.", example: "The exit is next to the stairs." }
      ],
      calques: [
        { bad: "I have twenty years.", good: "I am twenty years old.", rule: "La edad en inglés usa 'to be', no 'have'." },
        { bad: "Is sunny today.", good: "It is sunny today.", rule: "Las oraciones impersonales necesitan sujeto 'It'." }
      ],
      sounds: [
        { pair: "/s/ + consonante (school, study, sport)", tip: "Evita añadir una 'e-' delante ('eschool'). Empieza directamente con el silbido /s/.", sample: "school, study, Spanish" },
        { pair: "/b/ vs /v/ (boat / vote)", tip: "En /v/ los dientes superiores rozan suavemente el labio inferior; no es igual a /b/.", sample: "very, visit, boat, best" }
      ]
    },
    A2: {
      falseFriends: [
        { word: "actually", trap: "No es 'actualmente' (currently), sino 'en realidad / de hecho'.", example: "Actually, I prefer tea." },
        { word: "parents", trap: "No son 'parientes' (relatives), sino 'madre y padre'.", example: "My parents live near the coast." }
      ],
      calques: [
        { bad: "It depends of the weather.", good: "It depends on the weather.", rule: "'Depend' siempre rige la preposición 'on'." },
        { bad: "The people is happy.", good: "People are happy.", rule: "'People' es plural en inglés y concuerda con 'are'." }
      ],
      sounds: [
        { pair: "/iː/ vs /ɪ/ (sheep / ship)", tip: "La /iː/ es larga y tensa; la /ɪ/ es breve y relajada.", sample: "leave / live, seat / sit" },
        { pair: "Terminación -ed (/t/, /d/, /ɪd/)", tip: "Solo suena /ɪd/ tras /t/ o /d/ ('wanted', 'needed'). En 'worked' suena /t/, sin sílaba extra.", sample: "worked, played, wanted" }
      ]
    },
    B1: {
      falseFriends: [
        { word: "sensible", trap: "No es 'sensible' (sensitive), sino 'sensato / prudente'.", example: "Wearing a coat was a sensible choice." },
        { word: "embarrassed", trap: "No es 'embarazada' (pregnant), sino 'avergonzado/a'.", example: "He felt embarrassed when he forgot the name." }
      ],
      calques: [
        { bad: "Can you explain me the rule?", good: "Can you explain the rule to me?", rule: "'Explain' exige 'something to someone'." },
        { bad: "I am agree with you.", good: "I agree with you.", rule: "'Agree' es verbo principal, no adjetivo con 'am'." }
      ],
      sounds: [
        { pair: "/θ/ vs /ð/ (think / this)", tip: "Ambos colocan la lengua entre los dientes; /θ/ es sordo ('think') y /ð/ vibra ('this', 'weather').", sample: "think, three, this, mother" },
        { pair: "/h/ aspirada (house, hear)", tip: "No es muda ni suena como 'j' fuerte; es una exhalación suave.", sample: "house, hotel, behind" }
      ]
    },
    B2: {
      falseFriends: [
        { word: "eventually", trap: "No es 'eventualmente' (occasionally), sino 'finalmente / con el tiempo'.", example: "Eventually, the team solved the bug." },
        { word: "compromise", trap: "No suele ser 'compromiso' (commitment), sino 'acuerdo con concesiones mutuas'.", example: "Both sides reached a fair compromise." }
      ],
      calques: [
        { bad: "Despite of the rain, we stayed.", good: "Despite the rain, we stayed.", rule: "'Despite' nunca lleva 'of' (sí 'In spite of')." },
        { bad: "She suggested me to leave.", good: "She suggested that I leave.", rule: "'Suggest' no admite 'someone to do'; usa 'that...' o '-ing'." }
      ],
      sounds: [
        { pair: "/ʃ/ vs /tʃ/ (share / chair)", tip: "/ʃ/ es continuo ('shhh'); /tʃ/ tiene golpe inicial ('ch').", sample: "share / chair, wash / watch" },
        { pair: "Acento en pares sustantivo/verbo", tip: "Sustantivo en 1.ª sílaba ('REcord', 'PREsent'); verbo en 2.ª ('reCORD', 'preSENT').", sample: "record, present, export" }
      ]
    },
    C1: {
      falseFriends: [
        { word: "comprehensive", trap: "No es 'comprensivo' (understanding), sino 'exhaustivo / integral'.", example: "The audit offered a comprehensive review." },
        { word: "pretend", trap: "No es 'pretender' (intend/aim), sino 'fingir'.", example: "He pretended not to notice the error." }
      ],
      calques: [
        { bad: "According to me, the plan works.", good: "In my view / From my perspective, the plan works.", rule: "'According to' no se usa con 'me'." },
        { bad: "It is worth to read it.", good: "It is worth reading it.", rule: "'Be worth' va seguido de gerundio (-ing)." }
      ],
      sounds: [
        { pair: "Vocal neutra /ə/ (schwa)", tip: "Las sílabas átonas se reducen a /ə/ ('aBOUT', 'proBlem'), clave para fluidez natural.", sample: "support, photograph, photography" },
        { pair: "Consonantes finales en grupos", tip: "No omitas la consonante final en 'worked', 'asked', 'months'.", sample: "asked, months, strengths" }
      ]
    },
    C2: {
      falseFriends: [
        { word: "presume", trap: "Además de 'suponer', no equivale a 'presumir de algo' (boast/show off).", example: "I presume the archive is intact." },
        { word: "disgust", trap: "No es 'disgusto' leve (upset/annoyance), sino 'asco o profunda repugnancia'.", example: "The waste scandal provoked public disgust." }
      ],
      calques: [
        { bad: "As far as I am concerned about...", good: "As far as I am concerned, ... / Regarding...", rule: "No mezcles 'As far as I am concerned' con 'about'." },
        { bad: "The reason why is because...", good: "The reason is that...", rule: "Evita la redundancia 'reason... because' en registro formal." }
      ],
      sounds: [
        { pair: "Secuencias -ough (though / through / tough / thought)", tip: "Cada palabra fija su vocal propia; apréndelas como piezas léxicas.", sample: "though, through, tough, thought" },
        { pair: "Entonación contrastiva", tip: "En cláusulas concesivas, el tono ascendente en la subordinada anticipa el contraste.", sample: "While costs rose, output held steady." }
      ]
    }
  };

  return { TRAPS_BY_LEVEL };
});
