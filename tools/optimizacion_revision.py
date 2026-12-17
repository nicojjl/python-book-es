"""Witnesses for qualitative Optimización answers, using exact arithmetic."""
from fractions import Fraction as F
from itertools import permutations, product


def unit_balance():
    stock, production, pallets = F(40), F(12), F(2)
    boxes_per_pallet = F(10)
    return stock + production - pallets * boxes_per_pallet == 32


def ranking():
    feasible = [(1, 0), (0, 1)]
    costs = {plan: sum(F(x) * c for x, c in zip(plan, (2, 5))) for plan in feasible}
    return len(costs) == 2 and min(costs, key=costs.get) == (1, 0) and costs[(0, 1)] == 5


def conservation():
    entering, leaving = (2, 3), (1, 4)
    net = sum(map(F, entering)) - sum(map(F, leaving))
    return net == 0 and sum(entering + leaving) != 0 and 4 - 5 < 0 < 6 - 5


def rectangular(people, tasks):
    assignments = list(permutations(range(people), tasks))
    return bool(assignments) and people - len(assignments[0]) == people - tasks


def disconnected_tour():
    successors = {1: 2, 2: 1, 3: 4, 4: 5, 5: 3}
    degrees_pass = set(successors) == set(successors.values())
    reached = {1}
    node = successors[1]
    while node not in reached:
        reached.add(node)
        node = successors[node]
    return degrees_pass and reached == {1, 2} and len(reached) < len(successors)


def interrupted():
    incumbent = F(140)
    return min(incumbent, F(130)) < incumbent == min(incumbent, F(150))


def sunk():
    base = [F(12) * quantity for quantity in [10, 20]]
    with_sunk = [cost + F(500) for cost in base]
    return with_sunk[1] - with_sunk[0] == base[1] - base[0]


def implication(direction):
    accepted = {(a, b) for a, b in product([0, 1], repeat=2)
                if (b <= a if direction == "2-to-1" else a <= b)}
    expected = {(0, 0), (1, 1), (1, 0) if direction == "2-to-1" else (0, 1)}
    limit = F(17)
    return accepted == expected and limit * 0 == 0 and limit * 1 == limit


def relaxation(cap, fixed):
    # This witness compares the same positive shipment in the integral and relaxed models.
    flow = F(cap, 2)
    y = flow / cap
    return 0 < y < 1 and fixed * y < fixed and cap * y == flow


def optional_tasks():
    people, tasks = 3, 4
    by_size = [len(list(permutations(range(tasks), k))) for k in range(people + 1)]
    return all(by_size) and max(k for k, count in enumerate(by_size) if count) == 3 < tasks


def scheduling():
    # Enumerate two discrete start domains with duration 2 and 3.
    csp = {(a, b) for a, b in product(range(5), repeat=2) if a + 2 <= b or b + 3 <= a}
    two_orders = {(a, b) for before in [True, False] for a, b in product(range(5), repeat=2)
                  if (a + 2 <= b if before else b + 3 <= a)}
    return csp == two_orders and (0, 2) in csp and (1, 2) not in csp


def defence():
    return implication("2-to-1") and sunk() and relaxation(40, 90)


WITNESSES = {
    "O1-CON-01": (unit_balance, ("restar la demanda", "misma unidad")),
    "O1-FOR-01": (ranking, ("conserva las restricciones", "min Z")),
    "O8-CON-01": (conservation, ("restar salidas", "sin acumulación")),
    "O9-FOR-01": (lambda: rectangular(4, 3), ("filas de técnicos <= 1", "columnas de tareas = 1")),
    "O10-CON-01": (disconnected_tour, ("los grados se cumplen", "dos ciclos desconectados")),
    "O11-CON-01": (interrupted, ("plan factible", "cota")),
    "O12-CON-01": (sunk, ("pasado", "no puede cambiar ese gasto")),
    "O12-FOR-01": (lambda: relaxation(30, 90), ("pl continua", "milp")),
    "C1-A-4": (ranking, ("csp", "más caro")),
    "C1-B-4": (ranking, ("csp", "sin comparar")),
    "C4-A-1": (lambda: implication("2-to-1"), ("x_i<=m_i y_i", "y_2<=y_1")),
    "C4-B-1": (lambda: implication("1-to-2"), ("x_j<=k_j y_j", "y_1<=y_2")),
    "C5-A-4": (lambda: relaxation(50, 100), ("milp", "cota inferior")),
    "C5-B-4": (lambda: relaxation(70, 150), ("milp", "cota inferior")),
    "C6-A-1": (conservation, ("x_{o1,h}+x_{o2,h}", "-(x_{h,d1}+x_{h,d2})=0")),
    "C6-A-4": (lambda: rectangular(5, 3), ("filas <=1", "columnas =1")),
    "C6-B-1": (conservation, ("x_{n1,r}+x_{n2,r}", "-(x_{r,s1}+x_{r,s2})=0")),
    "C6-B-4": (optional_tasks, ("transporte unitario", "a lo más una")),
    "C7-A-4": (defence, ("arranque binario", "gasto hundido")),
    "C7-B-4": (scheduling, ("inicios discretos", "precedencias", "nooverlap")),
}


def verify_qualitative_items(items, find_option):
    by_id = {item["id"]: item for item in items if item.get("verificacion", {}).get("revisionManual")}
    if by_id.keys() != WITNESSES.keys():
        raise ValueError("Los ítems de revisión cualitativa y sus testigos no coinciden")
    for identifier, (check, evidence) in WITNESSES.items():
        option = find_option(by_id[identifier]).casefold()
        if not check() or any(fragment.casefold() not in option for fragment in evidence):
            raise ValueError(f"{identifier}: no cumple el testigo exacto o falta evidencia textual")
    return len(by_id)
