(function () {
  "use strict";
  var direct = document.querySelector('meta[name="pybook-redirect"]');
  if (direct && direct.content) {
    window.location.replace(direct.content);
    return;
  }
  var baseMeta = document.querySelector('meta[name="pybook-base-url"]');
  var idsMeta = document.querySelector('meta[name="pybook-known-ids"]');
  if (!baseMeta || !idsMeta) return;
  try {
    var known = new Set(JSON.parse(idsMeta.content || "[]"));
    var pathPart = window.location.pathname.replace(/\/$/, "").split("/").pop() || "";
    var slug = pathPart.replace(/\.html$/i, "");
    if (known.has(slug)) {
      window.location.replace(baseMeta.content + "#" + slug);
    }
  } catch {
    // noop
  }
})();
