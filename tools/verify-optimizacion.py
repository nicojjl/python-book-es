"""Reproduce los modelos de las evaluaciones de Optimización con HiGHS."""
import csv
import itertools
import json
import math
import re
import subprocess
from pathlib import Path

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp

DATA = Path(__file__).resolve().parents[1] / "optimizacion" / "data"


def load(name):
    return json.loads((DATA / f"{name}.json").read_text(encoding="utf-8"))


def rows(name):
    with (DATA / f"{name}.csv").open(encoding="utf-8", newline="") as stream:
        return list(csv.DictReader(stream))


def linear(c, a=(), b=(), eq=(), rhs=(), *, sense="min", bounds=None, integer=()):
    c = np.asarray(c, dtype=float)
    costs = -c if sense == "max" else c
    bounds = bounds if bounds is not None else [(0, None)] * len(c)
    if integer:
        constraints = []
        if len(a):
            constraints.append(LinearConstraint(a, -np.inf, b))
        if len(eq):
            constraints.append(LinearConstraint(eq, rhs, rhs))
        upper = [math.inf if hi is None else hi for _, hi in bounds]
        result = milp(costs, integrality=integer, constraints=constraints,
                      bounds=Bounds([lo for lo, _ in bounds], upper))
    else:
        result = linprog(costs, A_ub=a if len(a) else None, b_ub=b if len(b) else None,
                         A_eq=eq if len(eq) else None, b_eq=rhs if len(rhs) else None,
                         bounds=bounds, method="highs")
    if result.status == 2:
        return {"estado": "infactible"}
    if result.status == 3:
        return {"estado": "no acotado"}
    if not result.success:
        raise ValueError(result.message)
    return {"estado": "optimo", "x": result.x.tolist(), "z": float(c @ result.x)}


def probe(a, b, x, c=None):
    slack = np.asarray(b) - np.asarray(a) @ x
    result = {"holguras": slack.tolist(), "factible": bool(np.all(slack >= -1e-8) and min(x) >= 0)}
    if c is not None:
        result["z"] = float(np.dot(c, x))
    return result


def assignment(costs):
    candidates = []
    for perm in itertools.permutations(range(len(costs))):
        values = [row[col] for row, col in zip(costs, perm)]
        if None not in values:
            candidates.append((sum(values), perm))
    if not candidates:
        return {"estado": "infactible"}
    best = min(candidates)
    return {"estado": "optimo", "z": best[0], "asignacion": [j + 1 for j in best[1]],
            "optimos": sum(value == best[0] for value, _ in candidates)}


def transport(supply, demand, costs, caps):
    m, n = len(supply), len(demand)
    supply_rows = [[int(i == k) for i in range(m) for _ in range(n)] for k in range(m)]
    demand_rows = [[int(j == k) for _ in range(m) for j in range(n)] for k in range(n)]
    result = linear(sum(costs, []), supply_rows, supply, demand_rows, demand,
                    bounds=[(0, cap) for cap in sum(caps, [])])
    if result["estado"] == "optimo":
        result["sobrante"] = (np.asarray(supply) - np.asarray(supply_rows) @ result["x"]).tolist()
    return result


def dispatch(capacity, variable, fixed, demand, requires=(), relax=False):
    n = len(capacity)
    a, b = [[-1] * n + [0] * n], [-demand]
    for i, cap in enumerate(capacity):
        row = [0] * (2 * n)
        row[i], row[n + i] = 1, -cap
        a.append(row)
        b.append(0)
    for child, parent in requires:
        row = [0] * (2 * n)
        row[n + child], row[n + parent] = 1, -1
        a.append(row)
        b.append(0)
    return linear(variable + fixed, a, b, bounds=[(0, cap) for cap in capacity] + [(0, 1)] * n,
                  integer=[] if relax else [0] * n + [1] * n)


def inventory(initial, production, demand, unit_cost=0, holding=0):
    stocks = list(itertools.accumulate((p - d for p, d in zip(production, demand)), initial=initial))[1:]
    return {"stock": stocks, "z": unit_cost * sum(production) + holding * sum(stocks)}


def pivot(a, b, c, entering=None):
    entering = c.index(max(c)) if entering is None else entering
    limiting = [(bi / row[entering], i) for i, (row, bi) in enumerate(zip(a, b)) if row[entering] > 0]
    value, leaving = min(limiting)
    x = [0] * len(c)
    x[entering] = value
    return {"entra": entering + 1, "sale": leaving + 1, "x": x, **probe(a, b, x, c)}


def schedule(domains, different=False, precedences=(), excluded=(), duration=None):
    allowed = []
    for values in itertools.product(*domains):
        if different and len(set(values)) != len(values):
            continue
        if any(values[j] < values[i] + gap for i, j, gap in precedences):
            continue
        if any(values[i] == value for i, value in excluded):
            continue
        allowed.append(values)
    if duration:
        return {"z": min(max(x + d for x, d in zip(values, duration)) for values in allowed),
                "admisibles": [list(values) for values in allowed]}
    return {"admisibles": [list(values) for values in allowed]}


def project_p1(capacity_week3=None, extra_multiplier=1):
    items = rows("p1-andescircuits")
    config = load("p1-andescircuits")
    keys = [(r["producto"], int(r["semana"])) for r in items]
    n = len(keys)
    costs = [float(r["costo_reg_usd"]) for r in items]
    costs += [float(r["costo_extra_usd"]) * (extra_multiplier if t == 3 else 1)
              for r, (_, t) in zip(items, keys)]
    costs += [float(r["costo_inv_usd"]) for r in items]
    balances, rhs = [], []
    for i, (product, week) in enumerate(keys):
        row = [0] * (3 * n)
        row[i], row[n + i], row[2 * n + i] = 1, 1, -1
        if week > 1:
            row[2 * n + keys.index((product, week - 1))] = 1
        balances.append(row)
        rhs.append(int(items[i]["demanda"]) - (config["inventarioInicial"][product] if week == 1 else 0))
    capacities, hours = [], []
    for offset, key in enumerate(("capacidadRegularHorasPorSemana", "capacidadExtraHorasPorSemana")):
        for week in range(1, 5):
            row = [0] * (3 * n)
            for i, (_, t) in enumerate(keys):
                if week == t:
                    row[offset * n + i] = float(items[i]["horas_por_unidad"])
            capacities.append(row)
            hours.append(capacity_week3 if offset == 0 and week == 3 and capacity_week3 is not None else config[key])
    bounds = [(0, None)] * (2 * n)
    bounds += [(config["stockSeguridadFinal"][p] if t == 4 else 0, None) for p, t in keys]
    result = linear(costs, capacities, hours, balances, rhs, bounds=bounds)
    if result["estado"] == "optimo":
        used = np.asarray(capacities) @ result["x"]
        result.update(regular=used[:4].tolist(), extra=used[4:].tolist())
    return result


def project_p2(cut=None, demand_d3=None):
    config = load("p2-telered")
    arcs = [r for r in rows("p2-telered") if r["estado"] == "activo"]
    demand = dict(config["demandas"])
    if demand_d3 is not None:
        demand["D3"] = demand_d3
    balance = {k: -v for k, v in config["ofertas"].items()}
    balance.update({k: 0 for k in config["hubs"]})
    balance.update(demand)
    matrix = [[int(r["destino"] == k) - int(r["origen"] == k) for r in arcs] for k in balance]
    bounds = [(0, 0 if [r["origen"], r["destino"]] == cut else int(r["capacidad_max"])) for r in arcs]
    return linear([int(r["costo_usd_unidad"]) for r in arcs], eq=matrix, rhs=list(balance.values()), bounds=bounds)


def project_p3(inactive=None):
    config = load("p3-servitec")
    matrix = {(r["cuadrilla"], r["orden"]): r for r in rows("p3-servitec")}
    costs = [[int(r["costo_fijo_turno"]) + int(r["costo_asignacion"])
              if r["compatible"] == "1" and crew != inactive else None
              for order in config["ordenes"] for r in [matrix[crew, order]]] for crew in config["cuadrillas"]]
    result = assignment(costs)
    if result["estado"] == "optimo":
        distances = config["matrizDistanciasKm"]
        tours = [(0, *order, 0) for order in itertools.permutations(range(1, len(distances)))]
        result["distancia"] = min(sum(distances[i][j] for i, j in zip(tour, tour[1:])) for tour in tours)
    return result


def system(a, b, c):
    point = np.linalg.solve(a, b)
    return {"x": point.tolist(), "z": float(np.dot(c, point))}


def standard(a, b):
    return {"a_eq": np.column_stack([a, np.eye(len(b), dtype=int)]).tolist(), "rhs": b}


def segment(a, b, c, endpoints):
    optimum = linear(c, a, b, sense="max")
    return {"z": optimum["z"], "extremos": [float(np.dot(c, x)) for x in endpoints]}


def bounds_result(lower, upper):
    return {"brecha": upper - lower, "optimo_certificado": math.isclose(lower, upper)}


def branch(sense, incumbent, bounds, integer_values=()):
    comparator = min if sense == "min" else max
    incumbent = comparator([incumbent, *integer_values])
    return {"incumbente": incumbent, "podados": [i for i, bound in enumerate(bounds)
            if comparator(incumbent, bound) == incumbent]}


def coefficients(c, a, b):
    return {"c": [-x for x in c], "a": [[-x for x in row] for row in a], "b": [-x for x in b]}


def dispatch_pair(before, after, capacity, variable, fixed=None, requires=()):
    fixed = [0] * len(capacity) if fixed is None else fixed
    original = dispatch(capacity[:len(before[0])], variable[:len(before[0])], fixed[:len(before[0])],
                        before[1], requires)
    changed = dispatch(capacity, variable, fixed, after, requires)
    return {"antes": original["z"], "despues": changed["z"], "diferencia": changed["z"] - original["z"],
            "x": changed["x"]}


def no_overlap(domain, durations):
    first, second = durations
    return {"pares": sum(a + first <= b or b + second <= a
                        for a, b in itertools.product(domain, repeat=2))}


def tsp(costs):
    size = len(costs)
    tours = ((0, *permutation, 0) for permutation in itertools.permutations(range(1, size)))
    exact = min(sum(costs[i][j] for i, j in zip(tour, tour[1:])) for tour in tours)
    relaxed = assignment([[None if i == j else cost for j, cost in enumerate(row)] for i, row in enumerate(costs)])
    return {"z": exact, "relajacion": relaxed["z"]}


def arithmetic(expression):
    import ast
    import operator
    from fractions import Fraction

    operations = {
        ast.Add: operator.add, ast.Sub: operator.sub,
        ast.Mult: operator.mul, ast.Div: operator.truediv,
    }

    def evaluate(node):
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            return Fraction(str(node.value))
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub):
            return -evaluate(node.operand)
        if isinstance(node, ast.BinOp) and type(node.op) in operations:
            return operations[type(node.op)](evaluate(node.left), evaluate(node.right))
        raise ValueError("operación aritmética no admitida")

    return {"valor": float(evaluate(ast.parse(expression, mode="eval").body))}


METHODS = {
    "aritmetica_exacta": arithmetic,
    "tsp": tsp,
    "no_solape": no_overlap,
    "particion": lambda value: {"inferior": math.floor(value), "superior": math.ceil(value)},
    "dfj": lambda size: {"limite": size - 1},
    "pl": linear, "comprobar_plan": probe, "asignacion": assignment, "transporte": transport,
    "despacho": dispatch, "inventario": inventory, "pivote": pivot, "horarios": schedule,
    "proyecto_p1": project_p1, "proyecto_p2": project_p2, "proyecto_p3": project_p3,
    "sistema": system, "forma_estandar": standard, "segmento_optimo": segment,
    "cotas": bounds_result, "poda": branch, "signos_linprog": coefficients,
    "comparar_despacho": dispatch_pair,
}


def equal(actual, expected):
    if isinstance(expected, bool):
        return actual is expected
    if isinstance(expected, (int, float)):
        return math.isclose(actual, expected, abs_tol=1e-7, rel_tol=1e-8)
    if isinstance(expected, list):
        return len(actual) == len(expected) and all(equal(a, e) for a, e in zip(actual, expected))
    return actual == expected


def normalized(text):
    return re.sub(r"\s+", "", text.lower().replace("→", "->").replace("≤", "<=").replace("≥", ">="))


def texts(item):
    options = item.get("opciones", item.get("escenarioNuevo", {}).get("opciones", []))
    correct = [option["texto"] for option in options if option.get("esCorrecta", option.get("credito") == 1)]
    if len(correct) != 1:
        raise ValueError(f"se esperaba una opción de crédito completo, hay {len(correct)}")
    reference = item.get("solucionDesarrollada", item.get("solucion", ""))
    if not reference:
        reference = " ".join(item["guia"].values())
    return {"opcion": correct[0], "solucion": reference}


def verify_case(case):
    actual = METHODS[case["metodo"]](**case["parametros"])
    for key, value in case["resultado"].items():
        if key not in actual or not equal(actual[key], value):
            raise ValueError(f"{case['metodo']}.{key}: calculado {actual.get(key)!r}, publicado {value!r}")


def verify(item):
    spec = item.get("verificacion")
    if not spec:
        raise ValueError("falta declarar verificacion")
    if spec.get("revisionManual"):
        print(f"MANUAL {item.get('id')}: {spec['revisionManual']}")
        return False
    for case in spec["casos"]:
        verify_case(case)
    development = item.get("desarrollo", {})
    if development.get("tipo") == "numerica":
        result = spec["casos"][0]["resultado"]
        for part in development["resultadoVerificado"].split("."):
            result = result[int(part)] if isinstance(result, list) else result[part]
        if not math.isclose(result, development["respuesta"], abs_tol=development["tolerancia"]):
            raise ValueError("la respuesta numérica del control no coincide con el resultado verificado")
    for field, body in texts(item).items():
        fragments = spec["evidencia"][field]
        if not fragments or any(normalized(token) not in normalized(body) for token in fragments):
            raise ValueError(f"la {field} no contiene la evidencia verificada {fragments}")
    return True


def verify_minilabs():
    verified = 0
    for code, lab in load("mini-labs").items():
        try:
            scope = {}
            exec(compile(lab["solution"], f"mini-lab/{code}", "exec"), scope)
            for case in lab["visible"] + lab["hidden"]:
                if not equal(scope["resolver"](*case["args"]), case["expected"]):
                    raise ValueError(f"la solución de referencia discrepa en {case}")
                verified += 1
        except (KeyError, TypeError, ValueError) as error:
            raise ValueError(f"{code}: {error}") from error
    return verified


def verify_variants():
    script = Path(__file__).with_name("test-optimizacion-fase32.mjs")
    fixtures = json.loads(subprocess.check_output(["node", str(script), "--fixtures"], encoding="utf-8"))
    for case in fixtures:
        actual = METHODS[case["method"]](**case["check"])
        value = actual
        for field in case.get("resultPath", ["z"]):
            value = value[field]
        if "remaining" in case:
            value = case["remaining"] - len(value)
        if not equal(value, case["answer"]):
            raise ValueError(f"{case['skill']}: {case['prompt']} · calculado {value}, publicado {case['answer']}")
        params = case["check"]
        if case["skill"] == "slack":
            point = params["x"]
            solution = linear(params["c"], params["a"], params["b"], bounds=[(x, x) for x in point])
            value = solution["z"]
        if case["skill"] == "pivot":
            direction = [[row[0]] for row in params["a"]]
            value = linear([1], direction, params["b"], sense="max")["z"]
        if case["skill"] == "assignment":
            matrix = params["costs"]
            n = len(matrix)
            rows = [[int(k == i) for i in range(n) for _ in range(n)] for k in range(n)]
            cols = [[int(k == j) for _ in range(n) for j in range(n)] for k in range(n)]
            value = linear(sum(matrix, []), eq=rows + cols, rhs=[1] * (2 * n),
                           integer=[1] * (n * n), bounds=[(0, 1)] * (n * n))["z"]
        if not equal(value, case["answer"]):
            raise ValueError(f"{case['skill']}: HiGHS discrepa de la respuesta publicada")

    return len(fixtures)


def verify_proof_examples():
    from fractions import Fraction

    middle = (Fraction(0) + Fraction(4)) / 2
    if 0 <= middle <= 1 or 3 <= middle <= 4:
        raise ValueError("Prueba de convexidad: el punto medio pertenece a la unión")
    result = linear([1, 1], [[1, 1]], [4], sense="max")
    if not equal(result["z"], 4) or 2 + 2 != result["z"]:
        raise ValueError("El punto interior de la arista no alcanza el valor óptimo")
    degenerate = pivot([[1, 0], [1, 1]], [0, 2], [1, 0])
    if degenerate["x"] != [0, 0] or degenerate["z"] != 0 or degenerate["sale"] != 1:
        raise ValueError("El pivote degenerado no conserva el punto y el objetivo")
    print("Demostraciones: contraejemplos de convexidad, vértices y degeneración verificados.")


def verify_telematics_case():
    costs = [8, 4, 5, 12, 6]
    for scenario in load("caso-telematico")["scenarios"]:
        direct, cap_a, cap_b = scenario["caps"]
        actual = linear(costs, [[0, 1, 0, -cap_a, 0], [0, 0, 1, 0, -cap_b]], [0, 0],
                        [[1, 1, 1, 0, 0]], [12], bounds=[
                            (0, direct), (0, cap_a), (scenario["minimumB"], cap_b), (0, 1), (0, 1),
                        ], integer=[0, 0, 0, 1, 1])
        if actual.get("z") != scenario["cost"]:
            raise ValueError(f"El escenario telemático {scenario['label']} no coincide con HiGHS")
    print("Caso telemático: cuatro decisiones contrastadas con HiGHS.")


def verify_branch_comparison():
    script = Path(__file__).with_name("test-optimizacion-fase35.mjs")
    fixtures = json.loads(subprocess.check_output(["node", str(script), "--fixtures"], encoding="utf-8"))
    for case in fixtures:
        result = linear([8, 5], [[1, 1], [9, 5]], [case["cap"], 45],
                        sense="max", integer=[1, 1])
        if not equal(result["z"], case["incumbent"]):
            raise ValueError(f"Ramas y cotas: HiGHS discrepa en {case['cap']}")
    print(f"Ramificación: {len(fixtures)} estrategias contrastadas con el MILP de HiGHS.")


def verify_duality():
    c = [-4, -3]
    a = [[2, 1], [1, 1]]
    for b, solution, objective in (
        ([8, 5], [3, 2], 18), ([5, 5], [0, 5], 15), ([10, 5], [5, 0], 20),
        ([11, 5], [5, 0], 20), ([8, 4], [4, 0], 16), ([8, 8], [0, 8], 24),
    ):
        result = linprog(c, A_ub=a, b_ub=b, method="highs")
        if not result.success or not equal(result.x.tolist(), solution) or not equal(-result.fun, objective):
            raise ValueError(f"Dualidad: HiGHS discrepa en el escenario {b}")
        if b == [8, 5] and not equal((-result.ineqlin.marginals).tolist(), [1, 2]):
            raise ValueError("Dualidad: difiere el signo o valor de los precios sombra")
    dual = linprog([8, 5], A_ub=[[-2, -1], [-1, -1]], b_ub=[-4, -3], method="highs")
    if not dual.success or not equal(dual.x.tolist(), [1, 2]) or not equal(dual.fun, 18):
        raise ValueError("El certificado dual no coincide")
    print("Dualidad: seis escenarios y certificado dual comprobados con HiGHS.")


def main():
    from optimizacion_experimentos import experiments
    experiments()
    verify_duality()
    verify_proof_examples()
    verify_branch_comparison()
    verify_telematics_case()
    items = load("ejercicios-bank")["exercises"]
    items += [q for ctrl in load("controles")["controls"] for group in ctrl["versions"].values() for q in group]
    items += [q for version in load("certamen-final")["versions"].values() for q in version["problemas"]]
    items += load("proyectos")["projects"]
    from optimizacion_revision import verify_qualitative_items
    witnessed = verify_qualitative_items(items, lambda item: texts(item)["opcion"])
    print(f"Revisión cualitativa: {witnessed} testigos exactos y respuestas publicadas contrastadas.")
    automated, errors = 0, []
    for item in items:
        try:
            automated += verify(item)
        except (KeyError, TypeError, ValueError) as error:
            errors.append(f"{item.get('id')}: {error}")
    manual = len(items) - automated - len(errors)
    sequences = 0
    for module in load("catalog")["modules"]:
        for lesson in module["lessons"]:
            if "sequence" not in lesson:
                continue
            for stage in ("full", "guided", "new"):
                try:
                    verify_case(lesson["sequence"][stage]["verificacion"])
                    sequences += 1
                except (KeyError, TypeError, ValueError) as error:
                    errors.append(f"{lesson['code']}/{stage}: {error}")
    for control in load("catalog")["controls"]:
        for check in control["retrievalChecks"]:
            try:
                verify_case(check["verificacion"])
            except (KeyError, TypeError, ValueError) as error:
                errors.append(f"{check['id']}: {error}")
    for task in load("encargos")["cases"]:
        total = task["total"]
        ca, cb = task["costs"]
        (amin, amax), (bmin, bmax) = task["bounds"]
        direct = linear([ca, cb], eq=[[1, 1]], rhs=[total], bounds=task["bounds"],
                        sense=task["sense"], integer=[1, 1])
        reduced = linear([ca - cb], bounds=[(max(amin, total - bmax), min(amax, total - bmin))],
                         sense=task["sense"], integer=[1])
        recovered = [reduced["x"][0], total - reduced["x"][0]]
        if not equal(direct["x"], task["reference"]) or not equal(recovered, task["reference"]) or (
            not equal(direct["z"], task["objective"]) or not equal(reduced["z"] + cb * total, task["objective"])
        ):
            errors.append(f"{task['id']}: las dos formulaciones deben recuperar la referencia.")
    print("Modelado desde cero: 12 casos comprobados con las dos formulaciones.")
    print(f"Variantes paramétricas: {verify_variants()} respuestas comprobadas.")
    print(f"Mini-labs: {verify_minilabs()} casos visibles y adicionales verificados.")
    print(f"Secuencias didácticas: {sequences} ejemplos verificados.")
    print(f"Verificación de Optimización: {automated}/{len(items)} automatizados · {manual} revisión manual.")
    for error in errors:
        print(f"ERROR {error}")
    return bool(errors)


if __name__ == "__main__":
    raise SystemExit(main())
