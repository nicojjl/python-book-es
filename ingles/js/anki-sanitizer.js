/**
 * Saneamiento estricto y límites de seguridad para mazos .apkg no confiables (Fase 5).
 * Bloquea scripts, eventos inline, iframes, URLs remotas, path traversal (../)
 * y bombas ZIP (tamaño comprimido, descomprimido, cantidad de archivos y tamaño por medio).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    const ReadBook = (root.ReadBook = root.ReadBook || {});
    ReadBook.ankiSanitizer = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const DEFAULT_LIMITS = Object.freeze({
    maxCompressedBytes: 150 * 1024 * 1024, // 150 MB
    maxUncompressedBytes: 400 * 1024 * 1024, // 400 MB
    maxEntries: 10000,
    maxMediaBytes: 25 * 1024 * 1024, // 25 MB por archivo de medio
    maxCollectionBytes: 200 * 1024 * 1024, // 200 MB para SQLite
    maxCompressionRatio: 120,
    minRatioCheckBytes: 5 * 1024 * 1024,
  });

  const BLOCKED_TAGS_WITH_BODY = new Set([
    "SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "SVG", "MATH",
    "NOSCRIPT", "TEMPLATE", "APPLET", "FRAME", "FRAMESET",
  ]);

  const ALLOWED_TAGS = new Set([
    "B", "STRONG", "I", "EM", "U", "S", "SUB", "SUP", "SMALL", "MARK",
    "BR", "HR", "P", "DIV", "SPAN", "UL", "OL", "LI", "DL", "DT", "DD",
    "CODE", "PRE", "BLOCKQUOTE", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD",
    "IMG", "RUBY", "RT", "RP",
  ]);

  const ALLOWED_CLASSES = new Set([
    "anki-cloze-blank",
    "anki-cloze-answer",
    "anki-hint",
  ]);

  const ALLOWED_INLINE_CSS_PROPS = new Set([
    "color",
    "background-color",
    "font-weight",
    "font-style",
    "text-decoration",
    "text-align",
    "font-size",
    "line-height",
  ]);

  function normalizeLimits(overrides) {
    return {
      ...DEFAULT_LIMITS,
      ...(overrides && typeof overrides === "object" ? overrides : {}),
    };
  }

  function decodeBasicEntities(str) {
    return String(str || "")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">");
  }

  function isRemoteOrUnsafeUrl(raw) {
    const val = decodeBasicEntities(String(raw || ""))
      .replace(/[\u0000-\u001f\u007f\s]+/g, "")
      .toLowerCase();
    if (!val) return false;
    if (
      val.startsWith("http://") ||
      val.startsWith("https://") ||
      val.startsWith("//") ||
      val.startsWith("ftp://") ||
      val.startsWith("ws://") ||
      val.startsWith("wss://") ||
      val.startsWith("javascript:") ||
      val.startsWith("vbscript:") ||
      val.startsWith("data:") ||
      val.startsWith("file:")
    ) {
      return true;
    }
    return false;
  }

  function sanitizeMediaFilename(rawName) {
    let decoded = decodeBasicEntities(String(rawName || "")).trim();
    try {
      decoded = decodeURIComponent(decoded);
    } catch {
      // Mantener si no es URI válido
    }
    if (!decoded || decoded.length > 255) return null;
    if (/[\u0000-\u001f\u007f]/.test(decoded)) return null;
    if (isRemoteOrUnsafeUrl(decoded)) return null;

    // Bloquear path traversal (../, ..\, segmentos ..)
    const normalized = decoded.replace(/\\/g, "/");
    if (normalized.startsWith("/") || /^[a-zA-Z]:/.test(normalized)) return null;
    const segments = normalized.split("/");
    if (segments.some((seg) => seg === ".." || seg === "." || seg === "")) {
      return null;
    }
    return normalized;
  }

  function sanitizeCssDeclarations(styleText) {
    const raw = String(styleText || "");
    if (!raw.trim()) return "";
    if (/@import|behavior\s*:|-moz-binding/i.test(raw)) {
      return "";
    }
    const clean = [];
    for (const decl of raw.split(";")) {
      const idx = decl.indexOf(":");
      if (idx <= 0) continue;
      const prop = decl.slice(0, idx).trim().toLowerCase();
      const val = decl.slice(idx + 1).trim();
      if (!ALLOWED_INLINE_CSS_PROPS.has(prop)) continue;
      if (!val || /[<>(){}]|url\s*\(|expression\s*\(|javascript:|https?:/i.test(val)) continue;
      clean.push(`${prop}: ${val}`);
    }
    return clean.join("; ");
  }

  function sanitizeCssSheet(cssText) {
    let css = String(cssText || "");
    if (!css.trim()) return "";
    // Eliminar comentarios y directivas peligrosas
    css = css.replace(/\/\*[\s\S]*?\*\//g, "");
    css = css.replace(/@(?:import|charset|namespace|font-face|keyframes)[^;{}]*(?:;|\{[\s\S]*?\})/gi, "");
    css = css.replace(/url\s*\([^)]*\)/gi, "none");
    css = css.replace(/expression\s*\([^)]*\)/gi, "none");
    css = css.replace(/<\/?style\b[^>]*>/gi, "");
    css = css.replace(/<\s*script\b[\s\S]*?>/gi, "");

    const safeRules = [];
    const ruleRe = /([^{}]+)\{([^{}]*)\}/g;
    let m;
    while ((m = ruleRe.exec(css)) !== null) {
      const selector = m[1].trim();
      const body = sanitizeCssDeclarations(m[2]);
      if (!selector || !body) continue;
      // Bloquear selectores globales que alteran la página anfitriona
      if (/(^|[\s,])(html|body|:root|\*)(?=[\s,.:#[]|$)/i.test(selector)) continue;
      safeRules.push(`${selector} { ${body}; }`);
    }
    return safeRules.join("\n");
  }

  function sanitizeAttributes(attrString) {
    const attrs = [];
    const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let m;
    while ((m = attrRe.exec(attrString || "")) !== null) {
      const name = m[1].toLowerCase();
      const val = m[2] != null ? m[2] : m[3] != null ? m[3] : m[4] != null ? m[4] : "";

      // Bloquear cualquier evento on*
      if (name.startsWith("on")) continue;
      if (name === "srcdoc" || name === "formaction" || name === "xlink:href" || name === "srcset") continue;

      if (name === "class") {
        const safeClasses = val.split(/\s+/).filter((c) => ALLOWED_CLASSES.has(c));
        if (safeClasses.length) attrs.push(`class="${safeClasses.join(" ")}"`);
        continue;
      }
      if (name === "style") {
        const safeStyle = sanitizeCssDeclarations(val);
        if (safeStyle) attrs.push(`style="${safeStyle}"`);
        continue;
      }
      if (name === "data-anki-media") {
        if (/^media:[a-zA-Z0-9._:-]+$/.test(val)) {
          attrs.push(`data-anki-media="${val}"`);
        }
        continue;
      }
      if (name === "alt" || name === "title") {
        const safeText = val.replace(/["<>]/g, "").slice(0, 200);
        if (safeText) attrs.push(`${name}="${safeText}"`);
        continue;
      }
      if (name === "src" || name === "href") {
        // Bloquear URLs remotas, javascript:, data:, etc.
        if (isRemoteOrUnsafeUrl(val)) continue;
        // En tarjetas saneadas no permitimos src/href directos sin data-anki-media
        continue;
      }
    }
    return attrs.length ? " " + attrs.join(" ") : "";
  }

  function sanitizeHtml(html) {
    let out = String(html || "");
    if (!out) return "";

    // 1. Eliminar bloques peligrosos completos (<script>, <style>, <iframe>, <object>, <svg>, etc.)
    for (const tag of BLOCKED_TAGS_WITH_BODY) {
      const pairRe = new RegExp(`<\\s*${tag}\\b[^>]*>[\\s\\S]*?<\\s*\\/\\s*${tag}\\s*>`, "gi");
      out = out.replace(pairRe, "");
      const openRe = new RegExp(`<\\s*\\/?\\s*${tag}\\b[^>]*>`, "gi");
      out = out.replace(openRe, "");
    }

    // 2. Eliminar comentarios HTML
    out = out.replace(/<!--[\s\S]*?-->/g, "");

    // 3. Filtrar etiquetas restantes contra lista blanca
    out = out.replace(/<\s*(\/?)\s*([a-zA-Z0-9:-]+)([^>]*)>/g, (full, slash, rawTag, rawAttrs) => {
      const tag = rawTag.toUpperCase();
      if (!ALLOWED_TAGS.has(tag)) {
        return "";
      }
      const lower = tag.toLowerCase();
      if (slash) {
        if (lower === "br" || lower === "hr" || lower === "img") return "";
        return `</${lower}>`;
      }
      const cleanAttrs = sanitizeAttributes(rawAttrs);
      if (lower === "img") {
        // Solo conservar <img> si tiene data-anki-media local válido
        if (!cleanAttrs.includes("data-anki-media=")) {
          return "";
        }
      }
      return `<${lower}${cleanAttrs}>`;
    });

    return out.trim();
  }

  function hasDangerousHtml(html) {
    const s = String(html || "");
    return (
      /<\s*(script|iframe|object|embed|svg|math|style|link|meta|base)\b/i.test(s) ||
      /\bon[a-z]+\s*=/i.test(s) ||
      /javascript:|vbscript:|data:\s*text\/html/i.test(s)
    );
  }

  return {
    DEFAULT_LIMITS,
    normalizeLimits,
    isRemoteOrUnsafeUrl,
    sanitizeMediaFilename,
    sanitizeCssDeclarations,
    sanitizeCssSheet,
    sanitizeHtml,
    hasDangerousHtml,
  };
});
