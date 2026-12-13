(function () {
  "use strict";
  const PyBook = window.PyBook;
  const PREP = "preparacion-certamen-";
  const modules = () => PyBook._ctx.manifest?.certamenModules || [];
  const idFor = m => String(m || "").replace(/^mod-/, "m");
  const moduleFor = id => PyBook._ctx.modules.find(m => idFor(m.id) === id);
  const routeFor = (m, p = "certamen-") => modules().includes(idFor(m)) ? `${p}${idFor(m)}` : "";
  const prepRouteFor = m => routeFor(m, PREP);
  const isRoute = r => typeof r === "string" && (r.startsWith("certamen-") || r.startsWith(PREP));
  const parseRoute = r => typeof r !== "string" ? null : r.startsWith(PREP) ? { kind: "prep", id: r.slice(PREP.length) } : r.startsWith("certamen-") ? { kind: "certamen", id: r.slice(9) } : null;
  const moduleForRoute = r => (r = parseRoute(r)) ? moduleFor(r.id) : null;
  const navTitleFor = m => /^mod-(\d+)$/.test(m?.id || "") ? `Certamen del Módulo ${m.id.slice(4)}` : (m?.title ? `Certamen de ${m.title.replace(/^Ruta:\s*/i, "").trim()}` : "Certamen del módulo");

  function appendModuleLink(article, chapter) {
    const route = routeFor(chapter.moduleId);
    const prepRoute = prepRouteFor(chapter.moduleId);
    const module = moduleFor(idFor(chapter.moduleId));
    if (!route || !module || module.chapters.at(-1)?.id !== chapter.id) return;
    const section = document.createElement("section");
    const title = document.createElement("h2");
    title.textContent = "Cierre del módulo";
    const links = document.createElement("p");
    links.className = "certamen-nav-links";
    const a1 = document.createElement("a");
    a1.href = `#${prepRoute}`;
    a1.textContent = "Preparación del certamen →";
    const a2 = document.createElement("a");
    a2.href = `#${route}`;
    a2.textContent = `${navTitleFor(module)} →`;
    links.append(a1, " · ", a2);
    section.append(title, links);
    article.append(section);
  }

  async function renderRoute(route, article, signal) {
    await PyBook.ensureCertamen();
    return PyBook._renderCertamenRoute(route, article, signal);
  }

  PyBook.certamen = { routeFor, prepRouteFor, isRoute, parseRoute, moduleFor, moduleForRoute, navTitleFor, appendModuleLink, renderRoute };
})();
