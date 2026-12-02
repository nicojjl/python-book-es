#!/usr/bin/env bash
set -euo pipefail
PORT="${1:-8000}"
URL="http://localhost:${PORT}"
echo "Iniciando Libro Interactivo de Python en ${URL} ..."
(sleep 1 && (command -v xdg-open >/dev/null && xdg-open "${URL}" || command -v open >/dev/null && open "${URL}" || true)) &
if command -v python3 >/dev/null 2>&1; then
  exec python3 -m http.server "${PORT}"
elif command -v python >/dev/null 2>&1; then
  exec python -m http.server "${PORT}"
elif command -v npx >/dev/null 2>&1; then
  exec npx --yes serve -l "${PORT}" .
else
  echo "Necesitas Python 3 o Node.js para iniciar el servidor HTTP local."
  exit 1
fi
