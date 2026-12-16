(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});
  const minSample = 8;

  function summarize(samples, questions) {
    return questions.map((question, index) => {
      const maximum = question.puntaje;
      const observations = samples.map(({ scores }) => [
        scores[index] / maximum,
        scores.reduce((sum, score) => sum + score, 0) - scores[index],
      ]);
      const n = observations.length;
      if (!n) return { id: question.id, n, difficulty: null, discrimination: null, review: false };
      const meanX = observations.reduce((sum, pair) => sum + pair[0], 0) / n;
      const meanY = observations.reduce((sum, pair) => sum + pair[1], 0) / n;
      const sums = observations.reduce((acc, [x, y]) => {
        const dx = x - meanX, dy = y - meanY;
        return [acc[0] + dx * dy, acc[1] + dx ** 2, acc[2] + dy ** 2];
      }, [0, 0, 0]);
      const denominator = Math.sqrt(sums[1] * sums[2]);
      const discrimination = n >= minSample && denominator > 0 ? sums[0] / denominator : null;
      return {
        id: question.id, n, difficulty: meanX, discrimination,
        review: n >= minSample && (meanX < .2 || meanX > .9 || (discrimination !== null && discrimination < .15)),
      };
    });
  }

  function record(control, form, seed, scores) {
    const storage = PyBook.storage;
    const key = storage.KEYS.OPT_PSYCHOMETRICS.key;
    const data = storage.get(key, {});
    const id = `${control}:${form}`;
    const samples = data[id] || [];
    if (samples.some((sample) => sample.seed === seed)) return;
    storage.set(key, { ...data, [id]: [...samples, { seed, scores }].slice(-200) });
  }

  function render(root, control, form, questions) {
    if (!root) return;
    const storage = PyBook.storage;
    const saved = storage.get(storage.KEYS.OPT_PSYCHOMETRICS.key, {});
    const rows = summarize(saved[`${control}:${form}`] || [], questions);
    const { html } = PyBook._ctx;
    PyBook.setSafeHtml(root, html`
      <summary>Indicadores locales de la práctica</summary>
      <p>Esta muestra contiene solo actividades de este navegador. Hacen falta al menos ${minSample} intentos y variación de puntajes para estimar la discriminación.</p>
      <div class="opt-table-wrap"><table class="opt-table">
        <thead><tr><th>Ítem</th><th>Intentos</th><th>Proporción de puntos</th><th>Correlación con el resto</th><th>Revisión</th></tr></thead>
        <tbody>${rows.map((item) => html`
          <tr><th><code>${item.id}</code></th><td>${item.n}</td>
            <td>${item.difficulty === null ? "—" : Math.round(item.difficulty * 100) + "%"}</td>
            <td>${item.discrimination === null ? "—" : item.discrimination.toFixed(2)}</td>
            <td>${item.review ? "Revisar" : item.n < minSample ? "Muestra insuficiente" : "Sin alerta local"}</td></tr>
        `)}</tbody>
      </table></div>
    `);
  }

  PyBook.optMetrics = { record, render, summarize };
})();
