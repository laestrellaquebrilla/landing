/* Datos del formulario de MailerLite (se rellenan cuando Paula cree el formulario). Mientras estén vacíos, la página funciona como vista previa. */
var MAILERLITE = { cuenta: '2096244', formulario: '205408710353225134' };

(function () {
  var form = document.getElementById('form-aviso');
  var msg = document.getElementById('mensaje');
  var btn = document.getElementById('enviar');
  function decir(texto, error) { msg.textContent = texto; msg.className = 'mensaje' + (error ? ' mensaje--error' : ''); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { decir('Revisad el correo: parece que le falta algo.', true); form.email.focus(); return; }
    if (!form.permiso.checked) { decir('Marcad la casilla para que podamos escribiros.', true); return; }

    var gracias = 'Gracias por estar aquí desde el principio.';
    if (!MAILERLITE.cuenta || !MAILERLITE.formulario) { decir('Vista previa: así se verá el mensaje. ' + gracias); return; }

    btn.disabled = true; btn.classList.add('enviando');
    var datos = new FormData();
    datos.append('fields[email]', email);
    datos.append('fields[name]', form.nombre.value.trim());
    datos.append('ml-submit', '1');
    datos.append('anticsrf', 'true');
    fetch('https://assets.mailerlite.com/jsonp/' + MAILERLITE.cuenta + '/forms/' + MAILERLITE.formulario + '/subscribe', { method: 'POST', body: datos })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r && r.success) { form.reset(); decir(gracias); window.location.href = 'gracias.html'; }
        else { decir('Algo se ha quedado por el camino. Probad otra vez en un momento.', true); }
      })
      .catch(function () { decir('Algo se ha quedado por el camino. Probad otra vez en un momento.', true); })
      .then(function () { btn.disabled = false; btn.classList.remove('enviando'); });
  });
})();

/* Las montañas se mueven un poco al bajar por la página */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var m = document.getElementById('montanas'); if (!m) return; var pend = false;
  window.addEventListener('scroll', function () {
    if (pend) return; pend = true;
    requestAnimationFrame(function () { var y = Math.min(window.scrollY, 900); m.style.transform = 'translateY(' + (y * -0.06) + 'px) scale(' + (1 + y * 0.00008) + ')'; pend = false; });
  }, { passive: true });
})();
