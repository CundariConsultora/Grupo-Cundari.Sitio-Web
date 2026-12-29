/* Grupo Cundari — comportamiento del sitio. Sin dependencias. */
(function () {
  'use strict';

  var desktop = window.matchMedia('(min-width: 1100px)');

  /* ---------------------------------------------------------------------
     Navegación: menú mobile + submenús (patrón "disclosure")
     --------------------------------------------------------------------- */
  var menuButton = document.querySelector('.menu-button');
  var nav = document.getElementById('site-nav');
  var toggles = document.querySelectorAll('.site-nav__toggle');

  function setMenu(open) {
    if (!menuButton || !nav) return;
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  function closeSubmenus(except) {
    toggles.forEach(function (t) {
      if (t !== except) t.setAttribute('aria-expanded', 'false');
    });
  }

  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });
  }

  toggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      // En escritorio solo un submenú abierto a la vez; en mobile funcionan como acordeón
      if (desktop.matches) closeSubmenus(toggle);
      toggle.setAttribute('aria-expanded', String(open));
    });
  });

  // En mobile, el grupo de la página actual arranca abierto
  if (!desktop.matches) {
    var current = document.querySelector('.site-nav__toggle.is-current');
    if (current) current.setAttribute('aria-expanded', 'true');
  }
  desktop.addEventListener('change', function () { closeSubmenus(); setMenu(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = document.querySelector('.site-nav__toggle[aria-expanded="true"]');
    if (open && desktop.matches) { open.setAttribute('aria-expanded', 'false'); open.focus(); return; }
    if (menuButton && menuButton.getAttribute('aria-expanded') === 'true') { setMenu(false); menuButton.focus(); }
  });

  document.addEventListener('click', function (e) {
    if (desktop.matches && !e.target.closest('.site-nav__list')) closeSubmenus();
  });

  // Al salir con Tab de un submenú de escritorio, se cierra
  document.querySelectorAll('.site-nav__list > li').forEach(function (item) {
    item.addEventListener('focusout', function (e) {
      if (desktop.matches && !item.contains(e.relatedTarget)) {
        var t = item.querySelector('.site-nav__toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Tocar un link de ancla en el menú mobile cierra el panel
  if (nav) {
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && !desktop.matches) setMenu(false);
    });
  }

  /* ---------------------------------------------------------------------
     Botones flotantes: aparecen al pasar la primera pantalla, para no
     tapar el título ni los botones del encabezado
     --------------------------------------------------------------------- */
  var fabs = document.querySelector('.fab-group');
  if (fabs) {
    var updateFabs = function () {
      var panelOpen = fabs.querySelector('.faq-panel:not([hidden])');
      fabs.classList.toggle('is-hidden', window.scrollY < window.innerHeight * 0.6 && !panelOpen);
    };
    updateFabs();
    window.addEventListener('scroll', updateFabs, { passive: true });
  }

  /* ---------------------------------------------------------------------
     Panel flotante de preguntas frecuentes
     --------------------------------------------------------------------- */
  var faqButton = document.querySelector('.fab--faq');
  var faqPanel = document.getElementById('faq-panel');
  if (faqButton && faqPanel) {
    var setPanel = function (open) {
      faqPanel.hidden = !open;
      faqButton.setAttribute('aria-expanded', String(open));
    };
    faqButton.addEventListener('click', function () { setPanel(faqPanel.hidden); });
    document.addEventListener('click', function (e) {
      if (!faqPanel.hidden && !faqPanel.contains(e.target) && !faqButton.contains(e.target)) setPanel(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !faqPanel.hidden) { setPanel(false); faqButton.focus(); }
    });
  }

  /* ---------------------------------------------------------------------
     Pestañas (FAQ por jurisdicción) — patrón ARIA tabs
     --------------------------------------------------------------------- */
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
    // Sin JS todos los paneles quedan visibles; con JS se muestra uno.
    // Permite enlazar directo a una pestaña: faq.html#faq-pba
    var fromHash = location.hash && list.querySelector('[aria-controls="' + location.hash.slice(1) + '"]');
    list.hidden = false;
    select(fromHash || tabs[0], false);
    window.addEventListener('hashchange', function () {
      var t = list.querySelector('[aria-controls="' + location.hash.slice(1) + '"]');
      if (t) select(t, false);
    });
  });

  /* ---------------------------------------------------------------------
     Formularios (Web3Forms)
     --------------------------------------------------------------------- */
  // Copia en la planilla de Google: data-planilla es la URL de envío del Google Form
  // y data-planilla-campos relaciona cada campo del formulario con su "entry" allá.
  function guardarCopia(form) {
    var url = form.getAttribute('data-planilla');
    if (!url) return;
    var datos = Object.fromEntries(new FormData(form));
    var campos = JSON.parse(form.getAttribute('data-planilla-campos'));
    var cuerpo = new URLSearchParams();
    Object.keys(campos).forEach(function (n) { cuerpo.append('entry.' + campos[n], datos[n] || ''); });
    fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, body: cuerpo }).catch(function () { /* ya salió por mail */ });
  }

  document.querySelectorAll('form[data-web3forms]').forEach(function (form) {
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    var idle = button.textContent;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      button.disabled = true;
      button.textContent = button.getAttribute('data-sending') || 'Enviando…';
      status.textContent = '';
      status.className = 'form-status';

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (!data.success) throw new Error(data.message || 'Error');
          guardarCopia(form);
          form.reset();
          status.classList.add('is-success');
          status.textContent = form.getAttribute('data-success');
        })
        .catch(function () {
          status.classList.add('is-error');
          status.textContent = form.getAttribute('data-error');
        })
        .finally(function () {
          button.disabled = false;
          button.textContent = idle;
        });
    });
  });

  // Trámite precargado cuando se llega desde una página de organismo (?tramite=pna#contacto)
  var tramite = document.getElementById('contact-tramite');
  if (tramite) {
    var match = location.search.match(/[?&]tramite=([a-z-]+)/);
    if (match) {
      var option = tramite.querySelector('option[data-key="' + match[1] + '"]');
      if (option) tramite.value = option.value;
    }
  }

  // Resultado del diagnóstico precargado en la consulta (?diag=...)
  var message = document.getElementById('contact-message');
  if (message) {
    var diag = location.search.match(/[?&]diag=([^&#]+)/);
    if (diag) { try { message.value = decodeURIComponent(diag[1]); } catch (e) { /* URL mal formada: se ignora */ } }
  }

  /* ---------------------------------------------------------------------
     Semáforo de vencimientos (vista de ejemplo del portal)
     --------------------------------------------------------------------- */
  var DAY = 86400000;
  var today = new Date(); today.setHours(0, 0, 0, 0);
  function plural(n, s, p) { return n + ' ' + (n === 1 ? s : p); }

  var fmtDate = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short', year: 'numeric' });
  document.querySelectorAll('tr[data-offset]').forEach(function (tr) {
    var off = +tr.getAttribute('data-offset');
    var windowDays = +tr.getAttribute('data-window');
    var due = new Date(today.getTime() + off * DAY);
    var st = tr.querySelector('.sem-status');
    tr.querySelector('.sem-date').textContent = fmtDate.format(due);
    var cls = off < 0 ? 'late' : off <= windowDays ? 'soon' : 'ok';
    st.className = 'sem-status sem-status--' + cls;
    st.textContent = off < 0 ? 'Vencido hace ' + plural(-off, 'día', 'días')
      : off <= windowDays ? 'Vence en ' + plural(off, 'día', 'días') : 'Vigente';
  });

  /* ---------------------------------------------------------------------
     Compartir (Web Share API con copia del link como alternativa)
     --------------------------------------------------------------------- */
  document.querySelectorAll('[data-share]').forEach(function (btn) {
    var status = document.querySelector('.share-status');
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var data = { title: document.title, url: location.href.split('#')[0] };
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      if (navigator.clipboard) {
        navigator.clipboard.writeText(data.url).then(function () {
          if (status) status.textContent = 'Link copiado. Ya lo podés pegar en WhatsApp o en un email.';
        });
      }
    });
  });

  /* ---------------------------------------------------------------------
     Carruseles: la pieza del centro se agranda. Avanzan cada 3 segundos y se
     detienen con el mouse o el foco encima, y con "reducir movimiento"
     --------------------------------------------------------------------- */
  document.querySelectorAll('[data-carousel]').forEach(function (car) {
    var items = Array.prototype.slice.call(car.querySelector('.carousel__track').children);
    var n = items.length, half = Math.floor(n / 2), active = 0, last = [];
    var pauseBtn = car.querySelector('[data-pause]');
    var paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hold = false, visible = false;

    function render() {
      items.forEach(function (it, i) {
        var o = ((i - active + half) % n + n) % n - half;
        // El que pasa de una punta a la otra no cruza la pantalla
        it.classList.toggle('is-wrap', last[i] !== undefined && Math.abs(o - last[i]) > 1);
        it.classList.toggle('is-active', o === 0);
        it.style.setProperty('--o', o);
        last[i] = o;
      });
    }
    function go(d) { active = (active + d + n) % n; render(); }
    function setPaused(p) {
      paused = p;
      car.classList.toggle('is-paused', p);
      pauseBtn.setAttribute('aria-label', p ? 'Reanudar' : 'Pausar');
    }
    car.classList.add('is-ready');
    render(); setPaused(paused);
    car.querySelector('[data-prev]').addEventListener('click', function () { go(-1); });
    car.querySelector('[data-next]').addEventListener('click', function () { go(1); });
    pauseBtn.addEventListener('click', function () { setPaused(!paused); });
    var track = car.querySelector('.carousel__track');
    track.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold = true; });
    track.addEventListener('pointerleave', function () { hold = false; });
    var x0 = null;
    track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    });
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(car);
    setInterval(function () {
      if (!paused && !hold && visible && !document.hidden && !car.querySelector(':focus-visible')) go(1);
    }, 3000);
  });

  /* ---------------------------------------------------------------------
     Portada: una foto por gestión, cambia cada 5 segundos
     --------------------------------------------------------------------- */
  document.querySelectorAll('[data-fotos]').forEach(function (box) {
    var fotos = Array.prototype.slice.call(box.querySelectorAll('img'));
    var link = box.querySelector('[data-foto-link]'), btn = box.querySelector('[data-pause]');
    var active = 0, hold = false, visible = true, timer;
    var paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Cada foto se baja recién cuando le toca a la anterior
    function load(i) {
      var f = fotos[i];
      if (!f.dataset.src) return;
      f.srcset = f.dataset.srcset; f.src = f.dataset.src;
      delete f.dataset.src; delete f.dataset.srcset;
    }
    function next() {
      var i = (active + 1) % fotos.length;
      if (paused || hold || !visible || document.hidden || box.querySelector(':focus-visible')) return;
      load(i);
      if (!fotos[i].complete) return;
      // Si una foto no se pudo bajar, se saltea
      if (!fotos[i].naturalWidth) { fotos.splice(i, 1); if (i < active) active--; return; }
      fotos[active].classList.remove('is-active');
      fotos[i].classList.add('is-active');
      link.textContent = fotos[i].dataset.rotulo;
      link.href = fotos[i].dataset.href;
      active = i;
      load((i + 1) % fotos.length);
    }
    function start() { clearInterval(timer); timer = setInterval(next, 5000); }
    function setPaused(p) {
      paused = p;
      box.classList.toggle('is-paused', p);
      btn.setAttribute('aria-label', p ? 'Reanudar las fotos' : 'Pausar las fotos');
      start();
    }
    btn.hidden = false;
    btn.addEventListener('click', function () { setPaused(!paused); });
    box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold = true; });
    box.addEventListener('pointerleave', function () { hold = false; start(); });
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(box);
    window.addEventListener('load', function () { if (!paused) load(1); });
    setPaused(paused);
  });

  /* ---------------------------------------------------------------------
     Mostrar / ocultar contraseña
     --------------------------------------------------------------------- */
  document.querySelectorAll('.password-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = document.getElementById(btn.getAttribute('aria-controls'));
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-pressed', String(show));
      btn.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
    });
  });
})();
