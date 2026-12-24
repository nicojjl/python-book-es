import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const compiler = process.env.BLOOD_COMPILER || "blood";
const version = spawnSync(compiler, ["--version"], { encoding: "utf8" });
if (version.error) throw version.error;
if (version.status !== 0 || !/^blood 0\.0\.22\b/.test(version.stdout)) {
  throw new Error("Se requiere Blood 0.0.22");
}
for (const [name, entry, output] of [
  ["optimizacion", "matrix_products", "../../assets/optimizacion-blood.wasm"],
  ["speaking", "edit_distance", "../../ingles/assets/speaking-blood.wasm"],
  ["buscador", "rank_matches", "../../assets/search-blood.wasm"],
  ["anki", "pick_next", "../../ingles/assets/anki-blood.wasm"],
  ["certamenes", "grade_counts", "../../assets/certamen-blood.wasm"],
]) {
  const project = fileURLToPath(new URL(`../blood/${name}/`, import.meta.url));
  for (const args of [
    ["check"],
    ["lint"],
    ["build", entry, "--emit", "cdylib", "--target", "wasm32-unknown", "--release", "-o", output],
  ]) {
    const result = spawnSync(compiler, args, { cwd: project, stdio: "inherit" });
    if (result.error) throw result.error;
    if (result.status !== 0) process.exit(result.status || 1);
  }
}
