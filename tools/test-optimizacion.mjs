import { readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";

const files = ["lint-optimizacion-texto.mjs", "validate-optimizacion-matriz.mjs", ...readdirSync(new URL(".", import.meta.url))
  .filter((name) => /^test-optimizacion-fase\d+\.mjs$/.test(name))];
for (const file of files) {
  const result = spawnSync(process.execPath, ["tools/" + file], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
