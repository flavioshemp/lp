/* Ulbra Carreiras — filtros, detalhes da vaga e compartilhamento */
(function () {
  'use strict';

  /* Filtros: o bloco da busca se estende para baixo, sem mexer no layout */
  var botaoFiltro = document.querySelector('.ulbra-busca__filtrar');
  var painel = document.getElementById('ulbra-filtros');
  var busca = document.querySelector('.ulbra-busca');
  if (botaoFiltro && painel && busca) {
    var alternar = function (abrir) {
      painel.hidden = !abrir;
      busca.classList.toggle('is-aberta', abrir);
      botaoFiltro.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    };
    botaoFiltro.addEventListener('click', function () { alternar(painel.hidden); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !painel.hidden) { alternar(false); botaoFiltro.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!painel.hidden && !busca.contains(e.target)) { alternar(false); }
    });
  }

  /* Detalhes da vaga: link próprio (?vaga=código) e botão de compartilhar */
  var modal = document.getElementById('ulbra-modal-vaga');
  if (!modal) { return; }
  var codigo = modal.getAttribute('data-vaga');
  var link = window.location.origin + window.location.pathname + '?vaga=' + encodeURIComponent(codigo);
  var titulo = (modal.querySelector('.modal-title') || {}).textContent || document.title;
  var aviso = modal.querySelector('[data-aviso]');
  var caixaLink = modal.querySelector('[data-link-box]');
  var campoLink = modal.querySelector('[data-link]');

  var mostrarLink = function () {
    aviso.textContent = 'Copie o link abaixo para compartilhar:';
    campoLink.value = link;
    caixaLink.hidden = false;
    campoLink.select();
  };

  modal.querySelector('[data-compartilhar]').addEventListener('click', function () {
    aviso.textContent = '';
    caixaLink.hidden = true;
    try {
      if (navigator.share) {
        navigator.share({ title: 'Vaga: ' + titulo, url: link }).catch(function () {});
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(function () {
          aviso.textContent = 'Link da vaga copiado!';
        }, mostrarLink);
        return;
      }
    } catch (e) { /* segue para o plano B */ }
    mostrarLink();
  });

  // Abre a vaga automaticamente quando a página é acessada pelo link compartilhado
  var params = new URLSearchParams(window.location.search);
  if (params.get('vaga') === codigo && window.jQuery) {
    window.jQuery(modal).modal('show');
  }
})();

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
