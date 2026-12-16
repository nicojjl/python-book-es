# HiGHS en el navegador

El panel **Resolver un modelo con HiGHS** está en O11-1. Edita los campos de objetivo, matriz, límites e integralidad como JSON. El modelo minimiza con variables no negativas y cotas superiores por fila. Para maximizar, cambia el signo de los coeficientes. Una igualdad puede representarse con dos desigualdades de sentido opuesto.

La prueba local usó Pyodide 0.26.4, SciPy 1.12.0, NumPy 1.26.4 y OpenBLAS 0.3.26. Confirmó que tanto `linprog(method="highs")` como `milp` devuelven un óptimo real en WebAssembly. El núcleo tardó aproximadamente 1,27 s en iniciar. Cargar SciPy desde disco local tomó 0,73 s adicionales. Son tiempos de una ejecución en Node local, sin latencia de descarga, y no predicen el tiempo en otros equipos.

| Paquete opcional | Bytes transferidos |
| --- | ---: |
| SciPy | 47.107.789 |
| NumPy | 11.959.269 |
| OpenBLAS | 6.117.592 |
| Total adicional | 65.184.650 (62,17 MiB) |

En la página publicada, abre O11-1 y resuelve un modelo conectado para que el navegador pueda cachear las dependencias. En un checkout local, `npm run setup:offline -- --scipy` prepara los paquetes junto al núcleo. Los archivos WebAssembly y los paquetes quedan fuera del repositorio. El panel conserva los coeficientes escritos si falla la carga o la resolución.

El panel admite hasta 20 variables y 100 filas, con 15 segundos de resolución. Un límite alcanzado aparece como tal. Una solución devuelta se vuelve a comprobar en JavaScript contra las restricciones y el objetivo. Para comparar un plan manual, introduce su vector en el último campo.

[Versión de Pyodide](https://github.com/pyodide/pyodide/blob/0.26.4/docs/project/changelog.md) · [Carga de paquetes](https://pyodide.org/en/0.26.4/usage/loading-packages.html)
