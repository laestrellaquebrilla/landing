// Formulario de reseñas: guarda la respuesta en el formulario de Google de La Estrella que Brilla.
(function () {
  var DESTINO = 'https://docs.google.com/forms/d/e/1FAIpQLScd8RoVqIiYyBhVMLmg9PYaNpyFFgzyQE39-6T2wYU5xWWOvg/formResponse';
  var CAMPOS = {
    estrellas: 'entry.269855236', texto: 'entry.180667971', firma: 'entry.283656936',
    origen: 'entry.1605415926', correo: 'entry.212041234', instagram: 'entry.877276083'
  };

  var form = document.getElementById('resena');
  if (!form) return;
  var mensaje = form.querySelector('.mensaje');
  var boton = form.querySelector('button[type=submit]');

  function falta(texto, campo) { mensaje.textContent = texto; if (campo) campo.focus(); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    mensaje.textContent = '';
    var d = new FormData(form);
    if (d.get('web')) return;
    if (!d.get('estrellas')) return falta('Elegid cuántas estrellas le ponéis.', form.querySelector('#e5'));
    if (!d.get('texto').trim()) return falta('Falta escribir la reseña.', form.elements.texto);
    if (!d.get('firma').trim()) return falta('Falta la firma.', form.elements.firma);
    if (!d.get('origen')) return falta('Decidnos cómo llegó el libro a vuestra casa.', form.elements.origen[0]);
    if (!form.elements.correo.value || !form.elements.correo.checkValidity()) return falta('Revisad el correo: parece que falta algo.', form.elements.correo);
    if (!form.elements.permiso.checked) return falta('Marcad la casilla para que podamos publicarla.', form.elements.permiso);

    var datos = new URLSearchParams();
    Object.keys(CAMPOS).forEach(function (k) {
      datos.append(CAMPOS[k], k === 'instagram' ? (form.elements.instagram.checked ? 'Sí' : 'No') : d.get(k).trim());
    });
    boton.disabled = true;
    // Google no deja leer su respuesta desde otra web (no-cors): solo se detecta si no hay conexión.
    fetch(DESTINO, { method: 'POST', mode: 'no-cors', body: datos }).then(function () {
      var gracias = document.getElementById('resena-gracias');
      form.hidden = true;
      gracias.hidden = false;
      gracias.focus();
      gracias.scrollIntoView({ block: 'center' });
    }).catch(function () {
      boton.disabled = false;
      falta('No se ha podido enviar. Probad otra vez en un momento.');
    });
  });
})();
