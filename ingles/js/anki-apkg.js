/**
 * Parser e importador de paquetes .apkg (Anki) 100 % en el navegador.
 * Soporta collection.anki21b (zstd) > collection.anki21 > collection.anki2,
 * índice de medios en JSON o Protobuf, y notas Básico, Básico invertido y Cloze
 * con audio e imágenes. Diseñado para ejecutarse en Web Worker o Node.js.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(
      require("./anki-db.js"),
      require("./anki-sanitizer.js"),
      require("./vendor/fflate.umd.js"),
      require("./vendor/fzstd.umd.js"),
      require("./vendor/sql-wasm.js")
    );
  } else {
    const ReadBook = (root.ReadBook = root.ReadBook || {});
    ReadBook.ankiApkg = factory(
      ReadBook.ankiDB,
      ReadBook.ankiSanitizer,
      root.fflate,
      root.fzstd,
      root.initSqlJs
    );
  }
})(typeof self !== "undefined" ? self : this, function (ankiDB, ankiSanitizer, fflateLib, fzstdLib, initSqlJsFn) {
  "use strict";

  const ZSTD_MAGIC = [0x28, 0xb5, 0x2f, 0xfd];
  const SQLITE_MAGIC = "SQLite format 3";
  const COLLECTION_PRIORITY = ["collection.anki21b", "collection.anki21", "collection.anki2"];

  const MIME_BY_EXT = Object.freeze({
    mp3: "audio/mpeg",
    ogg: "audio/ogg",
    oga: "audio/ogg",
    opus: "audio/opus",
    wav: "audio/wav",
    m4a: "audio/mp4",
    aac: "audio/aac",
    flac: "audio/flac",
    webm: "audio/webm",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    svg: "image/svg+xml",
    bmp: "image/bmp",
  });

  class ApkgImportError extends Error {
    constructor(code, message, details = null) {
      super(message);
      this.name = "ApkgImportError";
      this.code = code;
      if (details) this.details = details;
    }
  }

  function toUint8Array(input) {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) {
      return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    }
    throw new ApkgImportError("INVALID_INPUT", "Se esperaba un archivo .apkg binario válido.");
  }

  function isZstdBuffer(bytes) {
    return (
      bytes &&
      bytes.length >= 4 &&
      bytes[0] === ZSTD_MAGIC[0] &&
      bytes[1] === ZSTD_MAGIC[1] &&
      bytes[2] === ZSTD_MAGIC[2] &&
      bytes[3] === ZSTD_MAGIC[3]
    );
  }

  function isSqliteBuffer(bytes) {
    if (!bytes || bytes.length < 16) return false;
    for (let i = 0; i < SQLITE_MAGIC.length; i += 1) {
      if (bytes[i] !== SQLITE_MAGIC.charCodeAt(i)) return false;
    }
    return true;
  }

  function decodeUtf8(bytes) {
    return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
  }

  function maybeDecompressZstd(bytes, zstdDecompress, maxBytes = null) {
    if (!isZstdBuffer(bytes)) return bytes;
    const fn = zstdDecompress || (fzstdLib && fzstdLib.decompress);
    if (typeof fn !== "function") {
      throw new ApkgImportError(
        "ZSTD_UNAVAILABLE",
        "No está disponible el descompresor Zstandard para leer formato anki21b."
      );
    }
    let out;
    try {
      out = fn(bytes);
    } catch (err) {
      throw new ApkgImportError(
        "CORRUPT_ZSTD",
        "No se pudo descomprimir el bloque Zstandard dentro del .apkg.",
        err
      );
    }
    if (maxBytes && out && out.byteLength > maxBytes) {
      throw new ApkgImportError(
        "ZIP_BOMB",
        "El bloque comprimido excede el tamaño máximo permitido al descomprimir."
      );
    }
    return out;
  }

  function readVarint(bytes, state) {
    let result = 0;
    let shift = 0;
    while (state.pos < bytes.length) {
      const b = bytes[state.pos++];
      result += (b & 0x7f) * Math.pow(2, shift);
      if ((b & 0x80) === 0) return result;
      shift += 7;
      if (shift > 49) {
        throw new ApkgImportError("CORRUPT_PROTOBUF", "Varint protobuf inválido en índice de medios.");
      }
    }
    throw new ApkgImportError("CORRUPT_PROTOBUF", "Índice de medios protobuf truncado.");
  }

  function skipProtobufField(bytes, state, wireType) {
    if (wireType === 0) {
      readVarint(bytes, state);
    } else if (wireType === 1) {
      state.pos += 8;
    } else if (wireType === 2) {
      const len = readVarint(bytes, state);
      state.pos += len;
    } else if (wireType === 5) {
      state.pos += 4;
    } else {
      throw new ApkgImportError("CORRUPT_PROTOBUF", `WireType protobuf no soportado: ${wireType}`);
    }
    if (state.pos > bytes.length) {
      throw new ApkgImportError("CORRUPT_PROTOBUF", "Índice de medios protobuf fuera de rango.");
    }
  }

  function decodeMediaEntry(bytes) {
    const state = { pos: 0 };
    const entry = { name: "", size: 0, legacyZipFilename: "" };
    while (state.pos < bytes.length) {
      const tag = readVarint(bytes, state);
      const fieldNum = tag >>> 3;
      const wireType = tag & 0x07;
      if (fieldNum === 1 && wireType === 2) {
        const len = readVarint(bytes, state);
        entry.name = decodeUtf8(bytes.subarray(state.pos, state.pos + len));
        state.pos += len;
      } else if (fieldNum === 2 && wireType === 0) {
        entry.size = readVarint(bytes, state);
      } else if (fieldNum === 4 && wireType === 2) {
        const len = readVarint(bytes, state);
        entry.legacyZipFilename = decodeUtf8(bytes.subarray(state.pos, state.pos + len));
        state.pos += len;
      } else {
        skipProtobufField(bytes, state, wireType);
      }
    }
    return entry;
  }

  function decodeProtobufMedia(bytes) {
    const state = { pos: 0 };
    const map = {};
    let idx = 0;
    while (state.pos < bytes.length) {
      const tag = readVarint(bytes, state);
      const fieldNum = tag >>> 3;
      const wireType = tag & 0x07;
      if (fieldNum === 1 && wireType === 2) {
        const len = readVarint(bytes, state);
        if (state.pos + len > bytes.length) {
          throw new ApkgImportError("CORRUPT_PROTOBUF", "Entrada de medio protobuf truncada.");
        }
        const entry = decodeMediaEntry(bytes.subarray(state.pos, state.pos + len));
        state.pos += len;
        if (entry.name) {
          const zipKey = entry.legacyZipFilename || String(idx);
          map[zipKey] = entry.name;
        }
        idx += 1;
      } else {
        skipProtobufField(bytes, state, wireType);
      }
    }
    return map;
  }

  function parseMediaIndex(rawBytes, zstdDecompress) {
    if (!rawBytes || rawBytes.length === 0) {
      return { mediaMap: {}, mediaFormat: "vacío" };
    }
    const bytes = maybeDecompressZstd(rawBytes, zstdDecompress);
    if (!bytes || bytes.length === 0) {
      return { mediaMap: {}, mediaFormat: "vacío" };
    }
    const text = decodeUtf8(bytes).trim();
    if (text.startsWith("{")) {
      try {
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          return { mediaMap: parsed, mediaFormat: "JSON" };
        }
      } catch {
        // Si falla JSON, intentar protobuf abajo
      }
    }
    const protoMap = decodeProtobufMedia(bytes);
    return { mediaMap: protoMap, mediaFormat: "Protobuf" };
  }

  function selectCollectionEntry(entries, zstdDecompress, maxCollectionBytes = null) {
    for (const name of COLLECTION_PRIORITY) {
      if (entries[name]) {
        const raw = entries[name];
        const dbBytes = name === "collection.anki21b"
          ? maybeDecompressZstd(raw, zstdDecompress, maxCollectionBytes)
          : isZstdBuffer(raw)
            ? maybeDecompressZstd(raw, zstdDecompress, maxCollectionBytes)
            : raw;
        if (!isSqliteBuffer(dbBytes)) {
          throw new ApkgImportError(
            "CORRUPT_COLLECTION",
            `El archivo ${name} no contiene una base de datos SQLite válida.`
          );
        }
        return { name, dbBytes };
      }
    }
    throw new ApkgImportError(
      "MISSING_COLLECTION",
      "El archivo .apkg no contiene collection.anki21b, collection.anki21 ni collection.anki2."
    );
  }

  function queryAll(db, sql, params = []) {
    const stmt = db.prepare(sql);
    try {
      if (params.length) stmt.bind(params);
      const rows = [];
      while (stmt.step()) {
        rows.push(stmt.getAsObject());
      }
      return rows;
    } finally {
      stmt.free();
    }
  }

  function getTableNames(db) {
    const rows = queryAll(db, "SELECT name FROM sqlite_master WHERE type='table'");
    return new Set(rows.map((r) => String(r.name)));
  }

  function readNotetypesConfigKind(configBlob) {
    if (!configBlob || !configBlob.length) return 0;
    try {
      const bytes = toUint8Array(configBlob);
      const state = { pos: 0 };
      while (state.pos < bytes.length) {
        const tag = readVarint(bytes, state);
        const fieldNum = tag >>> 3;
        const wireType = tag & 0x07;
        if (fieldNum === 1 && wireType === 0) {
          return readVarint(bytes, state);
        }
        skipProtobufField(bytes, state, wireType);
      }
    } catch {
      return 0;
    }
    return 0;
  }

  function loadSchemaMetadata(db, tableNames) {
    const decksMap = new Map();
    const modelsMap = new Map();

    if (tableNames.has("decks")) {
      const deckRows = queryAll(db, "SELECT id, name FROM decks");
      for (const r of deckRows) {
        decksMap.set(String(r.id), { id: String(r.id), name: String(r.name || "Mazo importado") });
      }
    }

    if (tableNames.has("notetypes") && tableNames.has("fields") && tableNames.has("templates")) {
      const ntCols = new Set(queryAll(db, "PRAGMA table_info(notetypes)").map((c) => String(c.name)));
      const hasConfig = ntCols.has("config");
      const ntRows = queryAll(
        db,
        hasConfig ? "SELECT id, name, config FROM notetypes" : "SELECT id, name FROM notetypes"
      );
      const fieldRows = queryAll(db, "SELECT ntid, ord, name FROM fields ORDER BY ntid, ord");
      const tmplRows = queryAll(db, "SELECT ntid, ord, name, qfmt, afmt FROM templates ORDER BY ntid, ord");

      for (const nt of ntRows) {
        const id = String(nt.id);
        const flds = fieldRows
          .filter((f) => String(f.ntid) === id)
          .map((f) => ({ ord: Number(f.ord), name: String(f.name || "") }));
        const tmpls = tmplRows
          .filter((t) => String(t.ntid) === id)
          .map((t) => ({
            ord: Number(t.ord),
            name: String(t.name || ""),
            qfmt: String(t.qfmt || ""),
            afmt: String(t.afmt || ""),
          }));
        const configKind = hasConfig ? readNotetypesConfigKind(nt.config) : 0;
        const hasClozeTag = tmpls.some((t) => /\{\{\s*(?:[^:{}]*:)?cloze:/i.test(t.qfmt));
        modelsMap.set(id, {
          id,
          name: String(nt.name || "Modelo"),
          type: configKind === 1 || hasClozeTag ? 1 : 0,
          flds,
          tmpls,
        });
      }
    }

    if (tableNames.has("col")) {
      const colRows = queryAll(db, "SELECT decks, models FROM col LIMIT 1");
      if (colRows.length > 0) {
        const col = colRows[0];
        if (decksMap.size === 0 && col.decks) {
          try {
            const parsedDecks = JSON.parse(String(col.decks));
            for (const [id, d] of Object.entries(parsedDecks || {})) {
              decksMap.set(String(id), { id: String(id), name: String((d && d.name) || "Mazo importado") });
            }
          } catch {
            // Ignorar JSON inválido si ya hay decks
          }
        }
        if (modelsMap.size === 0 && col.models) {
          try {
            const parsedModels = JSON.parse(String(col.models));
            for (const [id, m] of Object.entries(parsedModels || {})) {
              modelsMap.set(String(id), {
                id: String(id),
                name: String((m && m.name) || "Modelo"),
                type: Number(m && m.type) === 1 ? 1 : 0,
                flds: Array.isArray(m && m.flds)
                  ? m.flds.map((f, idx) => ({ ord: f.ord != null ? Number(f.ord) : idx, name: String(f.name || "") }))
                  : [],
                tmpls: Array.isArray(m && m.tmpls)
                  ? m.tmpls.map((t, idx) => ({
                      ord: t.ord != null ? Number(t.ord) : idx,
                      name: String(t.name || ""),
                      qfmt: String(t.qfmt || ""),
                      afmt: String(t.afmt || ""),
                    }))
                  : [],
              });
            }
          } catch {
            // Ignorar JSON inválido
          }
        }
      }
    }

    return { decksMap, modelsMap };
  }

  function hasScriptOrJs(html) {
    if (!html) return false;
    return /<\s*script\b/i.test(html) || /\son[a-z]+\s*=/i.test(html) || /javascript:/i.test(html);
  }

  function classifyModel(model) {
    if (!model) {
      return { supported: false, reason: "Tipo de nota desconocido en la colección" };
    }
    const nameLower = String(model.name || "").toLowerCase();
    if (
      nameLower.includes("image occlusion") ||
      nameLower.includes("oclusión de imagen") ||
      nameLower.includes("oclusion de imagen") ||
      model.flds.some((f) => /^io[-_]/i.test(f.name) || f.name.toLowerCase().includes("occlusion"))
    ) {
      return { supported: false, reason: "Oclusión de imagen no soportada en esta versión" };
    }

    const tmpls = Array.isArray(model.tmpls) ? model.tmpls : [];
    if (tmpls.length === 0 || model.flds.length === 0) {
      return { supported: false, reason: "Tipo de nota sin campos o plantillas válidas" };
    }

    if (tmpls.some((t) => hasScriptOrJs(t.qfmt) || hasScriptOrJs(t.afmt))) {
      return { supported: false, reason: "Plantillas con JavaScript no soportadas" };
    }

    const isCloze =
      model.type === 1 ||
      tmpls.some((t) => /\{\{\s*(?:[^:{}]*:)?cloze:/i.test(t.qfmt) || /\{\{\s*(?:[^:{}]*:)?cloze:/i.test(t.afmt));

    if (isCloze) {
      return { supported: true, kind: "cloze", modelType: "cloze" };
    }

    if (tmpls.length === 1) {
      return { supported: true, kind: "basic", modelType: "basic" };
    }

    if (tmpls.length === 2) {
      return { supported: true, kind: "reversed", modelType: "basic_reversed" };
    }

    return {
      supported: false,
      reason: `Tipo de nota con ${tmpls.length} plantillas no compatible (solo Básico, Básico invertido y Cloze)`,
    };
  }

  function renderClozeText(text, targetClozeNum, isBack) {
    const regex = /\{\{c(\d+)::([\s\S]*?)(?:::([\s\S]*?))?\}\}/g;
    return String(text || "").replace(regex, (_, numStr, answer, hint) => {
      const n = Number(numStr);
      if (n !== targetClozeNum) {
        return answer;
      }
      if (isBack) {
        return `<span class="anki-cloze-answer">${answer}</span>`;
      }
      const label = hint && hint.trim() ? hint.trim() : "...";
      return `<span class="anki-cloze-blank">[${label}]</span>`;
    });
  }

  function renderTemplate(templateStr, fieldMap, { frontRendered = "", clozeNum = null, isBack = false } = {}) {
    let out = String(templateStr || "");

    // Secciones condicionales {{#Field}}...{{/Field}} y {{^Field}}...{{/Field}}
    for (let pass = 0; pass < 3; pass += 1) {
      out = out.replace(/\{\{#([^}]+)\}\}([\s\S]*?)\{\{\/\1\}\}/g, (_, rawName, inner) => {
        const key = rawName.trim().toLowerCase();
        const val = fieldMap.get(key) || "";
        return val.trim() ? inner : "";
      });
      out = out.replace(/\{\{\^([^}]+)\}\}([\s\S]*?)\{\{\/\1\}\}/g, (_, rawName, inner) => {
        const key = rawName.trim().toLowerCase();
        const val = fieldMap.get(key) || "";
        return !val.trim() ? inner : "";
      });
    }

    out = out.replace(/\{\{\s*FrontSide\s*\}\}/gi, frontRendered);

    out = out.replace(/\{\{([^}]+)\}\}/g, (_, expr) => {
      const clean = expr.trim();
      const parts = clean.split(":");
      const fieldName = parts[parts.length - 1].trim().toLowerCase();
      const filters = parts.slice(0, -1).map((p) => p.trim().toLowerCase());
      const rawVal = fieldMap.get(fieldName) || "";

      if (filters.includes("cloze") && clozeNum != null) {
        return renderClozeText(rawVal, clozeNum, isBack);
      }
      if (filters.includes("hint")) {
        return rawVal.trim() ? `<span class="anki-hint">${rawVal}</span>` : "";
      }
      if (filters.includes("text")) {
        return rawVal.replace(/<[^>]+>/g, "");
      }
      return rawVal;
    });

    return out.trim();
  }

  function findClozeNumbers(fieldValues) {
    const nums = new Set();
    const regex = /\{\{c(\d+)::/g;
    for (const val of fieldValues) {
      let m;
      while ((m = regex.exec(String(val || ""))) !== null) {
        const n = Number(m[1]);
        if (Number.isFinite(n) && n >= 1) nums.add(n);
      }
    }
    return [...nums].sort((a, b) => a - b);
  }

  function decodeBasicHtmlEntities(str) {
    return String(str || "")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">");
  }

  function sanitizeMediaFilename(rawName) {
    if (ankiSanitizer && typeof ankiSanitizer.sanitizeMediaFilename === "function") {
      return ankiSanitizer.sanitizeMediaFilename(rawName);
    }
    const decoded = decodeBasicHtmlEntities(String(rawName || "")).trim();
    if (!decoded || decoded.includes("..") || /^https?:\/\//i.test(decoded) || /^data:/i.test(decoded)) {
      return null;
    }
    return decoded.replace(/^[/\\]+/, "");
  }

  function processCardMedia(html, deckId) {
    let text = String(html || "");
    const soundFiles = [];
    const imageFiles = [];

    text = text.replace(/\[sound:([^\]]+)\]/gi, (_, rawFile) => {
      const fname = sanitizeMediaFilename(rawFile);
      if (fname) soundFiles.push(fname);
      return "";
    });

    text = text.replace(/<img\b([^>]*?)\bsrc=(?:"([^"]+)"|'([^']+)'|([^\s>]+))([^>]*)>/gi, (full, pre, dq, sq, uq, post) => {
      const rawSrc = dq || sq || uq || "";
      const fname = sanitizeMediaFilename(rawSrc);
      if (!fname) return full;
      imageFiles.push(fname);
      const mediaId = ankiDB.makeMediaId(deckId, fname);
      return `<img${pre} data-anki-media="${mediaId}" src=""${post}>`;
    });

    const safeHtml =
      ankiSanitizer && typeof ankiSanitizer.sanitizeHtml === "function"
        ? ankiSanitizer.sanitizeHtml(text)
        : text.trim();
    return {
      html: safeHtml,
      soundFiles,
      imageFiles,
    };
  }

  function inferMimeType(filename) {
    const ext = String(filename || "").split(".").pop().toLowerCase();
    return MIME_BY_EXT[ext] || "application/octet-stream";
  }

  function pickPrimaryDeck(decksMap, cardsRows, fileName) {
    const usedDeckIds = new Set(cardsRows.map((c) => String(c.did)));
    const candidates = [];
    for (const [id, d] of decksMap.entries()) {
      if (usedDeckIds.has(id) && d.name !== "Default") candidates.push(d);
    }
    if (candidates.length === 0) {
      for (const d of decksMap.values()) {
        if (d.name !== "Default") candidates.push(d);
      }
    }
    if (candidates.length > 0) {
      // Tomar el nombre raíz o más representativo
      candidates.sort((a, b) => a.name.length - b.name.length);
      return candidates[0];
    }
    const fallbackName = fileName
      ? String(fileName).replace(/\.apkg$/i, "").trim()
      : "Mazo importado";
    return { id: "1", name: fallbackName || "Mazo importado" };
  }

  async function initSql(sqlJsFactory, wasmBinary, locateFile) {
    const fn = sqlJsFactory || initSqlJsFn;
    if (typeof fn !== "function") {
      throw new ApkgImportError("SQLJS_UNAVAILABLE", "El motor SQLite (sql.js) no está disponible.");
    }
    const cfg = {};
    if (wasmBinary) cfg.wasmBinary = wasmBinary;
    if (typeof locateFile === "function") cfg.locateFile = locateFile;
    return fn(cfg);
  }

  async function parseApkg(
    inputBuffer,
    {
      fileName = "mazo.apkg",
      deckIdOverride = null,
      sqlJs = null,
      wasmBinary = null,
      locateFile = null,
      zstdDecompress = null,
      onProgress = null,
      now = Date.now(),
      limits: limitsOverride = null,
    } = {}
  ) {
    const limits = ankiSanitizer
      ? ankiSanitizer.normalizeLimits(limitsOverride)
      : {
          maxCompressedBytes: 150 * 1024 * 1024,
          maxUncompressedBytes: 400 * 1024 * 1024,
          maxEntries: 10000,
          maxMediaBytes: 25 * 1024 * 1024,
          maxCollectionBytes: 200 * 1024 * 1024,
          maxCompressionRatio: 120,
          minRatioCheckBytes: 5 * 1024 * 1024,
          ...(limitsOverride || {}),
        };
    const report = (stage, percent, message) => {
      if (typeof onProgress === "function") {
        onProgress({ stage, percent, message });
      }
    };

    const rawBytes = toUint8Array(inputBuffer);
    if (rawBytes.length === 0) {
      throw new ApkgImportError("EMPTY_FILE", "El archivo .apkg está vacío.");
    }
    if (rawBytes.byteLength > limits.maxCompressedBytes) {
      throw new ApkgImportError(
        "ZIP_TOO_LARGE",
        `El archivo .apkg (${Math.round(rawBytes.byteLength / (1024 * 1024))} MB) supera el límite permitido.`
      );
    }

    report("unzip", 10, "Descomprimiendo archivo .apkg...");
    let entries;
    let entryCount = 0;
    let declaredUncompressed = 0;
    try {
      entries = fflateLib.unzipSync(rawBytes, {
        filter(file) {
          entryCount += 1;
          if (entryCount > limits.maxEntries) {
            throw new ApkgImportError(
              "TOO_MANY_FILES",
              `El archivo .apkg contiene más de ${limits.maxEntries} archivos.`
            );
          }
          const origSize = Number(file.originalSize) || 0;
          declaredUncompressed += origSize;
          if (declaredUncompressed > limits.maxUncompressedBytes) {
            throw new ApkgImportError(
              "ZIP_BOMB",
              "El tamaño descomprimido del .apkg excede el límite de seguridad."
            );
          }
          const isCollection = COLLECTION_PRIORITY.includes(file.name);
          const maxForEntry = isCollection ? limits.maxCollectionBytes : limits.maxMediaBytes;
          if (origSize > maxForEntry) {
            throw new ApkgImportError(
              isCollection ? "ZIP_BOMB" : "MEDIA_TOO_LARGE",
              `El archivo interno "${file.name}" excede el tamaño máximo permitido.`
            );
          }
          return true;
        },
      });
    } catch (err) {
      if (err instanceof ApkgImportError) throw err;
      throw new ApkgImportError(
        "CORRUPT_ZIP",
        "El archivo no es un paquete ZIP/.apkg válido o está dañado.",
        err
      );
    }

    let actualUncompressed = 0;
    for (const [entryName, entryBytes] of Object.entries(entries)) {
      if (!entryBytes) continue;
      actualUncompressed += entryBytes.byteLength;
      const isCollection = COLLECTION_PRIORITY.includes(entryName);
      const maxForEntry = isCollection ? limits.maxCollectionBytes : limits.maxMediaBytes;
      if (entryBytes.byteLength > maxForEntry) {
        throw new ApkgImportError(
          isCollection ? "ZIP_BOMB" : "MEDIA_TOO_LARGE",
          `El archivo interno "${entryName}" excede el tamaño máximo permitido.`
        );
      }
      if (actualUncompressed > limits.maxUncompressedBytes) {
        throw new ApkgImportError(
          "ZIP_BOMB",
          "El tamaño descomprimido del .apkg excede el límite de seguridad."
        );
      }
    }
    if (
      actualUncompressed > limits.minRatioCheckBytes &&
      actualUncompressed / Math.max(1, rawBytes.byteLength) > limits.maxCompressionRatio
    ) {
      throw new ApkgImportError(
        "ZIP_BOMB",
        "Relación de compresión sospechosa (posible bomba ZIP)."
      );
    }

    report("decompress", 25, "Seleccionando colección de Anki...");
    const { name: collectionName, dbBytes } = selectCollectionEntry(
      entries,
      zstdDecompress,
      limits.maxCollectionBytes
    );

    report("media_index", 35, "Leyendo índice de medios...");
    const { mediaMap, mediaFormat } = parseMediaIndex(entries.media, zstdDecompress);

    // Invertir mediaMap: filename -> zipKey
    const filenameToZipKey = new Map();
    for (const [zipKey, fname] of Object.entries(mediaMap || {})) {
      if (fname) {
        const clean = sanitizeMediaFilename(fname);
        if (clean) filenameToZipKey.set(clean, String(zipKey));
      }
    }

    report("sqlite", 50, "Abriendo base de datos SQLite...");
    const SQL = await initSql(sqlJs, wasmBinary, locateFile);
    const db = new SQL.Database(dbBytes);

    let decksMap;
    let modelsMap;
    let noteRows;
    let cardRows;

    try {
      const tableNames = getTableNames(db);
      if (!tableNames.has("notes") || !tableNames.has("cards")) {
        throw new ApkgImportError(
          "CORRUPT_COLLECTION",
          "La base de datos del .apkg no contiene las tablas notes y cards."
        );
      }

      ({ decksMap, modelsMap } = loadSchemaMetadata(db, tableNames));
      noteRows = queryAll(db, "SELECT id, guid, mid, tags, flds FROM notes");
      cardRows = queryAll(db, "SELECT id, nid, did, ord FROM cards ORDER BY nid, ord");
    } finally {
      db.close();
    }

    if (noteRows.length === 0 || cardRows.length === 0) {
      throw new ApkgImportError(
        "EMPTY_DECK",
        "El mazo está vacío: no contiene notas ni tarjetas."
      );
    }

    report("cards", 70, "Convirtiendo notas y tarjetas...");
    const primaryDeck = pickPrimaryDeck(decksMap, cardRows, fileName);
    const deckId = deckIdOverride
      ? ankiDB.makeDeckId(deckIdOverride)
      : ankiDB.makeDeckId(`apkg-${primaryDeck.id}-${primaryDeck.name}`);

    const cardsByNoteId = new Map();
    for (const c of cardRows) {
      const nid = String(c.nid);
      if (!cardsByNoteId.has(nid)) cardsByNoteId.set(nid, []);
      cardsByNoteId.get(nid).push(c);
    }

    const notes = [];
    const cards = [];
    const referencedMedia = new Set();
    const skippedReasonsMap = new Map();
    let skippedCount = 0;

    function recordSkip(reason) {
      skippedCount += 1;
      skippedReasonsMap.set(reason, (skippedReasonsMap.get(reason) || 0) + 1);
    }

    for (const n of noteRows) {
      const model = modelsMap.get(String(n.mid));
      const classification = classifyModel(model);
      if (!classification.supported) {
        recordSkip(classification.reason);
        continue;
      }

      const rawFields = String(n.flds || "").split("\x1f");

      const fieldMap = new Map();
      const fieldsObj = {};
      model.flds.forEach((f, idx) => {
        const val = rawFields[idx] != null ? String(rawFields[idx]) : "";
        fieldMap.set(f.name.toLowerCase(), val);
        fieldsObj[f.name] =
          ankiSanitizer && typeof ankiSanitizer.sanitizeHtml === "function"
            ? ankiSanitizer.sanitizeHtml(val)
            : val;
      });

      const guid = String(n.guid || n.id);
      const noteId = ankiDB.makeNoteId(deckId, guid);
      const noteMediaRefs = new Set();
      const noteCards = [];
      const dbCards = cardsByNoteId.get(String(n.id)) || [];

      if (classification.kind === "cloze") {
        const tmpl = model.tmpls[0];
        const clozeNums = findClozeNumbers(rawFields);
        const ordsToGenerate = dbCards.length
          ? dbCards.map((c) => Number(c.ord))
          : clozeNums.map((num) => num - 1);

        const seenOrds = new Set();
        for (const ord of ordsToGenerate) {
          if (seenOrds.has(ord)) continue;
          seenOrds.add(ord);
          const clozeNum = ord + 1;
          const frontRaw = renderTemplate(tmpl.qfmt, fieldMap, { clozeNum, isBack: false });
          const backRaw = renderTemplate(tmpl.afmt, fieldMap, {
            frontRendered: frontRaw,
            clozeNum,
            isBack: true,
          });
          const fProc = processCardMedia(frontRaw, deckId);
          const bProc = processCardMedia(backRaw, deckId);
          const allSounds = [...fProc.soundFiles, ...bProc.soundFiles];
          const allImages = [...fProc.imageFiles, ...bProc.imageFiles];
          allSounds.forEach((f) => { referencedMedia.add(f); noteMediaRefs.add(ankiDB.makeMediaId(deckId, f)); });
          allImages.forEach((f) => { referencedMedia.add(f); noteMediaRefs.add(ankiDB.makeMediaId(deckId, f)); });

          noteCards.push({
            id: ankiDB.makeCardId(noteId, ord),
            noteId,
            ord,
            kind: "cloze",
            front: fProc.html,
            back: bProc.html,
            audioRef: allSounds.length ? ankiDB.makeMediaId(deckId, allSounds[0]) : null,
            imageRefs: allImages.map((f) => ankiDB.makeMediaId(deckId, f)),
          });
        }
      } else {
        const tmplsByOrd = new Map(model.tmpls.map((t) => [Number(t.ord), t]));
        const ordsToGenerate = dbCards.length
          ? dbCards.map((c) => Number(c.ord))
          : model.tmpls.map((t) => Number(t.ord));

        const seenOrds = new Set();
        for (const ord of ordsToGenerate) {
          if (seenOrds.has(ord)) continue;
          seenOrds.add(ord);
          const tmpl = tmplsByOrd.get(ord) || model.tmpls[ord];
          if (!tmpl) continue;

          const frontRaw = renderTemplate(tmpl.qfmt, fieldMap, { isBack: false });
          const backRaw = renderTemplate(tmpl.afmt, fieldMap, { frontRendered: frontRaw, isBack: true });
          const fProc = processCardMedia(frontRaw, deckId);
          const bProc = processCardMedia(backRaw, deckId);
          const allSounds = [...fProc.soundFiles, ...bProc.soundFiles];
          const allImages = [...fProc.imageFiles, ...bProc.imageFiles];
          allSounds.forEach((f) => { referencedMedia.add(f); noteMediaRefs.add(ankiDB.makeMediaId(deckId, f)); });
          allImages.forEach((f) => { referencedMedia.add(f); noteMediaRefs.add(ankiDB.makeMediaId(deckId, f)); });

          noteCards.push({
            id: ankiDB.makeCardId(noteId, ord),
            noteId,
            ord,
            kind: ord > 0 && classification.kind === "reversed" ? "reversed" : "basic",
            front: fProc.html,
            back: bProc.html,
            audioRef: allSounds.length ? ankiDB.makeMediaId(deckId, allSounds[0]) : null,
            imageRefs: allImages.map((f) => ankiDB.makeMediaId(deckId, f)),
          });
        }
      }

      if (noteCards.length === 0) {
        recordSkip("Nota sin tarjetas generables");
        continue;
      }

      const tags = String(n.tags || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean);

      notes.push({
        id: noteId,
        deckId,
        guid,
        modelType: classification.modelType,
        fields: fieldsObj,
        tags,
        mediaRefs: [...noteMediaRefs],
      });
      cards.push(...noteCards);
    }

    report("media", 85, "Extrayendo archivos de audio e imágenes...");
    const media = [];
    const missingMedia = [];
    for (const fname of [...referencedMedia].sort()) {
      const zipKey = filenameToZipKey.get(fname);
      if (!zipKey || !entries[zipKey]) {
        missingMedia.push(fname);
        continue;
      }
      const rawMediaBytes = maybeDecompressZstd(entries[zipKey], zstdDecompress, limits.maxMediaBytes);
      const mimeType = inferMimeType(fname);
      const blob =
        typeof Blob !== "undefined"
          ? new Blob([rawMediaBytes], { type: mimeType })
          : rawMediaBytes;
      media.push({
        id: ankiDB.makeMediaId(deckId, fname),
        deckId,
        filename: fname,
        mimeType,
        size: rawMediaBytes.byteLength,
        blob,
      });
    }

    const deck = {
      id: deckId,
      title: primaryDeck.name,
      description: `Importado desde ${fileName} (${collectionName})`,
      level: "custom",
      source: "apkg",
      apkgDeckId: primaryDeck.id,
      version: 1,
    };

    const skippedReasons = [...skippedReasonsMap.entries()].map(([reason, count]) => ({
      reason,
      count,
    }));

    const sampleCards = cards.slice(0, 3).map((c) => ({
      kind: c.kind,
      front: c.front.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120),
      back: c.back.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120),
      hasAudio: Boolean(c.audioRef),
      imageCount: c.imageRefs.length,
    }));

    report("done", 100, "Vista previa lista.");

    return {
      deck,
      notes,
      cards,
      media,
      replaceContent: true,
      createdAt: now,
      stats: {
        format: collectionName,
        mediaFormat,
        notesCount: notes.length,
        cardsCount: cards.length,
        mediaCount: media.length,
        skippedCount,
        skippedReasons,
        missingMedia,
      },
      preview: {
        deckTitle: deck.title,
        format: collectionName,
        mediaFormat,
        notesCount: notes.length,
        cardsCount: cards.length,
        mediaCount: media.length,
        skippedCount,
        skippedReasons,
        missingMedia,
        sampleCards,
      },
    };
  }

  return {
    ApkgImportError,
    COLLECTION_PRIORITY,
    isZstdBuffer,
    isSqliteBuffer,
    decodeProtobufMedia,
    parseMediaIndex,
    selectCollectionEntry,
    renderTemplate,
    renderClozeText,
    parseApkg,
  };
});
