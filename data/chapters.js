/**
 * Índice maestro de capítulos y módulos del libro.
 */
window.BOOK_CHAPTERS = [
  ...(window.BOOK_INTRO || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "intro",
    moduleTitle: ch.moduleTitle || "Introducción"
  })),
  ...(window.MOD0_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-0",
    moduleTitle: ch.moduleTitle || "Módulo 0. Antes de empezar a programar"
  })),
  ...(window.MOD1_PART1 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-1",
    moduleTitle: ch.moduleTitle || "Módulo 1. Fundamentos de Python"
  })),
  ...(window.MOD1_PART2 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-1",
    moduleTitle: ch.moduleTitle || "Módulo 1. Fundamentos de Python"
  })),
  ...(window.MOD2_PART1 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-2",
    moduleTitle: ch.moduleTitle || "Módulo 2. Listas"
  })),
  ...(window.MOD2_PART2 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-2",
    moduleTitle: ch.moduleTitle || "Módulo 2. Listas"
  })),
  ...(window.MOD3_PART1 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-3",
    moduleTitle: ch.moduleTitle || "Módulo 3. Bucles, Rangos y Tuplas"
  })),
  ...(window.MOD3_PART2 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-3",
    moduleTitle: ch.moduleTitle || "Módulo 3. Bucles, Rangos y Tuplas"
  })),
  ...(window.MOD4_PART1 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-4",
    moduleTitle: ch.moduleTitle || "Módulo 4. Sentencias if"
  })),
  ...(window.MOD4_PART2 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-4",
    moduleTitle: ch.moduleTitle || "Módulo 4. Sentencias if"
  })),
  ...(window.MOD5_PART1 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-5",
    moduleTitle: ch.moduleTitle || "Módulo 5. Diccionarios y Anidamiento"
  })),
  ...(window.MOD5_PART2 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-5",
    moduleTitle: ch.moduleTitle || "Módulo 5. Diccionarios y Anidamiento"
  })),
  ...(window.MOD6_PART1 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-6",
    moduleTitle: ch.moduleTitle || "Módulo 6. input() y Bucles while"
  })),
  ...(window.MOD6_PART2 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-6",
    moduleTitle: ch.moduleTitle || "Módulo 6. input() y Bucles while"
  })),
  ...(window.MOD7_PART1 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-7",
    moduleTitle: ch.moduleTitle || "Módulo 7. Funciones"
  })),
  ...(window.MOD7_PART2 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-7",
    moduleTitle: ch.moduleTitle || "Módulo 7. Funciones"
  })),
  ...(window.MOD8_PART1 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-8",
    moduleTitle: ch.moduleTitle || "Módulo 8. Clases"
  })),
  ...(window.MOD8_PART2 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-8",
    moduleTitle: ch.moduleTitle || "Módulo 8. Clases"
  })),
  ...(window.MOD9_PART1 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-9",
    moduleTitle: ch.moduleTitle || "Módulo 9. Archivos y Excepciones"
  })),
  ...(window.MOD9_PART2 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-9",
    moduleTitle: ch.moduleTitle || "Módulo 9. Archivos y Excepciones"
  })),
  ...(window.MOD10_PART1 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-10",
    moduleTitle: ch.moduleTitle || "Módulo 10. Probar tu código"
  })),
  ...(window.MOD10_PART2 || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-10",
    moduleTitle: ch.moduleTitle || "Módulo 10. Probar tu código"
  })),
  ...(window.MOD11_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-11",
    moduleTitle: ch.moduleTitle || "Módulo 11. Python Pythónico"
  })),
  ...(window.MOD12_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-12",
    moduleTitle: ch.moduleTitle || "Módulo 12. Funciones Avanzadas"
  })),
  ...(window.MOD13_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-13",
    moduleTitle: ch.moduleTitle || "Módulo 13. POO Avanzada"
  })),
  ...(window.MOD14_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-14",
    moduleTitle: ch.moduleTitle || "Módulo 14. Errores, Recursos y Datos"
  })),
  ...(window.MOD15_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-15",
    moduleTitle: ch.moduleTitle || "Módulo 15. Herramientas del Desarrollador"
  })),
  ...(window.MOD16_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-16",
    moduleTitle: ch.moduleTitle || "Módulo 16. Algoritmos y Estructuras"
  })),
  ...(window.MOD17_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-17",
    moduleTitle: ch.moduleTitle || "Módulo 17. Regex y Procesamiento de Texto"
  })),
  ...(window.MOD18_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mod-18",
    moduleTitle: ch.moduleTitle || "Módulo 18. Concurrencia y Rendimiento"
  })),
  ...(window.MOD_DB_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mdb",
    moduleTitle: ch.moduleTitle || "Ruta: Bases de datos"
  })),
  ...(window.MOD_AUTO_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mauto",
    moduleTitle: ch.moduleTitle || "Ruta: Automatización"
  })),
  ...(window.MOD_WEB_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mweb",
    moduleTitle: ch.moduleTitle || "Ruta: Web y APIs"
  })),
  ...(window.MOD_DATOS_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mdatos",
    moduleTitle: ch.moduleTitle || "Ruta: Datos"
  })),
  ...(window.MOD_PORTAFOLIO_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mportafolio",
    moduleTitle: ch.moduleTitle || "Proyecto final"
  })),
  ...(window.MOD_DIAG_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mdiag",
    moduleTitle: ch.moduleTitle || "Evaluación diagnóstica"
  })),
  ...(window.MOD_EXAM_DATA || []).map((ch) => ({
    ...ch,
    moduleId: ch.moduleId || "mexam",
    moduleTitle: ch.moduleTitle || "Exámenes y competencias"
  }))
];

window.BOOK_MODULES = window.BOOK_CHAPTERS.reduce((modules, ch) => {
  const modId = ch.moduleId || "general";
  const modTitle = ch.moduleTitle || "Contenido";
  let mod = modules.find((m) => m.id === modId);
  if (!mod) {
    mod = { id: modId, title: modTitle, chapters: [] };
    modules.push(mod);
  }
  mod.chapters.push(ch);
  return modules;
}, []);
