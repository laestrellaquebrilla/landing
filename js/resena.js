// Formulario de reseñas: lo envía al buzón de La Estrella que Brilla (Google Apps Script, hoja y carpeta privadas).
(function () {
  var DESTINO = 'https://script.google.com/macros/s/AKfycbwH66PyHhssd_VOcma_uaB0h-2KhVFMpQLIECzhagf3W43JKoqAicrDXFwal6mT0BFh/exec';
  var COSAS_GRANDES = 'https://assets.mailerlite.com/jsonp/2096244/forms/207012193511671291/subscribe';
  var MAX_FOTOS = 3;
  var LADO = 1600;

  var form = document.getElementById('resena');
  if (!form) return;
  var mensaje = form.querySelector('.mensaje');
  var boton = form.querySelector('button[type=submit]');
  var entrada = document.getElementById('fotos');
  var lista = form.querySelector('.fotos-lista');
  var permisoFotos = document.getElementById('permiso-fotos');
  var fotos = [];

  function falta(texto, campo) { mensaje.textContent = texto; if (campo) campo.focus(); }

  // Mismo formulario de MailerLite que la página de Cosas grandes. Si falla, la hoja guarda que lo pidieron.
  function apuntarCosasGrandes(correo) {
    var datos = new FormData();
    datos.append('fields[email]', correo);
    datos.append('ml-submit', '1');
    datos.append('anticsrf', 'true');
    fetch(COSAS_GRANDES, { method: 'POST', body: datos }).catch(function () {});
  }

  // Reduce la foto y la vuelve a guardar: pesa menos y pierde datos ocultos como el lugar donde se hizo.
  function reducir(archivo) {
    return new Promise(function (bien, mal) {
      var url = URL.createObjectURL(archivo);
      var img = new Image();
      img.onload = function () {
        var k = Math.min(1, LADO / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * k);
        c.height = Math.round(img.naturalHeight * k);
        var x = c.getContext('2d');
        x.fillStyle = '#fff';
        x.fillRect(0, 0, c.width, c.height);
        x.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        bien(c.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = function () { URL.revokeObjectURL(url); mal(); };
      img.src = url;
    });
  }

  function pintar() {
    lista.textContent = '';
    fotos.forEach(function (f, i) {
      var li = document.createElement('li');
      var img = document.createElement('img');
      img.src = f; img.alt = 'Foto ' + (i + 1);
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = 'Quitar'; b.setAttribute('aria-label', 'Quitar la foto ' + (i + 1));
      b.onclick = function () { fotos.splice(i, 1); pintar(); entrada.focus(); };
      li.append(img, b);
      lista.append(li);
    });
    permisoFotos.hidden = !fotos.length;
    if (!fotos.length) form.elements.permisofotos.checked = false;
  }

  // El campo de fotos solo está en la página cuando resena/index.html tiene «fotos: true».
  if (entrada) entrada.addEventListener('change', function () {
    var elegidas = Array.from(entrada.files);
    entrada.value = '';
    mensaje.textContent = '';
    boton.disabled = true;
    elegidas.reduce(function (antes, archivo) {
      return antes.then(function () {
        if (fotos.length >= MAX_FOTOS) return falta('Caben 3 fotos. Quitad alguna si queréis cambiarla.');
        return reducir(archivo).then(function (f) { fotos.push(f); }, function () { falta('No hemos podido abrir una de las fotos. Probad con otra.'); });
      });
    }, Promise.resolve()).then(function () { boton.disabled = false; pintar(); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    mensaje.textContent = '';
    var d = new FormData(form);
    if (d.get('web')) return;
    if (!d.get('estrellas')) return falta('Elegid cuántas estrellas le ponéis.', form.querySelector('#e5'));
    if (!d.get('texto').trim()) return falta('Falta escribir la reseña.', form.elements.texto);
    if (fotos.length && !form.elements.permisofotos.checked) return falta('Marcad la casilla de las fotos para que podamos publicarlas.', form.elements.permisofotos);
    if (!d.get('firma').trim()) return falta('Falta la firma.', form.elements.firma);
    if (!d.get('origen')) return falta('Decidnos cómo llegó el cuento a vuestra casa.', form.elements.origen[0]);
    if (!form.elements.correo.value || !form.elements.correo.checkValidity()) return falta('Revisad el correo: parece que falta algo.', form.elements.correo);
    if (!form.elements.permiso.checked) return falta('Marcad la casilla para que podamos publicarla.', form.elements.permiso);

    boton.disabled = true;
    boton.classList.add('enviando');
    // Se envía como texto sencillo porque Apps Script no admite la comprobación previa de otros tipos.
    fetch(DESTINO, { method: 'POST', body: JSON.stringify({
      estrellas: Number(d.get('estrellas')), texto: d.get('texto').trim(), firma: d.get('firma').trim(),
      origen: d.get('origen'), correo: d.get('correo').trim(), instagram: form.elements.instagram.checked, cosasgrandes: form.elements.cosasgrandes.checked,
      fotos: fotos.map(function (f) { return f.split(',')[1]; })
    }) }).then(function (r) { return r.json(); }).then(function (r) {
      if (!r.ok) throw new Error('no guardada');
      if (form.elements.cosasgrandes.checked) apuntarCosasGrandes(d.get('correo').trim());
      var gracias = document.getElementById('resena-gracias');
      form.hidden = true;
      gracias.hidden = false;
      gracias.focus();
      gracias.scrollIntoView({ block: 'center' });
    }).catch(function () {
      boton.disabled = false;
      boton.classList.remove('enviando');
      falta('No se ha podido enviar. Probad otra vez en un momento o escribidnos a hola@laestrellaquebrilla.com.');
    });
  });
})();
