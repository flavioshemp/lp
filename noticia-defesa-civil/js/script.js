(function($){
  var $itens = $('.ulbra-galeria__item'), atual = 0;
  function mostrar(i){
    atual = (i + $itens.length) % $itens.length;
    var $img = $itens.eq(atual).find('img');
    $('#ulbraModalImg').attr({src:$img.attr('src'), alt:$img.attr('alt')});
    $('#ulbraModalLegenda').text($img.attr('alt'));
    $('#ulbraModalContador').text((atual+1) + ' / ' + $itens.length);
  }
  $itens.on('click', function(){ mostrar(+$(this).data('index')); $('#ulbraGaleriaModal').modal('show'); });
  $('.ulbra-modal__nav--ant').on('click', function(){ mostrar(atual-1); });
  $('.ulbra-modal__nav--prox').on('click', function(){ mostrar(atual+1); });
  $(document).on('keydown', function(e){
    if(!$('#ulbraGaleriaModal').hasClass('show')) return;
    if(e.key === 'ArrowLeft') mostrar(atual-1);
    if(e.key === 'ArrowRight') mostrar(atual+1);
  });

  // Placeholder na paleta caso alguma foto não carregue (ex.: pré-visualização fora do ulbra.br)
  var ph = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0D3634"/><stop offset="1" stop-color="#045A52"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/><g fill="none" stroke="#F5CE99" stroke-width="2" transform="translate(66 31)"><rect x="0" y="5" width="28" height="20" rx="3"/><circle cx="14" cy="15" r="5.5"/><path d="M8 5l3-5h6l3 5"/></g></svg>');
  $('.ulbra-news img').not('.ulbra-logo img').each(function(){
    var img = this;
    function troca(){ if(img.src.indexOf('data:') !== 0){ img.dataset.original = img.src; img.src = ph; } }
    if(img.complete && img.naturalWidth === 0){ troca(); } else { $(img).one('error', troca); }
  });

  // Compartilhar
  var url = location.href.split('#')[0], titulo = document.querySelector('h1').textContent.trim();
  var e = encodeURIComponent;
  var destinos = {
    whatsapp: 'https://api.whatsapp.com/send?text=' + e(titulo + ' ' + url),
    facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + e(url),
    x: 'https://twitter.com/intent/tweet?text=' + e(titulo) + '&url=' + e(url),
    linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + e(url)
  };
  $('[data-compartilhar]').each(function(){ var d = destinos[$(this).data('compartilhar')]; if(d) this.href = d; });
  $('[data-compartilhar="copiar"]').on('click', function(ev){
    ev.stopPropagation();
    var $txt = $(this).find('span'), orig = 'Copiar Link';
    function ok(){ $txt.text('Link copiado!'); setTimeout(function(){ $txt.text(orig); $('#ddCompartilhar').dropdown('hide'); }, 1500); }
    function fallback(){ var t = $('<textarea>').val(url).css({position:'fixed',opacity:0}).appendTo('body'); t[0].select(); try{ document.execCommand('copy'); ok(); }catch(err){} t.remove(); }
    if(navigator.clipboard && window.isSecureContext){ navigator.clipboard.writeText(url).then(ok, fallback); } else { fallback(); }
  });

  var chave = 'ulbraCookieOk';
  try { if(localStorage.getItem(chave)) $('#ulbraCookie').attr('hidden', true); } catch(e){}
  $('#ulbraCookieOk').on('click', function(){
    $('#ulbraCookie').attr('hidden', true);
    try { localStorage.setItem(chave,'1'); } catch(e){}
  });
})(jQuery);
