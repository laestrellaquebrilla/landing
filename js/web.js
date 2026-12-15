/* Galería de la ficha y pasador de páginas */
(function () {
  var g = document.querySelector('[data-galeria]');
  if (g) {
    var grande = g.querySelector('[data-grande]');
    g.querySelectorAll('.galeria-minis button').forEach(function (b) {
      b.addEventListener('click', function () {
        grande.src = b.dataset.src; grande.alt = b.dataset.alt;
        g.querySelectorAll('.galeria-minis button').forEach(function (x) { x.removeAttribute('aria-current'); });
        b.setAttribute('aria-current', 'true');
      });
    });
  }
  var p = document.querySelector('[data-pasador]');
  if (p) {
    var hojas = p.querySelectorAll('.pasador-hojas > *'), num = p.querySelector('[data-numero]'), i = 0, n = hojas.length;
    function ir(k) { i = (k + n) % n; hojas.forEach(function (h, j) { h.classList.toggle('activa', j === i); }); num.textContent = (i + 1) + ' de ' + n; }
    p.querySelectorAll('[data-paso]').forEach(function (b) { b.addEventListener('click', function () { ir(i + +b.dataset.paso); }); });
    p.querySelector('.pasador-hojas').addEventListener('click', function () { ir(i + 1); });
    var x0 = null, h = p.querySelector('.pasador-hojas');
    h.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    h.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) ir(i + (dx < 0 ? 1 : -1)); x0 = null; });
    ir(0);
  }
  /* Hasta que exista el enlace de pago de Stripe, el botón no lleva a ningún sitio */
  document.querySelectorAll('[data-stripe]').forEach(function (a) { if (a.getAttribute('href') === '#') a.addEventListener('click', function (e) { e.preventDefault(); a.textContent = 'Disponible el 6 de enero'; }); });
})();
/* La caja se abre cuando se ve */
(function () {
  var escena = document.querySelector('.caja-escena'); if (!escena) return;
  if (!('IntersectionObserver' in window)) { escena.classList.add('abierta'); return; }
  var abre = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { escena.classList.add('abierta'); abre.disconnect(); } }, { threshold: 0.55 });
  abre.observe(escena);
})();
