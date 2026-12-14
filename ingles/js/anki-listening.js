/**
 * Comparador y normalizador para tarjetas "escucha y escribe" (Fase 6).
 * Normaliza mayúsculas, puntuación, espacios y apóstrofos; admite múltiples
 * respuestas válidas; calcula diferencias palabra por palabra y sugiere una
 * calificación FSRS (1-4) sin revelar texto antes de responder.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    const ReadBook = (root.ReadBook = root.ReadBook || {});
    ReadBook.ankiListening = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function normalizeText(raw) {
    return String(raw == null ? "" : raw)
      .normalize("NFKC")
      // Unificar apóstrofos tipográficos
      .replace(/[\u2018\u2019\u201A\u201B\u2032\u02BC`]/g, "'")
      // Unificar comillas y guiones
      .replace(/[\u201C\u201D\u201E\u2033"]/g, " ")
      .replace(/[\u2013\u2014-]/g, " ")
      .toLowerCase()
      // Eliminar puntuación manteniendo letras, números, espacios y apóstrofos internos
      .replace(/[.,!?;:()\[\]{}¡¿…/\\@#$%^&*_+=|~<>]/g, " ")
      // Quitar apóstrofos sueltos al inicio/fin de palabra
      .replace(/(^|\s)'+|'+(\s|$)/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenize(raw) {
    const norm = normalizeText(raw);
    return norm ? norm.split(" ") : [];
  }

  function diffTokens(expectedTokens, actualTokens) {
    const m = expectedTokens.length;
    const n = actualTokens.length;

    // Programación dinámica LCS
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i -= 1) {
      for (let j = n - 1; j >= 0; j -= 1) {
        if (expectedTokens[i] === actualTokens[j]) {
          dp[i][j] = 1 + dp[i + 1][j + 1];
        } else {
          dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
    }

    const diff = [];
    let i = 0;
    let j = 0;
    let equalCount = 0;
    let missingCount = 0;
    let extraCount = 0;

    while (i < m && j < n) {
      if (expectedTokens[i] === actualTokens[j]) {
        diff.push({ status: "equal", text: expectedTokens[i] });
        equalCount += 1;
        i += 1;
        j += 1;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        diff.push({ status: "missing", text: expectedTokens[i] });
        missingCount += 1;
        i += 1;
      } else {
        diff.push({ status: "extra", text: actualTokens[j] });
        extraCount += 1;
        j += 1;
      }
    }
    while (i < m) {
      diff.push({ status: "missing", text: expectedTokens[i] });
      missingCount += 1;
      i += 1;
    }
    while (j < n) {
      diff.push({ status: "extra", text: actualTokens[j] });
      extraCount += 1;
      j += 1;
    }

    const denom = Math.max(1, m + extraCount);
    const accuracy = m === 0 && n === 0 ? 1 : equalCount / denom;
    const exactMatch = m > 0 && missingCount === 0 && extraCount === 0 && equalCount === m;

    return {
      diff,
      equalCount,
      missingCount,
      extraCount,
      expectedCount: m,
      actualCount: n,
      accuracy,
      exactMatch,
    };
  }

  function suggestRating(comparison) {
    if (!comparison || comparison.actualCount === 0) {
      return { rating: 1, key: "again", label: "Otra vez", reason: "Respuesta vacía" };
    }
    if (comparison.exactMatch) {
      return { rating: 3, key: "good", label: "Bien", reason: "Coincidencia exacta" };
    }
    if (comparison.accuracy >= 0.65 && comparison.missingCount + comparison.extraCount <= 2) {
      return { rating: 2, key: "hard", label: "Difícil", reason: "Casi exacta con pequeñas diferencias" };
    }
    return { rating: 1, key: "again", label: "Otra vez", reason: "Diferencias importantes" };
  }

  function compareAnswer(userInput, acceptedAnswers) {
    const candidates = Array.isArray(acceptedAnswers)
      ? acceptedAnswers.map((s) => String(s || "").trim()).filter(Boolean)
      : [String(acceptedAnswers || "").trim()].filter(Boolean);

    const actualTokens = tokenize(userInput);

    if (candidates.length === 0) {
      const emptyRes = diffTokens([], actualTokens);
      return {
        ...emptyRes,
        matchedTarget: "",
        userNormalized: actualTokens.join(" "),
        suggestion: suggestRating(emptyRes),
      };
    }

    let best = null;
    for (const target of candidates) {
      const expectedTokens = tokenize(target);
      const res = diffTokens(expectedTokens, actualTokens);
      if (
        !best ||
        res.exactMatch && !best.exactMatch ||
        res.accuracy > best.accuracy ||
        (res.accuracy === best.accuracy &&
          res.missingCount + res.extraCount < best.missingCount + best.extraCount)
      ) {
        best = {
          ...res,
          matchedTarget: target,
          userNormalized: actualTokens.join(" "),
        };
      }
      if (best.exactMatch) break;
    }

    return {
      ...best,
      suggestion: suggestRating(best),
    };
  }

  return {
    normalizeText,
    tokenize,
    diffTokens,
    suggestRating,
    compareAnswer,
  };
});
