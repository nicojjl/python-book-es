# Errores conceptuales de Optimización

<!-- Generado por tools/build-optimizacion-docs.mjs -->

Cada alternativa incorrecta del banco y de los controles se vincula con un error. La selección de una alternativa orienta el repaso, pero por sí sola no demuestra qué razonamiento siguió el estudiante.

## O0 · Nivelación: Álgebra Lineal y Estructuras en Python
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O0.pendiente-linealidad` | Confundir pendiente negativa con falta de linealidad | `#opt-o0-2` | `O0-CON-01` |
| `O0.sentido-semiplano` | Invertir la desigualdad para aceptar un punto elegido | `#opt-o0-2` | `O0-CON-01` |
| `O0.positividad-no-factibilidad` | Verificar solo no negatividad en vez de sustituir en la cota | `#opt-o0-2` | `O0-CON-01` |
| `O0.interseccion-sustitucion` | Intercambiar coordenadas o coeficientes al sustituir en un sistema | `#opt-o0-1` | `O0-CAL-01` |
| `O0.proporcion-capacidad` | Invertir una proporción o confundir capacidad máxima con consumo obligatorio | `#opt-o0-2` | `O0-FOR-01` |

## O1 · Fundamentos de Modelamiento Matemático
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O1.signo-balance` | Sumar una demanda o restar una producción en el balance | `#opt-o1-2` | `O1-CON-01` |
| `O1.unidades-incompatibles` | Sumar inventario y flujos expresados en unidades diferentes | `#opt-o1-1` | `O1-CON-01` |
| `O1.dominio-incorrecto` | Modelar cantidades de stock como binarias o interpretar existencias como dinero | `#opt-o1-2` | `O1-CON-01` |
| `O1.costo-incompleto` | Omitir costos de inventario o intercambiar coeficientes de costo | `#opt-o1-2` | `O1-CAL-01` |
| `O1.csp-optimiza` | Atribuir un objetivo o una preferencia a un modelo que solo verifica factibilidad | `#opt-o1-2` | `O1-FOR-01` |
| `O1.modelo-recursos` | Intercambiar recursos o inventar restricciones sin respaldo en el encargo | `#opt-o1-1` | `O1-FOR-01` |
| `O1.saldo-automatico` | Suponer que un déficit se corrige sin modificar producción o demanda | `#opt-o1-2` | `O1-CAL-01` |
| `O1.holgura-intercambiada` | Confundir el consumo con la holgura o asignar el sobrante a otro recurso | `#opt-o1-3` | `O1-CAL-01` |

## O2 · Programación lineal y método gráfico
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O2.region-objetivo` | Confundir región no acotada con objetivo no acotado | `#opt-o2-3` | `O2-CON-01` |
| `O2.vertice-infactible` | Evaluar un cruce que incumple una cota como candidato factible | `#opt-o2-1` | `O2-CAL-01` |
| `O2.vertice-suboptimo` | Dar por óptimo el primer vértice factible sin comparar valores | `#opt-o2-1` | `O2-CAL-01` |
| `O2.arista-equivocada` | Usar una arista o dirección de mejora que no coincide con el objetivo | `#opt-o2-2` | `O2-FOR-01` |
| `O2.empate-extremos` | Limitar el empate a extremos pese a la linealidad sobre toda la arista | `#opt-o2-2` | `O2-FOR-01` |
| `O2.dominio-pl` | Omitir no negatividad o cambiar las cotas del modelo al formular un PL | `#opt-o2-1` | `O2-CAL-01` |

## O3 · Método simplex
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O3.razon-negativa` | Incluir coeficientes no positivos en la razón mínima | `#opt-o3-1` | `O3-CON-01` |
| `O3.razon-no-minima` | Elegir una fila de salida que produce una holgura negativa | `#opt-o3-1` | `O3-CAL-01` |
| `O3.holgura-exceso` | Confundir el signo o el significado de la holgura y el exceso | `#opt-o3-1` | `O3-FOR-01` |
| `O3.base-sin-recalcular` | Confundir una holgura con una variable de decisión u omitir el recálculo de la base | `#opt-o3-1` | `O3-CAL-01` |
| `O3.fase-inicial` | Dar por factible el origen pese a una igualdad o una restricción de mínimo | `#opt-o3-2` | `O3-FOR-01` |
| `O3.parada-prematura` | Declarar optimalidad por una holgura nula, el número de pivotes o el signo de Z | `#opt-o3-2` | `O3-CON-01` |
| `O3.columna-entrante` | Usar una columna distinta de la indicada por el criterio de entrada | `#opt-o3-1` | `O3-CAL-01` |

## O4 · Programación lineal entera y binaria
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O4.redondeo` | Redondear cantidades o el objetivo relajado sin validar un plan entero | `#opt-o4-1` | `O4-CAL-01` |
| `O4.cota-activacion` | Usar el sentido incorrecto en una cota que activa el flujo | `#opt-o4-2` | `O4-CON-01` |
| `O4.implicacion-inversa` | Intercambiar antecedente y consecuente de una implicación | `#opt-o4-2` | `O4-FOR-01` |
| `O4.exclusion-cantidad` | Confundir exclusión mutua con igualdad u obligación mínima de selección | `#opt-o4-3` | `O4-FOR-01` |
| `O4.dominio-binariedad` | Relajar una binaria y esperar que el estado de apertura se siga cumpliendo | `#opt-o4-2` | `O4-CON-01` |
| `O4.entero-suboptimo` | Confundir un plan entero factible con el mejor entero | `#opt-o4-1` | `O4-CAL-01` |

## O5 · Ramificación y acotamiento
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O5.cota-incumbente` | Tomar una cota relajada como sustituto de un plan entero factible | `#opt-o5-2` | `O5-CAL-01` |
| `O5.fraccion-poda` | Podar solo porque la solución o el valor relajado es fraccionario | `#opt-o5-1` | `O5-CON-01` |
| `O5.signo-poda` | Invertir la comparación entre la cota de una rama y la incumbente | `#opt-o5-2` | `O5-CAL-01` |
| `O5.particion-no-entera` | Construir hijos alrededor de un punto fraccionario dejando solapamientos o casos fuera | `#opt-o5-1` | `O5-FOR-01` |
| `O5.variable-ramificacion` | Ramificar sobre una variable integral que conserva el punto a eliminar | `#opt-o5-1` | `O5-FOR-01` |
| `O5.igualdad-poda` | Seguir buscando una mejora estricta en un nodo cuya cota iguala la incumbente | `#opt-o5-2` | `O5-CAL-01` |

## O6 · Programación con restricciones
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O6.dominio-compartido` | Tratar dominios comunes como repetición efectiva o como prueba de infactibilidad | `#opt-o6-1` | `O6-CON-01` |
| `O6.propagacion-incompleta` | Detener la propagación al obtener la primera reducción | `#opt-o6-1` | `O6-CON-01` |
| `O6.precedencia` | Omitir la duración de la tarea que debe terminar primero | `#opt-o6-2` | `O6-CAL-01` |
| `O6.fuera-dominio` | Proponer un valor prohibido o fuera del dominio de un inicio | `#opt-o6-2` | `O6-CAL-01` |
| `O6.conjuncion-disyuncion` | Exigir simultáneamente los dos órdenes alternativos | `#opt-o6-2` | `O6-FOR-01` |
| `O6.solape-inicios` | Comparar solo instantes de inicio en lugar de los intervalos | `#opt-o6-2` | `O6-FOR-01` |

## O7 · Transporte
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O7.oferta-exacta` | Obligar a despachar toda la oferta aunque la demanda exacta sea menor | `#opt-o7-2` | `O7-FOR-01` |
| `O7.arco-prohibido` | Enviar flujo por una ruta cerrada | `#opt-o7-2` | `O7-CAL-01` |
| `O7.capacidad-arco` | Sustituir la capacidad física por una demanda o confundir máximo con mínimo | `#opt-o7-2` | `O7-FOR-01` |
| `O7.oferta-local` | Evaluar oferta total y omitir el máximo del origen que sí puede llegar al destino | `#opt-o7-1` | `O7-CAL-01` |
| `O7.costo-holgura` | Confundir el costo de despacho con la capacidad sin usar o calcular mal el sobrante | `#opt-o7-1` | `O7-CAL-01` |

## O8 · Transbordo
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O8.balance-signos` | Sumar entradas y salidas en el balance o invertir la demanda local | `#opt-o8-1` | `O8-CON-01` |
| `O8.balance-desigualdad` | Permitir acumulación o creación de flujo en un nodo conservativo | `#opt-o8-1` | `O8-CON-01` |
| `O8.balance-local` | Ignorar el consumo del nodo o imponer emparejamientos de arcos innecesarios | `#opt-o8-1` | `O8-FOR-01` |
| `O8.ruta-directa` | Usar el enlace directo por costumbre o interpretar su tope como capacidad de toda la red | `#opt-o8-2` | `O8-CAL-01` |
| `O8.costo-ruta` | Comparar rutas sin sumar sus tramos o sin respetar capacidades | `#opt-o8-2` | `O8-CAL-01` |

## O9 · Asignación
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O9.minimo-fila` | Tomar mínimos por fila que reutilizan una tarea o un técnico | `#opt-o9-2` | `O9-CAL-01` |
| `O9.miope-suboptima` | Declarar óptima una asignación factible sin probar mejores permutaciones | `#opt-o9-2` | `O9-CAL-01` |
| `O9.incompatibilidad` | Asignar una tarea a un técnico sin la cobertura o certificación requerida | `#opt-o9-1` | `O9-CAL-01` |
| `O9.rectangular-inviable` | Imponer igualdad a las filas y columnas en un caso rectangular | `#opt-o9-1` | `O9-FOR-01` |
| `O9.tarea-opcional` | Permitir omitir tareas obligatorias o exigir tareas que son opcionales | `#opt-o9-1` | `O9-FOR-01` |
| `O9.modelo-no-red` | Ignorar la interpretación de la asignación como red bipartita | `#opt-o9-1` | `O9-FOR-01` |

## O10 · Vendedor viajero
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O10.grado-conectividad` | Creer que los grados bastan para construir un ciclo conectado | `#opt-o10-1` | `O10-CON-01` |
| `O10.corte-debil` | Usar un límite DFJ demasiado alto que deja intacto el subciclo | `#opt-o10-1` | `O10-FOR-01` |
| `O10.corte-excesivo` | Obligar una igualdad o prohibir arcos válidos para eliminar un subciclo | `#opt-o10-1` | `O10-FOR-01` |
| `O10.relajacion-es-tour` | Aceptar una solución relajada con subciclos como tour válido | `#opt-o10-2` | `O10-CAL-01` |
| `O10.cotas-invertidas` | Confundir cota superior de un tour y cota inferior de la relajación | `#opt-o10-2` | `O10-CAL-01` |
| `O10.optimo-sin-prueba` | Certificar un tour factible antes de cerrar la brecha | `#opt-o10-2` | `O10-CAL-01` |

## O11 · Implementación computacional
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O11.estado-solver` | Confundir límite de tiempo con infactibilidad u optimalidad | `#opt-o11-1` | `O11-CON-01` |
| `O11.relajacion-entero` | Usar una solución continua como si certificara integralidad | `#opt-o11-1` | `O11-CON-01` |
| `O11.verificacion-incompleta` | Comprobar solo una cota o ignorar un residuo de factibilidad | `#opt-o11-2` | `O11-CAL-01` |
| `O11.signo-cotas` | Invertir incorrectamente el sentido de una fila al preparar linprog | `#opt-o11-1` | `O11-FOR-01` |
| `O11.signo-objetivo` | No negar la función objetivo al transformar max a min | `#opt-o11-1` | `O11-FOR-01` |

## O12 · Integración y defensa técnica
| ID | Razonamiento a revisar | Clase | Práctica |
| --- | --- | --- | --- |
| `O12.gasto-hundido` | Imputar un gasto histórico que no depende de la decisión actual | `#opt-o12-2` | `O12-CON-01` |
| `O12.costo-politica` | Comparar políticas solo por costo aunque tengan requisitos distintos | `#opt-o12-1` | `O12-FOR-01` |
| `O12.capacidad-individual` | Confundir la capacidad de un recurso con la disponibilidad conjunta | `#opt-o12-1` | `O12-CAL-01` |
| `O12.orden-despacho` | Saturar primero el recurso más caro o ignorar el cambio de costo marginal | `#opt-o12-1` | `O12-CAL-01` |
| `O12.metodo-dominio` | Elegir el método sin atender a integralidad, no solapamiento o tipo de objetivo | `#opt-o12-2` | `O12-FOR-01` |
| `O12.defensa-supuestos` | Omitir los supuestos o el criterio por el que se eligió el método | `#opt-o12-2` | `O12-FOR-01` |
