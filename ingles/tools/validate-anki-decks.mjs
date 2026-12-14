import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");
const LEVEL_ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];
function discoverDeckFiles() {
  const out = [];
  for (const lvl of LEVEL_ORDER) {
    const low = lvl.toLowerCase();
    for (const kind of ["vocab", "listening"]) {
      const rel = `ingles/data/anki-${low}-${kind}.json`;
      if (fs.existsSync(path.join(ROOT, rel))) out.push(rel);
    }
  }
  return out;
}
const DEFAULT_FILES = discoverDeckFiles();

function normKey(s) {
  return String(s || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

export function resolveAudioPath(audioRef, baseDir = path.join(ROOT, "ingles/anki")) {
  const raw = String(audioRef || "").trim();
  if (!raw || raw.includes("..") && !raw.startsWith("../assets/")) {
    return null;
  }
  const resolved = path.resolve(baseDir, raw);
  const inglesRoot = path.resolve(ROOT, "ingles");
  if (!resolved.startsWith(inglesRoot + path.sep)) {
    return null;
  }
  return resolved;
}

export function validateDeckObject(deck, options = {}) {
  const {
    requireAudio = true,
    allowPendingAudio = false,
    baseDir = path.join(ROOT, "ingles/anki"),
    seenGlobalGuids = new Set(),
    priorLevelWords = new Map(),
  } = options;

  const errors = [];
  const warnings = [];

  if (!deck || typeof deck !== "object" || Array.isArray(deck)) {
    return { ok: false, errors: ["El archivo de mazo no es un objeto JSON válido."], warnings };
  }

  for (const field of ["schemaVersion", "version", "deckId", "title", "level", "modelType", "author", "license"]) {
    const val = deck[field];
    if (val == null || String(val).trim() === "") {
      errors.push(`Falta metadato obligatorio: ${field}`);
    }
  }
  if (!Number.isInteger(deck.schemaVersion) || deck.schemaVersion < 1) {
    errors.push("schemaVersion debe ser un entero >= 1");
  }
  if (!Number.isInteger(deck.version) || deck.version < 1) {
    errors.push("version debe ser un entero >= 1");
  }
  if (!Array.isArray(deck.cards) || deck.cards.length === 0) {
    errors.push("cards debe ser un arreglo no vacío");
    return { ok: false, errors, warnings };
  }

  const localGuids = new Set();
  const seenContent = new Set();
  const pendingAudioAllowed = allowPendingAudio && deck.audioLicenseStatus === "pending_tts_approval";

  for (let i = 0; i < deck.cards.length; i++) {
    const card = deck.cards[i];
    const label = `tarjeta[${i}]`;
    if (!card || typeof card !== "object") {
      errors.push(`${label}: formato inválido`);
      continue;
    }

    const guid = String(card.guid || "").trim();
    if (!guid) {
      errors.push(`${label}: falta guid`);
    } else {
      if (localGuids.has(guid)) {
        errors.push(`${label}: guid duplicado "${guid}"`);
      }
      if (seenGlobalGuids.has(guid)) {
        errors.push(`${label}: guid repetido entre mazos "${guid}"`);
      }
      localGuids.add(guid);
      seenGlobalGuids.add(guid);
    }

    if (!String(card.level || "").trim()) {
      errors.push(`${label} (${guid || "?"}): falta level`);
    }

    if (deck.modelType === "basic") {
      for (const f of ["word", "meaningEs", "example"]) {
        if (!String(card[f] || "").trim()) {
          errors.push(`${label} (${guid || "?"}): campo incompleto "${f}"`);
        }
      }
      const key = normKey(card.word);
      if (key) {
        if (seenContent.has(key)) {
          errors.push(`${label} (${guid || "?"}): palabra duplicada "${card.word}"`);
        }
        if (priorLevelWords.has(key)) {
          const prevLvl = priorLevelWords.get(key);
          if (prevLvl !== deck.level && !(card.newSense === true && String(card.senseNote || "").trim())) {
            errors.push(`${label} (${guid || "?"}): "${card.word}" ya existe en ${prevLvl} (marca newSense: true y senseNote si es un sentido nuevo)`);
          }
        }
        seenContent.add(key);
        if (!priorLevelWords.has(key)) {
          priorLevelWords.set(key, deck.level);
        }
      }
      if (deck.level === "C1" || deck.level === "C2") {
        for (const cf of ["collocation", "register"]) {
          if (!String(card[cf] || "").trim()) {
            errors.push(`${label} (${guid || "?"}): en ${deck.level} falta campo obligatorio "${cf}"`);
          }
        }
      }
    } else if (deck.modelType === "listening") {
      const browserSpeech = deck.audioMode === "browser";
      if (browserSpeech && (!/^en(?:-[A-Za-z]{2})?$/.test(deck.speechLang || "") || card.audioRef)) {
        errors.push(label + ": la voz del navegador requiere un código de inglés y no admite audioRef.");
      }
      for (const f of browserSpeech ? ["target", "translationEs"] : ["target", "translationEs", "audioRef"]) {
        if (!String(card[f] || "").trim()) {
          errors.push(`${label} (${guid || "?"}): campo incompleto "${f}"`);
        }
      }
      if (!Array.isArray(card.acceptedAnswers) || card.acceptedAnswers.length === 0) {
        errors.push(`${label} (${guid || "?"}): acceptedAnswers debe tener al menos una respuesta`);
      }
      const key = normKey(card.target);
      if (key) {
        if (seenContent.has(key)) {
          errors.push(`${label} (${guid || "?"}): frase duplicada "${card.target}"`);
        }
        seenContent.add(key);
      }

      const audioRef = String(card.audioRef || "").trim();
      if (audioRef) {
        const fileBase = path.basename(audioRef, path.extname(audioRef)).toLowerCase();
        const targetSlug = normKey(card.target).replace(/[^a-z0-9]+/g, "");
        if (targetSlug.length >= 4 && fileBase.replace(/[^a-z0-9]+/g, "").includes(targetSlug)) {
          errors.push(`${label} (${guid || "?"}): el nombre de archivo "${audioRef}" revela el texto objetivo`);
        }

        const resolved = resolveAudioPath(audioRef, baseDir);
        if (!resolved) {
          errors.push(`${label} (${guid || "?"}): ruta de audio insegura o fuera de ingles/: "${audioRef}"`);
        } else if (!fs.existsSync(resolved)) {
          const msg = `${label} (${guid || "?"}): archivo de audio no existe: ${audioRef}`;
          if (requireAudio && !pendingAudioAllowed) {
            errors.push(msg);
          } else {
            warnings.push(msg);
          }
        }
      }
    } else {
      errors.push(`modelType no soportado en validador: ${deck.modelType}`);
    }
  }

  return { ok: errors.length === 0, errors, warnings, count: deck.cards.length };
}

export function validateDeckFiles(files = discoverDeckFiles(), options = {}) {
  const seenGlobalGuids = new Set();
  const priorLevelWords = new Map();
  const results = [];
  let allOk = true;

  for (const rel of files) {
    const abs = path.isAbsolute(rel) ? rel : path.join(ROOT, rel);
    if (!fs.existsSync(abs)) {
      allOk = false;
      results.push({ file: rel, ok: false, errors: [`No existe el archivo: ${rel}`], warnings: [] });
      continue;
    }
    const data = JSON.parse(fs.readFileSync(abs, "utf8"));
    const res = validateDeckObject(data, { ...options, seenGlobalGuids, priorLevelWords });
    if (!res.ok) allOk = false;
    results.push({ file: rel, ...res });
  }

  return { ok: allOk, results };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const allowPendingAudio = process.argv.includes("--allow-pending-audio");
  const { ok, results } = validateDeckFiles(DEFAULT_FILES, {
    requireAudio: true,
    allowPendingAudio,
  });

  console.log("=== VALIDACIÓN DE MAZOS ANKI ===");
  for (const r of results) {
    const status = r.ok ? "✅" : "❌";
    console.log(`${status} ${r.file} (${r.count || 0} tarjetas)`);
    if (r.warnings.length > 0) {
      console.log(`   ⚠️  ${r.warnings.length} audio(s) pendiente(s) de generación/aprobación TTS`);
    }
    for (const err of r.errors) {
      console.error(`   ❌ ${err}`);
    }
  }

  if (!ok) {
    process.exit(1);
  }
}
