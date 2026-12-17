# Experimentos de simplex y Big-M

Ejecuta `python tools/optimizacion_experimentos.py` con NumPy y SciPy.
El verificador del curso también ejecuta estos experimentos.

El tableau de Beale se calcula con fracciones exactas. Se comprueba la
repetición de la base con la regla de Dantzig y el óptimo finito con Bland.
Para Big-M se mantienen las capacidades físicas al cambiar la cota de
activación. La brecha raíz compara la relajación pura con el óptimo entero.
El número de nodos y la brecha final provienen de HiGHS con presolve desactivado.
En SciPy 1.15.3, ambas variantes exploraron un nodo. La mejora reproducible
en esta instancia es la brecha de la relajación, de 95 % a 13,64 %.
