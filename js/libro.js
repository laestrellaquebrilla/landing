/* Visor de las primeras páginas */
(function () {
  var hojas = document.querySelectorAll('.hoja'), puntos = document.querySelector('.puntos'), num = document.querySelector('.numero');
  if (!hojas.length) return;
  var i = 0, total = hojas.length;
  for (var k = 0; k < total; k++) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Página ' + (k + 1)); b.dataset.ir = k; puntos.appendChild(b); }
  function ir(n) {
    i = (n + total) % total;
    hojas.forEach(function (h, k) { h.classList.toggle('activa', k === i); });
    puntos.querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    num.textContent = (i + 1) + ' de ' + total; num.style.display = i === total - 1 ? 'none' : '';
  }
  document.querySelectorAll('.flecha').forEach(function (f) { f.addEventListener('click', function () { ir(i + +f.dataset.paso); }); });
  puntos.addEventListener('click', function (e) { if (e.target.dataset.ir) ir(+e.target.dataset.ir); });
  var x0 = null, caja = document.querySelector('.hojas');
  caja.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  caja.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) ir(i + (dx < 0 ? 1 : -1)); x0 = null; });
  caja.addEventListener('click', function () { ir(i + 1); });
  ir(0);
  /* La primera vez que se ve el carrusel, la página asoma un poco para que se entienda que se puede pasar */
  if ('IntersectionObserver' in window) {
    var visto = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { caja.classList.add('asomo'); visto.disconnect(); } }, { threshold: 0.6 });
    visto.observe(caja);
  }
  /* La caja se abre cuando se ve */
  var escena = document.querySelector('.caja-escena');
  if (escena) {
    if ('IntersectionObserver' in window) {
      var abre = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { escena.classList.add('abierta'); abre.disconnect(); } }, { threshold: 0.55 });
      abre.observe(escena);
    } else { escena.classList.add('abierta'); }
  }
})();
