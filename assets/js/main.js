/* CUNDARI — comportamiento del sitio. Sin dependencias. */
(function () {
  'use strict';

  var desktop = window.matchMedia('(min-width: 900px)');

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
     Fechas: cuenta regresiva del calendario y semáforo de vencimientos
     --------------------------------------------------------------------- */
  var DAY = 86400000;
  var today = new Date(); today.setHours(0, 0, 0, 0);
  function daysUntil(iso) {
    var p = iso.split('-');
    return Math.round((new Date(+p[0], p[1] - 1, +p[2]) - today) / DAY);
  }
  function plural(n, s, p) { return n + ' ' + (n === 1 ? s : p); }

  var upcoming = document.getElementById('cal-upcoming');
  if (upcoming) {
    var past = document.getElementById('cal-past');
    Array.prototype.slice.call(upcoming.querySelectorAll('.cal-item')).forEach(function (li) {
      var n = daysUntil(li.getAttribute('data-date'));
      var status = li.querySelector('.cal-item__status');
      if (n < 0) {
        status.textContent = 'Fecha cumplida';
        li.classList.add('is-past');
        past.insertBefore(li, past.firstChild);
      } else {
        status.textContent = n === 0 ? 'Hoy' : 'Faltan ' + plural(n, 'día', 'días');
        if (n <= 30) li.classList.add('is-soon');
      }
    });
    document.getElementById('cal-past-wrap').hidden = !past.children.length;
  }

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
