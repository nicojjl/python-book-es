# Dossier de revisión externa · Optimización (INF30625)

<!-- Generado por tools/build-optimizacion-docs.mjs -->

13 módulos, 29 clases, 104 ítems de banco, 7 controles en dos formas, 3 proyectos y un simulacro de 90 minutos.

## Hallazgos de la auditoría didáctica

El banco y los controles mezclan sus alternativas por intento. El verificador numérico identifica los ítems que requieren revisión manual. El simulacro permite practicar con pautas locales.

## Trayectoria y objetivos

| Módulo | Semanas | Clases |
| --- | --- | --- |
| **O0 · Nivelación: Álgebra Lineal y Estructuras en Python** | 1 | `#opt-o0-1` Sistemas lineales, matrices y pivoteo gaussiano; `#opt-o0-2` Semiplanos, convexidad básica y grafos en Python |
| **O1 · Fundamentos de Modelamiento Matemático** | 2 | `#opt-o1-1` Del encargo al modelo; `#opt-o1-2` Problemas CSP vs. problemas COP; `#opt-o1-3` Factibilidad, óptimo local y óptimo global |
| **O2 · Programación lineal y método gráfico** | 3 | `#opt-o2-1` Construir la región factible y hallar el óptimo; `#opt-o2-2` Distinguir los cuatro regímenes geométricos; `#opt-o2-3` Comparar dos objetivos sobre una región no acotada |
| **O3 · Método simplex** | 4 | `#opt-o3-1` Relacionar pivotes simplex con vértices; `#opt-o3-2` Resolver un modelo de tres variables e interpretar la parada |
| **O4 · Programación lineal entera y binaria** | 5, 6 | `#opt-o4-1` Graficar puntos enteros y evaluar el redondeo; `#opt-o4-2` Formular decisiones binarias y reglas lógicas; `#opt-o4-3` Verificar restricciones de selección y turnos |
| **O5 · Ramificación y acotamiento** | 7 | `#opt-o5-1` Construir un árbol y justificar las podas; `#opt-o5-2` Certificar la optimalidad con cotas e incumbente |
| **O6 · Programación con restricciones** | 8 | `#opt-o6-1` Propagar dominios y aplicar retroceso; `#opt-o6-2` Pasar de satisfacción a optimización con restricciones |
| **O7 · Transporte** | 9, 10 | `#opt-o7-1` Formular y verificar una tabla de envíos; `#opt-o7-2` Analizar desbalance, capacidades y métodos de transporte |
| **O8 · Transbordo** | 11 | `#opt-o8-1` Verificar la conservación de flujo por nodo; `#opt-o8-2` Modelar transbordo en una red telemática |
| **O9 · Asignación** | 12, 13 | `#opt-o9-1` Modelar la asignación uno a uno; `#opt-o9-2` Comparar la asignación óptima con una heurística |
| **O10 · Vendedor viajero** | 14 | `#opt-o10-1` Detectar y eliminar subciclos; `#opt-o10-2` Distinguir factibilidad de optimalidad de una ruta |
| **O11 · Implementación computacional** | 15 | `#opt-o11-1` Interpretar casos ilustrativos de un solucionador; `#opt-o11-2` Verificar independientemente una solución de redes |
| **O12 · Integración y defensa técnica** | 16, 17 | `#opt-o12-1` Comparar políticas y analizar cambios en los datos; `#opt-o12-2` Justificar el modelo y sus límites en una revisión |

- **Controles** · `C1` (Semana 3, `#opt-c1`), `C2` (Semana 5, `#opt-c2`), `C3` (Semana 7, `#opt-c3`), `C4` (Semana 10, `#opt-c4`), `C5` (Semana 11, `#opt-c5`), `C6` (Semana 13, `#opt-c6`), `C7` (Semana 17, `#opt-c7`)
- **Proyectos** · `P1` (Semana 7, `#opt-p1`), `P2` (Semana 11, `#opt-p2`), `P3` (Semana 17, `#opt-p3`)
- **Simulacro** · `#opt-certamen-final`


### O0 · Nivelación: Álgebra Lineal y Estructuras en Python

- `#opt-o0-1` · Dado un sistema de dos ecuaciones lineales con solución única, obtén el punto de intersección mediante eliminación. Para comprobarlo, comprueba el par en ambas ecuaciones. Práctica `O0-CAL-01`. Evaluaciones del módulo Formativa.
- `#opt-o0-2` · Dada una desigualdad lineal y un vector de tráfico, determina qué semiplano cumple la cota. Para comprobarlo, justifica el sentido de la desigualdad y verifica el vector por sustitución. Práctica `O0-FOR-01`. Evaluaciones del módulo Formativa.

### O1 · Fundamentos de Modelamiento Matemático

- `#opt-o1-1` · Dado un encargo de producción con dos recursos, formula el objetivo y las restricciones de capacidad. Para comprobarlo, declara las unidades y asigna cada coeficiente al recurso y producto correctos. Práctica `O1-CON-01`. Evaluaciones del módulo C1, C2.
- `#opt-o1-2` · Dado un problema de reparto con y sin costos eléctricos, clasifica ambos modelos como CSP o COP. Para comprobarlo, identifica las restricciones que se conservan y escribe el objetivo que los distingue. Práctica `O1-FOR-01`. Evaluaciones del módulo C1, C2.
- `#opt-o1-3` · Dado un modelo lineal y un plan candidato, determina si el plan es factible antes de compararlo. Para comprobarlo, comprueba todas las cotas, calcula sus holguras y evita declarar optimalidad a partir de un solo plan. Práctica `O1-CAL-01`. Evaluaciones del módulo C1, C2.

### O2 · Programación lineal y método gráfico

- `#opt-o2-1` · Dado un PL de dos variables y dos recursos, obtén los vértices factibles y el máximo. Para comprobarlo, comprueba los cuatro vértices y el valor objetivo en cada uno. Práctica `O2-CAL-01`. Evaluaciones del módulo C2, C3.
- `#opt-o2-2` · Dada una región factible y un cambio en el objetivo, determina qué puntos maximizan la función sobre una arista. Para comprobarlo, justifica que ambos extremos y todas sus combinaciones tienen el mismo valor. Práctica `O2-FOR-01`. Evaluaciones del módulo C2, C3.
- `#opt-o2-3` · Dada una región no acotada con una demanda mínima, determina si un objetivo de costo tiene mínimo finito. Para comprobarlo, exhibe un plan factible y una cota inferior que alcance ese plan. Práctica `O2-CON-01`. Evaluaciones del módulo C2, C3.

### O3 · Método simplex

- `#opt-o3-1` · Dada una tabla inicial de Simplex con variables de holgura, ejecuta el primer pivote. Para comprobarlo, identifica entrada, salida, nueva base y valor objetivo. Práctica `O3-CAL-01`. Evaluaciones del módulo C3.
- `#opt-o3-2` · Dada una tabla de maximización y una restricción de mínimo, justifica el criterio de parada y cuándo aplicar Fase I. Para comprobarlo, comprueba el signo de los costos reducidos y muestra por qué el origen falla. Práctica `O3-CON-01`. Evaluaciones del módulo C3.

### O4 · Programación lineal entera y binaria

- `#opt-o4-1` · Dada una relajación continua con óptimo fraccionario, compara el redondeo con el mejor plan entero. Para comprobarlo, verifica todas las cotas del plan y calcula su aporte. Práctica `O4-CAL-01`. Evaluaciones del módulo C4, C5.
- `#opt-o4-2` · Dado un encargo con apertura obligatoria y capacidad, modela las decisiones binarias y su vínculo con el flujo. Para comprobarlo, comprueba los casos de planta abierta y cerrada y el sentido de la implicación. Práctica `O4-CON-01`. Evaluaciones del módulo C4, C5.
- `#opt-o4-3` · Dado un turno que requiere habilitar una instalación, formula la regla de activación y una condición lógica entre dos permisos. Para comprobarlo, rechaza un permiso incompatible al sustituir sus valores binarios. Práctica `O4-FOR-01`. Evaluaciones del módulo C4, C5.

### O5 · Ramificación y acotamiento

- `#opt-o5-1` · Dado un nodo fraccionario y sus dos hijos, construye la partición de la variable y decide qué ramas seguir. Para comprobarlo, cubre todos los valores enteros y justifica el descarte o la actualización de cada hijo. Práctica `O5-FOR-01`. Evaluaciones del módulo C4.
- `#opt-o5-2` · Dada una incumbente y las cotas de las ramas vivas, certifica si la búsqueda puede terminar. Para comprobarlo, compara cada cota con la incumbente en el sentido correcto del objetivo. Práctica `O5-CAL-01`. Evaluaciones del módulo C4.

### O6 · Programación con restricciones

- `#opt-o6-1` · Dados tres dominios finitos con restricciones de precedencia y exclusión, propaga dominios y determina la asignación factible. Para comprobarlo, muestra qué restricción elimina cada valor descartado. Práctica `O6-CON-01`. Evaluaciones del módulo C5.
- `#opt-o6-2` · Dadas tareas con recursos que no se pueden compartir simultáneamente, justifica cómo modelar los horarios con CP. Para comprobarlo, distingue dominios, precedencias y no solapamiento, y explicita el supuesto de duraciones conocidas. Práctica `O6-CAL-01`. Evaluaciones del módulo C5.

### O7 · Transporte

- `#opt-o7-1` · Dado un plan de transporte con ofertas, demandas y tarifas, verifica sus balances y calcula su costo. Para comprobarlo, reporta el costo total y los sobrantes por origen. Práctica `O7-CAL-01`. Evaluaciones del módulo C5, C6.
- `#opt-o7-2` · Dada una tabla desbalanceada con una ruta prohibida y un tope de arco, escribe las restricciones de transporte. Para comprobarlo, separa oferta máxima de demanda exacta y respeta ambos límites de arco. Práctica `O7-FOR-01`. Evaluaciones del módulo C5, C6.

### O8 · Transbordo

- `#opt-o8-1` · Dado un router de dos entradas y dos salidas sin demanda local, escribe y comprueba su balance. Para comprobarlo, usa signos opuestos para entradas y salidas y un flujo neto igual a cero. Práctica `O8-CON-01`. Evaluaciones del módulo C6.
- `#opt-o8-2` · Dado un enlace directo y una ruta por un hub con capacidades, compara dos encaminamientos factibles. Para comprobarlo, verifica cantidades, costos y el ahorro de la ruta elegida. Práctica `O8-CAL-01`. Evaluaciones del módulo C6.

### O9 · Asignación

- `#opt-o9-1` · Dados cinco técnicos y tres tareas obligatorias, formula una asignación rectangular uno a uno. Para comprobarlo, exige una persona por tarea y permite técnicos libres. Práctica `O9-FOR-01`. Evaluaciones del módulo C6.
- `#opt-o9-2` · Dada una matriz de tiempos con mínimos en conflicto, encuentra la asignación global de menor costo. Para comprobarlo, cubre cada tarea una vez y explica por qué los mínimos por fila no son admisibles. Práctica `O9-CAL-01`. Evaluaciones del módulo C6.

### O10 · Vendedor viajero

- `#opt-o10-1` · Dada una solución de grado que forma dos ciclos, escribe un corte DFJ para uno de los subconjuntos. Para comprobarlo, evalúa el corte con la solución para demostrar que la elimina. Práctica `O10-CON-01`. Evaluaciones del módulo C7.
- `#opt-o10-2` · Dados un tour factible y una relajación que contiene subciclos, acota el costo óptimo del TSP. Para comprobarlo, etiqueta cada cota y explica si la brecha permite certificar el tour. Práctica `O10-CAL-01`. Evaluaciones del módulo C7.

### O11 · Implementación computacional

- `#opt-o11-1` · Dados capacidades, costos y un cambio de demanda, reconstruye y verifica el óptimo computacional de un despacho. Para comprobarlo, comprueba demanda, capacidades y objetivo en los dos escenarios. Práctica `O11-FOR-01`. Evaluaciones del módulo Formativa.
- `#opt-o11-2` · Dado un nuevo volumen de tráfico y un despacho propuesto, audita el plan con un cálculo independiente. Para comprobarlo, verifica los límites de ambos enlaces y cuantifica el incremento de costo. Práctica `O11-CAL-01`. Evaluaciones del módulo Formativa.

### O12 · Integración y defensa técnica

- `#opt-o12-1` · Dado un despacho base y un aumento de demanda, compara el costo óptimo de ambos escenarios. Para comprobarlo, identifica la capacidad que se activa y cuantifica el aumento. Práctica `O12-CAL-01`. Evaluaciones del módulo C7.
- `#opt-o12-2` · Dado un encargo logístico con activación y un gasto histórico, defiende la formulación y el método ante una revisión. Para comprobarlo, explicita dominios, restricciones, método y alcance de los supuestos. Práctica `O12-FOR-01`. Evaluaciones del módulo C7.

## Banco 2026.12.3

### O0-CON-01

Detectar errores al interpretar el sentido de una desigualdad lineal en R^2.

Un estudiante grafica la restricción 2x_1 + x_2 <= 6. Traza la recta 2x_1 + x_2 = 6 y sombrea la región donde está el punto (4, 2) argumentando que ambos coeficientes son positivos. ¿Qué debe revisar?

- A) Probar el punto: da 10 > 6, así que su lado queda fuera. **[correcta]** Correcto: el paso de prueba de semiplano con (0,0) da 0 <= 6 (válido), mientras (4,2) da 10 > 6.
- B) Descartar el modelo lineal: una pendiente negativa impide distinguir los dos lados de la frontera. **[sin crédito]** Revisa el paso de evaluación del punto de prueba: una recta con pendiente negativa sigue siendo lineal; el error está en qué lado del semiplano cumple <= 6.
- C) Invertir la desigualdad para incluir el punto (4, 2). **[sin crédito]** Revisa el paso de graficación, no cambies la ecuación del problema: el enunciado exige <= 6.
- D) Sombrear donde está el punto porque ambas coordenadas son positivas y satisfacen la no negatividad. **[sin crédito]** Cumplir la no negatividad no implica cumplir la cota de capacidad.

**Solución** · Al evaluar (0, 0) en 2x_1 + x_2 <= 6 se obtiene 0 <= 6 (verdadero). En cambio, (4, 2) entrega 2(4) + 2 = 10 > 6 (falso). Por tanto, la región factible es el semiplano que contiene al origen, debajo de la recta.

### O0-CAL-01

Calcular la intersección de dos rectas frontera y evaluar una función lineal.

Calcula el punto de intersección entre x_1 + x_2 = 5 y 2x_1 - x_2 = 4, y evalúa f(x_1, x_2) = 10x_1 + 6x_2 en dicho punto.

- A) (3, 2) con f = 38 **[sin crédito]** Se intercambiaron los pesos al evaluar: 10 multiplica la primera coordenada.
- B) (3, 2) con f = 42 **[correcta]** Correcto: 3x_1 = 9 -> x_1 = 3, x_2 = 2, y f(3,2) = 30 + 12 = 42.
- C) (2, 3) con f = 38 **[sin crédito]** Revisa el paso de resolución del sistema: en (2, 3), 2(2) - 3 = 1 != 4.
- D) (3, 2) con f = 36 **[sin crédito]** Revisa la ecuación de evaluación f(x_1, x_2) = 10(3) + 6(2) = 42, no 36.

**Solución** · Sumando x_1 + x_2 = 5 y 2x_1 - x_2 = 4 se obtiene 3x_1 = 9 -> x_1 = 3. Luego x_2 = 5 - 3 = 2. Evaluando: f(3, 2) = 10(3) + 6(2) = 42.

### O0-FOR-01

Expresar geométricamente una restricción de ancho de banda compartido.

Un enlace telemático de 120 Mbps transporta flujos de video (x_1 Mbps) y telemetría (x_2 Mbps). Por política de calidad, la telemetría debe recibir al menos un tercio del tráfico de video. ¿Qué par de desigualdades representa correctamente ambas condiciones?

- A) x_1 + x_2 = 120, x_2 <= x_1 / 3, x_1, x_2 >= 0 **[sin crédito]** Revisa el supuesto de saturación y el sentido de 'al menos': el enlace no está obligado a usarse al 100% y 'al menos' es >=.
- B) x_1 + x_2 <= 120, x_2 <= x_1 / 3, x_1, x_2 >= 0 **[sin crédito]** La tercera parte es un mínimo de telemetría, no un máximo.
- C) x_1 + x_2 <= 120, x_1 <= 3x_2, x_1, x_2 >= 0 **[correcta]** Correcto: x_1 + x_2 <= 120 modela el enlace y x_2 >= x_1/3 equivale a x_1 - 3x_2 <= 0.
- D) x_1 + x_2 <= 120, 3x_1 <= x_2, x_1, x_2 >= 0 **[sin crédito]** Revisa la ecuación de proporción: 3x_1 <= x_2 exige que la telemetría sea al menos el triple del video, no un tercio.

**Solución** · 1) Capacidad: x_1 + x_2 <= 120. 2) Política de calidad: x_2 >= (1/3)x_1, equivalente a x_1 - 3x_2 <= 0. 3) No negatividad: x_1, x_2 >= 0.

### O1-CON-01

Identificar errores de consistencia dimensional y balance multiperíodo.

En un modelo de inventario semanal se escribió: I_t = I_{t-1} + p_t + d_t, donde p_t es producción en cajas y d_t es demanda en pallets. ¿Qué debe corregir primero el estudiante?

- A) Conservar la suma y declarar inventario binario para representar si quedan existencias cada semana. **[sin crédito]** Revisa la ecuación de conservación: el inventario es continuo o entero no negativo, y el error grave es el signo +d_t y la mezcla de unidades.
- B) Convertir la demanda a cajas y conservar el signo positivo. **[sin crédito]** Revisa la ecuación física del inventario: sumar la demanda haría crecer el stock cuando se vende producto.
- C) Restar la demanda y convertir la producción a pallets, conservando el inventario previo en cajas. **[sin crédito]** Los tres términos del balance deben quedar en una unidad común.
- D) Restar la demanda y convertirla a la misma unidad que producción e inventario. **[correcta]** Correcto: la ecuación correcta es I_t = I_{t-1} + p_t - d_t con todas las variables en la misma unidad física.

**Solución** · Todo balance de flujo/inventario cumple entrada - salida: I_t = I_{t-1} + p_t - d_t. Además, p_t, d_t e I_t deben medirse en la misma unidad (por ejemplo, convertir pallets a cajas antes de sumar).

**Verificación manual** · Corrige unidades simbólicas; el problema no da un factor de conversión.

### O1-CAL-01

Verificar el inventario final y costo total de un plan de 2 períodos.

Con I_0 = 10, demandas d_1 = 25, d_2 = 20, producciones p_1 = 30, p_2 = 15, costo de producción $4/unidad y costo de mantener inventario al cierre de cada período $1/unidad, calcula I_1, I_2 y el costo total.

- A) I_1 = 15, I_2 = 10; costo $190. **[sin crédito]** El costo incluye ambos cierres, no solo las diez unidades del último.
- B) I_1 = 15, I_2 = 10; costo $205. **[correcta]** Correcto: I_1 = 10+30-25 = 15, I_2 = 15+15-20 = 10; costo = 4(45) + 1(15+10) = 180 + 25 = $205.
- C) I_1 = 15, I_2 = 10; costo $180. **[sin crédito]** Revisa la ecuación del costo objetivo: olvidaste sumar el costo de almacenamiento 1*(I_1 + I_2) = $25.
- D) I_1 = 5, I_2 = 0; costo $185. **[sin crédito]** Revisa el paso de cálculo de I_1: olvidaste incluir el inventario inicial I_0 = 10.

**Solución** · I_1 = 10 + 30 - 25 = 15. I_2 = 15 + 15 - 20 = 10. Costo de producción = 4(30 + 15) = 180. Costo de inventario = 1(15 + 10) = 25. Total = $205.

### O1-FOR-01

Distinguir entre CSP y COP y formular un modelo indexado de servidores.

Una empresa asigna cargas x_i (en vCPU) a servidores i in S, cada uno con capacidad C_i y costo eléctrico c_i por vCPU, para cubrir una demanda total D. ¿Qué diferencia a un modelo COP bien formulado frente a un CSP?

- A) El CSP escoge la asignación de menor costo entre todas las que cumplen capacidad y demanda. **[sin crédito]** Revisa el supuesto sobre CSP: un CSP se detiene en la primera solución factible sin minimizar costos.
- B) El COP minimiza las vCPU totales sin ponderar el costo eléctrico. **[sin crédito]** Minimizar carga total no representa las diferencias de costo por servidor.
- C) El COP conserva las restricciones y añade min Z = sum_{i in S} c_i x_i. **[correcta]** Correcto: el CSP verifica factibilidad y el COP optimiza la función objetivo Z sobre la región factible.
- D) El COP sustituye las cotas de los servidores por una igualdad de demanda y agrega el costo. **[sin crédito]** Revisa el supuesto de factibilidad: un COP conserva todas las restricciones físicas de capacidad.

**Solución** · Conjunto: S. Parámetros: C_i, c_i, D. Variables: x_i >= 0. Restricciones: 0 <= x_i <= C_i (para todo i in S) y sum_{i in S} x_i >= D. Solo hasta aquí es un CSP; al agregar min Z = sum_{i in S} c_i x_i pasa a ser un COP.

**Verificación manual** · Clasifica CSP frente a COP en un modelo simbólico, sin coeficientes concretos.

### O2-CON-01

Detectar el error de asumir que toda región no acotada implica óptimo infinito.

Al graficar min Z = 3x_1 + 2x_2 sujeto a x_1 + x_2 >= 4, x_1, x_2 >= 0, un estudiante afirma: 'Como la región factible es no acotada hacia arriba y a la derecha, el problema es no acotado y no tiene óptimo'. ¿Qué debe revisar?

- A) Cambiar min por max haría que la región quedara acotada por la frontera x_1 + x_2 = 4. **[sin crédito]** Revisa el supuesto geométrico: la región sigue siendo la misma; lo que cambia al minimizar vs. maximizar es si Z diverge.
- B) La no negatividad impide cumplir x_1+x_2>=4; la región queda vacía. **[sin crédito]** Revisa el paso de evaluación de vértices: (0, 4) y (4, 0) son perfectamente factibles.
- C) Los coeficientes positivos impiden un mínimo finito porque el valor del objetivo crece sin límite. **[sin crédito]** El crecimiento hacia arriba impide un máximo finito, no un mínimo.
- D) La región es no acotada, pero alejarse eleva el costo; el mínimo vale 8 en (0, 4). **[correcta]** Correcto: una región no acotada puede tener óptimo finito si la dirección de mejora apunta hacia la frontera acotada.

**Solución** · La región x_1 + x_2 >= 4 en el primer cuadrante es no acotada, pero al minimizar Z = 3x_1 + 2x_2, las curvas de nivel decrecen hacia el origen. Los vértices son (4, 0) con Z=12 y (0, 4) con Z=8. El mínimo global finito es (0, 4) con Z* = 8.

### O2-CAL-01

Encontrar el óptimo gráfico evaluando vértices y detectando restricciones activas.

Maximiza Z = 5x_1 + 4x_2 sujeto a: 2x_1 + x_2 <= 10, x_1 + 2x_2 <= 8, x_1, x_2 >= 0.

- A) x* = (4, 2), Z* = 28. **[correcta]** Correcto: en (4, 2) ambas restricciones son activas y Z = 5(4) + 4(2) = 28 > 25 > 16.
- B) x* = (5, 0), Z* = 25. **[sin crédito]** Revisa el paso de comparar todos los vértices: faltó evaluar el vértice interior (4, 2) que da Z = 28.
- C) x* = (2, 4), Z* = 26. **[sin crédito]** Revisa la ecuación x_1 + 2x_2 <= 8: en (2, 4) se obtiene 2 + 8 = 10 > 8 (infactible).
- D) x* = (0, 4), Z* = 16. **[sin crédito]** El vértice del eje vertical es factible pero su aporte es inferior al del cruce.

**Solución** · Vértices factibles: (0,0)->0, (5,0)->25, (0,4)->16. Intersección: de x_2 = 10 - 2x_1 en x_1 + 2(10 - 2x_1) = 8 -> -3x_1 = -12 -> x_1 = 4, x_2 = 2. Z(4,2) = 20 + 8 = 28 (óptimo).

### O2-FOR-01

Identificar óptimos múltiples al comparar la pendiente de la función objetivo.

En max Z = c_1 x_1 + c_2 x_2 sobre el poliedro del ejercicio anterior (2x_1 + x_2 <= 10, x_1 + 2x_2 <= 8, x >= 0), ¿qué valores de (c_1, c_2) producen infinitos óptimos sobre el segmento entre (4, 2) y (5, 0)?

- A) (5, 4): ambos coeficientes son positivos y el máximo se reparte por toda la arista. **[sin crédito]** Revisa el paso de comparación de pendientes: con (5,4) solo (4,2) es óptimo único.
- B) (-6, -3): las rectas de nivel tienen la misma pendiente que 2x_1 + x_2 = 10. **[sin crédito]** La orientación también importa: con signo negativo se maximiza en el origen.
- C) (6, 3): el objetivo es 3 veces el lado izquierdo de la arista. **[correcta]** Correcto: 6x_1 + 3x_2 = 3(2x_1 + x_2) es paralelo a la frontera activa entre (4,2) y (5,0).
- D) (3, 6): el máximo cae en la arista x_1 + 2x_2 = 8. **[sin crédito]** Revisa la ecuación de la arista objetivo: (4,2)-(5,0) pertenece a 2x_1 + x_2 = 10, no a x_1 + 2x_2 = 8.

**Solución** · La arista entre (4,2) y (5,0) yace sobre 2x_1 + x_2 = 10. Para que existan óptimos múltiples sobre esa arista, grad Z = (c_1, c_2) debe ser múltiplo positivo de (2, 1), como (6, 3).

### O3-CON-01

Detectar un error en la prueba de razón mínima del Simplex.

Entra x_1 en una tabla Simplex. La fila básica s_1 tiene b_1=8 y a_{11}=-2; la fila básica s_2 tiene b_2=9 y a_{21}=3. Un estudiante compara -4 con 3 y elige que salga s_1. ¿Qué regla debe aplicar?

- A) Cambiar el signo de b_1 antes de dividir, para convertir la razón de la fila 1 en un número positivo. **[sin crédito]** Revisa el paso de selección de fila saliente; alterar b_1 rompería la factibilidad de la tabla.
- B) Declarar el problema no acotado porque hay al menos un coeficiente negativo en la columna entrante. **[sin crédito]** Revisa el supuesto de no acotamiento: solo sería no acotado si TODOS los a_{i,r} <= 0, pero aquí a_{21} = 3 > 0.
- C) Usar las magnitudes de los coeficientes para calcular ambas razones. **[sin crédito]** La fila con coeficiente negativo no pierde holgura, aunque su valor absoluto sea grande.
- D) Excluir la fila 1, cuya holgura crece con x_1; sale s_2 por la razón 9/3 = 3. **[correcta]** Correcto: pivotar sobre un coeficiente negativo violaría la no negatividad de las variables básicas.

**Solución** · De s_1 - 2x_1 = 8 se tiene s_1 = 8 + 2x_1 >= 0 para todo x_1 >= 0. De s_2 + 3x_1 = 9 se tiene x_1 <= 9/3 = 3. Por tanto sale s_2 y pivotea en a_{21} = 3.

### O3-CAL-01

Ejecutar un pivoteo Simplex y leer la nueva solución básica factible.

Para max Z = 3x_1 + 2x_2 sujeto a 2x_1 + x_2 + s_1 = 8 y x_1 + 2x_2 + s_2 = 8, entra x_1 y sale s_1 (pivote = 2 en fila 1). Tras pivotar, ¿cuál es la solución básica y el valor de Z?

- A) x_1 = 4, x_2 = 0, s_1 = 0, s_2 = 4, Z = 12. **[correcta]** Correcto: al entrar x_1=4, s_2 = 8 - 4 = 4 y Z = 12.
- B) x_1 = 8, x_2 = 0, s_1 = 0, s_2 = 0, Z = 24. **[sin crédito]** Revisa la ecuación 2x_1 + x_2 + s_1 = 8: olvidaste dividir el lado derecho 8 por el pivote 2.
- C) x_1 = 4, x_2 = 2, s_1 = 0, s_2 = 0, Z = 16. **[sin crédito]** Revisa el paso de pivoteo: en una sola iteración entra solo x_1; x_2 sigue siendo no básica (= 0).
- D) x_1 = 4, x_2 = 0, s_1 = 0, s_2 = 8, Z = 12. **[sin crédito]** Al aumentar x_1 también se consume el segundo recurso; su holgura baja de ocho a cuatro.

**Solución** · Fila 1 normalizada: x_1 + 0.5x_2 + 0.5s_1 = 4 -> x_1 = 4. Fila 2 - Fila 1': 1.5x_2 - 0.5s_1 + s_2 = 4 -> s_2 = 4. Fila Z + 3*Fila 1': Z - 0.5x_2 + 1.5s_1 = 12 -> Z = 12 (aún puede entrar x_2).

### O3-FOR-01

Llevar un modelo a forma estándar e identificar cuándo se requiere Fase I.

Considera min Z = 4x_1 + 5x_2 sujeto a x_1 + x_2 >= 6, x_1 <= 4, x_1, x_2 >= 0. ¿Cómo se escribe la forma estándar y por qué no basta el origen como base inicial?

- A) x_1+x_2-e_1=6, x_1+s_2=4; e_1=6 y s_2=4 dan una base inicial factible. **[sin crédito]** Al sustituir el origen, la primera fila exige -e_1=6.
- B) x_1+x_2-e_1=6, x_1+s_2=4; el origen exige e_1=-6 y hace falta Fase I. **[correcta]** Correcto: el exceso se resta y (0,0) es infactible, exigiendo inicialización (Fase I).
- C) x_1+x_2+s_1=6, x_1+s_2=4; el origen cumple con s_1=6 y s_2=4. **[sin crédito]** Revisa la ecuación de la primera restricción: es >= 6, no <= 6; sumar s_1 invierte el sentido.
- D) x_1+x_2-e_1=6, x_1-s_2=4; ambas cotas se convierten restando excesos. **[sin crédito]** Revisa el signo de holgura en x_1 <= 4 (se suma +s_2) y verifica que (0,0) viola x_1 + x_2 >= 6.

**Solución** · Forma estándar: x_1 + x_2 - e_1 = 6, x_1 + s_2 = 4 con x_1, x_2, e_1, s_2 >= 0. Como (0,0) da e_1 = -6 < 0, se introduce una variable artificial a_1 >= 0 en la Fase I para encontrar una base factible inicial.

### O4-CON-01

Detectar el error de redondear el óptimo continuo en PLE y de omitir activación Big-M.

Para modelar 'si se abre la planta y in {0,1}, se pueden producir hasta 50 unidades x >= 0', un estudiante escribe x <= 50 y agrega x >= y. ¿Qué error cometió?

- A) Usar y continua entre cero y uno para que la proporción de apertura limite la producción del modelo actual. **[sin crédito]** Revisa la ecuación de activación: y debe seguir siendo binaria {0,1} para decisiones de apertura.
- B) Agregar y <= 1 a las restricciones actuales para impedir producción cuando la planta está cerrada. **[sin crédito]** Revisa el paso de validación con y=0: y <= 1 no impide que x > 0 cuando y = 0.
- C) Imponer x >= 50y para vincular la producción con la apertura. **[sin crédito]** Una cota inferior no impide producir cuando y=0 y además fuerza el máximo al abrir.
- D) Con y=0, el modelo permite x=30. La cota x <= 50y apaga la producción. **[correcta]** Correcto: la restricción acoplada correcta es x <= 50y (cuando y=0 fuerza x=0; cuando y=1 permite x<=50).

**Solución** · Con x <= 50y: si y = 0, entonces x <= 0 -> x = 0 (planta cerrada no produce). Si y = 1, entonces x <= 50 (planta abierta con capacidad 50).

### O4-CAL-01

Verificar por qué redondear el óptimo continuo falla frente al óptimo entero.

En max Z = 4x_1 + 3x_2 sujeto a 2x_1 + 3x_2 <= 9, 3x_1 + x_2 <= 8, x_1, x_2 in Z_+, el óptimo continuo es (2.14, 1.57) con Z = 13.29. Compara redondear hacia abajo a (2, 1), redondear a (2, 2) y el óptimo entero.

- A) (2, 2) viola capacidad; (2, 1) maximiza con Z = 11. **[correcta]** Correcto: redondear al entero más cercano (2, 2) viola la primera restricción; el óptimo entero factible es (2, 1) con Z=11.
- B) (2, 2) cumple las cotas y maximiza con Z = 14. **[sin crédito]** Revisa la ecuación 2x_1 + 3x_2 <= 9: en (2, 2) da 4 + 6 = 10 > 9 (infactible).
- C) (3, 0) viola capacidad; el mayor plan factible es (0, 3) con Z = 9. **[sin crédito]** Revisa el paso de verificación en (3, 0): 2(3)+0=6<=9 y 3(3)+0=9>8 (infactible), pero (2, 1) sí es factible y da Z=11 > 9.
- D) (2, 2) viola capacidad; (1, 2) es óptimo porque utiliza más del primer recurso. **[sin crédito]** El objetivo compara beneficio: (1, 2) da 10 y (2, 1) da 11.

**Solución** · (2,2): 2(2)+3(2)=10>9 (infactible). (2,1): 2(2)+3(1)=7<=9 y 3(2)+1=7<=8 -> Z=11. (1,2): 2+6=8<=9 y 3+2=5<=8 -> Z=10. (0,3): 9<=9, 3<=8 -> Z=9. Óptimo entero: (2, 1), Z* = 11.

### O4-FOR-01

Formular restricciones lógicas de selección, exclusión e implicación con binarias.

Sean y_1, y_2, y_3 in {0,1} decisiones de compra de 3 equipos. Modela: (1) comprar a lo más 2 equipos, (2) los equipos 1 y 2 son mutuamente excluyentes, y (3) comprar el equipo 3 implica comprar el equipo 1.

- A) y_1+y_2+y_3 <= 2; y_1+y_2 <= 1; y_3 <= y_2. **[sin crédito]** El equipo requerido por el tercero es el primero, no el segundo.
- B) y_1+y_2+y_3 <= 2; y_1+y_2 <= 1; y_3 <= y_1. **[correcta]** Correcto: las tres desigualdades capturan exactamente cardinalidad, exclusión e implicación.
- C) y_1+y_2+y_3 <= 2; y_1+y_2 = 1; y_1 <= y_3. **[sin crédito]** Revisa dos ecuaciones: y_1 + y_2 = 1 obligaría a elegir uno (exclusión es <= 1) y y_1 <= y_3 invierte la implicación.
- D) y_1+y_2+y_3 >= 2; y_1+y_2 <= 1; y_3+y_1 <= 1. **[sin crédito]** Revisa el supuesto de 'a lo más 2' (<= 2) y el de implicación (y_3 + y_1 <= 1 prohíbe tener ambos).

**Solución** · (1) A lo más 2: y_1 + y_2 + y_3 <= 2. (2) Exclusión mutua: y_1 + y_2 <= 1. (3) Implicación y_3 -> y_1: y_3 <= y_1 (si y_3=1 entonces y_1=1; si y_3=0 entonces y_1 puede ser 0 o 1).

### O5-CON-01

Detectar un error de poda por cota en Branch & Bound de maximización.

En un problema de maximización entera, la incumbente actual es Z_inc = 39. Un nodo abierto N4 tiene relajación lineal factible con x = (4.5, 2) y cota Z_RL = 41.5. Un estudiante poda N4 diciendo '41.5 no es entero'. ¿Por qué está equivocado?

- A) Podar N4 porque la solución relajada es fraccionaria y no sirve como plan entero. **[sin crédito]** Revisa los 3 motivos de poda: fraccionario con cota mejor que Z_inc NO es motivo de poda.
- B) Instalar como incumbente el punto (4, 2) redondeando la coordenada fraccionaria de N4. **[sin crédito]** Redondear no certifica la factibilidad ni el valor del candidato.
- C) 41.5 > 39 deja abierta la posibilidad de mejorar; ramificar en x_1 <= 4 y x_1 >= 5. **[correcta]** Correcto: una cota fraccionaria mayor que Z_inc no se poda; se ramifica sobre la variable fraccionaria.
- D) Elevar la incumbente a 42 redondeando la cota y podar sin buscar una solución entera. **[sin crédito]** Revisa el supuesto de incumbente: Z_inc solo se actualiza con soluciones ENTERAS factibles.

**Solución** · Solo se poda un nodo en maximización cuando (1) es infactible, (2) su relajación ya es entera, o (3) Z_RL <= Z_inc (o floor(Z_RL) <= Z_inc si c es entero). Como 41.5 > 39, N4 debe ramificarse.

### O5-CAL-01

Determinar la cota de ramificación y justificar la poda final en un árbol.

En un árbol de minimización entera, la incumbente es Z_inc = 24. Los únicos dos nodos restantes en la cola tienen cotas relajadas Z(N5) = 25.2 y Z(N6) = 24.0. ¿Qué ocurre?

- A) Podar N5 y N6 por cota inferior y certificar el valor incumbente Z* = 24. **[correcta]** Correcto: ninguna rama restante puede bajar de 24, por lo que la incumbente Z* = 24 es óptima.
- B) Ramificar N6 para mejorar la incumbente desde la misma cota. **[sin crédito]** Revisa el criterio de poda en minimización: si buscas un único óptimo, cota >= Z_inc ya no puede mejorar estrictamente Z_inc = 24.
- C) Ramificar N5 porque su cota es superior a la incumbente y promete menor costo. **[sin crédito]** Revisa el sentido de la cota en minimización: la cota inferior 25.2 garantiza que todo entero en N5 costará >= 25.2 > 24.
- D) Podar N5 y registrar N6 como nueva solución entera sin comprobar sus variables. **[sin crédito]** Igualdad de objetivos no demuestra integralidad de la solución relajada.

**Solución** · En minimización, Z_RL es cota inferior. Para N5, todo entero tiene Z >= 25.2 > 24. Para N6, todo entero tiene Z >= 24.0 = Z_inc. Ningún nodo activo puede mejorar Z_inc = 24; el algoritmo termina con optimalidad certificada.

### O5-FOR-01

Especificar las restricciones de ramificación sobre una variable fraccionaria.

En el nodo N2, la relajación lineal entrega x = (2, 3.6) para x_1, x_2 in Z_+. ¿Qué dos subproblemas disyuntos se crean al ramificar y por qué no omiten ninguna solución entera?

- A) x_1 <= 2 o x_1 >= 3; separar por la primera variable excluye el punto fraccionario. **[sin crédito]** El punto original sigue en el primer hijo; hay que ramificar en x_2.
- B) x_2 <= 3 o x_2 >= 4; ningún entero queda fuera, pues no hay enteros entre 3 y 4. **[correcta]** Correcto: todo entero x_2 in Z_+ cumple x_2 <= 3 o x_2 >= 4.
- C) x_2 = 3 o x_2 = 4; probar los dos enteros adyacentes cubre toda la rama. **[sin crédito]** Revisa la ecuación de ramificación: fijar x_2 = 3 excluiría soluciones enteras con x_2 = 0, 1 o 2.
- D) x_2 <= 3.6 o x_2 >= 3.6; la solución relajada desaparece en ambos hijos. **[sin crédito]** Revisa el paso de ramificación: usar 3.6 no elimina el punto fraccionario actual.

**Solución** · Al ramificar sobre x_2 = 3.6, las cotas enteras son x_2 <= 3 y x_2 >= 4. Estas dos desigualdades son disjuntas y cubren el 100% de los valores enteros posibles de x_2.

### O6-CON-01

Identificar qué valores elimina la propagación ante una restricción AllDifferent.

Tres salas s_1, s_2, s_3 deben ser distintas (AllDifferent). Sus dominios son D(s_1)={2}, D(s_2)={1, 2} y D(s_3)={1, 2, 3}. Un estudiante fija s_3 = 1 sin propagar y luego dice que s_2 tiene el valor 1 disponible. ¿Qué falló?

- A) Declarar la instancia infactible apenas se detecta que la sala uno solo admite el valor 2. **[sin crédito]** Revisa el supuesto de factibilidad: (s_1, s_2, s_3) = (2, 1, 3) es completamente factible.
- B) Mantener s_3=1 y devolver el valor 2 al dominio de s_2. **[sin crédito]** El valor 2 ya está ocupado por s_1, así que no se puede reponer.
- C) Al fijar s_1=2, s_2 queda en 1; al sacar ambos valores de s_3 solo queda el 3. **[correcta]** Correcto: la propagación en cascada determina s_2=1 y s_3=3 sin necesidad de retroceso.
- D) Retirar AllDifferent, pues las salas dos y tres tienen valores comunes en sus dominios. **[sin crédito]** Revisa el paso de propagación: compartir valores iniciales en el dominio es normal; la propagación los filtra.

**Solución** · 1) s_1=2 elimina 2 de D(s_2) y D(s_3): D(s_2)={1}, D(s_3)={1,3}. 2) Al quedar D(s_2)={1} (singleton), se propaga s_2=1 y se elimina 1 de D(s_3), por lo que s_3=3.

### O6-CAL-01

Encontrar todas las soluciones factibles y optimizar un criterio de tiempo total.

Dos tareas A (duración 2h) y B (duración 3h) comienzan en t_A, t_B in {0, 1, 2, 3}. B debe iniciar después de que termine A (t_B >= t_A + 2), y B no puede empezar en t_B = 2. ¿Cuál es el makespan mínimo (t_B + 3)?

- A) 5 h con t_A=0, t_B=2. **[sin crédito]** Revisa la restricción de incompatibilidad: t_B = 2 fue excluido explícitamente del dominio.
- B) 7 h con t_A=1, t_B=4. **[sin crédito]** Revisa el dominio de t_B: 4 no pertenece a {0, 1, 2, 3}.
- C) 6 h con t_A=2, t_B=3. **[sin crédito]** Ese par alcanza la misma hora final pero B comenzaría antes de que termine A.
- D) 6 h con t_A=0, t_B=3. **[correcta]** Correcto: con t_A=0, t_B=2 está prohibido, así que el menor t_B factible es 3, dando fin = 3 + 3 = 6h.

**Solución** · Dominios iniciales: {0,1,2,3}. Como t_B != 2, D(t_B)={0,1,3}. Por precedencia t_B >= t_A + 2 >= 2, se eliminan 0 y 1 de D(t_B), quedando D(t_B)={3}. Con t_A in {0,1} y t_B = 3 se cumple t_B >= t_A + 2. Makespan = 3 + 3 = 6h.

### O6-FOR-01

Formular no solapamiento y precedencia en un horario con restricciones.

En un laboratorio con 1 impresora 3D, los trabajos J_1 (2h) y J_2 (3h) inician en s_1, s_2 in {0,1,2,3,4}. Ninguno puede solaparse en la impresora y además J_1 != J_2 en el uso simultáneo. ¿Cómo se expresa el no solapamiento en CP?

- A) (s_1 + 3 <= s_2) OR (s_2 + 2 <= s_1). **[sin crédito]** Las duraciones están intercambiadas; el trabajo que empieza primero debe terminar antes del segundo.
- B) (s_1 + 2 <= s_2) OR (s_2 + 3 <= s_1). **[correcta]** Correcto: la disyunción de precedencias mutuas garantiza cero traslape temporal.
- C) (s_1 + 2 <= s_2) AND (s_2 + 3 <= s_1). **[sin crédito]** Revisa el operador lógico: exigir AND vuelve infactible el modelo porque ningún trabajo puede estar antes y después a la vez.
- D) s_1 != s_2, aunque los intervalos tengan duraciones distintas. **[sin crédito]** Revisa el supuesto de duración: s_1=0 y s_2=1 cumplen s_1!=s_2, pero se solapan entre t=1 y t=2.

**Solución** · La restricción global NoOverlap({(s_1, 2), (s_2, 3)}) equivale a la disyunción (s_1 + 2 <= s_2) OR (s_2 + 3 <= s_1).

### O7-CON-01

Justificar igualdades vs. desigualdades en modelos de transporte desbalanceados.

Las plantas tienen oferta total de 120 unidades y los clientes demanda total de 95 unidades. Un estudiante escribe sum_j x_ij = S_i para toda planta i y sum_i x_ij = D_j para todo cliente j. ¿Por qué el solver reporta infactibilidad?

- A) Permitir envíos negativos en algunos arcos para conciliar las dos sumas fijadas por igualdad. **[sin crédito]** Revisa el supuesto físico: los envíos x_ij siempre son >= 0.
- B) Cambiar demanda a <= y exigir despachar toda la oferta. **[sin crédito]** Los clientes seguirían recibiendo como máximo 95 unidades en total.
- C) Se imponen 120 salidas y 95 entradas; usar oferta <= S_i permite capacidad ociosa. **[correcta]** Correcto: con exceso de oferta, cada planta envía a lo más su capacidad (<= S_i) y la demanda se cubre (= D_j o >= D_j).
- D) Agregar otra ruta para que las 25 unidades sobrantes puedan redistribuirse entre los mismos destinos. **[sin crédito]** Revisa las ecuaciones de oferta: prohibir rutas reduce aún más la capacidad de envío y no resuelve la contradicción 120 = 95.

**Solución** · Si sum_i sum_j x_ij = sum S_i = 120 y a la vez sum_j sum_i x_ij = sum D_j = 95, el sistema lineal no tiene solución. Con oferta excedente, se modela sum_j x_ij <= S_i y sum_i x_ij = D_j (o se agrega un destino ficticio de holgura con costo 0).

### O7-CAL-01

Calcular el costo total de una asignación de transporte con ruta prohibida.

P1 puede enviar hasta 40 unidades y P2 hasta 30. C1 y C2 deben recibir exactamente 35 unidades cada uno. La ruta P1→C2 está cerrada y las otras tres están disponibles. ¿Es factible satisfacer ambas demandas?

- A) Enviar 35 de P1 a C1 y 35 de P2 a C2 por un costo total de $245. **[sin crédito]** Revisa la ecuación de oferta de P2: P2 solo dispone de 30 unidades, no puede enviar 35.
- B) Enviar 35 de P1 a C1, 5 de P1 a C2 y 30 de P2 a C2 por $265. **[sin crédito]** Revisa la restricción de ruta prohibida: x_{12} debe ser 0.
- C) Enviar 30 de P1 a C1, 10 de P1 a C2, 5 de P2 a C1 y 25 de P2 a C2 por $290. **[sin crédito]** Este plan cuadra los totales pero usa P1→C2, prohibida.
- D) No hay plan: C2 necesita 35 y solo P2 puede enviarle hasta 30. **[correcta]** Correcto: C2 necesita 35 unidades y solo P2 puede abastecerlo, pero S_2 = 30 < 35 (infactible).

**Solución** · Al prohibir P1->C2 (x_{12}=0), la demanda de C2 (35) depende íntegramente de P2, cuya oferta es 30. Como x_{22} <= 30 < 35, la instancia es infactible.

### O7-FOR-01

Formular transporte con capacidad máxima por arco y ruta prohibida.

En una red de 2 bodegas (S_1=50, S_2=40) y 2 tiendas (D_1=45, D_2=45), el camión entre B1 y T1 tiene capacidad máxima de 30 unidades y la ruta B2->T1 está cerrada. Escribe las cotas de x_{11} y x_{21}.

- A) 0 <= x_{11} <= 30, x_{21} = 0. **[correcta]** Correcto: 0 <= x_{11} <= 30 y x_{21} = 0 (y nota que además vuelve infactible cubrir D_1 = 45 solo con B1).
- B) x_{11} >= 30, 0 <= x_{21} <= 40. **[sin crédito]** Revisa ambas ecuaciones: capacidad máxima es <= 30 y ruta cerrada es = 0.
- C) x_{11} = 30, x_{21} = 15. **[sin crédito]** Revisa el supuesto de ruta cerrada: B2->T1 no puede transportar 15.
- D) 0 <= x_{11} <= 45, x_{21} = 0. **[sin crédito]** La demanda de T1 no reemplaza el límite físico del arco B1→T1.

**Solución** · Cotas de arco: 0 <= x_{11} <= 30, x_{21} = 0, x_{12} >= 0, x_{22} >= 0. Al comprobar factibilidad de T1: x_{11} + x_{21} <= 30 < 45, lo que evidencia que se necesita ampliar la capacidad de B1->T1 o habilitar B2->T1.

### O8-CON-01

Detectar un error en la ecuación de conservación de flujo en un nodo de transbordo.

Un router intermedio R recibe flujos x_{A,R} y x_{B,R} y envía flujos x_{R,C} y x_{R,D}. No genera ni consume tráfico. Un estudiante escribe x_{A,R} + x_{B,R} + x_{R,C} + x_{R,D} = 0. ¿Qué debe corregir?

- A) Mantener la suma de los cuatro flujos y acotarla por 100 para permitir tráfico positivo en el router. **[sin crédito]** Revisa el principio de conservación de flujo: un router puro no puede retener ni crear paquetes.
- B) Imponer que cada entrada iguale una salida específica, emparejando A con C y B con D. **[sin crédito]** El balance solo exige igualdad de totales; no impone esos emparejamientos.
- C) Restar salidas: (x_{A,R}+x_{B,R})-(x_{R,C}+x_{R,D})=0 permite tráfico sin acumulación. **[correcta]** Correcto: flujo entrante - flujo saliente = 0.
- D) Hacer no dirigidos los arcos para que cada flujo entre y salga del router con el mismo signo en el balance. **[sin crédito]** Revisa la ecuación de signos: en redes dirigidas la convención es +entradas -salidas = 0.

**Solución** · Con variables x_{ij} >= 0, la suma de términos positivos igualada a cero obliga a x = 0 en todos los arcos. La conservación de flujo en un nodo intermedio puro es: sum entra - sum sale = 0.

**Verificación manual** · Interpreta la incidencia simbólica de una red sin datos de flujo.

### O8-CAL-01

Decidir si conviene usar un hub de transbordo frente al enlace directo.

Se deben enviar 60 Gbps desde O1 hacia D1. El enlace directo O1->D1 cuesta $9/Gbps pero tiene capacidad máxima de 25 Gbps. La ruta por el hub H1 tiene costos O1->H1 = $4/Gbps y H1->D1 = $3/Gbps con capacidad de 80 Gbps. ¿Cómo se envía el tráfico al mínimo costo?

- A) 25 Gbps directos y 35 por H1; costo $470. **[sin crédito]** Revisa el paso de comparación de costos: el enlace directo es más caro ($9 vs $7), así que no conviene saturarlo.
- B) 60 Gbps directos y 0 por H1; costo $540. **[sin crédito]** Revisa la restricción de capacidad del enlace directo (máx 25 Gbps) y su mayor costo.
- C) 20 Gbps directos y 40 por H1; costo $460. **[sin crédito]** Es un reparto factible, pero desplazar esos veinte al hub ahorra $40.
- D) 0 Gbps directos y 60 por H1; costo $420. **[correcta]** Correcto: el camino por H1 cuesta $7/Gbps < $9/Gbps y tiene capacidad suficiente (80 >= 60).

**Solución** · Costo vía H1 = 4 + 3 = $7/Gbps <= $9/Gbps (directo). Como la capacidad de O1->H1->D1 es 80 Gbps >= 60 Gbps, conviene enrutar el 100% por H1 con costo mínimo = 60 * 7 = $420.

### O8-FOR-01

Formular el balance completo nodo por nodo en una red con oferta, transbordo y demanda.

En una red telemática, O1 genera 50 Mbps, H1 es nodo intermedio con demanda local propia de 10 Mbps (recibe de O1 y envía a D1 y D2), y D1, D2 demandan 20 Mbps cada uno. ¿Qué ecuación de balance corresponde a H1?

- A) x_{O1,H1}-(x_{H1,D1}+x_{H1,D2})=10. **[correcta]** Correcto: entran 50 Mbps, H1 consume 10 Mbps y salen 40 Mbps hacia D1 y D2.
- B) x_{O1,H1}-(x_{H1,D1}+x_{H1,D2})=0. **[sin crédito]** Revisa el supuesto de nodo intermedio puro: H1 tiene demanda local propia de 10 Mbps.
- C) x_{O1,H1}+x_{H1,D1}+x_{H1,D2}=10. **[sin crédito]** Revisa los signos del balance: las salidas de H1 deben restarse de las entradas.
- D) x_{O1,H1}-(x_{H1,D1}+x_{H1,D2})=-10. **[sin crédito]** Con entradas menos salidas, una demanda local aparece con signo positivo.

**Solución** · Balance en H1 (flujo neto entrante = demanda del nodo): x_{O1,H1} - x_{H1,D1} - x_{H1,D2} = 10. Balance global: 50 (O1) = 10 (H1) + 20 (D1) + 20 (D2).

### O9-CON-01

Contrastar la heurística miope por fila frente al óptimo global en asignación.

Matriz de costos 2x2: Técnico A -> (T1: $10, T2: $18); Técnico B -> (T1: $12, T2: $30). Un estudiante asigna a A su tarea más barata (T1, $10) y deja a B con T2 ($30), obteniendo $40. ¿Qué debe revisar?

- A) Conservar A→T1 y B→T2 tras comparar ambos repartos, atribuyendo a A→T2 el costo de $30. **[sin crédito]** Los $30 corresponden a B→T2; A→T2 cuesta $18.
- B) Intercambiar las tareas: A→T2 cuesta $18 y B→T1 cuesta $12, para un total de $30. **[correcta]** Correcto: el mínimo por fila no garantiza el óptimo global en asignación 1 a 1.
- C) Asignar T1 a ambos técnicos para obtener $22, tomando el mínimo de cada fila de la matriz. **[sin crédito]** Revisa el supuesto de asignación 1 a 1: cada tarea requiere exactamente un técnico.
- D) Conservar A→T1 y B→T2 por $40 porque la primera decisión utiliza el costo unitario mínimo. **[sin crédito]** Revisa el paso de evaluar la segunda permutación factible ($18 + $12 = $30 < $40).

**Solución** · Permutación 1 (miope para A): A->T1 ($10) + B->T2 ($30) = $40. Permutación 2 (óptimo global): A->T2 ($18) + B->T1 ($12) = $30.

### O9-CAL-01

Resolver una asignación 3x3 con una tarea incompatible.

Tres técnicos deben cubrir tres tareas, con una tarea por técnico y un técnico por tarea. Para las tareas 1, 2 y 3, los costos son A=(8, 12, 15), B=(7, X, 11) y C=(14, 10, 9). X indica que B no puede hacer la tarea 2. ¿Qué asignación válida cuesta menos y cuál es su costo total?

- A) A→1 ($8), B→3 ($11), C→2 ($10); costo $29. **[sin crédito]** Revisa el paso de comparar todas las permutaciones válidas: A->2, B->1, C->3 cuesta $28 < $29.
- B) A→1 ($8), B→2 (X), C→3 ($9); costo $17. **[sin crédito]** Revisa la restricción de incompatibilidad: B->2 está prohibida (x_{B2} = 0).
- C) A→3 ($15), B→1 ($7), C→2 ($10); costo $32. **[sin crédito]** Es una asignación válida, pero otra combinación cubre las tres tareas por $28.
- D) A→2 ($12), B→1 ($7), C→3 ($9); costo $28. **[correcta]** Correcto: A->2 ($12) + B->1 ($7) + C->3 ($9) = $28 es el mínimo global.

**Solución** · Permutaciones sin B->2: (A1,B3,C2)=8+11+10=29; (A2,B1,C3)=12+7+9=28; (A3,B1,C2)=15+7+10=32; (A2,B3,C1)=12+11+14=37. Óptimo global: A->2, B->1, C->3 con Z* = $28.

### O9-FOR-01

Formular un problema de asignación rectangular (4 técnicos, 3 tareas).

Hay 4 técnicos (i=1..4) y 3 tareas obligatorias (j=1..3), cada técnico puede tomar a lo más una tarea y cada tarea debe asignarse a exactamente un técnico. ¿Cómo cambian las restricciones?

- A) Filas de técnicos <= 1; columnas de tareas = 1; x_{ij} binarias. **[correcta]** Correcto: <= 1 para técnicos (1 quedará sin tarea) y = 1 para tareas (todas deben cubrirse).
- B) Filas de técnicos = 1; columnas de tareas = 1; x_{ij} binarias. **[sin crédito]** Revisa la ecuación de los técnicos: 4 técnicos = 1 sumarían 4 asignaciones, contradiciendo 3 tareas = 1.
- C) Filas de técnicos = 1; columnas de tareas <= 1; x_{ij} binarias. **[sin crédito]** Revisa el supuesto rectangular: hay más técnicos que tareas, por eso los técnicos llevan <= 1.
- D) Filas de técnicos <= 1; columnas de tareas <= 1; x_{ij} binarias. **[sin crédito]** Ese último límite dejaría tareas obligatorias sin asignar.

**Solución** · Variables x_{ij} in {0,1}. Restricciones de capacidad por técnico: sum_{j=1}^3 x_{ij} <= 1 (i=1..4). Restricciones de cobertura por tarea: sum_{i=1}^4 x_{ij} = 1 (j=1..3).

**Verificación manual** · Formula cardinalidades en una asignación rectangular sin matriz de costos.

### O10-CON-01

Explicar por qué las restricciones de grado no bastan en el TSP.

En un TSP de 5 ciudades, el modelo solo incluye sum_j x_{ij} = 1 y sum_i x_{ij} = 1 (con x_{ii} = 0). El solver entrega x_{12}=x_{21}=1 y x_{34}=x_{45}=x_{53}=1. ¿Por qué esta solución cumple el modelo pero no es un recorrido TSP válido?

- A) Imponer grado de entrada y salida igual a dos combinaría ambos ciclos en un único recorrido dirigido. **[sin crédito]** Sumar arcos por nodo no controla la conectividad y cambia el grado exigido.
- B) Los grados se cumplen, pero hay dos ciclos desconectados; falta una regla de conectividad. **[correcta]** Correcto: sin restricciones DFJ o MTZ, los subciclos satisfacen las restricciones de grado.
- C) Permitir variables continuas conectaría ambos grupos sin cambiar las ecuaciones de grado de cada ciudad. **[sin crédito]** Revisa el supuesto de conectividad: el problema ocurre incluso con variables binarias exactas.
- D) Imponer x_{ii}=0 quitaría el ciclo corto porque dos ciudades del mismo grupo actúan como un único nodo. **[sin crédito]** Revisa el paso de inspección de arcos: ningún arco es un lazo propio (i->i); el fallo es la presencia de dos subciclos.

**Solución** · Las restricciones de grado solo garantizan una permutación (unión de ciclos disjuntos). Para forzar un único ciclo hamiltoniano se requiere eliminar subciclos como S={1,2} agregando x_{12} + x_{21} <= 1.

**Verificación manual** · Identifica componentes de un conjunto de arcos, sin matriz de costos.

### O10-CAL-01

Distinguir entre un recorrido válido (cota superior) y la demostración de optimalidad.

En un TSP de cuatro nodos se busca el tour de menor costo. Se conocen dos tours válidos de costos 14 y 12. El óptimo de la relajación de asignación cuesta 11 y consiste en dos subciclos, 1→2→1 y 3→4→3. ¿Qué cotas establecen estos resultados y qué falta para certificar el óptimo?

- A) 14 es el óptimo certificado porque su recorrido se encontró antes que el de costo 12. **[sin crédito]** Revisa el paso de comparación de cotas: 14 > 12, por lo tanto 14 es subóptimo.
- B) 12 es el óptimo certificado porque todo recorrido válido tiene un costo entero. **[sin crédito]** Los costos enteros todavía permiten un tour de costo 11. Para descartarlo necesitas una cota más fuerte u otra prueba.
- C) 11 es cota inferior y 12 superior; hay que elevar la primera para cerrar la brecha. **[correcta]** Correcto: encontrar una ruta válida solo da cota superior; demostrar optimalidad exige cerrar la brecha con la cota inferior o enumerar.
- D) 11 es el óptimo del TSP porque los dos ciclos cubren todos los nodos una vez. **[sin crédito]** Revisa el supuesto de factibilidad: 11 corresponde a dos subciclos desconectados, no a una ruta válida.

**Solución** · 1) Un tour válido (costo 12) entrega una cota superior. 2) La relajación de asignación (costo 11) entrega una cota inferior. 3) Al agregar x_{12}+x_{21} <= 1 y re-resolver, si el nuevo mínimo relajado es >= 12, queda demostrada la optimalidad de 12.

### O10-FOR-01

Escribir la restricción DFJ de eliminación de subciclos para un subconjunto S.

En un TSP de 6 nodos, la solución relajada contiene el subciclo 2 -> 4 -> 5 -> 2. Escribe la desigualdad de eliminación de subciclos (DFJ) sobre S = {2, 4, 5}.

- A) sum_{i in S} sum_{j in S, j != i} x_{ij} <= 2. **[correcta]** Correcto: con |S|=3, permitir a lo más 2 arcos internos rompe el ciclo de 3 nodos y obliga a salir de S.
- B) sum_{i in S} sum_{j in S, j != i} x_{ij} >= 3. **[sin crédito]** Revisa la ecuación DFJ: >= 3 forzaría el subciclo en lugar de eliminarlo.
- C) x_{24}+x_{45}+x_{52} <= 3 para los arcos observados. **[sin crédito]** Revisa el lado derecho |S| - 1: <= 3 sigue permitiendo que los 3 arcos del subciclo estén activos.
- D) sum_{i in S} sum_{j in S, j != i} x_{ij} = 2. **[sin crédito]** La igualdad exige usar dos arcos internos y elimina recorridos válidos que usen menos.

**Solución** · La desigualdad DFJ para S = {2, 4, 5} es sum_{i,j in S, i != j} x_{ij} <= |S| - 1 = 2. Esto impide cualquier ciclo cerrado contenido únicamente en {2, 4, 5}.

### O11-CON-01

Interpretar correctamente los estados del solver (infactible vs. no acotado vs. sin certificar).

Un solver MILP se detiene por límite de tiempo de 60s y retorna status='feasible_no_opt' (factible sin optimalidad certificada) con x=(1,0,1) y Z=140. Un estudiante reporta 'Z*=140 es el óptimo global garantizado'. ¿Qué debe revisar?

- A) Verificar (1, 0, 1) sustituyendo en las restricciones para certificar también que ningún plan lo mejora. **[sin crédito]** Verificar factibilidad no certifica optimalidad.
- B) 140 es el valor de un plan factible; hace falta una cota que descarte toda mejora. **[correcta]** Correcto: nunca confundas 'factible sin optimalidad certificada' con 'óptimo certificado'.
- C) El límite de tiempo obliga a declarar infactible el problema entero, aunque el programa devolviera (1, 0, 1). **[sin crédito]** Revisa el estado reportado: sí existe una solución factible (1,0,1); no es infactible.
- D) Resolver la relajación con linprog y reportar su valor directamente como óptimo del problema entero. **[sin crédito]** Revisa el paso metodológico: la relajación continua entrega una cota, no una solución MILP válida.

**Solución** · El estado 'factible sin optimalidad certificada' significa que el solver halló al menos una solución entera que cumple todas las restricciones (cota primal = 140), pero expiró el presupuesto antes de demostrar que no existe otra mejor.

**Verificación manual** · Interpreta el estado de un solver y una incumbente, sin modelo ni cota conocidos.

### O11-CAL-01

Verificar independientemente la solución devuelta por un solver contra el modelo original.

Un script reporta x = (2, 3) para max Z = 10x_1 + 15x_2 sujeto a x_1 + x_2 <= 5 y 4x_1 + 2x_2 <= 13. Al hacer la verificación independiente a mano, ¿qué resultado obtienes?

- A) Viola la no negatividad porque se deben invertir los signos de las cantidades al maximizar. **[sin crédito]** Revisa el paso de lectura: 2 y 3 son positivos; la falla está en la segunda restricción.
- B) Es factible porque el consumo de la segunda restricción es 4(2)+2(3)=12 y queda una unidad. **[sin crédito]** El consumo correcto es catorce, no doce.
- C) Cumple la primera cota, pero en la segunda consume 4(2)+2(3)=14 > 13. **[correcta]** El plan cumple x_1 + x_2 <= 5, pero consume 14 unidades en la segunda restricción, una más que la capacidad. La comprobación no identifica por sí sola el origen del error.
- D) Es factible y óptimo con Z=65 porque 2+3 alcanza la primera cota. **[sin crédito]** Revisa la segunda ecuación: 4(2) + 2(3) = 14 supera el límite 13.

**Solución** · Chequeo independiente: (1) 2 + 3 = 5 <= 5 (cumple, holgura 0). (2) 4(2) + 2(3) = 14 > 13 (viola por 1 unidad). Por tanto la salida del script no es válida para el problema real y debe revisarse el código de ensamblaje de la matriz A.

### O11-FOR-01

Convertir una restricción >= al formato matricial A_ub x <= b_ub de scipy.optimize.

Para pasar 2x_1 + 5x_2 >= 20 y max Z = 3x_1 + 4x_2 a scipy.optimize.linprog (que minimiza c^T x sujeto a A_ub x <= b_ub), ¿qué vectores c, fila de A_ub y b_ub debes ingresar?

- A) c=[3,4], A_ub=[[2,5]], b_ub=[20]. **[sin crédito]** Revisa ambas transformaciones: linprog minimiza y exige <=; olvidaste multiplicar por -1.
- B) c=[-3,-4], A_ub=[[2,5]], b_ub=[-20]. **[sin crédito]** Revisa el paso de multiplicar toda la desigualdad por -1: también deben cambiar de signo los coeficientes [2, 5] a [-2, -5].
- C) c=[3,4], A_ub=[[-2,-5]], b_ub=[-20]. **[sin crédito]** La restricción queda bien, pero todavía se minimiza la función original.
- D) c=[-3,-4], A_ub=[[-2,-5]], b_ub=[-20]. **[correcta]** Correcto: min(-3x_1 - 4x_2) y -2x_1 - 5x_2 <= -20 preservan exactamente el problema original.

**Solución** · 1) Objetivo: max(3x_1+4x_2) <-> min(-3x_1-4x_2) -> c = [-3, -4]. 2) Restricción: 2x_1+5x_2 >= 20 <-> -2x_1-5x_2 <= -20 -> A_ub = [[-2, -5]], b_ub = [-20].

### O12-CON-01

Filtrar información irrelevante y explicitar supuestos antes de modelar.

Un cliente indica: 'La bodega se pintó hace 2 años por $500, opera 8h/día y cada envío cuesta $12/unidad con capacidad de 40 unidades'. Un analista incluye los $500 como costo fijo en la función objetivo diaria. ¿Qué debe revisar?

- A) Sumar los $500 a cada jornada para reflejar el costo incremental de abrir la bodega un día más. **[sin crédito]** Repartir el costo histórico por día no lo convierte en un costo incremental del despacho actual.
- B) Omitir los $500: se pagaron en el pasado y el plan actual no puede cambiar ese gasto. **[correcta]** Correcto: en revisión técnica se descartan costos hundidos e información irrelevante para no distorsionar el análisis.
- C) Repartir los $500 entre las 40 unidades de capacidad y agregarlos a la tarifa marginal de cada envío. **[sin crédito]** Revisa el supuesto de costo hundido: prorratear un gasto pasado inventa un costo marginal inexistente.
- D) Activar los $500 con una binaria que tome valor uno solamente cuando se despachan unidades. **[sin crédito]** Revisa el enunciado: la pintura ocurrió hace 2 años, no es un costo de apertura evitable hoy.

**Solución** · Los $500 de pintura de hace 2 años son un costo hundido (constante independiente de las variables de decisión). Incluirlo en Z no cambia x* pero confunde el presupuesto operativo real; en una defensa técnica debe excluirse y explicitarse.

**Verificación manual** · Clasifica un costo hundido sin comparar planes ni resolver un objetivo concreto.

### O12-CAL-01

Evaluar el impacto de variar demanda y capacidad sobre el óptimo y las holguras.

En el caso de 2 nodos eléctricos (Nodo 1: $20/kW, cap=30 kW; Nodo 2: $35/kW, cap=30 kW) bajo Política A (PL sin redundancia), la demanda sube de D=30 kW a D=40 kW. ¿Cuánto aumenta el costo mínimo y cuál restricción pasa a tener holgura cero?

- A) Es infactible porque la demanda supera la capacidad individual de cualquiera de los nodos. **[sin crédito]** Revisa la capacidad conjunta: 30 + 30 = 60 kW >= 40 kW, es perfectamente factible.
- B) Sube $450; se satura el Nodo 2 y quedan 20 kW libres en el Nodo 1. **[sin crédito]** Usar treinta kW del nodo caro no minimiza el costo.
- C) Sube $350; el Nodo 1 se satura en 30 kW y el Nodo 2 cubre los otros 10 kW. **[correcta]** Correcto: al saturar el Nodo 1 en 30 kW, cada kW extra cuesta $35 en el Nodo 2.
- D) Sube $200; el Nodo 1 cubre los 40 kW y excede su capacidad en 10 kW. **[sin crédito]** Revisa la restricción de capacidad del Nodo 1: su límite es 30 kW, no puede entregar 40 kW.

**Solución** · Para D=30: x_1=30, x_2=0 -> Z=$600 (holgura Nodo 1 = 0, holgura Nodo 2 = 30). Para D=40: x_1=30, x_2=10 -> Z=600+350=$950. El aumento de $350 refleja el costo marginal de $35/kW del Nodo 2 una vez saturado el Nodo 1.

### O12-FOR-01

Elegir el método adecuado y defender los límites de la conclusión ante dos políticas.

Una clínica debe decidir entre Política A (minimizar costo eléctrico continuo en 2 generadores) y Política B (exigir redundancia N+1 encendiendo ambos generadores con costo fijo de arranque). ¿Cómo justificas el cambio de método en la revisión técnica?

- A) Ambas son PL porque los flujos son continuos; basta redondear las decisiones de arranque después de optimizar. **[sin crédito]** Revisa la elección del método: el costo fijo de encendido es discontinuo en 0 y requiere variables binarias en MILP.
- B) B se descarta al costar más que A, pues el costo basta para comparar políticas con requisitos de continuidad distintos. **[sin crédito]** Revisa los límites de la conclusión: un Z* mayor refleja el precio de la redundancia N+1, no un error del modelo.
- C) Ambas son MILP: toda cota de capacidad obliga a tomar una decisión binaria de encendido. **[sin crédito]** Para A basta una cota continua como x_i <= capacidad_i, sin variable de encendido.
- D) A es PL continua. B es MILP por las variables de arranque y sus costos fijos. **[correcta]** Correcto: justificas dominio de variables (continuas vs. binarias), método y compromiso costo-resiliencia.

**Solución** · Defensa en 4 pilares: (1) Dominio: x_i >= 0 continuos en A; x_i >= 0 e y_i in {0,1} en B. (2) Restricciones: demanda y x_i <= C_i y_i en B. (3) Método: PL (Simplex) para A, MILP (Branch & Bound) para B. (4) Límites: A minimiza gasto bajo operación normal; B cuantifica la prima por tolerar falla de 1 generador.

**Verificación manual** · Compara dominios y requisitos de dos políticas sin una instancia numérica.

### O0-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

En el equipo de redes sabes que dos veces el primer flujo más el segundo suman diez. Un medidor fija el segundo flujo en cuatro. ¿Cuál es el primer flujo?

- A) Resultado 3 **[correcta]** Resta el segundo flujo antes de dividir por el coeficiente del primero.
- B) Resultado de 8 **[sin crédito]** Resta el segundo flujo antes de dividir por el coeficiente del primero.
- C) Valor calculado: 6 **[sin crédito]** Resta el segundo flujo antes de dividir por el coeficiente del primero.
- D) Resultado 10 **[sin crédito]** Resta el segundo flujo antes de dividir por el coeficiente del primero.

**Solución** · Resta el segundo flujo antes de dividir por el coeficiente del primero. El cálculo es (10 − 4) ÷ 2 = 3.

### O0-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

El registro en Python es `filas = [[2, 4], [3, 7]]`. Calcula la suma de los dos elementos de la segunda fila.

- A) Resultado 14 **[sin crédito]** El índice de la segunda fila es uno y deben sumarse sus dos componentes.
- B) Resultado 10 **[correcta]** El índice de la segunda fila es uno y deben sumarse sus dos componentes.
- C) Resultado de 11 **[sin crédito]** El índice de la segunda fila es uno y deben sumarse sus dos componentes.
- D) Valor calculado: 13 **[sin crédito]** El índice de la segunda fila es uno y deben sumarse sus dos componentes.

**Solución** · El índice de la segunda fila es uno y deben sumarse sus dos componentes. El cálculo es 3 + 7 = 10.

### O0-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Un reparto (4,2) usa una red con capacidad doce y consumo 2x₁+x₂. ¿Cuánta capacidad queda?

- A) Valor calculado: 10 **[sin crédito]** Primero pondera cada flujo y luego resta el consumo a la capacidad.
- B) Resultado 12 **[sin crédito]** Primero pondera cada flujo y luego resta el consumo a la capacidad.
- C) Resultado 2 **[correcta]** Primero pondera cada flujo y luego resta el consumo a la capacidad.
- D) Resultado de 4 **[sin crédito]** Primero pondera cada flujo y luego resta el consumo a la capacidad.

**Solución** · Primero pondera cada flujo y luego resta el consumo a la capacidad. El cálculo es 12 − (2 × 4 + 2) = 2.

### O0-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

Un script utiliza el primer dato de cada fila de `[[4, 1], [2, 7]]` como tarifa. Las cantidades son tres y cinco. Calcula el costo ponderado.

- A) Resultado de 38 **[sin crédito]** Extrae la columna cero y multiplica cada tarifa por su cantidad.
- B) Valor calculado: 29 **[sin crédito]** Extrae la columna cero y multiplica cada tarifa por su cantidad.
- C) Resultado 40 **[sin crédito]** Extrae la columna cero y multiplica cada tarifa por su cantidad.
- D) Resultado 22 **[correcta]** Extrae la columna cero y multiplica cada tarifa por su cantidad.

**Solución** · Extrae la columna cero y multiplica cada tarifa por su cantidad. El cálculo es 4 × 3 + 2 × 5 = 22.

### O0-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una lista guarda los consumos por período [8, 10, 7]. Selecciona solo el segundo período y calcula su holgura respecto al máximo de doce.

- A) Resultado 2 **[correcta]** El segundo período tiene índice uno. La holgura compara solo ese consumo con su máximo.
- B) Resultado de 3 **[sin crédito]** El segundo período tiene índice uno. La holgura compara solo ese consumo con su máximo.
- C) Valor calculado: 4 **[sin crédito]** El segundo período tiene índice uno. La holgura compara solo ese consumo con su máximo.
- D) Resultado 12 **[sin crédito]** El segundo período tiene índice uno. La holgura compara solo ese consumo con su máximo.

**Solución** · El segundo período tiene índice uno. La holgura compara solo ese consumo con su máximo. El cálculo es 12 − 10 = 2.

### O1-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una actividad consume dos litros por lote y otra tres. El plan usa cinco y dos lotes. ¿Cuántos litros debe poder suministrar el depósito?

- A) Resultado 21 **[sin crédito]** Suma las cantidades ponderadas por los coeficientes de consumo.
- B) Resultado 16 **[correcta]** Suma las cantidades ponderadas por los coeficientes de consumo.
- C) Resultado de 14 **[sin crédito]** Suma las cantidades ponderadas por los coeficientes de consumo.
- D) Valor calculado: 19 **[sin crédito]** Suma las cantidades ponderadas por los coeficientes de consumo.

**Solución** · Suma las cantidades ponderadas por los coeficientes de consumo. El cálculo es 2 × 5 + 3 × 2 = 16.

### O1-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

Un depósito empieza con ocho unidades, recibe seis y entrega nueve. ¿Cuántas unidades quedan al cierre?

- A) Valor calculado: 13 **[sin crédito]** Las entregas se restan del inventario y las entradas se agregan.
- B) Resultado 23 **[sin crédito]** Las entregas se restan del inventario y las entradas se agregan.
- C) Resultado 5 **[correcta]** Las entregas se restan del inventario y las entradas se agregan.
- D) Resultado de 7 **[sin crédito]** Las entregas se restan del inventario y las entradas se agregan.

**Solución** · Las entregas se restan del inventario y las entradas se agregan. El cálculo es 8 + 6 − 9 = 5.

### O1-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Tienes veinticuatro unidades y conservas una reserva de seis. ¿Cuál es la entrega máxima admisible?

- A) Resultado de 24 **[sin crédito]** Separa la reserva obligatoria del inventario que se puede usar.
- B) Valor calculado: 28 **[sin crédito]** Separa la reserva obligatoria del inventario que se puede usar.
- C) Resultado 30 **[sin crédito]** Separa la reserva obligatoria del inventario que se puede usar.
- D) Resultado 18 **[correcta]** Separa la reserva obligatoria del inventario que se puede usar.

**Solución** · Separa la reserva obligatoria del inventario que se puede usar. El cálculo es 24 − 6 = 18.

### O1-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

Si la restricción del turno es ⟦2x₁+x₂≤20⟧, calcula la entrega adicional máxima de tipo 2 en el plan (6,5), sin cambiar el tipo 1.

- A) Resultado 3 **[correcta]** Usa la holgura de la desigualdad; cada unidad de tipo 2 consume una unidad.
- B) Resultado de 5 **[sin crédito]** Usa la holgura de la desigualdad; cada unidad de tipo 2 consume una unidad.
- C) Valor calculado: 15 **[sin crédito]** Usa la holgura de la desigualdad; cada unidad de tipo 2 consume una unidad.
- D) Resultado 17 **[sin crédito]** Usa la holgura de la desigualdad; cada unidad de tipo 2 consume una unidad.

**Solución** · Usa la holgura de la desigualdad; cada unidad de tipo 2 consume una unidad. El cálculo es 20 − (2 × 6 + 5) = 3.

### O1-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

El costo es una suma ponderada: 4 por unidad y 3 por hora. Un plan usa seis unidades y ocho horas, con cargo fijo de diez. Calcula el total.

- A) Resultado 62 **[sin crédito]** Multiplica por unidad antes de agregar el cargo fijo.
- B) Resultado 58 **[correcta]** Multiplica por unidad antes de agregar el cargo fijo.
- C) Resultado de 48 **[sin crédito]** Multiplica por unidad antes de agregar el cargo fijo.
- D) Valor calculado: 52 **[sin crédito]** Multiplica por unidad antes de agregar el cargo fijo.

**Solución** · Multiplica por unidad antes de agregar el cargo fijo. El cálculo es 4 × 6 + 3 × 8 + 10 = 58.

### O2-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

En una región no negativa, las capacidades son x₁+x₂≤6 y x₁≤4. ¿Qué valor máximo toma 4x₁+2x₂?

- A) Valor calculado: 22 **[sin crédito]** Conviene ocupar el límite de la decisión con aporte mayor y completar la capacidad restante.
- B) Resultado 24 **[sin crédito]** Conviene ocupar el límite de la decisión con aporte mayor y completar la capacidad restante.
- C) Resultado 20 **[correcta]** Conviene ocupar el límite de la decisión con aporte mayor y completar la capacidad restante.
- D) Resultado de 16 **[sin crédito]** Conviene ocupar el límite de la decisión con aporte mayor y completar la capacidad restante.

**Solución** · Conviene ocupar el límite de la decisión con aporte mayor y completar la capacidad restante. El cálculo es 4 × 4 + 2 × 2 = 20.

### O2-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

Minimiza ⟦3x_1+5x_2⟧ imponiendo ⟦x_1+x_2=9⟧ y ⟦x_1≤7⟧. ¿Cuál es el costo mínimo?

- A) Resultado de 27 **[sin crédito]** La actividad más barata cubre hasta su tope; la otra cubre lo que falta.
- B) Valor calculado: 33 **[sin crédito]** La actividad más barata cubre hasta su tope; la otra cubre lo que falta.
- C) Resultado 45 **[sin crédito]** La actividad más barata cubre hasta su tope; la otra cubre lo que falta.
- D) Resultado 31 **[correcta]** La actividad más barata cubre hasta su tope; la otra cubre lo que falta.

**Solución** · La actividad más barata cubre hasta su tope; la otra cubre lo que falta. El cálculo es 3 × 7 + 5 × 2 = 31.

### O2-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Maximiza ⟦3x_1+3x_2⟧ con ⟦x_1+x_2≤11⟧ y cantidades no negativas. ¿Qué valor comparten todos los óptimos?

- A) Resultado 33 **[correcta]** Las rectas objetivo son paralelas a la frontera de capacidad.
- B) Resultado de 22 **[sin crédito]** Las rectas objetivo son paralelas a la frontera de capacidad.
- C) Valor calculado: 36 **[sin crédito]** Las rectas objetivo son paralelas a la frontera de capacidad.
- D) Resultado 44 **[sin crédito]** Las rectas objetivo son paralelas a la frontera de capacidad.

**Solución** · Las rectas objetivo son paralelas a la frontera de capacidad. El cálculo es 3 × 11 = 33.

### O2-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

El punto que satisface ⟦x_1+x_2=7⟧ y ⟦x_1-x_2=3⟧ usa un recurso a ritmos dos y uno. ¿Cuánto consume ese punto?

- A) Resultado 17 **[sin crédito]** Resuelve el cruce y después aplica la fila de consumo.
- B) Resultado 12 **[correcta]** Resuelve el cruce y después aplica la fila de consumo.
- C) Resultado de 10 **[sin crédito]** Resuelve el cruce y después aplica la fila de consumo.
- D) Valor calculado: 13 **[sin crédito]** Resuelve el cruce y después aplica la fila de consumo.

**Solución** · Resuelve el cruce y después aplica la fila de consumo. El cálculo es 2 × ((7 + 3) ÷ 2) + (7 − 3) ÷ 2 = 12.

### O2-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

La solución gráfica (3,4) cumple el modelo original. Se añade una reserva de dos unidades a una capacidad de dieciséis. Con consumos tres y uno, ¿cuánta holgura permanece?

- A) Valor calculado: 3 **[sin crédito]** La reserva cambia el máximo disponible antes de evaluar el vértice.
- B) Resultado 13 **[sin crédito]** La reserva cambia el máximo disponible antes de evaluar el vértice.
- C) Resultado 1 **[correcta]** La reserva cambia el máximo disponible antes de evaluar el vértice.
- D) Resultado de 2 **[sin crédito]** La reserva cambia el máximo disponible antes de evaluar el vértice.

**Solución** · La reserva cambia el máximo disponible antes de evaluar el vértice. El cálculo es 16 − 2 − (3 × 3 + 4) = 1.

### O3-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

Dos filas limitan una variable entrante: coeficientes dos y tres, y holguras ocho y quince. ¿Cuánto puede crecer antes del pivote?

- A) Resultado de 5 **[sin crédito]** Compara las razones y usa la que se agota primero.
- B) Valor calculado: 12 **[sin crédito]** Compara las razones y usa la que se agota primero.
- C) Resultado 15 **[sin crédito]** Compara las razones y usa la que se agota primero.
- D) Resultado 4 **[correcta]** Compara las razones y usa la que se agota primero.

**Solución** · Compara las razones y usa la que se agota primero. El cálculo es 8 ÷ 2 = 4.

### O3-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

Las holguras iniciales son doce y diez. La columna que entra consume tres y dos. Tras el primer pivote, ¿cuánto queda en la segunda holgura?

- A) Resultado 2 **[correcta]** La primera fila limita el avance a cuatro. Sustituye ese avance en la segunda.
- B) Resultado de 4 **[sin crédito]** La primera fila limita el avance a cuatro. Sustituye ese avance en la segunda.
- C) Valor calculado: 6 **[sin crédito]** La primera fila limita el avance a cuatro. Sustituye ese avance en la segunda.
- D) Resultado 10 **[sin crédito]** La primera fila limita el avance a cuatro. Sustituye ese avance en la segunda.

**Solución** · La primera fila limita el avance a cuatro. Sustituye ese avance en la segunda. El cálculo es 10 − 2 × (12 ÷ 3) = 2.

### O3-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

En una tabla de maximización, haces crecer en tres unidades una variable con mejora de cuatro unidades de valor por unidad. Si partes de siete, ¿qué objetivo alcanzas?

- A) Resultado 21 **[sin crédito]** Agrega la mejora marginal multiplicada por el avance al valor actual.
- B) Resultado 19 **[correcta]** Agrega la mejora marginal multiplicada por el avance al valor actual.
- C) Resultado de 13 **[sin crédito]** Agrega la mejora marginal multiplicada por el avance al valor actual.
- D) Valor calculado: 16 **[sin crédito]** Agrega la mejora marginal multiplicada por el avance al valor actual.

**Solución** · Agrega la mejora marginal multiplicada por el avance al valor actual. El cálculo es 7 + 3 × 4 = 19.

### O3-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

El primer pivote lleva al vértice (4,0). Comprueba en la fila ⟦x₁+2x₂≤9⟧ cuánta holgura queda.

- A) Valor calculado: 7 **[sin crédito]** Sustituye las coordenadas del nuevo vértice en la fila original.
- B) Resultado 13 **[sin crédito]** Sustituye las coordenadas del nuevo vértice en la fila original.
- C) Resultado 5 **[correcta]** Sustituye las coordenadas del nuevo vértice en la fila original.
- D) Resultado de 4 **[sin crédito]** Sustituye las coordenadas del nuevo vértice en la fila original.

**Solución** · Sustituye las coordenadas del nuevo vértice en la fila original. El cálculo es 9 − (4 + 2 × 0) = 5.

### O3-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

Dos filas activas son ⟦2x₁+x₂=10⟧ y ⟦x₁+x₂=7⟧. El beneficio unitario es cinco y dos. Evalúa el objetivo en el cruce de ese pivote.

- A) Resultado de 17 **[sin crédito]** Elimina x₂ restando las filas. Usa ambas coordenadas para evaluar el objetivo.
- B) Valor calculado: 21 **[sin crédito]** Elimina x₂ restando las filas. Usa ambas coordenadas para evaluar el objetivo.
- C) Resultado 25 **[sin crédito]** Elimina x₂ restando las filas. Usa ambas coordenadas para evaluar el objetivo.
- D) Resultado 23 **[correcta]** Elimina x₂ restando las filas. Usa ambas coordenadas para evaluar el objetivo.

**Solución** · Elimina x₂ restando las filas. Usa ambas coordenadas para evaluar el objetivo. El cálculo es 5 × (10 − 7) + 2 × (7 − (10 − 7)) = 23.

### O4-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

Un modelo paga cinco por abrir una estación y tres por envío. Si procesa seis unidades y la sede es la única abierta, ¿cuánto cuesta?

- A) Resultado 23 **[correcta]** Cobra la apertura una vez y el costo variable por cada unidad.
- B) Resultado de 18 **[sin crédito]** Cobra la apertura una vez y el costo variable por cada unidad.
- C) Valor calculado: 26 **[sin crédito]** Cobra la apertura una vez y el costo variable por cada unidad.
- D) Resultado 48 **[sin crédito]** Cobra la apertura una vez y el costo variable por cada unidad.

**Solución** · Cobra la apertura una vez y el costo variable por cada unidad. El cálculo es 5 + 3 × 6 = 23.

### O4-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una estación cerrada tiene capacidad nominal de nueve. Su flujo se rige por ⟦x≤9y⟧ con y=0. ¿Cuánto puede enviar?

- A) Resultado 10 **[sin crédito]** El indicador desactiva toda la capacidad de esa estación.
- B) Resultado 0 **[correcta]** El indicador desactiva toda la capacidad de esa estación.
- C) Resultado de 4 **[sin crédito]** El indicador desactiva toda la capacidad de esa estación.
- D) Valor calculado: 9 **[sin crédito]** El indicador desactiva toda la capacidad de esa estación.

**Solución** · El indicador desactiva toda la capacidad de esa estación. El cálculo es 9 × 0 = 0.

### O4-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Cada equipo cuesta cuatro unidades y solo hay diecinueve. ¿Cuál es el mayor número de equipos completos disponibles?

- A) Valor calculado: 7 **[sin crédito]** Busca el mayor múltiplo de cuatro que cabe en el presupuesto.
- B) Resultado 12 **[sin crédito]** Busca el mayor múltiplo de cuatro que cabe en el presupuesto.
- C) Resultado 4 **[correcta]** Busca el mayor múltiplo de cuatro que cabe en el presupuesto.
- D) Resultado de 5 **[sin crédito]** Busca el mayor múltiplo de cuatro que cabe en el presupuesto.

**Solución** · Busca el mayor múltiplo de cuatro que cabe en el presupuesto. El cálculo es (19 − 3) ÷ 4 = 4.

### O4-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

La relajación permite 4,5 equipos con costo unitario dos y presupuesto nueve. Si compras cuatro equipos, calcula la holgura del presupuesto en el plan entero.

- A) Resultado de 0 **[sin crédito]** Evalúa la holgura tras fijar el plan entero, no en el punto relajado.
- B) Valor calculado: 2 **[sin crédito]** Evalúa la holgura tras fijar el plan entero, no en el punto relajado.
- C) Resultado 17 **[sin crédito]** Evalúa la holgura tras fijar el plan entero, no en el punto relajado.
- D) Resultado 1 **[correcta]** Evalúa la holgura tras fijar el plan entero, no en el punto relajado.

**Solución** · Evalúa la holgura tras fijar el plan entero, no en el punto relajado. El cálculo es 9 − 4 × 2 = 1.

### O4-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

Dos sedes abiertas aportan máximo cinco y siete unidades. Antes de minimizar el costo debes reservar tres unidades para contingencias. ¿Qué demanda máxima puedes comprometer?

- A) Resultado 9 **[correcta]** Resta la reserva a la suma de las capacidades activadas.
- B) Resultado de 7 **[sin crédito]** Resta la reserva a la suma de las capacidades activadas.
- C) Valor calculado: 12 **[sin crédito]** Resta la reserva a la suma de las capacidades activadas.
- D) Resultado 15 **[sin crédito]** Resta la reserva a la suma de las capacidades activadas.

**Solución** · Resta la reserva a la suma de las capacidades activadas. El cálculo es 5 + 7 − 3 = 9.

### O5-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

Un problema de máximo tiene incumbente de 23 y su única rama abierta una cota de 28. ¿Cuánto podría mejorar como máximo la incumbente?

- A) Resultado 28 **[sin crédito]** Resta el valor del plan factible de la cota optimista.
- B) Resultado 5 **[correcta]** Resta el valor del plan factible de la cota optimista.
- C) Resultado de 4 **[sin crédito]** Resta el valor del plan factible de la cota optimista.
- D) Valor calculado: 23 **[sin crédito]** Resta el valor del plan factible de la cota optimista.

**Solución** · Resta el valor del plan factible de la cota optimista. El cálculo es 28 − 23 = 5.

### O5-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

La menor cota de las ramas vivas es diez y la incumbente de minimización es dieciocho. ¿Cuánto separa ambas cifras?

- A) Valor calculado: 18 **[sin crédito]** Calcula una brecha absoluta, sin dividir por el objetivo.
- B) Resultado 28 **[sin crédito]** Calcula una brecha absoluta, sin dividir por el objetivo.
- C) Resultado 8 **[correcta]** Calcula una brecha absoluta, sin dividir por el objetivo.
- D) Resultado de 10 **[sin crédito]** Calcula una brecha absoluta, sin dividir por el objetivo.

**Solución** · Calcula una brecha absoluta, sin dividir por el objetivo. El cálculo es 18 − 10 = 8.

### O5-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Las cotas superiores vivas eran 30 y 27. Se cierra la rama con cota 30 y la incumbente alcanza 26. ¿Qué brecha absoluta queda?

- A) Resultado de 4 **[sin crédito]** Tras la poda usa solo la rama viva.
- B) Valor calculado: 26 **[sin crédito]** Tras la poda usa solo la rama viva.
- C) Resultado 27 **[sin crédito]** Tras la poda usa solo la rama viva.
- D) Resultado 1 **[correcta]** Tras la poda usa solo la rama viva.

**Solución** · Tras la poda usa solo la rama viva. El cálculo es 27 − 26 = 1.

### O5-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una rama fija cuatro unidades enteras y el presupuesto es once con costo unitario dos. Antes de considerar la poda, ¿qué holgura tiene el recurso?

- A) Resultado 3 **[correcta]** Audita el punto entero con la fila original, como en una tabla de holguras.
- B) Resultado de 7 **[sin crédito]** Audita el punto entero con la fila original, como en una tabla de holguras.
- C) Valor calculado: 8 **[sin crédito]** Audita el punto entero con la fila original, como en una tabla de holguras.
- D) Resultado 11 **[sin crédito]** Audita el punto entero con la fila original, como en una tabla de holguras.

**Solución** · Audita el punto entero con la fila original, como en una tabla de holguras. El cálculo es 11 − 4 × 2 = 3.

### O5-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

El mejor vértice continuo de una rama da 37,5. El mejor plan entero conocido vale 32. Calcula la brecha absoluta de esa rama.

- A) Resultado 6.5 **[sin crédito]** La cota continua se compara con el valor entero sin redondearla.
- B) Resultado 5.5 **[correcta]** La cota continua se compara con el valor entero sin redondearla.
- C) Resultado de 3.5 **[sin crédito]** La cota continua se compara con el valor entero sin redondearla.
- D) Valor calculado: 4.5 **[sin crédito]** La cota continua se compara con el valor entero sin redondearla.

**Solución** · La cota continua se compara con el valor entero sin redondearla. El cálculo es 37.5 − 32 = 5.5.

### O6-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una tarea dura cuatro bloques y comienza en el bloque tres. Otra solo puede empezar una vez que termine. ¿Cuál es su primer inicio posible?

- A) Valor calculado: 8 **[sin crédito]** El primer instante permitido es el fin de la primera tarea.
- B) Resultado 11 **[sin crédito]** El primer instante permitido es el fin de la primera tarea.
- C) Resultado 7 **[correcta]** El primer instante permitido es el fin de la primera tarea.
- D) Resultado de 6 **[sin crédito]** El primer instante permitido es el fin de la primera tarea.

**Solución** · El primer instante permitido es el fin de la primera tarea. El cálculo es 3 + 4 = 7.

### O6-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

Tres mantenimientos de dos, cuatro y tres bloques se hacen consecutivamente desde cero en la misma máquina. ¿Cuándo termina el último?

- A) Resultado de 7 **[sin crédito]** En una máquina no se superponen las duraciones.
- B) Valor calculado: 8 **[sin crédito]** En una máquina no se superponen las duraciones.
- C) Resultado 12 **[sin crédito]** En una máquina no se superponen las duraciones.
- D) Resultado 9 **[correcta]** En una máquina no se superponen las duraciones.

**Solución** · En una máquina no se superponen las duraciones. El cálculo es 2 + 4 + 3 = 9.

### O6-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una tarea comienza a las cinco y tarda tres bloques. Su sucesora requiere dos bloques libres adicionales antes de empezar. ¿Cuál es su inicio mínimo?

- A) Resultado 10 **[correcta]** Suma la duración y los bloques obligatorios de separación al inicio de la primera tarea.
- B) Resultado de 8 **[sin crédito]** Suma la duración y los bloques obligatorios de separación al inicio de la primera tarea.
- C) Valor calculado: 11 **[sin crédito]** Suma la duración y los bloques obligatorios de separación al inicio de la primera tarea.
- D) Resultado 13 **[sin crédito]** Suma la duración y los bloques obligatorios de separación al inicio de la primera tarea.

**Solución** · Suma la duración y los bloques obligatorios de separación al inicio de la primera tarea. El cálculo es 5 + 3 + 2 = 10.

### O6-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

Hay nueve turnos posibles. Se deben reservar tres para descanso y dos para contingencia, sin solaparlas. ¿Cuántos quedan para asignaciones?

- A) Resultado 12 **[sin crédito]** Ante dos reservas separadas, descuenta ambas de la disponibilidad.
- B) Resultado 4 **[correcta]** Ante dos reservas separadas, descuenta ambas de la disponibilidad.
- C) Resultado de 6 **[sin crédito]** Ante dos reservas separadas, descuenta ambas de la disponibilidad.
- D) Valor calculado: 7 **[sin crédito]** Ante dos reservas separadas, descuenta ambas de la disponibilidad.

**Solución** · Ante dos reservas separadas, descuenta ambas de la disponibilidad. El cálculo es 9 − 3 − 2 = 4.

### O6-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

Dos técnicos cubren seis tareas consecutivas. Tras las cuatro primeras solo queda uno habilitado y puede atender dos más. ¿Cuántas tareas quedan sin cobertura?

- A) Valor calculado: 4 **[sin crédito]** Separa disponibilidad de cobertura. La demanda no atendida es lo que queda tras ambos tramos.
- B) Resultado 6 **[sin crédito]** Separa disponibilidad de cobertura. La demanda no atendida es lo que queda tras ambos tramos.
- C) Resultado 0 **[correcta]** Separa disponibilidad de cobertura. La demanda no atendida es lo que queda tras ambos tramos.
- D) Resultado de 2 **[sin crédito]** Separa disponibilidad de cobertura. La demanda no atendida es lo que queda tras ambos tramos.

**Solución** · Separa disponibilidad de cobertura. La demanda no atendida es lo que queda tras ambos tramos. El cálculo es 6 − 4 − 2 = 0.

### O7-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una bodega envía seis cajas a tarifa dos y nueve a tarifa cuatro. ¿Cuál es el costo total de esos envíos?

- A) Resultado de 36 **[sin crédito]** Aplica la tarifa de cada arco a las cajas que lo usan.
- B) Valor calculado: 42 **[sin crédito]** Aplica la tarifa de cada arco a las cajas que lo usan.
- C) Resultado 54 **[sin crédito]** Aplica la tarifa de cada arco a las cajas que lo usan.
- D) Resultado 48 **[correcta]** Aplica la tarifa de cada arco a las cajas que lo usan.

**Solución** · Aplica la tarifa de cada arco a las cajas que lo usan. El cálculo es 6 × 2 + 9 × 4 = 48.

### O7-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una tienda necesita doce cajas y solo puede recibir siete desde su primer origen. ¿Qué mínimo debe recibir desde el otro?

- A) Resultado 5 **[correcta]** Conserva la demanda y resta la parte que llega por el arco saturado.
- B) Resultado de 7 **[sin crédito]** Conserva la demanda y resta la parte que llega por el arco saturado.
- C) Valor calculado: 12 **[sin crédito]** Conserva la demanda y resta la parte que llega por el arco saturado.
- D) Resultado 19 **[sin crédito]** Conserva la demanda y resta la parte que llega por el arco saturado.

**Solución** · Conserva la demanda y resta la parte que llega por el arco saturado. El cálculo es 12 − 7 = 5.

### O7-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Dos almacenes ofertan quince y diez cajas. Las tiendas exigen doce y seis. ¿Cuántas cajas pueden quedar sin despachar?

- A) Resultado 16 **[sin crédito]** Resta la demanda total de la oferta total disponible.
- B) Resultado 7 **[correcta]** Resta la demanda total de la oferta total disponible.
- C) Resultado de 9 **[sin crédito]** Resta la demanda total de la oferta total disponible.
- D) Valor calculado: 14 **[sin crédito]** Resta la demanda total de la oferta total disponible.

**Solución** · Resta la demanda total de la oferta total disponible. El cálculo es 15 + 10 − 12 − 6 = 7.

### O7-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

Se reservan tres de las catorce cajas de una bodega. Ese origen envía cuatro cajas a una tienda y el resto a otra. ¿Cuál es el envío máximo al segundo destino?

- A) Valor calculado: 10 **[sin crédito]** Primero reduce la capacidad por la reserva y luego aplica el balance de envíos.
- B) Resultado 11 **[sin crédito]** Primero reduce la capacidad por la reserva y luego aplica el balance de envíos.
- C) Resultado 7 **[correcta]** Primero reduce la capacidad por la reserva y luego aplica el balance de envíos.
- D) Resultado de 9 **[sin crédito]** Primero reduce la capacidad por la reserva y luego aplica el balance de envíos.

**Solución** · Primero reduce la capacidad por la reserva y luego aplica el balance de envíos. El cálculo es 14 − 3 − 4 = 7.

### O7-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una ruta binaria cerrada aporta cero. Las otras dos rutas aportan cinco cajas por arco y la tienda necesita trece. ¿Cuál es el déficit?

- A) Resultado de 5 **[sin crédito]** La ruta apagada no suma a la cota de entrada.
- B) Valor calculado: 10 **[sin crédito]** La ruta apagada no suma a la cota de entrada.
- C) Resultado 13 **[sin crédito]** La ruta apagada no suma a la cota de entrada.
- D) Resultado 3 **[correcta]** La ruta apagada no suma a la cota de entrada.

**Solución** · La ruta apagada no suma a la cota de entrada. El cálculo es 13 − (5 + 5) = 3.

### O8-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

Un router recibe diez unidades de A y cuatro de B. Envía nueve por un arco y el resto por otro. ¿Cuál es el segundo envío?

- A) Resultado 5 **[correcta]** Iguala el total que entra con el total que sale.
- B) Resultado de 4 **[sin crédito]** Iguala el total que entra con el total que sale.
- C) Valor calculado: 9 **[sin crédito]** Iguala el total que entra con el total que sale.
- D) Resultado 14 **[sin crédito]** Iguala el total que entra con el total que sale.

**Solución** · Iguala el total que entra con el total que sale. El cálculo es 10 + 4 − 9 = 5.

### O8-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una ruta indirecta cobra tres por su entrada y cuatro por su salida. ¿Cuánto cuesta llevar seis unidades por ambos arcos?

- A) Resultado 48 **[sin crédito]** Cada caja paga ambas tarifas, no solo una.
- B) Resultado 42 **[correcta]** Cada caja paga ambas tarifas, no solo una.
- C) Resultado de 18 **[sin crédito]** Cada caja paga ambas tarifas, no solo una.
- D) Valor calculado: 24 **[sin crédito]** Cada caja paga ambas tarifas, no solo una.

**Solución** · Cada caja paga ambas tarifas, no solo una. El cálculo es 6 × (3 + 4) = 42.

### O8-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

En el único corredor hacia un destino, las capacidades de entrada y salida son once y ocho. El destino exige diez. ¿Cuál es el déficit mínimo?

- A) Valor calculado: 8 **[sin crédito]** La capacidad de un corredor en serie viene del tramo más estrecho.
- B) Resultado 11 **[sin crédito]** La capacidad de un corredor en serie viene del tramo más estrecho.
- C) Resultado 2 **[correcta]** La capacidad de un corredor en serie viene del tramo más estrecho.
- D) Resultado de 3 **[sin crédito]** La capacidad de un corredor en serie viene del tramo más estrecho.

**Solución** · La capacidad de un corredor en serie viene del tramo más estrecho. El cálculo es 10 − 8 = 2.

### O8-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

Al hub llegan doce cajas. El hub conserva tres en stock, envía cuatro a A y el saldo a B. ¿Cuánto recibe B?

- A) Resultado de 7 **[sin crédito]** Si hay inventario, el saldo de entradas y salidas de arcos ya no es cero.
- B) Valor calculado: 8 **[sin crédito]** Si hay inventario, el saldo de entradas y salidas de arcos ya no es cero.
- C) Resultado 12 **[sin crédito]** Si hay inventario, el saldo de entradas y salidas de arcos ya no es cero.
- D) Resultado 5 **[correcta]** Si hay inventario, el saldo de entradas y salidas de arcos ya no es cero.

**Solución** · Si hay inventario, el saldo de entradas y salidas de arcos ya no es cero. El cálculo es 12 − 3 − 4 = 5.

### O8-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una ruta directa está apagada. Dos corredores habilitados entregan como máximo ocho y seis unidades. Hay que entregar diecisiete. ¿Qué déficit prueba el corte?

- A) Resultado 3 **[correcta]** Suma solo arcos activos que cruzan el corte hacia el destino.
- B) Resultado de 6 **[sin crédito]** Suma solo arcos activos que cruzan el corte hacia el destino.
- C) Valor calculado: 9 **[sin crédito]** Suma solo arcos activos que cruzan el corte hacia el destino.
- D) Resultado 14 **[sin crédito]** Suma solo arcos activos que cruzan el corte hacia el destino.

**Solución** · Suma solo arcos activos que cruzan el corte hacia el destino. El cálculo es 17 − 8 − 6 = 3.

### O9-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una asignación usa los pares (A,1), (B,3) y (C,2), con costos 3, 4 y 8. Calcula el total.

- A) Resultado 19 **[sin crédito]** Suma cada par usado exactamente una vez.
- B) Resultado 15 **[correcta]** Suma cada par usado exactamente una vez.
- C) Resultado de 12 **[sin crédito]** Suma cada par usado exactamente una vez.
- D) Valor calculado: 16 **[sin crédito]** Suma cada par usado exactamente una vez.

**Solución** · Suma cada par usado exactamente una vez. El cálculo es 3 + 4 + 8 = 15.

### O9-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

Dos técnicos tienen costos por fila (3,7) y (4,9). Si el primero hace la segunda tarea y el segundo la primera, ¿cuál es el costo?

- A) Valor calculado: 12 **[sin crédito]** Lee la columna seleccionada de cada fila sin repetir una tarea.
- B) Resultado 16 **[sin crédito]** Lee la columna seleccionada de cada fila sin repetir una tarea.
- C) Resultado 11 **[correcta]** Lee la columna seleccionada de cada fila sin repetir una tarea.
- D) Resultado de 10 **[sin crédito]** Lee la columna seleccionada de cada fila sin repetir una tarea.

**Solución** · Lee la columna seleccionada de cada fila sin repetir una tarea. El cálculo es 7 + 4 = 11.

### O9-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Un plan inicial cuesta dieciséis. Un intercambio elimina pares de costos cinco y cuatro y agrega pares de dos y tres. ¿Cuánto cuesta ahora?

- A) Resultado de 10 **[sin crédito]** Resta los pares retirados y agrega los nuevos.
- B) Valor calculado: 14 **[sin crédito]** Resta los pares retirados y agrega los nuevos.
- C) Resultado 20 **[sin crédito]** Resta los pares retirados y agrega los nuevos.
- D) Resultado 12 **[correcta]** Resta los pares retirados y agrega los nuevos.

**Solución** · Resta los pares retirados y agrega los nuevos. El cálculo es 16 − 5 − 4 + 2 + 3 = 12.

### O9-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

Tres personas pueden cubrir cinco trabajos, como máximo uno por persona. ¿Cuántos trabajos como mínimo deben derivarse a un proveedor?

- A) Resultado 2 **[correcta]** Agrega las capacidades binarias de las personas y compáralas con la demanda.
- B) Resultado de 3 **[sin crédito]** Agrega las capacidades binarias de las personas y compáralas con la demanda.
- C) Valor calculado: 5 **[sin crédito]** Agrega las capacidades binarias de las personas y compáralas con la demanda.
- D) Resultado 8 **[sin crédito]** Agrega las capacidades binarias de las personas y compáralas con la demanda.

**Solución** · Agrega las capacidades binarias de las personas y compáralas con la demanda. El cálculo es 5 − 3 = 2.

### O9-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

Los mínimos por fila son dos, tres y cuatro. Una asignación factible cuesta doce. ¿Cuál es la brecha respecto de la suma de mínimos?

- A) Resultado 12 **[sin crédito]** La suma de mínimos es una cota inferior, incluso si hay columnas que se repiten.
- B) Resultado 3 **[correcta]** La suma de mínimos es una cota inferior, incluso si hay columnas que se repiten.
- C) Resultado de 4 **[sin crédito]** La suma de mínimos es una cota inferior, incluso si hay columnas que se repiten.
- D) Valor calculado: 9 **[sin crédito]** La suma de mínimos es una cota inferior, incluso si hay columnas que se repiten.

**Solución** · La suma de mínimos es una cota inferior, incluso si hay columnas que se repiten. El cálculo es 12 − (2 + 3 + 4) = 3.

### O10-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

El recorrido dirigido usa cuatro arcos de costos dos, tres, seis y uno. ¿Cuánto cuesta incluyendo el regreso al origen?

- A) Valor calculado: 11 **[sin crédito]** Incluye el arco de regreso en la suma.
- B) Resultado 13 **[sin crédito]** Incluye el arco de regreso en la suma.
- C) Resultado 12 **[correcta]** Incluye el arco de regreso en la suma.
- D) Resultado de 10 **[sin crédito]** Incluye el arco de regreso en la suma.

**Solución** · Incluye el arco de regreso en la suma. El cálculo es 2 + 3 + 6 + 1 = 12.

### O10-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

Un subconjunto propio contiene cinco ciudades. ¿Cuántos arcos internos admite como máximo su corte DFJ?

- A) Resultado de 5 **[sin crédito]** Conserva una salida hacia el resto de la red.
- B) Valor calculado: 6 **[sin crédito]** Conserva una salida hacia el resto de la red.
- C) Resultado 10 **[sin crédito]** Conserva una salida hacia el resto de la red.
- D) Resultado 4 **[correcta]** Conserva una salida hacia el resto de la red.

**Solución** · Conserva una salida hacia el resto de la red. El cálculo es 5 − 1 = 4.

### O10-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Dos pares internos aportan dos arcos con costo uno cada uno. Una vuelta completa exige dos cruces de costo cinco además de esos arcos. ¿Cuál es el costo de esa vuelta?

- A) Resultado 12 **[correcta]** Distingue arcos internos de cruces y contabiliza ambos.
- B) Resultado de 10 **[sin crédito]** Distingue arcos internos de cruces y contabiliza ambos.
- C) Valor calculado: 14 **[sin crédito]** Distingue arcos internos de cruces y contabiliza ambos.
- D) Resultado 20 **[sin crédito]** Distingue arcos internos de cruces y contabiliza ambos.

**Solución** · Distingue arcos internos de cruces y contabiliza ambos. El cálculo es 2 × 1 + 2 × 5 = 12.

### O10-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una relajación de asignación da nueve y ya verificaste un tour de catorce. ¿Cuál es la brecha absoluta de minimización?

- A) Resultado 14 **[sin crédito]** El costo de la asignación es una cota y el tour una incumbente factible.
- B) Resultado 5 **[correcta]** El costo de la asignación es una cota y el tour una incumbente factible.
- C) Resultado de 4 **[sin crédito]** El costo de la asignación es una cota y el tour una incumbente factible.
- D) Valor calculado: 9 **[sin crédito]** El costo de la asignación es una cota y el tour una incumbente factible.

**Solución** · El costo de la asignación es una cota y el tour una incumbente factible. El cálculo es 14 − 9 = 5.

### O10-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

Un grupo de cuatro nodos tiene cuatro salidas, una por nodo. Si el corte deja como máximo tres arcos internos, ¿cuántas salidas al resto exige como mínimo?

- A) Valor calculado: 3 **[sin crédito]** Las salidas del grupo se reparten entre sus arcos internos y los que lo atraviesan.
- B) Resultado 4 **[sin crédito]** Las salidas del grupo se reparten entre sus arcos internos y los que lo atraviesan.
- C) Resultado 1 **[correcta]** Las salidas del grupo se reparten entre sus arcos internos y los que lo atraviesan.
- D) Resultado de 2 **[sin crédito]** Las salidas del grupo se reparten entre sus arcos internos y los que lo atraviesan.

**Solución** · Las salidas del grupo se reparten entre sus arcos internos y los que lo atraviesan. El cálculo es 4 − 3 = 1.

### O11-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

Un solver devuelve −74 al minimizar el negativo de la ganancia. ¿Cuál es la ganancia en unidades del modelo?

- A) Resultado de 47 **[sin crédito]** Deshaz la negación aplicada al objetivo.
- B) Valor calculado: 73 **[sin crédito]** Deshaz la negación aplicada al objetivo.
- C) Resultado 148 **[sin crédito]** Deshaz la negación aplicada al objetivo.
- D) Resultado 74 **[correcta]** Deshaz la negación aplicada al objetivo.

**Solución** · Deshaz la negación aplicada al objetivo. El cálculo es 0 − ( − 74) = 74.

### O11-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

El plan calculado usa tres unidades con consumo dos y cuatro unidades con consumo uno. La capacidad es once. ¿Qué holgura tiene?

- A) Resultado 1 **[correcta]** Reconstruye el producto fila por vector con los datos originales.
- B) Resultado de 4 **[sin crédito]** Reconstruye el producto fila por vector con los datos originales.
- C) Valor calculado: 10 **[sin crédito]** Reconstruye el producto fila por vector con los datos originales.
- D) Resultado 21 **[sin crédito]** Reconstruye el producto fila por vector con los datos originales.

**Solución** · Reconstruye el producto fila por vector con los datos originales. El cálculo es 11 − (3 × 2 + 4) = 1.

### O11-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Tu auditoría reporta flujos de tres y seis con tarifas cinco y dos. ¿Qué valor objetivo esperas en el reporte del solver?

- A) Resultado 33 **[sin crédito]** Comprueba el producto punto por fuera del solver.
- B) Resultado 27 **[correcta]** Comprueba el producto punto por fuera del solver.
- C) Resultado de 19 **[sin crédito]** Comprueba el producto punto por fuera del solver.
- D) Valor calculado: 21 **[sin crédito]** Comprueba el producto punto por fuera del solver.

**Solución** · Comprueba el producto punto por fuera del solver. El cálculo es 3 × 5 + 6 × 2 = 27.

### O11-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

La red promete diez unidades en el destino y alcanza ocho. Un óptimo relajado da costo veinte, pero el candidato cuesta dieciocho. ¿Qué déficit demuestra que el candidato no es incumbente?

- A) Valor calculado: 10 **[sin crédito]** Un costo bajo no es incumbente válido si el balance de demanda falla.
- B) Resultado 18 **[sin crédito]** Un costo bajo no es incumbente válido si el balance de demanda falla.
- C) Resultado 2 **[correcta]** Un costo bajo no es incumbente válido si el balance de demanda falla.
- D) Resultado de 8 **[sin crédito]** Un costo bajo no es incumbente válido si el balance de demanda falla.

**Solución** · Un costo bajo no es incumbente válido si el balance de demanda falla. El cálculo es 10 − 8 = 2.

### O11-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una capacidad local de transporte es catorce y los envíos del solver son cinco y seis. ¿Cuál es la holgura del balance de capacidad?

- A) Resultado de 4 **[sin crédito]** Calcula el residuo como máximo disponible menos envíos de ese origen.
- B) Valor calculado: 8 **[sin crédito]** Calcula el residuo como máximo disponible menos envíos de ese origen.
- C) Resultado 11 **[sin crédito]** Calcula el residuo como máximo disponible menos envíos de ese origen.
- D) Resultado 3 **[correcta]** Calcula el residuo como máximo disponible menos envíos de ese origen.

**Solución** · Calcula el residuo como máximo disponible menos envíos de ese origen. El cálculo es 14 − 5 − 6 = 3.

### O12-EXT-01

Justificar el cálculo y comprobar el resultado con los datos del caso.

Satisfechas las capacidades baratas, el pedido sube en cuatro. La siguiente unidad cuesta seis. Sin superar esa nueva capacidad, ¿cuánto aumenta el costo?

- A) Resultado 24 **[correcta]** Multiplica la demanda adicional por la tarifa del recurso marginal.
- B) Resultado de 10 **[sin crédito]** Multiplica la demanda adicional por la tarifa del recurso marginal.
- C) Valor calculado: 20 **[sin crédito]** Multiplica la demanda adicional por la tarifa del recurso marginal.
- D) Resultado 28 **[sin crédito]** Multiplica la demanda adicional por la tarifa del recurso marginal.

**Solución** · Multiplica la demanda adicional por la tarifa del recurso marginal. El cálculo es 4 × 6 = 24.

### O12-EXT-02

Justificar el cálculo y comprobar el resultado con los datos del caso.

Una política obliga a reemplazar cinco unidades de tarifa dos por otras de tarifa cuatro. El resto no cambia. ¿Qué costo adicional debes reportar?

- A) Resultado 30 **[sin crédito]** Compara la diferencia por unidad bajo la misma demanda.
- B) Resultado 10 **[correcta]** Compara la diferencia por unidad bajo la misma demanda.
- C) Resultado de 15 **[sin crédito]** Compara la diferencia por unidad bajo la misma demanda.
- D) Valor calculado: 20 **[sin crédito]** Compara la diferencia por unidad bajo la misma demanda.

**Solución** · Compara la diferencia por unidad bajo la misma demanda. El cálculo es 5 × (4 − 2) = 10.

### O12-EXT-03

Justificar el cálculo y comprobar el resultado con los datos del caso.

Tu plan cuesta sesenta. La contingencia obliga a enviar tres cajas por otra ruta que cobra cinco en vez de dos. ¿Cuál es el nuevo costo?

- A) Valor calculado: 66 **[sin crédito]** El nuevo plan reemplaza un gasto que ya estaba incluido en el original.
- B) Resultado 75 **[sin crédito]** El nuevo plan reemplaza un gasto que ya estaba incluido en el original.
- C) Resultado 69 **[correcta]** El nuevo plan reemplaza un gasto que ya estaba incluido en el original.
- D) Resultado de 63 **[sin crédito]** El nuevo plan reemplaza un gasto que ya estaba incluido en el original.

**Solución** · El nuevo plan reemplaza un gasto que ya estaba incluido en el original. El cálculo es 60 + 3 × (5 − 2) = 69.

### O12-EXT-04

Justificar el cálculo y comprobar el resultado con los datos del caso.

El memo reporta un óptimo certificado entre cuarenta y cuarenta y tres, pero el plan auditado cuesta cuarenta y dos. ¿Cuánto podría mejorar como máximo frente a la cota inferior?

- A) Resultado de 3 **[sin crédito]** Usa el costo del plan válido y la mejor cota inferior; compara la misma unidad monetaria.
- B) Valor calculado: 40 **[sin crédito]** Usa el costo del plan válido y la mejor cota inferior; compara la misma unidad monetaria.
- C) Resultado 42 **[sin crédito]** Usa el costo del plan válido y la mejor cota inferior; compara la misma unidad monetaria.
- D) Resultado 2 **[correcta]** Usa el costo del plan válido y la mejor cota inferior; compara la misma unidad monetaria.

**Solución** · Usa el costo del plan válido y la mejor cota inferior; compara la misma unidad monetaria. El cálculo es 42 − 40 = 2.

### O12-EXT-05

Justificar el cálculo y comprobar el resultado con los datos del caso.

Abrir un enlace de respaldo cuesta ocho. Transfiere tres unidades de una tarifa siete a otra cuatro. ¿Qué ahorro neto deja el cambio?

- A) Resultado 1 **[correcta]** Compara el ahorro variable con la apertura fija.
- B) Resultado de 3 **[sin crédito]** Compara el ahorro variable con la apertura fija.
- C) Valor calculado: 8 **[sin crédito]** Compara el ahorro variable con la apertura fija.
- D) Resultado 9 **[sin crédito]** Compara el ahorro variable con la apertura fija.

**Solución** · Compara el ahorro variable con la apertura fija. El cálculo es 3 × (7 − 4) − 8 = 1.

## Controles

## C1 · Formulación y factibilidad · semana 3

### Forma A

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Formulación lineal indexada | Aplicar | formulacion | 30 |
| Verificación de factibilidad y holgura | Aplicar | numerica | 25 |
| Consistencia dimensional y balance | Analizar | seleccion | 25 |
| Distinción CSP vs. COP | Evaluar | seleccion | 20 |

### C1-A-1

Una planta fabrica 2 tipos de placas electrónicas (x_1, x_2 >= 0) con ganancia $15 y $22. Cada placa 1 usa 2h de montaje y 1h de prueba; cada placa 2 usa 3h de montaje y 2h de prueba. Se dispone de 60h de montaje y 35h de prueba. ¿Qué modelo formula correctamente el problema?

- A) max Z=15x_1+22x_2; 2x_1+3x_2<=60, x_1+2x_2<=35; x>=0. **[correcta]** Correcto (30/30): objetivo, coeficientes tecnológicos y cotas <= están exactos.
- B) max Z=15x_1+22x_2; 2x_1+x_2<=60, 3x_1+2x_2<=35; x>=0. **[crédito parcial 50%]** Crédito parcial (15/30): La función objetivo es correcta. Intercambiaste las filas y las columnas de la matriz tecnológica A.
- C) min Z=15x_1+22x_2; 2x_1+3x_2>=60, x_1+2x_2>=35; x>=0. **[sin crédito]** 0/30: se maximiza ganancia y los recursos disponibles imponen <=, no >=.
- D) max Z=22x_1+15x_2; 2x_1+3x_2<=60, x_1+2x_2<=35; x>=0. El producto 1 recibe así el aporte de $22. **[sin crédito]** Se intercambiaron las utilidades de las dos placas.

**Solución** · max Z = 15x_1 + 22x_2 sujeto a 2x_1 + 3x_2 <= 60 (montaje), x_1 + 2x_2 <= 35 (prueba), x_1, x_2 >= 0.

**Rúbrica (30 puntos)**

- Logro completo · 30 pts · Declara objetivo max Z, ambas restricciones de recurso <= y x >= 0.
- Crédito parcial · 15 pts · Objetivo correcto pero transpone coeficientes o omite no negatividad.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C1-A-2

Para el modelo anterior (2x_1 + 3x_2 <= 60, x_1 + 2x_2 <= 35), evalúa el plan (x_1, x_2) = (18, 8) y calcula sus holguras.

- A) Factible; sobran 1 h de montaje y 0 h de prueba; Z=$446. **[sin crédito]** Se intercambiaron las holguras: montaje consume 60 y prueba 34.
- B) Factible; sobran 0 h de montaje y 1 h de prueba; Z=$446. **[correcta]** Correcto (25/25): 2(18)+3(8)=60<=60 y 18+2(8)=34<=35; Z=270+176=446.
- C) Factible; sobran 0 h de montaje y 0 h de prueba; Z=$446. **[crédito parcial 50%]** Crédito parcial (12/25): verificaste factibilidad y Z, pero en prueba queda 35 - 34 = 1h de holgura.
- D) Infactible por producir 26 placas frente a un supuesto máximo de 25. **[sin crédito]** 0/25: no existe restricción x_1 + x_2 <= 25 en el modelo.

**Solución** · Montaje: 2(18)+3(8) = 60 <= 60 (s_1 = 0). Prueba: 18+2(8) = 34 <= 35 (s_2 = 1). Z = 15(18)+22(8) = $446.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Evalúa ambas desigualdades, calcula holguras exactas y Z.
- Crédito parcial · 12 pts · Determina factibilidad correcta pero falla una holgura o Z.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C1-A-3

En un plan de inventario semanal: I_t = I_{t-1} + p_t - d_t. Si I_0 = 20, p_1 = 30 y d_1 = 35, ¿qué significa I_1 = 15 y qué pasaría si d_1 fuera 55 con I_1 >= 0?

- A) Es un costo de bodegaje de $15; con demanda 55 se sigue cubriendo el pedido sin incumplir la cota. **[sin crédito]** 0/25: I_1 está en unidades físicas y -5 viola I_1 >= 0.
- B) Quedan 15 unidades; con demanda 55 quedan 5 por reposición automática. **[sin crédito]** La producción está fijada en 30 y esa reposición no forma parte del plan.
- C) Quedan 15 unidades al cierre; con demanda 55 faltan 5 y se viola I_1>=0. **[correcta]** Correcto (25/25): interpretas el stock físico y detectas infactibilidad por I_1 >= 0.
- D) Es la producción neta de 15 unidades; con demanda 55 se agotan las existencias sin déficit. **[crédito parcial 50%]** Crédito parcial (12/25): reconoces que hay falta de stock, pero I_1 es inventario final, no producción, y 20+30-55 = -5 < 0.

**Solución** · I_1 = 20 + 30 - 35 = 15 unidades al final de semana 1. Si d_1 = 55, 20 + 30 - 55 = -5 < 0, infactible bajo I_1 >= 0.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Interpreta unidades físicas de I_1 e identifica infactibilidad ante demanda excedente.
- Crédito parcial · 12 pts · Interpreta I_1 pero no cuantifica la violación de I_1 >= 0.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C1-A-4

Un equipo formula un horario de servidores verificando solo capacidad y demanda sin función objetivo. Justifica si el modelo es CSP o COP y qué riesgo tiene para la gerencia.

- A) CSP: verifica capacidad y demanda y escoge automáticamente el plan de menor costo eléctrico. **[crédito parcial 50%]** Crédito parcial (10/20): clasificas bien como CSP, pero un CSP no optimiza costo.
- B) COP: la presencia de desigualdades determina el objetivo aun sin introducir una medida de preferencia. **[sin crédito]** 0/20: sin función objetivo no es un COP.
- C) COP: la capacidad no utilizada se minimiza de forma implícita al satisfacer la demanda. **[sin crédito]** Cumplir demanda no minimiza automáticamente el uso de recursos.
- D) CSP: garantiza capacidad y demanda, pero puede devolver un plan más caro que otro factible. **[correcta]** Correcto (20/20): distingue CSP de COP y explica el riesgo económico/operativo.

**Solución** · Sin función objetivo es un CSP (Satisfaction Problem). Cumple restricciones pero puede elegir una solución factible muy costosa.

**Verificación manual** · Clasificación CSP/COP sin parámetros de un modelo.

**Rúbrica (20 puntos)**

- Logro completo · 20 pts · Clasifica como CSP y justifica la ausencia de criterio de optimización.
- Crédito parcial · 10 pts · Clasifica correctamente pero no justifica el impacto práctico.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### Forma B

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Formulación lineal indexada | Aplicar | formulacion | 30 |
| Verificación de factibilidad y holgura | Aplicar | numerica | 25 |
| Consistencia dimensional y balance | Analizar | seleccion | 25 |
| Distinción CSP vs. COP | Evaluar | seleccion | 20 |

### C1-B-1

Una panadería hornea 2 lotes (x_1, x_2 >= 0) con utilidad $18 y $25. El lote 1 usa 3 kg de harina y 1h de horno; el lote 2 usa 2 kg de harina y 2h de horno. Hay 72 kg de harina y 40h de horno. ¿Cuál es el modelo correcto?

- A) max Z=18x_1+25x_2; 3x_1+x_2<=72, 2x_1+2x_2<=40; x>=0. **[crédito parcial 50%]** Crédito parcial (15/30): objetivo correcto, pero invertiste filas y columnas en las restricciones.
- B) min Z=18x_1+25x_2; 3x_1+2x_2>=72, x_1+2x_2>=40; x>=0. **[sin crédito]** 0/30: objetivo y sentido de desigualdad invertidos.
- C) max Z=25x_1+18x_2; 3x_1+2x_2<=72, x_1+2x_2<=40; x>=0. El lote 1 queda valorado a $25. **[sin crédito]** Los límites de recursos sirven, pero las utilidades se intercambiaron.
- D) max Z=18x_1+25x_2; 3x_1+2x_2<=72, x_1+2x_2<=40; x>=0. **[correcta]** Correcto (30/30): modelo lineal completo y consistente.

**Solución** · max Z = 18x_1 + 25x_2 sujeto a 3x_1 + 2x_2 <= 72, x_1 + 2x_2 <= 40, x_1, x_2 >= 0.

**Rúbrica (30 puntos)**

- Logro completo · 30 pts · Declara objetivo max Z, restricciones <= y no negatividad.
- Crédito parcial · 15 pts · Objetivo correcto con error de transposición o signos.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C1-B-2

Para el modelo anterior (3x_1 + 2x_2 <= 72, x_1 + 2x_2 <= 40), evalúa el plan (x_1, x_2) = (16, 12) y calcula sus holguras.

- A) Factible; sobran 0 kg de harina y 0 h de horno; Z=$588. **[correcta]** Correcto (25/25): ambas restricciones quedan activas y Z = 288 + 300 = $588.
- B) Factible; sobran 0 kg de harina y 2 h de horno; Z=$588. **[crédito parcial 50%]** Crédito parcial (12/25): Z es $588 y es factible, pero 16 + 2(12) = 40 -> holgura 0h.
- C) Infactible en harina porque el consumo alcanza el límite de 72 kg. **[sin crédito]** 0/25: 3(16) + 2(12) = 48 + 24 = 72 <= 72.
- D) Factible; sobran 0 kg de harina y 0 h de horno; Z=$616. **[sin crédito]** El valor del objetivo se obtiene como 18(16)+25(12)=$588.

**Solución** · Harina: 3(16)+2(12)=72 (s_1=0). Horno: 16+2(12)=40 (s_2=0). Z = 18(16)+25(12) = $588.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Evalúa ambas desigualdades, calcula holguras exactas y Z.
- Crédito parcial · 12 pts · Determina factibilidad correcta pero falla una holgura o Z.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C1-B-3

En un balance mensual I_t = I_{t-1} + p_t - d_t con I_0 = 15, p_1 = 25 y d_1 = 30, ¿qué representa I_1 = 10 y qué sucede si d_1 = 45 manteniendo I_1 >= 0?

- A) Quedan 10 unidades; con demanda 45 el inventario se recorta a cero sin afectar la demanda satisfecha. **[sin crédito]** Recortar un saldo negativo a cero ocultaría cinco unidades no atendidas.
- B) Quedan 10 unidades al final del mes; con demanda 45 faltan 5 y se viola I_1>=0. **[correcta]** Correcto (25/25): interpreta correctamente el inventario final y la infactibilidad.
- C) Es un déficit de 10 unidades; con demanda 45 se agotan las existencias sin faltantes. **[crédito parcial 50%]** Crédito parcial (12/25): notas que d_1=45 excede la disponibilidad, pero I_1=10 es excedente positivo, no déficit.
- D) I_1 mide costo mensual; con demanda 45 sube el gasto, no cambia el saldo. **[sin crédito]** 0/25: I_1 mide unidades físicas en bodega.

**Solución** · I_1 = 15 + 25 - 30 = 10 unidades. Con d_1 = 45 resulta 15 + 25 - 45 = -5 < 0, violando I_1 >= 0.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Interpreta I_1 e identifica la violación de I_1 >= 0.
- Crédito parcial · 12 pts · Identifica el exceso de demanda sin cuantificar -5 < 0.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C1-B-4

Un analista modela el despacho de camiones imponiendo que toda tienda reciba su demanda sin superar la flota, pero omite el costo de combustible. Justifica qué tipo de problema es y su limitación.

- A) COP: se minimiza combustible aunque se haya descartado toda restricción sobre el despacho. **[sin crédito]** 0/20: tiene restricciones y carece de función objetivo.
- B) COP: el límite de flota minimiza automáticamente el combustible. **[sin crédito]** La capacidad de flota limita planes, pero no establece su orden de preferencia.
- C) CSP: verifica demanda y flota sin comparar el gasto de combustible. **[correcta]** Correcto (20/20): diferencia CSP de COP y explica la consecuencia operativa.
- D) CSP: verifica demanda y flota y selecciona automáticamente la ruta de distancia mínima. **[crédito parcial 50%]** Crédito parcial (10/20): es CSP, pero sin función objetivo no prioriza distancia ni costo.

**Solución** · Al no haber función objetivo es un CSP: verifica factibilidad, no optimalidad económica.

**Verificación manual** · Clasificación CSP/COP sin parámetros de un modelo.

**Rúbrica (20 puntos)**

- Logro completo · 20 pts · Clasifica como CSP y justifica la ausencia de optimización.
- Crédito parcial · 10 pts · Clasifica bien pero omite la limitación práctica.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

## C2 · Método gráfico · semana 5

### Forma A

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Formulación lineal (habilidad previa O1) | Aplicar | formulacion | 25 |
| Evaluación de vértices y óptimo gráfico | Aplicar | numerica | 30 |
| Lectura de rectas de nivel y óptimos múltiples | Analizar | seleccion | 25 |
| Región no acotada con óptimo finito | Evaluar | seleccion | 20 |

### C2-A-1

[Acumulada O1] Un taller arma routers (x_1) y switches (x_2) con ganancias $40 y $30. Cada router requiere 2h de placa y 1h de firmware; cada switch 1h de placa y 2h de firmware. Hay 10h de placa y 8h de firmware. Formula el PL.

- A) min Z=40x_1+30x_2; 2x_1+x_2>=10, x_1+2x_2>=8; x>=0. **[sin crédito]** 0/25: objetivo y restricciones invertidos.
- B) max Z=40x_1+30x_2; 2x_1+x_2<=8, x_1+2x_2<=10; x>=0. **[sin crédito]** Se intercambiaron las disponibilidades de placa y firmware.
- C) max Z=40x_1+30x_2; 2x_1+x_2<=10, x_1+2x_2<=8; x>=0. **[correcta]** Correcto (25/25): formulación exacta lista para graficar.
- D) max Z=40x_1+30x_2; 2x_1+x_2<=10, x_1+2x_2<=8; x libres. **[crédito parcial 50%]** Crédito parcial (12/25): ecuaciones correctas, pero omitiste la no negatividad x_1, x_2 >= 0.

**Solución** · max Z = 40x_1 + 30x_2 s.a. 2x_1 + x_2 <= 10, x_1 + 2x_2 <= 8, x_1, x_2 >= 0.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Objetivo, restricciones y x >= 0 completos.
- Crédito parcial · 12 pts · Falta no negatividad o un coeficiente menor.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C2-A-2

Resuelve gráficamente el PL anterior (max Z = 40x_1 + 30x_2, 2x_1 + x_2 <= 10, x_1 + 2x_2 <= 8, x >= 0) hallando el vértice óptimo y Z*.

- A) (5, 0), Z=$200; se usa todo el recurso de placa. **[crédito parcial 50%]** Crédito parcial (15/30): evaluaste un vértice factible pero omitiste la intersección interior (4, 2) que da $220.
- B) (2, 4), Z=$200; se usarían 10 horas de firmware. **[sin crédito]** 0/30: (2, 4) viola x_1 + 2x_2 <= 8 (2+8=10>8).
- C) (0, 4), Z=$120; se usa todo el recurso de firmware. **[sin crédito]** El punto del eje es factible, pero el cruce genera más utilidad.
- D) (4, 2), Z=$220; es el cruce de ambas cotas. **[correcta]** Correcto (30/30): intersección exacta en (4, 2) y Z* = 220.

**Solución** · De 2x_1+x_2=10 y x_1+2x_2=8 se obtiene (4, 2). Z(4,2) = 160+60 = 220 > Z(5,0)=200 > Z(0,4)=120.

**Rúbrica (30 puntos)**

- Logro completo · 30 pts · Identifica todos los vértices, resuelve intersección (4,2) y Z*=220.
- Crédito parcial · 15 pts · Resuelve vértices de ejes pero falla la intersección.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C2-A-3

Si la ganancia del router cambia a $60 y la del switch se mantiene en $30 (Z = 60x_1 + 30x_2), ¿qué ocurre gráficamente entre (4, 2) y (5, 0)?

- A) Todo el segmento da $300; el objetivo es 30 veces la cota de placa. **[correcta]** Correcto (25/25): detectas paralelismo y segmento óptimo completo.
- B) Ambos vértices dan $300, pero solo (5, 0) puede ser óptimo por estar sobre un eje. **[crédito parcial 50%]** Crédito parcial (12/25): calculaste Z = 300 en ambos, pero toda combinación convexa entre ellos también es óptima.
- C) El segmento queda infactible porque la nueva recta de nivel no cruza la segunda frontera. **[sin crédito]** 0/25: cambiar c no altera la región factible.
- D) La arista sigue factible, pero solo (4, 2) alcanza el máximo. **[sin crédito]** Ambos extremos y todas sus combinaciones dan el mismo valor.

**Solución** · 60x_1+30x_2 = 30(2x_1+x_2), paralela a 2x_1+x_2=10. Todo el segmento entre (4,2) y (5,0) alcanza Z* = 300.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Identifica paralelismo y segmento de óptimos múltiples con Z*=300.
- Crédito parcial · 12 pts · Calcula Z=300 pero no reconoce infinitas soluciones.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C2-A-4

En min Z = 4x_1 + 5x_2 sujeto a x_1 + x_2 >= 6, x_1, x_2 >= 0, la región factible es no acotada. Justifica si Z* es finito o no acotado.

- A) Mínimo 30 en (0, 6); al ser x_2 más caro, usarlo primero minimiza el costo total. **[sin crédito]** La unidad más barata es x_1, por lo que 24 mejora a 30.
- B) Mínimo 24 en (6, 0); cubrir seis unidades con x_1 cuesta menos que hacerlo con x_2. **[correcta]** Correcto (20/20): distingues región no acotada de objetivo no acotado y hallas Z*=24.
- C) El mínimo es finito, pero sin una cota superior para x_1 no se puede calcular su valor. **[crédito parcial 50%]** Crédito parcial (10/20): aciertas que es finito, pero sí se calcula evaluando los vértices (6,0)->24 y (0,6)->30.
- D) El problema no está acotado porque la región queda abierta hacia arriba y hacia la derecha. **[sin crédito]** 0/20: región no acotada no implica óptimo no acotado.

**Solución** · Vértices: (6,0) con Z=24 y (0,6) con Z=30. Como c=(4,5)>0 y x>=0, el mínimo global finito es Z*=24 en (6,0).

**Rúbrica (20 puntos)**

- Logro completo · 20 pts · Justifica dirección de mejora vs. región y entrega Z*=24.
- Crédito parcial · 10 pts · Acierta que es finito sin evaluar vértices.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### Forma B

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Formulación lineal (habilidad previa O1) | Aplicar | formulacion | 25 |
| Evaluación de vértices y óptimo gráfico | Aplicar | numerica | 30 |
| Lectura de rectas de nivel y óptimos múltiples | Analizar | seleccion | 25 |
| Región no acotada con óptimo finito | Evaluar | seleccion | 20 |

### C2-B-1

[Acumulada O1] Una planta produce sensores A (x_1) y B (x_2) con utilidad $50 y $40. Sensor A usa 2h de calibración y 1h de empaque; sensor B usa 1h de calibración y 2h de empaque. Se dispone de 12h de calibración y 9h de empaque. Formula el PL.

- A) max Z=50x_1+40x_2; 2x_1+x_2<=9, x_1+2x_2<=12; x>=0. **[sin crédito]** Se intercambiaron las disponibilidades de calibración y empaque.
- B) max Z=50x_1+40x_2; 2x_1+x_2<=12, x_1+2x_2<=9; x>=0. **[correcta]** Correcto (25/25): formulación lineal exacta.
- C) max Z=50x_1+40x_2; 2x_1+x_2<=12, x_1+2x_2<=9; x libres. **[crédito parcial 50%]** Crédito parcial (12/25): faltó declarar x_1, x_2 >= 0.
- D) min Z=50x_1+40x_2; 2x_1+x_2>=12, x_1+2x_2>=9; x>=0. **[sin crédito]** 0/25: objetivo y restricciones incorrectos.

**Solución** · max Z = 50x_1 + 40x_2 s.a. 2x_1 + x_2 <= 12, x_1 + 2x_2 <= 9, x_1, x_2 >= 0.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Objetivo, restricciones y x >= 0 completos.
- Crédito parcial · 12 pts · Falta no negatividad o un coeficiente menor.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C2-B-2

Resuelve gráficamente el PL anterior (max Z = 50x_1 + 40x_2, 2x_1 + x_2 <= 12, x_1 + 2x_2 <= 9, x >= 0) hallando el vértice óptimo y Z*.

- A) (4, 4), Z=$360; se usarían doce horas de empaque. **[sin crédito]** 0/30: (4, 4) viola x_1 + 2x_2 <= 9 (12 > 9).
- B) (0, 4.5), Z=$180; se usan las nueve horas disponibles de empaque. **[sin crédito]** Saturar empaque por sí solo no garantiza el óptimo.
- C) (5, 2), Z=$330; se usan ambos recursos por completo. **[correcta]** Correcto (30/30): intersección en (5, 2) y Z* = 250 + 80 = 330.
- D) (6, 0), Z=$300; se usan las doce horas de calibración. **[crédito parcial 50%]** Crédito parcial (15/30): faltó evaluar la intersección (5, 2) que da $330.

**Solución** · 2x_1+x_2=12 y x_1+2x_2=9 -> (5, 2). Z(5,2) = 250+80 = 330 > 300 > 180.

**Rúbrica (30 puntos)**

- Logro completo · 30 pts · Identifica vértices, intersección (5,2) y Z*=330.
- Crédito parcial · 15 pts · Evalúa ejes pero omite vértice interior.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C2-B-3

Si la utilidad del sensor A pasa a $80 y la de B sigue en $40 (Z = 80x_1 + 40x_2), ¿qué ocurre entre (5, 2) y (6, 0)?

- A) Ambos extremos dan $480, pero el interior del segmento no puede ser óptimo porque no es un vértice. **[crédito parcial 50%]** Crédito parcial (12/25): Z=480 es correcto, pero por convexidad todo el segmento es óptimo.
- B) El objetivo crece sin límite porque al duplicar la utilidad del sensor A desaparece su máximo factible. **[sin crédito]** 0/25: la región es acotada.
- C) El tramo sigue factible, pero solo (6, 0) alcanza el máximo. **[sin crédito]** La recta objetivo coincide con la arista en el máximo, no solo con el extremo del eje.
- D) Todo el segmento da $480; el objetivo es 40 veces la cota de calibración. **[correcta]** Correcto (25/25): paralelismo exacto y segmento completo con Z*=480.

**Solución** · 80x_1+40x_2 = 40(2x_1+x_2), paralela a la restricción 2x_1+x_2=12. Z* = 480 en todo el segmento.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Identifica paralelismo y segmento de óptimos múltiples con Z*=480.
- Crédito parcial · 12 pts · Calcula Z=480 sin reconocer el segmento completo.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C2-B-4

En min Z = 3x_1 + 6x_2 sujeto a x_1 + x_2 >= 5, x_1, x_2 >= 0, la región es no acotada. Justifica si existe mínimo finito.

- A) Mínimo 15 en (5, 0); se cubren las cinco unidades con x_1, que cuesta tres por unidad. **[correcta]** Correcto (20/20): justifica y encuentra (5, 0) con Z*=15.
- B) Mínimo 30 en (0, 5); cubrir toda la cota con x_2 minimiza el costo. **[crédito parcial 50%]** Crédito parcial (10/20): Z(0,5)=30 > Z(5,0)=15; aciertas que es finito pero elegiste el vértice más caro.
- C) No existe mínimo porque las cantidades pueden crecer arbitrariamente manteniendo factibilidad. **[sin crédito]** 0/20: una región no acotada puede tener mínimo finito.
- D) Mínimo 18 en (2, 2); repartir la carga en partes iguales utiliza ambos recursos. **[sin crédito]** (2, 2) tiene costo 18, pero no cumple el mínimo total de cinco.

**Solución** · Vértices: (5,0)->15 y (0,5)->30. Mínimo global finito Z* = 15 en (5,0).

**Rúbrica (20 puntos)**

- Logro completo · 20 pts · Justifica dirección de mejora vs. región y entrega Z*=15.
- Crédito parcial · 10 pts · Acierta que es finito con error en el vértice mínimo.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

## C3 · Método Simplex · semana 7

### Forma A

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Forma estándar con holguras | Aplicar | formulacion | 25 |
| Criterios de entrada, salida y pivoteo | Aplicar | numerica | 30 |
| Lectura geométrica del vértice Simplex (habilidad previa O2) | Analizar | seleccion | 25 |
| Criterio de parada y necesidad de Fase I | Evaluar | seleccion | 20 |

### C3-A-1

Convierte a forma estándar: max Z = 4x_1 + 3x_2 sujeto a 2x_1 + x_2 <= 10, x_1 + x_2 <= 7, x_1, x_2 >= 0.

- A) 2x_1+x_2+s_1=10, x_1+x_2+s_2=7; x,s>=0. **[correcta]** Correcto (25/25): holguras no negativas correctamente incorporadas.
- B) 2x_1+x_2+s_1=10, x_1+x_2-s_2=7; x,s>=0. **[crédito parcial 50%]** Crédito parcial (12/25): s_1 está bien, pero <= 7 suma +s_2, no -s_2.
- C) 2x_1+x_2=10, x_1+x_2=7; x>=0, sin holguras. **[sin crédito]** 0/25: omitiste las variables de holgura.
- D) 2x_1+x_2+s_1=10, x_1+x_2+s_1=7; x,s>=0. **[sin crédito]** Cada recurso necesita su propia holgura; pueden sobrar cantidades diferentes.

**Solución** · 2x_1 + x_2 + s_1 = 10, x_1 + x_2 + s_2 = 7 con todas las variables >= 0.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Agrega +s_1, +s_2 >= 0 en ambas desigualdades.
- Crédito parcial · 12 pts · Error de signo en una holgura u omite s_i >= 0.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C3-A-2

Para el modelo anterior, parte de s_1=10, s_2=7, con fila Z: -4x_1 - 3x_2 = 0. Aplica la regla del costo reducido más negativo y la razón mínima. ¿Qué variable entra, cuál sale y cuál es la nueva solución básica?

- A) Entra x_2, sale s_2 por razón 7; x_2=7, s_1=3, Z=21. Quedan tres unidades del primer recurso. **[sin crédito]** Ese pivote puede ser factible, pero no usa la columna más negativa según la regla indicada.
- B) Entra x_1, sale s_1 por razón 5; x_1=5, s_2=2, Z=20. **[correcta]** Correcto (30/30): entrada, razón mínima y pivoteo exactos.
- C) Entra x_1, sale s_2 por razón 7; x_1=7, s_1=-4, Z=28. **[crédito parcial 50%]** Crédito parcial (15/30): elegiste bien x_1, pero 7 > 5 viola la primera restricción (14 > 10).
- D) Entra x_2, sale s_1 por razón 10; x_2=10, s_2=-3, Z=30. **[sin crédito]** 0/30: -4 mejora más rápido que -3 por unidad.

**Solución** · Entra x_1. Razones: s_1 -> 10/2 = 5, s_2 -> 7/1 = 7. Sale s_1. Al pivotar: x_1=5, s_2=7-5=2, Z=20.

**Rúbrica (30 puntos)**

- Logro completo · 30 pts · Identifica columna pivote, razón mínima y actualiza base/Z.
- Crédito parcial · 15 pts · Elige variable entrante correcta pero falla razón mínima.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C3-A-3

[Acumulada O2] Tras el pivoteo anterior (x_1=5, x_2=0, s_1=0, s_2=2), ¿a qué vértice de R^2 corresponde y qué significa s_2 = 2?

- A) (5, 0); es un punto interior porque la segunda restricción todavía admite cambios. **[sin crédito]** 0/25: toda solución básica factible del Simplex es un vértice.
- B) (5, 0); las dos unidades representan un exceso sobre el máximo del segundo recurso. **[sin crédito]** Una holgura positiva mide cuánto falta para alcanzar el máximo, no el exceso.
- C) (5, 0); quedan dos unidades del segundo recurso porque solo se consumieron cinco de siete. **[correcta]** Correcto (25/25): conectas la tabla Simplex con el vértice geométrico y su holgura.
- D) (5, 2); ambas restricciones quedan saturadas y las dos variables de decisión son positivas. **[crédito parcial 50%]** Crédito parcial (12/25): confundiste x_2 (no básica = 0) con s_2 = 2.

**Solución** · (x_1, x_2) = (5, 0) es el vértice donde s_1=0 (restricción 1 activa) y s_2=2 (sobran 2 unidades de la segunda).

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Asocia (x_1,x_2)=(5,0) con vértice e interpreta holgura s_2=2.
- Crédito parcial · 12 pts · Identifica el vértice pero interpreta mal s_2.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C3-A-4

¿Cuándo se detiene el Simplex declarando optimalidad y por qué una restricción x_1 + x_2 >= 4 impide iniciar en el origen?

- A) Para si Z>=0; el origen falla porque la primera fila no deja disponibilidad sobrante. **[crédito parcial 50%]** Crédito parcial (10/20): entiendes que el origen es infactible, pero la parada depende de los costos reducidos en la fila Z, no del signo de Z.
- B) Nunca termina cuando el modelo incluye una variable de exceso. **[sin crédito]** 0/20: Fase I resuelve la inicialización y luego Fase II converge.
- C) Para si se agota alguna holgura; el origen sirve con una variable de exceso igual a cuatro. **[sin crédito]** Agotar una holgura identifica una frontera, no certifica optimalidad; el exceso sería negativo.
- D) Para si ningún costo reducido mejora Z; el origen exige e_1=-4 y requiere Fase I. **[correcta]** Correcto (20/20): condición de optimalidad y justificación de Fase I exactas.

**Solución** · Optimalidad en max: todos los coeficientes de las no básicas en la fila Z son >= 0. En (0,0), 0+0-e_1=4 -> e_1=-4 < 0 (infactible), exigiendo Fase I.

**Rúbrica (20 puntos)**

- Logro completo · 20 pts · Explica costos reducidos de parada y violación e_1 < 0 en (0,0).
- Crédito parcial · 10 pts · Explica solo uno de los dos criterios.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### Forma B

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Forma estándar con holguras | Aplicar | formulacion | 25 |
| Criterios de entrada, salida y pivoteo | Aplicar | numerica | 30 |
| Lectura geométrica del vértice Simplex (habilidad previa O2) | Analizar | seleccion | 25 |
| Criterio de parada y necesidad de Fase I | Evaluar | seleccion | 20 |

### C3-B-1

Convierte a forma estándar: max Z = 5x_1 + 2x_2 sujeto a 3x_1 + x_2 <= 12, x_1 + x_2 <= 6, x_1, x_2 >= 0.

- A) 3x_1+x_2+s_1=12, x_1+x_2-s_2=6; x,s>=0. **[crédito parcial 50%]** Crédito parcial (12/25): signo incorrecto en s_2.
- B) 3x_1+x_2=12, x_1+x_2=6; x>=0, sin holguras. **[sin crédito]** 0/25: faltan variables de holgura.
- C) 3x_1+x_2+s_1=12, x_1+x_2+s_1=6; x,s>=0. **[sin crédito]** Compartir holgura obliga a que ambos recursos tengan el mismo sobrante.
- D) 3x_1+x_2+s_1=12, x_1+x_2+s_2=6; x,s>=0. **[correcta]** Correcto (25/25): forma estándar exacta.

**Solución** · 3x_1 + x_2 + s_1 = 12, x_1 + x_2 + s_2 = 6 con x_1, x_2, s_1, s_2 >= 0.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Agrega +s_1, +s_2 >= 0 en ambas desigualdades.
- Crédito parcial · 12 pts · Error de signo o falta no negatividad.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C3-B-2

Parte de s_1=12, s_2=6, con fila Z: -5x_1 - 2x_2 = 0. Aplica la regla del costo reducido más negativo y la razón mínima. ¿Qué variable entra, cuál sale y cuál es la nueva solución básica?

- A) Entra x_1, sale s_1 por razón 4; x_1=4, s_2=2, Z=20. **[correcta]** Correcto (30/30): pivoteo y valores exactos.
- B) Entra x_1, sale s_2 por razón 6; x_1=6, s_1=-6, Z=30. **[crédito parcial 50%]** Crédito parcial (15/30): x_1=6 viola 3(6)<=12.
- C) Entra x_2, sale s_2 por razón 6; x_2=6, s_1=6, Z=12. **[sin crédito]** 0/30: -5 tiene mayor mejora por unidad.
- D) Entra x_1, sale s_1 por razón 4; x_1=4, s_2=6, Z=20. Se conserva toda la segunda holgura. **[sin crédito]** La segunda holgura se recalcula como 6-4=2.

**Solución** · Entra x_1. Razones: 12/3=4 y 6/1=6 -> sale s_1. Nueva base: x_1=4, s_2=6-4=2, Z=5(4)=20.

**Rúbrica (30 puntos)**

- Logro completo · 30 pts · Identifica columna pivote, razón mínima y actualiza base/Z.
- Crédito parcial · 15 pts · Elige variable entrante correcta pero falla razón mínima.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C3-B-3

[Acumulada O2] Después del pivoteo anterior (x_1=4, x_2=0, s_1=0, s_2=2), ¿qué vértice de R^2 representa y qué indica s_2 = 2?

- A) (4, 0); quedan dos unidades de capacidad del primer recurso y ninguna del segundo. **[sin crédito]** La primera restricción queda activa; s_2 corresponde al segundo recurso.
- B) (4, 0); quedan dos unidades del segundo recurso porque solo se consumieron cuatro de seis. **[correcta]** Correcto (25/25): enlace exacto entre álgebra Simplex y geometría O2.
- C) (4, 2); la segunda holgura se interpreta como cantidad positiva de x_2 en el vértice. **[crédito parcial 50%]** Crédito parcial (12/25): x_2 vale 0, no 2.
- D) (4, 0); el plan es infactible porque la segunda restricción no se satisface con igualdad. **[sin crédito]** 0/25: s_2 = 2 >= 0 es factible.

**Solución** · El vértice es (x_1,x_2)=(4,0), sobre la frontera 3x_1+x_2=12 (s_1=0), con holgura s_2=2 en x_1+x_2<=6.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Asocia (4,0) con vértice e interpreta holgura s_2=2.
- Crédito parcial · 12 pts · Identifica el vértice pero interpreta mal s_2.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C3-B-4

Justifica cuándo termina el Simplex con óptimo certificado y por qué una igualdad 2x_1 + x_2 = 8 requiere inicialización artificial.

- A) La igualdad fija el número de pivotes y el método para en el segundo. **[sin crédito]** 0/20: el número de iteraciones depende del poliedro.
- B) Para cuando una base resulta factible; esta igualdad admite el origen si se elige x_1 como entrante. **[sin crédito]** La factibilidad es el inicio de la optimización; el origen sigue sin cumplir la igualdad.
- C) Para si ningún costo reducido mejora Z; el origen incumple 0=8 y requiere una base factible. **[correcta]** Correcto (20/20): condición de optimalidad y justificación de Fase I claras.
- D) Para cuando todas las holguras se agotan; para esta igualdad basta agregar una holgura positiva. **[crédito parcial 50%]** Crédito parcial (10/20): la igualdad no tiene base identidad natural, pero el criterio de parada son los costos reducidos, no holguras nulas.

**Solución** · Optimalidad: ningún costo reducido permite mejorar Z. Una igualdad 2x_1+x_2=8 viola (0,0) y exige variable artificial en Fase I.

**Rúbrica (20 puntos)**

- Logro completo · 20 pts · Explica costos reducidos de parada e infactibilidad del origen en =8.
- Crédito parcial · 10 pts · Explica solo uno de los dos criterios.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

## C4 · Programación entera y ramificación · semana 10

### Forma A

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Activación Big-M e implicación binaria | Aplicar | formulacion | 25 |
| Fallo del redondeo vs. óptimo entero | Aplicar | numerica | 25 |
| Árbol Branch & Bound y cota de relajación (habilidad previa O3) | Analizar | seleccion | 30 |
| Cierre de árbol sin mejorar incumbente | Evaluar | seleccion | 20 |

### C4-A-1

Una bodega i in {1,2} tiene costo fijo F_i si se abre (y_i in {0,1}) y capacidad M_i para almacenar x_i >= 0. Además, si abre bodega 2 debe abrir bodega 1. Formula activación e implicación.

- A) x_i<=M_i para i=1,2; y_1+y_2<=1. **[sin crédito]** 0/25: desacopla x_i de y_i y modela exclusión en vez de implicación.
- B) x_i>=M_i y_i para i=1,2; y_2<=y_1. **[sin crédito]** Activar requiere una cota superior; la cota inferior incluso permite flujo en una bodega cerrada.
- C) x_i<=M_i y_i para i=1,2; y_2<=y_1. **[correcta]** Correcto (25/25): acoplamiento capacidad-binaria e implicación exactos.
- D) x_i<=M_i y_i para i=1,2; y_1<=y_2. **[crédito parcial 50%]** Crédito parcial (12/25): activación correcta, pero y_1 <= y_2 invierte la implicación.

**Solución** · Activación: x_i <= M_i y_i. Implicación (y_2=1 -> y_1=1): y_2 <= y_1.

**Verificación manual** · Activación e implicación con capacidades simbólicas M_i.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Escribe x_i <= M_i y_i y y_2 <= y_1.
- Crédito parcial · 12 pts · Acierta activación pero invierte implicación.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C4-A-2

En max Z = 5x_1 + 4x_2 sujeto a 2x_1 + 3x_2 <= 9, 3x_1 + 2x_2 <= 10 y x_1, x_2 enteros no negativos, la relajación da (2.4, 1.4) y Z=17.6. Compara (2,2), (3,0) y (2,1).

- A) (2,2) respeta ambas cotas, lleva 10 unidades y da 18. **[crédito parcial 50%]** Crédito parcial (12/25): evaluaste Z=18, pero olvidaste verificar 2x_1 + 3x_2 <= 9.
- B) El mejor valor entero es 18, obtenido al redondear 17.6 de la relajación. **[sin crédito]** 0/25: el redondeo no garantiza factibilidad.
- C) (2,2) viola una cota; (2,1) da 14 y (3,0) viola la segunda capacidad. **[sin crédito]** (3,0) consume nueve unidades de la segunda cota de diez, así que es factible.
- D) (2,2) viola una cota; (3,0) da 15 y (2,1) da 14. **[correcta]** Correcto (25/25): verifica factibilidad de candidatos enteros y halla Z*=15.

**Solución** · (2,2): 2(2)+3(2)=10>9 (infactible). (3,0): 9<=10 y 6<=9 -> Z=15. (2,1): 8<=10 y 7<=9 -> Z=14. Z*=15.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Verifica restricciones en los puntos enteros y selecciona Z*=15.
- Crédito parcial · 12 pts · Calcula Z sin verificar factibilidad en todas las restricciones.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C4-A-3

[Acumulada O3->O5] En Branch & Bound de maximización (resuelto por Simplex en cada nodo), Z_inc = 39 en (3,3). El nodo N4 da relajación x = (4.5, 1) con Z_RL = 41.2, y sus hijos dan N5: infactible, N6: entero (5,0) con Z=40. ¿Qué ocurre con Z_inc y la poda?

- A) Se abre N4; N5 se poda por infactibilidad y N6 mejora la incumbente de 39 a 40. **[correcta]** Correcto (30/30): aplica correctamente ramificación, poda por infactibilidad y actualización de incumbente.
- B) Se poda N4 por su coordenada fraccionaria y se mantiene 39 como óptimo. **[crédito parcial 50%]** Crédito parcial (15/30): recuerdas Z_inc=39, pero un nodo fraccionario con cota > Z_inc se ramifica, no se poda.
- C) Se usa la infactibilidad de N5 para actualizar la incumbente y declarar el problema con valor infinito. **[sin crédito]** 0/30: un nodo infactible se poda y no produce incumbente.
- D) Se poda N5 y se mantiene 39 porque el entero de N6 no alcanza la cota 41.2 del padre. **[sin crédito]** Para actualizar se compara 40 con 39, no con la cota relajada del padre.

**Solución** · Como 41.2 > 39, N4 se ramifica (x_1<=4 y x_1>=5). N5 es infactible (poda). N6 es entero con Z=40 > 39, actualizando Z_inc=40.

**Rúbrica (30 puntos)**

- Logro completo · 30 pts · Justifica ramificar N4, podar N5 y actualizar Z_inc=40 en N6.
- Crédito parcial · 15 pts · Reconoce poda de N5 pero falla en N4 o Z_inc.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C4-A-4

En minimización entera con Z_inc = 18, solo queda el nodo activo N7 cuya relajación lineal entrega cota Z_RL = 18.4. Justifica por qué puede cerrarse el algoritmo con Z* = 18.

- A) N7 se poda por integralidad redondeando la relajación a 18 y adoptando ese valor como nuevo plan. **[sin crédito]** Redondear un objetivo no produce un plan; se poda porque la cota descarta mejoras.
- B) 18.4 es cota inferior de N7; incluso el mejor descendiente posible no podría mejorar 18. **[correcta]** Correcto (20/20): justificación rigurosa de cota inferior en minimización.
- C) N7 se poda porque un valor fraccionario en la relajación impide que sus hijos tengan soluciones enteras. **[crédito parcial 50%]** Crédito parcial (10/20): aciertas la poda, pero el motivo es 18.4 >= Z_inc (cota), no que sea fraccionario.
- D) Se ramifica N7 hasta hallar un entero, aunque la cota sea mayor que 18. **[sin crédito]** 0/20: ramificar N7 jamás bajará de 18.4.

**Solución** · La relajación lineal en minimización acota por debajo cualquier solución entera del subárbol: 18.4 >= 18 cierra la rama por cota.

**Rúbrica (20 puntos)**

- Logro completo · 20 pts · Explica que Z_RL es cota inferior >= Z_inc en minimización.
- Crédito parcial · 10 pts · Concluye poda sin mencionar cota inferior.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### Forma B

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Activación Big-M e implicación binaria | Aplicar | formulacion | 25 |
| Fallo del redondeo vs. óptimo entero | Aplicar | numerica | 25 |
| Árbol Branch & Bound y cota de relajación (habilidad previa O3) | Analizar | seleccion | 30 |
| Cierre de árbol sin mejorar incumbente | Evaluar | seleccion | 20 |

### C4-B-1

Un servidor j in {1,2} tiene capacidad K_j si se enciende (y_j in {0,1}) para procesar x_j >= 0 peticiones. Por respaldo, encender servidor 1 obliga a encender servidor 2. Formula activación e implicación.

- A) x_j>=K_j y_j para j=1,2; y_1<=y_2. **[sin crédito]** La implicación sirve, pero la desigualdad de capacidad no apaga el flujo cuando y_j=0.
- B) x_j<=K_j y_j para j=1,2; y_1<=y_2. **[correcta]** Correcto (25/25): activación e implicación y_1 -> y_2 exactas.
- C) x_j<=K_j y_j para j=1,2; y_2<=y_1. **[crédito parcial 50%]** Crédito parcial (12/25): activación bien, implicación invertida.
- D) x_j<=K_j para j=1,2; y_1+y_2=1. **[sin crédito]** 0/25: falta acoplamiento y modela exclusión.

**Solución** · x_j <= K_j y_j y y_1 <= y_2.

**Verificación manual** · Activación e implicación con capacidades simbólicas K_j.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Escribe x_j <= K_j y_j y y_1 <= y_2.
- Crédito parcial · 12 pts · Acierta activación pero invierte implicación.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C4-B-2

En max Z = 6x_1 + 5x_2 s.a. 2x_1 + 2x_2 <= 7, 3x_1 + x_2 <= 8, x_1, x_2 in Z_+, el óptimo continuo es (2.25, 1.25) con Z=19.75. Evalúa (2,2), (2,1) y (1,2).

- A) El mejor valor entero es 20, obtenido al redondear 19.75 de la relajación. **[sin crédito]** 0/25: 19.75 es cota superior continua, inalcanzable en enteros.
- B) (2,2) viola una cota; (1,2) da 16 y (2,1) viola la segunda capacidad. **[sin crédito]** La segunda capacidad permite hasta ocho y (2,1) consume siete.
- C) (2,2) viola una cota; (2,1) da 17 y (1,2) da 16. **[correcta]** Correcto (25/25): descarta (2,2) por infactibilidad y halla Z*=17.
- D) (2,2) respeta ambas cotas, lleva ocho unidades y da 22. **[crédito parcial 50%]** Crédito parcial (12/25): Z=22 bien evaluado, pero 2(2)+2(2)=8 > 7.

**Solución** · (2,2): 8>7 (infactible). (2,1): 6<=7, 7<=8 -> Z=17. (1,2): 6<=7, 5<=8 -> Z=16. Z*=17.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Verifica restricciones en puntos enteros y halla Z*=17.
- Crédito parcial · 12 pts · Calcula Z sin verificar factibilidad.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C4-B-3

[Acumulada O3->O5] En maximización con Z_inc = 28, el nodo N3 (Simplex relajado) da x=(3.5, 2) con Z_RL = 31. Al ramificar, N4 es entero con Z=30 y N5 tiene Z_RL = 27.5. ¿Qué ocurre?

- A) N4 sube la incumbente a 30; N5 sigue abierto hasta encontrar una solución entera. **[crédito parcial 50%]** Crédito parcial (15/30): actualizaste Z_inc=30, pero N5 con cota 27.5 <= 30 se poda por cota.
- B) N3 se poda al tener una coordenada fraccionaria y se conserva el valor de 28 como óptimo. **[sin crédito]** 0/30: 31 > 28 exige ramificar.
- C) Se poda N5, pero se conserva 28 porque N4 no alcanza la cota 31. **[sin crédito]** El 31 es cota del padre; el plan entero de valor 30 sí mejora la incumbente de 28.
- D) N4 sube la incumbente a 30; N5 se poda porque su cota 27.5 ya no puede mejorarla. **[correcta]** Correcto (30/30): actualización de incumbente y poda por cota exactas.

**Solución** · N3 (31>28) ramifica. N4 entero actualiza Z_inc=30. N5 tiene cota 27.5 <= 30 y se poda por cota.

**Rúbrica (30 puntos)**

- Logro completo · 30 pts · Actualiza Z_inc=30 en N4 y poda N5 por cota 27.5<=30.
- Crédito parcial · 15 pts · Actualiza Z_inc pero no poda N5.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C4-B-4

En maximización entera, Z_inc = 50 y el único nodo pendiente N8 tiene cota relajada Z_RL = 49.8. Justifica la terminación del algoritmo.

- A) 49.8 es cota superior de N8; ningún descendiente puede superar el 50 de la incumbente. **[correcta]** Correcto (20/20): argumento exacto de cota superior.
- B) N8 se poda solo porque una cota decimal demuestra que ningún descendiente satisface integralidad. **[crédito parcial 50%]** Crédito parcial (10/20): la razón es que 49.8 <= Z_inc, no ser decimal.
- C) Se ramifica N8 hasta llegar a 50, pese a la cota de 49.8. **[sin crédito]** 0/20: las cotas solo empeoran o se mantienen al ramificar.
- D) N8 reemplaza la incumbente por 49.8 porque es el último nodo abierto y su relajación es factible. **[sin crédito]** Una solución relajada no reemplaza un entero válido, y su cota ni siquiera lo mejora.

**Solución** · Cota superior 49.8 < Z_inc = 50 -> imposible mejorar 50; poda por cota y termina.

**Rúbrica (20 puntos)**

- Logro completo · 20 pts · Explica que Z_RL es cota superior <= Z_inc en maximización.
- Crédito parcial · 10 pts · Concluye poda sin mencionar cota superior.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

## C5 · Programación con restricciones y transporte · semana 11

### Forma A

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Propagación CP sobre dominios discretos | Aplicar | seleccion | 25 |
| Transporte desbalanceado con ruta prohibida | Aplicar | formulacion | 25 |
| Costo óptimo de transporte y holgura | Analizar | numerica | 25 |
| Cotas y variables enteras en decisiones logísticas (habilidad previa O4/O5) | Evaluar | seleccion | 25 |

### C5-A-1

Tres tareas tienen dominios D(t_1)=D(t_2)=D(t_3)={1,2,3}. Se impone AllDifferent(t_1,t_2,t_3), t_1=2, t_3>t_2 y t_2!=3. ¿Qué valores quedan tras propagar?

- A) t_1=2; al quitar 2 y 3 del dominio de t_2 queda 1; la tercera tarea queda en 3. **[correcta]** Correcto (25/25): propagación en cascada sin retroceso -> (2, 1, 3).
- B) t_1=2 y ambos dominios restantes son {1,3}; la propagación termina al retirar el 2. **[crédito parcial 50%]** Crédito parcial (12/25): propagaste AllDifferent tras t_1=2, pero faltó aplicar t_2 != 3 y luego t_3 > t_2.
- C) La instancia es infactible porque t_2 y t_3 comparten el dominio después de fijar t_1. **[sin crédito]** 0/25: (2, 1, 3) satisface todas las restricciones.
- D) t_1=2, t_2=3, t_3=1; basta reservar valores distintos para las tres tareas. **[sin crédito]** Esa asignación viola tanto t_2!=3 como t_3>t_2.

**Solución** · t_1=2 -> D(t_2)={1,3}, D(t_3)={1,3}. t_2!=3 -> t_2=1. AllDifferent/t_3>t_2 -> t_3=3.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Propaga singleton, exclusión y desigualdad llegando a (2,1,3).
- Crédito parcial · 12 pts · Propaga parcialmente AllDifferent sin completar cascada.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C5-A-2

Plantas P1 (S_1=60), P2 (S_2=50) abastecen clientes C1 (D_1=45), C2 (D_2=45). La ruta P1->C2 está prohibida y el arco P2->C1 tiene capacidad máxima 20. Formula las restricciones de oferta, demanda y arco.

- A) Oferta <= S_i; demanda = D_j; x_{12}=0; 20<=x_{21}<=50. Todos los envíos son no negativos. **[sin crédito]** Se convirtió un máximo de tráfico del arco en una obligación mínima.
- B) Oferta <= S_i; demanda = D_j; x_{12}=0; 0<=x_{21}<=20. **[correcta]** Correcto (25/25): <= para oferta excedente, = para demanda, 0 en ruta prohibida y cota 20.
- C) Oferta = S_i; demanda = D_j; x_{12}=0; 0<=x_{21}<=20. **[crédito parcial 50%]** Crédito parcial (12/25): arco prohibido y capacidad bien, pero Oferta = 110 != Demanda = 90 vuelve infactible el modelo.
- D) Oferta <= S_i; demanda <= D_j; x_{12}>=0; 0<=x_{21}<=20. **[sin crédito]** 0/25: Demanda <= permitiría enviar 0 y no prohíbe x_{12}.

**Solución** · x_{11}+x_{12}<=60, x_{21}+x_{22}<=50; x_{11}+x_{21}=45, x_{12}+x_{22}=45; x_{12}=0, 0<=x_{21}<=20.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Usa <= en oferta excedente, = en demanda, x_{12}=0 y x_{21}<=20.
- Crédito parcial · 12 pts · Acierta cotas de arco pero deja oferta con =.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C5-A-3

En el problema anterior con costos c_{11}=3, c_{21}=4, c_{22}=5, el óptimo envía x_{11}=45, x_{21}=0, x_{22}=45. ¿Cuál es el costo total y cuánta oferta queda sin usar en cada planta?

- A) $405; sobran 15 unidades en P1 y 5 en P2. **[sin crédito]** 0/25: revisa c_{11}=3 y c_{22}=5.
- B) $360; sobran 5 unidades en P1 y 15 en P2. **[sin crédito]** Los sobrantes se obtienen restando el despacho a la oferta de cada planta.
- C) $360; sobran 15 unidades en P1 y 5 en P2. **[correcta]** Correcto (25/25): costo y holguras de oferta exactos.
- D) $360; no sobra oferta ni en P1 ni en P2. **[crédito parcial 50%]** Crédito parcial (12/25): costo $360 correcto, pero 110 - 90 = 20 unidades quedan en plantas.

**Solución** · Z* = 45(3) + 45(5) = 135 + 225 = $360. Holguras: P1 = 60-45 = 15, P2 = 50-45 = 5.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Calcula $360 e identifica holguras 15 en P1 y 5 en P2.
- Crédito parcial · 12 pts · Calcula $360 sin interpretar holguras.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C5-A-4

[Acumulada O4/O5] Si usar la ruta P2->C2 exige contratar un camión dedicado (y_{22} in {0,1} con costo fijo $100 y x_{22} <= 50 y_{22}), justifica por qué cambia de PL a MILP y cómo se acota en Branch & Bound.

- A) PL porque el flujo x_{22} sigue siendo continuo; basta calcular el costo fijo después de resolver. **[crédito parcial 50%]** Crédito parcial (12/25): x_{22} es continuo, pero basta una variable binaria y_{22} para convertirlo en MILP.
- B) MILP por y_{22}; la relajación da una cota superior para minimizar. **[sin crédito]** 0/25: en minimización la relajación entrega cota inferior.
- C) MILP por y_{22}; la solución relajada se acepta si redondear y_{22} mantiene el valor del objetivo. **[sin crédito]** El redondeo no certifica todas las restricciones ni convierte la cota en solución válida.
- D) MILP por y_{22} binaria; admitir valores en [0,1] produce una cota inferior para podar. **[correcta]** Correcto (25/25): conectas activación binaria (O4) con cota inferior de minimización (O5).

**Solución** · La binaria y_{22} convierte el transporte en MILP (carga fija). Su relajación lineal aporta la cota inferior usada para podar ramas en B&B.

**Verificación manual** · Justificación del método ante una carga fija; no se solicita un valor óptimo.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Justifica paso a MILP por y_{22} y rol de cota inferior en minimización.
- Crédito parcial · 12 pts · Reconoce MILP pero invierte el sentido de la cota.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### Forma B

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Propagación CP sobre dominios discretos | Aplicar | seleccion | 25 |
| Transporte desbalanceado con ruta prohibida | Aplicar | formulacion | 25 |
| Costo óptimo de transporte y holgura | Analizar | numerica | 25 |
| Cotas y variables enteras en decisiones logísticas (habilidad previa O4/O5) | Evaluar | seleccion | 25 |

### C5-B-1

Tres turnos s_1, s_2, s_3 tienen dominios {1,2,3} con AllDifferent(s_1,s_2,s_3). Se fija s_2 = 1, s_1 != 3 y s_3 > s_1. ¿Qué asignación única resulta tras propagar?

- A) s_2=1 y los dominios restantes son {2,3}; la propagación termina al retirar el 1. **[crédito parcial 50%]** Crédito parcial (12/25): faltó aplicar s_1 != 3.
- B) La instancia es infactible porque dos variables comparten el dominio {2,3} tras la primera reducción. **[sin crédito]** 0/25: (2, 1, 3) es factible.
- C) s_1=3, s_2=1, s_3=2; basta reservar un turno distinto para cada variable. **[sin crédito]** El turno de s_1 está prohibido y la precedencia queda invertida.
- D) s_2=1; al quitar 1 y 3 del dominio de s_1 queda 2; el tercer turno queda en 3. **[correcta]** Correcto (25/25): (s_1, s_2, s_3) = (2, 1, 3).

**Solución** · s_2=1 -> {2,3}; s_1!=3 -> s_1=2; s_3=3.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Propaga singleton, exclusión y desigualdad llegando a (2,1,3).
- Crédito parcial · 12 pts · Propaga parcialmente sin aplicar s_1!=3.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C5-B-2

Bodegas B1 (S_1=70), B2 (S_2=40) abastecen tiendas T1 (D_1=50), T2 (D_2=40). La ruta B2->T1 está prohibida y el arco B1->T2 tiene capacidad máxima 25. Formula las restricciones.

- A) Oferta <= S_i; demanda = D_j; x_{21}=0; 0<=x_{12}<=25. **[correcta]** Correcto (25/25): modelo desbalanceado con ruta cerrada y capacidad exactos.
- B) Oferta = S_i; demanda = D_j; x_{21}=0; 0<=x_{12}<=25. **[crédito parcial 50%]** Crédito parcial (12/25): ofertas con = son infactibles (110 != 90).
- C) Oferta <= S_i; demanda <= D_j; x_{21}>=0; 0<=x_{12}<=25. **[sin crédito]** 0/25: viola cobertura y prohibición.
- D) Oferta <= S_i; demanda = D_j; x_{21}=0; 25<=x_{12}<=70. Todos los envíos son no negativos. **[sin crédito]** El arco admite hasta veinticinco unidades, pero no exige despachar esa cantidad.

**Solución** · x_{11}+x_{12}<=70, x_{21}+x_{22}<=40; x_{11}+x_{21}=50, x_{12}+x_{22}=40; x_{21}=0, 0<=x_{12}<=25.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Usa <= en oferta excedente, = en demanda, x_{21}=0 y x_{12}<=25.
- Crédito parcial · 12 pts · Acierta cotas pero deja oferta con =.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C5-B-3

Con c_{11}=4, c_{12}=6, c_{22}=3, el envío óptimo es x_{11}=50, x_{12}=0, x_{22}=40. Calcula el costo total y la oferta sobrante.

- A) $320; sobra toda la diferencia de 20 unidades en B2. **[sin crédito]** B2 despacha sus 40 unidades; el sobrante corresponde a B1.
- B) $320; sobran 20 unidades en B1 y ninguna en B2. **[correcta]** Correcto (25/25): costo y holguras exactos.
- C) $320; no sobra oferta en ninguna de las dos bodegas. **[crédito parcial 50%]** Crédito parcial (12/25): faltó reportar la holgura de 20 en B1.
- D) $440; sobran 20 unidades en B1 y ninguna en B2. **[sin crédito]** 0/25: verifica 50(4)+40(3).

**Solución** · Z* = 50(4)+40(3) = $320. Sobrante B1 = 70-50 = 20, B2 = 40-40 = 0.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Calcula $320 e identifica holgura 20 en B1 y 0 en B2.
- Crédito parcial · 12 pts · Calcula $320 sin holguras.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C5-B-4

[Acumulada O4/O5] Si habilitar B1->T1 cuesta $150 fijos mediante y_{11} in {0,1} y x_{11} <= 70 y_{11}, justifica el cambio de modelo y cómo opera la relajación en Branch & Bound.

- A) MILP por y_{11}; la relajación da una cota superior para minimizar. **[sin crédito]** 0/25: en minimización es cota inferior.
- B) MILP por y_{11}; la relajación fija esa variable a uno en todas las ramas, aunque el arco no se use. **[sin crédito]** Relajar permite valores en [0,1]; fijar a uno elimina planes legítimos.
- C) MILP por y_{11} binaria; admitir valores en [0,1] produce una cota inferior de costo. **[correcta]** Correcto (25/25): justificación precisa de MILP y cota inferior.
- D) PL porque x_{11} es real; la activación solo corrige el costo al finalizar el cálculo. **[crédito parcial 50%]** Crédito parcial (12/25): y_{11} binaria obliga a MILP.

**Solución** · La binaria y_{11} exige MILP; su relajación continua entrega cota inferior para podar en B&B.

**Verificación manual** · Justificación del método ante una carga fija; no se solicita un valor óptimo.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Justifica MILP por y_{11} y cota inferior en minimización.
- Crédito parcial · 12 pts · Reconoce MILP pero invierte sentido de cota.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

## C6 · Transbordo y asignación · semana 13

### Forma A

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Conservación de flujo en transbordo | Aplicar | formulacion | 25 |
| Óptimo global vs. heurística miope en asignación | Aplicar | numerica | 30 |
| Conveniencia del hub en transbordo | Analizar | seleccion | 25 |
| Asignación como caso especial de transporte (habilidad previa O7) | Evaluar | seleccion | 20 |

### C6-A-1

Un nodo intermedio H recibe flujo de O1 y O2 (x_{O1,H}, x_{O2,H}) y despacha hacia D1 y D2 (x_{H,D1}, x_{H,D2}) sin oferta ni demanda propia. Escribe su ecuación de balance.

- A) x_{O1,H}+x_{O2,H}+x_{H,D1}+x_{H,D2}=0. **[sin crédito]** 0/25: sumar todo con + fuerza cero flujo.
- B) x_{O1,H}-x_{O2,H}=x_{H,D1}-x_{H,D2}. Se cancelan entre sí las dos entradas. **[sin crédito]** Los flujos de un mismo sentido se suman, no se cancelan entre sí.
- C) (x_{O1,H}+x_{O2,H})-(x_{H,D1}+x_{H,D2})=0. **[correcta]** Correcto (25/25): flujo entrante menos saliente igual a 0.
- D) (x_{O1,H}+x_{O2,H})-(x_{H,D1}+x_{H,D2})<=0. **[crédito parcial 50%]** Crédito parcial (12/25): <= 0 permitiría crear flujo de la nada en H; debe ser igualdad = 0.

**Solución** · x_{O1,H} + x_{O2,H} - x_{H,D1} - x_{H,D2} = 0.

**Verificación manual** · Ecuación simbólica de conservación sin flujos ni capacidades.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Igualdad entrante - saliente = 0.
- Crédito parcial · 12 pts · Usa desigualdad en vez de igualdad.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C6-A-2

Los tiempos para las tareas A, B y C son (6, 10, 14) para Téc1, (8, 15, 11) para Téc2 y (12, 9, 13) para Téc3. ¿Qué ocurre al elegir el mínimo por fila y cuál es la asignación 1 a 1 óptima?

- A) El mínimo por fila repite A; 1→A, 2→A, 3→B suman 23 y son admisibles. **[crédito parcial 50%]** Crédito parcial (15/30): elegiste los mínimos por fila pero asignaste A dos veces (viola 1 a 1).
- B) El mínimo por fila repite A; 1→B, 2→A, 3→C suman 31 y minimizan el tiempo. **[sin crédito]** 0/30: existe una permutación de costo 26.
- C) El mínimo por fila repite A; 1→A, 2→B, 3→C suman 34 y minimizan el tiempo. **[sin crédito]** Ese plan es factible, pero el intercambio de las tareas de los técnicos 2 y 3 ahorra ocho.
- D) Elegir mínimos por fila asigna A dos veces; el óptimo 1→A, 2→C, 3→B cuesta 26. **[correcta]** Correcto (30/30): detecta el conflicto de la heurística miope y encuentra el óptimo global 26.

**Solución** · Permutaciones válidas: (A,C,B)=6+11+9=26 (óptimo), (B,A,C)=10+8+13=31, (A,B,C)=6+15+13=34.

**Rúbrica (30 puntos)**

- Logro completo · 30 pts · Detecta conflicto miope y halla asignación óptima global = 26.
- Crédito parcial · 15 pts · Identifica mínimos por fila sin resolver conflicto 1 a 1.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C6-A-3

Enviar 50 TB directo O->D cuesta $12/TB (cap 30 TB). Vía hub H cuesta $5 + $4 = $9/TB (cap 60 TB). ¿Por qué conviene el hub H y cuál es el ahorro frente a usar el enlace directo al máximo?

- A) Todo por H cuesta $450, frente a $540; ahorro $90. **[correcta]** Correcto (25/25): compara costos por ruta y cuantifica el ahorro de $90.
- B) Usar 30 TB directos y 20 por H es óptimo y cuesta $540. **[crédito parcial 50%]** Crédito parcial (12/25): calculaste $540, pero H tiene capacidad 60 >= 50 y es más barato.
- C) Enviar 50 TB es infactible porque el enlace directo tiene capacidad de solo 30 TB. **[sin crédito]** 0/25: H soporta hasta 60 TB.
- D) Todo por H cuesta $450, frente a $600 usando el directo al máximo; ahorro $150. **[sin crédito]** $600 supone 50 TB directos; la alternativa factible satura con 30 y envía 20 por el hub.

**Solución** · 50 TB por H: 50*9 = $450. Con 30 directo + 20 por H: 30(12)+20(9) = $540. Ahorro: $90.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Justifica costo $9<$12, capacidad 60>=50 y ahorro $90.
- Crédito parcial · 12 pts · Elige H pero no cuantifica el ahorro.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C6-A-4

[Acumulada O7] Justifica en qué se convierte un modelo de transporte cuando hay m=n=4, S_i=1, D_j=1 y se agregan variables binarias x_{ij} in {0,1} (o qué pasa si m=5 técnicos y n=3 tareas).

- A) Asignación 1 a 1; con 5 técnicos y 3 tareas, filas =1 y columnas <=1 para dejar técnicos libres. **[sin crédito]** Filas =1 exige asignar a todos los técnicos; la desigualdad debe aplicarse a sus filas.
- B) Asignación 1 a 1; con 5 técnicos y 3 tareas, filas <=1 y columnas =1; dos técnicos quedan libres. **[correcta]** Correcto (20/20): conecta transporte (O7) con asignación cuadrada y rectangular (O9).
- C) Asignación 1 a 1; con 5 técnicos y 3 tareas, tanto filas como columnas siguen obligadas a sumar uno. **[crédito parcial 50%]** Crédito parcial (10/20): aciertas la relación con S_i=D_j=1, pero con m=5 > n=3 las igualdades serían infactibles.
- D) Transporte sin relación con asignación: capacidad y demanda unitarias no limitan el número de tareas por técnico. **[sin crédito]** 0/20: asignación es caso particular de transporte.

**Solución** · Asignación = transporte con oferta 1 y demanda 1. Si hay más técnicos que tareas (5>3), los técnicos usan <= 1.

**Verificación manual** · Relación estructural transporte-asignación, sin matriz de costos o compatibilidad.

**Rúbrica (20 puntos)**

- Logro completo · 20 pts · Explica S_i=D_j=1 y ajuste <= 1 en asignación rectangular.
- Crédito parcial · 10 pts · Explica el caso cuadrado pero falla el rectangular.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### Forma B

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Conservación de flujo en transbordo | Aplicar | formulacion | 25 |
| Óptimo global vs. heurística miope en asignación | Aplicar | numerica | 30 |
| Conveniencia del hub en transbordo | Analizar | seleccion | 25 |
| Asignación como caso especial de transporte (habilidad previa O7) | Evaluar | seleccion | 20 |

### C6-B-1

Un router R recibe tráfico de N1 y N2 (x_{N1,R}, x_{N2,R}) y lo reenvía a S1 y S2 (x_{R,S1}, x_{R,S2}) sin tráfico local. Escribe la ecuación de conservación.

- A) x_{N1,R}-x_{N2,R}=x_{R,S1}-x_{R,S2}. **[sin crédito]** Restar dos entradas o dos salidas no mide el flujo total del router.
- B) (x_{N1,R}+x_{N2,R})-(x_{R,S1}+x_{R,S2})=0. **[correcta]** Correcto (25/25): balance exacto en R.
- C) (x_{N1,R}+x_{N2,R})-(x_{R,S1}+x_{R,S2})>=0. **[crédito parcial 50%]** Crédito parcial (12/25): un router puro no retiene tráfico; debe ser = 0.
- D) x_{N1,R}+x_{R,S1}=0; se emparejan los arcos de N1 y S1. **[sin crédito]** 0/25: mezcla flujos sin conservar.

**Solución** · x_{N1,R} + x_{N2,R} - x_{R,S1} - x_{R,S2} = 0.

**Verificación manual** · Ecuación simbólica de conservación sin flujos ni capacidades.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Igualdad entrante - saliente = 0.
- Crédito parcial · 12 pts · Usa desigualdad en vez de igualdad.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C6-B-2

Matriz de costos 3x3: P1=(5, 9, 12), P2=(7, 14, 10), P3=(11, 8, 12). Halla el mínimo global de asignación 1 a 1.

- A) P1→B, P2→A, P3→C; el costo mínimo suma $28. **[sin crédito]** 0/30: existe permutación de $23.
- B) P1→C, P2→A, P3→B; el costo mínimo suma $27. Se cubren las tres columnas sin repetir. **[sin crédito]** Es una asignación factible, sin embargo el costo de $23 es menor.
- C) P1→A, P2→C, P3→B; el costo total es $23. **[correcta]** Correcto (30/30): óptimo global $23.
- D) P1→A, P2→A, P3→B; el costo mínimo suma $20. **[crédito parcial 50%]** Crédito parcial (15/30): asignaste A dos veces violando 1 a 1.

**Solución** · Permutación óptima: P1->A (5) + P2->C (10) + P3->B (8) = $23.

**Rúbrica (30 puntos)**

- Logro completo · 30 pts · Evita colisión miope y halla óptimo global = $23.
- Crédito parcial · 15 pts · Elige mínimos por fila con colisión.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C6-B-3

Enviar 40 Gbps directo cuesta $14/Gbps (cap 20). Por el hub H cuesta $6 + $5 = $11/Gbps (cap 50). ¿Por qué usar H y cuánto ahorra frente a saturar el directo?

- A) La opción óptima envía 20 Gbps directos y 20 por H, a un costo de $500. **[crédito parcial 50%]** Crédito parcial (12/25): el directo es más caro, no conviene usarlo.
- B) Enviar 40 Gbps es infactible porque la capacidad directa es de 20 Gbps. **[sin crédito]** 0/25: H tiene capacidad 50 >= 40.
- C) Todo por H cuesta $440 frente a $560 usando el directo al máximo; ahorro $120. **[sin crédito]** $560 supone que los 40 Gbps van directos, pero el arco solo admite 20.
- D) Enviar los 40 Gbps por H cuesta $440, frente a $500 con el directo saturado; se ahorran $60. **[correcta]** Correcto (25/25): compara costos y calcula ahorro $60.

**Solución** · 40*11 = $440 vs. 20(14)+20(11) = $500. Ahorro: $60.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Justifica $11<$14, cap 50>=40 y ahorro $60.
- Crédito parcial · 12 pts · Elige H pero no calcula ahorro.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C6-B-4

[Acumulada O7] Justifica cómo se relaciona la asignación 1 a 1 con el modelo de transporte (O7) y qué restricción cambia si 3 personas postulan a 4 tareas opcionales (máximo 1 tarea por persona).

- A) Transporte unitario; en el caso rectangular filas y columnas permiten a lo más una asignación. **[correcta]** Correcto (20/20): relación exacta y ajuste rectangular correcto.
- B) Transporte unitario; en el caso rectangular todas las filas y columnas deben sumar exactamente uno. **[crédito parcial 50%]** Crédito parcial (10/20): con 3 personas y 4 tareas, tareas = 1 sería infactible.
- C) Modelo sin red: al ser opcionales las tareas desaparecen los arcos entre personas y tareas. **[sin crédito]** 0/20: es una red bipartita.
- D) Transporte unitario; filas <=1 y columnas =1 porque todas las tareas opcionales requieren cobertura. **[sin crédito]** Una igualdad de columna contradice la opcionalidad y exige cuatro asignaciones con tres personas.

**Solución** · Es transporte bipartito con ofertas y demandas unitarias. Con más tareas que personas, las tareas llevan <= 1.

**Verificación manual** · Relación estructural transporte-asignación, sin matriz de costos o compatibilidad.

**Rúbrica (20 puntos)**

- Logro completo · 20 pts · Explica S_i=D_j=1 y ajuste <= 1 en tareas sobrantes.
- Crédito parcial · 10 pts · Explica el caso cuadrado pero falla el rectangular.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

## C7 · Vendedor viajero e integración · semana 17

### Forma A

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Eliminación de subciclos DFJ en TSP | Aplicar | formulacion | 25 |
| Sensibilidad a demanda/capacidad y verificación (habilidad previa O11) | Aplicar | numerica | 25 |
| Ruta válida vs. demostración de optimalidad en TSP | Analizar | seleccion | 25 |
| Defensa técnica en 4 pilares | Evaluar | seleccion | 25 |

### C7-A-1

En un TSP de 5 nodos, la solución con solo restricciones de grado produce los subciclos (1->2->1) y (3->4->5->3). Escribe la restricción DFJ para eliminar el subciclo S={1,2}.

- A) x_{12}+x_{21}<=1; se permite a lo más un arco interno. **[correcta]** Correcto (25/25): corta el subciclo de tamaño 2 imponiendo <= 1 arco interno.
- B) x_{12}+x_{21}<=2; se permite a lo más un arco interno por ciudad. **[crédito parcial 50%]** Crédito parcial (12/25): <= |S| sigue permitiendo ambos arcos del subciclo; debe ser <= |S| - 1 = 1.
- C) x_{12}=0 y x_{21}=0; se prohíbe cualquier conexión directa entre las dos ciudades. **[sin crédito]** 0/25: prohibir ambos arcos podría eliminar el óptimo global si 1->2 forma parte del tour.
- D) x_{12}+x_{21}=1; se obliga a incluir un arco entre las dos ciudades en todo recorrido. **[sin crédito]** El corte DFJ limita el máximo; un tour válido también podría incluir cero arcos internos.

**Solución** · DFJ para S={1,2}: x_{12} + x_{21} <= |S|-1 = 1.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Formula x_{12} + x_{21} <= 1.
- Crédito parcial · 12 pts · Usa <= 2 o prohíbe un arco individual.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C7-A-2

[Acumulada O11/O12] Dos generadores: G1 ($20/kW, cap=30), G2 ($35/kW, cap=30). Si la demanda sube de D=25 a D=40 kW, calcula el nuevo óptimo PL, el costo adicional y verifica factibilidad.

- A) G1=10 y G2=30; $1250 (+$750); ambos respetan 30 kW. **[sin crédito]** Es factible pero usa el generador más caro antes de agotar el barato.
- B) G1=30 y G2=10; $950 (+$450); ambos respetan 30 kW. **[correcta]** Correcto (25/25): cálculo exacto, delta de costo y verificación independiente.
- C) G1=40 y G2=0; $800 (+$300); G1 cubre las 40 unidades. **[crédito parcial 50%]** Crédito parcial (12/25): calculaste bien $20/kW, pero G1 satura en 30 kW (violaste capacidad).
- D) Es infactible porque 40 kW exceden el tope de 30 de un generador. **[sin crédito]** 0/25: capacidad conjunta = 60 kW >= 40.

**Solución** · D=25: 25*20 = $500. D=40: 30*20 + 10*35 = 600 + 350 = $950 (+$450). Verificación: 30<=30, 10<=30, suma=40.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Calcula Z*=950, delta=$450 y verifica capacidades.
- Crédito parcial · 12 pts · Calcula sin respetar cap=30 de G1.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C7-A-3

Tienes un tour TSP válido de costo 48 y la relajación de asignación (sin subciclos) tiene costo 44. ¿Qué puedes concluir sobre el óptimo verdadero Z*?

- A) Z*=48; hallar un recorrido válido demuestra por sí solo optimalidad global. **[sin crédito]** 0/25: existe una brecha de 4 entre 44 y 48.
- B) 48<=Z*; un recorrido factible solo aporta una cota inferior en un problema de costo. **[sin crédito]** En minimización un plan factible da una cota superior.
- C) 44<=Z*<=48; el recorrido pone el techo de costo y todavía falta cerrar la brecha. **[correcta]** Correcto (25/25): distingues factibilidad (cota superior) de certificación de optimalidad.
- D) Z*=44; la relajación tiene menor costo que cualquier recorrido evaluado. **[crédito parcial 50%]** Crédito parcial (12/25): 44 viene de la relajación (puede tener subciclos), solo es cota inferior.

**Solución** · Cota inferior = 44 (relajación), cota superior = 48 (tour válido). Se requieren cortes DFJ o ramificación para cerrar el gap.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Establece 44 <= Z* <= 48 y necesidad de cerrar brecha.
- Crédito parcial · 12 pts · Identifica 48 como válido sin mencionar cota inferior.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C7-A-4

En una revisión técnica presentas un modelo MILP de logística con redundancia y costos fijos, omitiendo un gasto pasado de hace 3 años. Justifica los 4 pilares de tu defensa.

- A) Flujo continuo y arranque binario; capacidad y demanda; MILP; basta el valor objetivo sin verificar supuestos ni factibilidad. **[crédito parcial 50%]** Crédito parcial: identificas dominio, restricciones y método; falta explicar qué supuestos limitan la validez del resultado.
- B) Flujo continuo y arranque binario; capacidad y demanda; MILP; imputar el gasto hundido. **[sin crédito]** 0/25: los costos hundidos no se incluyen en optimización.
- C) Flujo continuo y arranque continuo; capacidad y demanda; Simplex; suponer que redondear preserva la factibilidad de la redundancia. **[sin crédito]** El arranque requiere una decisión binaria; redondear la relajación puede romper las restricciones.
- D) Flujo continuo y arranque binario; demanda y capacidad; MILP sin gasto hundido; demanda conocida. **[correcta]** Correcto (25/25): defensa completa en los 4 pilares técnicos.

**Solución** · Usa variables continuas para el flujo y binarias para el arranque. Impón demanda, capacidad y redundancia. Resuelve el MILP y excluye el gasto hundido del objetivo. Declara que las demandas y capacidades se toman como conocidas.

**Verificación manual** · Argumentación técnica de un caso sin instancia cuantitativa.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Cubre los 4 pilares (dominio, restricciones, método, límites).
- Crédito parcial · 12 pts · Cubre solo 2 pilares.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### Forma B

| Objetivo | Nivel cognitivo | Formato | Puntos |
| --- | --- | --- | --- |
| Eliminación de subciclos DFJ en TSP | Aplicar | formulacion | 25 |
| Sensibilidad a demanda/capacidad y verificación (habilidad previa O11) | Aplicar | numerica | 25 |
| Ruta válida vs. demostración de optimalidad en TSP | Analizar | seleccion | 25 |
| Defensa técnica en 4 pilares | Evaluar | seleccion | 25 |

### C7-B-1

En un TSP de 6 nodos, la relajación de grado entrega los subciclos (2->3->4->2) y (1->5->6->1). Escribe la restricción DFJ para eliminar S={2,3,4}.

- A) sum_{i,j in S, i!=j} x_{ij}<=3; S={2,3,4}. **[crédito parcial 50%]** Crédito parcial (12/25): <= 3 permite los 3 arcos del subciclo; debe ser <= 2.
- B) x_{23}=0 sin cota para los demás arcos internos. **[sin crédito]** 0/25: prohibir un arco suelto puede descartar el tour óptimo.
- C) sum_{i,j in S, i!=j} x_{ij}=2; S={2,3,4}. **[sin crédito]** Exigir dos arcos internos excluye recorridos válidos que usen uno o ninguno.
- D) sum_{i,j in S, i!=j} x_{ij}<=2; S={2,3,4}. **[correcta]** Correcto (25/25): con |S|=3, cota <= 2 rompe el subciclo.

**Solución** · DFJ para |S|=3: sum_{i,j in S, i!=j} x_{ij} <= 2.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Formula sum x_{ij} <= 2 sobre S={2,3,4}.
- Crédito parcial · 12 pts · Usa <= 3 o prohíbe un arco individual.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C7-B-2

[Acumulada O11/O12] Enlaces: L1 ($15/Gbps, cap=40), L2 ($30/Gbps, cap=40). Si la demanda sube de D=35 a D=55 Gbps, calcula el nuevo óptimo PL, el incremento y verifica factibilidad.

- A) L1=40 y L2=15; $1050 (+$525); ambos respetan 40 Gbps. **[correcta]** Correcto (25/25): cálculo exacto, delta $525 y verificación.
- B) L1=55 y L2=0; $825 (+$300); el primero cubre las 55 unidades. **[crédito parcial 50%]** Crédito parcial (12/25): violaste la capacidad de 40 Gbps de L1.
- C) Es infactible porque 55 Gbps exceden la capacidad individual de ambos enlaces. **[sin crédito]** 0/25: 40+40 = 80 >= 55.
- D) L1=15 y L2=40; $1425 (+$900); ambos respetan 40 Gbps. **[sin crédito]** El reparto factible coloca todo lo posible en el enlace de mayor tarifa.

**Solución** · D=35: 35*15=$525. D=55: 40*15 + 15*30 = 600 + 450 = $1050 (+$525).

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Calcula Z*=1050, delta=$525 y verifica capacidades.
- Crédito parcial · 12 pts · Calcula sin respetar cap=40.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C7-B-3

Tienes un recorrido válido de costo 62 y la relajación de asignación (con 2 subciclos) da costo 57. ¿Qué concluyes sobre Z*?

- A) 62<=Z*; el costo de un recorrido válido es una cota inferior para el óptimo. **[sin crédito]** En minimización el costo factible da una cota superior.
- B) 57<=Z*<=62; la relajación da el piso de costo y todavía falta cerrar la brecha. **[correcta]** Correcto (25/25): interpretación precisa de cotas en TSP.
- C) Z*=57; el valor relajado es menor y por eso ya certifica el recorrido óptimo. **[crédito parcial 50%]** Crédito parcial (12/25): 57 tiene subciclos, no es tour válido.
- D) Z*=62; un recorrido válido certifica el mínimo sin más comprobación. **[sin crédito]** 0/25: hay brecha de 5 unidades.

**Solución** · 57 (cota inferior relajada) <= Z* <= 62 (tour válido).

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Establece 57 <= Z* <= 62 y necesidad de cerrar brecha.
- Crédito parcial · 12 pts · Solo identifica cota superior.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

### C7-B-4

Defiende ante gerencia la elección de CP vs. MILP en un problema de horarios sin costos fijos lineales, explicando los 4 pilares técnicos.

- A) Inicios continuos; precedencias y NoOverlap en Simplex; redondear el orden. **[sin crédito]** 0/25: NoOverlap es disyuntivo/combinatorio.
- B) Inicios discretos; conservar precedencias y omitir NoOverlap; CP; resolver empates de máquina tras obtener el horario. **[sin crédito]** Omitir NoOverlap permite que dos actividades ocupen simultáneamente el mismo recurso.
- C) Inicios discretos; precedencias y NoOverlap; CP por propagación; duraciones conocidas. **[correcta]** Correcto (25/25): defensa sólida en los 4 pilares.
- D) Inicios discretos; precedencias y NoOverlap; CP por ser siempre más rápido; omitir los supuestos sobre duraciones. **[crédito parcial 50%]** Crédito parcial (12/25): falta justificar dominio, restricciones globales y límites.

**Solución** · Defensa: (1) dominio discreto, (2) NoOverlap/precedencias, (3) CP con propagación, (4) límites de determinismo.

**Verificación manual** · Elección de método y supuestos sin duraciones ni precedencias concretas.

**Rúbrica (25 puntos)**

- Logro completo · 25 pts · Cubre los 4 pilares (dominio, restricciones, método, límites).
- Crédito parcial · 12 pts · Cubre solo 2 pilares.
- Sin evidencia / error grave · 0 pts · No identifica las variables, ecuaciones o criterios esenciales.

## Proyectos

### P1 · Plan de producción e inventario multiperíodo (PL) · semana 7

La gerencia de operaciones de AndesCircuits S.A. necesita un plan maestro de producción para las próximas 4 semanas en dos líneas de tarjetas electrónicas (T1 y T2). Debes decidir cuántas unidades fabricar en horario regular, cuántas en horas extra y cuánto inventario mantener al cierre de cada semana para cubrir la demanda sin quiebres de stock, respetando las 180 h semanales regulares, el tope de 45 h extra y el stock de seguridad al final de la semana 4, al mínimo costo total.

**Entregables**

- Documento breve con formulación matemática indexada (conjuntos, parámetros, variables, objetivo y restricciones).
- Script reproducible en Python (scipy.optimize.linprog con method='highs') que lea el CSV/JSON.
- Tabla de plan óptimo semanal (producción regular, extra, inventario y holguras de máquina).
- Memo ejecutivo de 1 página explicando en qué semanas conviene adelantar producción.
- Compara las tres escalas con la misma implementación y documenta la decisión ante el dato que requiere validación.

**Pauta**

- Define conjuntos I={T1,T2}, T={1,2,3,4}. Variables continuas p_{it}, e_{it}, I_{it} >= 0. Objetivo: min sum_{i,t} (c^{reg}_i p_{it} + c^{ext}_i e_{it} + h_i I_{it}). Balance: I_{it} = I_{i,t-1} + p_{it} + e_{it} - d_{it}. Capacidad regular: sum_i a_i p_{it} <= 180; extra: sum_i a_i e_{it} <= 45.
- Completa la mini práctica de linprog de O2-3. Carga p1-andescircuits.csv con csv.DictReader y p1-andescircuits.json con json.load. Indexa 24 variables (8 p, 8 e, 8 I) y construye A_eq (8 balances) y A_ub (8 capacidades + cotas de stock final).
- Comprueba res.status == 0, verifica sum_i a_i p_{it} <= 180 para t=1..4 y confirma I_{T1,4} >= 8, I_{T2,4} >= 5.
- En la semana 3 se requieren 215 horas para fabricar toda la demanda del período. La solución base anticipa producción y obtiene un costo de $7.492,50 sin horas extra. Con 135 horas regulares en semana 3 y recargo extra del 20 %, sigue siendo factible por $7.627,50, también sin horas extra.

**Rúbrica**

- Formulación e índices · 25%. Avanzado: Declara producción regular y extra, stock y balances de cada período con capacidades en horas. Logrado: Completa variables y balances; omite una cota terminal o mezcla una unidad que puede corregirse. En proceso: Nombra variables pero no conecta períodos mediante el inventario. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Código reproducible · 25%. Avanzado: Lee los datos, construye el modelo paramétrico y conserva el estado de HiGHS para las tres escalas. Logrado: El código reproduce pequeña y mediana; en grande falta generalizar un índice o documentar el tiempo. En proceso: Solo reproduce la instancia pequeña con parámetros incrustados. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Verificación independiente · 20%. Avanzado: Reconstruye todos los saldos, horas y costos, e informa el máximo residuo fuera del solver. Logrado: Comprueba balances y costo, pero omite alguna familia de límites de capacidad. En proceso: Reporta el costo del solver con uno o ningún cálculo independiente. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Interpretación gerencial · 15%. Avanzado: Explica en qué semanas anticipa stock y cómo cambian costo y utilización al reducir capacidad. Logrado: Identifica las semanas críticas y apoya una recomendación con una cifra. En proceso: Describe el plan sin justificar cuáles decisiones cambiarían. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Límites y calidad de datos · 15%. Avanzado: Detecta la demanda faltante, deja registro de la decisión y evalúa el efecto de estimarla o confirmarla. Logrado: Detecta el faltante y justifica el criterio usado; falta comparar escenarios. En proceso: Modifica el dato sin dejar evidencia de por qué. Sin evidencia: No presenta evidencia que permita verificar este criterio.

**Escenario de transferencia**

En la semana 3 se detiene una línea de soldadura: la capacidad regular baja de 180 h a 135 h (-25%) y el costo de hora extra en semana 3 sube 20%. ¿Qué debes cambiar en tu modelo y qué ocurre si la capacidad conjunta (135 + 45 = 180 h) no alcanza?

- Actualizar b_ub de capacidad regular en t=3 a 135 h y c^{ext} en t=3; como en t=1 y t=2 hay holgura regular, el modelo adelanta más inventario desde t=1,2 y sigue siendo factible. Correcto: solo cambian el parámetro de capacidad regular de t=3 y el costo extra de t=3; el inventario multiperíodo absorbe el déficit adelantando producción.
- Eliminar la restricción de balance I_{i,3} en la semana 3. Incorrecto: eliminar el balance rompería la conservación física de inventario.
- El problema se vuelve automáticamente infactible sin necesidad de re-resolver. Incorrecto: el stock acumulado en semanas 1 y 2 compensa la caída de capacidad en semana 3.

### P2 · Distribución de recursos en red de transporte y transbordo · semana 11

TeleRed Austral Ltda. debe despachar 170 unidades de equipamiento energético desde 2 centros de acopio (O1=90, O2=80) hacia 3 nodos críticos (D1=55, D2=60, D3=55), utilizando 2 hubs de consolidación (H1, H2) y un enlace directo limitado O1->D1. El arco O2->D3 está prohibido y cada enlace tiene capacidad máxima. Tu misión es minimizar el costo total de transporte garantizando conservación de flujo en cada nodo.

**Entregables**

- Diagrama de red dirigido indicando ofertas, demandas, capacidades y arcos prohibidos.
- Script Python que cargue los arcos activos desde CSV y resuelva con linprog.
- Tabla de verificación nodo por nodo (flujo entrante, saliente y balance = b_k).
- Recomendación operativa sobre saturación de enlaces y rol de H1 y H2.
- Compara las tres escalas con la misma implementación y documenta la decisión ante el dato que requiere validación.

**Pauta**

- Balance por nodo k: sum_{(i,k) in A} x_{ik} - sum_{(k,j) in A} x_{kj} = -S_k (orígenes), = 0 (hubs H1,H2), = D_k (destinos). Cotas: 0 <= x_{ij} <= u_{ij} para arcos activos.
- Filtra arcos con estado == 'activo' del CSV. Crea la matriz de incidencia A_eq donde cada arco (u,v) aporta -1 en fila u y +1 en fila v.
- Verifica sum S_k = 170 = sum D_k, comprueba x_{ij} <= u_{ij} y calcula manualmente el balance en H1 y H2 (= 0).
- El plan óptimo cuesta $1.390 y mantiene el balance por nodo. O1→H1→D1 cuesta $7 por unidad y puede cubrir las 55 unidades de D1 sin usar el arco directo. Si se corta H1→D1 y D3 sube a 70, la instancia resulta infactible.

**Rúbrica**

- Formulación e índices · 25%. Avanzado: Separa oferta, tránsito y demanda mediante incidencia; aplica capacidades y elimina rutas cerradas. Logrado: Modelo de flujo correcto con un detalle pendiente en un arco o nodo. En proceso: Dibuja las rutas pero no escribe la conservación por nodo. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Código reproducible · 25%. Avanzado: Carga los arcos y resuelve las tres escalas sin ajustar el código a un número fijo de nodos. Logrado: Resuelve las dos primeras; la grande requiere un ajuste localizado de indexación. En proceso: Usa una matriz fija de la instancia pequeña. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Verificación independiente · 20%. Avanzado: Recalcula balances de todos los nodos, capacidades por arco y costo, y explica el motivo de infactibilidad cuando hay corte. Logrado: Verifica balances y costo; no aclara qué restricción explica el caso infactible. En proceso: Solo presenta una suma global o el estado devuelto por el solver. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Interpretación gerencial · 15%. Avanzado: Justifica una política de encaminamiento con comparaciones cuantitativas de capacidad y costo. Logrado: Identifica un cuello de botella y calcula el costo de una alternativa. En proceso: Describe arcos usados sin conectar el análisis con la operación. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Límites y calidad de datos · 15%. Avanzado: Aísla la capacidad negativa y compara una hipótesis documentada con el cierre preventivo del arco. Logrado: Detecta y trata el dato incompatible con un criterio explicado. En proceso: Sustituye por cero u otro valor sin explicar el impacto. Sin evidencia: No presenta evidencia que permita verificar este criterio.

**Escenario de transferencia**

Un corte vial cierra el tramo H1->D1 (u_{H1,D1} = 0) y la demanda de D3 sube en 15 unidades (de 55 a 70) manteniéndose la oferta total en 170. ¿Cómo adaptas el modelo y qué detectará el solver?

- Fijar u_{H1,D1}=0 y D3=70: ahora sum D_j = 185 > sum S_i = 170, por lo que el solver reportará INFACTIBLE salvo que se amplíe oferta o baje demanda. Correcto: además de activar el enlace directo O1->D1 (máx 20 < 55), la demanda total 185 supera la oferta 170, generando infactibilidad global.
- El enlace directo O1->D1 (cap 20) cubre por sí solo los 55 de D1. Incorrecto: 20 < 55 y además la oferta total 170 < 185 es insuficiente.
- Se mantiene factible cambiando el balance de H1 a <= 0. Incorrecto: un hub no puede crear unidades inexistentes.

### P3 · Planificación de servicios técnicos (MILP, asignación y rutas) · semana 17

ServiTec Ingeniería SpA debe atender 3 órdenes técnicas (J1, J2, J3) activando un subconjunto de 3 cuadrillas (K1, K2, K3) con costo fijo de turno y asignando 1-a-1 respetando certificación de alta tensión (K2 no puede atender J1 ni J3 de alta tensión). Además, la cuadrilla líder debe recorrer un circuito cerrado desde la base (nodo 0) visitando las órdenes de inspección minimizando kilómetros sin subciclos.

**Entregables**

- Formulación MILP completa (binarias de turno y_k, asignación x_{kj} y arcos de ruta z_{ij} con DFJ/MTZ).
- Script en Python (scipy.optimize.milp) que resuelva el problema combinado.
- Verificación independiente de habilidades, activación x_{kj} <= y_k y ausencia de subciclos.
- Defensa técnica estructurada en los 4 pilares (dominio, restricciones, método y límites).
- Compara las tres escalas con la misma implementación y documenta la decisión ante el dato que requiere validación.

**Pauta**

- Variables binarias y_k, x_{kj}, z_{ij} in {0,1}. Asignación: sum_k x_{kj}=1, sum_j x_{kj}<=y_k, x_{kj}=0 si compatible==0. Ruta: grado=1 en cada nodo y cortes DFJ sum_{i,j in S} z_{ij} <= |S|-1.
- Completa la mini práctica de scipy.optimize.milp de O11-1. Usa milp con integrality=1 y Bounds(0, 1). Lee matrizDistanciasKm del JSON para la componente de ruta.
- Confirma status==0, revisa que K2 solo reciba J2 (baja tensión) y traza el ciclo desde nodo 0 hasta volver a 0 verificando que visita los 4 nodos en 1 solo ciclo.
- La asignación única compatible es K1→J1, K2→J2 y K3→J3, con costo total de $424. Independientemente, una ruta de mínimo recorrido mide 42 km. Reporta dólares y kilómetros por separado, sin sumar magnitudes de unidades distintas.

**Rúbrica**

- Formulación e índices · 25%. Avanzado: Escribe activación y cobertura exclusiva, compatibilidades, grados y eliminación de subciclos. Distingue dólares y kilómetros. Logrado: La asignación es correcta; falta una restricción bien localizada de recorrido o activación. En proceso: Mezcla unidades o permite ciclos separados y tareas repetidas. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Código reproducible · 25%. Avanzado: Resuelve las tres escalas con tamaños derivados de los archivos y reporta estados separados de asignación y ruta. Logrado: Reproduce pequeña y mediana; la grande exige un ajuste localizado. En proceso: Solo reproduce el caso pequeño con decisiones escritas a mano. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Verificación independiente · 20%. Avanzado: Comprueba cobertura, compatibilidad y activación; reconstruye el ciclo desde la base y recalcula ambos objetivos. Logrado: Comprueba cobertura y ciclo, pero omite una comprobación de costo o activación. En proceso: Lista arcos o tareas del solver sin verificar conectividad o compatibilidad. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Interpretación gerencial · 15%. Avanzado: Defiende los criterios de despacho y ruta con costo, kilómetros y efecto de perder una cuadrilla. Logrado: Explica el impacto de la cuadrilla y presenta costo o distancia, con una justificación parcial. En proceso: Entrega una cifra agregada sin separar sus unidades. Sin evidencia: No presenta evidencia que permita verificar este criterio.
- Límites y calidad de datos · 15%. Avanzado: Identifica la distancia faltante, documenta cómo confirmarla y evalúa el impacto de excluir el tramo. Logrado: Detecta la distancia faltante y justifica su tratamiento; falta una sensibilidad. En proceso: Interpreta una distancia ausente como cero sin justificación. Sin evidencia: No presenta evidencia que permita verificar este criterio.

**Escenario de transferencia**

La cuadrilla K3 entra en licencia médica (y_3 = 0) y se exige que las órdenes J1 y J3 (ambas de alta tensión) queden cubiertas. ¿Qué ocurre al adaptar tu modelo con y_3 = 0?

- Al fijar y_3 = 0, solo K1 está certificada para alta tensión, pero K1 solo puede tomar a lo más 1 orden (sum_j x_{1,j} <= 1); el solver detecta INFACTIBILIDAD para cubrir simultáneamente J1 y J3. Correcto: 2 órdenes de alta tensión requieren al menos 2 cuadrillas certificadas; sin K3 (y con K2 inhabilitada para alta tensión) el problema se vuelve infactible.
- K2 asume J3 automáticamente sin cambiar compatibilidad. Incorrecto: violaría la restricción de seguridad/certificación (compatible=0).
- K1 cubre J1 y J3 en el mismo turno manteniendo sum_j x_{1,j} <= 1. Incorrecto: sum_j x_{1,j} <= 1 prohíbe asignar 2 órdenes simultáneas a K1.

## Simulacro

### Forma A

### CF-A-1

Una clínica opera 2 generadores (G1, G2). Encender G1 cuesta $150 fijos y genera hasta 40 kW a $18/kW; encender G2 cuesta $90 fijos y genera hasta 30 kW a $25/kW. La demanda mínima es 50 kW y, por norma técnica, si se enciende G2 debe estar encendido G1. Escribe la formulación y explica por qué el costo fijo exige variables binarias.

- A) Variables x_1, x_2 >= 0, y_1, y_2 in {0,1}; min Z = 150y_1 + 90y_2 + 18x_1 + 25x_2; x_1 <= 40y_1, x_2 <= 30y_2, x_1 + x_2 >= 50, y_2 <= y_1. **[correcta]** Decisión exacta: acoplamiento capacidad-binaria, demanda e implicación y_2 -> y_1.
- B) Variables x_1, x_2 >= 0, y_1, y_2 in {0,1}; x_1 <= 40y_1, x_2 <= 30y_2, x_1 + x_2 >= 50, y_1 <= y_2. **[crédito parcial 60%]** Crédito parcial: activación bien planteada, pero y_1 <= y_2 invierte la implicación requerida.
- C) Solo variables continuas x_1, x_2 >= 0 sin y_1, y_2, sumando $240 constantes al objetivo. **[sin crédito]** Incorrecto: los costos fijos dependen del encendido (discontinuidad en 0).

**Solución** · Conjuntos: {1,2}. Variables: x_1, x_2 >= 0 (kW), y_1, y_2 in {0,1}. Objetivo: min 150y_1 + 90y_2 + 18x_1 + 25x_2. Restricciones: x_1 <= 40y_1, x_2 <= 30y_2, x_1 + x_2 >= 50, y_2 <= y_1. Sin binarias no es posible apagar G2 sin pagar $90.

**Rúbrica**

- 15 pts · Define y_i in {0,1} y acota generación por capacidad activa.
- 10 pts · Escribe y_2 <= y_1 y x_1 + x_2 >= 50.
- 10 pts · Explica que el costo fijo es discontinuo en 0 e interpreta el encendido.

### CF-A-2

Para el modelo MILP del Problema 1 (demanda 50 kW, G1 cap 40 kW a $18 + $150 fijo, G2 cap 30 kW a $25 + $90 fijo, y_2 <= y_1): calcula la decisión óptima de despacho y justifica qué método garantiza optimalidad frente a la relajación lineal.

- A) Encender ambos (y_1=y_2=1) con x_1=40 kW, x_2=10 kW, Z* = 150 + 90 + 720 + 250 = $1.210; requiere Branch & Bound (MILP) porque la relajación lineal subestima costos fijos al permitir y_2 = 10/30 = 0.33. **[correcta]** Decisión y justificación exactas: Z*=$1.210 y explicación precisa de la cota relajada.
- B) x_1=40, x_2=10 con Z* = $1.210 resuelto directamente con Simplex continuo. **[crédito parcial 50%]** Crédito parcial: el despacho y Z* son correctos, pero Simplex continuo relajaría y_2 = 0.33 (cota $1.150 < $1.210).
- C) Encender solo G1 con x_1=50 kW, Z* = $1.050. **[sin crédito]** Incorrecto: G1 tiene capacidad máxima de 40 kW (< 50 kW).

**Solución** · Como G1 máx es 40 kW < 50 kW, es obligatorio encender G2 (y_2=1) y por y_2<=y_1 también G1 (y_1=1). Al ser G1 más barato por kW ($18 < $25), se satura x_1=40 y se cubre el resto con x_2=10: Z* = 150+90+40(18)+10(25) = $1.210. La relajación lineal pondría y_2=10/30=0.333 ($30 en vez de $90), exigiendo Branch & Bound.

**Rúbrica**

- 15 pts · Determina x_1=40, x_2=10 y Z*=$1.210.
- 10 pts · Justifica B&B frente a PL puro.
- 10 pts · Muestra que la relajación permite y_2 fraccionario y subestima el costo fijo.

### CF-A-3

Escenario modificado: la clínica exige además una batería de respaldo (b in {0,1}, costo fijo $200, capacidad 20 kW a $10/kW) que reemplaza la obligación de usar G2 si la demanda sube a 60 kW, o bien permite cubrir 60 kW sin G2. ¿Qué decisión minimiza el costo en D=60 kW y qué restricción del modelo original debes modificar?

- A) Agregar b in {0,1}, x_b <= 20b y actualizar demanda a x_1+x_2+x_b >= 60. Conviene G1 (40 kW) + Batería (20 kW): Z = 150 + 200 + 720 + 200 = $1.270, frente a G1+G2 ($1.460), ahorrando $190. **[correcta]** Transferencia completa: adaptas balance de demanda, evalúas ambas políticas y cuantificas ahorro de $190.
- B) Usar G1 (40 kW) + G2 (20 kW) por $1.460 porque la batería tiene mayor costo fijo ($200 > $90). **[crédito parcial 50%]** Crédito parcial: calculaste $1.460 bien, pero el bajo costo variable de la batería ($10 vs $25) compensa el fijo desde 7 kW.
- C) El modelo es infactible para 60 kW. **[sin crédito]** Incorrecto: 40 + 20 = 60 kW y 40 + 30 = 70 kW son factibles.

**Solución** · Opción 1 (G1+G2): 150+90+40(18)+20(25) = $1.460. Opción 2 (G1+Batería): 150+200+40(18)+20(10) = $1.270 (ahorro $190, y_2=0 cumple y_2<=y_1). Se debe agregar b, x_b<=20b y ampliar la suma de demanda.

**Rúbrica**

- 12 pts · Incorpora b, x_b <= 20b y actualiza x_1+x_2+x_b >= 60.
- 10 pts · Compara G1+Batería ($1.270) vs G1+G2 ($1.460).
- 8 pts · Explica el intercambio entre costo fijo y costo marginal.

### Forma B

### CF-B-1

Un datacenter dispone de 2 clústeres (C1, C2). Activar C1 cuesta $180 fijos y procesa hasta 50 TB a $14/TB; activar C2 cuesta $100 fijos y procesa hasta 40 TB a $22/TB. Debe procesar al menos 65 TB y, por política de replicación, activar C2 exige activar C1. Decide la formulación y explica por qué necesitas binarias.

- A) x_1, x_2 >= 0, y_1, y_2 in {0,1}; min Z = 180y_1 + 100y_2 + 14x_1 + 22x_2; x_1 <= 50y_1, x_2 <= 40y_2, x_1 + x_2 >= 65, y_2 <= y_1. **[correcta]** Decisión exacta: formulación MILP completa.
- B) x_1, x_2 >= 0, y_1, y_2 in {0,1}; x_1 <= 50y_1, x_2 <= 40y_2, x_1 + x_2 >= 65, y_1 <= y_2. **[crédito parcial 60%]** Crédito parcial: activación correcta, pero y_1 <= y_2 invierte la replicación.
- C) Solo variables continuas x_1, x_2 >= 0 sin y_1, y_2. **[sin crédito]** Incorrecto: el costo fijo de activación requiere binarias.

**Solución** · min 180y_1 + 100y_2 + 14x_1 + 22x_2 sujeto a x_1 <= 50y_1, x_2 <= 40y_2, x_1 + x_2 >= 65, y_2 <= y_1, x >= 0, y in {0,1}.

**Rúbrica**

- 15 pts · Define y_i in {0,1} y cotas de capacidad.
- 10 pts · Escribe y_2 <= y_1 y x_1 + x_2 >= 65.
- 10 pts · Explica discontinuidad del costo fijo.

### CF-B-2

Para el modelo del Problema 1 (demanda 65 TB, C1 cap 50 a $14+$180 fijo, C2 cap 40 a $22+$100 fijo): calcula la decisión óptima y justifica por qué la relajación lineal no basta para certificar el óptimo.

- A) Activar ambos (y_1=y_2=1) con x_1=50 TB, x_2=15 TB, Z* = 180+100+700+330 = $1.310; requiere Branch & Bound porque la relajación lineal usaría y_2 = 15/40 = 0.375. **[correcta]** Decisión y justificación exactas: Z*=$1.310 y brecha relajada explicada.
- B) x_1=50, x_2=15 con Z* = $1.310 usando solo Simplex continuo. **[crédito parcial 50%]** Crédito parcial: el despacho es correcto, pero Simplex continuo relaja y_2 a 0.375.
- C) Usar solo C1 con x_1=65 TB. **[sin crédito]** Incorrecto: C1 tiene máximo 50 TB.

**Solución** · C1 se satura en 50 TB ($14<$22) y C2 cubre 15 TB: Z* = 180+100+50(14)+15(22) = $1.310. En relajación lineal y_2=15/40=0.375, subestimando el costo fijo a $37.50.

**Rúbrica**

- 15 pts · Determina x_1=50, x_2=15 y Z*=$1.310.
- 10 pts · Justifica B&B frente a PL.
- 10 pts · Señala y_2 = 0.375 en relajación lineal.

### CF-B-3

Escenario modificado: se habilita un clúster nube C3 (c in {0,1}, fijo $220, cap 25 TB a $8/TB) y la demanda sube a 75 TB. ¿Qué combinación conviene elegir para 75 TB y cómo adaptas el modelo?

- A) Agregar c in {0,1}, x_3 <= 25c y demanda >= 75. Conviene C1 (50 TB) + C3 (25 TB): Z = 180+220+700+200 = $1.300 frente a C1+C2 ($1.530), ahorrando $230. **[correcta]** Transferencia exacta: adaptación del modelo y ahorro de $230 verificado.
- B) Usar C1 (50 TB) + C2 (25 TB) por $1.530 porque el fijo de C2 es menor. **[crédito parcial 50%]** Crédito parcial: cálculo $1.530 correcto, pero $8/TB de C3 ahorra $350 en variable frente a $120 de fijo extra.
- C) Es infactible llegar a 75 TB. **[sin crédito]** Incorrecto: 50 + 25 = 75 TB.

**Solución** · C1+C2 para 75 TB: 180+100+50(14)+25(22) = $1.530. C1+C3 para 75 TB: 180+220+50(14)+25(8) = $1.300 (ahorro $230).

**Rúbrica**

- 12 pts · Agrega c, x_3 <= 25c y actualiza demanda >= 75.
- 10 pts · Compara C1+C3 ($1.300) vs C1+C2 ($1.530).
- 8 pts · Explica el ahorro neto de $230.

## Decisiones de contenido

- **DEC-01 · Herramienta computacional en navegador**. O11-1 ofrece un panel que ejecuta linprog y milp con HiGHS en el Web Worker de Pyodide. SciPy se carga bajo demanda. Los casos ilustrativos de la lección se identifican como tales.
- **DEC-02 · Número exacto de controles y proyectos**. Se fijan 7 controles (C1–C7) y 3 proyectos (P1–P3) distribuidos en las 17 semanas.
- **DEC-03 · Alcance de Programación con Restricciones (CP)**. Se estudian dominios finitos, propagación de dominios, restricciones globales y retroceso. MRV y el algoritmo completo AC-3 quedan fuera del recorrido.
- **DEC-04 · Algoritmos específicos en RdA3**. En transporte y transbordo se formulan modelos de flujo, en asignación se comparan soluciones uno a uno y en TSP se enseñan cortes de subciclo. Los algoritmos tabulares Vogel, MODI y esquina noroeste, y el problema independiente de ruta más corta quedan fuera del recorrido.
- **DEC-05 · Separación de repaso previo y extensiones**. O0 repasa prerrequisitos y O12 integra contenidos mediante sensibilidad y defensa técnica.
- **DEC-06 · Precedencia de herramientas y evaluaciones**. Se adelanta una mini práctica de linprog de 25 minutos a O2-3 (semana 3), integrándola al método gráfico para descargar la semana 7 de P1. El MILP se practica en O11-1 (semana 15), antes de P3. En semanas compartidas, las evaluaciones van después de las clases indicadas.
- **DEC-07 · Técnicas específicas incluidas y excluidas**. Se incluyen degeneración, ciclaje y regla de Bland en O3-2; selección de nodo en O5-2; e integralidad por unimodularidad total en O9-2. Son apoyos de los métodos oficiales. Dualidad y precio sombra quedan fuera; se conservan comparaciones de escenarios por reoptimización en O12 sin declararlas análisis dual. Programa INF30625, sección 5, recuperado del historial del repositorio (993bc1f, 118073501 (1).pdf).

## Alcance del mapa curricular

14 de 14 contenidos oficiales tienen clase, práctica y evaluación asociadas en el catálogo. La trazabilidad no mide por sí sola el dominio ni la profundidad del contenido.

## Procedencia y licencias

Los textos, bancos, pautas y conjuntos de datos se redactaron para este curso. Las visualizaciones usan HTML, SVG y JavaScript. Los ejemplos computacionales usan Python y SciPy con HiGHS como referencia.
