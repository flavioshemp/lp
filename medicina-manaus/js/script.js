/* LP Medicina Manaus — animação de entrada das seções */
(function () {
  var itens = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    itens.forEach(function (el) { el.classList.add('visivel'); });
    return;
  }
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  itens.forEach(function (el, i) {
    el.style.transitionDelay = ((i % 4) * 0.1) + 's';
    obs.observe(el);
  });
})();
