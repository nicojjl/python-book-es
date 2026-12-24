export function createOptimizationKernels(instance) {
  const { memory, blood_alloc, blood_free, matrix_products, solve_lp2 } = instance.exports;
  instance.exports.__wasm_call_ctors?.();
  return {
    solveLinear2(model) {
      // La familia acotada permite certificados exactos y productos i64 sin desbordamiento.
      if (model.c?.length !== 2 || model.integralidad?.length !== 2 ||
          model.integralidad.some(value => value !== 0) ||
          !model.c.every(value => Number.isInteger(value) && Math.abs(value) <= 1000) ||
          !Array.isArray(model.A) || model.A.length > 100 ||
          model.b?.length !== model.A.length ||
          !model.A.every(row => row.length === 2 && row.every(value => Number.isInteger(value) && value >= 0 && value <= 1000)) ||
          !model.b.every(value => Number.isInteger(value) && value >= 0 && value <= 10000) ||
          ![0, 1].every(col => model.A.some(row => row[col] > 0))) return null;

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
