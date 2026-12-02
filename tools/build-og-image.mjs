import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { PYTHON_BIN } from "./python-bin.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const logoPath = path.join(ROOT, "assets", "python-logo.png");
const svgPath = path.join(ROOT, "assets", "og-image.svg");
const pngPath = path.join(ROOT, "assets", "og-image.png");

const logoB64 = fs.existsSync(logoPath)
  ? fs.readFileSync(logoPath).toString("base64")
  : "";

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f3f2ee"/>
      <stop offset="100%" stop-color="#e8e4db"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="24" height="630" fill="#b8561c"/>
  <rect x="72" y="64" width="1056" height="502" rx="18" fill="#ffffff" stroke="#dcd8d0" stroke-width="2"/>
  ${
    logoB64
      ? `<image href="data:image/png;base64,${logoB64}" x="128" y="128" width="120" height="120"/>`
      : `<rect x="128" y="128" width="120" height="120" rx="20" fill="#b8561c"/>
         <text x="188" y="202" text-anchor="middle" font-family="Georgia,serif" font-size="48" font-weight="bold" fill="#ffffff">Py</text>`
  }
  <text x="276" y="176" font-family="Georgia, 'Times New Roman', serif" font-size="24" font-weight="bold" fill="#963f0e">LIBRO INTERACTIVO EN ESPAÑOL</text>
  <text x="276" y="232" font-family="Georgia, 'Times New Roman', serif" font-size="46" font-weight="bold" fill="#262422">El Lenguaje de Programación</text>
  <text x="276" y="290" font-family="Georgia, 'Times New Roman', serif" font-size="52" font-weight="bold" fill="#b8561c">Python 3</text>

  <text x="128" y="366" font-family="system-ui, -apple-system, sans-serif" font-size="26" fill="#262422">Aprende desde cero hasta nivel profesional directamente en tu navegador.</text>
  <text x="128" y="406" font-family="system-ui, -apple-system, sans-serif" font-size="24" fill="#5f5b56">26 módulos · 165 lecciones · 376 ejercicios con Pyodide y juez AST</text>

  <rect x="128" y="458" width="220" height="54" rx="10" fill="#b8561c"/>
  <text x="238" y="493" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" font-weight="bold" fill="#ffffff">100 % Gratuito</text>

  <rect x="368" y="458" width="260" height="54" rx="10" fill="#362c28"/>
  <text x="498" y="493" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" font-weight="bold" fill="#ffffff">Sin instalación previa</text>

  <text x="1076" y="534" text-anchor="end" font-family="monospace" font-size="20" fill="#5f5b56">nicojjl.github.io/python-book-es</text>
</svg>
`;

fs.writeFileSync(svgPath, svg, "utf8");
console.log(`✅ Generado ${path.relative(ROOT, svgPath)}`);

const pyScript = `
from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 630
img = Image.new("RGB", (W, H), "#f3f2ee")
draw = ImageDraw.Draw(img)

# Franja lateral de marca
draw.rectangle([0, 0, 24, H], fill="#b8561c")

# Tarjeta central
draw.rounded_rectangle([72, 64, 1128, 566], radius=18, fill="#ffffff", outline="#dcd8d0", width=2)

# Logo
logo_path = ${JSON.stringify(logoPath)}
if os.path.exists(logo_path):
    logo = Image.open(logo_path).convert("RGBA").resize((120, 120), Image.Resampling.LANCZOS)
    img.paste(logo, (128, 124), logo)

def load_font(paths, size):
    for p in paths:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

f_kicker = load_font(["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"], 22)
f_title = load_font(["/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"], 46)
f_py = load_font(["/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"], 54)
f_sub = load_font(["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"], 25)
f_meta = load_font(["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"], 22)
f_btn = load_font(["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"], 21)
f_url = load_font(["/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"], 19)

draw.text((276, 132), "LIBRO INTERACTIVO EN ESPAÑOL", font=f_kicker, fill="#963f0e")
draw.text((276, 174), "El Lenguaje de Programación", font=f_title, fill="#262422")
draw.text((276, 232), "Python 3", font=f_py, fill="#b8561c")

draw.text((128, 336), "Aprende desde cero hasta nivel profesional directamente en tu navegador.", font=f_sub, fill="#262422")
draw.text((128, 378), "26 módulos · 165 lecciones · 376 ejercicios con Pyodide y juez AST", font=f_meta, fill="#5f5b56")

draw.rounded_rectangle([128, 448, 356, 504], radius=10, fill="#b8561c")
draw.text((242, 476), "100 % Gratuito", font=f_btn, fill="#ffffff", anchor="mm")

draw.rounded_rectangle([376, 448, 650, 504], radius=10, fill="#362c28")
draw.text((513, 476), "Sin instalación previa", font=f_btn, fill="#ffffff", anchor="mm")

draw.text((1076, 524), "nicojjl.github.io/python-book-es", font=f_url, fill="#5f5b56", anchor="rm")

img.save(${JSON.stringify(pngPath)}, format="PNG", optimize=True)
`;

execFileSync(PYTHON_BIN, ["-c", pyScript], { stdio: "inherit" });
console.log(`✅ Generado ${path.relative(ROOT, pngPath)} (1200x630)`);
