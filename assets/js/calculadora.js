/* Calculadora de aranceles. Los valores viven en el HTML (mismos datos que las tablas). */
(function () {
  'use strict';

  var q = document.getElementById('calc-q');
  if (!q) return;
  var ut = document.getElementById('calc-ut');
  var utOut = document.getElementById('calc-ut-out');
  var pba = document.getElementById('calc-pba');
  var clu = document.getElementById('calc-clu');
  var cluN = document.getElementById('calc-clu-n');
  var total = document.getElementById('calc-total');
  var fmt = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 2 });

  function num(el) { var v = parseFloat(el.value); return isFinite(v) && v > 0 ? v : 0; }

  function update() {
    var caba = num(ut) * (parseFloat(q.value) || 0);
    var sum = caba;
    if (pba.checked) sum += parseFloat(pba.getAttribute('data-amount'));
    if (clu.checked) sum += parseFloat(clu.getAttribute('data-amount')) * Math.max(1, Math.round(num(cluN)) || 1);
    utOut.textContent = fmt.format(caba);
    total.textContent = fmt.format(sum);
    cluN.disabled = !clu.checked;
  }

  [q, ut, pba, clu, cluN].forEach(function (el) {
    el.addEventListener('input', update);
    el.addEventListener('change', update);
  });
  update();
})();
