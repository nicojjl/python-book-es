import { readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";

const files = [["audit-optimizacion.mjs", "--check"], ["build-optimizacion-catalog.mjs", "--check"], ["build-optimizacion-docs.mjs", "--check"], ["build-optimizacion-carga.mjs", "--check"], "lint-optimizacion-texto.mjs", "simulate-estudiantes.mjs", "validate-optimizacion-matriz.mjs", ...readdirSync(new URL(".", import.meta.url))
  .filter((name) => /^test-optimizacion-fase\d+\.mjs$/.test(name))];
for (const file of files) {
  const [script, ...flags] = [file].flat();
  const result = spawnSync(process.execPath, ["tools/" + script, ...flags], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
