"""Experimentos reproducibles de simplex y formulaciones de activación."""
from fractions import Fraction
import json

import numpy as np
from scipy import __version__ as scipy_version
from scipy.optimize import Bounds, LinearConstraint, milp


def beale(bland):
    # Última columna = lado derecho; última fila = objetivo con costos negados.
    rows = [
        ["1/2", "-11/2", "-5/2", "9", "1", "0", "0", "0"],
        ["1/2", "-3/2", "-1/2", "1", "0", "1", "0", "0"],
        ["1", "0", "0", "0", "0", "0", "1", "1"],
        ["-10", "57", "9", "24", "0", "0", "0", "0"],
    ]
    tableau = [[Fraction(value) for value in row] for row in rows]
    basis = [4, 5, 6]
    seen = {tuple(basis)}
    trace = []
    for _ in range(20):
        improving = [j for j in range(7) if tableau[-1][j] < 0]
        if not improving:
            return {"cycles": False, "trace": trace, "objective": str(tableau[-1][-1])}
        entering = min(improving) if bland else min(improving, key=lambda j: tableau[-1][j])
        ratios = [(tableau[i][-1] / row[entering], basis[i], i)
                  for i, row in enumerate(tableau[:-1]) if row[entering] > 0]
        ratio, departing, row_index = min(ratios)
        pivot_row = [value / tableau[row_index][entering] for value in tableau[row_index]]
        tableau = [
            pivot_row if i == row_index else [a - row[entering] * b for a, b in zip(row, pivot_row)]
            for i, row in enumerate(tableau)
        ]
        basis[row_index] = entering
        trace.append({"enters": entering + 1, "leaves": departing + 1, "ratio": str(ratio)})
        if tuple(basis) in seen:
            return {"cycles": True, "trace": trace, "objective": str(tableau[-1][-1])}
        seen.add(tuple(basis))
    raise AssertionError("No se alcanzó una base repetida u óptima")


def big_m(link_caps):
    physical = [8, 6, 5]
    # Variables [x_A, x_B, x_C, y_A, y_B, y_C].
    rows = np.zeros((4, 6))
    for i, maximum in enumerate(link_caps):
        rows[i, i] = 1
        rows[i, i + 3] = -maximum
    rows[3, :3] = 1
    bounds = Bounds([0] * 6, physical + [1] * 3)
    constraints = LinearConstraint(rows, [-np.inf] * 3 + [10], [0] * 3 + [10])
    cost = [0, 0, 0, 15, 12, 10]
    relaxed = milp(cost, bounds=bounds, constraints=constraints)
    integer = milp(cost, integrality=[0, 0, 0, 1, 1, 1], bounds=bounds,
                   constraints=constraints, options={"presolve": False})
    assert relaxed.success and integer.success
    return {"relaxation": round(relaxed.fun, 6), "integer": round(integer.fun, 6),
            "root_gap": round((integer.fun - relaxed.fun) / integer.fun, 6),
            "nodes": integer.mip_node_count, "final_gap": integer.mip_gap}


def experiments():
    greedy, bland = beale(False), beale(True)
    loose, tight = big_m([100, 100, 100]), big_m([8, 6, 5])
    assert greedy["cycles"] and len(greedy["trace"]) == 6 and greedy["objective"] == "0"
    assert not bland["cycles"] and bland["objective"] == "1"
    assert loose["relaxation"] == 1.1 and tight["relaxation"] == 19
    assert loose["integer"] == tight["integer"] == 22
    assert loose["root_gap"] > tight["root_gap"] and loose["final_gap"] == tight["final_gap"] == 0
    return {"scipy": scipy_version, "dantzig": greedy, "bland": bland, "loose": loose, "tight": tight}


if __name__ == "__main__":
    print(json.dumps(experiments(), indent=2))
