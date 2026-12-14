/**
 * Web Worker para importar paquetes .apkg sin bloquear la interfaz ni subir archivos a la red.
 */
/* global importScripts, self */
"use strict";

importScripts(
  "./anki-db.js",
  "./anki-sanitizer.js",
  "./vendor/fflate.umd.js",
  "./vendor/fzstd.umd.js",
  "./vendor/sql-wasm.js",
  "./anki-apkg.js"
);

self.addEventListener("message", async (event) => {
  const data = event && event.data ? event.data : {};
  if (data.type !== "parse_apkg") return;

  try {
    const result = await self.ReadBook.ankiApkg.parseApkg(data.buffer, {
      fileName: data.fileName || "mazo.apkg",
      locateFile: (file) => `./vendor/${file}`,
      onProgress: (prog) => {
        self.postMessage({
          type: "progress",
          stage: prog.stage,
          percent: prog.percent,
          message: prog.message,
        });
      },
    });

    self.postMessage({
      type: "result",
      result: {
        deck: result.deck,
        notes: result.notes,
        cards: result.cards,
        media: result.media,
        replaceContent: result.replaceContent,
        stats: result.stats,
        preview: result.preview,
      },
    });
  } catch (err) {
    self.postMessage({
      type: "error",
      code: (err && err.code) || "IMPORT_FAILED",
      message: (err && err.message) || "No se pudo leer el archivo .apkg.",
    });
  }
});
