/* «Avisadme cuando salga» de los próximos cuentos (grupo propio en MailerLite, sin automatización: se avisa con una campaña el día del lanzamiento). */
(function () {
  document.querySelectorAll('.form-aviso-libro').forEach(function (form) {
    var msg = form.querySelector('.mensaje'), btn = form.querySelector('button[type=submit]');
    function decir(t, e) { msg.textContent = t; msg.className = 'mensaje' + (e ? ' mensaje--error' : ''); }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { decir('Revisa el correo: parece que le falta algo.', true); form.email.focus(); return; }
      if (!form.permiso.checked) { decir('Marca la casilla para que podamos escribiros.', true); return; }
      var id = form.dataset.formulario;
      if (!id) { decir('Vista previa: todavía no guarda correos.'); return; }
      btn.disabled = true; btn.classList.add('enviando');
      var d = new FormData(); d.append('fields[email]', email); d.append('ml-submit', '1'); d.append('anticsrf', 'true');
      fetch('https://assets.mailerlite.com/jsonp/2096244/forms/' + id + '/subscribe', { method: 'POST', body: d })
        .then(function (r) { return r.json(); })
        .then(function (r) { if (r && r.success) { form.innerHTML = '<p class="cg-hecho">Hecho. El día que salga, os escribimos.</p>'; } else { throw 0; } })
        .catch(function () { decir('Algo se ha quedado por el camino. Prueba otra vez en un momento.', true); btn.disabled = false; btn.classList.remove('enviando'); });
    });
  });
})();
