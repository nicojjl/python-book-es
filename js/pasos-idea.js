(function (global) {
  'use strict';

  function initPasosIdea(root) {
    if (!root || root.dataset.pasosIdeaInit === '1') return null;
    root.dataset.pasosIdeaInit = '1';

    var screens = Array.prototype.slice.call(
      root.querySelectorAll('[data-paso-screen]')
    );
    var links = Array.prototype.slice.call(
      root.querySelectorAll('.pasos-idea__nav a[href^="#"]')
    );
    if (!screens.length) return null;

    var history = [];
    var currentId = screens[0].id;

    function findScreen(id) {
      for (var i = 0; i < screens.length; i += 1) {
        if (screens[i].id === id) return screens[i];
      }
      return null;
    }

    function activateStep(id, options) {
      var opts = options || {};
      var target = findScreen(id);
      if (!target) return false;

      if (opts.recordHistory !== false && currentId && currentId !== id) {
        history.push(currentId);
      }
      currentId = id;

      screens.forEach(function (screen) {
        var active = screen.id === id;
        screen.classList.toggle('is-active', active);
      });

      links.forEach(function (link) {
        var hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
        if (hrefId === id) {
          link.setAttribute('aria-current', 'step');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      if (opts.updateHash !== false && global.history && global.history.replaceState) {
        global.history.replaceState(null, '', '#' + id);
      }

      if (opts.focus) {
        var focusTarget = target.querySelector('h2') || target;
        if (!focusTarget.hasAttribute('tabindex')) {
          focusTarget.setAttribute('tabindex', '-1');
        }
        focusTarget.focus({ preventScroll: false });
      }
      return true;
    }

    function goBackStep() {
      var prevId = history.pop();
      if (!prevId) {
        var idx = screens.findIndex(function (s) { return s.id === currentId; });
        prevId = idx > 0 ? screens[idx - 1].id : screens[0].id;
      }
      return activateStep(prevId, { recordHistory: false, focus: true });
    }

    links.forEach(function (link) {
      link.addEventListener('click', function (ev) {
        var id = (link.getAttribute('href') || '').replace(/^#/, '');
        if (findScreen(id)) {
          ev.preventDefault();
          activateStep(id, { focus: true });
        }
      });
      link.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          var id = (link.getAttribute('href') || '').replace(/^#/, '');
          if (findScreen(id)) {
            ev.preventDefault();
            activateStep(id, { focus: true });
          }
        }
      });
    });

    root.addEventListener('click', function (ev) {
      var backBtn = ev.target.closest('[data-paso-back]');
      if (backBtn && root.contains(backBtn)) {
        ev.preventDefault();
        goBackStep();
        return;
      }

      var jumpBtn = ev.target.closest('[data-paso-go]');
      if (jumpBtn && root.contains(jumpBtn)) {
        ev.preventDefault();
        activateStep(jumpBtn.getAttribute('data-paso-go'), { focus: true });
        return;
      }

      var predictBtn = ev.target.closest('[data-paso-check="predict"]');
      if (predictBtn && root.contains(predictBtn)) {
        var screen = predictBtn.closest('[data-paso-screen]');
        var selected = screen.querySelector('input[type="radio"]:checked');
        var fb = screen.querySelector('[data-paso-feedback]');
        var expected = screen.getAttribute('data-expected');
        if (!selected) {
          fb.textContent = 'Elige una predicción antes de comprobar.';
          return;
        }
        if (selected.value === expected) {
          fb.textContent = 'Correcto: 2·3 + 4 = 10, respeta exactamente el cupo del enlace.';
        } else {
          fb.textContent = 'Revisa el consumo: la primera variable usa 2 unidades por envío (2·3 + 4 = 10 ≤ 10).';
        }
        return;
      }

      var taskBtn = ev.target.closest('[data-paso-check="task"]');
      if (taskBtn && root.contains(taskBtn)) {
        var tScreen = taskBtn.closest('[data-paso-screen]');
        var x1El = tScreen.querySelector('[data-paso-x1]');
        var x2El = tScreen.querySelector('[data-paso-x2]');
        var tFb = tScreen.querySelector('[data-paso-feedback]');
        var cap = Number(tScreen.getAttribute('data-cap') || '12');
        var x1 = Number(x1El && x1El.value);
        var x2 = Number(x2El && x2El.value);
        if (!isFinite(x1) || !isFinite(x2) || x1 < 0 || x2 < 0) {
          tFb.textContent = 'Ingresa dos números mayores o iguales a 0.';
          return;
        }
        var uso = 2 * x1 + x2;
        if (uso <= cap) {
          tFb.textContent = 'Factible: 2(' + x1 + ') + ' + x2 + ' = ' + uso + ' ≤ ' + cap + ' (holgura ' + (cap - uso) + ').';
        } else {
          tFb.textContent = 'No factible: 2(' + x1 + ') + ' + x2 + ' = ' + uso + ' supera el cupo de ' + cap + ' por ' + (uso - cap) + '.';
        }
      }
    });

    global.addEventListener('hashchange', function () {
      var hashId = (global.location.hash || '').replace(/^#/, '');
      if (hashId && findScreen(hashId)) {
        activateStep(hashId, { updateHash: false, focus: true });
      }
    });

    var initialHash = (global.location.hash || '').replace(/^#/, '');
    if (initialHash && findScreen(initialHash)) {
      activateStep(initialHash, { recordHistory: false, updateHash: false });
    } else {
      activateStep(currentId, { recordHistory: false, updateHash: false });
    }

    return {
      activateStep: activateStep,
      goBackStep: goBackStep,
      getCurrentId: function () { return currentId; },
      getHistory: function () { return history.slice(); }
    };
  }

  global.PyBookPasosIdea = { init: initPasosIdea };

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', function () {
        global.document.querySelectorAll('[data-pasos-idea]').forEach(initPasosIdea);
      });
    } else {
      global.document.querySelectorAll('[data-pasos-idea]').forEach(initPasosIdea);
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
