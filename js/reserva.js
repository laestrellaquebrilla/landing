/* Reserva sin cobro del cuento (grupo «Reservas» en MailerLite). Se usa si los libros no han llegado al lanzamiento. */
(function () {
  document.querySelectorAll('.form-reserva').forEach(function (form) {
    var msg = form.querySelector('.mensaje'), btn = form.querySelector('button[type=submit]');
    function decir(t, e) { msg.textContent = t; msg.className = 'mensaje' + (e ? ' mensaje--error' : ''); }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { decir('Revisad el correo: parece que le falta algo.', true); form.email.focus(); return; }
      if (!form.permiso.checked) { decir('Marcad la casilla para que podamos escribiros.', true); return; }
      var id = form.dataset.formulario;
      if (!id) { decir('Vista previa: todavía no guarda reservas.'); return; }
      btn.disabled = true;
      var d = new FormData(); d.append('fields[email]', email); d.append('fields[ejemplares]', form.ejemplares.value); d.append('ml-submit', '1'); d.append('anticsrf', 'true');
      fetch('https://assets.mailerlite.com/jsonp/2096244/forms/' + id + '/subscribe', { method: 'POST', body: d })
        .then(function (r) { return r.json(); })
        .then(function (r) { if (r && r.success) { form.innerHTML = '<p class="cg-hecho">Reservado. El día que esté listo, os escribimos antes que a nadie.</p>'; } else { throw 0; } })
        .catch(function () { decir('Algo se ha quedado por el camino. Probad otra vez en un momento.', true); btn.disabled = false; });
    });
  });
})();
