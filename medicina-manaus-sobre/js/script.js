/* LP Medicina Manaus — Sobre a Faculdade */
/* barra superior mais transparente enquanto o menu está aberto */
(function () {
  if (!window.jQuery) return;
  var barra = document.querySelector('#header .glass');
  if (!barra) return;
  jQuery('#menuCollapse')
    .on('show.bs.collapse', function () { barra.classList.add('menu-aberto'); })
    .on('hidden.bs.collapse', function () { barra.classList.remove('menu-aberto'); });
})();
