/* Ulbra Carreiras — revelação suave dos blocos ao rolar a página */
(function () {
  'use strict';
  var root = document.documentElement;
  var itens = document.querySelectorAll('.ulbra-vagas__titulo, .ulbra-vaga, .ulbra-faixa [class*="col-"], .ulbra-rodape__logos, .ulbra-rodape small');

  // Sem suporte ou com "menos movimento": mostra tudo sem animar
  var reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduzir) {
    root.className = root.className.replace(/\bulbra-js\b/, '');
    for (var k = 0; k < itens.length; k++) { itens[k].classList.add('ulbra-visivel'); }
    return;
  }

  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('ulbra-visivel');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  Array.prototype.forEach.call(itens, function (el, i) {
    el.classList.add('ulbra-reveal');
    el.style.transitionDelay = ((i % 3) * 110) + 'ms';
    io.observe(el);
  });

  // Remove o atraso depois da entrada para o hover responder na hora
  document.addEventListener('transitionend', function (e) {
    if (e.target.classList && e.target.classList.contains('ulbra-visivel') && e.propertyName === 'opacity') {
      e.target.style.transitionDelay = '';
    }
  });
})();
