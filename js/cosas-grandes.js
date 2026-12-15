/* Formulario de «Cosas grandes». Falta el formulario de MailerLite de la newsletter: mientras esté vacío, la página funciona como vista previa. */
var MAILERLITE_CG = { cuenta: '2096244', formulario: '' };

(function () {
  var form = document.getElementById('form-cg');
  var msg = document.getElementById('mensaje');
  var btn = document.getElementById('enviar');
  function decir(texto, error) { msg.textContent = texto; msg.className = 'mensaje' + (error ? ' mensaje--error' : ''); }
  var gracias = 'Gracias. Te acabo de escribir: mira tu correo.';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { decir('Revisa el correo: parece que le falta algo.', true); form.email.focus(); return; }
    if (!form.permiso.checked) { decir('Marca la casilla para que pueda escribirte.', true); return; }
    if (!MAILERLITE_CG.formulario) { decir('Vista previa: así se verá el mensaje. ' + gracias); return; }

    btn.disabled = true;
    var datos = new FormData();
    datos.append('fields[email]', email);
    datos.append('fields[name]', form.nombre.value.trim());
    datos.append('ml-submit', '1');
    datos.append('anticsrf', 'true');
    fetch('https://assets.mailerlite.com/jsonp/' + MAILERLITE_CG.cuenta + '/forms/' + MAILERLITE_CG.formulario + '/subscribe', { method: 'POST', body: datos })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r && r.success) { form.reset(); decir(gracias); }
        else { decir('No he podido guardar tu correo. Prueba otra vez en un momento.', true); }
      })
      .catch(function () { decir('No he podido guardar tu correo. Prueba otra vez en un momento.', true); })
      .then(function () { btn.disabled = false; });
  });
})();
