/* «Avisadme cuando salga» de los próximos cuentos. Cada uno tiene su grupo en MailerLite, sin automatización: se avisa con una campaña el día que sale. */
(function () {
  document.querySelectorAll('.proximo-aviso').forEach(function (caja) {
    caja.addEventListener('toggle', function () { if (caja.open) { var c = caja.querySelector('input[type=email]'); if (c) c.focus(); } });
  });
  document.querySelectorAll('.form-aviso-libro').forEach(function (form) {
    var msg = form.querySelector('.mensaje'), btn = form.querySelector('button[type=submit]');
    function decir(t, e) { msg.textContent = t; msg.className = 'mensaje' + (e ? ' mensaje--error' : ''); }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { decir('Revisad el correo: parece que le falta algo.', true); form.email.focus(); return; }
      if (!form.permiso.checked) { decir('Marcad la casilla para que podamos escribiros.', true); return; }
      if (!form.dataset.formulario) { decir('Vista previa: todavía no guarda correos.'); return; }
      btn.disabled = true;
      var d = new FormData();
      d.append('fields[email]', email); d.append('ml-submit', '1'); d.append('anticsrf', 'true');
      fetch('https://assets.mailerlite.com/jsonp/2096244/forms/' + form.dataset.formulario + '/subscribe', { method: 'POST', body: d })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          if (!r || !r.success) throw new Error('MailerLite no ha aceptado el correo');
          var p = document.createElement('p');
          p.className = 'aviso-hecho'; p.tabIndex = -1; p.textContent = 'Hecho. El día que salga, os escribimos.';
          form.replaceWith(p); p.focus();
        })
        .catch(function () { decir('No hemos podido guardar vuestro correo. Probad otra vez en un momento.', true); btn.disabled = false; });
    });
  });
})();
