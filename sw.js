/* Service Worker generado automáticamente por tools/build-sw.mjs. No editar a mano. */
const CACHE_VERSION = "f2d39906e4";
const SHELL_CACHE = "pybook-shell-" + CACHE_VERSION;
const DATA_CACHE = "pybook-data-" + CACHE_VERSION;
const ENGLISH_CACHE = "pybook-ingles";
const ENGLISH_AUDIO_CACHE = "pybook-ingles-audio";
const PYODIDE_CACHE = "pybook-pyodide-v0.26.4";

const CRITICAL_SHELL = new Set(["index.html", "app.js", "data/manifest.js", "styles.css"]);
const SHELL_PENDING = new URL(".sw-shell-pending", self.registration.scope).href;
const PRECACHE_SHELL = [
  "./",
  "app.js?v=3f11b1b0",
  "assets/fonts/jetbrains-mono-latin-400-normal.woff2",
  "assets/fonts/jetbrains-mono-latin-500-normal.woff2",
  "assets/fonts/jetbrains-mono-latin-600-normal.woff2",
  "assets/fonts/jetbrains-mono-latin-ext-400-normal.woff2",
  "assets/fonts/jetbrains-mono-latin-ext-500-normal.woff2",
  "assets/fonts/jetbrains-mono-latin-ext-600-normal.woff2",
  "assets/fonts/stix-two-text-latin-400-italic.woff2",
  "assets/fonts/stix-two-text-latin-400-normal.woff2",
  "assets/fonts/stix-two-text-latin-600-normal.woff2",
  "assets/fonts/stix-two-text-latin-700-normal.woff2",
  "assets/fonts/stix-two-text-latin-ext-400-italic.woff2",
  "assets/fonts/stix-two-text-latin-ext-400-normal.woff2",
  "assets/fonts/stix-two-text-latin-ext-600-normal.woff2",
  "assets/fonts/stix-two-text-latin-ext-700-normal.woff2",
  "assets/icon-192.png",
  "assets/icon-512-maskable.png",
  "assets/icon-512.png",
  "assets/python-logo.png",
  "assets/sidebar-icons.svg",
  "data/certamenes/m1.js",
  "data/certamenes/m10.js",
  "data/certamenes/m11.js",
  "data/certamenes/m12.js",
  "data/certamenes/m13.js",
  "data/certamenes/m14.js",
  "data/certamenes/m15.js",
  "data/certamenes/m16.js",
  "data/certamenes/m17.js",
  "data/certamenes/m18.js",
  "data/certamenes/m2.js",
  "data/certamenes/m3.js",
  "data/certamenes/m4.js",
  "data/certamenes/m5.js",
  "data/certamenes/m6.js",
  "data/certamenes/m7.js",
  "data/certamenes/m8.js",
  "data/certamenes/m9.js",
  "data/certamenes/mauto.js",
  "data/certamenes/mdatos.js",
  "data/certamenes/mdb.js",
  "data/certamenes/mportafolio.js",
  "data/certamenes/mweb.js",
  "data/glossary.json",
  "data/manifest.js?v=53974020",
  "index.html",
  "js/app/certamen.js?v=6f159c1d",
  "js/app/html.js?v=44cb196b",
  "js/app/nav.js?v=c2c5f319",
  "js/app/progress.js?v=75aa24dd",
  "js/app/render.js?v=f284af78",
  "js/app/search.js?v=48432bcd",
  "js/app/theme.js?v=d2cf5baf",
  "js/app/toast.js?v=0305e8d7",
  "js/loader.js?v=044a6d56",
  "js/seo-redirect.js",
  "js/storage.js?v=a68b4ce0",
  "manifest.webmanifest?v=0b5a81b1",
  "styles.css?v=632ba257"
];

const OFFLINE_ENGLISH_ASSETS = [
  "ingles/a1-u1-l2.html",
  "ingles/a1-u1-l3.html",
  "ingles/a1/evaluacion-a.html",
  "ingles/a1/evaluacion-b.html",
  "ingles/a1/repaso-1.html",
  "ingles/a1/repaso-2.html",
  "ingles/a1/u1-l2.html",
  "ingles/a1/u1-l3.html",
  "ingles/a1/u2-l1.html",
  "ingles/a1/u2-l2.html",
  "ingles/a1/u2-l3.html",
  "ingles/a1/u3-l1.html",
  "ingles/a1/u3-l2.html",
  "ingles/a1/u3-l3.html",
  "ingles/a1/u4-l1.html",
  "ingles/a1/u4-l2.html",
  "ingles/a1/u4-l3.html",
  "ingles/a1/u5-l1.html",
  "ingles/a1/u5-l2.html",
  "ingles/a1/u5-l3.html",
  "ingles/a1/u6-l1.html",
  "ingles/a1/u6-l2.html",
  "ingles/a1/u6-l3.html",
  "ingles/a1/u7-l1.html",
  "ingles/a1/u7-l2.html",
  "ingles/a1/u7-l3.html",
  "ingles/a1/u8-l1.html",
  "ingles/a1/u8-l2.html",
  "ingles/a1/u8-l3.html",
  "ingles/a1/u9-l1.html",
  "ingles/a1/u9-l2.html",
  "ingles/a1/u9-l3.html",
  "ingles/a2/evaluacion-a.html",
  "ingles/a2/evaluacion-b.html",
  "ingles/a2/repaso-1.html",
  "ingles/a2/repaso-2.html",
  "ingles/a2/u1-l1.html",
  "ingles/a2/u1-l2.html",
  "ingles/a2/u1-l3.html",
  "ingles/a2/u10-l1.html",
  "ingles/a2/u10-l2.html",
  "ingles/a2/u10-l3.html",
  "ingles/a2/u11-l1.html",
  "ingles/a2/u11-l2.html",
  "ingles/a2/u11-l3.html",
  "ingles/a2/u2-l1.html",
  "ingles/a2/u2-l2.html",
  "ingles/a2/u2-l3.html",
  "ingles/a2/u3-l1.html",
  "ingles/a2/u3-l2.html",
  "ingles/a2/u3-l3.html",
  "ingles/a2/u4-l1.html",
  "ingles/a2/u4-l2.html",
  "ingles/a2/u4-l3.html",
  "ingles/a2/u5-l1.html",
  "ingles/a2/u5-l2.html",
  "ingles/a2/u5-l3.html",
  "ingles/a2/u6-l1.html",
  "ingles/a2/u6-l2.html",
  "ingles/a2/u6-l3.html",
  "ingles/a2/u7-l1.html",
  "ingles/a2/u7-l2.html",
  "ingles/a2/u7-l3.html",
  "ingles/a2/u8-l1.html",
  "ingles/a2/u8-l2.html",
  "ingles/a2/u8-l3.html",
  "ingles/a2/u9-l1.html",
  "ingles/a2/u9-l2.html",
  "ingles/a2/u9-l3.html",
  "ingles/anki/index.html",
  "ingles/assets/fonts/noto-color-emoji-flags.woff2",
  "ingles/b1/evaluacion-a.html",
  "ingles/b1/evaluacion-b.html",
  "ingles/b1/repaso-1.html",
  "ingles/b1/repaso-2.html",
  "ingles/b1/repaso-3.html",
  "ingles/b1/u1-l1.html",
  "ingles/b1/u1-l2.html",
  "ingles/b1/u1-l3.html",
  "ingles/b1/u1-l4.html",
  "ingles/b1/u2-l1.html",
  "ingles/b1/u2-l2.html",
  "ingles/b1/u2-l3.html",
  "ingles/b1/u2-l4.html",
  "ingles/b1/u3-l1.html",
  "ingles/b1/u3-l2.html",
  "ingles/b1/u3-l3.html",
  "ingles/b1/u3-l4.html",
  "ingles/b1/u4-l1.html",
  "ingles/b1/u4-l2.html",
  "ingles/b1/u4-l3.html",
  "ingles/b1/u4-l4.html",
  "ingles/b1/u5-l1.html",
  "ingles/b1/u5-l2.html",
  "ingles/b1/u5-l3.html",
  "ingles/b1/u5-l4.html",
  "ingles/b1/u6-l1.html",
  "ingles/b1/u6-l2.html",
  "ingles/b1/u6-l3.html",
  "ingles/b1/u6-l4.html",
  "ingles/b1/u7-l1.html",
  "ingles/b1/u7-l2.html",
  "ingles/b1/u7-l3.html",
  "ingles/b1/u7-l4.html",
  "ingles/b1/u8-l1.html",
  "ingles/b1/u8-l2.html",
  "ingles/b1/u8-l3.html",
  "ingles/b1/u8-l4.html",
  "ingles/b1/u9-l1.html",
  "ingles/b1/u9-l2.html",
  "ingles/b1/u9-l3.html",
  "ingles/b1/u9-l4.html",
  "ingles/b2/evaluacion-a.html",
  "ingles/b2/evaluacion-b.html",
  "ingles/b2/repaso-1.html",
  "ingles/b2/repaso-2.html",
  "ingles/b2/repaso-3.html",
  "ingles/b2/u1-l1.html",
  "ingles/b2/u1-l2.html",
  "ingles/b2/u1-l3.html",
  "ingles/b2/u1-l4.html",
  "ingles/b2/u2-l1.html",
  "ingles/b2/u2-l2.html",
  "ingles/b2/u2-l3.html",
  "ingles/b2/u2-l4.html",
  "ingles/b2/u3-l1.html",
  "ingles/b2/u3-l2.html",
  "ingles/b2/u3-l3.html",
  "ingles/b2/u3-l4.html",
  "ingles/b2/u4-l1.html",
  "ingles/b2/u4-l2.html",
  "ingles/b2/u4-l3.html",
  "ingles/b2/u4-l4.html",
  "ingles/b2/u5-l1.html",
  "ingles/b2/u5-l2.html",
  "ingles/b2/u5-l3.html",
  "ingles/b2/u5-l4.html",
  "ingles/b2/u6-l1.html",
  "ingles/b2/u6-l2.html",
  "ingles/b2/u6-l3.html",
  "ingles/b2/u6-l4.html",
  "ingles/b2/u7-l1.html",
  "ingles/b2/u7-l2.html",
  "ingles/b2/u7-l3.html",
  "ingles/b2/u7-l4.html",
  "ingles/b2/u8-l1.html",
  "ingles/b2/u8-l2.html",
  "ingles/b2/u8-l3.html",
  "ingles/b2/u8-l4.html",
  "ingles/b2/u9-l1.html",
  "ingles/b2/u9-l2.html",
  "ingles/b2/u9-l3.html",
  "ingles/b2/u9-l4.html",
  "ingles/c1/evaluacion-a.html",
  "ingles/c1/evaluacion-b.html",
  "ingles/c1/repaso-1.html",
  "ingles/c1/repaso-2.html",
  "ingles/c1/repaso-3.html",
  "ingles/c1/u1-l1.html",
  "ingles/c1/u1-l2.html",
  "ingles/c1/u1-l3.html",
  "ingles/c1/u1-l4.html",
  "ingles/c1/u2-l1.html",
  "ingles/c1/u2-l2.html",
  "ingles/c1/u2-l3.html",
  "ingles/c1/u2-l4.html",
  "ingles/c1/u3-l1.html",
  "ingles/c1/u3-l2.html",
  "ingles/c1/u3-l3.html",
  "ingles/c1/u3-l4.html",
  "ingles/c1/u4-l1.html",
  "ingles/c1/u4-l2.html",
  "ingles/c1/u4-l3.html",
  "ingles/c1/u4-l4.html",
  "ingles/c1/u5-l1.html",
  "ingles/c1/u5-l2.html",
  "ingles/c1/u5-l3.html",
  "ingles/c1/u5-l4.html",
  "ingles/c1/u6-l1.html",
  "ingles/c1/u6-l2.html",
  "ingles/c1/u6-l3.html",
  "ingles/c1/u6-l4.html",
  "ingles/c1/u7-l1.html",
  "ingles/c1/u7-l2.html",
  "ingles/c1/u7-l3.html",
  "ingles/c1/u7-l4.html",
  "ingles/c1/u8-l1.html",
  "ingles/c1/u8-l2.html",
  "ingles/c1/u8-l3.html",
  "ingles/c1/u8-l4.html",
  "ingles/c2/evaluacion-a.html",
  "ingles/c2/evaluacion-b.html",
  "ingles/c2/repaso-1.html",
  "ingles/c2/repaso-2.html",
  "ingles/c2/u1-l1.html",
  "ingles/c2/u1-l2.html",
  "ingles/c2/u1-l3.html",
  "ingles/c2/u2-l1.html",
  "ingles/c2/u2-l2.html",
  "ingles/c2/u2-l3.html",
  "ingles/c2/u3-l1.html",
  "ingles/c2/u3-l2.html",
  "ingles/c2/u3-l3.html",
  "ingles/c2/u4-l1.html",
  "ingles/c2/u4-l2.html",
  "ingles/c2/u4-l3.html",
  "ingles/c2/u5-l1.html",
  "ingles/c2/u5-l2.html",
  "ingles/c2/u5-l3.html",
  "ingles/c2/u6-l1.html",
  "ingles/c2/u6-l2.html",
  "ingles/c2/u6-l3.html",
  "ingles/c2/u7-l1.html",
  "ingles/c2/u7-l2.html",
  "ingles/c2/u7-l3.html",
  "ingles/c2/u8-l1.html",
  "ingles/c2/u8-l2.html",
  "ingles/c2/u8-l3.html",
  "ingles/c2/u9-l1.html",
  "ingles/c2/u9-l2.html",
  "ingles/c2/u9-l3.html",
  "ingles/css/anki-eye.svg",
  "ingles/css/anki-speaker.svg",
  "ingles/css/anki.css",
  "ingles/css/base.css",
  "ingles/css/exam-workspace.css",
  "ingles/css/lectura-inline.css",
  "ingles/css/lectura.css",
  "ingles/css/listening.css",
  "ingles/css/practica.css",
  "ingles/css/reading-closing.css",
  "ingles/css/speaking-sim.css",
  "ingles/css/speaking.css",
  "ingles/css/themes.css",
  "ingles/css/writing.css",
  "ingles/data/anki-a1-listening.json",
  "ingles/data/anki-a1-vocab.json",
  "ingles/data/anki-a2-listening.json",
  "ingles/data/anki-a2-vocab.json",
  "ingles/data/anki-b1-listening.json",
  "ingles/data/anki-b1-vocab.json",
  "ingles/data/anki-b2-listening.json",
  "ingles/data/anki-b2-vocab.json",
  "ingles/data/anki-c1-listening.json",
  "ingles/data/anki-c1-vocab.json",
  "ingles/data/anki-c2-listening.json",
  "ingles/data/anki-c2-vocab.json",
  "ingles/data/audio-manifest.json",
  "ingles/data/cognates.json",
  "ingles/data/exam-specs.json",
  "ingles/data/lessons.json",
  "ingles/data/listening.json",
  "ingles/data/speaking-dictionary.json",
  "ingles/data/speaking-lexicon.json",
  "ingles/data/speaking.json",
  "ingles/diagnostico.html",
  "ingles/examenes/index.html",
  "ingles/index.html",
  "ingles/js/anki-apkg.js",
  "ingles/js/anki-db.js",
  "ingles/js/anki-listening.js",
  "ingles/js/anki-sanitizer.js",
  "ingles/js/anki-scheduler.js",
  "ingles/js/anki-ui.js",
  "ingles/js/anki-worker.js",
  "ingles/js/audio-manifest.js",
  "ingles/js/diagnostico.js",
  "ingles/js/error-bank.js",
  "ingles/js/eval.js",
  "ingles/js/exam-a2-full.js",
  "ingles/js/exam-archive.js",
  "ingles/js/exam-bank.js",
  "ingles/js/exam-extended-reading.js",
  "ingles/js/exam-listening.js",
  "ingles/js/exam-reading-part5.js",
  "ingles/js/exam-rubrics.js",
  "ingles/js/exam-strategy.js",
  "ingles/js/exam-workspace.js",
  "ingles/js/grammar-matrix.js",
  "ingles/js/learning-report.js",
  "ingles/js/lectura-glosas.js",
  "ingles/js/listening-player.js",
  "ingles/js/pilot-telemetry.js",
  "ingles/js/practica-app.js",
  "ingles/js/readiness-gate.js",
  "ingles/js/spanish-traps.js",
  "ingles/js/speaking-engine.js",
  "ingles/js/speaking-score.js",
  "ingles/js/speaking-sim.js",
  "ingles/js/speech-recognition.js",
  "ingles/js/storage.js",
  "ingles/js/study-planner.js",
  "ingles/js/tts-voices.js",
  "ingles/js/vendor/fflate.umd.js",
  "ingles/js/vendor/fzstd.umd.js",
  "ingles/js/vendor/sql-wasm.js",
  "ingles/js/vendor/sql-wasm.wasm",
  "ingles/js/vendor/ts-fsrs.umd.js",
  "ingles/js/writing-course-data.js",
  "ingles/js/writing-course.js",
  "ingles/listening/a1/evaluacion-a.html",
  "ingles/listening/a1/evaluacion-b.html",
  "ingles/listening/a1/repaso-1.html",
  "ingles/listening/a1/simulacro-movers.html",
  "ingles/listening/a1/u1-l1.html",
  "ingles/listening/a1/u1-l2.html",
  "ingles/listening/a1/u1-l3.html",
  "ingles/listening/a1/u2-l1.html",
  "ingles/listening/a1/u2-l2.html",
  "ingles/listening/a1/u2-l3.html",
  "ingles/listening/a2/evaluacion-a.html",
  "ingles/listening/a2/evaluacion-b.html",
  "ingles/listening/a2/repaso-1.html",
  "ingles/listening/a2/u1-l1.html",
  "ingles/listening/a2/u1-l2.html",
  "ingles/listening/a2/u1-l3.html",
  "ingles/listening/a2/u2-l1.html",
  "ingles/listening/a2/u2-l2.html",
  "ingles/listening/a2/u2-l3.html",
  "ingles/listening/a2/u3-l1.html",
  "ingles/listening/a2/u3-l2.html",
  "ingles/listening/a2/u3-l3.html",
  "ingles/listening/b1/evaluacion-a.html",
  "ingles/listening/b1/evaluacion-b.html",
  "ingles/listening/b1/u1-l1.html",
  "ingles/listening/b1/u1-l2.html",
  "ingles/listening/b1/u1-l3.html",
  "ingles/listening/b1/u2-l1.html",
  "ingles/listening/b1/u2-l2.html",
  "ingles/listening/b1/u2-l3.html",
  "ingles/listening/b1/u3-l1.html",
  "ingles/listening/b1/u3-l2.html",
  "ingles/listening/b2/evaluacion-a.html",
  "ingles/listening/b2/evaluacion-b.html",
  "ingles/listening/b2/u1-l1.html",
  "ingles/listening/b2/u1-l2.html",
  "ingles/listening/b2/u1-l3.html",
  "ingles/listening/b2/u2-l1.html",
  "ingles/listening/b2/u2-l2.html",
  "ingles/listening/b2/u2-l3.html",
  "ingles/listening/b2/u3-l1.html",
  "ingles/listening/b2/u3-l2.html",
  "ingles/listening/c1/evaluacion-a.html",
  "ingles/listening/c1/evaluacion-b.html",
  "ingles/listening/c1/u1-l1.html",
  "ingles/listening/c1/u1-l2.html",
  "ingles/listening/c1/u1-l3.html",
  "ingles/listening/c1/u2-l1.html",
  "ingles/listening/c1/u2-l2.html",
  "ingles/listening/c1/u2-l3.html",
  "ingles/listening/c1/u3-l1.html",
  "ingles/listening/c1/u3-l2.html",
  "ingles/listening/c2/evaluacion-a.html",
  "ingles/listening/c2/evaluacion-b.html",
  "ingles/listening/c2/u1-l1.html",
  "ingles/listening/c2/u1-l2.html",
  "ingles/listening/c2/u1-l3.html",
  "ingles/listening/c2/u2-l1.html",
  "ingles/listening/c2/u2-l2.html",
  "ingles/listening/c2/u2-l3.html",
  "ingles/listening/c2/u3-l1.html",
  "ingles/listening/c2/u3-l2.html",
  "ingles/practica/index.html",
  "ingles/speaking/a1/evaluacion-a.html",
  "ingles/speaking/a1/evaluacion-b.html",
  "ingles/speaking/a1/repaso-1.html",
  "ingles/speaking/a1/simulacro-movers.html",
  "ingles/speaking/a1/u1-l1.html",
  "ingles/speaking/a1/u1-l2.html",
  "ingles/speaking/a1/u1-l3.html",
  "ingles/speaking/a1/u2-l1.html",
  "ingles/speaking/a1/u2-l2.html",
  "ingles/speaking/a1/u2-l3.html",
  "ingles/speaking/a2/evaluacion-a.html",
  "ingles/speaking/a2/evaluacion-b.html",
  "ingles/speaking/a2/repaso-1.html",
  "ingles/speaking/a2/u1-l1.html",
  "ingles/speaking/a2/u1-l2.html",
  "ingles/speaking/a2/u1-l3.html",
  "ingles/speaking/a2/u2-l1.html",
  "ingles/speaking/a2/u2-l2.html",
  "ingles/speaking/a2/u2-l3.html",
  "ingles/speaking/a2/u3-l1.html",
  "ingles/speaking/a2/u3-l2.html",
  "ingles/speaking/a2/u3-l3.html",
  "ingles/speaking/b1/evaluacion-a.html",
  "ingles/speaking/b1/evaluacion-b.html",
  "ingles/speaking/b1/u1-l1.html",
  "ingles/speaking/b1/u1-l2.html",
  "ingles/speaking/b1/u1-l3.html",
  "ingles/speaking/b1/u2-l1.html",
  "ingles/speaking/b1/u2-l2.html",
  "ingles/speaking/b1/u2-l3.html",
  "ingles/speaking/b1/u3-l1.html",
  "ingles/speaking/b1/u3-l2.html",
  "ingles/speaking/b2/evaluacion-a.html",
  "ingles/speaking/b2/evaluacion-b.html",
  "ingles/speaking/b2/u1-l1.html",
  "ingles/speaking/b2/u1-l2.html",
  "ingles/speaking/b2/u1-l3.html",
  "ingles/speaking/b2/u2-l1.html",
  "ingles/speaking/b2/u2-l2.html",
  "ingles/speaking/b2/u2-l3.html",
  "ingles/speaking/b2/u3-l1.html",
  "ingles/speaking/b2/u3-l2.html",
  "ingles/speaking/c1/evaluacion-a.html",
  "ingles/speaking/c1/evaluacion-b.html",
  "ingles/speaking/c1/u1-l1.html",
  "ingles/speaking/c1/u1-l2.html",
  "ingles/speaking/c1/u1-l3.html",
  "ingles/speaking/c1/u2-l1.html",
  "ingles/speaking/c1/u2-l2.html",
  "ingles/speaking/c1/u2-l3.html",
  "ingles/speaking/c1/u3-l1.html",
  "ingles/speaking/c1/u3-l2.html",
  "ingles/speaking/c2/evaluacion-a.html",
  "ingles/speaking/c2/evaluacion-b.html",
  "ingles/speaking/c2/u1-l1.html",
  "ingles/speaking/c2/u1-l2.html",
  "ingles/speaking/c2/u1-l3.html",
  "ingles/speaking/c2/u2-l1.html",
  "ingles/speaking/c2/u2-l2.html",
  "ingles/speaking/c2/u2-l3.html",
  "ingles/speaking/c2/u3-l1.html",
  "ingles/speaking/c2/u3-l2.html",
  "ingles/speaking/simulacro.html",
  "ingles/writing/index.html"
];

const OFFLINE_DATA_ASSETS = [
  "css/pomodoro.css?v=9a25993f",
  "data/anim/m0.json?v=8432543c",
  "data/anim/m1.json?v=5fe1a218",
  "data/anim/m10.json?v=3e0b7790",
  "data/anim/m11.json?v=06ab181a",
  "data/anim/m12.json?v=4b79166c",
  "data/anim/m13.json?v=7ecf0965",
  "data/anim/m14.json?v=ee2b6337",
  "data/anim/m15.json?v=1e49c461",
  "data/anim/m16.json?v=841208ca",
  "data/anim/m17.json?v=3fa4fc54",
  "data/anim/m18.json?v=de5c87aa",
  "data/anim/m2.json?v=80571362",
  "data/anim/m3.json?v=1068cfd2",
  "data/anim/m4.json?v=63e82226",
  "data/anim/m5.json?v=b5568205",
  "data/anim/m6.json?v=cd242ca9",
  "data/anim/m7.json?v=4e4f25b2",
  "data/anim/m8.json?v=5376eb2d",
  "data/anim/m9.json?v=9a010128",
  "data/anim/mauto.json?v=be625b1f",
  "data/anim/mdatos.json?v=641e0001",
  "data/anim/mdb.json?v=46614034",
  "data/anim/mportafolio.json?v=5245eb24",
  "data/anim/mweb.json?v=7b74d15c",
  "data/exercises/mauto.js?v=1a647461",
  "data/exercises/mdatos.js?v=ed2e0fa2",
  "data/exercises/mdb.js?v=28c37c79",
  "data/exercises/mexam.js?v=eb500dd1",
  "data/exercises/mod-0.js?v=4fecca37",
  "data/exercises/mod-1.js?v=7f531371",
  "data/exercises/mod-10.js?v=7c1eee33",
  "data/exercises/mod-11.js?v=987bb557",
  "data/exercises/mod-12.js?v=802c7a96",
  "data/exercises/mod-13.js?v=19169ef8",
  "data/exercises/mod-14.js?v=5314d389",
  "data/exercises/mod-15.js?v=72e8e5cc",
  "data/exercises/mod-16.js?v=9554df93",
  "data/exercises/mod-17.js?v=8e8e6cc8",
  "data/exercises/mod-18.js?v=e5e0bc85",
  "data/exercises/mod-2.js?v=823cc0d4",
  "data/exercises/mod-3.js?v=d22b457d",
  "data/exercises/mod-4.js?v=7a2e1dd2",
  "data/exercises/mod-5.js?v=0ca39497",
  "data/exercises/mod-6.js?v=93762513",
  "data/exercises/mod-7.js?v=aaed2611",
  "data/exercises/mod-8.js?v=bd2c98df",
  "data/exercises/mod-9.js?v=305c02c7",
  "data/exercises/mportafolio.js?v=f8cdd7e7",
  "data/exercises/mweb.js?v=ee6193d6",
  "data/intro.js?v=e9f66893",
  "data/mod0.js?v=96182f60",
  "data/mod10_part1.js?v=612e201d",
  "data/mod10_part2.js?v=e4cbc61d",
  "data/mod11.js?v=890de49b",
  "data/mod12.js?v=3da55c46",
  "data/mod13.js?v=09f3d8ca",
  "data/mod14.js?v=30041a50",
  "data/mod15.js?v=9e20d185",
  "data/mod16.js?v=cb6ac525",
  "data/mod17.js?v=b3e78806",
  "data/mod18.js?v=8aa6988c",
  "data/mod1_part1.js?v=e9d59553",
  "data/mod1_part2.js?v=436dd7e0",
  "data/mod2_part1.js?v=489e197e",
  "data/mod2_part2.js?v=19207c18",
  "data/mod3_part1.js?v=203de84f",
  "data/mod3_part2.js?v=c663a2bc",
  "data/mod4_part1.js?v=d31c7491",
  "data/mod4_part2.js?v=c0787508",
  "data/mod5_part1.js?v=234142ac",
  "data/mod5_part2.js?v=c618e5dd",
  "data/mod6_part1.js?v=2dcde4e9",
  "data/mod6_part2.js?v=5886e7dc",
  "data/mod7_part1.js?v=27dae48d",
  "data/mod7_part2.js?v=5777fbfc",
  "data/mod8_part1.js?v=91fd92f1",
  "data/mod8_part2.js?v=61cad7c2",
  "data/mod9_part1.js?v=4df9fb32",
  "data/mod9_part2.js?v=41a02a9e",
  "data/mod_auto.js?v=42303a21",
  "data/mod_datos.js?v=83fe3031",
  "data/mod_db.js?v=233e2b8c",
  "data/mod_evaluacion.js?v=3b0cfb46",
  "data/mod_portafolio.js?v=4ff98032",
  "data/mod_web.js?v=b01fa03f",
  "data/search-index.json?v=9ccea6bb",
  "data/solutions/mauto.js?v=fbfe1094",
  "data/solutions/mdatos.js?v=0f583876",
  "data/solutions/mdb.js?v=db6491f0",
  "data/solutions/mexam.js?v=20744519",
  "data/solutions/mod-0.js?v=1007cb49",
  "data/solutions/mod-1.js?v=a7843362",
  "data/solutions/mod-10.js?v=709f2a21",
  "data/solutions/mod-11.js?v=09aafecd",
  "data/solutions/mod-12.js?v=276b1f6d",
  "data/solutions/mod-13.js?v=1a74878b",
  "data/solutions/mod-14.js?v=b419cda6",
  "data/solutions/mod-15.js?v=42060b59",
  "data/solutions/mod-16.js?v=4f1d08a0",
  "data/solutions/mod-17.js?v=0d77726c",
  "data/solutions/mod-18.js?v=bcc1c072",
  "data/solutions/mod-2.js?v=7458f0c9",
  "data/solutions/mod-3.js?v=4e821930",
  "data/solutions/mod-4.js?v=0a6b7c64",
  "data/solutions/mod-5.js?v=54c8936b",
  "data/solutions/mod-6.js?v=e151ed06",
  "data/solutions/mod-7.js?v=de389d88",
  "data/solutions/mod-8.js?v=25e4da48",
  "data/solutions/mod-9.js?v=3cdb4a79",
  "data/solutions/mportafolio.js?v=53a9baf8",
  "data/solutions/mweb.js?v=91c1d8ae",
  "js/algo-sorter-logic.js?v=1932be30",
  "js/backup.js?v=663f8cf3",
  "js/certamen-access.js?v=eb34d536",
  "js/certamen-grade.js?v=571d31e6",
  "js/certamen-route.js?v=44f838bc",
  "js/certamen-session.js?v=0aea49a2",
  "js/competencies.js?v=382b0f3e",
  "js/eval.js?v=dc6c5f5c",
  "js/glossary.js?v=f556c298",
  "js/highlighter.js?v=2a7ae9d8",
  "js/hints-logic.js?v=94784687",
  "js/ingles-route.js?v=c6a6f638",
  "js/judge.js?v=970d1d54",
  "js/pomodoro/logic.js?v=191b4465",
  "js/pomodoro/ui.js?v=0b2e00ef",
  "js/pyodide.js?v=ce9419a2",
  "js/search.worker.mjs?v=41f40f71",
  "js/widgets/core.js?v=70df230a",
  "js/widgets/mod0.js?v=ae0d689b",
  "js/widgets/mod1.js?v=c591e522",
  "js/widgets/mod10.js?v=b159a4bf",
  "js/widgets/mod11.js?v=ed2cb2a5",
  "js/widgets/mod12.js?v=81a14b51",
  "js/widgets/mod13.js?v=bc846549",
  "js/widgets/mod14.js?v=8cb0042d",
  "js/widgets/mod15.js?v=93f9e9cd",
  "js/widgets/mod16.js?v=038be7cb",
  "js/widgets/mod17.js?v=e1157689",
  "js/widgets/mod18.js?v=699c08cd",
  "js/widgets/mod2.js?v=188c2843",
  "js/widgets/mod3.js?v=4842b6fe",
  "js/widgets/mod4.js?v=cd43a7ee",
  "js/widgets/mod5.js?v=d450dc99",
  "js/widgets/mod6.js?v=e69040fa",
  "js/widgets/mod7.js?v=04624667",
  "js/widgets/mod8.js?v=dd0e4f4a",
  "js/widgets/mod9.js?v=b2c091a6",
  "js/widgets/stepper.js?v=d77b6bfc"
];

async function safeCachePut(cache, req, res) {
  if (!res || (!res.ok && res.type !== "opaque")) return false;
  try {
    await cache.put(req, res);
    return true;
  } catch (err) {
    // Cuota llena o almacenamiento restringido: no romper la aplicación
    return false;
  }
}

async function forEachAsset(urls, visit) {
  let next = 0;
  const download = async () => {
    while (next < urls.length) await visit(urls[next++]);
  };
  await Promise.all(Array.from({ length: Math.min(6, urls.length) }, download));
}

async function precacheShell(cache, urls) {
  const failed = [];
  await forEachAsset(urls, async (url) => {
    if (await cache.match(url)) return;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await fetch(url, { cache: "no-cache" });
        if (await safeCachePut(cache, url, response)) return;
      } catch {
        // Fallos de red y escrituras fallidas comparten el mismo presupuesto de reintentos.
      }
      if (attempt === 1) await new Promise((resolve) => setTimeout(resolve, 250));
    }
    failed.push(url);
  });
  return failed.sort();
}

async function readShellPending(cache) {
  const entry = await cache.match(SHELL_PENDING);
  return entry ? entry.json() : [];
}

async function writeShellPending(cache, failed) {
  if (failed.length) {
    await cache.put(SHELL_PENDING, new Response(JSON.stringify(failed), {
      headers: { "Content-Type": "application/json" },
    }));
  } else {
    await cache.delete(SHELL_PENDING);
  }
}

async function reportShellStatus(failed, { critical = false, client } = {}) {
  const clients = client ? [client] : await self.clients.matchAll({ includeUncontrolled: true });
  for (const target of clients) target.postMessage({ type: "SHELL_CACHE_STATUS", failed, critical });
}

async function retryPendingShell(cache, pending) {
  if (!pending.length) return [];
  const failed = await precacheShell(cache, pending);
  if (failed.length) console.warn("[SW] Recursos del shell pendientes:", failed);
  await writeShellPending(cache, failed);
  return failed;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const failed = await precacheShell(cache, PRECACHE_SHELL);
    if (!failed.length) return;
    console.warn("[SW] Recursos del shell que no se pudieron guardar:", failed);
    const critical = failed.filter((url) => CRITICAL_SHELL.has(url.split("?")[0]));
    if (critical.length) {
      await caches.delete(SHELL_CACHE);
      await reportShellStatus(failed, { critical: true });
      throw new Error("Precache crítico fallido: " + critical.join(", "));
    }
    await writeShellPending(cache, failed);
  })());
});

function isEnglishUrl(url) {
  return url.href.startsWith(new URL("ingles/", self.registration.scope).href);
}

function isEnglishAudioUrl(url) {
  return url.href.startsWith(new URL("ingles/audio/", self.registration.scope).href);
}

async function preserveEnglishCache(cacheNames) {
  for (const name of cacheNames) {
    if (!name.startsWith("pybook-shell-") && !name.startsWith("pybook-data-")) continue;
    const previous = await caches.open(name);
    for (const request of await previous.keys()) {
      if (!isEnglishUrl(new URL(request.url))) continue;
      const english = await caches.open(ENGLISH_CACHE);
      if (!(await english.match(request))) {
        await safeCachePut(english, request, await previous.match(request));
      }
    }
  }
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const keep = new Set([SHELL_CACHE, DATA_CACHE, ENGLISH_CACHE, ENGLISH_AUDIO_CACHE, PYODIDE_CACHE]);
      await preserveEnglishCache(keys.filter((key) => !keep.has(key)));
      await Promise.all(
        keys.map((k) => (k.startsWith("pybook-") && !keep.has(k) ? caches.delete(k) : Promise.resolve()))
      );
      const shell = await caches.open(SHELL_CACHE);
      const failed = await retryPendingShell(shell, await readShellPending(shell));
      await self.clients.claim();
      await reportShellStatus(failed);
    })()
  );
});

async function cacheAssets(cacheName, urls, onAsset = () => {}) {
  const cache = await caches.open(cacheName);
  let failed = 0;
  await forEachAsset(urls, async (url) => {
    let ok = false;
    try {
      ok = Boolean(await cache.match(url)) || await safeCachePut(cache, url, await fetch(url));
    } catch {
      // Los recursos faltantes se pueden reintentar en la siguiente descarga.
    }
    if (!ok) failed++;
    onAsset(ok);
  });
  return failed;
}

let englishDownload;
function cacheEnglishBundle() {
  if (!englishDownload) {
    englishDownload = cacheAssets(ENGLISH_CACHE, OFFLINE_ENGLISH_ASSETS)
      .finally(() => { englishDownload = null; });
  }
  return englishDownload;
}

async function cacheOfflineBundle() {
  const shell = await caches.open(SHELL_CACHE);
  const pending = await readShellPending(shell);
  const total = pending.length + OFFLINE_DATA_ASSETS.length + OFFLINE_ENGLISH_ASSETS.length;
  const clients = await self.clients.matchAll({ includeUncontrolled: true });
  let done = 0;
  let failed = 0;
  const notify = (finished) => {
    for (const client of clients) client.postMessage({ type: "OFFLINE_PROGRESS", done, total, failed, finished });
  };
  notify(false);
  if (pending.length) {
    const stillPending = await retryPendingShell(shell, pending);
    failed += stillPending.length;
    done += pending.length;
    await reportShellStatus(stillPending);
  }
  await cacheAssets(DATA_CACHE, OFFLINE_DATA_ASSETS, (ok) => {
    done++;
    if (!ok) failed++;
    if (done % 5 === 0 || done === pending.length + OFFLINE_DATA_ASSETS.length) notify(false);
  });
  failed += await cacheEnglishBundle();
  done = total;
  notify(true);
}

self.addEventListener("message", (event) => {
  switch (event.data?.type) {
    case "SKIP_WAITING":
      self.skipWaiting();
      break;
    case "GET_SHELL_CACHE_STATUS":
      event.waitUntil((async () => {
        const shell = await caches.open(SHELL_CACHE);
        await reportShellStatus(await readShellPending(shell), { client: event.source });
      })());
      break;
    case "CACHE_ENGLISH_BUNDLE":
      event.waitUntil(cacheEnglishBundle());
      break;
    case "CACHE_OFFLINE_BUNDLE":
      event.waitUntil(cacheOfflineBundle());
      break;
    case "CACHE_ANKI_DECK":
      event.waitUntil((async () => {
        const rawUrls = Array.isArray(event.data?.urls) ? event.data.urls : [];
        const safeUrls = [];
        for (const u of rawUrls) {
          try {
            const parsed = new URL(String(u), self.registration.scope);
            if (parsed.origin === self.location.origin && isEnglishUrl(parsed)) {
              safeUrls.push(parsed.href);
            }
          } catch {
            // Ignora URLs inválidas
          }
        }
        if (safeUrls.length > 0) {
          await cacheAssets(ENGLISH_CACHE, safeUrls);
        }
      })());
      break;
  }
});

function isPyodideCdn(url) {
  return url.origin === "https://cdn.jsdelivr.net" && url.pathname.startsWith("/pyodide/");
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (!req || req.method !== "GET") return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const pyodideCdn = isPyodideCdn(url);

  // No interceptar otros orígenes no relacionados
  if (!sameOrigin && !pyodideCdn) return;

  const english = sameOrigin && isEnglishUrl(url);
  if (english && (req.mode === "navigate" || url.pathname.endsWith(".html"))) {
    event.waitUntil(cacheEnglishBundle());
  }

  // Navegación HTML: red primero, respaldo offline en caché
  if (req.mode === "navigate" && sameOrigin) {
    event.respondWith(
      (async () => {
        try {
          const networkRes = await fetch(req);
          const cache = await caches.open(english ? ENGLISH_CACHE : SHELL_CACHE);
          await safeCachePut(cache, req, networkRes.clone());
          return networkRes;
        } catch {
          const cached = (await caches.match(req)) ||
            (url.search && await caches.match(req, { ignoreSearch: true })) ||
            (english && url.pathname.endsWith("/") && await caches.match(new URL(url.pathname + "index.html", url).href)) ||
            (await caches.match("index.html")) || (await caches.match("./"));
          return cached || new Response("Sin conexión", { status: 503, statusText: "Offline" });
        }
      })()
    );
    return;
  }

  // Pyodide y sus paquetes: cache-first
  if (pyodideCdn) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(PYODIDE_CACHE);
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const networkRes = await fetch(req);
          await safeCachePut(cache, req, networkRes.clone());
          return networkRes;
        } catch {
          return new Response("", { status: 503, statusText: "Offline" });
        }
      })()
    );
    return;
  }

  if (isEnglishAudioUrl(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(ENGLISH_AUDIO_CACHE);
      const cached = await cache.match(req);
      if (cached) return cached;
      try {
        const response = await fetch(req);
        if (response.ok) await safeCachePut(cache, req, response.clone());
        return response;
      } catch {
        return new Response("Audio no disponible sin conexión", { status: 503 });
      }
    })());
    return;
  }

  if (english) {
    event.respondWith((async () => {
      const cache = await caches.open(ENGLISH_CACHE);
      try {
        const response = await fetch(req);
        await safeCachePut(cache, req, response.clone());
        if (response.ok) return response;
        return (await cache.match(req)) || response;
      } catch {
        return (await cache.match(req)) || new Response("Sin conexión", { status: 503 });
      }
    })());
    return;
  }

  // Módulos de datos e índice de búsqueda: stale-while-revalidate
  if (sameOrigin && url.pathname.includes("/data/") && !url.pathname.endsWith("/data/manifest.js")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(DATA_CACHE);
        const cached = await cache.match(req);
        const networkPromise = fetch(req)
          .then(async (res) => {
            await safeCachePut(cache, req, res.clone());
            return res;
          })
          .catch(() => null);
        if (cached) return cached;
        const net = await networkPromise;
        return net || new Response("", { status: 503, statusText: "Offline" });
      })()
    );
    return;
  }

  // Esqueleto (CSS, JS, manifest.js, assets): cache-first
  event.respondWith(
    (async () => {
      const cached = await caches.match(req);
      if (cached) return cached;
      try {
        const networkRes = await fetch(req);
        const cache = await caches.open(SHELL_CACHE);
        await safeCachePut(cache, req, networkRes.clone());
        return networkRes;
      } catch {
        return new Response("", { status: 503, statusText: "Offline" });
      }
    })()
  );
});
