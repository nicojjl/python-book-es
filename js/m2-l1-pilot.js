(function (global) {
  'use strict';

  function handleCheck(btn) {
    var box = btn.closest('#m2l1-interaccion');
    if (!box) return;
    var fb = box.querySelector('[data-pilot-feedback], #m2l1-qc-fb');
    if (!fb) return;
    var sel = box.querySelector('input[name="m2l1-qc"]:checked');
    if (!sel) {
      fb.textContent = 'Elige una opción antes de comprobar.';
      return;
    }
    var expected = box.getAttribute('data-expected') || 'b';
    if (sel.value === expected) {
      fb.textContent = box.getAttribute('data-ok-msg') || 'Correcto: los índices empiezan en 0, así que pedidos[2] salta directo a la tercera casilla ("medialuna").';
    } else {
      fb.textContent = box.getAttribute('data-err-msg') || 'Revisa el índice en el diagrama: [0] es "cafe cortado", [1] es "te verde" y [2] es "medialuna".';
    }
  }

  function goToAnchor(id) {
    var target = global.document.getElementById(id);
    if (!target) return false;
    var navLinks = global.document.querySelectorAll('.m2l1-jump-nav a[href^="#"]');
    navLinks.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
    });
    if (id === 'm2l1-lectura' && target.tagName === 'DETAILS') {
      target.open = true;
      var summary = target.querySelector('summary');
      if (summary) {
        if (summary.scrollIntoView) summary.scrollIntoView({ behavior: 'auto', block: 'start' });
        summary.focus({ preventScroll: true });
        return true;
      }
    }
    if (target.scrollIntoView) target.scrollIntoView({ behavior: 'auto', block: 'start' });
    target.focus({ preventScroll: true });
    return true;
  }

  global.document.addEventListener('click', function (ev) {
    var checkBtn = ev.target.closest && ev.target.closest('#m2l1-interaccion [data-pilot-check], #m2l1-qc-btn');
    if (checkBtn) {
      handleCheck(checkBtn);
      return;
    }
    var link = ev.target.closest && ev.target.closest('.m2l1-jump-nav a[href^="#"], [data-open-lectura]');
    if (link) {
      var id = (link.getAttribute('href') || '').replace(/^#/, '');
      if (global.document.getElementById(id)) {
        ev.preventDefault();
        goToAnchor(id);
      }
    }
  });

  global.document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    var link = ev.target.closest && ev.target.closest('.m2l1-jump-nav a[href^="#"], [data-open-lectura]');
    if (!link) return;
    var id = (link.getAttribute('href') || '').replace(/^#/, '');
    if (global.document.getElementById(id)) {
      ev.preventDefault();
      goToAnchor(id);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
