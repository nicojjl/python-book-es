export const testing = {
  titulo: "Pruebas que distinguen implementaciones defectuosas",
  reglas: [
    "Escribe una función verificar(convertir). El juez le pasa una función desconocida que recibe texto y devuelve un entero o None. Usa llamadas y assert para comprobar su contrato.",
    "El conversor elimina espacios externos y acepta uno a tres dígitos ASCII, incluidos ceros iniciales. Devuelve None ante cualquier otro formato. Por ejemplo, ' 007 ' produce 7, '0000' produce None y '１' produce None.",
    "Tu función debe terminar sin excepción para la implementación correcta y lanzar AssertionError para las defectuosas. Incluye pruebas para espacios, ceros iniciales, longitud, signos y caracteres Unicode. No leas la entrada ni imprimas desde tu función.",
    "Al ejecutar, introduce una etiqueta de ensayo en una línea. El arnés imprime la etiqueta y ACEPTA o RECHAZA. Para CORRECTA se espera CORRECTA ACEPTA.",
  ],
  solucionReferencia: `def verificar(convertir):
    assert convertir(" 007 ") == 7
    assert convertir("000") == 0
    assert convertir("0000") is None
    assert convertir("+8") is None
    assert convertir("１") is None
    assert convertir("") is None
    assert convertir("999") == 999
`,
  verificador: `def _evaluar_certamen():
    etiqueta = input().strip()

    def convertir(texto):
        if etiqueta != "ESPACIOS":
            texto = texto.strip()
        if etiqueta == "SIGNO" and texto.startswith("+"):
            texto = texto[1:]
        if not texto or (etiqueta != "LARGO" and len(texto) > 3):
            return None
        if etiqueta == "UNICODE":
            if not texto.isdecimal():
                return None
        elif any(c not in "0123456789" for c in texto):
            return None
        if etiqueta == "CEROS" and len(texto) > 1 and texto.startswith("0"):
            return None
        return int(texto)

    try:
        verificar(convertir)
    except AssertionError:
        print(etiqueta, "RECHAZA")
    else:
        print(etiqueta, "ACEPTA")

_evaluar_certamen()
`,
  casos: ["CORRECTA", "ESPACIOS", "LARGO", "SIGNO", "UNICODE", "CEROS"].map((name, index) => [
    [name], name + (index ? " RECHAZA" : " ACEPTA"),
  ]),
};

export const automation = {
  titulo: "Planificar movimientos con una CLI y un modo de prueba",
  reglas: [
    "Lee una línea de argumentos de CLI, un entero N, N nombres existentes y un entero M seguido de M pares origen destino. Los nombres son rutas relativas sin espacios. Usa argparse para interpretar --destino CARPETA y --dry-run. Si los argumentos son inválidos, imprime USO y termina.",
    "Valida que tanto la carpeta como los destinos sean relativos y no tengan componentes ..; comprueba los destinos antes de anteponer la carpeta. Usa PurePosixPath de pathlib para normalizar y unir los componentes. Los orígenes se entregan normalizados.",
    "En orden, emite INVALIDA para un destino inválido; FALTA si no existe el origen; IGUAL si las rutas coinciden; CHOQUE si otro archivo ya ocupa el destino; o PLAN origen destino si se puede mover. Reserva los destinos durante la planificación, incluso en modo de prueba.",
    "Imprime FINAL y los nombres ordenados. Con --dry-run, muestra el inventario de origen. En modo normal muestra el resultado simulado. Los dos modos producen el mismo plan. Usa - para el inventario vacío. Trabaja solo con las rutas en memoria.",
  ],
  solucionReferencia: `import argparse
from pathlib import PurePosixPath

class Parser(argparse.ArgumentParser):
    def error(self, message):
        raise ValueError(message)

def relativa(texto):
    ruta = PurePosixPath(texto)
    if ruta.is_absolute() or ".." in ruta.parts:
        raise ValueError(texto)
    return ruta

def main():
    parser = Parser(add_help=False, allow_abbrev=False)
    parser.add_argument("--destino", required=True)
    parser.add_argument("--dry-run", action="store_true")
    try:
        args = parser.parse_args(input().split())
        carpeta = relativa(args.destino)
    except ValueError:
        print("USO")
        return
    originales = {input() for _ in range(int(input()))}
    plan = originales.copy()
    for _ in range(int(input())):
        origen, destino = input().split()
        try:
            ruta = str(carpeta / relativa(destino))
        except ValueError:
            print("INVALIDA")
            continue
        if origen not in plan:
            print("FALTA")
        elif origen == ruta:
            print("IGUAL")
        elif ruta in plan:
            print("CHOQUE")
        else:
            plan.remove(origen)
            plan.add(ruta)
            print("PLAN", origen, ruta)
    print("FINAL", " ".join(sorted(originales if args.dry_run else plan)) or "-")

main()
`,
  casos: [
    [["--destino final --dry-run", "2", "a", "b", "2", "a x", "b x"], "PLAN a final/x\nCHOQUE\nFINAL a b"],
    [["--destino final", "1", "a", "2", "a x", "final/x y"], "PLAN a final/x\nPLAN final/x final/y\nFINAL final/y"],
    [["--destino .", "2", "a", "b", "2", "a ./a", "b a"], "IGUAL\nCHOQUE\nFINAL a b"],
    [["--destino ../final"], "USO"],
    [["--destino final", "1", "a", "3", "a ../z", "x b", "a ./b"], "INVALIDA\nFALTA\nPLAN a final/b\nFINAL final/b"],
    [["--destino final", "0", "1", "x /tmp/x"], "INVALIDA\nFINAL -"],
  ],
};

export const git = {
  titulo: "Diagnosticar si una rama se puede integrar por avance rápido",
  reglas: [
    "Un historial de Git se entrega como un grafo acíclico. Lee N y N líneas con el identificador de un commit seguido por sus padres separados por comas, o - para un commit sin padres. Hay hasta dos padres y sus identificadores siempre existen, aunque aparezcan después.",
    "Lee Q y Q pares principal propuesta. Para cada par encuentra los conjuntos de commits alcanzables, incluyendo la punta de cada rama. Cuenta los commits exclusivos de principal y de propuesta, sin duplicar ancestros compartidos.",
    "Emite IGUAL si coinciden las puntas, AVANCE si principal es ancestro de propuesta, ATRAS si propuesta es ancestro de principal, DIVERGEN si comparten historia y SIN BASE si no comparten commits.",
    "En cada línea imprime el estado seguido de los dos conteos, principal primero. Revisa que un commit alcanzado por dos padres cuente solo una vez.",
  ],
  solucionReferencia: `def ancestros(punta: str, historial: dict[str, list[str]]) -> set[str]:
    pendientes = [punta]
    visitados = set()
    while pendientes:
        commit = pendientes.pop()
        if commit not in visitados:
            visitados.add(commit)
            pendientes.extend(historial[commit])
    return visitados

historial = {}
for _ in range(int(input())):
    commit, padres = input().split()
    historial[commit] = [] if padres == "-" else padres.split(",")
for _ in range(int(input())):
    principal, propuesta = input().split()
    a = ancestros(principal, historial)
    b = ancestros(propuesta, historial)
    if principal == propuesta:
        estado = "IGUAL"
    elif principal in b:
        estado = "AVANCE"
    elif propuesta in a:
        estado = "ATRAS"
    else:
        estado = "DIVERGEN" if a & b else "SIN BASE"
    print(estado, len(a - b), len(b - a))
`,
  casos: [
    [["4", "D B,C", "B A", "C A", "A -", "3", "A D", "B C", "D B"], "AVANCE 0 3\nDIVERGEN 1 1\nATRAS 2 0"],
    [["2", "A -", "B -", "1", "A B"], "SIN BASE 1 1"],
    [["3", "C B", "B A", "A -", "2", "C C", "B C"], "IGUAL 0 0\nAVANCE 0 1"],
    [["0", "0"], ""],
    [["4", "D B,A", "B C", "C A", "A -", "1", "D A"], "ATRAS 3 0"],
    [["5", "E B,C", "B A", "C A", "A -", "D A", "1", "D E"], "DIVERGEN 1 3"],
  ],
};

export const synchronization = {
  titulo: "Proteger una transferencia con una sección crítica",
  reglas: [
    "Implementa transferir(ledger, lock, origen, destino, unidades). ledger se comporta como un diccionario y lock como un administrador de contexto. El arnés verifica que TODA lectura y escritura ocurra dentro de un único bloque protegido.",
    "Si origen y destino coinciden, falta una cuenta o el saldo del origen es insuficiente, devuelve False sin escribir. Si es válida, descuenta del origen y acredita al destino antes de liberar el bloqueo. Devuelve True.",
    "Protege dentro del mismo bloque la comprobación y la actualización. Así otro trabajador no puede gastar el saldo comprobado entre ambos pasos. El arnés simula el entrelazado mediante un registro que rechaza accesos fuera del bloqueo.",
    "Para Ejecutar, introduce N, N líneas cuenta saldo, M y M órdenes origen destino unidades. El arnés imprime OK o RECHAZO por orden y luego los saldos por nombre. No leas input() ni imprimas dentro de transferir.",
  ],
  solucionReferencia: `def transferir(ledger, lock, origen, destino, unidades):
    with lock:
        if origen == destino or origen not in ledger or destino not in ledger:
            return False
        saldo = ledger[origen]
        if saldo < unidades:
            return False
        ledger[origen] = saldo - unidades
        ledger[destino] = ledger[destino] + unidades
        return True
`,
  verificador: `class _Bloqueo:
    activo = False
    entradas = 0

    def __enter__(self):
        if self.activo or self.entradas:
            raise RuntimeError("Usa una sola sección crítica")
        self.activo = True
        self.entradas += 1

    def __exit__(self, *error):
        self.activo = False

class _Libro:
    def __init__(self, saldos, lock):
        self._saldos = saldos
        self._lock = lock
        self.escrituras = 0

    def asegurar(self):
        if not self._lock.activo:
            raise RuntimeError("Acceso sin bloqueo")

    def __contains__(self, cuenta):
        self.asegurar()
        return cuenta in self._saldos

    def __getitem__(self, cuenta):
        self.asegurar()
        return self._saldos[cuenta]

    def __setitem__(self, cuenta, saldo):
        self.asegurar()
        self.escrituras += 1
        self._saldos[cuenta] = saldo

saldos = {}
for _ in range(int(input())):
    cuenta, saldo = input().split()
    saldos[cuenta] = int(saldo)
for _ in range(int(input())):
    origen, destino, unidades = input().split()
    lock = _Bloqueo()
    libro = _Libro(saldos, lock)
    ok = transferir(libro, lock, origen, destino, int(unidades))
    if type(ok) is not bool or lock.activo or libro.escrituras != (2 if ok else 0):
        raise RuntimeError("Verifica el resultado y las escrituras de la transferencia")
    print("OK" if ok else "RECHAZO")
for cuenta in sorted(saldos):
    print(cuenta, saldos[cuenta])
`,
  casos: [
    [["2", "A 7", "B 2", "3", "A B 5", "A B 3", "B A 4"], "OK\nRECHAZO\nOK\nA 6\nB 3"],
    [["2", "A 0", "B 3", "2", "B A 3", "B A 1"], "OK\nRECHAZO\nA 3\nB 0"],
    [["2", "B 5", "A 2", "2", "A X 1", "X B 1"], "RECHAZO\nRECHAZO\nA 2\nB 5"],
    [["1", "A 10", "2", "A A 1", "A A 10"], "RECHAZO\nRECHAZO\nA 10"],
    [["0", "1", "X Y 1"], "RECHAZO"],
    [["1", "Z 12", "0"], "Z 12"],
  ],
};
