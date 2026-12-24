/* Diagnóstico "¿Qué habilitaciones necesito?"
   Las reglas salen del contenido del sitio (páginas de cada organismo y preguntas frecuentes). */
(function () {
  'use strict';

  var form = document.getElementById('diag-form');
  var result = document.getElementById('diag-result');
  var data = JSON.parse(document.getElementById('diag-data').textContent);
  if (!form || !result) return;

  function values(name) {
    return Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; });
  }
  function one(name) { return values(name)[0]; }

  function validate() {
    var firstInvalid = null;
    ['donde', 'tipo', 'armas', 'puertos', 'aeropuertos', 'datos', 'sociedad'].forEach(function (name) {
      var ok = values(name).length > 0;
      var fs = document.getElementById('q-' + name);
      var err = document.getElementById(name + '-error');
      err.hidden = ok;
      fs.classList.toggle('is-invalid', !ok);
      if (!ok) {
        fs.setAttribute('aria-describedby', name + '-error');
        if (!firstInvalid) firstInvalid = fs;
      }
    });
    if (firstInvalid) {
      firstInvalid.scrollIntoView({ block: 'center' });
      firstInvalid.querySelector('input').focus();
      return false;
    }
    return true;
  }

  function item(key, reason) {
    var d = data[key];
    return '<li class="result"><div class="result__head"><h4><a href="' + d.url + '">' + d.title + '</a></h4>' +
      '<span class="result__role">Nuestro rol: ' + d.role + '</span></div><p>' + reason + '</p></li>';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;

    var donde = values('donde');
    var tipo = one('tipo');
    var required = [];
    var review = [];
    var keys = [];

    if (donde.indexOf('caba') > -1) {
      var tecnico = tipo === 'fisica' ? 'un Director Técnico para seguridad física'
        : tipo === 'electronica' ? 'un Responsable Técnico para seguridad electrónica'
        : 'un Director Técnico (seguridad física) y un Responsable Técnico (seguridad electrónica)';
      required.push(item('caba', 'Vas a prestar servicios en la Ciudad de Buenos Aires. La habilitación requiere ' + tecnico + '.'));
      keys.push('caba');
    }
    if (donde.indexOf('pba') > -1) {
      required.push(item('pba', 'Vas a prestar servicios en la Provincia. Una habilitación en CABA no alcanza: la Provincia exige la suya propia.'));
      keys.push('pba');
    }
    if (donde.indexOf('otras') > -1) {
      required.push(item('cobertura-nacional', 'Cada provincia tiene su propio trámite, formularios y plazos.'));
      keys.push('cobertura-nacional');
    }
    if (one('armas') === 'si') {
      required.push(item('renar', 'Tu personal va a trabajar con armas: la empresa inscribe el material controlado y cada vigilador armado necesita su CLU vigente.'));
      keys.push('renar');
    }
    if (one('puertos') === 'si') {
      var origen = (donde.indexOf('caba') > -1 || donde.indexOf('pba') > -1) ? ''
        : ' Atención: la PNA pide como antecedente la habilitación vigente en la jurisdicción de origen (CABA o PBA).';
      required.push(item('pna', 'Vas a operar en puertos, terminales o vías navegables. Se suma a tu habilitación de origen.' + origen));
      keys.push('pna');
    }
    if (one('aeropuertos') === 'si') {
      required.push(item('psa', 'Vas a operar en el ámbito aeroportuario, donde la habilitación de la PSA es obligatoria.'));
      keys.push('psa');
    }
    var datos = one('datos');
    if (datos === 'si' || datos === 'nose') {
      required.push(item('proteccion-datos', datos === 'si'
        ? 'Tu empresa guarda datos personales: en general está alcanzada por la Ley 25.326 y debe inscribirse ante la AAIP.'
        : 'Las empresas de seguridad manejan legajos, datos de clientes y a menudo videovigilancia: en general están alcanzadas por la Ley 25.326.'));
      keys.push('proteccion-datos');
    } else {
      review.push(item('proteccion-datos', 'Si más adelante guardás legajos, datos de clientes o imágenes de videovigilancia, vas a estar alcanzado por la Ley 25.326.'));
    }
    if (donde.indexOf('caba') > -1) {
      required.push(item('capacitacion', 'En CABA cada vigilador necesita el curso de formación aprobado para ser habilitado.'));
      keys.push('capacitacion');
    } else {
      review.push(item('capacitacion', 'Los cursos de formación y actualización tienen una validez determinada y hay que renovarlos.'));
    }

    var first = document.getElementById('diag-first');
    first.innerHTML = one('sociedad') === 'no'
      ? '<div class="notice notice--warn"><div><strong>Primer paso: constituir la sociedad.</strong> Constituí la SA o SRL antes de iniciar cualquier habilitación: en CABA, sin persona jurídica constituida no se puede iniciar el trámite.</div></div>'
      : '';

    document.getElementById('diag-required').innerHTML = required.join('');
    document.getElementById('diag-review').innerHTML = review.join('');
    document.getElementById('diag-review-wrap').hidden = review.length === 0;

    var names = keys.map(function (k) { return data[k].title; });
    document.getElementById('diag-summary').textContent = 'Según tus respuestas, te corresponden ' + keys.length +
      (keys.length === 1 ? ' habilitación.' : ' habilitaciones.');

    var summary = 'Hice el diagnóstico en el sitio. Resultado: ' + names.join(', ') + '.' +
      (one('sociedad') === 'no' ? ' La empresa todavía no está constituida.' : '');
    document.getElementById('diag-send').href = 'index.html?tramite=' + (keys[0] || '') +
      '&diag=' + encodeURIComponent(summary) + '#contacto';

    form.hidden = true;
    result.hidden = false;
    result.focus();
    window.scrollTo(0, result.getBoundingClientRect().top + window.scrollY - 100);
  });

  // Al corregir una respuesta, se limpia su error
  form.addEventListener('change', function (e) {
    var fs = e.target.closest('fieldset');
    if (!fs) return;
    fs.classList.remove('is-invalid');
    var err = fs.querySelector('.quiz__error');
    if (err) err.hidden = true;
  });

  document.getElementById('diag-print').addEventListener('click', function () { window.print(); });
  document.getElementById('diag-reset').addEventListener('click', function () {
    form.reset();
    result.hidden = true;
    form.hidden = false;
    form.querySelector('input').focus();
  });
})();
