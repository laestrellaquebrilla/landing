/* Contador de visitas sin cookies (GoatCounter, js/goatcounter.js es su programa original).
   Además de la visita, avisa de qué partes de la página se ven y en cuáles se para la gente. Solo se guardan totales.
   Para no contar las visitas propias: abrir la web una vez en cada navegador con #toggle-goatcounter al final de la dirección. */
(function () {
  var CUENTA = 'https://laestrellaquebrilla.goatcounter.com/count';
  var SE_VE = 1, SE_PARA = 10; // segundos

  window.goatcounter = window.goatcounter || {};
  window.goatcounter.endpoint = CUENTA;

  var pagina = location.pathname === '/' ? 'inicio' : location.pathname.replace(/^\/|\/$|\.html$/g, '');
  /* Cada aviso se manda una sola vez por página abierta */
  var hechos = {}, cola = [];
  function medir(que) {
    var nombre = pagina + ' · ' + que;
    if (hechos[nombre]) return;
    hechos[nombre] = true;
    if (window.goatcounter.count) enviar(nombre); else cola.push(nombre);
  }
  function enviar(nombre) { window.goatcounter.count({ path: nombre, title: nombre, event: true }); }
  window.medir = medir;

  var s = document.createElement('script');
  s.src = '/js/goatcounter.js'; s.async = true;
  s.onload = function () { cola.forEach(enviar); cola = []; };
  /* Se carga cuando la página ya está entera, para no retrasarla; si GoatCounter falla, la web sigue igual */
  function cargar() { setTimeout(function () { document.head.appendChild(s); }, 200); }
  if (document.readyState === 'complete') cargar(); else window.addEventListener('load', cargar);

  /* Partes de la página: cada segundo se mira cuál está en el centro de la pantalla */
  function nombreDe(sec) {
    var t = sec.querySelector('h1, h2') || sec.querySelector('.antetitulo');
    return sec.dataset.parte || (t && t.textContent.trim().replace(/\s+/g, ' ')) || '';
  }
  var partes = [].slice.call(document.querySelectorAll('main > section')).map(function (el) { return { el: el, nombre: nombreDe(el), s: 0 }; })
    .filter(function (p) { return p.nombre; });
  if (partes.length > 1) setInterval(function () {
    if (document.visibilityState !== 'visible') return;
    var medio = window.innerHeight / 2;
    partes.forEach(function (p) {
      var r = p.el.getBoundingClientRect();
      if (r.top > medio || r.bottom <= medio) return;
      p.s++;
      if (p.s === SE_VE) medir('ven: ' + p.nombre);
      if (p.s === SE_PARA) medir('se paran en: ' + p.nombre);
    });
  }, 1000);

  /* Formularios: quién empieza a rellenar, qué error le sale y si termina (medir('se apuntan') está en cada formulario).
     Nunca se manda lo que la gente escribe. */
  document.addEventListener('focusin', function (e) {
    if (e.target.closest && e.target.closest('form')) medir('empiezan un formulario');
  });
  if (window.MutationObserver) document.querySelectorAll('.mensaje').forEach(function (m) {
    new MutationObserver(function () {
      if (m.classList.contains('mensaje--error') && m.textContent) medir('les sale el aviso: ' + m.textContent.trim());
    }).observe(m, { attributes: true, attributeFilter: ['class'] });
  });

  /* Fallos de la página: errores del código e imágenes que no cargan */
  window.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') medir('no carga la imagen: ' + new URL(e.target.src).pathname);
    else if (e.message && (e.filename || '').indexOf(location.origin) === 0) medir('fallo de la web: ' + e.message.slice(0, 100));
  }, true);

  /* Botones y pasador de páginas */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('a.boton, summary.boton, .pasador');
    if (!b) return;
    medir(b.classList.contains('pasador') ? 'pasan las páginas del cuento' : 'pulsan: ' + (b.getAttribute('aria-label') || b.textContent).trim().replace(/\s+/g, ' '));
  });
})();
