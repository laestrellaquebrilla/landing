/* Formularios de «Cosas grandes» (arriba y abajo). Mientras falte el id del formulario de MailerLite, la página funciona como vista previa. */
var MAILERLITE_CG = { cuenta: '2096244', formulario: '207012193511671291' };

(function () {
  document.querySelectorAll('.form-cg').forEach(function (form) {
    var msg = form.querySelector('.mensaje');
    var btn = form.querySelector('button[type=submit]');
    function decir(texto, error) { msg.textContent = texto; msg.className = 'mensaje' + (error ? ' mensaje--error' : ''); }
    form.permiso.addEventListener('change', function () { if (form.permiso.checked && form.permiso.closest('.permiso').classList.contains('permiso--falta')) { form.permiso.closest('.permiso').classList.remove('permiso--falta'); decir(''); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { decir('Revisa el correo: parece que le falta algo.', true); form.email.focus(); return; }
      if (!form.permiso.checked) { form.permiso.closest('.permiso').classList.add('permiso--falta'); decir('Solo falta un paso: marca la casilla y podré escribirte.', true); return; }
      if (!MAILERLITE_CG.formulario) { decir('Vista previa: todavía no guarda correos. Al apuntarse se abrirá la página de gracias.'); return; }
      btn.disabled = true; btn.classList.add('enviando');
      var datos = new FormData();
      datos.append('fields[email]', email);
      if (form.nombre) datos.append('fields[name]', form.nombre.value.trim());
      datos.append('ml-submit', '1');
      datos.append('anticsrf', 'true');
      fetch('https://assets.mailerlite.com/jsonp/' + MAILERLITE_CG.cuenta + '/forms/' + MAILERLITE_CG.formulario + '/subscribe', { method: 'POST', body: datos })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          if (r && r.success) { if (window.medir) window.medir('se apuntan a Cosas grandes'); if (form.dataset.gracias === 'aqui') { form.innerHTML = '<p class="cg-hecho">Ya estás dentro. El 1 de febrero te llega la primera.</p>'; } else { window.location.href = '/cosas-grandes/gracias/'; } }
          else { decir('Algo se ha quedado por el camino. Prueba otra vez en un momento.', true); btn.disabled = false; btn.classList.remove('enviando'); }
        })
        .catch(function () { decir('Algo se ha quedado por el camino. Prueba otra vez en un momento.', true); btn.disabled = false; btn.classList.remove('enviando'); });
    });
  });

  var compartir = document.getElementById('compartir-cg');
  if (compartir) compartir.addEventListener('click', function () {
    var url = 'https://www.laestrellaquebrilla.com/cosas-grandes/';
    if (navigator.share) { navigator.share({ title: 'Cosas grandes', text: 'Cada día 1, un correo para vivir la fe con ojos de niño en el mes que empieza.', url: url }).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { compartir.textContent = 'Enlace copiado.'; }); }
  });
})();
