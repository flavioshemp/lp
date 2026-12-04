/* LP Medicina Manaus — animação de entrada das seções
   Os elementos .reveal só ficam ocultos depois que este script roda
   (classe js-reveal no <html>); sem JS, todo o conteúdo aparece. */
(function () {
  var itens = [].slice.call(document.querySelectorAll('.reveal'));
  if (!itens.length) return;

  document.documentElement.classList.add('js-reveal');
  itens.forEach(function (el, i) { el.style.transitionDelay = ((i % 4) * 0.1) + 's'; });

  function verificar() {
    var limite = window.innerHeight * 0.92;
    itens = itens.filter(function (el) {
      if (el.getBoundingClientRect().top < limite) { el.classList.add('visivel'); return false; }
      return true;
    });
    if (!itens.length) {
      window.removeEventListener('scroll', agendar);
      window.removeEventListener('resize', agendar);
    }
  }

  var pendente = false;
  function agendar() {
    if (pendente) return;
    pendente = true;
    setTimeout(function () { pendente = false; verificar(); }, 60);
  }

  window.addEventListener('scroll', agendar, { passive: true });
  window.addEventListener('resize', agendar);
  window.addEventListener('load', verificar);
  verificar();
})();

/* barra superior mais transparente enquanto o menu está aberto */
(function () {
  if (!window.jQuery) return;
  var barra = document.querySelector('#header .glass');
  if (!barra) return;
  jQuery('#menuCollapse')
    .on('show.bs.collapse', function () { barra.classList.add('menu-aberto'); })
    .on('hidden.bs.collapse', function () { barra.classList.remove('menu-aberto'); });
})();
