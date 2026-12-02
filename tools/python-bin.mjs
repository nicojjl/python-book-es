#!/usr/bin/env node
/**
 * Detecta un ejecutable real de Python 3 (Linux, macOS y Windows).
 * Verifica la ejecución real de `sys.executable` para descartar el stub vacío
 * de Microsoft Store en Windows (`WindowsApps\python3.exe`).
 */
import { spawnSync } from "node:child_process";

let cachedPythonBin = null;

export function getPythonBin() {
  if (cachedPythonBin) return cachedPythonBin;

  const candidates =
    process.platform === "win32"
      ? [
          ["py", ["-3"]],
          ["python", []],
          ["python3", []],
        ]
      : [
          ["python3", []],
          ["python", []],
        ];

  const probeCode = "import sys; assert sys.version_info >= (3, 9); print(sys.executable)";

  for (const [cmd, preArgs] of candidates) {
    const res = spawnSync(cmd, [...preArgs, "-c", probeCode], {
      encoding: "utf8",
      windowsHide: true,
    });
    if (!res.error && res.status === 0) {
      const exe = (res.stdout || "").trim().split(/\r?\n/)[0]?.trim();
      if (exe && !/WindowsApps[\\/]python3?\.exe$/i.test(exe)) {
        cachedPythonBin = exe;
        return cachedPythonBin;
      }
    }
  }

  throw new Error(
    "No se encontró un intérprete real de Python 3 (>= 3.9). Instala Python 3 desde https://www.python.org/downloads/ y asegúrate de marcar 'Add Python to PATH'."
  );
}

export const PYTHON_BIN = getPythonBin();
