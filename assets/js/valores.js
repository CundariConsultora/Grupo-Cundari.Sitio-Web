/* Muestra en las páginas lo que está cargado en datos.js. No hace falta editar este archivo. */
(function () {
  'use strict';

  var D = window.CUNDARI_DATOS;
  if (!D) return;

  var DAY = 86400000;
  var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  function fecha(iso) { var p = iso.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
  function dias(iso) { return Math.round((fecha(iso) - hoy) / DAY); }
  var numero = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var pesos = { format: function (n) { return '$' + numero.format(n); } };
  var larga = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long' });
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function externo(url, text) {
    var a = el('a', 'text-link', text);
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.appendChild(el('span', 'visually-hidden', ' (se abre en una pestaña nueva)'));
    return a;
  }

  // Trimestre en curso: puede no tener valor cargado todavía
  var actual = D.ut.filter(function (t) { return dias(t.desde) <= 0 && dias(t.hasta) >= 0; })[0];
  var vigente = actual && actual.valor ? actual : null;

  /* Reloj de la portada */
  var dial = document.querySelector('.dial');
  if (dial) {
    var val = dial.querySelector('.dial__value');
    var left = dial.querySelector('.dial__left');
    if (vigente) {
      var total = (fecha(vigente.hasta) - fecha(vigente.desde)) / DAY + 1;
      var quedan = dias(vigente.hasta);
      val.textContent = pesos.format(vigente.valor);
      left.textContent = quedan === 0 ? 'Vence hoy' : quedan === 1 ? 'Vence mañana' : 'Vence en ' + quedan + ' días';
      dial.querySelector('.dial__until').textContent = 'Vigente hasta el ' + larga.format(fecha(vigente.hasta));
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        dial.style.setProperty('--resto', Math.max(1.5, (quedan + 1) / total * 100).toFixed(1));
      }); });
    } else {
      val.textContent = 'En revisión';
      left.textContent = 'Empezó un nuevo trimestre';
      dial.querySelector('.dial__until').textContent = 'Estamos confirmando el valor';
    }
  }

  /* Montos calculados en UT: <span data-ut="1000"> */
  document.querySelectorAll('[data-ut]').forEach(function (n) {
    n.textContent = vigente ? pesos.format(vigente.valor * +n.getAttribute('data-ut')) : 'A confirmar';
  });

  /* Tabla de la UT y selector de la calculadora */
  var tabla = document.getElementById('ut-tabla');
  if (tabla) {
    tabla.textContent = '';
    D.ut.forEach(function (t) {
      var tr = el('tr');
      var th = el('th', '', t.nombre); th.scope = 'row';
      if (t === actual) { th.appendChild(document.createTextNode(' ')); th.appendChild(el('span', 'tag', 'Vigente hoy')); }
      var td = el('td', t.valor ? 'amount' : '', t.valor ? pesos.format(t.valor) : 'Todavía no confirmado');
      td.setAttribute('data-label', 'Valor de la UT');
      var tn = el('td'); tn.setAttribute('data-label', 'Fuente');
      if (t.fuente) tn.appendChild(externo(t.fuente, t.norma)); else tn.textContent = t.norma || '';
      tr.appendChild(th); tr.appendChild(td); tr.appendChild(tn); tabla.appendChild(tr);
    });
  }
  var sel = document.getElementById('calc-q');
  if (sel) {
    sel.textContent = '';
    D.ut.slice().reverse().forEach(function (t) {
      var o = el('option', '', t.nombre + ': ' + (t.valor ? pesos.format(t.valor) : 'a confirmar'));
      o.value = t.valor || ''; o.disabled = !t.valor; o.selected = t === vigente;
      sel.appendChild(o);
    });
  }

  /* Fechas: calendario completo y resumen de la portada */
  function item(f, n) {
    var li = el('li', 'cal-item' + (n < 0 ? ' is-past' : n <= 30 ? ' is-soon' : ''));
    var d = fecha(f.dia);
    var t = el('time', 'cal-item__date'); t.dateTime = f.dia;
    t.appendChild(el('span', 'cal-item__day', String(d.getDate())));
    t.appendChild(el('span', '', new Intl.DateTimeFormat('es-AR', { month: 'short', year: 'numeric' }).format(d)));
    var b = el('div', 'cal-item__body');
    var m = el('div', 'row-meta');
    m.appendChild(el('span', 'tag', f.organismo));
    m.appendChild(el('span', 'cal-item__status', n < 0 ? 'Fecha cumplida' : n === 0 ? 'Hoy' : n === 1 ? 'Mañana' : 'Faltan ' + n + ' días'));
    b.appendChild(m); b.appendChild(el('h3', '', f.titulo)); b.appendChild(el('p', '', f.detalle));
    if (f.fuente) b.appendChild(externo(f.fuente, f.fuenteNombre || 'Fuente oficial'));
    li.appendChild(t); li.appendChild(b);
    return li;
  }
  var fechas = D.fechas.slice().sort(function (a, b) { return a.dia < b.dia ? -1 : 1; });
  var proximas = fechas.filter(function (f) { return dias(f.dia) >= 0; });

  var lista = document.getElementById('cal-upcoming');
  if (lista) {
    lista.textContent = '';
    proximas.forEach(function (f) { lista.appendChild(item(f, dias(f.dia))); });
    var past = document.getElementById('cal-past');
    fechas.filter(function (f) { return dias(f.dia) < 0; }).reverse().forEach(function (f) { past.appendChild(item(f, -1)); });
    document.getElementById('cal-past-wrap').hidden = !past.children.length;
  }
  var resumen = document.getElementById('home-fechas');
  if (resumen) {
    resumen.textContent = '';
    proximas.slice(0, 3).forEach(function (f) { resumen.appendChild(item(f, dias(f.dia))); });
  }

  /* Archivo .ics armado con las mismas fechas */
  var ics = document.querySelector('[data-ics]');
  if (ics) {
    var esc = function (s) { return s.replace(/([\\;,])/g, '\\$1'); };
    var fold = function (l) { return l.replace(/(.{60})(?=.)/gu, '$1\r\n '); };
    var iso = function (d) { return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); };
    var out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Grupo Cundari//Calendario//ES', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Grupo Cundari - Vencimientos'];
    proximas.forEach(function (f) {
      var d = fecha(f.dia), fin = new Date(d); fin.setDate(fin.getDate() + 1);
      out.push('BEGIN:VEVENT', 'UID:' + f.dia + '-' + f.organismo.toLowerCase().replace(/[^a-z]/g, '') + '@cundari.com.ar',
        'DTSTAMP:' + D.revisado.replace(/-/g, '') + 'T120000Z', 'DTSTART;VALUE=DATE:' + iso(d), 'DTEND;VALUE=DATE:' + iso(fin),
        'SUMMARY:' + esc(f.organismo + ': ' + f.titulo), 'DESCRIPTION:' + esc(f.detalle + (f.fuente ? ' Fuente: ' + f.fuente : '')),
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(f.titulo), 'TRIGGER:-P7D', 'END:VALARM', 'END:VEVENT');
    });
    out.push('END:VCALENDAR');
    ics.href = URL.createObjectURL(new Blob([out.map(fold).join('\r\n') + '\r\n'], { type: 'text/calendar' }));
    ics.download = 'vencimientos-cundari.ics';
  }

  document.querySelectorAll('[data-revisado]').forEach(function (n) {
    n.textContent = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long', year: 'numeric' }).format(fecha(D.revisado));
  });
})();
