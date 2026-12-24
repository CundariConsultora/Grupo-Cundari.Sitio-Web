/* Habilitación en CABA según las categorías del art. 439 de la Ley 5688.
   Tasas: Ley 6928, Anexo I, art. 74. Seguro: Disposición 12/DGSPR/2018. La UT está en datos.js. */
(function () {
  'use strict';

  var form = document.getElementById('calc-form');
  if (!form || !window.CUNDARI_DATOS) return;
  var UT_GENERAL = 1872, UT_ELECTRONICA = 1250.93;

  var ut = window.CUNDARI_UT;
  var numero = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var entero = new Intl.NumberFormat('es-AR');
  function $(id) { return document.getElementById(id); }
  function pesos(n) { return ut ? '$' + numero.format(n * ut.valor) : 'A confirmar'; }
  $('calc-ut').textContent = ut ? ' ($' + numero.format(ut.valor) + ')' : ', que está en revisión';

  function update() {
    var c = new FormData(form).getAll('cat');
    if (!c.length) {
      ['calc-tasa', 'calc-seguro'].forEach(function (id) { $(id).textContent = 'Marcá un servicio'; $(id + '-nota').textContent = ''; });
      return;
    }
    var armas = c.some(function (x) { return x[0] === '1'; });
    var electronica = c.indexOf('2d') > -1;
    var fisica = c.some(function (x) { return /^2[abc]$/.test(x); });
    var tasa = electronica && !armas && !fisica ? UT_ELECTRONICA : UT_GENERAL;
    var veces = armas ? (fisica || electronica ? 170 : 150) : fisica && electronica ? 30 : 20;
    $('calc-tasa').textContent = pesos(tasa);
    $('calc-tasa-nota').textContent = entero.format(tasa) + ' UT' + (tasa === UT_ELECTRONICA ? ', solo vigilancia electrónica' : '');
    $('calc-seguro').textContent = pesos(tasa * veces);
    $('calc-seguro-nota').textContent = veces + ' veces la tasa de habilitación';
  }
  form.addEventListener('change', update);
  update();
})();
