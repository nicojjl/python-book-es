import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const REFERRER_POLICY = "strict-origin-when-cross-origin";

export function inlineScriptHash(source) {
  return "'sha256-" + createHash("sha256").update(source.replace(/\r\n?/g, "\n")).digest("base64") + "'";
}

export function securityMeta(html, inlineScripts = []) {
  const scriptSources = ["'self'", "https://cdn.jsdelivr.net", "'wasm-unsafe-eval'", ...inlineScripts.map(inlineScriptHash)];
  const policy = [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    "worker-src 'self' blob:",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "connect-src 'self' https://cdn.jsdelivr.net",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");
  const clean = html.replace(/^[\t ]*<meta (?:http-equiv="Content-Security-Policy"|name="referrer")[^>]*>\r?\n/gim, "");
  const charset = /(<meta\s+charset="[^"]+"\s*\/?>)(\r?\n)/i;
  if (!charset.test(clean)) throw new Error("Falta meta charset antes de la política de seguridad");
  return clean.replace(charset, (_, tag, newline) => [
    tag,
    `  <meta http-equiv="Content-Security-Policy" content="${policy}" />`,
    `  <meta name="referrer" content="${REFERRER_POLICY}" />`,
    "",
  ].join(newline));
}

export function* englishHtmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "tools" || entry.name === "node_modules") continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* englishHtmlFiles(file);
    else if (entry.isFile() && entry.name.endsWith(".html")) yield file;
  }
}
