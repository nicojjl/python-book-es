function supportsModel(model, integralidad) {
  if (model.c?.length !== 2 || model.integralidad?.length !== 2 ||
      model.integralidad.some(value => value !== integralidad) ||
      !model.c.every(value => Number.isInteger(value) && Math.abs(value) <= 1000) ||
      !Array.isArray(model.A) || model.A.length > 100 ||
      model.b?.length !== model.A.length ||
      !model.A.every(row => row.length === 2 && row.every(value => Number.isInteger(value) && value >= 0 && value <= 1000)) ||
      !model.b.every(value => Number.isInteger(value) && value >= 0 && value <= 10000) ||
      ![0, 1].every(col => model.A.some(row => row[col] > 0))) return false;
  return true;
}

export function createOptimizationKernels(instance) {
  const { memory, blood_alloc, blood_free, matrix_products, solve_lp2, solve_integer2, assignment_min, tour_cost, transport_min } = instance.exports;
  instance.exports.__wasm_call_ctors?.();
  return {
    solveLinear2(model) {
      if (!supportsModel(model, 0)) return null;

      const rows = model.A.map((row, i) => [...row, model.b[i]].map(BigInt));
      rows.push([-1n, 0n, 0n], [0n, -1n, 0n]);
      const rowValues = rows.flat();
      const bytes = (rowValues.length + 5) * 8;
      const base = blood_alloc(bytes, 16) >>> 0;
      if (!base) return null;
      try {
        new BigInt64Array(memory.buffer, base, rowValues.length).set(rowValues);
        const output = base + rowValues.length * 8;
        const [c1, c2] = model.c.map(BigInt);
        if (solve_lp2(c1, c2, base, rowValues.length, output, 5) !== 1) return null;
        const [x, y, denominator, i, j] = new BigInt64Array(memory.buffer, output, 5);
        if (denominator <= 0n || !rows[Number(i)] || !rows[Number(j)] ||
            rows.some(([a, b, r]) => a * x + b * y > r * denominator)) return null;

        // Certificado primal-dual comprobado por separado en aritmética entera JS.
        const [a, b, r] = rows[Number(i)];
        const [d, e, s] = rows[Number(j)];
        let determinant = a * e - b * d;
        let alpha = -c1 * e + c2 * d;
        let beta = -a * c2 + b * c1;
        if (determinant < 0n) {
          determinant = -determinant;
          alpha = -alpha;
          beta = -beta;
        }
        if (!determinant || alpha < 0n || beta < 0n ||
            (c1 * x + c2 * y) * determinant !== -(alpha * r + beta * s) * denominator) return null;
        return { status: 0, x: [Number(x) / Number(denominator), Number(y) / Number(denominator)],
          value: Number(c1 * x + c2 * y) / Number(denominator), gap: null,
          message: "Certificado exacto primal-dual", engine: "Blood" };
      } finally {
        blood_free(base, bytes);
      }
    },
    solveInteger2(model) {
      if (!supportsModel(model, 1)) return null;
      const maxX = Math.min(...model.A.map(([a], i) => a ? Math.floor(model.b[i] / a) : Infinity));
      const rows = model.A.flatMap((row, i) => [...row, model.b[i]].map(BigInt));
      const bytes = (rows.length + 2) * 8;
      const base = blood_alloc(bytes, 16) >>> 0;
      if (!base) return null;
      try {
        new BigInt64Array(memory.buffer, base, rows.length).set(rows);
        const output = base + rows.length * 8;
        const [c1, c2] = model.c;
        if (solve_integer2(BigInt(c1), BigInt(c2), base, rows.length, BigInt(maxX), output, 2) !== 1) return null;
        const [x, y] = Array.from(new BigInt64Array(memory.buffer, output, 2), Number);
        if (x < 0 || y < 0 || model.A.some(([a, b], i) => a * x + b * y > model.b[i])) return null;
        const value = c1 * x + c2 * y;
        // Para cada x entero, el extremo de su intervalo de y da una cota exacta.
        for (let candidate = 0; candidate <= maxX; candidate++) {
          let upper = Infinity;
          for (const [i, [a, b]] of model.A.entries()) {
            const remaining = model.b[i] - a * candidate;
            if (remaining < 0) { upper = -1; break; }
            if (b > 0) upper = Math.min(upper, Math.floor(remaining / b));
          }
          if (upper >= 0 && c1 * candidate + c2 * (c2 < 0 ? upper : 0) < value) return null;
        }
        return { status: 0, x: [x, y], value, gap: 0, message: "Certificado por enumeración entera acotada", engine: "Blood" };
      } finally {
        blood_free(base, bytes);
      }
    },
    assignmentMinimum(costs) {
      const width = costs[0]?.length;
      if (!width || width > 12 || costs.length > width ||
          !costs.every(row => row.length === width && row.every(value => value === null || (Number.isInteger(value) && value >= 0 && value <= 1000000)))) return null;
      const values = costs.flat().map(value => BigInt(value ?? -1));
      const length = 2 ** width;
      const bytes = (values.length + length) * 8;
      const base = blood_alloc(bytes, 16) >>> 0;
      if (!base) return null;
      try {
        new BigInt64Array(memory.buffer, base, values.length).set(values);
        const result = assignment_min(base, values.length, width, base + values.length * 8, length);
        return result >= 0n ? Number(result) : null;
      } finally {
        blood_free(base, bytes);
      }
    },
    tourCost(costs, successors) {
      const count = successors.length;
      if (!count || count > 20 || costs.length !== count ||
          !costs.every(row => row.length === count && row.every(value => value === null || (Number.isInteger(value) && value >= 0 && value <= 1000000))) ||
          !successors.every(value => Number.isInteger(value) && value >= 0 && value < count)) return null;
      const values = costs.flat().map(value => BigInt(value ?? -1));
      const bytes = values.length * 8 + count * 4;
      const base = blood_alloc(bytes, 16) >>> 0;
      if (!base) return null;
      try {
        new BigInt64Array(memory.buffer, base, values.length).set(values);
        const output = base + values.length * 8;
        new Uint32Array(memory.buffer, output, count).set(successors);
        const result = tour_cost(base, values.length, output, count);
        return result >= 0n ? Number(result) : null;
      } finally {
        blood_free(base, bytes);
      }
    },
    transportMinimum(model) {
      const { supply, demand, costs, caps } = model;
      if (supply.length !== 2 || demand.length !== 2 || costs.length !== 2 || caps.length !== 2 ||
          !costs.every(row => row.length === 2) || !caps.every(row => row.length === 2)) return null;
      const values = [...supply, ...demand, ...costs.flat(), ...caps.flat().map(value => value ?? 10000)];
      if (!values.every(value => Number.isInteger(value) && value >= 0 && value <= 10000)) return null;
      const bytes = values.length * 8;
      const base = blood_alloc(bytes, 16) >>> 0;
      if (!base) return null;
      try {
        new BigInt64Array(memory.buffer, base, values.length).set(values.map(BigInt));
        const result = transport_min(base, 2, base + 16, 2, base + 32, 4, base + 64, 4);
        return result >= 0n ? Number(result) : null;
      } finally {
        blood_free(base, bytes);
      }
    },
    matrixProducts(rows, point) {
      const width = point.length;
      if (!width || !rows.every(row => row.length === width)) throw new RangeError("Matriz incompatible");
      if (!rows.length) return [];
      const rowValues = rows.length * width;
      const bytes = (rowValues + width + rows.length) * Float64Array.BYTES_PER_ELEMENT;
      const base = blood_alloc(bytes, 16) >>> 0;
      if (!base) throw new Error("No se pudo reservar memoria de Blood");
      try {
        const values = new Float64Array(memory.buffer, base, bytes / 8);
        rows.forEach((row, index) => values.set(row, index * width));
        values.set(point, rowValues);
        const pointOffset = base + rowValues * 8;
        const outputOffset = pointOffset + width * 8;
        if (matrix_products(base, rowValues, pointOffset, width, outputOffset, rows.length) !== 1) {
          throw new Error("Blood rechazó las dimensiones");
        }
        return Array.from(new Float64Array(memory.buffer, outputOffset, rows.length));
      } finally {
        blood_free(base, bytes);
      }
    },
  };
}
