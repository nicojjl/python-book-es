import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

export function loadAllBookData(ROOT) {
  const manifestPath = path.join(ROOT, "data/manifest.js");
  const sb = { window: {} };
  sb.window = sb;
  vm.createContext(sb);

  if (fs.existsSync(manifestPath)) {
    vm.runInContext(fs.readFileSync(manifestPath, "utf8"), sb, { filename: "data/manifest.js" });
    const manifest = sb.BOOK_MANIFEST;
    const loaded = new Set();
    for (const m of manifest.modules || []) {
      for (const rel of m.files || []) {
        if (loaded.has(rel)) continue;
        loaded.add(rel);
        vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), sb, { filename: rel });
      }
    }
    vm.runInContext(fs.readFileSync(path.join(ROOT, "data/chapters.js"), "utf8"), sb, { filename: "data/chapters.js" });
    vm.runInContext(fs.readFileSync(path.join(ROOT, "tools/fixtures/exercises.js"), "utf8"), sb, { filename: "tools/fixtures/exercises.js" });
  }
  return {
    chapters: sb.BOOK_CHAPTERS || [],
    modules: sb.BOOK_MODULES || [],
    exercises: sb.BOOK_EXERCISES || {},
    manifest: sb.BOOK_MANIFEST || null,
  };
}
