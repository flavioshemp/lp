/* =========================================================
   ULBRA SIGNATURE — HOME (Fase 1)
   Bootstrap 4.3.1 + jQuery 3.3.1 (slim)
   ========================================================= */
(function ($) {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  root.classList.add('ulbra-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mqDesktop = window.matchMedia('(min-width: 992px)');

  /* ---------- Entrada do hero ---------- */
  // Espera a foto, o recorte e o fundo da entrada carregarem para iniciar a animação
  var started = false;
  function loaded() { if (started) return; started = true; requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('is-loaded'); }); }); }
  var introImgs = [].slice.call(document.querySelectorAll('.ulbra-hero__layer img'));
  var pending = introImgs.filter(function (im) { return !im.complete; }).length;
  if (!pending) { loaded(); } else {
    introImgs.forEach(function (im) { if (!im.complete) { im.addEventListener('load', function () { if (--pending <= 0) loaded(); }); im.addEventListener('error', loaded); } });
    setTimeout(loaded, 2500);
  }

  /* ---------- Cabeçalho: sólido ao rolar ---------- */
  var header = document.querySelector('.ulbra-header');
  function onScrollHeader() { header.classList.toggle('is-solid', window.scrollY > 40 || body.classList.contains('ulbra-menu-open')); }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------- Menu mobile ---------- */
  $('#ulbra-menu')
    .on('show.bs.collapse', function () { body.classList.add('ulbra-menu-open'); onScrollHeader(); })
    .on('hidden.bs.collapse', function () { body.classList.remove('ulbra-menu-open'); onScrollHeader(); });
  function closeMobileMenu() { if (!mqDesktop.matches) { $('#ulbra-menu').collapse('hide'); } }

  /* ---------- Dropdowns: abrem no hover (desktop), clique/teclado em todos ---------- */
  $('.ulbra-dd').each(function () {
    var $dd = $(this), $toggle = $dd.children('.dropdown-toggle'), timer;
    $dd.on('mouseenter', function () {
      if (!mqDesktop.matches) return;
      clearTimeout(timer);
      if (!$dd.hasClass('show')) $toggle.dropdown('toggle');
    }).on('mouseleave', function () {
      if (!mqDesktop.matches) return;
      timer = setTimeout(function () { if ($dd.hasClass('show')) $toggle.dropdown('toggle'); }, 180);
    });
  });
  // No mobile o menu fica estático (sem Popper reposicionando)
  $('.ulbra-dd .dropdown-toggle').attr('data-display', 'static');

  /* ---------- Destinos da Fase 2 ----------
     Links com [data-pending] apontam para a URL prevista da página interna.
     Enquanto a página não existir: usa o destino provisório na Home (data-fallback),
     pré-seleciona a unidade no formulário (data-unidade) ou avisa que está pendente.
     Para ativar uma página na Fase 2, basta remover o atributo data-pending do link. */
  var toast = document.getElementById('ulbra-toast'), toastTimer;
  function showToast(msg) {
    toast.textContent = msg; toast.hidden = false;
    requestAnimationFrame(function () { toast.classList.add('is-on'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); setTimeout(function () { toast.hidden = true; }, 300); }, 3200);
  }
  function scrollToEl(el) {
    var y = el.getBoundingClientRect().top + window.scrollY - (header.offsetHeight + 12);
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }

  $(document).on('click', 'a[data-pending]', function (e) {
    e.preventDefault();
    var a = this, fb = a.getAttribute('data-fallback'), unid = a.getAttribute('data-unidade');
    $('.ulbra-dd.show > .dropdown-toggle').dropdown('toggle');
    closeMobileMenu();

    if (fb && fb.indexOf('#area-') === 0 && document.getElementById('cursos')) {           // área → abre a aba correspondente na Home
      scrollToEl(document.querySelector(fb) || document.getElementById('cursos'));
      return;
    }
    if (fb && document.querySelector(fb)) { scrollToEl(document.querySelector(fb)); return; }
    var base = body.getAttribute('data-base');
    if (fb && base) { window.location.href = base + fb; return; }   // página interna: destino provisório na Home
    if (unid) {                                       // unidade → pré-seleciona no formulário
      var sel = document.getElementById('f-unidade');
      for (var i = 0; i < sel.options.length; i++) { if (sel.options[i].text === unid) { sel.selectedIndex = i; } }
      scrollToEl(document.getElementById('inscricao'));
      return;
    }
    showToast('[FASE 2] Página em desenvolvimento: ' + a.getAttribute('href'));
    if (window.console) console.info('[Ulbra Signature] Destino pendente (Fase 2):', a.getAttribute('href'));
  });

  /* ---------- Home aberta com #area-… (vindo de uma página interna) ---------- */
  if (/^#(area-|cursos$)/.test(location.hash) && document.getElementById('cursos')) {
    setTimeout(function () { scrollToEl(document.querySelector(location.hash) || document.getElementById('cursos')); }, 300);
  }

  /* ---------- Cartões do Gold Curriculum: toque abre/fecha (telas sem hover) ---------- */
  document.querySelectorAll('[data-flip]').forEach(function (card) {
    card.addEventListener('click', function () {
      var open = !card.classList.contains('is-open');
      document.querySelectorAll('[data-flip].is-open').forEach(function (c) { c.classList.remove('is-open'); });
      if (open) card.classList.add('is-open');
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    });
  });

  /* ---------- Carrossel horizontal (semestres) ---------- */
  document.querySelectorAll('[data-carousel]').forEach(function (track) {
    var wrap = track.parentNode;
    var prev = wrap.querySelector('[data-carousel-prev]');
    var next = wrap.querySelector('[data-carousel-next]');
    var bar = wrap.querySelector('[data-carousel-bar]');
    function step() { var c = track.querySelector('li'); return c ? c.getBoundingClientRect().width + 20 : track.clientWidth; }
    function update() {
      var max = track.scrollWidth - track.clientWidth;
      if (prev) prev.disabled = track.scrollLeft <= 4;
      if (next) next.disabled = track.scrollLeft >= max - 4;
      if (bar) {
        var vis = Math.min(1, track.clientWidth / track.scrollWidth);
        bar.style.width = (vis * 100) + '%';
        bar.style.transform = 'translateX(' + (max > 0 ? (track.scrollLeft / max) * (1 / vis - 1) * 100 : 0) + '%)';
      }
    }
    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: step(), behavior: 'smooth' }); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -step(), behavior: 'smooth' }); }
    });
    // arrastar com o mouse (no toque, a rolagem é nativa)
    var down = false, startX = 0, startL = 0, moved = false;
    track.addEventListener('mousedown', function (e) { down = true; moved = false; startX = e.pageX; startL = track.scrollLeft; });
    window.addEventListener('mousemove', function (e) {
      if (!down) return;
      var dx = e.pageX - startX;
      if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-dragging'); }
      if (moved) { e.preventDefault(); track.scrollLeft = startL - dx; }
    });
    window.addEventListener('mouseup', function () {
      if (!down) return; down = false;
      if (moved) {
        track.classList.remove('is-dragging');
        var s = step(), target = Math.round(track.scrollLeft / s) * s;
        track.scrollTo({ left: target, behavior: 'smooth' });
      }
    });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- Âncoras internas com compensação do cabeçalho ---------- */
  $(document).on('click', 'a[href^="#"]:not([data-toggle]):not([data-pending])', function (e) {
    var id = this.getAttribute('href');
    if (id.length < 2) return;
    var el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    closeMobileMenu();
    scrollToEl(el);
    if (id === '#inscricao' || id === '#form-inscricao') {
      setTimeout(function () { var f = document.getElementById('f-nome'); if (f) f.focus({ preventScroll: true }); }, reduce ? 0 : 700);
    }
  });

  /* ---------- Hero: profundidade (parallax do título atrás da modelo) ---------- */
  var title = document.querySelector('.ulbra-hero__title');
  var hero = document.querySelector('.ulbra-hero');
  if (title && !reduce) {
    var ticking = false, mx = 0;
    function paint() {
      ticking = false;
      var y = window.scrollY, h = hero.offsetHeight;
      if (y > h) return;
      title.style.setProperty('--py', (y * 0.22).toFixed(1) + 'px');
      title.style.setProperty('--mx', mx.toFixed(1) + 'px');
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
    window.addEventListener('scroll', req, { passive: true });
    hero.addEventListener('mousemove', function (e) {
      if (!mqDesktop.matches) return;
      mx = ((e.clientX / window.innerWidth) - 0.5) * -18; req();
    });
    hero.addEventListener('mouseleave', function () { mx = 0; req(); });
  }

  /* ---------- Faixa de campanha: duplica o texto para o loop ---------- */
  var track = document.querySelector('.ulbra-faixa__track');
  if (track) {
    var item = track.querySelector('.ulbra-faixa__item');
    var n = Math.max(6, Math.ceil((window.innerWidth * 2) / Math.max(item.offsetWidth, 200)));
    for (var i = 1; i < n * 2; i++) {
      var c = item.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c);
    }
  }

  /* ---------- Revelação ao rolar ---------- */
  var reveals = document.querySelectorAll('[data-reveal], .ulbra-gold__item');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Formulário de inscrição ----------
     Ponto de integração: defina data-endpoint no <form> com a URL do CRM/API da Ulbra. */
  var form = document.getElementById('form-inscricao');
  var tel = document.getElementById('f-tel');
  if (tel) {
    tel.addEventListener('input', function () {
      var d = tel.value.replace(/\D/g, '').slice(0, 11), out = d;
      if (d.length > 2) out = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      if (d.length > 7) out = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
      tel.value = out;
    });
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (tel) tel.setCustomValidity(tel.value.replace(/\D/g, '').length >= 10 ? '' : 'invalid');
      form.classList.add('was-validated');
      if (!form.checkValidity()) {
        var first = form.querySelector(':invalid'); if (first) first.focus();
        return;
      }
      var endpoint = form.getAttribute('data-endpoint');
      var data = new FormData(form);
      data.append('origem', 'signature-home');
      if (!endpoint) {
        showToast('[FASE 2] Integração do formulário pendente (data-endpoint).');
        if (window.console) console.info('[Ulbra Signature] Lead (sem endpoint):', Object.fromEntries ? Object.fromEntries(data) : data);
        return;
      }
      fetch(endpoint, { method: 'POST', body: data })
        .then(function (r) { if (!r.ok) throw r; form.reset(); form.classList.remove('was-validated'); showToast('[MENSAGEM DE SUCESSO]'); })
        .catch(function () { showToast('[MENSAGEM DE ERRO NO ENVIO]'); });
    });
  }
})(jQuery);

/* Cursos · catálogo com filtros de área e unidade (vínculo de unidade de exemplo em data-unidades) */
(function () {
  var sel = document.querySelector('[data-filtro-unidade]');
  var chips = document.querySelectorAll('[data-filtro-area]');
  if (!sel) return;
  var status = document.querySelector('[data-filtro-status]'), vazio = document.querySelector('[data-filtro-vazio]');
  var area = '';
  function aplicar() {
    var u = sel.value, total = 0;
    document.querySelectorAll('.ulbra-cat__grupo').forEach(function (g) {
      var n = 0, areaOk = !area || g.getAttribute('data-area') === area;
      g.querySelectorAll('.ulbra-cat__lista li').forEach(function (li) {
        var ok = !u || (' ' + li.getAttribute('data-unidades') + ' ').indexOf(' ' + u + ' ') > -1;
        li.hidden = !ok; if (ok) n++;
      });
      g.hidden = !areaOk || n === 0;
      var c = g.querySelector('[data-area-n]'); if (c) c.textContent = n;
      if (!g.hidden) total += n;
    });
    chips.forEach(function (b) { var on = b.getAttribute('data-filtro-area') === area; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    sel.closest('.ulbra-areas__fsel').classList.toggle('is-ativo', !!u);
    if (vazio) vazio.hidden = total > 0;
    if (status) status.textContent = (u || area) ? total + (total === 1 ? ' curso encontrado' : ' cursos encontrados') : '';
  }
  chips.forEach(function (b) { b.addEventListener('click', function () { area = b.getAttribute('data-filtro-area'); aplicar(); }); });
  sel.addEventListener('change', aplicar);
  window.ulbraFiltroArea = function (a) { area = document.querySelector('[data-filtro-area="' + a + '"]') ? a : ''; aplicar(); };
})();

/* Menu do celular: véu desfocado atrás do painel; tocar nele fecha o menu */
(function () {
  var menu = document.getElementById('ulbra-menu');
  if (!menu) return;
  var veu = document.createElement('div');
  veu.className = 'ulbra-menu-veu';
  veu.setAttribute('aria-hidden', 'true');
  document.body.appendChild(veu);
  veu.addEventListener('click', function () { if (window.jQuery) jQuery(menu).collapse('hide'); });
})();
