/* Cielo de estrellitas: se reparten sobre todo por los bordes, titilan y se mueven despacio */
(function () {
  var semilla = 7;
  function azar() { semilla = (semilla * 9301 + 49297) % 233280; return semilla / 233280; }
  var estrella = '<svg viewBox="0 0 40 40"><path fill="currentColor" d="M20 0C21.2 12 28 18.8 40 20 28 21.2 21.2 28 20 40 18.8 28 12 21.2 0 20 12 18.8 18.8 12 20 0Z"/></svg>';
  document.querySelectorAll('.cielo').forEach(function (cielo) {
    var n = +(cielo.dataset.n || 26), html = '';
    for (var i = 0; i < n; i++) {
      var lado = azar() < 0.5, x = lado ? azar() * 24 : 76 + azar() * 24, y = azar() * 96;
      if (azar() < 0.18) { x = 25 + azar() * 50; y = azar() * 12; }
      var t = 3 + azar() * 4, d = 14 + azar() * 12, r = azar() * 5, s = 7 + Math.pow(azar(), 2.2) * 20;
      html += '<i class="chispa" style="left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%;width:' + s.toFixed(0) + 'px;height:' + s.toFixed(0) + 'px;--t:' + t.toFixed(1) + 's;--d:' + d.toFixed(0) + 's;--r:' + r.toFixed(1) + 's;--dx:' + ((azar() - .5) * 18).toFixed(0) + 'px;--dy:' + ((azar() - .5) * 18).toFixed(0) + 'px">' + estrella + '</i>';
    }
    for (var j = 0; j < n * 2; j++) {
      html += '<i class="punto" style="left:' + (azar() * 100).toFixed(1) + '%;top:' + (azar() * 100).toFixed(1) + '%;--t:' + (4 + azar() * 5).toFixed(1) + 's;--r:' + (azar() * 6).toFixed(1) + 's"></i>';
    }
    cielo.innerHTML = html;
  });
})();
