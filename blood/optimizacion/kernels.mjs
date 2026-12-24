export function createOptimizationKernels(instance) {
  const { memory, blood_alloc, blood_free, matrix_products } = instance.exports;
  instance.exports.__wasm_call_ctors?.();
  return {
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
