(function () {
  "use strict";

  const PyBook = (window.PyBook = window.PyBook || {});

  function announce(text) {
    const els = PyBook._ctx?.els;
    if (!els?.announcer || !text) return;
    els.announcer.textContent = "";
    setTimeout(() => {
      if (els.announcer) els.announcer.textContent = text;
    }, 30);
  }

  function showSwUpdateBanner(reg) {
    if (document.getElementById("sw-update-toast")) return;
    const toast = document.createElement("div");
    toast.id = "sw-update-toast";
    toast.className = "backup-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML = `
      <span class="backup-toast-msg">Hay una versión nueva del libro</span>
      <div class="backup-toast-actions">
        <button type="button" class="backup-export-btn">Actualizar</button>
      </div>
    `;
    toast.querySelector(".backup-export-btn").addEventListener("click", () => {
      if (reg && reg.waiting) {
        reg.waiting.postMessage({ type: "SKIP_WAITING" });
      }
      toast.remove();
    });
    document.body.appendChild(toast);
  }

  PyBook.announce = announce;
  PyBook.showSwUpdateBanner = showSwUpdateBanner;
})();
