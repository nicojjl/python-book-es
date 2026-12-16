"""Genera tres escalas reproducibles y verifica sus pautas con HiGHS."""
import argparse
import copy
import itertools
import json
import random
import runpy
from pathlib import Path

import numpy as np

TOOLS = Path(__file__).resolve().parent
DATA = TOOLS.parent / "optimizacion" / "data"
linear = runpy.run_path(str(TOOLS / "verify-optimizacion.py"))["linear"]
SCALES = ("pequena", "mediana", "grande")


def production(rng, scale):
    products, weeks = [(2, 2), (6, 10), (16, 24)][scale]
    demand = [[rng.randint(7, 36) for _ in range(weeks)] for _ in range(products)]
    hours = [rng.randint(1, 3) for _ in range(products)]
    need = [sum(row[t] * hours[i] for i, row in enumerate(demand)) for t in range(weeks)]
    regular = [max(1, int(value * (1.2 if t % 3 != 2 else 0.65))) for t, value in enumerate(need)]
    extra = [max(1, value - regular[t] + products * 6) for t, value in enumerate(need)]
    return dict(demanda=demand, horas_por_unidad=hours, regular=regular, extra=extra,
                costo_regular=[rng.randint(15, 27) for _ in range(products)],
                costo_extra=[rng.randint(28, 44) for _ in range(products)],
                costo_stock=[rng.randint(1, 6) for _ in range(products)],
                stock_inicial=[0] * products, stock_final=[1] * products)


def solve_production(data):
    demand = np.asarray(data["demanda"], dtype=float)
    n, t_count = demand.shape
    size = n * t_count
    costs = np.concatenate([np.repeat(data[key], t_count)
                            for key in ("costo_regular", "costo_extra", "costo_stock")])
    equal, rhs = np.zeros((size, 3 * size)), demand.ravel().copy()
    capacity = np.zeros((2 * t_count, 3 * size))
    for i, t in itertools.product(range(n), range(t_count)):
        j = i * t_count + t
        equal[j, [j, size + j, 2 * size + j]] = [1, 1, -1]
        if t == 0:
            rhs[j] -= data["stock_inicial"][i]
        else:
            equal[j, 2 * size + j - 1] = 1
        capacity[t, j] = capacity[t_count + t, size + j] = data["horas_por_unidad"][i]
    upper = data["regular"] + data["extra"]
    bounds = [(0, None)] * (2 * size)
    bounds += [(data["stock_final"][i] if t == t_count - 1 else 0, None)
               for i, t in itertools.product(range(n), range(t_count))]
    out = linear(costs, capacity, upper, equal, rhs, bounds=bounds)
    x = np.asarray(out["x"])
    if max(np.abs(equal @ x - rhs)) > 1e-7 or max(capacity @ x - upper) > 1e-7:
        raise ValueError("El plan de producción incumple balances o capacidad")
    return {"costo": round(out["z"], 4)}


def network(rng, scale):
    size = [2, 8, 32][scale]
    totals = [rng.randint(10, 70) for _ in range(size)]
    supply = {f"O{i}": value for i, value in enumerate(totals)}
    demand = {f"D{i}": value for i, value in enumerate(totals)}
    hubs = [f"H{i}" for i in range(size)]
    arcs = []
    for i in range(size):
        for j in range(size):
            if scale == 2 and j != i and rng.random() > .45:
                continue
            arcs.append([f"O{i}", f"H{j}", rng.randint(2, 10), totals[i] + rng.randint(0, 10)])
            arcs.append([f"H{i}", f"D{j}", rng.randint(3, 12), totals[j] + rng.randint(0, 10)])
        arcs.append([f"O{i}", f"D{i}", rng.randint(20, 30), totals[i]])
    return dict(oferta=supply, demanda=demand, hubs=hubs, arcos=arcs)


def solve_network(data):
    arcs = data["arcos"]
    balance = {node: -value for node, value in data["oferta"].items()}
    balance.update({node: 0 for node in data["hubs"]})
    balance.update(data["demanda"])
    incidence = np.asarray([[int(v == node) - int(u == node) for u, v, _, _ in arcs] for node in balance])
    limits = [cap for _, _, _, cap in arcs]
    out = linear([cost for _, _, cost, _ in arcs], eq=incidence, rhs=list(balance.values()),
                 bounds=[(0, cap) for cap in limits])
    x = np.asarray(out["x"])
    if not np.allclose(incidence @ x, list(balance.values()), atol=1e-7) or max(x - limits) > 1e-7:
        raise ValueError("El flujo incumple balances o capacidad")
    return {"costo": round(out["z"], 4)}


def services(rng, scale):
    n = [3, 9, 23][scale]
    crews = n + [0, 2, 4][scale]
    costs = [[rng.randint(25, 110) if i == j or rng.random() > .28 else None
              for j in range(n)] for i in range(crews)]
    fixed = [rng.randint(70, 150) for _ in range(crews)]
    tour = list(range(n + 1))
    rng.shuffle(tour)
    ring = {frozenset((u, v)) for u, v in zip(tour, tour[1:] + tour[:1])}
    distance = [[0] * (n + 1) for _ in range(n + 1)]
    for i, j in itertools.combinations(range(n + 1), 2):
        distance[i][j] = distance[j][i] = rng.randint(4, 10) if frozenset((i, j)) in ring else rng.randint(40, 85)
    return dict(costo_fijo=fixed, asignacion=costs, kilometros=distance)


def solve_services(data):
    costs, fixed, distance = data["asignacion"], data["costo_fijo"], data["kilometros"]
    crews, jobs = len(fixed), len(costs[0])
    size = crews * jobs
    matrix = np.zeros((crews + jobs, size))
    weights, bounds = [], []
    for i, j in itertools.product(range(crews), range(jobs)):
        k = i * jobs + j
        matrix[i, k] = matrix[crews + j, k] = 1
        weights.append((costs[i][j] or 0) + fixed[i])
        bounds.append((0, int(costs[i][j] is not None)))
    matching = linear(weights, matrix[:crews], [1] * crews, matrix[crews:], [1] * jobs,
                      bounds=bounds, integer=[1] * size)
    coverage = matrix @ matching["x"]
    if max(coverage[:crews]) > 1 + 1e-7 or not np.allclose(coverage[crews:], 1, atol=1e-7):
        raise ValueError("La cobertura de las órdenes no es uno a uno")

    n = len(distance)
    arcs = [(i, j) for i, j in itertools.product(range(n), repeat=2) if i != j]
    index = {arc: i for i, arc in enumerate(arcs)}
    m = len(arcs)
    c = [distance[i][j] for i, j in arcs] + [0] * (n - 1)
    degree = np.zeros((2 * n, len(c)))
    for (i, j), k in index.items():
        degree[i, k] = degree[n + j, k] = 1
    mtz = np.zeros(((n - 1) * (n - 2), len(c)))
    for row, (i, j) in enumerate(itertools.permutations(range(1, n), 2)):
        mtz[row, [m + i - 1, m + j - 1, index[i, j]]] = [1, -1, n - 1]
    route = linear(c, mtz, [n - 2] * len(mtz), degree, [1] * (2 * n),
                   bounds=[(0, 1)] * m + [(1, n - 1)] * (n - 1),
                   integer=[1] * m + [0] * (n - 1))
    successor = {i: j for (i, j), k in index.items() if route["x"][k] > 0.5}
    visited, current = set(), 0
    while current not in visited:
        visited.add(current)
        current = successor[current]
    if current != 0 or len(visited) != n:
        raise ValueError("El recorrido no forma un único ciclo desde la base")
    return {"costo": round(matching["z"], 4), "distancia": round(route["z"], 4)}


def dirty_data(project, source):
    data = copy.deepcopy(source)
    if project == "p1":
        data["demanda"][0][0] = None
        return data, "Pide confirmar la demanda de la primera semana. Explicita cómo reportarías una estimación y su efecto en factibilidad."
    if project == "p2":
        data["arcos"][0][3] = -1
        return data, "Investiga la capacidad negativa del primer arco. Documenta si lo cierras provisionalmente o repones un valor confirmado."
    data["kilometros"][0][1] = None
    return data, "Confirma el tramo faltante. No interpretes la falta de dato como distancia cero."


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    check = parser.parse_args().check
    for number, (generate, solve) in enumerate([
        (production, solve_production), (network, solve_network), (services, solve_services),
    ], 1):
        project = f"p{number}"
        instances = []
        for scale, label in enumerate(SCALES):
            seed = 30625 + 100 * number + scale
            data = generate(random.Random(seed), scale)
            instances.append({"escala": label, "semilla": seed, "datos": data, "pauta": solve(data)})
        dirty, prompt = dirty_data(project, instances[0]["datos"])
        instances.append({"escala": "dato_sucio", "semilla": instances[0]["semilla"], "datos": dirty,
                          "decision_solicitada": prompt, "pauta": {"estado": "requiere_validacion"}})
        path = DATA / f"{project}-instancias.json"
        snapshot = json.dumps({"proyecto": project.upper(), "instancias": instances},
                              ensure_ascii=False, separators=(",", ":")) + "\n"
        if check:
            if path.read_text(encoding="utf-8") != snapshot:
                raise SystemExit(f"{path.name} difiere de la generación y resolución con HiGHS.")
        else:
            path.write_bytes(snapshot.encode("utf-8"))
        print(f"{project.upper()} · 3 instancias resueltas y 1 caso de validación de datos.")


if __name__ == "__main__":
    main()
