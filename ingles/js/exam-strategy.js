"use strict";

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ReadBookExamStrategy = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const STRATEGY_LESSONS = [
    {
      id: "strat-cloze-mc",
      partName: "Reading & UoE · Multiple-choice Cloze",
      levels: "A2–C2",
      timeBudget: "8–10 minutos por texto",
      approach: [
        "Lee primero el título y todo el pasaje sin mirar las opciones para captar tema y registro.",
        "Observa las palabras inmediatamente anteriores y posteriores al hueco (preposiciones, colocaciones, phrasal verbs).",
        "Descarta las opciones que no encajan gramaticalmente antes de comparar matices de significado."
      ],
      distractors: [
        "Sinónimos con preposición incompatible (ej. 'insist' vs 'persist' o 'capable of' vs 'able to').",
        "Falsos amigos que suenan familiares en español pero cambian el sentido del párrafo."
      ],
      drill: {
        prompt: "Elige la opción que forma colocación exacta: 'The committee reached a ____ decision after three hours.'",
        options: ["unanimous", "united", "alone"],
        expected: "unanimous",
        explanation: "'Unanimous decision' es la colocación natural; 'united' y 'alone' no colocan aquí."
      }
    },
    {
      id: "strat-open-cloze",
      partName: "Reading & UoE · Open Cloze (hueco abierto)",
      levels: "A2–C2",
      timeBudget: "8–10 minutos por texto",
      approach: [
        "Identifica la categoría gramatical faltante: artículo, preposición, auxiliar, pronombre relativo o conector.",
        "Comprueba si forma parte de una estructura fija ('not only... but also', 'so... that', 'in order to').",
        "Verifica concordancia singular/plural y tiempo verbal con el resto de la oración."
      ],
      distractors: [
        "Escribir dos palabras cuando el límite estricto es UNA sola palabra.",
        "Poner 'which' después de coma cuando se necesita 'what' o viceversa."
      ],
      drill: {
        prompt: "Escribe UNA palabra para completar: 'Hardly had she arrived ____ the meeting began.'",
        inputType: "text",
        expected: ["when"],
        explanation: "La correlación fija es 'Hardly ... when ...' (nunca 'than')."
      }
    },
    {
      id: "strat-word-formation",
      partName: "Use of English · Word Formation",
      levels: "B2–C2",
      timeBudget: "8 minutos por texto",
      approach: [
        "Determina primero si el hueco pide sustantivo, adjetivo, adverbio o verbo.",
        "Comprueba si el sentido global de la frase exige un prefijo negativo (un-, in-, dis-, mis-).",
        "Revisa ortografía y plurales antes de pasar al siguiente hueco."
      ],
      distractors: [
        "Dejar el adjetivo positivo cuando el contexto pide negativo ('unreliable' en vez de 'reliable').",
        "Olvidar el sufijo -ly cuando modifica a un verbo o a otro adjetivo."
      ],
      drill: {
        prompt: "Transforma la palabra base (RELY): 'Without verified sources, the claim remains ____.'",
        inputType: "text",
        expected: ["unreliable"],
        explanation: "Se requiere adjetivo negativo tras 'remains': 'unreliable'."
      }
    },
    {
      id: "strat-transformations",
      partName: "Use of English · Key Word Transformations",
      levels: "B2–C2",
      timeBudget: "10–12 minutos",
      approach: [
        "Subraya qué parte de la oración original ya aparece en la segunda oración y qué idea falta por expresar.",
        "Nunca cambies la palabra clave dada (ni plural ni tiempo verbal).",
        "Cuenta estrictamente las palabras resultantes (las contracciones cuentan como dos palabras, salvo 'can't' según norma, así que prefiere formas completas si caben)."
      ],
      distractors: [
        "Modificar la palabra clave o exceder el máximo de palabras permitido.",
        "Omitir un cambio de tiempo verbal al pasar a condicional o estilo indirecto."
      ],
      drill: {
        prompt: "Completa (2–5 palabras, incluye DESPITE): 'Although it rained heavily, they walked.' → '____, they walked.'",
        inputType: "text",
        expected: ["despite the heavy rain", "despite heavy rain"],
        explanation: "'Despite' exige sintagma nominal ('the heavy rain'), sin 'of' ni verbo conjugado."
      }
    },
    {
      id: "strat-gapped-matching",
      partName: "Reading · Gapped Text y Multiple Matching",
      levels: "B1–C2",
      timeBudget: "12–15 minutos por parte",
      approach: [
        "En Gapped Text, subraya pronombres ('they', 'this', 'such'), conectores y referencias temporales al inicio del párrafo siguiente.",
        "En Matching, lee primero las preguntas y subraya la idea exacta (actitud, motivo, problema), luego escanea texto por texto.",
        "Deja el distractor sobrante claramente identificado al final para confirmar que ningún otro hueco lo admite."
      ],
      distractors: [
        "Emparejar por coincidencia literal de una palabra aislada ('word-spotting') en lugar de coincidencia de significado.",
        "Ignorar pronombres demostrativos que apuntan al párrafo anterior."
      ],
      drill: {
        prompt: "Si el párrafo posterior empieza con 'This unexpected setback forced them to rethink...', ¿qué debe contener el párrafo faltante?",
        options: ["Un problema o contratiempo reciente", "Una lista de precios", "La conclusión final del artículo"],
        expected: "Un problema o contratiempo reciente",
        explanation: "'This unexpected setback' remite anafóricamente a un contratiempo explicado justo antes."
      }
    },
    {
      id: "strat-listening-parts",
      partName: "Listening · Extractos, Completar datos y Doble emparejamiento",
      levels: "A1–C2",
      timeBudget: "Usa los 15–45 s previos para leer preguntas",
      approach: [
        "Antes del audio, predice qué tipo de dato falta (número, hora, sustantivo, adjetivo, actitud).",
        "En la 1.ª escucha marca candidatos provisionales; usa la 2.ª escucha para confirmar y descartar autocorrecciones.",
        "En doble emparejamiento (C1/C2), resuelve primero la tarea más concreta en la 1.ª escucha o anota palabras clave de ambas."
      ],
      distractors: [
        "Autocorrecciones ('at 4:15... actually, make it 4:30').",
        "Opciones mencionadas por uno de los hablantes pero rechazadas por el otro."
      ],
      drill: {
        prompt: "En escucha: 'I thought the exhibition was rather pricey, though my sister loved the lighting.' ¿Qué opina el hablante?",
        options: ["Le pareció cara", "Le encantó la iluminación", "Fue gratis"],
        expected: "Le pareció cara",
        explanation: "La pregunta pide la opinión del hablante ('pricey'), no la de su hermana (distractor de atribución)."
      }
    },
    {
      id: "strat-writing-speaking",
      partName: "Writing y Speaking · Planificación y turnos",
      levels: "A1–C2",
      timeBudget: "Writing: 15% plan, 75% redacción, 10% revisión",
      approach: [
        "En Writing, verifica que cubres todos los puntos de la consigna y mantienes un registro consistente de principio a fin.",
        "Reserva 5 minutos al final para revisar concordancia, puntuación y conteo de palabras.",
        "En Speaking, responde con oraciones completas, pide aclaración si hace falta ('Could you repeat that?') y cede el turno al compañero."
      ],
      distractors: [
        "Escribir un texto brillante pero fuera de tema o sin responder una de las notas obligatorias.",
        "Responder en Speaking con monosílabos sin justificar ('because...')."
      ],
      drill: {
        prompt: "Si en una carta formal de queja (B2/C1) terminas con 'Cheers, Alex', ¿qué criterio de la rúbrica baja?",
        options: ["Logro comunicativo (registro inadecuado)", "Ortografía", "Conteo de palabras"],
        expected: "Logro comunicativo (registro inadecuado)",
        explanation: "'Cheers' es coloquial; una carta formal exige 'Yours sincerely' o 'Yours faithfully'."
      }
    }
  ];

  return { STRATEGY_LESSONS };
});
