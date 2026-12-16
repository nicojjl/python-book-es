(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function isFiniteVec(vec, len) {
    return Array.isArray(vec) && vec.length === len && vec.every((v) => typeof v === "number" && Number.isFinite(v));
  }

  function validateLPOrMILP(problem, x, zUser) {
    const tol = problem.tol ?? 1e-6;
    const n = (problem.c || []).length;
    if (!isFiniteVec(x, n)) {
      return { valid: false, status: "invalid_input", reason: `Se esperaba un vector numérico finito de dimensión ${n}.`, violations: [] };
    }

    const violations = [];
    if (problem.nonNegative !== false) {
      x.forEach((val, idx) => {
        if (val < -tol) violations.push({ type: "non_negative", index: idx, lhs: val, rhs: 0, violation: -val });
      });
    }

    for (const idx of problem.binaryIndices || []) {
      const val = x[idx];
      if (Math.abs(val - 0) > tol && Math.abs(val - 1) > tol) {
        violations.push({ type: "binary", index: idx, lhs: val, rhs: "0 o 1", violation: Math.min(Math.abs(val), Math.abs(val - 1)) });
      }
    }

    for (const idx of problem.integerIndices || []) {
      const val = x[idx];
      if (Math.abs(val - Math.round(val)) > tol) {
        violations.push({ type: "integer", index: idx, lhs: val, rhs: Math.round(val), violation: Math.abs(val - Math.round(val)) });
      }
    }

    (problem.constraints || []).forEach((con, idx) => {
      const lhs = (con.a || []).reduce((acc, coeff, j) => acc + coeff * x[j], 0);
      const rhs = Number(con.b);
      const op = con.op || "<=";
      if (op === "<=" && lhs > rhs + tol) {
        violations.push({ type: "constraint", index: idx, op, lhs, rhs, violation: lhs - rhs });
      } else if (op === ">=" && lhs < rhs - tol) {
        violations.push({ type: "constraint", index: idx, op, lhs, rhs, violation: rhs - lhs });
      } else if (op === "=" && Math.abs(lhs - rhs) > tol) {
        violations.push({ type: "constraint", index: idx, op, lhs, rhs, violation: Math.abs(lhs - rhs) });
      }
    });

    const zCalc = (problem.c || []).reduce((acc, coeff, j) => acc + coeff * x[j], 0) + Number(problem.c0 || 0);
    if (violations.length > 0) {
      return { valid: false, status: "infeasible", zCalc, violations, reason: `Infactible: ${violations.length} restricción(es) o dominio violados.` };
    }

    if (zUser !== undefined && zUser !== null) {
      if (typeof zUser !== "number" || !Number.isFinite(zUser) || Math.abs(zUser - zCalc) > Math.max(tol, 1e-3)) {
        return {
          valid: false,
          status: "objective_mismatch",
          zCalc,
          violations: [],
          reason: `El punto es factible, pero Z declarado (${zUser}) no coincide con c^T x = ${zCalc}.`,
        };
      }
    }

    if (typeof problem.zOpt === "number" && Number.isFinite(problem.zOpt)) {
      const sense = problem.sense === "min" ? "min" : "max";
      const diff = sense === "max" ? problem.zOpt - zCalc : zCalc - problem.zOpt;
      if (diff > Math.max(tol, 1e-3)) {
        return {
          valid: false,
          status: "feasible_suboptimal",
          zCalc,
          zOpt: problem.zOpt,
          violations: [],
          reason: `Factible pero subóptimo: Z = ${zCalc} frente al óptimo certificado Z* = ${problem.zOpt}.`,
        };
      }
      return {
        valid: true,
        status: "optimal",
        zCalc,
        zOpt: problem.zOpt,
        violations: [],
        reason: `Óptimo certificado (factible y Z = ${zCalc} alcanza Z* = ${problem.zOpt}).`,
      };
    }

    return { valid: true, status: "feasible", zCalc, violations: [], reason: `Solución factible con Z = ${zCalc}.` };
  }

  function validateNetworkFlow(network, flows, zUser) {
    const tol = network.tol ?? 1e-6;
    if (!flows || typeof flows !== "object") {
      return { valid: false, status: "invalid_input", reason: "Flujos inválidos.", violations: [] };
    }
    const violations = [];
    const inflow = new Map();
    const outflow = new Map();
    for (const node of network.nodes || []) {
      inflow.set(node, 0);
      outflow.set(node, 0);
    }

    let zCalc = 0;
    for (const arc of network.arcs || []) {
      const key = `${arc.from}->${arc.to}`;
      const f = Number(flows[key] ?? 0);
      if (!Number.isFinite(f) || f < -tol) {
        violations.push({ type: "non_negative_arc", arc: key, flow: f });
        continue;
      }
      if (arc.prohibited && Math.abs(f) > tol) {
        violations.push({ type: "prohibited_arc", arc: key, flow: f });
      }
      if (typeof arc.cap === "number" && f > arc.cap + tol) {
        violations.push({ type: "capacity", arc: key, flow: f, cap: arc.cap });
      }
      outflow.set(arc.from, (outflow.get(arc.from) || 0) + f);
      inflow.set(arc.to, (inflow.get(arc.to) || 0) + f);
      zCalc += f * Number(arc.cost || 0);
    }

    for (const node of network.nodes || []) {
      const net = (inflow.get(node) || 0) - (outflow.get(node) || 0);
      const spec = (network.nodeBalances || {})[node];
      if (!spec) continue;
      const op = spec.op || "=";
      const rhs = Number(spec.b || 0);
      if (op === "=" && Math.abs(net - rhs) > tol) {
        violations.push({ type: "balance", node, net, op, rhs });
      } else if (op === ">=" && net < rhs - tol) {
        violations.push({ type: "balance", node, net, op, rhs });
      } else if (op === "<=" && net > rhs + tol) {
        violations.push({ type: "balance", node, net, op, rhs });
      }
    }

    if (violations.length > 0) {
      return { valid: false, status: "infeasible", zCalc, violations, reason: `Red infactible: ${violations.length} violación(es) de capacidad o balance.` };
    }
    if (typeof zUser === "number" && Math.abs(zUser - zCalc) > Math.max(tol, 1e-3)) {
      return { valid: false, status: "objective_mismatch", zCalc, violations: [], reason: `Costo declarado (${zUser}) != costo real (${zCalc}).` };
    }
    if (typeof network.zOpt === "number" && zCalc - network.zOpt > Math.max(tol, 1e-3)) {
      return { valid: false, status: "feasible_suboptimal", zCalc, zOpt: network.zOpt, violations: [], reason: `Flujo factible pero subóptimo (${zCalc} > ${network.zOpt}).` };
    }
    return { valid: true, status: typeof network.zOpt === "number" ? "optimal" : "feasible", zCalc, violations: [], reason: `Flujo válido con costo ${zCalc}.` };
  }

  function validateTSPTour(tsp, arcsOrTour, zUser) {
    const n = (tsp.dist || []).length;
    if (n < 3) return { valid: false, status: "invalid_input", reason: "Instancia TSP inválida." };

    let next = new Array(n).fill(-1);
    let inDeg = new Array(n).fill(0);
    let outDeg = new Array(n).fill(0);
    let zCalc = 0;

    if (Array.isArray(arcsOrTour) && typeof arcsOrTour[0] === "number") {
      // Tour list e.g. [0,1,2,3,0] or [0,1,2,3]
      const seq = arcsOrTour[arcsOrTour.length - 1] === arcsOrTour[0] && arcsOrTour.length === n + 1
        ? arcsOrTour.slice(0, n)
        : arcsOrTour.slice();
      if (seq.length !== n) {
        return { valid: false, status: "invalid_tour_length", reason: `El recorrido debe visitar exactamente ${n} nodos.` };
      }
      for (let k = 0; k < n; k += 1) {
        const u = seq[k];
        const v = seq[(k + 1) % n];
        if (!Number.isInteger(u) || !Number.isInteger(v) || u < 0 || u >= n || v < 0 || v >= n || u === v) {
          return { valid: false, status: "invalid_node", reason: "Nodo fuera de rango o lazo propio." };
        }
        outDeg[u] += 1;
        inDeg[v] += 1;
        next[u] = v;
        zCalc += Number(tsp.dist[u][v]);
      }
    } else if (Array.isArray(arcsOrTour)) {
      // List of directed arcs [[u,v], ...]
      for (const pair of arcsOrTour) {
        const [u, v] = pair || [];
        if (!Number.isInteger(u) || !Number.isInteger(v) || u < 0 || u >= n || v < 0 || v >= n || u === v) {
          return { valid: false, status: "invalid_arc", reason: "Arco inválido o lazo propio." };
        }
        outDeg[u] += 1;
        inDeg[v] += 1;
        next[u] = v;
        zCalc += Number(tsp.dist[u][v]);
      }
    } else {
      return { valid: false, status: "invalid_input", reason: "Formato de ruta no reconocido." };
    }

    if (inDeg.some((d) => d !== 1) || outDeg.some((d) => d !== 1)) {
      return { valid: false, status: "degree_violation", reason: "Cada nodo debe tener grado de entrada 1 y salida 1." };
    }

    // Check single connected Hamiltonian cycle (no subtours)
    const visited = new Set();
    let cur = 0;
    for (let step = 0; step < n; step += 1) {
      if (visited.has(cur)) break;
      visited.add(cur);
      cur = next[cur];
    }
    if (visited.size !== n || cur !== 0) {
      return { valid: false, status: "subtour_detected", zCalc, reason: `Se detectaron subciclos desconectados (solo ${visited.size}/${n} nodos en el ciclo desde 0).` };
    }

    if (typeof zUser === "number" && Math.abs(zUser - zCalc) > 1e-3) {
      return { valid: false, status: "objective_mismatch", zCalc, reason: `Costo declarado (${zUser}) != costo real del tour (${zCalc}).` };
    }
    if (typeof tsp.zOpt === "number" && zCalc - tsp.zOpt > 1e-3) {
      return { valid: false, status: "feasible_suboptimal", zCalc, zOpt: tsp.zOpt, reason: `Tour válido pero subóptimo (${zCalc} > ${tsp.zOpt}).` };
    }
    return { valid: true, status: typeof tsp.zOpt === "number" ? "optimal" : "feasible", zCalc, reason: `Ciclo hamiltoniano único válido con costo ${zCalc}.` };
  }

  function evaluateOpenJustification(prob, text) {
    const raw = String(text || "").trim();
    const words = raw.toLowerCase().normalize("NFD").match(/[a-z]{2,}/g) || [];
    const accepted = raw.length >= 15 && new Set(words).size >= 3;
    return {
      accepted,
      reason: accepted
        ? "Compara tu texto con la pauta y marca solo las afirmaciones presentes."
        : "La respuesta está vacía o es demasiado repetitiva para revisarla.",
      rubric: prob?.rubricaApartados || [],
      solucionComentada: prob?.solucionDesarrollada || "",
    };
  }

  PyBook.optValidator = {
    validateLPOrMILP,
    validateNetworkFlow,
    validateTSPTour,
    evaluateOpenJustification,
  };
})();
