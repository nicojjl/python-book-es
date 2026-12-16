# Dossier de Revisión Externa · Optimización (INF30625)

Este documento permite a un revisor o profesor auditar objetivos, rutas, enunciados, respuestas, soluciones desarrolladas, rúbricas y hallazgos sin abrir el código fuente.

## 1. Hallazgos de la auditoría didáctica y correcciones aplicadas

1. **Precedencia temporal en Control `C7`**: `C7` evaluaba `O12` (Integración, semanas 16–17) estando programado en semana 15. **Corrección**: se reubicó `C7` en **Semana 17** (`catalog.json` y `controles.json`) para garantizar que toda habilidad evaluada ya haya sido enseñada.
2. **Gradiente de dificultad en banco de ejercicios (`O1`, `O2`, `O7`, `O11`)**: Algunos ítems iniciales de detección de errores estaban etiquetados como `Intermedia` antes de ejercicios `Básica`. **Corrección**: se calibró la progresión inicial a `Básica` -> `Intermedia` -> `Avanzada`.
3. **Validación de justificaciones abiertas**: El simulacro final aceptaba respuestas largas repetitivas como válidas. **Corrección**: `PyBook.optValidator.evaluateOpenJustification` rechaza relleno/números sueltos y exige conceptos de rúbrica junto a la solución comentada.
4. **Cobertura completa**: Los 13 módulos (`O0`–`O12`), las 29 clases, las 13 páginas de preparación, los 7 controles acumulativos (Formas A y B), los 3 proyectos y el simulacro final cuentan con ejercicios, respuestas y soluciones completas.

## 2. Matriz de rutas y objetivos por módulo (O0–O12)

- **O0 · Nivelación: Álgebra Lineal y Estructuras en Python** (`#opt-o0-1`, `#opt-o0-2`, `#opt-o0-prep`): Graficar semiplanos lineales, identificar conjuntos convexos y calcular gradientes locales.
- **O1 · Fundamentos de Modelamiento Matemático** (`#opt-o1-1`, `#opt-o1-2`, `#opt-o1-3`, `#opt-o1-prep`): Traducir enunciados de ingeniería a conjuntos, parámetros, variables, objetivo y restricciones (CSP vs. COP y balances multiperíodo).
- **O2 · Modelos Clásicos de Operaciones y Sistemas Multiperíodo** (`#opt-o2-1`, `#opt-o2-2`, `#opt-o2-3`, `#opt-o2-prep`): Resolver PL en 2 variables por método gráfico, evaluar vértices e identificar óptimos múltiples, infactibilidad y regiones no acotadas.
- **O3 · Programación Lineal: Método Gráfico** (`#opt-o3-1`, `#opt-o3-2`, `#opt-o3-prep`): Llevar modelos a forma estándar, ejecutar pivoteo Simplex, leer holguras y justificar criterios de parada e inicialización (Fase I).
- **O4 · Programación Lineal: Método Simplex** (`#opt-o4-1`, `#opt-o4-2`, `#opt-o4-3`, `#opt-o4-prep`): Modelar decisiones discretas con variables enteras y binarias (selección, exclusión, implicación, activación Big-M) y evitar errores de redondeo.
- **O5 · Dualidad y Análisis de Sensibilidad en PL** (`#opt-o5-1`, `#opt-o5-2`, `#opt-o5-prep`): Construir árboles de Branch & Bound, actualizar incumbentes y justificar los tres motivos de poda.
- **O6 · Programación Lineal Entera: Modelado y Método Gráfico** (`#opt-o6-1`, `#opt-o6-2`, `#opt-o6-prep`): Modelar variables discretas con restricciones globales (AllDifferent, NoOverlap), propagar dominios y resolver con backtracking.
- **O7 · Programación Lineal Entera: Ramificación y Acotamiento (Branch & Bound)** (`#opt-o7-1`, `#opt-o7-2`, `#opt-o7-prep`): Formular problemas de transporte balanceados y desbalanceados con rutas prohibidas y capacidades de arco.
- **O8 · Programación con Restricciones (Constraint Programming)** (`#opt-o8-1`, `#opt-o8-2`, `#opt-o8-prep`): Modelar redes de transbordo con conservación de flujo nodo por nodo y evaluar conveniencia de hubs intermedios.
- **O9 · Problemas Especiales: Transporte y Transbordo** (`#opt-o9-1`, `#opt-o9-2`, `#opt-o9-prep`): Formular asignación 1 a 1 (cuadrada y rectangular) con incompatibilidades y contrastar heurísticas miopes frente al óptimo global.
- **O10 · Asignación y Problema del Vendedor Viajero (TSP)** (`#opt-o10-1`, `#opt-o10-2`, `#opt-o10-prep`): Formular el Vendedor Viajero (TSP), detectar subciclos bajo restricciones de grado y aplicar eliminación de subciclos (DFJ/MTZ).
- **O11 · Implementación Computacional y Algoritmos Específicos** (`#opt-o11-1`, `#opt-o11-2`, `#opt-o11-prep`): Implementar modelos indexados en Python (`scipy.optimize`), interpretar los 4 estados del solver y verificar soluciones independientemente.
- **O12 · Extensiones: Optimización No Lineal y Metaheurísticas** (`#opt-o12-1`, `#opt-o12-2`, `#opt-o12-prep`): Filtrar información irrelevante, comparar políticas alternativas (PL vs. MILP), analizar sensibilidad y defender modelos en 4 pilares.

## 3. Banco versionado de ejercicios (`optimizacion/data/ejercicios-bank.json`)

### O0-CON-01 · O0 (conceptual | Básica | 5 min)
- **Ruta**: `#opt-o0-prep`
- **Objetivo**: Detectar errores al interpretar el sentido de una desigualdad lineal en R^2.
- **Enunciado**: Un estudiante grafica la restricción 2x_1 + x_2 <= 6. Traza la recta 2x_1 + x_2 = 6 y sombrea la región donde está el punto (4, 2) argumentando que ambos coeficientes son positivos. ¿Qué debe revisar?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Al evaluar (0, 0) en 2x_1 + x_2 <= 6 se obtiene 0 <= 6 (verdadero). En cambio, (4, 2) entrega 2(4) + 2 = 10 > 6 (falso). Por tanto, la región factible es el semiplano que contiene al origen, debajo de la recta.

### O0-CAL-01 · O0 (calculo | Básica | 7 min)
- **Ruta**: `#opt-o0-prep`
- **Objetivo**: Calcular la intersección de dos rectas frontera y evaluar una función lineal.
- **Enunciado**: Calcula el punto de intersección entre x_1 + x_2 = 5 y 2x_1 - x_2 = 4, y evalúa f(x_1, x_2) = 10x_1 + 6x_2 en dicho punto.
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Sumando x_1 + x_2 = 5 y 2x_1 - x_2 = 4 se obtiene 3x_1 = 9 -> x_1 = 3. Luego x_2 = 5 - 3 = 2. Evaluando: f(3, 2) = 10(3) + 6(2) = 42.

### O0-FOR-01 · O0 (formulacion | Básica | 8 min)
- **Ruta**: `#opt-o0-prep`
- **Objetivo**: Expresar geométricamente una restricción de ancho de banda compartido.
- **Enunciado**: Un enlace telemático de 120 Mbps transporta flujos de video (x_1 Mbps) y telemetría (x_2 Mbps). Por política de calidad, la telemetría debe recibir al menos un tercio del tráfico de video. ¿Qué par de desigualdades representa correctamente ambas condiciones?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: 1) Capacidad: x_1 + x_2 <= 120. 2) Política de calidad: x_2 >= (1/3)x_1, equivalente a x_1 - 3x_2 <= 0. 3) No negatividad: x_1, x_2 >= 0.

### O1-CON-01 · O1 (conceptual | Básica | 6 min)
- **Ruta**: `#opt-o1-prep`
- **Objetivo**: Identificar errores de consistencia dimensional y balance multiperíodo.
- **Enunciado**: En un modelo de inventario semanal se escribió: I_t = I_{t-1} + p_t + d_t, donde p_t es producción en cajas y d_t es demanda en pallets. ¿Qué debe corregir primero el estudiante?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Todo balance de flujo/inventario cumple entrada - salida: I_t = I_{t-1} + p_t - d_t. Además, p_t, d_t e I_t deben medirse en la misma unidad (por ejemplo, convertir pallets a cajas antes de sumar).

### O1-CAL-01 · O1 (calculo | Básica | 8 min)
- **Ruta**: `#opt-o1-prep`
- **Objetivo**: Verificar el inventario final y costo total de un plan de 2 períodos.
- **Enunciado**: Con I_0 = 10, demandas d_1 = 25, d_2 = 20, producciones p_1 = 30, p_2 = 15, costo de producción $4/unidad y costo de mantener inventario al cierre de cada período $1/unidad, calcula I_1, I_2 y el costo total.
- **Respuesta correcta**: `A`
- **Solución desarrollada**: I_1 = 10 + 30 - 25 = 15. I_2 = 15 + 15 - 20 = 10. Costo de producción = 4(30 + 15) = 180. Costo de inventario = 1(15 + 10) = 25. Total = $205.

### O1-FOR-01 · O1 (formulacion | Intermedia | 12 min)
- **Ruta**: `#opt-o1-prep`
- **Objetivo**: Distinguir entre CSP y COP y formular un modelo indexado de servidores.
- **Enunciado**: Una empresa asigna cargas x_i (en vCPU) a servidores i in S, cada uno con capacidad C_i y costo eléctrico c_i por vCPU, para cubrir una demanda total D. ¿Qué diferencia a un modelo COP bien formulado frente a un CSP?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Conjunto: S. Parámetros: C_i, c_i, D. Variables: x_i >= 0. Restricciones: 0 <= x_i <= C_i (para todo i in S) y sum_{i in S} x_i >= D. Solo hasta aquí es un CSP; al agregar min Z = sum_{i in S} c_i x_i pasa a ser un COP.

### O2-CON-01 · O2 (conceptual | Básica | 6 min)
- **Ruta**: `#opt-o2-prep`
- **Objetivo**: Detectar el error de asumir que toda región no acotada implica óptimo infinito.
- **Enunciado**: Al graficar min Z = 3x_1 + 2x_2 sujeto a x_1 + x_2 >= 4, x_1, x_2 >= 0, un estudiante afirma: 'Como la región factible es no acotada hacia arriba y a la derecha, el problema es no acotado y no tiene óptimo'. ¿Qué debe revisar?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: La región x_1 + x_2 >= 4 en el primer cuadrante es no acotada, pero al minimizar Z = 3x_1 + 2x_2, las curvas de nivel decrecen hacia el origen. Los vértices son (4, 0) con Z=12 y (0, 4) con Z=8. El mínimo global finito es (0, 4) con Z* = 8.

### O2-CAL-01 · O2 (calculo | Básica | 10 min)
- **Ruta**: `#opt-o2-prep`
- **Objetivo**: Encontrar el óptimo gráfico evaluando vértices y detectando restricciones activas.
- **Enunciado**: Maximiza Z = 5x_1 + 4x_2 sujeto a: 2x_1 + x_2 <= 10, x_1 + 2x_2 <= 8, x_1, x_2 >= 0.
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Vértices factibles: (0,0)->0, (5,0)->25, (0,4)->16. Intersección: de x_2 = 10 - 2x_1 en x_1 + 2(10 - 2x_1) = 8 -> -3x_1 = -12 -> x_1 = 4, x_2 = 2. Z(4,2) = 20 + 8 = 28 (óptimo).

### O2-FOR-01 · O2 (formulacion | Intermedia | 12 min)
- **Ruta**: `#opt-o2-prep`
- **Objetivo**: Identificar óptimos múltiples al comparar la pendiente de la función objetivo.
- **Enunciado**: En max Z = c_1 x_1 + c_2 x_2 sobre el poliedro del ejercicio anterior (2x_1 + x_2 <= 10, x_1 + 2x_2 <= 8, x >= 0), ¿qué valores de (c_1, c_2) producen infinitos óptimos sobre el segmento entre (4, 2) y (5, 0)?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: La arista entre (4,2) y (5,0) yace sobre 2x_1 + x_2 = 10. Para que existan óptimos múltiples sobre esa arista, grad Z = (c_1, c_2) debe ser múltiplo positivo de (2, 1), como (6, 3).

### O3-CON-01 · O3 (conceptual | Intermedia | 6 min)
- **Ruta**: `#opt-o3-prep`
- **Objetivo**: Detectar un error en la prueba de razón mínima del Simplex.
- **Enunciado**: En una tabla Simplex entra x_1. Las filas muestran: fila 1 (s_1): b_1=8, a_{11}=-2; fila 2 (s_2): b_2=9, a_{21}=3. Un estudiante elige salir s_1 porque 8/|-2| = 4 es menor que 9/3 = 3? No, porque -4 < 3. ¿Qué paso violó?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: De s_1 - 2x_1 = 8 se tiene s_1 = 8 + 2x_1 >= 0 para todo x_1 >= 0. De s_2 + 3x_1 = 9 se tiene x_1 <= 9/3 = 3. Por tanto sale s_2 y pivotea en a_{21} = 3.

### O3-CAL-01 · O3 (calculo | Intermedia | 10 min)
- **Ruta**: `#opt-o3-prep`
- **Objetivo**: Ejecutar un pivoteo Simplex y leer la nueva solución básica factible.
- **Enunciado**: Para max Z = 3x_1 + 2x_2 sujeto a 2x_1 + x_2 + s_1 = 8 y x_1 + 2x_2 + s_2 = 8, entra x_1 y sale s_1 (pivote = 2 en fila 1). Tras pivotar, ¿cuál es la solución básica y el valor de Z?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Fila 1 normalizada: x_1 + 0.5x_2 + 0.5s_1 = 4 -> x_1 = 4. Fila 2 - Fila 1': 1.5x_2 - 0.5s_1 + s_2 = 4 -> s_2 = 4. Fila Z + 3*Fila 1': Z - 0.5x_2 + 1.5s_1 = 12 -> Z = 12 (aún puede entrar x_2).

### O3-FOR-01 · O3 (formulacion | Intermedia | 10 min)
- **Ruta**: `#opt-o3-prep`
- **Objetivo**: Llevar un modelo a forma estándar e identificar cuándo se requiere Fase I.
- **Enunciado**: Considera min Z = 4x_1 + 5x_2 sujeto a x_1 + x_2 >= 6, x_1 <= 4, x_1, x_2 >= 0. ¿Cómo se escribe la forma estándar y por qué no basta el origen como base inicial?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Forma estándar: x_1 + x_2 - e_1 = 6, x_1 + s_2 = 4 con x_1, x_2, e_1, s_2 >= 0. Como (0,0) da e_1 = -6 < 0, se introduce una variable artificial a_1 >= 0 en la Fase I para encontrar una base factible inicial.

### O4-CON-01 · O4 (conceptual | Intermedia | 6 min)
- **Ruta**: `#opt-o4-prep`
- **Objetivo**: Detectar el error de redondear el óptimo continuo en PLE y de omitir activación Big-M.
- **Enunciado**: Para modelar 'si se abre la planta y in {0,1}, se pueden producir hasta 50 unidades x >= 0', un estudiante escribe x <= 50 y agrega x >= y. ¿Qué error cometió?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Con x <= 50y: si y = 0, entonces x <= 0 -> x = 0 (planta cerrada no produce). Si y = 1, entonces x <= 50 (planta abierta con capacidad 50).

### O4-CAL-01 · O4 (calculo | Intermedia | 10 min)
- **Ruta**: `#opt-o4-prep`
- **Objetivo**: Verificar por qué redondear el óptimo continuo falla frente al óptimo entero.
- **Enunciado**: En max Z = 4x_1 + 3x_2 sujeto a 2x_1 + 3x_2 <= 9, 3x_1 + x_2 <= 8, x_1, x_2 in Z_+, el óptimo continuo es (2.14, 1.57) con Z = 13.29. Compara redondear hacia abajo a (2, 1), redondear a (2, 2) y el óptimo entero.
- **Respuesta correcta**: `A`
- **Solución desarrollada**: (2,2): 2(2)+3(2)=10>9 (infactible). (2,1): 2(2)+3(1)=7<=9 y 3(2)+1=7<=8 -> Z=11. (1,2): 2+6=8<=9 y 3+2=5<=8 -> Z=10. (0,3): 9<=9, 3<=8 -> Z=9. Óptimo entero: (2, 1), Z* = 11.

### O4-FOR-01 · O4 (formulacion | Intermedia | 12 min)
- **Ruta**: `#opt-o4-prep`
- **Objetivo**: Formular restricciones lógicas de selección, exclusión e implicación con binarias.
- **Enunciado**: Sean y_1, y_2, y_3 in {0,1} decisiones de compra de 3 equipos. Modela: (1) comprar a lo más 2 equipos, (2) los equipos 1 y 2 son mutuamente excluyentes, y (3) comprar el equipo 3 implica comprar el equipo 1.
- **Respuesta correcta**: `A`
- **Solución desarrollada**: (1) A lo más 2: y_1 + y_2 + y_3 <= 2. (2) Exclusión mutua: y_1 + y_2 <= 1. (3) Implicación y_3 -> y_1: y_3 <= y_1 (si y_3=1 entonces y_1=1; si y_3=0 entonces y_1 puede ser 0 o 1).

### O5-CON-01 · O5 (conceptual | Intermedia | 6 min)
- **Ruta**: `#opt-o5-prep`
- **Objetivo**: Detectar un error de poda por cota en Branch & Bound de maximización.
- **Enunciado**: En un problema de maximización entera, la incumbente actual es Z_inc = 39. Un nodo abierto N4 tiene relajación lineal factible con x = (4.5, 2) y cota Z_RL = 41.5. Un estudiante poda N4 diciendo '41.5 no es entero'. ¿Por qué está equivocado?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Solo se poda un nodo en maximización cuando (1) es infactible, (2) su relajación ya es entera, o (3) Z_RL <= Z_inc (o floor(Z_RL) <= Z_inc si c es entero). Como 41.5 > 39, N4 debe ramificarse.

### O5-CAL-01 · O5 (calculo | Intermedia | 10 min)
- **Ruta**: `#opt-o5-prep`
- **Objetivo**: Determinar la cota de ramificación y justificar la poda final en un árbol.
- **Enunciado**: En un árbol de minimización entera, la incumbente es Z_inc = 24. Los únicos dos nodos restantes en la cola tienen cotas relajadas Z(N5) = 25.2 y Z(N6) = 24.0. ¿Qué ocurre?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: En minimización, Z_RL es cota inferior. Para N5, todo entero tiene Z >= 25.2 > 24. Para N6, todo entero tiene Z >= 24.0 = Z_inc. Ningún nodo activo puede mejorar Z_inc = 24; el algoritmo termina con optimalidad certificada.

### O5-FOR-01 · O5 (formulacion | Básica | 8 min)
- **Ruta**: `#opt-o5-prep`
- **Objetivo**: Especificar las restricciones de ramificación sobre una variable fraccionaria.
- **Enunciado**: En el nodo N2, la relajación lineal entrega x = (2, 3.6) para x_1, x_2 in Z_+. ¿Qué dos subproblemas disyuntos se crean al ramificar y por qué no omiten ninguna solución entera?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Al ramificar sobre x_2 = 3.6, las cotas enteras son x_2 <= 3 y x_2 >= 4. Estas dos desigualdades son disjuntas y cubren el 100% de los valores enteros posibles de x_2.

### O6-CON-01 · O6 (conceptual | Básica | 5 min)
- **Ruta**: `#opt-o6-prep`
- **Objetivo**: Identificar qué valores elimina la propagación ante una restricción AllDifferent.
- **Enunciado**: Tres salas s_1, s_2, s_3 deben ser distintas (AllDifferent). Sus dominios son D(s_1)={2}, D(s_2)={1, 2} y D(s_3)={1, 2, 3}. Un estudiante fija s_3 = 1 sin propagar y luego dice que s_2 tiene el valor 1 disponible. ¿Qué falló?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: 1) s_1=2 elimina 2 de D(s_2) y D(s_3): D(s_2)={1}, D(s_3)={1,3}. 2) Al quedar D(s_2)={1} (singleton), se propaga s_2=1 y se elimina 1 de D(s_3), quedando D(s_3)={3}.

### O6-CAL-01 · O6 (calculo | Intermedia | 10 min)
- **Ruta**: `#opt-o6-prep`
- **Objetivo**: Encontrar todas las soluciones factibles y optimizar un criterio de tiempo total.
- **Enunciado**: Dos tareas A (duración 2h) y B (duración 3h) comienzan en t_A, t_B in {0, 1, 2, 3}. B debe iniciar después de que termine A (t_B >= t_A + 2), y B no puede empezar en t_B = 2. ¿Cuál es el makespan mínimo (t_B + 3)?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Dominios iniciales: {0,1,2,3}. Como t_B != 2, D(t_B)={0,1,3}. Por precedencia t_B >= t_A + 2 >= 2, se eliminan 0 y 1 de D(t_B), quedando D(t_B)={3}. Con t_A in {0,1} y t_B = 3 se cumple t_B >= t_A + 2. Makespan = 3 + 3 = 6h.

### O6-FOR-01 · O6 (formulacion | Intermedia | 12 min)
- **Ruta**: `#opt-o6-prep`
- **Objetivo**: Formular no solapamiento y precedencia en un horario con restricciones.
- **Enunciado**: En un laboratorio con 1 impresora 3D, los trabajos J_1 (2h) y J_2 (3h) inician en s_1, s_2 in {0,1,2,3,4}. Ninguno puede solaparse en la impresora y además J_1 != J_2 en el uso simultáneo. ¿Cómo se expresa el no solapamiento en CP?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: La restricción global NoOverlap({(s_1, 2), (s_2, 3)}) equivale a la disyunción (s_1 + 2 <= s_2) OR (s_2 + 3 <= s_1).

### O7-CON-01 · O7 (conceptual | Básica | 6 min)
- **Ruta**: `#opt-o7-prep`
- **Objetivo**: Justificar igualdades vs. desigualdades en modelos de transporte desbalanceados.
- **Enunciado**: Las plantas tienen oferta total de 120 unidades y los clientes demanda total de 95 unidades. Un estudiante escribe sum_j x_ij = S_i para toda planta i y sum_i x_ij = D_j para todo cliente j. ¿Por qué el solver reporta infactibilidad?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Si sum_i sum_j x_ij = sum S_i = 120 y a la vez sum_j sum_i x_ij = sum D_j = 95, el sistema lineal no tiene solución. Con oferta excedente, se modela sum_j x_ij <= S_i y sum_i x_ij = D_j (o se agrega un destino ficticio de holgura con costo 0).

### O7-CAL-01 · O7 (calculo | Básica | 8 min)
- **Ruta**: `#opt-o7-prep`
- **Objetivo**: Calcular el costo total de una asignación de transporte con ruta prohibida.
- **Enunciado**: Ofertas: P1=40, P2=30. Demandas: C1=35, C2=35. Costos: c_{11}=4, c_{12}=7, c_{21}=5, c_{22}=3, con ruta P1->C2 prohibida. ¿Cuál es el envío factible único y su costo total?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Al prohibir P1->C2 (x_{12}=0), la demanda de C2 (35) depende íntegramente de P2, cuya oferta es 30. Como x_{22} <= 30 < 35, la instancia es infactible.

### O7-FOR-01 · O7 (formulacion | Intermedia | 10 min)
- **Ruta**: `#opt-o7-prep`
- **Objetivo**: Formular transporte con capacidad máxima por arco y ruta prohibida.
- **Enunciado**: En una red de 2 bodegas (S_1=50, S_2=40) y 2 tiendas (D_1=45, D_2=45), el camión entre B1 y T1 tiene capacidad máxima de 30 unidades y la ruta B2->T1 está cerrada. Escribe las cotas de x_{11} y x_{21}.
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Cotas de arco: 0 <= x_{11} <= 30, x_{21} = 0, x_{12} >= 0, x_{22} >= 0. Al comprobar factibilidad de T1: x_{11} + x_{21} <= 30 < 45, lo que evidencia que se necesita ampliar la capacidad de B1->T1 o habilitar B2->T1.

### O8-CON-01 · O8 (conceptual | Básica | 5 min)
- **Ruta**: `#opt-o8-prep`
- **Objetivo**: Detectar un error en la ecuación de conservación de flujo en un nodo de transbordo.
- **Enunciado**: Un router intermedio R recibe flujos x_{A,R} y x_{B,R} y envía flujos x_{R,C} y x_{R,D}. No genera ni consume tráfico. Un estudiante escribe x_{A,R} + x_{B,R} + x_{R,C} + x_{R,D} = 0. ¿Qué debe corregir?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Con variables x_{ij} >= 0, la suma de términos positivos igualada a cero obliga a x = 0 en todos los arcos. La conservación de flujo en un nodo intermedio puro es: sum entra - sum sale = 0.

### O8-CAL-01 · O8 (calculo | Intermedia | 9 min)
- **Ruta**: `#opt-o8-prep`
- **Objetivo**: Decidir si conviene usar un hub de transbordo frente al enlace directo.
- **Enunciado**: Se deben enviar 60 Gbps desde O1 hacia D1. El enlace directo O1->D1 cuesta $9/Gbps pero tiene capacidad máxima de 25 Gbps. La ruta por el hub H1 tiene costos O1->H1 = $4/Gbps y H1->D1 = $3/Gbps con capacidad de 80 Gbps. ¿Cómo se envía el tráfico al mínimo costo?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Costo vía H1 = 4 + 3 = $7/Gbps <= $9/Gbps (directo). Como la capacidad de O1->H1->D1 es 80 Gbps >= 60 Gbps, conviene enrutar el 100% por H1 con costo mínimo = 60 * 7 = $420.

### O8-FOR-01 · O8 (formulacion | Intermedia | 12 min)
- **Ruta**: `#opt-o8-prep`
- **Objetivo**: Formular el balance completo nodo por nodo en una red con oferta, transbordo y demanda.
- **Enunciado**: En una red telemática, O1 genera 50 Mbps, H1 es nodo intermedio con demanda local propia de 10 Mbps (recibe de O1 y envía a D1 y D2), y D1, D2 demandan 20 Mbps cada uno. ¿Qué ecuación de balance corresponde a H1?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Balance en H1 (flujo neto entrante = demanda del nodo): x_{O1,H1} - x_{H1,D1} - x_{H1,D2} = 10. Balance global: 50 (O1) = 10 (H1) + 20 (D1) + 20 (D2).

### O9-CON-01 · O9 (conceptual | Básica | 6 min)
- **Ruta**: `#opt-o9-prep`
- **Objetivo**: Contrastar la heurística miope por fila frente al óptimo global en asignación.
- **Enunciado**: Matriz de costos 2x2: Técnico A -> (T1: $10, T2: $18); Técnico B -> (T1: $12, T2: $30). Un estudiante asigna a A su tarea más barata (T1, $10) y deja a B con T2 ($30), obteniendo $40. ¿Qué debe revisar?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Permutación 1 (miope para A): A->T1 ($10) + B->T2 ($30) = $40. Permutación 2 (óptimo global): A->T2 ($18) + B->T1 ($12) = $30.

### O9-CAL-01 · O9 (calculo | Intermedia | 10 min)
- **Ruta**: `#opt-o9-prep`
- **Objetivo**: Resolver una asignación 3x3 con una tarea incompatible.
- **Enunciado**: Tres técnicos (A, B, C) para 3 tareas (1, 2, 3). Costos: A=(8, 12, 15), B=(7, X, 11) [B no puede hacer tarea 2], C=(14, 10, 9). ¿Cuál es la asignación de costo mínimo?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Permutaciones sin B->2: (A1,B3,C2)=8+11+10=29; (A2,B1,C3)=12+7+9=28; (A3,B1,C2)=15+7+10=32; (A2,B3,C1)=12+11+14=37. Óptimo global: A->2, B->1, C->3 con Z* = $28.

### O9-FOR-01 · O9 (formulacion | Intermedia | 12 min)
- **Ruta**: `#opt-o9-prep`
- **Objetivo**: Formular un problema de asignación rectangular (4 técnicos, 3 tareas).
- **Enunciado**: Hay 4 técnicos (i=1..4) y 3 tareas obligatorias (j=1..3), cada técnico puede tomar a lo más una tarea y cada tarea debe asignarse a exactamente un técnico. ¿Cómo cambian las restricciones?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Variables x_{ij} in {0,1}. Restricciones de capacidad por técnico: sum_{j=1}^3 x_{ij} <= 1 (i=1..4). Restricciones de cobertura por tarea: sum_{i=1}^4 x_{ij} = 1 (j=1..3).

### O10-CON-01 · O10 (conceptual | Básica | 6 min)
- **Ruta**: `#opt-o10-prep`
- **Objetivo**: Explicar por qué las restricciones de grado no bastan en el TSP.
- **Enunciado**: En un TSP de 5 ciudades, el modelo solo incluye sum_j x_{ij} = 1 y sum_i x_{ij} = 1 (con x_{ii} = 0). El solver entrega x_{12}=x_{21}=1 y x_{34}=x_{45}=x_{53}=1. ¿Por qué esta solución cumple el modelo pero no es un recorrido TSP válido?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Las restricciones de grado solo garantizan una permutación (unión de ciclos disjuntos). Para forzar un único ciclo hamiltoniano se requiere eliminar subciclos como S={1,2} agregando x_{12} + x_{21} <= 1.

### O10-CAL-01 · O10 (calculo | Intermedia | 10 min)
- **Ruta**: `#opt-o10-prep`
- **Objetivo**: Distinguir entre un recorrido válido (cota superior) y la demostración de optimalidad.
- **Enunciado**: En un TSP de 4 nodos, el recorrido 1->2->3->4->1 tiene costo 14. La relajación de asignación (sin eliminación de subciclos) entrega costo 11 con dos subciclos (1<->2 de costo 5 y 3<->4 de costo 6), y otro recorrido 1->3->2->4->1 tiene costo 11? No, cuesta 12. Si no hay ningún recorrido con costo 11, ¿qué demuestra la relajación de 11 frente al recorrido de 12?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: 1) Un tour válido (costo 12) entrega una cota superior. 2) La relajación de asignación (costo 11) entrega una cota inferior. 3) Al agregar x_{12}+x_{21} <= 1 y re-resolver, si el nuevo mínimo relajado es >= 12, queda demostrada la optimalidad de 12.

### O10-FOR-01 · O10 (formulacion | Intermedia | 10 min)
- **Ruta**: `#opt-o10-prep`
- **Objetivo**: Escribir la restricción DFJ de eliminación de subciclos para un subconjunto S.
- **Enunciado**: En un TSP de 6 nodos, la solución relajada contiene el subciclo 2 -> 4 -> 5 -> 2. Escribe la desigualdad de eliminación de subciclos (DFJ) sobre S = {2, 4, 5}.
- **Respuesta correcta**: `A`
- **Solución desarrollada**: La desigualdad DFJ para S = {2, 4, 5} es sum_{i,j in S, i != j} x_{ij} <= |S| - 1 = 2. Esto impide cualquier ciclo cerrado contenido únicamente en {2, 4, 5}.

### O11-CON-01 · O11 (conceptual | Básica | 6 min)
- **Ruta**: `#opt-o11-prep`
- **Objetivo**: Interpretar correctamente los estados del solver (infactible vs. no acotado vs. sin certificar).
- **Enunciado**: Un solver MILP se detiene por límite de tiempo de 60s y retorna status='feasible_no_opt' (factible sin optimalidad certificada) con x=(1,0,1) y Z=140. Un estudiante reporta 'Z*=140 es el óptimo global garantizado'. ¿Qué debe revisar?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: El estado 'factible sin optimalidad certificada' significa que el solver halló al menos una solución entera que cumple todas las restricciones (cota primal = 140), pero expiró el presupuesto antes de demostrar que no existe otra mejor.

### O11-CAL-01 · O11 (calculo | Básica | 8 min)
- **Ruta**: `#opt-o11-prep`
- **Objetivo**: Verificar independientemente la solución devuelta por un solver contra el modelo original.
- **Enunciado**: Un script reporta x = (2, 3) para max Z = 10x_1 + 15x_2 sujeto a x_1 + x_2 <= 5 y 4x_1 + 2x_2 <= 13. Al hacer la verificación independiente a mano, ¿qué resultado obtienes?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Chequeo independiente: (1) 2 + 3 = 5 <= 5 (cumple, holgura 0). (2) 4(2) + 2(3) = 14 > 13 (viola por 1 unidad). Por tanto la salida del script no es válida para el problema real y debe revisarse el código de ensamblaje de la matriz A.

### O11-FOR-01 · O11 (formulacion | Intermedia | 10 min)
- **Ruta**: `#opt-o11-prep`
- **Objetivo**: Convertir una restricción >= al formato matricial A_ub x <= b_ub de scipy.optimize.
- **Enunciado**: Para pasar 2x_1 + 5x_2 >= 20 y max Z = 3x_1 + 4x_2 a scipy.optimize.linprog (que minimiza c^T x sujeto a A_ub x <= b_ub), ¿qué vectores c, fila de A_ub y b_ub debes ingresar?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: 1) Objetivo: max(3x_1+4x_2) <-> min(-3x_1-4x_2) -> c = [-3, -4]. 2) Restricción: 2x_1+5x_2 >= 20 <-> -2x_1-5x_2 <= -20 -> A_ub = [[-2, -5]], b_ub = [-20].

### O12-CON-01 · O12 (conceptual | Intermedia | 6 min)
- **Ruta**: `#opt-o12-prep`
- **Objetivo**: Filtrar información irrelevante y explicitar supuestos antes de modelar.
- **Enunciado**: Un cliente indica: 'La bodega se pintó hace 2 años por $500, opera 8h/día y cada envío cuesta $12/unidad con capacidad de 40 unidades'. Un analista incluye los $500 como costo fijo en la función objetivo diaria. ¿Qué debe revisar?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Los $500 de pintura de hace 2 años son un costo hundido (constante independiente de las variables de decisión). Incluirlo en Z no cambia x* pero confunde el presupuesto operativo real; en una defensa técnica debe excluirse y explicitarse.

### O12-CAL-01 · O12 (calculo | Avanzada | 12 min)
- **Ruta**: `#opt-o12-prep`
- **Objetivo**: Evaluar el impacto de variar demanda y capacidad sobre el óptimo y las holguras.
- **Enunciado**: En el caso de 2 nodos eléctricos (Nodo 1: $20/kW, cap=30 kW; Nodo 2: $35/kW, cap=30 kW) bajo Política A (PL sin redundancia), la demanda sube de D=30 kW a D=40 kW. ¿Cuánto aumenta el costo mínimo y cuál restricción pasa a tener holgura cero?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Para D=30: x_1=30, x_2=0 -> Z=$600 (holgura Nodo 1 = 0, holgura Nodo 2 = 30). Para D=40: x_1=30, x_2=10 -> Z=600+350=$950. El aumento de $350 refleja el costo marginal de $35/kW del Nodo 2 una vez saturado el Nodo 1.

### O12-FOR-01 · O12 (formulacion | Avanzada | 15 min)
- **Ruta**: `#opt-o12-prep`
- **Objetivo**: Elegir el método adecuado y defender los límites de la conclusión ante dos políticas.
- **Enunciado**: Una clínica debe decidir entre Política A (minimizar costo eléctrico continuo en 2 generadores) y Política B (exigir redundancia N+1 encendiendo ambos generadores con costo fijo de arranque). ¿Cómo justificas el cambio de método en la revisión técnica?
- **Respuesta correcta**: `A`
- **Solución desarrollada**: Defensa en 4 pilares: (1) Dominio: x_i >= 0 continuos en A; x_i >= 0 e y_i in {0,1} en B. (2) Restricciones: demanda y x_i <= C_i y_i en B. (3) Método: PL (Simplex) para A, MILP (Branch & Bound) para B. (4) Límites: A minimiza gasto bajo operación normal; B cuantifica la prima por tolerar falla de 1 generador.

## 4. Siete controles acumulativos (`C1`–`C7`, Formas A y B)

### C1 · Formulación y factibilidad (`#opt-c1` · Semana 3)
- **Acumulación desde**: Base inicial
- **Forma A**:
  - **C1-A-1** [formular · Formulación lineal indexada · Básica · 30 pts]: Una planta fabrica 2 tipos de placas electrónicas (x_1, x_2 >= 0) con ganancia $15 y $22. Cada placa 1 usa 2h de montaje y 1h de prueba; cada placa 2 usa 3h de montaje y 2h de prueba. Se dispone de 60h de montaje y 35h de prueba. ¿Qué modelo formula correctamente el problema?
    - *Rúbrica*: Logro completo (30 pts): Declara objetivo max Z, ambas restricciones de recurso <= y x >= 0.; Crédito parcial (15 pts): Objetivo correcto pero transpone coeficientes o omite no negatividad.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: max Z = 15x_1 + 22x_2 sujeto a 2x_1 + 3x_2 <= 60 (montaje), x_1 + 2x_2 <= 35 (prueba), x_1, x_2 >= 0.
  - **C1-A-2** [calcular · Verificación de factibilidad y holgura · Básica · 25 pts]: Para el modelo anterior (2x_1 + 3x_2 <= 60, x_1 + 2x_2 <= 35), evalúa el plan (x_1, x_2) = (18, 8) y calcula sus holguras.
    - *Rúbrica*: Logro completo (25 pts): Evalúa ambas desigualdades, calcula holguras exactas y Z.; Crédito parcial (12 pts): Determina factibilidad correcta pero falla una holgura o Z.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Montaje: 2(18)+3(8) = 60 <= 60 (s_1 = 0). Prueba: 18+2(8) = 34 <= 35 (s_2 = 1). Z = 15(18)+22(8) = $446.
  - **C1-A-3** [interpretar · Consistencia dimensional y balance · Intermedia · 25 pts]: En un plan de inventario semanal: I_t = I_{t-1} + p_t - d_t. Si I_0 = 20, p_1 = 30 y d_1 = 35, ¿qué significa I_1 = 15 y qué pasaría si d_1 fuera 55 con I_1 >= 0?
    - *Rúbrica*: Logro completo (25 pts): Interpreta unidades físicas de I_1 e identifica infactibilidad ante demanda excedente.; Crédito parcial (12 pts): Interpreta I_1 pero no cuantifica la violación de I_1 >= 0.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: I_1 = 20 + 30 - 35 = 15 unidades al final de semana 1. Si d_1 = 55, 20 + 30 - 55 = -5 < 0, infactible bajo I_1 >= 0.
  - **C1-A-4** [justificar · Distinción CSP vs. COP · Intermedia · 20 pts]: Un equipo formula un horario de servidores verificando solo capacidad y demanda sin función objetivo. Justifica si el modelo es CSP o COP y qué riesgo tiene para la gerencia.
    - *Rúbrica*: Logro completo (20 pts): Clasifica como CSP y justifica la ausencia de criterio de optimización.; Crédito parcial (10 pts): Clasifica correctamente pero no justifica el impacto práctico.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Sin función objetivo es un CSP (Satisfaction Problem). Cumple restricciones pero puede elegir una solución factible muy costosa.
- **Forma B**:
  - **C1-B-1** [formular · Formulación lineal indexada · Básica · 30 pts]: Una panadería hornea 2 lotes (x_1, x_2 >= 0) con utilidad $18 y $25. El lote 1 usa 3 kg de harina y 1h de horno; el lote 2 usa 2 kg de harina y 2h de horno. Hay 72 kg de harina y 40h de horno. ¿Cuál es el modelo correcto?
    - *Rúbrica*: Logro completo (30 pts): Declara objetivo max Z, restricciones <= y no negatividad.; Crédito parcial (15 pts): Objetivo correcto con error de transposición o signos.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: max Z = 18x_1 + 25x_2 sujeto a 3x_1 + 2x_2 <= 72, x_1 + 2x_2 <= 40, x_1, x_2 >= 0.
  - **C1-B-2** [calcular · Verificación de factibilidad y holgura · Básica · 25 pts]: Para el modelo anterior (3x_1 + 2x_2 <= 72, x_1 + 2x_2 <= 40), evalúa el plan (x_1, x_2) = (16, 12) y calcula sus holguras.
    - *Rúbrica*: Logro completo (25 pts): Evalúa ambas desigualdades, calcula holguras exactas y Z.; Crédito parcial (12 pts): Determina factibilidad correcta pero falla una holgura o Z.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Harina: 3(16)+2(12)=72 (s_1=0). Horno: 16+2(12)=40 (s_2=0). Z = 18(16)+25(12) = $588.
  - **C1-B-3** [interpretar · Consistencia dimensional y balance · Intermedia · 25 pts]: En un balance mensual I_t = I_{t-1} + p_t - d_t con I_0 = 15, p_1 = 25 y d_1 = 30, ¿qué representa I_1 = 10 y qué sucede si d_1 = 45 manteniendo I_1 >= 0?
    - *Rúbrica*: Logro completo (25 pts): Interpreta I_1 e identifica la violación de I_1 >= 0.; Crédito parcial (12 pts): Identifica el exceso de demanda sin cuantificar -5 < 0.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: I_1 = 15 + 25 - 30 = 10 unidades. Con d_1 = 45 resulta 15 + 25 - 45 = -5 < 0, violando I_1 >= 0.
  - **C1-B-4** [justificar · Distinción CSP vs. COP · Intermedia · 20 pts]: Un analista modela el despacho de camiones imponiendo que toda tienda reciba su demanda sin superar la flota, pero omite el costo de combustible. Justifica qué tipo de problema es y su limitación.
    - *Rúbrica*: Logro completo (20 pts): Clasifica como CSP y justifica la ausencia de optimización.; Crédito parcial (10 pts): Clasifica bien pero omite la limitación práctica.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Al no haber función objetivo es un CSP: verifica factibilidad, no optimalidad económica.

### C2 · Método gráfico (`#opt-c2` · Semana 5)
- **Acumulación desde**: O1
- **Forma A**:
  - **C2-A-1** [formular · Formulación lineal (habilidad previa O1) · Básica · 25 pts · Acumulada O1]: [Acumulada O1] Un taller arma routers (x_1) y switches (x_2) con ganancias $40 y $30. Cada router requiere 2h de placa y 1h de firmware; cada switch 1h de placa y 2h de firmware. Hay 10h de placa y 8h de firmware. Formula el PL.
    - *Rúbrica*: Logro completo (25 pts): Objetivo, restricciones y x >= 0 completos.; Crédito parcial (12 pts): Falta no negatividad o un coeficiente menor.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: max Z = 40x_1 + 30x_2 s.a. 2x_1 + x_2 <= 10, x_1 + 2x_2 <= 8, x_1, x_2 >= 0.
  - **C2-A-2** [calcular · Evaluación de vértices y óptimo gráfico · Intermedia · 30 pts]: Resuelve gráficamente el PL anterior (max Z = 40x_1 + 30x_2, 2x_1 + x_2 <= 10, x_1 + 2x_2 <= 8, x >= 0) hallando el vértice óptimo y Z*.
    - *Rúbrica*: Logro completo (30 pts): Identifica todos los vértices, resuelve intersección (4,2) y Z*=220.; Crédito parcial (15 pts): Resuelve vértices de ejes pero falla la intersección.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: De 2x_1+x_2=10 y x_1+2x_2=8 se obtiene (4, 2). Z(4,2) = 160+60 = 220 > Z(5,0)=200 > Z(0,4)=120.
  - **C2-A-3** [interpretar · Lectura de rectas de nivel y óptimos múltiples · Intermedia · 25 pts]: Si la ganancia del router cambia a $60 y la del switch se mantiene en $30 (Z = 60x_1 + 30x_2), ¿qué ocurre gráficamente entre (4, 2) y (5, 0)?
    - *Rúbrica*: Logro completo (25 pts): Identifica paralelismo y segmento de óptimos múltiples con Z*=300.; Crédito parcial (12 pts): Calcula Z=300 pero no reconoce infinitas soluciones.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: 60x_1+30x_2 = 30(2x_1+x_2), paralela a 2x_1+x_2=10. Todo el segmento entre (4,2) y (5,0) alcanza Z* = 300.
  - **C2-A-4** [justificar · Región no acotada con óptimo finito · Avanzada · 20 pts]: En min Z = 4x_1 + 5x_2 sujeto a x_1 + x_2 >= 6, x_1, x_2 >= 0, la región factible es no acotada. Justifica si Z* es finito o no acotado.
    - *Rúbrica*: Logro completo (20 pts): Justifica dirección de mejora vs. región y entrega Z*=24.; Crédito parcial (10 pts): Acierta que es finito sin evaluar vértices.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Vértices: (6,0) con Z=24 y (0,6) con Z=30. Como c=(4,5)>0 y x>=0, el mínimo global finito es Z*=24 en (6,0).
- **Forma B**:
  - **C2-B-1** [formular · Formulación lineal (habilidad previa O1) · Básica · 25 pts · Acumulada O1]: [Acumulada O1] Una planta produce sensores A (x_1) y B (x_2) con utilidad $50 y $40. Sensor A usa 2h de calibración y 1h de empaque; sensor B usa 1h de calibración y 2h de empaque. Se dispone de 12h de calibración y 9h de empaque. Formula el PL.
    - *Rúbrica*: Logro completo (25 pts): Objetivo, restricciones y x >= 0 completos.; Crédito parcial (12 pts): Falta no negatividad o un coeficiente menor.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: max Z = 50x_1 + 40x_2 s.a. 2x_1 + x_2 <= 12, x_1 + 2x_2 <= 9, x_1, x_2 >= 0.
  - **C2-B-2** [calcular · Evaluación de vértices y óptimo gráfico · Intermedia · 30 pts]: Resuelve gráficamente el PL anterior (max Z = 50x_1 + 40x_2, 2x_1 + x_2 <= 12, x_1 + 2x_2 <= 9, x >= 0) hallando el vértice óptimo y Z*.
    - *Rúbrica*: Logro completo (30 pts): Identifica vértices, intersección (5,2) y Z*=330.; Crédito parcial (15 pts): Evalúa ejes pero omite vértice interior.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: 2x_1+x_2=12 y x_1+2x_2=9 -> (5, 2). Z(5,2) = 250+80 = 330 > 300 > 180.
  - **C2-B-3** [interpretar · Lectura de rectas de nivel y óptimos múltiples · Intermedia · 25 pts]: Si la utilidad del sensor A pasa a $80 y la de B sigue en $40 (Z = 80x_1 + 40x_2), ¿qué ocurre entre (5, 2) y (6, 0)?
    - *Rúbrica*: Logro completo (25 pts): Identifica paralelismo y segmento de óptimos múltiples con Z*=480.; Crédito parcial (12 pts): Calcula Z=480 sin reconocer el segmento completo.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: 80x_1+40x_2 = 40(2x_1+x_2), paralela a la restricción 2x_1+x_2=12. Z* = 480 en todo el segmento.
  - **C2-B-4** [justificar · Región no acotada con óptimo finito · Avanzada · 20 pts]: En min Z = 3x_1 + 6x_2 sujeto a x_1 + x_2 >= 5, x_1, x_2 >= 0, la región es no acotada. Justifica si existe mínimo finito.
    - *Rúbrica*: Logro completo (20 pts): Justifica dirección de mejora vs. región y entrega Z*=15.; Crédito parcial (10 pts): Acierta que es finito con error en el vértice mínimo.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Vértices: (5,0)->15 y (0,5)->30. Mínimo global finito Z* = 15 en (5,0).

### C3 · Método Simplex (`#opt-c3` · Semana 7)
- **Acumulación desde**: O2
- **Forma A**:
  - **C3-A-1** [formular · Forma estándar con holguras · Básica · 25 pts]: Convierte a forma estándar: max Z = 4x_1 + 3x_2 sujeto a 2x_1 + x_2 <= 10, x_1 + x_2 <= 7, x_1, x_2 >= 0.
    - *Rúbrica*: Logro completo (25 pts): Agrega +s_1, +s_2 >= 0 en ambas desigualdades.; Crédito parcial (12 pts): Error de signo en una holgura u omite s_i >= 0.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: 2x_1 + x_2 + s_1 = 10, x_1 + x_2 + s_2 = 7 con todas las variables >= 0.
  - **C3-A-2** [calcular · Criterios de entrada, salida y pivoteo · Intermedia · 30 pts]: En el modelo anterior, en la tabla inicial (base s_1=10, s_2=7, fila Z: -4x_1 -3x_2 = 0), ¿qué variable entra, cuál sale y cuál es la nueva solución básica?
    - *Rúbrica*: Logro completo (30 pts): Identifica columna pivote, razón mínima y actualiza base/Z.; Crédito parcial (15 pts): Elige variable entrante correcta pero falla razón mínima.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Entra x_1. Razones: s_1 -> 10/2 = 5, s_2 -> 7/1 = 7. Sale s_1. Al pivotar: x_1=5, s_2=7-5=2, Z=20.
  - **C3-A-3** [interpretar · Lectura geométrica del vértice Simplex (habilidad previa O2) · Intermedia · 25 pts · Acumulada O2]: [Acumulada O2] Tras el pivoteo anterior (x_1=5, x_2=0, s_1=0, s_2=2), ¿a qué vértice de R^2 corresponde y qué significa s_2 = 2?
    - *Rúbrica*: Logro completo (25 pts): Asocia (x_1,x_2)=(5,0) con vértice e interpreta holgura s_2=2.; Crédito parcial (12 pts): Identifica el vértice pero interpreta mal s_2.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: (x_1, x_2) = (5, 0) es el vértice donde s_1=0 (restricción 1 activa) y s_2=2 (sobran 2 unidades de la segunda).
  - **C3-A-4** [justificar · Criterio de parada y necesidad de Fase I · Avanzada · 20 pts]: ¿Cuándo se detiene el Simplex declarando optimalidad y por qué una restricción x_1 + x_2 >= 4 impide iniciar en el origen?
    - *Rúbrica*: Logro completo (20 pts): Explica costos reducidos de parada y violación e_1 < 0 en (0,0).; Crédito parcial (10 pts): Explica solo uno de los dos criterios.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Optimalidad en max: todos los coeficientes de las no básicas en la fila Z son >= 0. En (0,0), 0+0-e_1=4 -> e_1=-4 < 0 (infactible), exigiendo Fase I.
- **Forma B**:
  - **C3-B-1** [formular · Forma estándar con holguras · Básica · 25 pts]: Convierte a forma estándar: max Z = 5x_1 + 2x_2 sujeto a 3x_1 + x_2 <= 12, x_1 + x_2 <= 6, x_1, x_2 >= 0.
    - *Rúbrica*: Logro completo (25 pts): Agrega +s_1, +s_2 >= 0 en ambas desigualdades.; Crédito parcial (12 pts): Error de signo o falta no negatividad.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: 3x_1 + x_2 + s_1 = 12, x_1 + x_2 + s_2 = 6 con x_1, x_2, s_1, s_2 >= 0.
  - **C3-B-2** [calcular · Criterios de entrada, salida y pivoteo · Intermedia · 30 pts]: Desde la base inicial (s_1=12, s_2=6, fila Z: -5x_1 -2x_2 = 0), determina variable entrante, saliente y la nueva solución básica.
    - *Rúbrica*: Logro completo (30 pts): Identifica columna pivote, razón mínima y actualiza base/Z.; Crédito parcial (15 pts): Elige variable entrante correcta pero falla razón mínima.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Entra x_1. Razones: 12/3=4 y 6/1=6 -> sale s_1. Nueva base: x_1=4, s_2=6-4=2, Z=5(4)=20.
  - **C3-B-3** [interpretar · Lectura geométrica del vértice Simplex (habilidad previa O2) · Intermedia · 25 pts · Acumulada O2]: [Acumulada O2] Después del pivoteo anterior (x_1=4, x_2=0, s_1=0, s_2=2), ¿qué vértice de R^2 representa y qué indica s_2 = 2?
    - *Rúbrica*: Logro completo (25 pts): Asocia (4,0) con vértice e interpreta holgura s_2=2.; Crédito parcial (12 pts): Identifica el vértice pero interpreta mal s_2.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: El vértice es (x_1,x_2)=(4,0), sobre la frontera 3x_1+x_2=12 (s_1=0), con holgura s_2=2 en x_1+x_2<=6.
  - **C3-B-4** [justificar · Criterio de parada y necesidad de Fase I · Avanzada · 20 pts]: Justifica cuándo termina el Simplex con óptimo certificado y por qué una igualdad 2x_1 + x_2 = 8 requiere inicialización artificial.
    - *Rúbrica*: Logro completo (20 pts): Explica costos reducidos de parada e infactibilidad del origen en =8.; Crédito parcial (10 pts): Explica solo uno de los dos criterios.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Optimalidad: ningún costo reducido permite mejorar Z. Una igualdad 2x_1+x_2=8 viola (0,0) y exige variable artificial en Fase I.

### C4 · Programación entera y ramificación (`#opt-c4` · Semana 10)
- **Acumulación desde**: O3
- **Forma A**:
  - **C4-A-1** [formular · Activación Big-M e implicación binaria · Intermedia · 25 pts]: Una bodega i in {1,2} tiene costo fijo F_i si se abre (y_i in {0,1}) y capacidad M_i para almacenar x_i >= 0. Además, si abre bodega 2 debe abrir bodega 1. Formula activación e implicación.
    - *Rúbrica*: Logro completo (25 pts): Escribe x_i <= M_i y_i y y_2 <= y_1.; Crédito parcial (12 pts): Acierta activación pero invierte implicación.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Activación: x_i <= M_i y_i. Implicación (y_2=1 -> y_1=1): y_2 <= y_1.
  - **C4-A-2** [calcular · Fallo del redondeo vs. óptimo entero · Intermedia · 25 pts]: En max Z = 5x_1 + 4x_2 s.a. 2x_1 + 3x_2 <= 9, x_1, x_2 in Z_+, el óptimo continuo es (4.5, 0) con Z=22.5? No, con x_1 <= 3 el óptimo continuo es (3, 1) no; con 3x_1 + 2x_2 <= 10 y 2x_1 + 3x_2 <= 9, el óptimo continuo es (2.4, 1.4) con Z=17.6. Evalúa (2,2), (3,0) y (2,1).
    - *Rúbrica*: Logro completo (25 pts): Verifica restricciones en los puntos enteros y selecciona Z*=15.; Crédito parcial (12 pts): Calcula Z sin verificar factibilidad en todas las restricciones.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: (2,2): 2(2)+3(2)=10>9 (infactible). (3,0): 9<=10 y 6<=9 -> Z=15. (2,1): 8<=10 y 7<=9 -> Z=14. Z*=15.
  - **C4-A-3** [interpretar · Árbol Branch & Bound y cota de relajación (habilidad previa O3) · Avanzada · 30 pts · Acumulada O5]: [Acumulada O3->O5] En Branch & Bound de maximización (resuelto por Simplex en cada nodo), Z_inc = 39 en (3,3). El nodo N4 da relajación x = (4.5, 1) con Z_RL = 41.2, y sus hijos dan N5: infactible, N6: entero (5,0) con Z=40. ¿Qué ocurre con Z_inc y la poda?
    - *Rúbrica*: Logro completo (30 pts): Justifica ramificar N4, podar N5 y actualizar Z_inc=40 en N6.; Crédito parcial (15 pts): Reconoce poda de N5 pero falla en N4 o Z_inc.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Como 41.2 > 39, N4 se ramifica (x_1<=4 y x_1>=5). N5 es infactible (poda). N6 es entero con Z=40 > 39, actualizando Z_inc=40.
  - **C4-A-4** [justificar · Cierre de árbol sin mejorar incumbente · Avanzada · 20 pts]: En minimización entera con Z_inc = 18, solo queda el nodo activo N7 cuya relajación lineal entrega cota Z_RL = 18.4. Justifica por qué puede cerrarse el algoritmo con Z* = 18.
    - *Rúbrica*: Logro completo (20 pts): Explica que Z_RL es cota inferior >= Z_inc en minimización.; Crédito parcial (10 pts): Concluye poda sin mencionar cota inferior.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: La relajación lineal en minimización acota por debajo cualquier solución entera del subárbol: 18.4 >= 18 cierra la rama por cota.
- **Forma B**:
  - **C4-B-1** [formular · Activación Big-M e implicación binaria · Intermedia · 25 pts]: Un servidor j in {1,2} tiene capacidad K_j si se enciende (y_j in {0,1}) para procesar x_j >= 0 peticiones. Por respaldo, encender servidor 1 obliga a encender servidor 2. Formula activación e implicación.
    - *Rúbrica*: Logro completo (25 pts): Escribe x_j <= K_j y_j y y_1 <= y_2.; Crédito parcial (12 pts): Acierta activación pero invierte implicación.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: x_j <= K_j y_j y y_1 <= y_2.
  - **C4-B-2** [calcular · Fallo del redondeo vs. óptimo entero · Intermedia · 25 pts]: En max Z = 6x_1 + 5x_2 s.a. 2x_1 + 2x_2 <= 7, 3x_1 + x_2 <= 8, x_1, x_2 in Z_+, el óptimo continuo es (2.25, 1.25) con Z=19.75. Evalúa (2,2), (2,1) y (1,2).
    - *Rúbrica*: Logro completo (25 pts): Verifica restricciones en puntos enteros y halla Z*=17.; Crédito parcial (12 pts): Calcula Z sin verificar factibilidad.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: (2,2): 8>7 (infactible). (2,1): 6<=7, 7<=8 -> Z=17. (1,2): 6<=7, 5<=8 -> Z=16. Z*=17.
  - **C4-B-3** [interpretar · Árbol Branch & Bound y cota de relajación (habilidad previa O3) · Avanzada · 30 pts · Acumulada O5]: [Acumulada O3->O5] En maximización con Z_inc = 28, el nodo N3 (Simplex relajado) da x=(3.5, 2) con Z_RL = 31. Al ramificar, N4 es entero con Z=30 y N5 tiene Z_RL = 27.5. ¿Qué ocurre?
    - *Rúbrica*: Logro completo (30 pts): Actualiza Z_inc=30 en N4 y poda N5 por cota 27.5<=30.; Crédito parcial (15 pts): Actualiza Z_inc pero no poda N5.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: N3 (31>28) ramifica. N4 entero actualiza Z_inc=30. N5 tiene cota 27.5 <= 30 y se poda por cota.
  - **C4-B-4** [justificar · Cierre de árbol sin mejorar incumbente · Avanzada · 20 pts]: En maximización entera, Z_inc = 50 y el único nodo pendiente N8 tiene cota relajada Z_RL = 49.8. Justifica la terminación del algoritmo.
    - *Rúbrica*: Logro completo (20 pts): Explica que Z_RL es cota superior <= Z_inc en maximización.; Crédito parcial (10 pts): Concluye poda sin mencionar cota superior.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Cota superior 49.8 < Z_inc = 50 -> imposible mejorar 50; poda por cota y termina.

### C5 · Programación con restricciones y transporte (`#opt-c5` · Semana 11)
- **Acumulación desde**: O4, O5
- **Forma A**:
  - **C5-A-1** [calcular · Propagación CP sobre dominios discretos · Intermedia · 25 pts]: Tres tareas tienen dominios iniciales D(t_1)={1,2,3}, D(t_2)={1,2,3}, D(t_3)={1,2,3}. Se impone AllDifferent(t_1,t_2,t_3), t_1 = 2 y t_3 >= t_1 + 1? No, t_3 > t_2 y t_2 != 3. ¿Qué valores quedan tras propagar?
    - *Rúbrica*: Logro completo (25 pts): Propaga singleton, exclusión y desigualdad llegando a (2,1,3).; Crédito parcial (12 pts): Propaga parcialmente AllDifferent sin completar cascada.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: t_1=2 -> D(t_2)={1,3}, D(t_3)={1,3}. t_2!=3 -> t_2=1. AllDifferent/t_3>t_2 -> t_3=3.
  - **C5-A-2** [formular · Transporte desbalanceado con ruta prohibida · Intermedia · 25 pts]: Plantas P1 (S_1=60), P2 (S_2=50) abastecen clientes C1 (D_1=45), C2 (D_2=45). La ruta P1->C2 está prohibida y el arco P2->C1 tiene capacidad máxima 20. Formula las restricciones de oferta, demanda y arco.
    - *Rúbrica*: Logro completo (25 pts): Usa <= en oferta excedente, = en demanda, x_{12}=0 y x_{21}<=20.; Crédito parcial (12 pts): Acierta cotas de arco pero deja oferta con =.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: x_{11}+x_{12}<=60, x_{21}+x_{22}<=50; x_{11}+x_{21}=45, x_{12}+x_{22}=45; x_{12}=0, 0<=x_{21}<=20.
  - **C5-A-3** [interpretar · Costo óptimo de transporte y holgura · Intermedia · 25 pts]: En el problema anterior con costos c_{11}=3, c_{21}=4, c_{22}=5, el óptimo envía x_{11}=45, x_{21}=0, x_{22}=45. ¿Cuál es el costo total y cuánta oferta queda sin usar en cada planta?
    - *Rúbrica*: Logro completo (25 pts): Calcula $360 e identifica holguras 15 en P1 y 5 en P2.; Crédito parcial (12 pts): Calcula $360 sin interpretar holguras.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Z* = 45(3) + 45(5) = 135 + 225 = $360. Holguras: P1 = 60-45 = 15, P2 = 50-45 = 5.
  - **C5-A-4** [justificar · Cotas y variables enteras en decisiones logísticas (habilidad previa O4/O5) · Avanzada · 25 pts · Acumulada O4]: [Acumulada O4/O5] Si usar la ruta P2->C2 exige contratar un camión dedicado (y_{22} in {0,1} con costo fijo $100 y x_{22} <= 50 y_{22}), justifica por qué cambia de PL a MILP y cómo se acota en Branch & Bound.
    - *Rúbrica*: Logro completo (25 pts): Justifica paso a MILP por y_{22} y rol de cota inferior en minimización.; Crédito parcial (12 pts): Reconoce MILP pero invierte el sentido de la cota.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: La binaria y_{22} convierte el transporte en MILP (carga fija). Su relajación lineal aporta la cota inferior usada para podar ramas en B&B.
- **Forma B**:
  - **C5-B-1** [calcular · Propagación CP sobre dominios discretos · Intermedia · 25 pts]: Tres turnos s_1, s_2, s_3 tienen dominios {1,2,3} con AllDifferent(s_1,s_2,s_3). Se fija s_2 = 1, s_1 != 3 y s_3 > s_1. ¿Qué asignación única resulta tras propagar?
    - *Rúbrica*: Logro completo (25 pts): Propaga singleton, exclusión y desigualdad llegando a (2,1,3).; Crédito parcial (12 pts): Propaga parcialmente sin aplicar s_1!=3.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: s_2=1 -> {2,3}; s_1!=3 -> s_1=2; s_3=3.
  - **C5-B-2** [formular · Transporte desbalanceado con ruta prohibida · Intermedia · 25 pts]: Bodegas B1 (S_1=70), B2 (S_2=40) abastecen tiendas T1 (D_1=50), T2 (D_2=40). La ruta B2->T1 está prohibida y el arco B1->T2 tiene capacidad máxima 25. Formula las restricciones.
    - *Rúbrica*: Logro completo (25 pts): Usa <= en oferta excedente, = en demanda, x_{21}=0 y x_{12}<=25.; Crédito parcial (12 pts): Acierta cotas pero deja oferta con =.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: x_{11}+x_{12}<=70, x_{21}+x_{22}<=40; x_{11}+x_{21}=50, x_{12}+x_{22}=40; x_{21}=0, 0<=x_{12}<=25.
  - **C5-B-3** [interpretar · Costo óptimo de transporte y holgura · Intermedia · 25 pts]: Con c_{11}=4, c_{12}=6, c_{22}=3, el envío óptimo es x_{11}=50, x_{12}=0, x_{22}=40. Calcula el costo total y la oferta sobrante.
    - *Rúbrica*: Logro completo (25 pts): Calcula $320 e identifica holgura 20 en B1 y 0 en B2.; Crédito parcial (12 pts): Calcula $320 sin holguras.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Z* = 50(4)+40(3) = $320. Sobrante B1 = 70-50 = 20, B2 = 40-40 = 0.
  - **C5-B-4** [justificar · Cotas y variables enteras en decisiones logísticas (habilidad previa O4/O5) · Avanzada · 25 pts · Acumulada O4]: [Acumulada O4/O5] Si habilitar B1->T1 cuesta $150 fijos mediante y_{11} in {0,1} y x_{11} <= 70 y_{11}, justifica el cambio de modelo y cómo opera la relajación en Branch & Bound.
    - *Rúbrica*: Logro completo (25 pts): Justifica MILP por y_{11} y cota inferior en minimización.; Crédito parcial (12 pts): Reconoce MILP pero invierte sentido de cota.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: La binaria y_{11} exige MILP; su relajación continua entrega cota inferior para podar en B&B.

### C6 · Transbordo y asignación (`#opt-c6` · Semana 13)
- **Acumulación desde**: O7
- **Forma A**:
  - **C6-A-1** [formular · Conservación de flujo en transbordo · Básica · 25 pts]: Un nodo intermedio H recibe flujo de O1 y O2 (x_{O1,H}, x_{O2,H}) y despacha hacia D1 y D2 (x_{H,D1}, x_{H,D2}) sin oferta ni demanda propia. Escribe su ecuación de balance.
    - *Rúbrica*: Logro completo (25 pts): Igualdad entrante - saliente = 0.; Crédito parcial (12 pts): Usa desigualdad en vez de igualdad.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: x_{O1,H} + x_{O2,H} - x_{H,D1} - x_{H,D2} = 0.
  - **C6-A-2** [calcular · Óptimo global vs. heurística miope en asignación · Intermedia · 30 pts]: Matriz de tiempos 3x3: Téc1=(6, 10, 14), Téc2=(8, 15, 11), Téc3=(12, 9, 13). Compara elegir el mínimo por fila (miope para Téc1->A, Téc2->B?, Téc3->B conflicto) vs. asignación óptima 1 a 1.
    - *Rúbrica*: Logro completo (30 pts): Detecta conflicto miope y halla asignación óptima global = 26.; Crédito parcial (15 pts): Identifica mínimos por fila sin resolver conflicto 1 a 1.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Permutaciones válidas: (A,C,B)=6+11+9=26 (óptimo), (B,A,C)=10+8+13=31, (A,B,C)=6+15+13=34.
  - **C6-A-3** [interpretar · Conveniencia del hub en transbordo · Intermedia · 25 pts]: Enviar 50 TB directo O->D cuesta $12/TB (cap 30 TB). Vía hub H cuesta $5 + $4 = $9/TB (cap 60 TB). ¿Por qué conviene el hub H y cuál es el ahorro frente a usar el enlace directo al máximo?
    - *Rúbrica*: Logro completo (25 pts): Justifica costo $9<$12, capacidad 60>=50 y ahorro $90.; Crédito parcial (12 pts): Elige H pero no cuantifica el ahorro.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: 50 TB por H: 50*9 = $450. Con 30 directo + 20 por H: 30(12)+20(9) = $540. Ahorro: $90.
  - **C6-A-4** [justificar · Asignación como caso especial de transporte (habilidad previa O7) · Avanzada · 20 pts · Acumulada O7]: [Acumulada O7] Justifica en qué se convierte un modelo de transporte cuando hay m=n=4, S_i=1, D_j=1 y se agregan variables binarias x_{ij} in {0,1} (o qué pasa si m=5 técnicos y n=3 tareas).
    - *Rúbrica*: Logro completo (20 pts): Explica S_i=D_j=1 y ajuste <= 1 en asignación rectangular.; Crédito parcial (10 pts): Explica el caso cuadrado pero falla el rectangular.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Asignación = transporte con oferta 1 y demanda 1. Si hay más técnicos que tareas (5>3), los técnicos usan <= 1.
- **Forma B**:
  - **C6-B-1** [formular · Conservación de flujo en transbordo · Básica · 25 pts]: Un router R recibe tráfico de N1 y N2 (x_{N1,R}, x_{N2,R}) y lo reenvía a S1 y S2 (x_{R,S1}, x_{R,S2}) sin tráfico local. Escribe la ecuación de conservación.
    - *Rúbrica*: Logro completo (25 pts): Igualdad entrante - saliente = 0.; Crédito parcial (12 pts): Usa desigualdad en vez de igualdad.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: x_{N1,R} + x_{N2,R} - x_{R,S1} - x_{R,S2} = 0.
  - **C6-B-2** [calcular · Óptimo global vs. heurística miope en asignación · Intermedia · 30 pts]: Matriz de costos 3x3: P1=(5, 9, 12), P2=(7, 14, 10), P3=(11, 8, 12). Halla el mínimo global de asignación 1 a 1.
    - *Rúbrica*: Logro completo (30 pts): Evita colisión miope y halla óptimo global = $23.; Crédito parcial (15 pts): Elige mínimos por fila con colisión.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Permutación óptima: P1->A (5) + P2->C (10) + P3->B (8) = $23.
  - **C6-B-3** [interpretar · Conveniencia del hub en transbordo · Intermedia · 25 pts]: Enviar 40 Gbps directo cuesta $14/Gbps (cap 20). Por el hub H cuesta $6 + $5 = $11/Gbps (cap 50). ¿Por qué usar H y cuánto ahorra frente a saturar el directo?
    - *Rúbrica*: Logro completo (25 pts): Justifica $11<$14, cap 50>=40 y ahorro $60.; Crédito parcial (12 pts): Elige H pero no calcula ahorro.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: 40*11 = $440 vs. 20(14)+20(11) = $500. Ahorro: $60.
  - **C6-B-4** [justificar · Asignación como caso especial de transporte (habilidad previa O7) · Avanzada · 20 pts · Acumulada O7]: [Acumulada O7] Justifica cómo se relaciona la asignación 1 a 1 con el modelo de transporte (O7) y qué restricción cambia si 3 personas postulan a 4 tareas opcionales (máximo 1 tarea por persona).
    - *Rúbrica*: Logro completo (20 pts): Explica S_i=D_j=1 y ajuste <= 1 en tareas sobrantes.; Crédito parcial (10 pts): Explica el caso cuadrado pero falla el rectangular.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Es transporte bipartito con ofertas y demandas unitarias. Con más tareas que personas, las tareas llevan <= 1.

### C7 · Vendedor viajero e integración (`#opt-c7` · Semana 17)
- **Acumulación desde**: O8, O9, O11
- **Forma A**:
  - **C7-A-1** [formular · Eliminación de subciclos DFJ en TSP · Intermedia · 25 pts]: En un TSP de 5 nodos, la solución con solo restricciones de grado produce los subciclos (1->2->1) y (3->4->5->3). Escribe la restricción DFJ para eliminar el subciclo S={1,2}.
    - *Rúbrica*: Logro completo (25 pts): Formula x_{12} + x_{21} <= 1.; Crédito parcial (12 pts): Usa <= 2 o prohíbe un arco individual.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: DFJ para S={1,2}: x_{12} + x_{21} <= |S|-1 = 1.
  - **C7-A-2** [calcular · Sensibilidad a demanda/capacidad y verificación (habilidad previa O11) · Avanzada · 25 pts · Acumulada O12]: [Acumulada O11/O12] Dos generadores: G1 ($20/kW, cap=30), G2 ($35/kW, cap=30). Si la demanda sube de D=25 a D=40 kW, calcula el nuevo óptimo PL, el costo adicional y verifica factibilidad.
    - *Rúbrica*: Logro completo (25 pts): Calcula Z*=950, delta=$450 y verifica capacidades.; Crédito parcial (12 pts): Calcula sin respetar cap=30 de G1.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: D=25: 25*20 = $500. D=40: 30*20 + 10*35 = 600 + 350 = $950 (+$450). Verificación: 30<=30, 10<=30, suma=40.
  - **C7-A-3** [interpretar · Ruta válida vs. demostración de optimalidad en TSP · Intermedia · 25 pts]: Tienes un tour TSP válido de costo 48 y la relajación de asignación (sin subciclos) tiene costo 44. ¿Qué puedes concluir sobre el óptimo verdadero Z*?
    - *Rúbrica*: Logro completo (25 pts): Establece 44 <= Z* <= 48 y necesidad de cerrar brecha.; Crédito parcial (12 pts): Identifica 48 como válido sin mencionar cota inferior.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Cota inferior = 44 (relajación), cota superior = 48 (tour válido). Se requieren cortes DFJ o ramificación para cerrar el gap.
  - **C7-A-4** [justificar · Defensa técnica en 4 pilares · Avanzada · 25 pts]: En una revisión técnica presentas un modelo MILP de logística con redundancia y costos fijos, omitiendo un gasto pasado de hace 3 años. Justifica los 4 pilares de tu defensa.
    - *Rúbrica*: Logro completo (25 pts): Cubre los 4 pilares (dominio, restricciones, método, límites).; Crédito parcial (12 pts): Cubre solo 2 pilares.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Defensa completa: (1) dominio, (2) restricciones + filtro de irrelevantes, (3) método MILP, (4) límites y supuestos.
- **Forma B**:
  - **C7-B-1** [formular · Eliminación de subciclos DFJ en TSP · Intermedia · 25 pts]: En un TSP de 6 nodos, la relajación de grado entrega los subciclos (2->3->4->2) y (1->5->6->1). Escribe la restricción DFJ para eliminar S={2,3,4}.
    - *Rúbrica*: Logro completo (25 pts): Formula sum x_{ij} <= 2 sobre S={2,3,4}.; Crédito parcial (12 pts): Usa <= 3 o prohíbe un arco individual.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: DFJ para |S|=3: sum_{i,j in S, i!=j} x_{ij} <= 2.
  - **C7-B-2** [calcular · Sensibilidad a demanda/capacidad y verificación (habilidad previa O11) · Avanzada · 25 pts · Acumulada O12]: [Acumulada O11/O12] Enlaces: L1 ($15/Gbps, cap=40), L2 ($30/Gbps, cap=40). Si la demanda sube de D=35 a D=55 Gbps, calcula el nuevo óptimo PL, el incremento y verifica factibilidad.
    - *Rúbrica*: Logro completo (25 pts): Calcula Z*=1050, delta=$525 y verifica capacidades.; Crédito parcial (12 pts): Calcula sin respetar cap=40.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: D=35: 35*15=$525. D=55: 40*15 + 15*30 = 600 + 450 = $1050 (+$525).
  - **C7-B-3** [interpretar · Ruta válida vs. demostración de optimalidad en TSP · Intermedia · 25 pts]: Tienes un recorrido válido de costo 62 y la relajación de asignación (con 2 subciclos) da costo 57. ¿Qué concluyes sobre Z*?
    - *Rúbrica*: Logro completo (25 pts): Establece 57 <= Z* <= 62 y necesidad de cerrar brecha.; Crédito parcial (12 pts): Solo identifica cota superior.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: 57 (cota inferior relajada) <= Z* <= 62 (tour válido).
  - **C7-B-4** [justificar · Defensa técnica en 4 pilares · Avanzada · 25 pts]: Defiende ante gerencia la elección de CP vs. MILP en un problema de horarios sin costos fijos lineales, explicando los 4 pilares técnicos.
    - *Rúbrica*: Logro completo (25 pts): Cubre los 4 pilares (dominio, restricciones, método, límites).; Crédito parcial (12 pts): Cubre solo 2 pilares.; Sin evidencia / error grave (0 pts): No identifica las variables, ecuaciones o criterios esenciales.
    - *Solución*: Defensa: (1) dominio discreto, (2) NoOverlap/precedencias, (3) CP con propagación, (4) límites de determinismo.

## 5. Tres proyectos laborales (`P1`–`P3`)

### P1 · Plan de producción e inventario multiperíodo (PL) (`#opt-p1` · Semana 7)
- **Empresa / Cargo**: AndesCircuits S.A. (Valparaíso) — Analista Junior de Planificación de Operaciones
- **Encargo**: La gerencia de operaciones de AndesCircuits S.A. necesita un plan maestro de producción para las próximas 4 semanas en dos líneas de tarjetas electrónicas (T1 y T2). Debes decidir cuántas unidades fabricar en horario regular, cuántas en horas extra y cuánto inventario mantener al cierre de cada semana para cubrir la demanda sin quiebres de stock, respetando las 180 h semanales regulares, el tope de 45 h extra y el stock de seguridad al final de la semana 4, al mínimo costo total.
- **Datos descargables**: `optimizacion/data/p1-andescircuits.csv`, `optimizacion/data/p1-andescircuits.json`
- **Entregables**: Documento breve con formulación matemática indexada (conjuntos, parámetros, variables, objetivo y restricciones).; Script reproducible en Python (scipy.optimize.linprog con method='highs') que lea el CSV/JSON.; Tabla de plan óptimo semanal (producción regular, extra, inventario y holguras de máquina).; Memo ejecutivo de 1 página explicando en qué semanas conviene adelantar producción.
- **Rúbrica**: Formulación multiperíodo y balance I_t = I_{t-1} + p_t + e_t - d_t (30%); Implementación reproducible en Python (linprog) (30%); Validación independiente de factibilidad y holguras (20%); Interpretación gerencial de cuello de botella (20%)
- **Escenario nuevo**: En la semana 3 se detiene una línea de soldadura: la capacidad regular baja de 180 h a 135 h (-25%) y el costo de hora extra en semana 3 sube 20%. ¿Qué debes cambiar en tu modelo y qué ocurre si la capacidad conjunta (135 + 45 = 180 h) no alcanza?

### P2 · Distribución de recursos en red de transporte y transbordo (`#opt-p2` · Semana 11)
- **Empresa / Cargo**: TeleRed Austral Ltda. (Zona Centro-Sur) — Ingeniero/a de Redes y Distribución
- **Encargo**: TeleRed Austral Ltda. debe despachar 170 unidades de equipamiento energético desde 2 centros de acopio (O1=90, O2=80) hacia 3 nodos críticos (D1=55, D2=60, D3=55), utilizando 2 hubs de consolidación (H1, H2) y un enlace directo limitado O1->D1. El arco O2->D3 está prohibido y cada enlace tiene capacidad máxima. Tu misión es minimizar el costo total de transporte garantizando conservación de flujo en cada nodo.
- **Datos descargables**: `optimizacion/data/p2-telered.csv`, `optimizacion/data/p2-telered.json`
- **Entregables**: Diagrama de red dirigido indicando ofertas, demandas, capacidades y arcos prohibidos.; Script Python que cargue los arcos activos desde CSV y resuelva con linprog.; Tabla de verificación nodo por nodo (flujo entrante, saliente y balance = b_k).; Recomendación operativa sobre saturación de enlaces y rol de H1 y H2.
- **Rúbrica**: Modelamiento de conservación de flujo y exclusión de arcos (30%); Implementación indexada en Python desde CSV/JSON (30%); Verificación de balance nodo por nodo (20%); Análisis de uso de hubs vs. enlace directo (20%)
- **Escenario nuevo**: Un corte vial cierra el tramo H1->D1 (u_{H1,D1} = 0) y la demanda de D3 sube en 15 unidades (de 55 a 70) manteniéndose la oferta total en 170. ¿Cómo adaptas el modelo y qué detectará el solver?

### P3 · Planificación de servicios técnicos (MILP, asignación y rutas) (`#opt-p3` · Semana 17)
- **Empresa / Cargo**: ServiTec Ingeniería SpA — Jefe/a de Despacho y Optimización Operativa
- **Encargo**: ServiTec Ingeniería SpA debe atender 3 órdenes técnicas (J1, J2, J3) activando un subconjunto de 3 cuadrillas (K1, K2, K3) con costo fijo de turno y asignando 1-a-1 respetando certificación de alta tensión (K2 no puede atender J1 ni J3 de alta tensión). Además, la cuadrilla líder debe recorrer un circuito cerrado desde la base (nodo 0) visitando las órdenes de inspección minimizando kilómetros sin subciclos.
- **Datos descargables**: `optimizacion/data/p3-servitec.csv`, `optimizacion/data/p3-servitec.json`
- **Entregables**: Formulación MILP completa (binarias de turno y_k, asignación x_{kj} y arcos de ruta z_{ij} con DFJ/MTZ).; Script en Python (scipy.optimize.milp) que resuelva el problema combinado.; Verificación independiente de habilidades, activación x_{kj} <= y_k y ausencia de subciclos.; Defensa técnica estructurada en los 4 pilares (dominio, restricciones, método y límites).
- **Rúbrica**: Formulación de binarias, compatibilidad y eliminación de subciclos (35%); Implementación en Python con scipy.optimize.milp (25%); Validación de compatibilidad y recorrido hamiltoniano (20%); Defensa técnica en 4 pilares (20%)
- **Escenario nuevo**: La cuadrilla K3 entra en licencia médica (y_3 = 0) y se exige que las órdenes J1 y J3 (ambas de alta tensión) queden cubiertas. ¿Qué ocurre al adaptar tu modelo con y_3 = 0?

## 6. Certamen final integrador (`#opt-certamen-final`, 90 min, práctica)

- **Carácter**: Práctica integradora del curso (simulacro no calificatorio para la nota oficial INF30625).
- **Desglose de tiempo**: Problema 1 · Formulación e interpretación (30 min, 35 pts), Problema 2 · Resolución y justificación del método (30 min, 35 pts), Problema 3 · Transferencia a escenario modificado (30 min, 30 pts)

### Forma A
- **CF-A-1 — Problema 1 · Formulación con interpretación (Red eléctrica de respaldo)** (30 min, 35 pts): Una clínica opera 2 generadores (G1, G2). Encender G1 cuesta $150 fijos y genera hasta 40 kW a $18/kW; encender G2 cuesta $90 fijos y genera hasta 30 kW a $25/kW. La demanda mínima es 50 kW y, por norma técnica, si se enciende G2 debe estar encendido G1. Decide la formulación correcta y explica por qué el costo fijo exige variables binarias.
  - *Rúbrica*: Variables binarias y acoplamiento x_i <= C_i y_i (15 pts); Implicación lógica y demanda (10 pts); Justificación escrita del porqué (10 pts)
  - *Solución desarrollada*: Conjuntos: {1,2}. Variables: x_1, x_2 >= 0 (kW), y_1, y_2 in {0,1}. Objetivo: min 150y_1 + 90y_2 + 18x_1 + 25x_2. Restricciones: x_1 <= 40y_1, x_2 <= 30y_2, x_1 + x_2 >= 50, y_2 <= y_1. Sin binarias no es posible apagar G2 sin pagar $90.
- **CF-A-2 — Problema 2 · Resolución y justificación del método** (30 min, 35 pts): Para el modelo MILP del Problema 1 (demanda 50 kW, G1 cap 40 kW a $18 + $150 fijo, G2 cap 30 kW a $25 + $90 fijo, y_2 <= y_1): calcula la decisión óptima de despacho y justifica qué método garantiza optimalidad frente a la relajación lineal.
  - *Rúbrica*: Cálculo exacto de x_1*, x_2* y Z* (15 pts); Elección e idoneidad del método (MILP / B&B) (10 pts); Explicación de brecha en relajación lineal (10 pts)
  - *Solución desarrollada*: Como G1 máx es 40 kW < 50 kW, es obligatorio encender G2 (y_2=1) y por y_2<=y_1 también G1 (y_1=1). Al ser G1 más barato por kW ($18 < $25), se satura x_1=40 y se cubre el resto con x_2=10: Z* = 150+90+40(18)+10(25) = $1.210. La relajación lineal pondría y_2=10/30=0.333 ($30 en vez de $90), exigiendo Branch & Bound.
- **CF-A-3 — Problema 3 · Transferencia a escenario modificado** (30 min, 30 pts): Escenario modificado: la clínica exige además una batería de respaldo (b in {0,1}, costo fijo $200, capacidad 20 kW a $10/kW) que reemplaza la obligación de usar G2 si la demanda sube a 60 kW, o bien permite cubrir 60 kW sin G2. ¿Qué decisión minimiza el costo en D=60 kW y qué restricción del modelo original debes modificar?
  - *Rúbrica*: Adaptación de restricciones y variables (12 pts); Comparación cuantitativa de alternativas (10 pts); Justificación de la decisión final (8 pts)
  - *Solución desarrollada*: Opción 1 (G1+G2): 150+90+40(18)+20(25) = $1.460. Opción 2 (G1+Batería): 150+200+40(18)+20(10) = $1.270 (ahorro $190, y_2=0 cumple y_2<=y_1). Se debe agregar b, x_b<=20b y ampliar la suma de demanda.

### Forma B
- **CF-B-1 — Problema 1 · Formulación con interpretación (Centro de cómputo)** (30 min, 35 pts): Un datacenter dispone de 2 clústeres (C1, C2). Activar C1 cuesta $180 fijos y procesa hasta 50 TB a $14/TB; activar C2 cuesta $100 fijos y procesa hasta 40 TB a $22/TB. Debe procesar al menos 65 TB y, por política de replicación, activar C2 exige activar C1. Decide la formulación y explica por qué necesitas binarias.
  - *Rúbrica*: Variables binarias y acoplamiento x_i <= K_i y_i (15 pts); Implicación lógica y demanda (10 pts); Justificación escrita del porqué (10 pts)
  - *Solución desarrollada*: min 180y_1 + 100y_2 + 14x_1 + 22x_2 sujeto a x_1 <= 50y_1, x_2 <= 40y_2, x_1 + x_2 >= 65, y_2 <= y_1, x >= 0, y in {0,1}.
- **CF-B-2 — Problema 2 · Resolución y justificación del método** (30 min, 35 pts): Para el modelo del Problema 1 (demanda 65 TB, C1 cap 50 a $14+$180 fijo, C2 cap 40 a $22+$100 fijo): calcula la decisión óptima y justifica por qué la relajación lineal no basta para certificar el óptimo.
  - *Rúbrica*: Cálculo exacto de x_1*, x_2* y Z* (15 pts); Elección del método MILP / B&B (10 pts); Explicación de brecha relajada (10 pts)
  - *Solución desarrollada*: C1 se satura en 50 TB ($14<$22) y C2 cubre 15 TB: Z* = 180+100+50(14)+15(22) = $1.310. En relajación lineal y_2=15/40=0.375, subestimando el costo fijo a $37.50.
- **CF-B-3 — Problema 3 · Transferencia a escenario modificado** (30 min, 30 pts): Escenario modificado: se habilita un clúster nube C3 (c in {0,1}, fijo $220, cap 25 TB a $8/TB) y la demanda sube a 75 TB. ¿Qué combinación conviene elegir para 75 TB y cómo adaptas el modelo?
  - *Rúbrica*: Adaptación de restricciones y variables (12 pts); Comparación cuantitativa de alternativas (10 pts); Justificación de la decisión final (8 pts)
  - *Solución desarrollada*: C1+C2 para 75 TB: 180+100+50(14)+25(22) = $1.530. C1+C3 para 75 TB: 180+220+50(14)+25(8) = $1.300 (ahorro $230).

## 7. Procedencia y licencias

- Todos los textos pedagógicos, ejercicios, rúbricas, soluciones, datasets CSV/JSON y componentes interactivos SVG/JS de Optimización son creación original del repositorio `nicojjl/python-book-es`, sin material de terceros con copyright restringido.
- Las referencias computacionales utilizan `Python 3` (PSF License) y `SciPy` / `HiGHS` (BSD-3-Clause / MIT).
