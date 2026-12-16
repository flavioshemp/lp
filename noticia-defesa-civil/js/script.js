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
  $('.ulbra-news img').not('.navbar-brand img').each(function(){
    var img = this;
    function troca(){ if(img.src.indexOf('data:') !== 0){ img.dataset.original = img.src; img.src = ph; } }
    if(img.complete && img.naturalWidth === 0){ troca(); } else { $(img).one('error', troca); }
  });
  $('.navbar-brand img').on('error', function(){ $(this).replaceWith('<span style="font-family:var(--ulbra-font-destaque);font-weight:700;font-size:1.5rem;color:#0D3634">Ulbra Canoas</span>'); });

  var chave = 'ulbraCookieOk';
  try { if(localStorage.getItem(chave)) $('#ulbraCookie').attr('hidden', true); } catch(e){}
  $('#ulbraCookieOk').on('click', function(){
    $('#ulbraCookie').attr('hidden', true);
    try { localStorage.setItem(chave,'1'); } catch(e){}
  });
})(jQuery);
