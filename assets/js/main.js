// Header: se oculta al scrollear hacia abajo, reaparece apenas se sube
(function(){
  var header = document.querySelector('header');
  if (!header) return;
  var lastScroll = window.pageYOffset;
  window.addEventListener('scroll', function(){
    var current = window.pageYOffset;
    if (current <= 0) {
      header.classList.remove('header-hidden');
    } else if (current > lastScroll && current > 80) {
      header.classList.add('header-hidden');
    } else if (current < lastScroll) {
      header.classList.remove('header-hidden');
    }
    lastScroll = current;
  }, { passive: true });
})();

// Menú mobile: hamburguesa + tap-to-open en el submenú de Organismos
(function(){
  var toggle = document.getElementById('navToggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function(){
      var open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.has-dropdown > a').forEach(function(trigger){
    trigger.addEventListener('click', function(e){
      if (window.innerWidth > 1180) return;
      var parent = trigger.parentElement;
      if (!parent.classList.contains('dropdown-open')) {
        e.preventDefault();
        document.querySelectorAll('.has-dropdown.dropdown-open').forEach(function(el){ el.classList.remove('dropdown-open'); });
        parent.classList.add('dropdown-open');
      }
    });
  });
})();

// Asistente flotante de preguntas frecuentes
(function(){
  var fabButton = document.getElementById('faqFabButton');
  var panel = document.getElementById('faqPanel');
  if (!fabButton || !panel) return;
  fabButton.addEventListener('click', function(){
    var open = panel.classList.toggle('open');
    fabButton.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('#faqPanelList button').forEach(function(btn){
    btn.addEventListener('click', function(){
      var answer = btn.nextElementSibling;
      var wasOpen = answer.classList.contains('open');
      document.querySelectorAll('.faq-panel-answer.open').forEach(function(a){ a.classList.remove('open'); });
      if (!wasOpen) {
        answer.textContent = btn.getAttribute('data-a');
        answer.classList.add('open');
      }
    });
  });
  document.addEventListener('click', function(e){
    if (!panel.contains(e.target) && e.target !== fabButton && panel.classList.contains('open')) {
      panel.classList.remove('open');
      fabButton.setAttribute('aria-expanded', 'false');
    }
  });
})();
