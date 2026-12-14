(function (root) {
  "use strict";

  // Banco extendido 100 % original de Reading & Use of English (nivel MCER B2).
  // 52 ítems · 70 puntos orientativos · 75 minutos.
  // Sin afiliación ni equivalencia oficial con entidades certificadoras.
  const EXTENDED_READING = {
    schemaVersion: 1,
    B2: [
      {
        id: "b2-ext-1",
        title: "B2 · Reading & Use of English Extendido (52 ítems · 70 pts)",
        minutes: 75,
        part1: {
          title: "Parte 1 · Opción múltiple en texto (8 ítems · 1 pt c/u)",
          instruction: "Lee el texto y elige la opción (A, B, C o D) que mejor completa cada hueco.",
          passageTitle: "Shared Workshops in Small Towns",
          passage: [
            "Over the past decade, several regional libraries have quietly added a room full of drills, sewing machines, and soldering irons alongside their bookshelves. Rather [1] ___ leaving expensive equipment idle in private garages, residents borrow what they need for a weekend project and return it on Monday.",
            "Organisers say the main [2] ___ for starting a tool library is rarely financial alone. While saving money matters, many members join because they [3] ___ space at home for bulky saws or ladders. Volunteers inspect each item before it goes back on the shelf, [4] ___ that safety standards remain high.",
            "Getting a workshop off the ground [5] ___ careful planning. Local councils often provide a disused storeroom, while retired technicians [6] ___ their time to show newcomers how to measure accurately or replace a worn belt. Before long, neighbours who had barely spoken [7] ___ advice on repairing chairs or mending winter coats, turning a practical errand into a [8] ___ community habit."
          ],
          items: [
            { num: 1, options: ["than", "as", "from", "instead"], correct: 0 },
            { num: 2, options: ["motive", "outcome", "effect", "source"], correct: 0 },
            { num: 3, options: ["miss", "lack", "fail", "short"], correct: 1 },
            { num: 4, options: ["ensuring", "insisting", "attending", "relying"], correct: 0 },
            { num: 5, options: ["requests", "demands", "commands", "insists"], correct: 1 },
            { num: 6, options: ["offer", "apply", "grant", "afford"], correct: 0 },
            { num: 7, options: ["trade", "change", "swap", "alter"], correct: 2 },
            { num: 8, options: ["steady", "lasting", "heavy", "steep"], correct: 1 }
          ]
        },
        part2: {
          title: "Parte 2 · Completar sin opciones (8 ítems · 1 pt c/u)",
          instruction: "Escribe una sola palabra en cada hueco para completar el texto.",
          passageTitle: "Listening to Night Flight",
          passage: [
            "Long before sunrise, millions of small songbirds cross valleys and coastlines high above sleeping towns. Because they travel in darkness, researchers used to rely mostly on radar screens, [1] ___ showed the size of a flock but could not identify individual species.",
            "In recent years, however, roof-mounted microphones have changed [2] ___ scientists study migration. Many birds emit brief contact calls as they fly, and [3] ___ sound is distinct enough to reveal whether a thrush or a warbler is passing overhead. Even on cloudy nights, when stars are hidden [4] ___ view, acoustic sensors keep recording.",
            "Sorting through thousands of hours of audio used to take months. Today, automated software flags promising clips, [5] ___ volunteers still double-check tricky recordings by ear. Thanks [6] ___ these combined efforts, conservation teams can now map which parks and wetlands matter most [7] ___ exhausted travellers, helping city planners protect habitats [8] ___ might otherwise be overlooked."
          ],
          items: [
            { num: 1, expected: ["which"] },
            { num: 2, expected: ["how"] },
            { num: 3, expected: ["each", "every"] },
            { num: 4, expected: ["from"] },
            { num: 5, expected: ["although", "though", "yet", "but"] },
            { num: 6, expected: ["to"] },
            { num: 7, expected: ["for", "to"] },
            { num: 8, expected: ["that", "which"] }
          ]
        },
        part3: {
          title: "Parte 3 · Formación de palabras (8 ítems · 1 pt c/u)",
          instruction: "Usa la palabra raíz entre paréntesis para formar una palabra que encaje en el hueco.",
          passageTitle: "Packaging Built to Return",
          passage: [
            "Walk into almost any grocery store and you will notice how much packaging is designed for a single, brief journey. Once a parcel is opened, the box or pouch usually becomes [1] ___ (USE) within seconds, even though its material took considerable energy to produce.",
            "A growing group of industrial designers is testing a more [2] ___ (PRACTICE) alternative: standardised containers made to survive dozens of washing cycles. For a return scheme to work, the lids must be [3] ___ (RELY) enough to prevent leaks during delivery, yet simple to open at the kitchen table.",
            "Cost remains a [4] ___ (SIGNIFY) hurdle for small bakeries and corner shops. Collecting empty tubs requires [5] ___ (ADDITION) storage space and a clear schedule for couriers. Still, early trials show surprising [6] ___ (ENTHUSIASTIC) among shoppers once deposit machines are placed near bus stops. With [7] ___ (CARE) labelling and durable materials, everyday errands could gradually produce far less [8] ___ (NECESSARY) waste."
          ],
          items: [
            { num: 1, keyword: "USE", expected: ["useless"] },
            { num: 2, keyword: "PRACTICE", expected: ["practical"] },
            { num: 3, keyword: "RELY", expected: ["reliable"] },
            { num: 4, keyword: "SIGNIFY", expected: ["significant"] },
            { num: 5, keyword: "ADDITION", expected: ["additional"] },
            { num: 6, keyword: "ENTHUSIASTIC", expected: ["enthusiasm"] },
            { num: 7, keyword: "CARE", expected: ["careful"] },
            { num: 8, keyword: "NECESSARY", expected: ["unnecessary"] }
          ]
        },
        part4: {
          title: "Parte 4 · Transformación con palabra clave (6 ítems · 2 pts c/u)",
          instruction: "Completa la segunda oración usando entre 2 y 5 palabras, incluida la palabra clave sin modificar.",
          items: [
            {
              before: "I regret not checking the train timetable before leaving home.",
              keyword: "WISH",
              after: "I ___ the train timetable before leaving home.",
              expected: ["wish i had checked", "wish i'd checked"],
              range: [2, 5]
            },
            {
              before: "The museum was too crowded for us to see the main gallery.",
              keyword: "SO",
              after: "The museum was ___ we could not see the main gallery.",
              expected: ["so crowded that"],
              range: [2, 5]
            },
            {
              before: "Someone will repair the broken bench tomorrow morning.",
              keyword: "HAVE",
              after: "The park will ___ tomorrow morning.",
              expected: ["have the broken bench repaired"],
              range: [2, 5]
            },
            {
              before: "Marta started learning pottery three years ago.",
              keyword: "BEEN",
              after: "Marta ___ pottery for three years.",
              expected: ["has been learning"],
              range: [2, 5]
            },
            {
              before: "It wasn't necessary for you to bring extra chairs.",
              keyword: "NEED",
              after: "You ___ extra chairs.",
              expected: ["didn't need to bring", "did not need to bring"],
              range: [2, 5]
            },
            {
              before: "“Don't forget to label your samples,” the supervisor told the interns.",
              keyword: "REMINDED",
              after: "The supervisor ___ their samples.",
              expected: ["reminded the interns to label"],
              range: [2, 5]
            }
          ]
        },
        part5: {
          title: "Parte 5 · Comprensión de lectura (6 ítems · 2 pts c/u)",
          passageTitle: "Cartographies of Quiet",
          passage: [
            "Every city publishes maps of its bus routes, cycle lanes, and historic districts, yet few municipal archives record how a neighbourhood sounds at seven in the morning. When acoustic researcher Clara Méndez began collecting street recordings in three port cities, she expected traffic to dominate every chart. Instead, she discovered narrow pockets where courtyard walls, dense hedges, and cobblestone alleys reduced engine roar to a distant hum, creating unexpected refuges just steps away from busy avenues.",
            "Méndez's project relies on portable recorders carried by volunteers rather than fixed sensors mounted on lampposts. Walking a route on foot captures subtle shifts that stationary microphones miss: the sudden echo under a railway arch, the soft rustle of plane trees after rain, or the sharp clatter of metal shutters opening at dawn. Volunteers also jot down how they felt at each corner, pairing decibel figures with human impressions of comfort or fatigue.",
            "Not everyone welcomed the early drafts of her acoustic maps. Several shopkeepers worried that labelling a square as noisy might discourage outdoor diners, while some residents feared quiet streets would attract unwanted development. Méndez responded by removing rankings that pitted districts against one another. Instead of grading streets as good or bad, the updated atlas highlights what makes a place feel restful—such as benches sheltered from wind or fountains that mask passing scooters.",
            "Urban planners have begun consulting the atlas when redesigning schoolyards and bus shelters. A modest shift in layout, such as placing a timber screen beside a playground or resurfacing a steep lane with porous stone, can lower perceived stress without silencing the city altogether. As Méndez often notes, a lively town does not need library silence; it simply needs moments where conversation does not require shouting."
          ],
          questions: [
            [
              "What surprised Clara Méndez during her first recordings in port cities?",
              [
                "Traffic noise was louder near courtyards than on main avenues.",
                "Quiet spaces existed very close to heavy traffic.",
                "Municipal archives already held detailed sound maps.",
                "Port cities were quieter overall than inland towns."
              ],
              1
            ],
            [
              "Why does Méndez prefer volunteers with portable recorders over fixed sensors?",
              [
                "Fixed sensors are too expensive for municipal budgets.",
                "Walking captures changing acoustics and personal reactions.",
                "Lamppost microphones cannot operate in rainy weather.",
                "Volunteers can edit out unwanted street conversations."
              ],
              1
            ],
            [
              "What concern did local business owners express about the early maps?",
              [
                "Customers might avoid areas marked as loud.",
                "Volunteers were recording inside private cafés.",
                "The maps failed to show popular dining districts.",
                "Decibel measurements were technically inaccurate."
              ],
              0
            ],
            [
              "How did Méndez address criticism of her initial atlas?",
              [
                "She limited access to city officials only.",
                "She removed comparative scores between neighbourhoods.",
                "She replaced volunteer notes with traffic statistics.",
                "She excluded commercial squares from the survey."
              ],
              1
            ],
            [
              "According to the fourth paragraph, what practical impact has the atlas had?",
              [
                "Heavy trucks have been banned near primary schools.",
                "Planners use it to adjust materials and layouts in public spaces.",
                "Older bus shelters have all been rebuilt with glass walls.",
                "Playgrounds are now located indoors away from streets."
              ],
              1
            ],
            [
              "What does Méndez conclude about urban noise in the final sentence?",
              [
                "Cities should aim for complete silence in residential zones.",
                "Public fountains are ineffective at masking scooter noise.",
                "A healthy city balances liveliness with comfortable acoustic breaks.",
                "Conversations outdoors are impossible without timber screens."
              ],
              2
            ]
          ]
        },
        part6: {
          title: "Parte 6 · Texto con párrafos extraídos (6 ítems · 2 pts c/u)",
          instruction: "Lee el artículo y elige qué párrafo (A–G) encaja en cada hueco [1]–[6]. Hay un párrafo extra que no usarás.",
          passageTitle: "Opening the Buried Streams",
          passage: [
            "Beneath the paved squares of many industrial cities run rivers that residents rarely know exist. During the nineteenth century, engineers enclosed dozens of small streams in brick culverts to make room for factories and tram lines.",
            "[1] ___",
            "Today, however, urban hydrologists are reversing that trend through a practice known as daylighting—lifting concrete slabs to bring buried watercourses back to the surface. When heavy summer storms hit, wide open channels can absorb sudden surges far more safely than rigid underground pipes.",
            "[2] ___",
            "Beyond flood control, restored streams quickly alter the microclimate of dense neighbourhoods. Moving water cools surrounding air on hot afternoons, while planted banks provide shade and shelter for insects and wading birds.",
            "[3] ___",
            "Even so, uncovering a river in the middle of a built-up district is rarely straightforward. Utility cables, gas mains, and old cellar walls often crisscross the historic path of the stream, forcing engineers to negotiate every metre.",
            "[4] ___",
            "To keep costs manageable, several municipalities pair river restoration with scheduled roadworks. If an avenue already needs new drainage or paving, opening the surface once avoids tearing up the same street twice.",
            "[5] ___",
            "Community involvement also shapes whether a reopened stream thrives after construction crews leave. Local schools adopt short stretches for water-quality testing, and neighbourhood associations help choose where footbridges and benches belong.",
            "[6] ___",
            "What once seemed an eccentric idea among landscape architects is now becoming standard civic maintenance—turning forgotten drains into living corridors that connect parks across the city."
          ],
          pool: [
            { label: "A", text: "In one riverside district, volunteers even painted ceramic tiles showing the names of fish that had returned within two seasons of the concrete being removed." },
            { label: "B", text: "At the time, hiding water underground looked like progress: it reduced foul odours from workshops and created flat ground for rapid building." },
            { label: "C", text: "Because pipes fill quickly and push water downstream at high speed, intense rainfall frequently overwhelms older drains and floods basements." },
            { label: "D", text: "Mapping these hidden obstacles can take longer than the excavation itself, especially when century-old blueprints are incomplete or missing." },
            { label: "E", text: "Deep-sea ports, by contrast, depend on dredging equipment to keep cargo channels clear for large container vessels." },
            { label: "F", text: "Residents soon notice the difference, swapping detours along noisy ring roads for morning walks beside reeds and stepping stones." },
            { label: "G", text: "Coordinating budgets across transport and water departments therefore turns an ambitious ecological project into a practical infrastructure upgrade." }
          ],
          items: [
            { num: 1, expected: "B" },
            { num: 2, expected: "C" },
            { num: 3, expected: "F" },
            { num: 4, expected: "D" },
            { num: 5, expected: "G" },
            { num: 6, expected: "A" }
          ]
        },
        part7: {
          title: "Parte 7 · Emparejamiento múltiple (10 ítems · 1 pt c/u)",
          instruction: "Lee las descripciones de cuatro oficios de restauración (A–D) y elige qué texto corresponde a cada enunciado.",
          passageTitle: "Four Crafts of Patient Repair",
          texts: [
            {
              label: "A",
              heading: "Clockmaking · Tomás Herrera",
              body: "When an antique mantle clock arrives on my bench, I resist the urge to wind it right away. Old dust mixed with dried oil acts like grinding paste on brass gears. First I photograph every wheel so nothing goes back in the wrong order, then I soak the dismantled parts in a gentle bath. Most clients assume a stopped clock needs an expensive replacement spring, yet nine times out of ten a single bent pivot or crooked hand is to blame. The hardest part is waiting a full week after reassembly to regulate the pendulum; rushing that final step only guarantees the clock will lose minutes again by next month."
            },
            {
              label: "B",
              heading: "Bookbinding · Nadia Kowalski",
              body: "People bring me family cookbooks held together by brittle tape and sentimental value. Removing sticky tape without tearing fragile paper takes longer than sewing a new spine. I match the weight and grain of fresh linen thread to the original binding so the pages open flat without straining the margins. Unlike modern glued paperbacks that split after a few readings, a stitched volume is built to be taken apart and repaired again decades later. What surprises visitors most is my press: a heavy cast-iron screw from the 1920s that still applies even pressure far better than any lightweight clamp."
            },
            {
              label: "C",
              heading: "Stringed Instrument Repair · Owen Vance",
              body: "A hairline crack on a wooden guitar top looks minor, yet changes in humidity can widen it overnight. Before touching glue, I place the instrument in a controlled cabinet for several days until the timber settles to a stable moisture level. I use warm hide glue rather than synthetic resin because a future repairer can soften it cleanly with steam and a thin palette knife. Musicians are often anxious about visible marks, so I explain that a sound structural repair matters more than hiding every trace of age. A well-repaired instrument should keep its voice first and its polish second."
            },
            {
              label: "D",
              heading: "Stained Glass · Claire Beaumont",
              body: "Lead strips holding stained-glass panels together gradually stretch under their own weight, causing windows to bow outward after eighty or ninety years. When I lift a panel out of a stone frame, I lay a full-size rubbing on paper to record the exact geometry of every coloured piece. Replacing fractured glass requires hunting through boxes of salvaged sheets because modern tints rarely match nineteenth-century pigments. Once soldered, the panel is waterproofed with linseed putty brushed into the joints—a messy job that smells strongly of chalk and oil, yet keeps rain out for another century."
            }
          ],
          items: [
            { prompt: "mentions deliberately delaying a test run until the mechanism is clean", expected: "A" },
            { prompt: "prefers a traditional adhesive because it allows future disassembly", expected: "C" },
            { prompt: "notes that removing earlier amateur fixes takes the most time", expected: "B" },
            { prompt: "creates a paper template to preserve the exact layout before dismantling", expected: "D" },
            { prompt: "explains why a heavy piece of old equipment outperforms modern tools", expected: "B" },
            { prompt: "warns against impatience during the final adjustment phase", expected: "A" },
            { prompt: "stores items in a climate-regulated space prior to starting work", expected: "C" },
            { prompt: "keeps spare historical materials because new versions look different", expected: "D" },
            { prompt: "points out that clients often overestimate how serious the fault is", expected: "A" },
            { prompt: "prioritises acoustic performance over a flawless surface appearance", expected: "C" }
          ]
        }
      }
    ]
  };

  root.ReadBookExtendedReading = EXTENDED_READING;
})(typeof window !== "undefined" ? window : globalThis);
