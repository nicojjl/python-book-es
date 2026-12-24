import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("../blood/optimizacion/", import.meta.url));
const compiler = process.env.BLOOD_COMPILER || "blood";
const version = spawnSync(compiler, ["--version"], { encoding: "utf8" });
if (version.error) throw version.error;
if (version.status !== 0 || !/^blood 0\.0\.22\b/.test(version.stdout)) {
  throw new Error("Se requiere Blood 0.0.22");
}
for (const args of [
  ["check"],
  ["lint"],
  ["build", "matrix_products", "--emit", "cdylib", "--target", "wasm32-unknown", "--release", "-o", "../../assets/optimizacion-blood.wasm"],
]) {
  const result = spawnSync(compiler, args, { cwd: project, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}
