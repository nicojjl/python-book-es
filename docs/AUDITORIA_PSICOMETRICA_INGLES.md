# Auditoría y Mejora Psicométrica del Banco de Inglés (A1–C2)

**Archivos actualizados:** `ingles/js/exam-reading-part5.js`, `ingles/js/exam-bank.js`.  
**Validadores ejecutados:** `node ingles/tools/validate-exams.mjs` y `node ingles/tools/test-exam-workspace.mjs` (100 % aprobados).

## 1. Resumen de métricas psicométricas (Antes vs. Después)

| Métrica | Antes | Después | Objetivo |
| :--- | :---: | :---: | :---: |
| **Part 5: clave como opción más larga** | 38 / 54 (**70,4 %**) | 12 / 54 (**22,2 %**) | ≤ 35 % |
| **Part 5: distribución de posiciones (A/B/C/D)** | `17 / 14 / 13 / 10` | **`14 / 13 / 13 / 14`** | Equilibrada |
| **Part 5: mayor solapamiento literal único en la clave** | > 30 % | 8 / 54 (**14,8 %**) | Mínimo |
| **Lectura corta (`read`): clave más larga** | 13 / 18 (**72,2 %**) | 4 / 18 (**22,2 %**) | ≤ 35 % |
| **Lectura corta (`read`): posiciones (A/B/C)** | `7 / 7 / 4` (6/12 A en subset) | **`6 / 6 / 6`** | Equilibrada |
| **Listening MCQ (`listen`): clave más larga** | 15 / 18 (**83,3 %**) | 2 / 18 (**11,1 %**) | ≤ 35 % |
| **Listening MCQ (`listen`): posiciones (A/B/C)** | `7 / 6 / 5` | **`6 / 6 / 6`** | Equilibrada |
| **Use of English (`grammar`): posiciones (A/B/C/D)** | `4 / 6 / 6 / 2` | **`5 / 5 / 4 / 4`** | Equilibrada |

## 2. Revisión independiente de unicidad de clave y validadores

- `node ingles/tools/validate-exams.mjs`: verifica estructura de los 6 niveles, 18 versiones, 9 textos Parte 5, unicidad de opciones, rango de índices, rango de palabras y palabra clave en `transform`, y presencia en transcripción de `listen`. **Resultado:** `✅ validate-exams OK`.
- `node ingles/tools/test-exam-workspace.mjs`: verifica 17 pruebas de integración y calificación (`grade()`). **Resultado:** `✅ test-exam-workspace OK`.
- **Revisión independiente ítem por ítem (108 MCQ + 54 abiertos):** cada ítem posee **una única respuesta defendible**. En `transform`, se respetó la restricción de no contraer la palabra clave (`MIGHT` en `B2[2]`) y se mantuvo `C1[2]` (`wish i had turned`) como ancla declarada en `test-exam-workspace.mjs:604`.

## 3. Calibración lingüística por nivel (`NGSL 1.2`, `NGSL-GR 1.0`, `NAWL 1.2`)

| Bloque / Nivel | Palabras promedio | Longitud media de frase | Cobertura NGSL 1.2 | Cobertura NGSL-GR 1.0 (+NAWL) | Observación de vocabulario fuera de lista |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **A1** (`read` / `listen`) | 18 / 21 | 6,0 / 7,9 pal. | 77,8 % / 88,9 % | 94,4 % / 100 % | Nombres propios (`anna's`, `joe's`) y `schoolbag` |
| **A2** (`read` / `listen`) | 32 / 28 | 10,6 / 8,3 pal. | 86,3 % / 83,1 % | 95,8 % / 96,4 % | `westfield`, `beginners`, `metres`, `bookshop`, `o'clock` |
| **B1** (`read` / `listen`) | 44 / 29 | 10,9 / 12,3 pal. | 91,6 % / 88,4 % | 99,2 % / 98,8 % | `optional`, `centre` (nivel B1 sólido) |
| **B2** (`Part 5` / `read` / `listen`) | 244 / 64 / 38 | 14,4 / 16,1 / 12,6 pal. | 94,3 % / 93,8 % / 99,1 % | 97,2 % / 96,4 % / 100 % | `carpenter`, `borrowers`, `uneven`, `councillors`, `seedlings`, `solitary` |
| **C1** (`Part 5` / `read` / `listen`) | 259 / 63 / 37 | 15,3 / 14,6 / 12,2 pal. | 94,2 % / 92,6 % / 92,7 % | 97,0 % / 97,4 % / 94,5 % | `inconvenient`, `unrealistic`, `indispensable`, `contestable`, `brevity`, `proxy`, `invalidate` |
| **C2** (`Part 5` / `read` / `listen`) | 264 / 69 / 41 | 15,8 / 17,3 / 15,4 pal. | 88,9 % / 89,9 % / 88,6 % | 94,5 % / 93,2 % / 95,9 % | `eccentric`, `indulgences`, `scarce`, `archivist`, `artefact`, `evidential`, `rescind`, `expendable` |

> **Nota de calibración:** la longitud de frase entre B2 (`14,4`) y C1 (`15,3`) es cercana, pero C1 y especialmente C2 aumentan de forma clara la densidad conceptual y el léxico fuera de NGSL básica (`88,9 %` en C2 vs. `94,3 %` en B2).

## 4. Justificación psicométrica de los 108 ítems de opción múltiple

### 4.1. Parte 5 (`ingles/js/exam-reading-part5.js` — 54 ítems)

#### B2[0] — The library's second shelf

- **B2[0] Q1** (*Why does the author mention the retired carpenter?*) — **Clave A** (`To illustrate a motive besides saving money`): El carpintero ya tenía tres taladros; pidió uno ligero para enseñar a su nieta, ilustrando un motivo distinto al ahorro.
  - *B* (`To show the first items were expensive`): No sugiere que los artículos fueran caros.
  - *C* (`To explain why staff were trained`): El empleado ya sabía explicar el uso; no se menciona su capacitación por esto.
  - *D* (`To criticise the age limit`): No hay límite de edad criticado en el texto.
- **B2[0] Q2** (*What caused some borrowers to make two trips?*) — **Clave B** (`Items shown online could still be out of use.`): La página mostraba herramientas en reparación como listadas, haciendo que algunos fueran dos veces en vano.
  - *A* (`They misunderstood the return policy on tools.`): El problema era el catálogo de disponibilidad, no las normas de devolución.
  - *C* (`Staff refused to reserve tools for more than a day.`): No se dice que el personal se negara a reservar.
  - *D* (`They needed help operating the sewing machines.`): No hicieron dos viajes por falta de instrucciones de uso.
- **B2[0] Q3** (*What did the library change before buying anything more?*) — **Clave D** (`Details on the online catalogue`): Antes de comprar más herramientas, añadieron la fecha prevista de devolución y advertencias en la página de reservas.
  - *A* (`The schedule for repairing broken tools`): No cambiaron el calendario de reparaciones.
  - *B* (`The selection of drills kept on the shelf`): No ampliaron la variedad de taladros primero.
  - *C* (`The number of employees working at weekends`): No contrataron más personal.
- **B2[0] Q4** (*Why did the librarian wait before judging the tents?*) — **Clave C** (`Seasonal shifts could change demand.`): Las tiendas de campaña no salían en invierno y se reservaron todas en verano: la demanda dependía de la estación.
  - *A* (`Replacement tents were still arriving from suppliers.`): No se esperaba la llegada de tiendas nuevas.
  - *B* (`The councillors had not yet voted on the budget.`): Los concejales querían criticar la compra, no faltaba votación.
  - *D* (`A different library had asked to borrow the equipment.`): Ninguna otra biblioteca pidió el equipo.
- **B2[0] Q5** (*What is the author's final view of the scheme?*) — **Clave A** (`Its worth includes practical guidance.`): Concluye que una buena colección solo funciona si va acompañada de información clara y asesoramiento práctico cercano.
  - *B* (`It should concentrate mainly on expensive household goods.`): No propone limitarse a bienes caros.
  - *C* (`It works best when borrowers already have some experience.`): Al contrario: valora poder probar algo nuevo con ayuda.
  - *D* (`It is principally a cheaper substitute for local shops.`): Superó su idea inicial de que era solo un sustituto barato de las tiendas.
- **B2[0] Q6** (*Which title would also fit the passage?*) — **Clave D** (`Making shared tools genuinely accessible`): Resume el eje del texto: pasar de tener herramientas guardadas a hacerlas realmente utilizables y accesibles.
  - *A* (`The case against lending seasonal gear`): El texto defiende prestar equipo estacional, no lo contrario.
  - *B* (`How to make visitors borrow more items`): No es un manual genérico para aumentar préstamos.
  - *C* (`Replacing trained library staff members`): Valora al personal capacitado, no propone reemplazarlo.

#### B2[1] — The bench in the shade

- **B2[1] Q1** (*Why was the shaded area first chosen for removal?*) — **Clave B** (`It produced less food.`): Los bancales soleados producían más kilos los viernes, por lo que los bancales a la sombra parecían prescindibles.
  - *A* (`The shelter was damaged.`): No había ningún refugio dañado.
  - *C* (`Residents complained about the tree.`): Nadie se quejó del árbol.
  - *D* (`The beds were hard to reach.`): No eran difíciles de alcanzar.
- **B2[1] Q2** (*What evidence did the volunteer initially suggest gathering?*) — **Clave A** (`Observing daily activity there`): El voluntario pidió observar el jardín una tarde cualquiera antes de decidir.
  - *B* (`Comparing harvest records from other shared gardens`): No pidió registros de otros huertos.
  - *C* (`Checking whether the local shop sold enough tools`): No pidió comprobar inventarios de tiendas.
  - *D* (`Asking the food bank to reduce its weekly demand`): No pidió al banco de alimentos reducir su demanda.
- **B2[1] Q3** (*Why did crop weights remain useful?*) — **Clave D** (`Charity deliveries relied on those figures.`): El banco de alimentos organizaba sus entregas semanales a partir del peso de la cosecha.
  - *A* (`Members wanted to compete.`): No se usaban para competir entre equipos.
  - *B* (`The sunny plots needed funding.`): No financiaban parcelas soleadas.
  - *C* (`A rule set a minimum weight.`): No existía un mínimo legal de planificación.
- **B2[1] Q4** (*What did the second record track?*) — **Clave C** (`Ongoing group attendance`): El segundo registro contabilizaba cuántos grupos seguían activos mes a mes.
  - *A* (`Which tools were borrowed most often`): No registraba préstamos de herramientas.
  - *B* (`When the summer fruit was ready to pick`): No registraba fechas de maduración de fruta.
  - *D* (`What the committee spent on storage`): No registraba gastos de almacenamiento.
- **B2[1] Q5** (*How does the writer present the new storage location?*) — **Clave A** (`An awkward yet acceptable trade-off`): Dejó menos espacio para entregas, pero los jardineros aceptaron la molestia para preservar el rincón sombreado.
  - *B* (`A completely satisfactory solution for everyone`): Aclara explícitamente que no hubo compromiso perfecto.
  - *C* (`A temporary failure that required a second vote`): No fue un fracaso temporal.
  - *D* (`The volunteer's preferred option from the start`): Fue una solución de compromiso, no la primera opción.
- **B2[1] Q6** (*What is the main lesson?*) — **Clave D** (`Key figures can overlook vital uses.`): La métrica visible (kilos) ocultaba prácticas esenciales (acogida, préstamo, aprendizaje) que sostenían la comunidad.
  - *A* (`Volunteer work should replace all Friday crop records.`): El texto mantiene los registros de cosecha.
  - *B* (`A shared garden needs enough room for delivery vans.`): El problema era espacio de entrega, no estacionamiento general.
  - *C* (`Storage decisions should always be made in winter.`): No recomienda tomar decisiones en invierno.

#### B2[2] — A room for thinking

- **B2[2] Q1** (*What assumption did the original sign reflect?*) — **Clave B** (`Quiet tasks are usually solitary.`): El cartel mostraba a una persona sola, reflejando la idea de que el trabajo silencioso es individual.
  - *A* (`Groups preferred online calls.`): No habla de preferencias por reuniones en línea.
  - *C* (`Visitors struggled to find it.`): No sugiere dificultad para encontrar la sala.
  - *D* (`Staff had to book early.`): No trata sobre reservas anticipadas en el cartel.
- **B2[2] Q2** (*What surprised the writer about the meeting?*) — **Clave C** (`A usually quiet colleague shaped the plan.`): Un colega que casi nunca intervenía en la sala habitual propuso el plan que el equipo adoptó.
  - *A* (`There was no need for a chair to guide discussion.`): Sí hubo un moderador (chair) que daba un minuto de silencio.
  - *B* (`The discussion ended much earlier than expected.`): No menciona que terminara antes.
  - *D* (`Everybody had written a detailed proposal beforehand.`): Leían un documento breve antes de hablar, no escribieron propuestas todos.
- **B2[2] Q3** (*Why were the times displayed by the door?*) — **Clave B** (`Online checks had dropped.`): Algunos empleados habían dejado de revisar la página de reservas en línea.
  - *A* (`Managers wanted to ban phone use in the room.`): No se prohibieron las llamadas telefónicas.
  - *C* (`The booking system could not reserve team meetings.`): El sistema en línea sí funcionaba.
  - *D* (`Visitors to the building lacked internet access.`): No faltaba acceso a internet.
- **B2[2] Q4** (*What replaced the proposal to exclude groups?*) — **Clave A** (`Split time slots by use`): En lugar de vetar grupos, dividieron los bloques horarios entre reuniones y uso individual.
  - *B* (`A second meeting room on another floor`): No habilitaron una segunda sala.
  - *C* (`A strict rule limiting each meeting's length`): No limitaron la duración de cada reunión.
  - *D* (`A requirement to rely on written communication`): No exigieron comunicación exclusivamente escrita.
- **B2[2] Q5** (*Which objection remained after the change?*) — **Clave D** (`Phone calls still broke the silence.`): Aún ocurrían entrevistas telefónicas que rompían el silencio para todos.
  - *A* (`Nobody cleared the chairs after finishing work.`): Mover las sillas tomaba tiempo, no dice que nadie las ordenara.
  - *B* (`Managers could not find participants on time.`): No faltaban participantes.
  - *C* (`Signs were removed from the door without warning.`): Nadie retiró los carteles.
- **B2[2] Q6** (*What is the text mainly about?*) — **Clave C** (`One space serving two compatible needs`): Muestra cómo una sala pensada para silencio individual terminó sirviendo a dos formas compatibles de concentración.
  - *A* (`How to make company meetings much shorter`): No busca acortar reuniones.
  - *B* (`Why solitary work is less productive for teams`): No afirma que el trabajo solitario sea menos productivo.
  - *D* (`The cost of adapting a large company building`): No trata sobre costes de reforma.

#### C1[0] — Who benefited from opening late?

- **C1[0] Q1** (*What makes the initial attendance pattern inconvenient?*) — **Clave B** (`Overall attendance stayed flat.`): Las visitas nocturnas compensaron casi exactamente la caída diurna, dejando el volumen total sin el aumento prometido.
  - *A* (`The count could not be repeated.`): El conteo sí era reproducible.
  - *C* (`Evening rooms were overcrowded.`): No reporta saturación nocturna.
  - *D* (`Too few volunteers spoke.`): Entrevistaron visitantes fuera del museo, no voluntarios.
- **C1[0] Q2** (*What is the writer's point about shifts?*) — **Clave D** (`Steady totals can mask broader reach.`): Aunque el total semanal no varió, los trabajadores por turnos ganaron acceso real que antes no tenían.
  - *A* (`Employers should advertise local museum exhibitions.`): No pide publicidad en empresas.
  - *B* (`Evening visitors are almost impossible to identify.`): Sí identificaron a los visitantes mediante entrevistas.
  - *C* (`Only residents in shift work benefit from access.`): No afirma que solo los trabajadores se beneficien.
- **C1[0] Q3** (*Why mention the café?*) — **Clave A** (`To question claims about exhibition popularity`): Algunos entraban al museo solo para esperar el autobús tras cambios en un café cercano; eso impide atribuir toda visita al atractivo de la muestra.
  - *B* (`To show that counting evening visits is illegitimate`): Retuvieron las visitas en el conteo, no las tacharon de ilegítimas.
  - *C* (`To argue in favour of opening a second city museum`): No propone abrir otro museo.
  - *D* (`To explain the wording of the promotional poster`): No explica el diseño del cartel.
- **C1[0] Q4** (*What is implied about the director's later claim?*) — **Clave C** (`It sets out a narrower, firmer case.`): Al defender solo el acceso a grupos antes excluidos, formula un logro más modesto pero sostenible ante preguntas.
  - *A* (`It was phrased to be deliberately untestable.`): Es más fácil de defender, no intestable.
  - *B* (`It depended on steadily increasing evening attendance.`): No dependía de subir el total nocturno.
  - *D* (`It would make the whole project much cheaper to run.`): Solo deja abierta la posibilidad de otra medida más barata, no que esta lo sea.
- **C1[0] Q5** (*Where does the author locate the decisive issue?*) — **Clave A** (`In clarifying what the scheme was for`): Sostiene que los objetivos de la ampliación debían definirse antes de pretender que los datos zanjasen el debate.
  - *B* (`In competing shift schedules`): Los turnos explican quién vino, no la cuestión metodológica decisiva.
  - *C* (`In measuring display satisfaction`): No trata de encuestas de satisfacción.
  - *D* (`In separating locals from tourists`): No contrapone residentes con turistas.
- **C1[0] Q6** (*What is the author's attitude towards the extension?*) — **Clave B** (`Cautious support for the access claim`): Respalda con matices el argumento de acceso, aunque critica la campaña inicial y sugiere alternativas más baratas.
  - *A* (`Unqualified endorsement of the original campaign`): No respalda sin reservas la campaña promocional.
  - *C* (`Regret that the project did not end sooner`): No lamenta que continuara el proyecto.
  - *D* (`Complete dismissal of all attendance evidence`): No descarta toda la evidencia de asistencia.

#### C1[1] — Expertise at the table

- **C1[1] Q1** (*Why is the editorial's complaint misleading?*) — **Clave C** (`Choosing a site involves value trade-offs.`): El editorial mezcló dos preguntas distintas: estimar costes es técnico, pero elegir ubicación implica juicios de valor.
  - *A* (`The commission wanted one site.`): La comisión no pidió inicialmente una sola ubicación obligatoria.
  - *B* (`She had already named a site.`): La ingeniera rechazó precisamente recomendar ubicación.
  - *D* (`Costs were easy to calculate.`): No afirma que los costes fueran fáciles de calcular.
- **C1[1] Q2** (*Why did the chair's distinction fail to remain tidy?*) — **Clave B** (`Measuring delay already assumed priorities.`): Incluso definir desde dónde medir la demora ya suponía decidir qué importaba más para los vecinos.
  - *A* (`None of the local residents could read the map.`): No faltaba lectura de mapas.
  - *C* (`The available budget made the crossing impossible.`): El presupuesto no hizo imposible el cruce.
  - *D* (`Technical experts were allowed to speak twice.`): No hubo queja por turnos dobles de expertos.
- **C1[1] Q3** (*What did the second calculation reveal?*) — **Clave D** (`Starting-point rules swung the figures.`): Calcular desde la puerta o desde la parada arrojó una diferencia mayor que la existente entre ubicaciones candidatas.
  - *A* (`One candidate location was clearly much cheaper.`): No probó que un sitio fuera claramente más barato.
  - *B* (`The official map lacked any usable traffic data.`): El mapa sí tenía datos, pero no zanjaba el criterio.
  - *C* (`Residents agreed on whose journey mattered most.`): Los vecinos discrepaban sobre qué tiempo debía contar.
- **C1[1] Q4** (*What does asking for consequences mean here?*) — **Clave A** (`Mapping outcomes under each option`): Pedir consecuencias significa pedir qué resultados esperar bajo cada alternativa para que el público decida.
  - *B* (`Letting the engineer decide the final public vote`): Deja la decisión en el público, no en la ingeniera.
  - *C* (`Preventing residents from expressing local priorities`): No impide expresar prioridades; las hace visibles.
  - *D* (`Choosing the option with the fewest cost predictions`): No busca minimizar el número de predicciones.
- **C1[1] Q5** (*Which description best reflects the writer's view of expertise?*) — **Clave D** (`Essential for informing public choices`): El autor afirma que la pericia técnica no es prescindible: informa las consecuencias para que el juicio público decida.
  - *A* (`Precise in method yet invariably biased`): No la tacha de invariablemente sesgada.
  - *B* (`Helpful mainly for setting a construction budget`): No la reduce a presupuestar.
  - *C* (`An adequate substitute for deciding public priorities`): Niega que sustituya la decisión sobre prioridades.
- **C1[1] Q6** (*What is the function of the last sentence?*) — **Clave C** (`It keeps accountability with decision-makers.`): La última frase subraya que la responsabilidad de elegir siguió recayendo visiblemente en quienes deciden.
  - *A* (`It admits that there was no final public decision.`): No admite ausencia de decisión.
  - *B* (`It blames local residents for hiding the outcome.`): No culpa a los vecinos de ocultar resultados.
  - *D* (`It claims public responsibility had been transferred.`): Afirma lo opuesto: la responsabilidad no se transfirió al experto.

#### C1[2] — Less to read, or less to check?

- **C1[2] Q1** (*Why were the survey results surprising?*) — **Clave C** (`Readers missed notes they seldom opened.`): Sorprendió que los lectores protestaran por la desaparición de notas que casi nunca abrían.
  - *A* (`Regulars wanted technical texts.`): No preferían artículos más técnicos.
  - *B* (`People clicked links more often.`): No trata de mayor tasa de clics tras el cambio.
  - *D* (`Most respondents wanted longer pieces.`): Sí valoraron los resúmenes más cortos.
- **C1[2] Q2** (*What value did the notes add before they were clicked?*) — **Clave A** (`They kept claims open to scrutiny.`): Su mera disponibilidad hacía que las afirmaciones fueran impugnables y verificables.
  - *B* (`They displayed all methodological details in full.`): No mostraban toda la metodología sin abrirlas.
  - *C* (`They ensured that no published claim could be wrong.`): No garantizaban infalibilidad.
  - *D* (`They shortened the overall length of the briefing.`): Las notas no acortaban el boletín.
- **C1[2] Q3** (*What purpose does the example of a shared statistic serve?*) — **Clave B** (`It shows why tracing sources matters.`): Muestra en concreto que seguir la fuente permitió descubrir que el resumen había fusionado categorías distintas.
  - *A* (`It argues that statistics are unsuitable for briefings.`): No rechaza usar estadísticas.
  - *C* (`It shows that endnotes cause distorted summaries.`): No culpa a las notas de distorsionar el resumen.
  - *D* (`It explains why the newsletter became so popular.`): No explica la popularidad del boletín.
- **C1[2] Q4** (*What problem persists after sources are restored?*) — **Clave D** (`Some readers still need help judging data.`): Quienes tienen menos tiempo o pericia siguen necesitando ayuda editorial para detectar dónde hay incertidumbre.
  - *A* (`The notes are impossible to consult individually.`): Sí se podían revelar individualmente.
  - *B* (`The briefing takes much longer for everyone to read.`): Solo la ruta lenta lleva más tiempo.
  - *C* (`The editorial staff must remove uncertain results.`): No propone eliminar resultados inciertos.
- **C1[2] Q5** (*What does the editor want to preserve when shortening a text?*) — **Clave A** (`A way for readers to check claims`): Quiere mantener viva la capacidad del lector para reabrir y comprobar una afirmación.
  - *B* (`The original word count`): No busca conservar la extensión original.
  - *C* (`Every link used in research`): No exige incluir cada enlace de investigación.
  - *D* (`Initial reader agreement`): No busca acuerdo acrítico.
- **C1[2] Q6** (*What distinction structures the last paragraph?*) — **Clave C** (`Layout simplicity versus access to proof`): Distingue la limpieza visual de la página frente a conservar el acceso a la evidencia que respalda el texto.
  - *A* (`Editorial skill versus long-term reader commitment`): No contrapone habilidad editorial con compromiso del lector.
  - *B* (`Online newsletter writing versus printed writing`): No compara formato digital e impreso.
  - *D* (`Statistical tables versus personal accounts`): No contrapone estadística y relato personal.

#### C2[0] — The value of an afternoon

- **C2[0] Q1** (*What assumption does the first paragraph primarily question?*) — **Clave B** (`Treating repair time solely as a loss`): Cuestiona restar automáticamente el tiempo de reparación como un coste puro sin considerar su valor formativo o placentero.
  - *A* (`That owners can learn complex technical skills`): No cuestiona que los dueños aprendan habilidades.
  - *C* (`That the price of replacement is easily measurable`): No cuestiona la medición del precio de reemplazo.
  - *D* (`That spare parts directly affect the repair rate`): No niega el efecto de los repuestos en la tasa de reparación.
- **C2[0] Q2** (*What qualification does the second paragraph introduce?*) — **Clave D** (`Valuing a task does not excuse needless hurdles.`): Matiza que disfrutar una actividad no vuelve aceptables los obstáculos evitables (como buscar un repuesto básico).
  - *A* (`Enjoyment erases opportunity cost.`): Niega explícitamente que el disfrute anule el coste de oportunidad.
  - *B* (`Only trained staff should repair.`): No reserva la reparación a profesionales.
  - *C* (`The first method was useless.`): No califica el primer método de completamente inútil.
- **C2[0] Q3** (*What consequence of the regulation concerns the author?*) — **Clave A** (`Firms still controlled who could act alone.`): Le preocupa que la excepción de seguridad diera al fabricante el poder de decidir quién puede actuar con autonomía.
  - *B* (`Manufacturers could no longer supply workshops.`): Los talleres independientes sí podían pedir piezas.
  - *C* (`Customers were legally obliged to repair every item.`): No obligaba a los clientes a reparar todo.
  - *D* (`The safety exception made all home repairs unsafe.`): No afirma que las reparaciones domésticas fueran inseguras.
- **C2[0] Q4** (*What does the author mean by ‘the freedom people want’?*) — **Clave C** (`Choosing to rely on trusted specialists`): Incluye la libertad de contar con un servicio profesional fiable cuando uno no quiere encargarse personalmente.
  - *A* (`Permission to ignore household repairs altogether`): No es permiso para descuidar reparaciones.
  - *B* (`A guaranteed supply of free professional labour`): No promete trabajo profesional gratuito.
  - *D* (`A legal right to buy the same part as anyone else`): El párrafo distingue cuándo se busca servicio experto vs. autonomía.
- **C2[0] Q5** (*What does the author ask evaluators to clarify?*) — **Clave D** (`Which form of autonomy a policy serves`): Pide aclarar qué tipo de autonomía o libertad pretende ampliar la evaluación en cada caso.
  - *A* (`Whether access to repairs has any real cost`): No pregunta si el acceso carece de coste.
  - *B* (`How many workshops meet the same safety standard`): No pide contar talleres certificados.
  - *C* (`Why waiting for a spare part may feel rewarding`): No pide explicar por qué esperar un repuesto sería grato.
- **C2[0] Q6** (*What is the passage's overall approach?*) — **Clave A** (`It refines measurement without rejecting it.`): Critica una métrica simplista, pero aboga por una evaluación más matizada, no por abandonar la medición.
  - *B* (`It proposes a uniform definition of repair value.`): Rechaza precisamente una definición única.
  - *C* (`It presents professional help as a loss of independence.`): Presenta el servicio fiable como una forma posible de libertad.
  - *D* (`It treats regulation mainly as a question of price.`): No reduce la regulación a precios.

#### C2[1] — The page that was not collected

- **C2[1] Q1** (*Why does the archivist call the apparent continuity an artefact?*) — **Clave B** (`Files came from a narrow official channel.`): La aparente continuidad refleja que solo se recogieron actas de oficina, omitiendo debates informales clave.
  - *A* (`Papers had been redated.`): No habían sido fechados de nuevo.
  - *C* (`Members changed the order.`): No se alteró el orden deliberadamente.
  - *D* (`Nothing existed in writing.`): Las recomendaciones sí existían por escrito.
- **C2[1] Q2** (*What risk attends the new interviews?*) — **Clave D** (`Editors may mistake later meaning for event sequence.`): Un recuerdo vívido sirve para entender qué significó el debate años después, pero puede inducir a error sobre la cronología exacta.
  - *A* (`They would reproduce the committee minutes word for word.`): No reproducen las actas palabra por palabra.
  - *B* (`They would prove too vague to publish in the archive.`): No son demasiado vagas para publicarse.
  - *C* (`Participants might make the archive fully searchable.`): No es un riesgo que el archivo sea buscable.
- **C2[1] Q3** (*Why did the archivist resist an appendix?*) — **Clave A** (`It risked ranking testimony below files.`): Relegar las entrevistas a un apéndice habría convertido una diferencia de función probatoria en una jerarquía de importancia.
  - *B* (`It would needlessly duplicate the main catalogue.`): No duplicarían el catálogo.
  - *C* (`Interviewees had objected to receiving separate credit.`): Los entrevistados no objetaron.
  - *D* (`Readers would expect every meeting date to appear there.`): No afirma que los lectores esperaran fechas allí.
- **C2[1] Q4** (*What is meant by evidential purpose?*) — **Clave C** (`What historical claims a source can back`): Se refiere al tipo de afirmación o inferencia histórica que una fuente puede respaldar legítimamente.
  - *A* (`The authority of the person keeping the records`): No se refiere a la jerarquía del archivero.
  - *B* (`The specific language used to label the source`): No alude al estilo de etiquetado.
  - *D* (`The physical space available to exhibit the item`): No trata sobre espacio físico de exhibición.
- **C2[1] Q5** (*What is implied by ‘whatever had happened to survive’?*) — **Clave B** (`Preservation reflects selective circumstances.`): Alude a que lo conservado en un archivo depende de circunstancias selectivas de recolección, no de neutralidad total.
  - *A* (`Certain historical conclusions should be eliminated.`): No propone eliminar conclusiones.
  - *C* (`Damaged documentation should be discarded early.`): No propone desechar documentos dañados.
  - *D* (`An archive cannot support competing disagreements.`): Al contrario: el archivo debe mostrar por qué las fuentes discrepan.
- **C2[1] Q6** (*Which principle does the author ultimately foreground?*) — **Clave D** (`Clarify what distinct sources can prove.`): Destaca mostrar por qué las fuentes difieren y qué demuestra cada una, en lugar de imponer una narrativa uniforme.
  - *A* (`Prefer contemporary minutes in every single case.`): Rechaza privilegiar siempre las actas.
  - *B* (`Publish competing meeting dates without comment.`): No aboga por publicar fechas sin comentario.
  - *C* (`Treat archival gaps as temporary cataloguing issues.`): Rechaza reducir los vacíos a fallos de catalogación.

#### C2[2] — Undoing a trial

- **C2[2] Q1** (*What distinction grounds the opening example?*) — **Clave A** (`Cancelling a rule versus undoing its effects`): Distingue entre anular legalmente una orden en la base de datos y devolver a los afectados a su situación previa.
  - *B* (`Goods moved versus goods bought`): No compara bienes movidos con comprados.
  - *C* (`Local orders versus national law`): No contrapone normativa municipal y nacional.
  - *D* (`Recorded profit versus estimates`): No compara beneficios con estimaciones de ventas.
- **C2[2] Q2** (*Why consider the claim that all decisions leave consequences?*) — **Clave D** (`To critique both extreme readings of the claim`): Expone los fallos de ambos extremos: ni prohibir todo ensayo ni ignorar quién paga el aprendizaje.
  - *A* (`To show that no policy trial can yield useful evidence`): Niega que impida obtener evidencia.
  - *B* (`To reclassify the temporary rule as a permanent order`): No reclasifica la norma como permanente.
  - *C* (`To justify leaving all financial costs with the authority`): No afirma que toda carga recaiga siempre en la autoridad.
- **C2[2] Q3** (*What does the declined contract illustrate?*) — **Clave B** (`Anticipatory loss resists standard proof.`): Un contrato rechazado por incertidumbre no deja recibo, demostrando que las pérdidas anticipatorias resisten la prueba documental estándar.
  - *A* (`Compensation was deliberately withheld from shops.`): No hubo retención maliciosa; faltaba comprobante.
  - *C* (`A contract is always easier to value than stock.`): No compara valoración de contratos vs. existencias.
  - *D* (`Shop owners were not expected to follow the rule.`): Los comercios sí debían acatar la norma.
- **C2[2] Q4** (*What trade-off does the final paragraph acknowledge?*) — **Clave B** (`Safeguards can limit what a trial reveals.`): Fijar reglas previas de aviso y compensación limita cambios súbitos informativos: más rendición de cuentas reduce margen experimental.
  - *A* (`Notice stops meaningful trials.`): No impide todo ensayo significativo.
  - *C* (`Refunds freeze future rules.`): No impide modificar reglas en absoluto.
  - *D* (`Participants design the study.`): Los participantes no diseñan el estudio.
- **C2[2] Q5** (*How does the author judge incomplete reversibility?*) — **Clave C** (`By weighing shared costs against insights gained`): La reversibilidad incompleta debe juzgarse ponderando si las cargas son proporcionales al conocimiento obtenido.
  - *A* (`As conclusive proof that experimentation is wrong`): No condena toda experimentación.
  - *B* (`Solely by whether a formal cancellation is legal`): Critica juzgar solo por la legalidad de cancelar.
  - *D* (`By counting only claims supported with a paper receipt`): Critica limitarse a gastos con recibo.
- **C2[2] Q6** (*What is the main purpose?*) — **Clave C** (`To treat reversal as a practical and ethical test`): Busca convertir la reversibilidad de un ensayo en una cuestión práctica y ética sobre distribución de costes.
  - *A* (`To propose removing all trials of local traffic rules`): No propone eliminar los ensayos de tráfico.
  - *B* (`To show that inaccurate records caused the rule to fail`): No atribuye el fallo a registros inexactos.
  - *D* (`To defend every decision described as temporary`): No defiende acríticamente toda medida temporal.

### 4.2. Gramática / Use of English (`exam-bank.js` — 18 ítems)

- **A1[0]** (`There ___ two ducks by the lake.`) — **Clave D** (`are`): Concordancia sujeto-verbo plural tras 'There ___ two ducks': 'two ducks' exige 'are'.
  - *A* (`is`): Error de concordancia: usa singular 'is' ignorando el sustantivo plural 'ducks'.
  - *B* (`am`): Confunde 'be' con la forma personal de primera persona 'am'.
  - *C* (`be`): Usa el infinitivo sin 'to' ('be') en lugar del verbo conjugado.
- **A1[1]** (`My sister ___ English every day.`) — **Clave A** (`studies`): Presente simple en 3.ª persona singular ('My sister' -> 'studies', con cambio -y -> -ies).
  - *B* (`study`): Omite la -s de tercera persona singular ('study').
  - *C* (`studying`): Usa el gerundio 'studying' sin verbo auxiliar 'is'.
  - *D* (`to study`): Usa el infinitivo 'to study' como verbo principal.
- **A1[2]** (`I'd like ___ apple, please.`) — **Clave D** (`an`): Artículo indefinido ante sonido vocálico ('apple' -> 'an').
  - *A* (`a`): Usa 'a' sin atender al sonido vocálico inicial de 'apple'.
  - *B* (`some`): Usa 'some' con un sustantivo contable singular ('apple').
  - *C* (`any`): Usa 'any' en una oración afirmativa con sustantivo contable singular.
- **A2[0]** (`We ___ to the museum last Sunday.`) — **Clave C** (`went`): Pasado simple por marcador temporal cerrado ('last Sunday' -> 'went').
  - *A* (`go`): Usa presente 'go' ignorando 'last Sunday'.
  - *B* (`gone`): Usa el participio 'gone' sin auxiliar 'have/had'.
  - *D* (`going`): Usa 'going' sin auxiliar de pasado continuo.
- **A2[1]** (`This class is ___ than the one I took last year.`) — **Clave B** (`easier`): Comparativo corto regular de 'easy' ('easier than').
  - *A* (`easy`): Usa el adjetivo base 'easy' delante de 'than'.
  - *C* (`easiest`): Confunde comparativo ('easier') con superlativo ('easiest').
  - *D* (`more easy`): Aplica 'more' a un adjetivo bisílabo terminado en -y ('more easy').
- **A2[2]** (`You ___ buy a ticket before you get on the train.`) — **Clave A** (`must`): Obligación modal en presente ('must' + infinitivo sin 'to').
  - *B* (`were`): Usa pasado 'were' incompatible con el infinitivo 'buy'.
  - *C* (`would like`): 'would like' requiere 'to' ('would like to buy'), no encaja sin 'to'.
  - *D* (`could be`): 'could be' no puede ir seguido directamente de otro infinitivo base ('buy').
- **B1[0]** (`On Monday, Mia decided ___ to school.`) — **Clave B** (`to walk`): Patrón verbal 'decide + to-infinitive' ('decided to walk').
  - *A* (`walk`): Omite 'to' tras 'decided' ('walk').
  - *C* (`walking`): Confunde 'decide to' con verbos seguidos de gerundio ('walking').
  - *D* (`walked`): Duplica el pasado ('walked') tras un verbo ya conjugado.
- **B1[1]** (`The guide asked us to bring ___ water for the walk.`) — **Clave D** (`some`): Cuantificador 'some' con sustantivo incontable ('water') en oración afirmativa.
  - *A* (`a few`): 'a few' solo se usa con sustantivos contables plurales.
  - *B* (`many`): 'many' solo se usa con sustantivos contables plurales.
  - *C* (`anyone`): 'anyone' es pronombre de persona, incompatible con 'water'.
- **B1[2]** (`I have played in this band ___ last November.`) — **Clave C** (`since`): Presente perfecto con punto de inicio concreto ('last November' -> 'since').
  - *A* (`during`): 'during' introduce un periodo de tiempo, no un punto de inicio.
  - *B* (`for`): 'for' exige duración ('for two months'), no un punto de inicio.
  - *D* (`until`): 'until' indica límite final, incompatible con 'have played'.
- **B2[0]** (`The team decided to ___ a trial before buying more equipment.`) — **Clave D** (`carry out`): Colocación de phrasal verb: 'carry out a trial' (realizar una prueba).
  - *A* (`do up`): 'do up' significa abrochar o renovar/redecorar, no realizar una prueba.
  - *B* (`put aside`): 'put aside' significa apartar o ahorrar, no ejecutar un ensayo.
  - *C* (`make off`): 'make off' significa huir o escapar, intransitivo e incompatible.
- **B2[1]** (`The residents were keen to ___ the most of their small garden.`) — **Clave A** (`make`): Colocación idiomática fija: 'make the most of' (aprovechar al máximo).
  - *B* (`do`): Traducción literal o confusión de colocación con 'take' ('take the most').
  - *C* (`take`): Confusión entre 'do' y 'make' en colocaciones fijas.
  - *D* (`get`): Falsa analogía con 'get the most out of' (falta 'out').
- **B2[2]** (`Colleagues were asked to ___ any concerns at the meeting.`) — **Clave B** (`raise`): Colocación verbo-sustantivo: 'raise concerns' (plantear inquietudes).
  - *A* (`lift`): 'lift' se aplica a objetos físicos o restricciones, no a 'concerns'.
  - *C* (`rise`): 'rise' es intransitivo (no admite objeto directo 'any concerns').
  - *D* (`grow`): 'grow' no coliga como verbo transitivo con 'concerns' en este sentido.
- **C1[0]** (`The findings should be ___ against the unusually small sample.`) — **Clave C** (`weighed`): Colocación pasiva 'be weighed against' (sopesarse frente a una limitación).
  - *A* (`reckoned`): 'reckoned against' no es colocación natural para ponderar evidencia.
  - *B* (`stemmed`): 'stemmed' exige 'from' (originarse en), no 'against'.
  - *D* (`posed`): 'posed' coliga con 'a risk/question', no 'posed against'.
- **C1[1]** (`The authors were at ___ to stress that the new result was provisional.`) — **Clave A** (`pains`): Modismo formal 'be at pains to' (esmerarse en / poner especial cuidado en).
  - *B* (`breaks`): Confunde la palabra fija del modismo con 'breaks'.
  - *C* (`costs`): Confunde 'at pains to' con 'at all costs'.
  - *D* (`bounds`): Confunde 'at pains' con 'out of bounds'.
- **C1[2]** (`Short alerts sometimes ___ attention away from the issue they describe.`) — **Clave C** (`divert`): Colocación 'divert attention away from' (desviar la atención de).
  - *A* (`withdraw`): 'withdraw' se usa con dinero/apoyo/tropas, no en el patrón '___ attention away from'.
  - *B* (`extract`): 'extract' significa extraer físicamente o de un texto, no desviar atención.
  - *D* (`transfer`): 'transfer' exige un destino explícito ('transfer X to Y'), no 'away from' en este sentido.
- **C2[0]** (`A transparent audit can go some way towards ___ public distrust.`) — **Clave A** (`allaying`): Colocación formal de nivel C2: 'allaying public distrust' (mitigar/disipar la desconfianza).
  - *B* (`absolving`): 'absolving' se aplica a culpa o responsabilidad ('absolve someone of'), no a 'distrust'.
  - *C* (`disarming`): 'disarming' se usa para críticas u oponentes ('disarm critics'), no normalmente 'distrust'.
  - *D* (`unravelling`): 'unravelling' significa desentrañar o desmoronarse, sentido opuesto.
- **C2[1]** (`The witness's later account does little to ___ the discrepancies in the register.`) — **Clave B** (`reconcile`): Colocación precisa: 'reconcile discrepancies' (conciliar/explicar discrepancias).
  - *A* (`register`): 'register' significa anotar o registrar, redundante y no resuelve discrepancias.
  - *C* (`redress`): 'redress' se aplica a agravios o desequilibrios ('redress a grievance/balance').
  - *D* (`rescind`): 'rescind' significa revocar una orden o contrato, incompatible con 'discrepancies'.
- **C2[2]** (`The committee's apparent consensus began to ___ once responsibilities were assigned.`) — **Clave B** (`unravel`): Verbo metafórico idiomático: 'consensus began to unravel' (el consenso empezó a desmoronarse).
  - *A* (`withdraw`): 'withdraw' es retirarse (una persona o propuesta), no deshacerse un consenso.
  - *C* (`detach`): 'detach' es despegar físicamente o distanciarse, no aplica a 'consensus'.
  - *D* (`unfasten`): 'unfasten' es desabrochar algo físico (cinturón, botón).

### 4.3. Lectura corta y Listening MCQ (`exam-bank.js` — 36 ítems)

#### Lectura corta

- **A1[0] read** (*When can you buy a cake on Saturday?*) — **Clave C** (`At eleven o'clock`): El texto indica explícitamente que los pasteles llegan a las once ('cakes arrive at eleven').
  - *A* (`At eight`): Hora inventada no mencionada en el texto ('eight').
  - *B* (`At nine`): Confunde la hora de apertura del café ('opens at nine') con la llegada de los pasteles.
- **A1[1] read** (*What should you leave by the door?*) — **Clave A** (`Your bag`): El texto dice 'Leave your schoolbag by the door'.
  - *B* (`A new pencil`): Confunde lo que debe dejar en la puerta con lo que debe traer ('pencil').
  - *C* (`A blue notebook`): Confunde lo que debe dejar con el cuaderno que debe traer ('notebook').
- **A1[2] read** (*What is unavailable today?*) — **Clave C** (`Eggs`): El texto dice 'There are no eggs today'.
  - *A* (`Fruit`): La fruta sí está disponible ('You can buy fruit').
  - *B* (`Milk`): La leche sí está disponible ('milk').
- **A2[0] read** (*What must people with a ticket for the first tour do?*) — **Clave C** (`Collect a new pass`): Quienes tienen entrada para el primer tour deben recoger una nueva en mostrador ('collect a new ticket at the desk').
  - *A* (`Buy a new ticket online`): Supone compra en línea, no mencionada en el aviso.
  - *B* (`Return the following afternoon`): Confunde cambiar al tour del mediodía con volver al día siguiente.
- **A2[1] read** (*Which class is suitable for someone who cannot swim yet?*) — **Clave B** (`Thursday`): La clase del jueves es para principiantes ('for beginners'), es decir, para quien aún no sabe nadar.
  - *A* (`Saturday`): La clase del sábado exige nadar 20 metros.
  - *C* (`Both days`): Incluye erróneamente la clase avanzada del sábado en 'Both days'.
- **A2[2] read** (*What has changed this weekend?*) — **Clave A** (`The departure track`): El cambio del fin de semana es de andén ('usually leave from platform two. This weekend use platform five').
  - *B* (`Where the station bookshop is`): La librería solo se usa como referencia de ubicación del ascensor.
  - *C* (`The price of train tickets`): El precio de los billetes no se menciona en el aviso.
- **B1[0] read** (*Why should visitors stay?*) — **Clave C** (`To see how it is fixed`): Se pide quedarse para que un voluntario enseñe cómo repararlo ('shows you how to repair it').
  - *A* (`To collect new spare parts`): El club no reparte repuestos nuevos (aclara que ni siquiera guarda pilas).
  - *B* (`To book another repair table`): La reserva de mesa se hace antes del jueves, no quedándose tras el taller.
- **B1[1] read** (*Which visitor can get fresh bread without risking it selling out?*) — **Clave B** (`Anyone ordering ahead`): Quien reserva por internet antes del domingo evita quedarse sin pan ('order it online by Saturday evening').
  - *A* (`Someone waiting for the café to open`): El café sigue cerrado hasta el próximo mes.
  - *C* (`Visitors bringing a picnic`): El pícnic requiere llevar comida propia, no asegura pan de la tienda.
- **B1[2] read** (*What is required of members?*) — **Clave A** (`Submit an image by the deadline`): Es obligatorio enviar una foto a más tardar el viernes ('Send your photo on Friday at the latest').
  - *B* (`Write a description`): La explicación escrita es explícitamente opcional ('optional').
  - *C* (`Use a DSLR camera`): Se aceptan fotos de teléfono, no exige cámara réflex/digital.
- **B2[0] read** (*Why was uneven demand useful?*) — **Clave C** (`It guided future purchases.`): La demanda desigual facilitó justificar la siguiente compra ('made the next purchase easier to justify').
  - *A* (`It proved that equipment was overpriced.`): El texto no menciona que el equipo fuera caro o sobrevalorado.
  - *B* (`It showed resident voting was unnecessary.`): Sí hubo votación tras publicar los resultados.
- **B2[1] read** (*Why did the organisers change their measurement?*) — **Clave B** (`They tracked ongoing engagement.`): Cambiaron la métrica para reflejar mejor la participación continua ('count how long groups remain active').
  - *A* (`They decided to stop growing vegetables.`): Siguen midiendo cuánto cultivan ('as well as how much they grow').
  - *C* (`They thought shade increased crop yields.`): La sombra albergaba grupos activos, no aumentaba la cosecha.
- **B2[2] read** (*What was unexpected about the quiet room?*) — **Clave A** (`Teams used it effectively.`): Lo inesperado fue que dos equipos la usaron con éxito para discusiones pausadas.
  - *B* (`The original quiet purpose disappeared.`): El uso original para trabajo individual se mantuvo ('still serves its original purpose').
  - *C* (`Employees refused to book the room.`): Los empleados sí la reservaban en el sistema.
- **C1[0] read** (*What distinction underpins the report?*) — **Clave C** (`Between volume and broader reach`): El informe distingue entre volumen total ('aggregate use') y acceso para grupos antes excluidos.
  - *A* (`Between ticket prices and staffing costs`): No contrasta precios de entrada con costes de personal.
  - *B* (`Between credible and invented attendance`): No cuestiona la veracidad de las cifras de asistencia.
- **C1[1] read** (*Why does the author distinguish the two questions?*) — **Clave B** (`To separate facts from priorities`): Distingue entre lo que es técnicamente factible/costoso y qué prioridades sociales financiar.
  - *A* (`To imply the engineer could have settled the budget`): Aclara justo lo contrario: la ingeniera no debía decidir el presupuesto.
  - *C* (`To argue that expert testimony was irrelevant`): El testimonio técnico sí ayudó a identificar compromisos.
- **C1[2] read** (*Which part of the simplification did readers object to?*) — **Clave A** (`Missing source notes`): Los lectores se quejaron de perder las notas de procedencia de cada afirmación ('where each claim came from').
  - *B* (`The shorter news paragraphs`): El texto dice explícitamente que no se quejaron de la brevedad ('not about the length').
  - *C* (`The smaller online audience`): No se menciona una reducción del tamaño de la audiencia.
- **C2[0] read** (*What does the argument chiefly challenge?*) — **Clave B** (`Treating repair time purely as a loss`): Cuestiona asumir que el tiempo invertido en reparar siempre es un coste negativo ('treating the time of its owner as expendable').
  - *A* (`The claim that repair extends product life`): No niega que reparar alargue la vida útil del objeto.
  - *C* (`The view that spare parts require regulation`): No discute la necesidad de regular repuestos como tesis central.
- **C2[1] read** (*What determines the usefulness of the later account?*) — **Clave B** (`The aim of the historical enquiry`): Su utilidad depende de si se busca reconstruir un diálogo exacto o rastrear su significado posterior.
  - *A* (`How famous they are`): La fama de la persona no se menciona como criterio.
  - *C* (`Whether it matches verbatim`): Una discrepancia literal no descalifica automáticamente el relato.
- **C2[2] read** (*What does the passage argue about reversibility?*) — **Clave A** (`Affected parties determine whether it holds.`): La reversibilidad debe evaluarse según quiénes asumen los costes reales de adaptarse al ensayo.
  - *B* (`Evidence becomes unreliable.`): Al contrario: un ensayo reversible enseña cómo se adaptan las personas.
  - *C* (`Only organisers care.`): Critica precisamente centrarse solo en la autoridad que dicta la norma.

#### Listening MCQ

- **A1[0] listen** (*Where will they meet?*) — **Clave C** (`At the gate`): Acuerdan verse fuera de la biblioteca o en la puerta según el cambio final ('at the park gate').
  - *A* (`At the park café`): Confunde el lugar de encuentro con el café del parque.
  - *B* (`Near the lake`): Distractor plausible del entorno del parque no mencionado en el audio.
- **A1[1] listen** (*Which lesson is today?*) — **Clave B** (`Music`): El audio dice 'Today's music class is in room eight'.
  - *A* (`History`): Asignatura plausible de colegio no mencionada ('History').
  - *C* (`Science`): Asignatura plausible de colegio no mencionada ('Science').
- **A1[2] listen** (*Which sandwich does the customer choose?*) — **Clave A** (`Cheese`): El cliente pide el sándwich de queso ('I'll have the cheese one').
  - *B* (`Chicken`): Confunde con la otra opción del menú mencionada ('chicken sandwich').
  - *C* (`Tomato`): Ingrediente común no ofrecido en el diálogo ('Tomato').
- **A2[0] listen** (*Which tour did the speaker book?*) — **Clave A** (`Noon`): Reservó el tour de las doce ('I booked us on the one at twelve').
  - *B* (`Ten o'clock`): Confunde con el tour que ya estaba lleno ('ten o'clock').
  - *C* (`Eleven thirty`): Confunde con la hora acordada para llegar al mostrador ('eleven thirty').
- **A2[1] listen** (*When does the class meet now?*) — **Clave C** (`Wednesday`): Movieron la clase al miércoles ('we've moved it to Wednesday').
  - *A* (`Monday evening`): Confunde con el día anterior de la clase ('Monday').
  - *B* (`Friday evening`): Día de la semana distractor no mencionado ('Friday').
- **A2[2] listen** (*Which platform is announced?*) — **Clave B** (`Five`): El tren saldrá del andén cinco ('from platform five').
  - *A* (`Nine`): Confunde el número de andén con la hora ('nine twenty').
  - *C* (`Two`): Número distractor habitual de andén ('Two').
- **B1[0] listen** (*Where will they meet?*) — **Clave A** (`The library`): Cambiaron la cita a la puerta de la biblioteca ('outside the library').
  - *B* (`The train station`): Confunde con el plan original descartado ('near the station').
  - *C* (`The main office`): Lugar laboral implícito en 'work until nine thirty', pero no es la cita.
- **B1[1] listen** (*What will the friends do?*) — **Clave C** (`Go skating`): Reservó una clase gratuita de patinaje ('skating lesson').
  - *A* (`Go swimming`): La piscina está cerrada por reparaciones.
  - *B* (`Repair the pool`): Confunde el motivo del cierre ('repairs') con lo que harán los amigos.
- **B1[2] listen** (*What has changed?*) — **Clave B** (`The date`): Cambió el día de sábado a domingo ('playing on Sunday afternoon').
  - *A* (`The ticket price`): Las entradas no cambiaron de precio (ni se necesitan).
  - *C* (`The music`): El repertorio o la música no cambió.
- **B2[0] listen** (*What was the biggest barrier to borrowing again?*) — **Clave A** (`Unclear return dates`): El freno fue no poder ver en línea cuándo volvería a estar disponible ('could not see online when an item would be free').
  - *B* (`Unreliable tool drop-offs`): El audio aclara lo contrario: las devoluciones funcionaron bien.
  - *C* (`High membership prices`): El precio no se menciona como barrera.
- **B2[1] listen** (*What improved attendance?*) — **Clave B** (`Tool storage`): Lo que impulsó la asistencia fue tener dónde guardar las herramientas ('place to leave their tools').
  - *A* (`Extending opening hours`): El hablante esperaba que ampliar el horario ayudara más, pero no fue la causa real.
  - *C* (`A free local bus route`): Confunde cargar herramientas en el autobús con un autobús gratuito.
- **B2[2] listen** (*What helped the speaker most?*) — **Clave C** (`Advance notice`): Bastó avisar con dos minutos antes de una llamada ('telling the room two minutes before').
  - *A* (`Installing new screens`): El hablante descarta explícitamente que nuevas pantallas lo hubieran resuelto.
  - *B* (`A strict rule against talking`): No se impuso prohibición total de hablar.
- **C1[0] listen** (*What is the speaker's position?*) — **Clave C** (`Qualify the survey claim`): No invalida la encuesta, pero impide presentarla como veredicto sobre todo el servicio.
  - *A* (`Discard all existing visitor feedback`): El hablante niega explícitamente que deba descartarse ('does not invalidate').
  - *B* (`Use satisfaction as the only measure`): Critica usar la satisfacción de asistentes habituales como única medida.
- **C1[1] listen** (*What did the panel contribute?*) — **Clave A** (`Shared clarity on priorities`): El panel reveló por qué discrepaban y puso sobre la mesa las metas en conflicto.
  - *B* (`A binding committee decision`): No zanjó la disputa con una decisión vinculante.
  - *C* (`A revised financial estimate`): No aportó una nueva estimación financiera.
- **C1[2] listen** (*What did the intervention fail to change?*) — **Clave B** (`Underlying anxiety`): La intervención redujo los avisos, no la ansiedad de fondo que impulsaba a revisar el panel.
  - *A* (`The total number of alerts`): Las alertas sí bajaron bruscamente.
  - *C* (`The overall dashboard layout`): No se atribuye el problema al diseño visual del panel.
- **C2[0] listen** (*What reservation does the speaker express?*) — **Clave A** (`Unequal access persisted.`): La norma consolidó una jerarquía desigual entre talleres y usuarios comunes.
  - *B* (`Overall supply fell despite the rule.`): Al contrario: la oferta de repuestos aumentó ('did increase the supply').
  - *C* (`Repair workshops stopped ordering parts.`): Los talleres profesionales sí podían pedir piezas clave.
- **C2[1] listen** (*What danger concerns the speaker?*) — **Clave B** (`Sleek search can mask omissions.`): Una interfaz cuidada oculta que el material no recogido ni siquiera aparece.
  - *A* (`Searchable material is less accurate than paper.`): No afirma que el material digitalizado sea menos exacto que el papel.
  - *C* (`Cataloguers are publishing excessive detail.`): El problema es la ausencia de entradas, no el exceso de detalle.
- **C2[2] listen** (*What did the organisers underestimate?*) — **Clave C** (`The cost of undoing choices`): Subestimaron el coste de revertir planes que las personas ya habían ejecutado.
  - *A* (`How long formal withdrawal would take`): La norma formal podía retirarse de un día para otro ('overnight').
  - *B* (`How many local residents would sign up`): El audio no trata sobre cuánta gente se inscribió.

## 5. Lista ampliada y justificada de respuestas aceptables (54 ítems abiertos/construidos)

| Ítem | Antes | Lista aceptable actual | Justificación lingüística |
| :--- | :--- | :--- | :--- |
| **A1[0] cloze** | `on` | `on` | En inglés, los días de la semana (`Sundays`) exigen exclusivamente la preposición `on`; `at` o `in` son incorrectos. |
| **A1[1] cloze** | `at` | `at` | Las horas exactas (`twelve o'clock`) exigen exclusivamente `at`. |
| **A1[2] cloze** | `for` | `for` | Destinatario de un objeto (`This cake is for my sister`); `to` cambiaría la estructura sintáctica. |
| **A2[0] cloze** | `so` | `so` | Expresa consecuencia directa (`It was raining, so we waited inside`); `and` perdería el matiz causal. |
| **A2[1] cloze** | `to` | `to` | Patrón obligatorio `ask someone to + infinitive`. |
| **A2[2] cloze** | `to` | `to` | Locución prepositiva fija `next to`. |
| **B1[0] cloze** | `so` | `so` | Conector consecutivo tras coma (`The bus was late, so I called my friend`). |
| **B1[1] cloze** | `because|as|since` | `because`, `as`, `since` | Ya ampliada: las tres conjunciones introducen causa con idéntico significado en este contexto. |
| **B1[2] cloze** | `closing` | `closing`, **`shutting`** | Ampliada con `shutting`: en `Would you mind ___ the door?`, `shutting` mantiene el mismo registro y significado. |
| **B2[0] cloze** | `did` | `did` | Inversión negativa/restrictiva obligatoria en pasado (`Only after ... did the council explain`). |
| **B2[1] cloze** | `in` | `in` | Locución concesiva fija `in spite of`. |
| **B2[2] cloze** | `that` | `that` | Estructura consecutiva correlativa fija `So few ... that`. |
| **C1[0] cloze** | `to` | `to` | Expresión idiomática fija `much to the relief of`. |
| **C1[1] cloze** | `has` | `has` | Inversión tras adverbio restrictivo en presente perfecto (`Rarely has a correction generated`). |
| **C1[2] cloze** | `though` | `though`, **`as`** | Ampliada con `as`: tanto `useful though it was` como `useful as it was` son estructuras concesivas estándar C1 equivalentes. |
| **C2[0] cloze** | `only` | `only`, **`solely`**, **`just`** | Ampliada con `solely` y `just`: en `___ insofar as`, las tres restringen la condición con idéntico sentido. |
| **C2[1] cloze** | `but` | `but`, **`except`**, **`save`** | Ampliada con `except` y `save`: `But for` / `Except for` / `Save for` significan exactamente 'de no ser por' en C2. |
| **C2[2] cloze** | `if` | `if` | Condicional directa (`would be unfalsifiable, if its advocates qualify it`). |
| **B2[0] formation** | `deterioration` | `deterioration` | Sustantivo abstracto tras `the ___ of`; única derivación válida de `DETERIORATE`. |
| **B2[1] formation** | `reliable` | `reliable` | Adjetivo calificativo tras `a more ___ estimate`; única derivación positiva de `RELY` coherente con el contexto. |
| **B2[2] formation** | `suggestions` | `suggestions` | Sustantivo plural tras `several ___`; única forma válida de `SUGGEST`. |
| **C1[0] formation** | `selection` | `selection` | Sustantivo tras `the ___ of trial participants`; única derivación nominal adecuada de `SELECT`. |
| **C1[1] formation** | `exclusion` | `exclusion` | Sustantivo tras `its ___ of one witness`; única derivación válida de `EXCLUDE`. |
| **C1[2] formation** | `interpretation` | `interpretation` | Sustantivo singular tras `a misleading ___ of`; única forma válida de `INTERPRET`. |
| **C2[0] formation** | `legitimacy` | `legitimacy` | Sustantivo abstracto tras `The policy's ___`; única derivación nominal de `LEGITIMATE`. |
| **C2[1] formation** | `unreliability` | `unreliability` | Sustantivo negativo tras `The testimony's ___` coherente con `unsuitable`; única derivación de `RELIABLE`. |
| **C2[2] formation** | `disproportionate` | `disproportionate` | Adjetivo negativo tras `committee's ___ reliance` coherente con `criticised`; única derivación de `PROPORTION`. |
| **B2[0] transform (`BEEN`)** | `have been borrowing` | `have been borrowing`, **`'ve been borrowing`** | Ampliada con contracción `'ve been borrowing` (3 palabras, mantiene significado y palabra clave `BEEN`). |
| **B2[1] transform (`ALTHOUGH`)** | `although it was` | `although it was` | Única forma natural de 3 palabras en `___ windy.` sin alterar el sentido. |
| **B2[2] transform (`MIGHT`)** | `might have missed` | `might have missed` | No se admite `might've missed` porque contrae la palabra clave `MIGHT` (regla estricta de transformación). |
| **C1[0] transform (`BEARING`)** | `had no bearing on` | `had no bearing on` | Expresión fija `have no bearing on` en pasado (4 palabras). |
| **C1[1] transform (`UNTIL`)** | `was not until she checked`, `wasn't until she checked` | `was not until she checked`, `wasn't until she checked` | Ya incluye forma plena y contracción. |
| **C1[2] transform (`WISH`)** | `wish i had turned` | `wish i had turned` | Se mantiene como ancla de la prueba unitaria `test-exam-workspace.mjs:604` (contracciones solo si se declaran). |
| **C2[0] transform (`LIGHT`)** | `did it come to light` | `did it come to light` | Inversión tras `Only when...` + modismo `come to light` (5 palabras). |
| **C2[1] transform (`MAY`)** | `though the archive may be`, `as the archive may be` | `though the archive may be`, `as the archive may be` | Ya incluye ambas conjunciones concesivas equivalentes. |
| **C2[2] transform (`TAKEN`)** | `should not be taken to mean`, `should not be taken as` | `should not be taken to mean`, `should not be taken as`, **`shouldn't be taken to mean`**, **`shouldn't be taken as`** | Ampliada con contracciones `shouldn't` (4–5 palabras, dentro del rango C2 3–8). |
| **A1[0] listen-dato** | `ball`, `a ball` | `ball`, `a ball` | Cubre respuesta con y sin artículo. |
| **A1[1] listen-dato** | `8`, `eight` | `8`, `eight`, **`room 8`**, **`room eight`** | Ampliada para aceptar respuesta con el sustantivo `room`. |
| **A1[2] listen-dato** | `4`, `four`, `four pounds`, `£4` | `4`, `four`, `four pounds`, `£4` | Ya cubre dígito, palabra y moneda. |
| **A2[0] listen-dato** | `tickets`, `the tickets` | `tickets`, `the tickets` | Cubre con y sin artículo. |
| **A2[1] listen-dato** | `6`, `six`, `6:00`, `six o'clock` | `6`, `six`, `6:00`, `six o'clock` | Ya cubre formatos numéricos y verbales. |
| **A2[2] listen-dato** | `9:20`, `nine twenty` | `9:20`, `nine twenty` | Ya cubre formato digital y literal. |
| **B1[0] listen-dato** | `10`, `ten`, `10:00` | `10`, `ten`, `10:00`, **`ten o'clock`** | Ampliada con `ten o'clock`. |
| **B1[1] listen-dato** | `3:30`, `three thirty`, `half past three` | `3:30`, `three thirty`, `half past three` | Ya cubre todas las variantes horarias. |
| **B1[2] listen-dato** | `chair`, `a chair` | `chair`, `a chair`, **`their own chair`** | Ampliada con `their own chair`. |
| **B2[0] listen-dato** | `online`, `the website`, `website` | `online`, `the website`, `website` | Cubre adverbio y sustantivos equivalentes. |
| **B2[1] listen-dato** | `on the bus`, `bus`, `the bus` | `on the bus`, `bus`, `the bus` | Cubre frase preposicional y sustantivo. |
| **B2[2] listen-dato** | `two minutes`, `2 minutes`, `2` | `two minutes`, `2 minutes`, `2`, **`two`** | Ampliada con `two` aislado. |
| **C1[0] listen-dato** | `regular visitors` | `regular visitors`, **`the regular visitors`** | Ampliada con artículo definido. |
| **C1[1] listen-dato** | `competing goals`, `the competing goals` | `competing goals`, `the competing goals` | Ya cubre con y sin artículo. |
| **C1[2] listen-dato** | `dashboard`, `the dashboard` | `dashboard`, `the dashboard` | Ya cubre con y sin artículo. |
| **C2[0] listen-dato** | `professional workshops`, `a professional workshop`, `workshops` | `professional workshops`, `a professional workshop`, `workshops` | Ya cubre singular y plural. |
| **C2[1] listen-dato** | `uncollected material` | `uncollected material`, **`the uncollected material`** | Ampliada con artículo definido. |
| **C2[2] listen-dato** | `notice`, `the notice` | `notice`, `the notice` | Ya cubre con y sin artículo. |
