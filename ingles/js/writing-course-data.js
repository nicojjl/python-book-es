"use strict";

// Curso de Writing A1-C2: 100% original, cubriendo todos los tipos de texto de exam-specs.json.
window.ReadBookWritingCourseData = {
  schemaVersion: 1,
  tasks: [
    {
      id: "a1-sentences",
      level: "A1",
      typeKey: "sentence-writing",
      typeLabel: "Oraciones sobre escena (A1)",
      wordTarget: [15, 35],
      register: "Neutro sencillo",
      prompt: "Look at the park scene: a boy is riding a red bicycle near a bench, a woman is reading a book under a tree, and two ducks are swimming in the pond. Write two clear sentences describing what people are doing and where things are.",
      promptEs: "Describe dos acciones o ubicaciones de la escena en presente continuo o simple con oraciones claras.",
      planFields: ["Persona 1 y acción", "Persona 2 o lugar", "Detalle extra (color u objeto)"],
      annotatedModel: [
        { text: "A boy is riding a red bicycle next to the bench.", comment: "Usa presente continuo ('is riding') y una preposición de lugar clara ('next to')." },
        { text: "A woman is reading a book under a big tree while two ducks swim in the pond.", comment: "Conecta dos ideas sencillas con 'while' y precisa el lugar ('under', 'in')." }
      ]
    },
    {
      id: "a2-guided-email",
      level: "A2",
      typeKey: "guided-email",
      typeLabel: "Correo o nota guiada (A2)",
      wordTarget: [25, 45],
      register: "Informal cercano",
      prompt: "You want to invite your friend Sam to go to the local museum on Saturday afternoon. Write an email to Sam. Say: why you want to go, what time to meet, and what to bring.",
      promptEs: "Incluye los tres puntos pedidos (motivo, hora de encuentro y qué llevar) en un mensaje breve.",
      planFields: ["Saludo y motivo", "Hora y lugar de encuentro", "Qué llevar y despedida"],
      annotatedModel: [
        { text: "Hi Sam,", comment: "Saludo informal adecuado para un amigo." },
        { text: "Would you like to visit the city museum with me this Saturday afternoon? There is a new space exhibition.", comment: "Responde el primer punto (motivo) con una invitación natural." },
        { text: "Let's meet at the museum entrance at 3:00 p.m. Please bring your student card for a discount.", comment: "Cubre hora exacta y qué llevar de forma directa." },
        { text: "See you soon, Alex", comment: "Cierre breve y natural." }
      ]
    },
    {
      id: "a2-picture-story",
      level: "A2",
      typeKey: "picture-story",
      typeLabel: "Historia con viñetas (A2)",
      wordTarget: [35, 65],
      register: "Narrativo sencillo",
      prompt: "Write the story shown in three pictures: (1) Maya and Leo pack a picnic basket in the kitchen; (2) dark clouds appear and it starts to rain in the park; (3) they eat their sandwiches happily inside a wooden shelter.",
      promptEs: "Narra los tres momentos en pasado simple con conectores temporales básicos.",
      planFields: ["Inicio (preparación)", "Problema (lluvia)", "Solución y final"],
      annotatedModel: [
        { text: "On Sunday morning, Maya and Leo packed sandwiches and fruit in a basket for a picnic.", comment: "Sitúa el tiempo y los personajes en pasado simple." },
        { text: "When they arrived at the park, dark clouds appeared and it started to rain heavily.", comment: "Introduce el conflicto con 'When' y verbos regulares claros." },
        { text: "Fortunately, they found a small wooden shelter, so they sat down and enjoyed their lunch together.", comment: "Resuelve la historia con 'Fortunately' y 'so'." }
      ]
    },
    {
      id: "b1-email",
      level: "B1",
      typeKey: "email",
      typeLabel: "Correo electrónico (B1)",
      wordTarget: [90, 115],
      register: "Informal / semiformal",
      prompt: "Your English-speaking friend Jo asked you for advice about learning to cook simple meals at home. Write an email to Jo: say which dish is easiest to start with, suggest how to practise each week, and offer to share a recipe.",
      promptEs: "Responde todas las notas de la consigna en ~100 palabras con tono cercano.",
      planFields: ["Saludo y reacción", "Primer plato recomendado", "Plan semanal de práctica", "Oferta de receta y cierre"],
      annotatedModel: [
        { text: "Hi Jo, It's great to hear that you want to start cooking at home!", comment: "Abre con entusiasmo y responde directamente al mensaje previo." },
        { text: "If I were you, I'd begin with vegetable pasta or a simple omelette because both take less than twenty minutes and need only basic ingredients.", comment: "Da un consejo claro ('If I were you') con justificación breve." },
        { text: "To build confidence, try cooking one new dish every Sunday afternoon when you aren't in a rush.", comment: "Sugiere una rutina realista y concreta." },
        { text: "I have a fantastic tomato sauce recipe written down—let me know if you'd like me to send it tonight. Best, Dani", comment: "Ofrece ayuda concreta y cierra de forma amigable." }
      ]
    },
    {
      id: "b1-article",
      level: "B1",
      typeKey: "article",
      typeLabel: "Artículo (B1)",
      wordTarget: [90, 115],
      register: "Divulgativo ameno",
      prompt: "You see this notice on an English learning website: 'A place that helps me relax. Tell us about a place in your town or nature where you feel calm, and explain why other people might enjoy visiting it.' Write your article.",
      promptEs: "Usa un título atractivo, pregunta retórica o gancho inicial, descripción y recomendación.",
      planFields: ["Título atractivo", "Gancho y lugar", "Qué haces allí", "Por qué lo recomiendas"],
      annotatedModel: [
        { text: "My Quiet Corner by the River", comment: "Título corto que anticipa el tema sin ser genérico." },
        { text: "Where do you go when a busy week leaves you tired? For me, the answer is the riverside path ten minutes from my house.", comment: "Engancha al lector con una pregunta directa." },
        { text: "Early in the morning, the water reflects the trees and you can only hear birds instead of traffic. I usually walk slowly there for half an hour before studying.", comment: "Usa detalles sensoriales ('reflects', 'birds') y rutina." },
        { text: "Anyone looking for fresh air and a peaceful break would love this path, especially at sunrise.", comment: "Responde la segunda parte de la consigna recomendando el lugar." }
      ]
    },
    {
      id: "b1-story",
      level: "B1",
      typeKey: "story",
      typeLabel: "Historia (B1)",
      wordTarget: [90, 115],
      register: "Narrativo",
      prompt: "Your English teacher has asked you to write a story. Your story must begin with this sentence: 'When Nora opened the old wooden box, she did not expect to find a train ticket inside.'",
      promptEs: "Usa la frase inicial exacta y desarrolla inicio, nudo y desenlace con tiempos pasados.",
      planFields: ["Frase inicial obligatoria", "Descubrimiento y pista", "Acción o búsqueda", "Desenlace"],
      annotatedModel: [
        { text: "When Nora opened the old wooden box, she did not expect to find a train ticket inside.", comment: "Respeta la frase inicial palabra por palabra." },
        { text: "The paper was yellow and dated 1998, with the name of a small coastal town printed in faded blue ink.", comment: "Añade detalle descriptivo para despertar curiosidad." },
        { text: "Curious, she showed it to her grandfather, who smiled immediately. He explained that it was from the day he and her grandmother first met on that very platform.", comment: "Usa pasado continuo/perfecto implícito y discurso indirecto." },
        { text: "Nora carefully placed the ticket in a frame so the family memory would never be lost.", comment: "Cierra con una resolución emotiva y clara." }
      ]
    },
    {
      id: "b2-essay",
      level: "B2",
      typeKey: "essay",
      typeLabel: "Ensayo (B2)",
      wordTarget: [140, 190],
      register: "Formal académico",
      prompt: "In your English class you have been talking about public libraries. Now your teacher has asked you to write an essay: 'Should cities spend more money on free public libraries even though many books are online?' Write about: (1) access for everyone, (2) quiet study spaces, (3) your own idea.",
      promptEs: "Desarrolla los dos puntos dados más una idea propia en registro formal equilibrado.",
      planFields: ["Introducción (tesis)", "Acceso igualitario", "Espacios de estudio", "Idea propia (comunidad) y conclusión"],
      annotatedModel: [
        { text: "Although digital books are increasingly popular, public libraries remain essential civic spaces that deserve greater municipal funding.", comment: "Presenta el contraste y la postura desde la primera oración." },
        { text: "Firstly, not every household can afford high-speed internet or e-readers. Free libraries guarantee equal access to reliable information and learning tools for all citizens.", comment: "Desarrolla el punto 1 con conector formal ('Firstly') y argumento claro." },
        { text: "Secondly, students and remote workers often lack a calm environment at home. Libraries provide quiet study areas that support concentration.", comment: "Cubre el punto 2 sin repetir vocabulario." },
        { text: "Moreover, libraries host free workshops and language clubs that strengthen local communities—a benefit no screen can replace.", comment: "Aporta la idea propia ('Morever', talleres comunitarios)." },
        { text: "In conclusion, investing in public libraries means investing in equal opportunity and community life.", comment: "Cierre breve que sintetiza la tesis." }
      ]
    },
    {
      id: "b2-article",
      level: "B2",
      typeKey: "article",
      typeLabel: "Artículo (B2)",
      wordTarget: [140, 190],
      register: "Semiformal atractivo",
      prompt: "You see this announcement in an international student magazine: 'Learning a practical skill outside school. Tell us about a practical skill you learnt on your own or with friends, why it was challenging, and why readers should try it.'",
      promptEs: "Combina tono cercano con vocabulario variado (B2) y cierra con recomendación.",
      planFields: ["Título y gancho", "Qué habilidad aprendiste", "El mayor reto", "Por qué vale la pena"],
      annotatedModel: [
        { text: "Fixing My Own Bicycle: Worth Every Greasy Hand", comment: "Título llamativo con imagen concreta." },
        { text: "Have you ever been stranded with a flat tyre miles from home? That frustrating moment pushed me to learn basic bicycle maintenance last summer.", comment: "Pregunta inicial conectada con una anécdota real." },
        { text: "At first, adjusting the gears seemed impossible because one small turn made the chain slip. However, watching step-by-step tutorials and practising with a friend slowly built my confidence.", comment: "Explica el reto y la superación con conectores de contraste." },
        { text: "Today, I save money and feel far more independent on every ride. Why not grab a wrench this weekend and learn a skill that genuinely pays off?", comment: "Cierre directo que interpela al lector." }
      ]
    },
    {
      id: "b2-email-letter",
      level: "B2",
      typeKey: "email-letter",
      typeLabel: "Correo o carta (B2)",
      wordTarget: [140, 190],
      register: "Formal / semiformal consistente",
      prompt: "You recently attended a weekend photography workshop that was well taught, but the room was too crowded and some equipment failed. Write a letter to the organiser thanking them for the teaching while suggesting practical improvements.",
      promptEs: "Mantén un tono cortés pero firme: reconoce lo positivo antes de proponer mejoras.",
      planFields: ["Saludo formal y motivo", "Aspectos positivos", "Problemas y sugerencias", "Cierre cortés"],
      annotatedModel: [
        { text: "Dear Ms Carter,", comment: "Tratamiento formal coherente con el cierre ('Yours sincerely')." },
        { text: "I am writing to thank you for organising last weekend's photography workshop and to share some constructive feedback.", comment: "Expone el propósito desde el inicio." },
        { text: "The instructor explained lighting techniques clearly and gave helpful individual advice, which I greatly appreciated.", comment: "Reconoce lo positivo antes de señalar fallos." },
        { text: "However, the room felt overcrowded, making it difficult to set up tripods safely, and two studio lamps stopped working mid-session. Limiting group size to twelve participants and checking equipment beforehand would make future workshops run smoothly.", comment: "Plantea problemas con tacto y soluciones concretas." },
        { text: "I hope these suggestions are helpful and look forward to attending another course soon. Yours sincerely, Morgan Diaz", comment: "Cierre profesional y constructivo." }
      ]
    },
    {
      id: "b2-review",
      level: "B2",
      typeKey: "review",
      typeLabel: "Reseña (B2)",
      wordTarget: [140, 190],
      register: "Semiformal valorativo",
      prompt: "Write a review of a documentary or educational podcast you have recently enjoyed for a student blog. Describe what it covers, comment on its strengths and weaknesses, and say who would find it useful.",
      promptEs: "Equilibra descripción breve con opinión fundamentada y público objetivo.",
      planFields: ["Título y presentación", "Contenido principal", "Puntos fuertes y límite", "Recomendación final"],
      annotatedModel: [
        { text: "Soundscapes of Science: A Podcast Worth Subscribing To", comment: "Título claro con valoración implícita." },
        { text: "Soundscapes of Science is a weekly twenty-minute podcast that explores everyday inventions, from solar cells to noise-cancelling headphones.", comment: "Resume formato y temática sin alargarse demasiado." },
        { text: "Its greatest strength is how clearly researchers explain complex ideas without heavy jargon, supported by crisp sound design. My only minor criticism is that a few episodes end too abruptly when a topic deserves deeper discussion.", comment: "Combina elogio preciso con una crítica equilibrada." },
        { text: "Overall, I warmly recommend it to secondary and university students who want engaging listening practice during a daily commute.", comment: "Define claramente a quién le conviene." }
      ]
    },
    {
      id: "b2-report",
      level: "B2",
      typeKey: "report",
      typeLabel: "Informe (B2)",
      wordTarget: [140, 190],
      register: "Formal con subtítulos",
      prompt: "Your college director wants to improve recycling and reduce single-use plastic on campus. Write a report outlining current habits, describing two main problems, and recommending practical changes.",
      promptEs: "Organiza con subtítulos claros, tono objetivo y recomendaciones accionables.",
      planFields: ["Introducción", "Situación actual", "Problemas detectados", "Recomendaciones"],
      annotatedModel: [
        { text: "Introduction: This report outlines current plastic use on campus and proposes realistic ways to improve recycling.", comment: "Establece el propósito del informe de manera directa." },
        { text: "Current situation: Most students bring reusable bottles, yet takeaway containers from the cafeteria still generate daily waste.", comment: "Describe la situación observada con precisión." },
        { text: "Main issues: Firstly, recycling bins are poorly labelled, causing contamination. Secondly, water refill stations are scarce on the upper floors.", comment: "Usa estructura paralela ('Firstly... Secondly...') para claridad." },
        { text: "Recommendations: It is strongly recommended that colour-coded bins be installed beside every exit and two additional water fountains be added. These low-cost steps would cut plastic waste significantly.", comment: "Emplea estructuras formales recomendadas ('It is recommended that...')." }
      ]
    },
    {
      id: "c1-essay",
      level: "C1",
      typeKey: "essay",
      typeLabel: "Ensayo discursivo (C1)",
      wordTarget: [220, 260],
      register: "Académico matizado",
      prompt: "Your class has watched a panel on urban transport. Write an essay discussing TWO of the following measures to reduce city traffic: (1) congestion charges, (2) expanding cycling networks, (3) subsidising electric buses. Decide which measure is more effective overall.",
      promptEs: "Elige exactamente DOS medidas, compáralas con matices y defiende cuál es más eficaz.",
      planFields: ["Introducción (marco y 2 medidas)", "Análisis medida 1", "Análisis medida 2", "Juicio comparativo y cierre"],
      annotatedModel: [
        { text: "Urban congestion undermines both air quality and economic productivity. While numerous remedies have been proposed, expanding protected cycling networks and subsidising electric buses offer contrasting yet complementary routes forward.", comment: "Delimita exactamente las dos medidas elegidas." },
        { text: "Protected cycling lanes require modest capital and encourage healthy short commutes. Nevertheless, their impact remains constrained in cities with steep terrain, extreme weather, or sprawling suburbs where journeys exceed ten kilometres.", comment: "Evalúa beneficios y limitaciones reales con vocabulario C1 ('constrained', 'sprawling')." },
        { text: "By contrast, subsidising frequent electric buses serves commuters of all ages and physical abilities across wider distances. Although fleet renewal demands substantial upfront expenditure, reliable public transit directly persuades drivers to leave cars at home.", comment: "Contrasta con 'By contrast' y pondera costo inicial frente a alcance." },
        { text: "On balance, subsidising electric buses proves more effective overall because it scales equitably across entire metropolitan regions, whereas cycling lanes work best as a supporting feeder network.", comment: "Emite una conclusión razonada que jerarquiza ambas opciones." }
      ]
    },
    {
      id: "c1-letter-email",
      level: "C1",
      typeKey: "letter-email",
      typeLabel: "Carta / correo formal (C1)",
      wordTarget: [220, 260],
      register: "Formal persuasivo",
      prompt: "A local arts centre plans to close its evening community studio due to budget cuts. Write a letter to the centre's board explaining why the studio matters to residents and proposing realistic ways to keep it financially sustainable.",
      promptEs: "Combina persuasión formal, evidencia comunitaria y soluciones viables.",
      planFields: ["Motivo de la carta", "Impacto comunitario", "Propuestas financieras", "Cierre formal"],
      annotatedModel: [
        { text: "Dear Members of the Board, I am writing to express concern regarding the proposed closure of the evening community studio and to suggest practical alternatives.", comment: "Apertura formal clara y respetuosa." },
        { text: "For over a decade, the studio has offered working adults and retirees an affordable space to collaborate after hours. Eliminating this programme would sever a vital social lifeline for residents who cannot attend daytime sessions.", comment: "Argumenta el valor social con precisión léxica ('sever a vital social lifeline')." },
        { text: "Rather than closing the facility entirely, the centre could adopt a tiered membership model alongside weekend open-studio passes. Partnering with local schools to share supply costs would further reduce overheads without compromising accessibility.", comment: "Presenta alternativas concretas y sostenibles." },
        { text: "I urge the board to reconsider and would welcome the opportunity to discuss these ideas at the next public meeting. Yours faithfully, Elena Soto", comment: "Cierre persuasivo acorde con el tratamiento formal." }
      ]
    },
    {
      id: "c1-proposal",
      level: "C1",
      typeKey: "proposal",
      typeLabel: "Propuesta (C1)",
      wordTarget: [220, 260],
      register: "Profesional propositivo",
      prompt: "Your university department wants to create a peer-mentoring programme for first-year students. Write a proposal outlining the main needs of new students, describing how the programme would operate, and explaining its expected benefits.",
      promptEs: "Usa encabezados claros y enfoque orientado a futuro y resultados.",
      planFields: ["Propósito", "Necesidades detectadas", "Funcionamiento del programa", "Beneficios esperados"],
      annotatedModel: [
        { text: "Purpose: This proposal outlines a structured peer-mentoring scheme designed to ease the academic and social transition of incoming first-year students.", comment: "Define alcance y destinatarios desde el primer párrafo." },
        { text: "Identified Needs: Surveys consistently show that new undergraduates struggle with time management and unfamiliar assessment formats during their first semester.", comment: "Sustenta la propuesta en necesidades concretas." },
        { text: "Programme Structure: Trained third-year volunteers would be paired with groups of four newcomers for fortnightly forty-minute check-ins, supplemented by a shared digital FAQ.", comment: "Detalla frecuencia, formato y recursos con claridad operativa." },
        { text: "Expected Outcomes: Implementing this low-cost initiative should reduce early dropout rates while fostering leadership skills among senior mentors.", comment: "Cierra conectando la acción con beneficios medibles." }
      ]
    },
    {
      id: "c1-report",
      level: "C1",
      typeKey: "report",
      typeLabel: "Informe (C1)",
      wordTarget: [220, 260],
      register: "Analítico objetivo",
      prompt: "You recently evaluated a new hybrid-learning pilot at your workplace or college. Write a report assessing what worked well, highlighting technical or engagement challenges, and recommending next steps.",
      promptEs: "Mantén objetividad, voz impersonal y recomendaciones justificadas.",
      planFields: ["Introducción", "Fortalezas del piloto", "Desafíos técnicos y de participación", "Recomendaciones"],
      annotatedModel: [
        { text: "Introduction: This report evaluates the three-month hybrid-learning pilot and recommends adjustments prior to wider adoption.", comment: "Encuadra alcance y horizonte temporal." },
        { text: "Strengths: Recorded lectures enabled shift workers and distant learners to review complex demonstrations at their own pace, lifting module completion by twelve percent.", comment: "Aporta logros concretos con estilo impersonal." },
        { text: "Challenges: Conversely, inconsistent room microphones hindered remote participants during group debates, occasionally discouraging active contributions.", comment: "Señala causas específicas en lugar de quejas vagas." },
        { text: "Recommendations: Before scaling up, the institution should standardise ceiling microphones in pilot rooms and designate a student moderator to relay online questions.", comment: "Propone medidas precisas y secuenciadas." }
      ]
    },
    {
      id: "c1-review",
      level: "C1",
      typeKey: "review",
      typeLabel: "Reseña (C1)",
      wordTarget: [220, 260],
      register: "Crítico sofisticado",
      prompt: "Write a review for a cultural journal evaluating an exhibition, theatre production, or museum space that aims to make history interactive. Discuss how successfully it engages visitors and whether any elements fall short.",
      promptEs: "Ofrece análisis matizado con vocabulario preciso y valoración final fundamentada.",
      planFields: ["Contextualización", "Diseño e interactividad", "Limitaciones observadas", "Veredicto"],
      annotatedModel: [
        { text: "History You Can Touch—Almost: The Maritime Wing Reimagined", comment: "Titular evocador que anticipa un juicio matizado." },
        { text: "The newly renovated Maritime Wing replaces glass-case monotony with tactile ship-rigging stations and reconstructed nineteenth-century logbooks.", comment: "Sitúa la propuesta curatorial con precisión." },
        { text: "At its best, the spatial audio immerses visitors in harbour life without overwhelming younger guests. Yet the touchscreens occasionally freeze under weekend crowds, creating bottlenecks beside the main compass display.", comment: "Equilibra aciertos sensoriales con fallos operativos reales." },
        { text: "Despite minor technical hiccups, the exhibition succeeds admirably in turning archival records into a memorable civic story, making it well worth a midweek visit.", comment: "Cierre crítico con recomendación práctica ('midweek visit')." }
      ]
    },
    {
      id: "c2-discursive-essay",
      level: "C2",
      typeKey: "discursive-essay",
      typeLabel: "Ensayo discursivo (C2)",
      wordTarget: [240, 280],
      register: "Académico de alto dominio",
      prompt: "Read the two viewpoints: Text A argues that algorithmic curation broadens cultural horizons by surfacing niche creators; Text B warns that recommendation engines trap audiences in predictable echo chambers. Write an essay summarising and evaluating the key points from both texts, adding your own perspective.",
      promptEs: "Sintetiza e integra críticamente ambos textos sin copiar frases literales, aportando una tesis propia.",
      planFields: ["Tesis integradora", "Síntesis y evaluación de A", "Síntesis y evaluación de B", "Postura propia y síntesis final"],
      annotatedModel: [
        { text: "Algorithmic curation sits at the heart of modern cultural consumption, praised by optimists as a democratic spotlight while distrusted by critics as an engine of intellectual conformity.", comment: "Encuadra la tensión central con elegancia C2." },
        { text: "Proponents contend that recommendation systems rescue independent artists from obscurity by matching niche work with receptive global audiences. While this democratising effect is undeniable in music and independent film, exposure still hinges on opaque commercial incentives.", comment: "Parafrasea el argumento A y lo matiza críticamente." },
        { text: "Conversely, detractors caution that engagement-driven feeds narrow curiosity by repeatedly serving familiar viewpoints. Although users retain nominal choice, frictionless autoplay subtly nudges attention toward sensationalism rather than reflection.", comment: "Integra el argumento B con precisión analítica." },
        { text: "Ultimately, curation tools are neither inherently liberating nor confining; their cultural value depends on transparent design that rewards serendipity alongside relevance, coupled with deliberate curiosity from listeners and readers themselves.", comment: "Resuelve la dicotomía con una síntesis madura." }
      ]
    },
    {
      id: "c2-article",
      level: "C2",
      typeKey: "article",
      typeLabel: "Artículo (C2)",
      wordTarget: [280, 320],
      register: "Periodístico ensayístico",
      prompt: "An international magazine is running a series on 'The Speed of Everyday Life'. Write an article reflecting on how constant connectivity has altered our sense of patience, boredom, and creative thought.",
      promptEs: "Despliega voz autoral, imágenes memorables, ritmo variado y reflexión profunda.",
      planFields: ["Apertura evocadora", "Pérdida del aburrimiento fértil", "Costo en atención y creación", "Cierre reflexivo"],
      annotatedModel: [
        { text: "In Praise of the Unfilled Five Minutes", comment: "Título ensayístico elegante y preciso." },
        { text: "Watch any bus queue today and you will notice an identical reflex: the moment stillness arrives, a screen lights up to banish it. What looks like harmless efficiency quietly erodes an undervalued cognitive resource—unstructured boredom.", comment: "Abre con una escena cotidiana y la eleva a tesis cultural." },
        { text: "Historically, idle intervals between tasks allowed half-formed ideas to collide without an immediate audience or metric. By filling every pause with curated novelty, we trade quiet incubation for continuous low-grade stimulation.", comment: "Desarrolla el argumento con léxico preciso ('incubation', 'low-grade stimulation')." },
        { text: "Reclaiming patience does not require abandoning technology altogether; rather, it begins with leaving the phone pocketed on a short walk and letting the mind wander unassisted.", comment: "Cierra con una propuesta realista y memorable." }
      ]
    },
    {
      id: "c2-letter",
      level: "C2",
      typeKey: "letter",
      typeLabel: "Carta formal (C2)",
      wordTarget: [280, 320],
      register: "Formal culto y persuasivo",
      prompt: "A national newspaper published an editorial claiming that university humanities degrees no longer offer practical value in a technology-driven economy. Write a letter to the editor challenging this view with reasoned arguments.",
      promptEs: "Refuta con rigor, cortesía intelectual y ejemplos concretos de transferencia profesional.",
      planFields: ["Referencia al editorial y postura", "Pensamiento crítico y ética tecnológica", "Comunicación y adaptabilidad", "Conclusión contundente"],
      annotatedModel: [
        { text: "Sir or Madam, Your recent editorial dismissing humanities degrees as ornamental overlooks the very capacities that technological change makes indispensable.", comment: "Responde al editorial con autoridad y concisión." },
        { text: "Far from existing in isolation from industry, history, philosophy, and literature train graduates to interrogate assumptions, weigh ethical trade-offs, and interpret ambiguous human contexts—precisely where automated systems falter.", comment: "Refuta la premisa mostrando aplicabilidad directa." },
        { text: "Moreover, technical tools evolve within years, whereas rigorous writing, synthesis, and cross-cultural judgement endure across entire careers.", comment: "Contrasta obsolescencia técnica con durabilidad cognitiva." },
        { text: "Rather than pitting disciplines against one another, public policy should recognise that resilient innovation relies on pairing engineering skill with humanistic judgement. Yours faithfully, Dr. C. Vega", comment: "Cierre equilibrado y persuasivo." }
      ]
    },
    {
      id: "c2-report",
      level: "C2",
      typeKey: "report",
      typeLabel: "Informe (C2)",
      wordTarget: [280, 320],
      register: "Ejecutivo de alta precisión",
      prompt: "You were asked to audit a city-wide initiative encouraging residents to repair household electronics rather than discard them. Write a report evaluating public participation, institutional barriers, and strategic recommendations.",
      promptEs: "Estructura ejecutiva impecable, diagnóstico causal y recomendaciones priorizadas.",
      planFields: ["Alcance del informe", "Participación ciudadana", "Barreras estructurales", "Recomendaciones estratégicas"],
      annotatedModel: [
        { text: "Executive Overview: This report assesses the first year of the Municipal Repair Initiative and identifies regulatory and logistical measures required to scale participation.", comment: "Encuadre ejecutivo propio de C2." },
        { text: "Participation Trends: Neighbourhood repair cafés consistently operated at capacity, demonstrating strong public appetite when skilled volunteers and basic diagnostics were accessible free of charge.", comment: "Distingue demanda ciudadana de capacidad operativa." },
        { text: "Structural Barriers: Nonetheless, proprietary fasteners, scarce spare parts, and warranty anxieties deterred many residents from attempting repairs on newer appliances.", comment: "Identifica barreras sistémicas con precisión técnica." },
        { text: "Strategic Recommendations: The municipality should prioritise procurement rules favouring modular hardware alongside micro-grants for local repair cooperatives, transforming goodwill into durable waste reduction.", comment: "Propone medidas de política pública coherentes." }
      ]
    },
    {
      id: "c2-review",
      level: "C2",
      typeKey: "review",
      typeLabel: "Reseña (C2)",
      wordTarget: [280, 320],
      register: "Crítico literario / cultural",
      prompt: "Write a review of a non-fiction book or long-form essay collection that examines how cities adapt to climate change. Assess the author's depth of research, narrative style, and lasting relevance.",
      promptEs: "Evalúa fondo, estilo y relevancia con prosa densa, matizada y sin clichés.",
      planFields: ["Tesis del libro y tono", "Rigor investigativo", "Estilo y posibles lagunas", "Valoración final"],
      annotatedModel: [
        { text: "Concrete Futures: Architecture Under Rising Heat", comment: "Titular sobrio y sugerente." },
        { text: "In 'Designing for Fifty Degrees', urbanist Clara Lindqvist avoids apocalyptic rhetoric, opting instead for forensic case studies from Phoenix, Singapore, and Seville.", comment: "Sitúa enfoque y método desde el arranque." },
        { text: "Her archival research into shaded courtyards and permeable pavements is lucidly written, though the final chapter skims too lightly over municipal financing constraints in lower-income districts.", comment: "Combina elogio preciso con una observación crítica aguda." },
        { text: "Even with that omission, Lindqvist delivers an indispensable primer for planners and citizens alike, proving that climate adaptation is as much a civic choice as an engineering feat.", comment: "Cierre memorable y equilibrado." }
      ]
    }
  ]
};
