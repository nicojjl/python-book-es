# Revisión cualitativa de Optimización

Los 20 ítems de revisión manual tienen ahora testigos ejecutables con
aritmética exacta, enumeración discreta o conectividad. La verificación
también exige evidencia pertinente en cada opción correcta publicada.
El testigo comprueba la propiedad matemática. Evaluar una justificación
abierta sigue requiriendo juicio sobre lo que escribió el estudiante.

| Ítems | Comprobación independiente | Respuestas alternativas aceptables |
| --- | --- | --- |
| O1-CON-01 | Balance exacto con conversión de pallets a cajas y salida negativa. | Expresar todo en pallets también sirve si se convierten producción y stock. El factor debe declararse. |
| O1-FOR-01, C1-A-4, C1-B-4 | Dos planes factibles tienen distinto costo. | Llamarlo problema de factibilidad o CSP y añadir una función objetivo explícita para comparar planes. |
| O8-CON-01, C6-A-1, C6-B-1 | Flujos positivos con saldo cero y testigos que muestran el efecto de cambiar la igualdad por una cota. | Entradas = salidas y salidas − entradas = 0 son equivalentes. |
| O9-FOR-01, C6-A-4 | Asignaciones inyectivas enumeradas con técnicos ociosos. | Usar tareas ficticias de costo cero si representan ocio y las tareas reales conservan cobertura exacta. |
| O10-CON-01 | Grados unitarios con un recorrido que retorna antes de cubrir los cinco nodos. | Una explicación por componentes o por corte de subconjunto propio. |
| O11-CON-01 | Dos modelos compatibles con la misma incumbente pueden tener respuestas distintas sobre optimalidad. | Comparar la incumbente con una cota global válida y explicar la brecha dentro de tolerancia. |
| O12-CON-01, C7-A-4 | Agregar un costo pasado constante conserva la comparación entre planes. | Incluir el gasto en un anexo histórico sirve si se separa del costo de decisión. |
| O12-FOR-01, C5-A-4, C5-B-4 | Una activación fraccionaria puede pagar solo una parte del cargo fijo y da una cota inferior en minimización. | Cualquier formulación equivalente que conserve la decisión discreta. Si todas las aperturas se fijan de antemano, se pueden eliminar sus binarias. |
| C4-A-1, C4-B-1 | Tabla de verdad de ambas direcciones y capacidad al apagar la instalación. | Una condición indicadora con el mismo conjunto factible, o una formulación algebraica equivalente. |
| C6-B-4 | Hasta tres pares compatibles si las cuatro tareas son opcionales y hay tres personas. | Añadir personas ficticias representa tareas omitidas si se declara ese significado y se conserva el costo de la opción. |
| C7-B-4 | Enumeración de no solapamiento frente a dos órdenes disyuntivos exactos. | CP con NoOverlap o MILP con una disyunción válida. La elección se justifica con el dominio, las restricciones y los supuestos, sin prometer que un método siempre será más rápido. |
