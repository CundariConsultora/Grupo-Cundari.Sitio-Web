/* Calculadora de tasas. Los importes de PBA y RENAR están en aranceles.html (data-precio); la UT, en datos.js. */
(function () {
  'use strict';

  var q = document.getElementById('calc-q');
  if (!q) return;
  var ut = document.getElementById('calc-ut');
  var utOut = document.getElementById('calc-ut-out');
  var total = document.getElementById('calc-total');
  var filas = Array.prototype.slice.call(document.querySelectorAll('[data-precio]'));
  var numero = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var fmt = { format: function (n) { return '$' + numero.format(n); } };

  function num(el) { var v = parseFloat(el.value); return isFinite(v) && v > 0 ? v : 0; }

  function update() {
    var caba = num(ut) * (parseFloat(q.value) || 0);
    utOut.textContent = !q.value && num(ut) ? 'Valor a confirmar' : fmt.format(caba);
    total.textContent = fmt.format(filas.reduce(function (sum, f) {
      return sum + Math.floor(num(f)) * parseFloat(f.getAttribute('data-precio'));
    }, caba));
  }

  [q, ut].concat(filas).forEach(function (el) { el.addEventListener('input', update); });
  update();
})();
