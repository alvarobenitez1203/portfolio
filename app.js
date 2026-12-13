// Aparición progresiva al hacer scroll; sin JavaScript o con movimiento reducido todo se ve desde el principio.
(function () {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items = document.querySelectorAll('.reveal');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) {
    // Lo que ya está en pantalla no se oculta.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('wait');
    io.observe(el);
  });
})();

// Al cambiar de idioma se conserva la sección abierta.
document.querySelectorAll('.lang a').forEach(function (a) {
  a.addEventListener('click', function () {
    if (location.hash) a.href = a.href.split('#')[0] + location.hash;
  });
});
