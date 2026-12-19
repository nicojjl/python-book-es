(function (global) {
  'use strict';

  function copyText(text) {
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      return global.navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = global.document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        global.document.body.appendChild(ta);
        ta.select();
        var ok = global.document.execCommand('copy');
        global.document.body.removeChild(ta);
        if (ok) resolve();
        else reject(new Error('copy_failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  function initLenguajes(root) {
    var scope = root || global.document;
    var buttons = scope.querySelectorAll('[data-lang-copy]');
    buttons.forEach(function (btn) {
      if (btn.dataset.langCopyBound === '1') return;
      btn.dataset.langCopyBound = '1';
      btn.addEventListener('click', function () {
        var slot = btn.closest('.lang-slot--codigo');
        var code = slot && slot.querySelector('pre code');
        var status = slot && slot.querySelector('.lang-copy-status');
        if (!code) return;
        var fullText = code.textContent;
        copyText(fullText).then(function () {
          if (status) status.textContent = 'Copiado (' + fullText.length + ' caracteres).';
          btn.textContent = 'Copiado';
          global.setTimeout(function () { btn.textContent = 'Copiar código'; }, 1600);
        }).catch(function () {
          if (status) status.textContent = 'No se pudo copiar automáticamente; selecciona el bloque.';
        });
      });
    });
  }

  global.PyBookLenguajes = { init: initLenguajes, copyText: copyText };

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', function () { initLenguajes(global.document); });
    } else {
      initLenguajes(global.document);
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
