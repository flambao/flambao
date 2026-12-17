// Encuesta "¿Por qué no te encaja?" (Foster). La usan index.html (pop-up al cerrar la mesa) y unit-table.html (al final).
(function () {
  // Las respuestas van al Google Form de Foster con Nombre = "ENCUESTA" y el motivo en "Mesa".
  // Para usar un formulario aparte, cambia estos ids.
  var FORM_ID = '1FAIpQLSe253z1LovoeZUxradjQk6chj0AmKMFr1k-7kCyPB4oRV_yaw';
  var E = { nombre: 'entry.1868509603', apellidos: 'entry.1402635241', telefono: 'entry.1956010303', correo: 'entry.325924677', mesa: 'entry.626410156', origen: 'entry.29553462' };
  var MOTIVOS = ['Día y hora', 'Lugar', 'No me gusta el formato', 'Otros'];
  var HECHA = 'flb_encuesta_foster';
  var WHATSAPP = '34681908181';   // WhatsApp Business de Flambao

  function yaHecha() { try { return !!sessionStorage.getItem(HECHA); } catch (e) { return false; } }
  function marcarHecha() { try { sessionStorage.setItem(HECHA, '1'); } catch (e) {} }
  function estaSentado(c) {
    try {
      var g = JSON.parse(localStorage.getItem('flb_mesa|' + ['Foster Hollywood', c.categoria, c.dia, c.hora].join('|')) || 'null');
      return !!(g && g.pagado);
    } catch (e) { return false; }
  }

  var css = document.createElement('style');
  css.textContent =
    '.enc{background:#fff;border:1px solid #E8E8E8;border-radius:14px;padding:18px 16px;margin:18px auto 0;max-width:420px;font-family:Montserrat,sans-serif;text-align:center;color:#1d1d1b;}' +
    '.enc-wa,.enc .enc-wa{display:block;width:100%;box-sizing:border-box;padding:22px 16px;border:1.5px solid #98FB98;border-radius:12px;background:#98FB98;color:#002d74;font-family:"Playfair Display",serif;font-size:18px;font-weight:800;line-height:1.35;text-align:center;text-decoration:none;cursor:pointer;animation:encLatido 1.6s ease-in-out infinite;}' +
    '@keyframes encLatido{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(37,211,102,.55);}50%{transform:scale(1.03);box-shadow:0 0 0 9px rgba(37,211,102,0);}}' +
    '@media (prefers-reduced-motion: reduce){.enc-wa{animation:none;}}' +
    '.enc-porque{width:100%;margin-top:14px;padding:12px;border:1.5px solid #002d74;border-radius:10px;background:#fff;color:#002d74;font-size:14px;font-weight:700;}' +
    '.enc-panel{margin-top:10px;}' +
    '.enc [hidden]{display:none;}' +
    '.enc-foto{display:block;width:100%;max-height:44vh;object-fit:contain;margin:0 0 12px;border:1px solid #E8E8E8;border-radius:10px;}' +
    '.enc h3{font-family:"Playfair Display",serif;font-size:19px;margin:0 0 12px;color:#002d74;}' +
    '.enc button{font-family:Montserrat,sans-serif;cursor:pointer;}' +
    '.enc-op{display:block;width:100%;margin:0 0 8px;padding:12px;border:1.5px solid #002d74;border-radius:8px;background:#fff;color:#002d74;font-size:14px;font-weight:700;}' +
    '.enc-op[aria-pressed="true"]{background:#002d74;color:#fff;}' +
    '.enc textarea{width:100%;box-sizing:border-box;min-height:64px;padding:10px;border:1px solid #E8E8E8;border-radius:8px;font-family:Montserrat,sans-serif;font-size:16px;resize:vertical;}' +
    '.enc-enviar{width:100%;margin-top:10px;padding:13px;border:none;border-radius:8px;background:#1d1d1b;color:#fff;font-size:15px;font-weight:700;}' +
    '.enc-enviar:disabled{opacity:.4;cursor:default;}' +
    '.enc-cerrar{margin-top:8px;border:none;background:none;color:#6B6B6B;font-size:13px;font-weight:600;}' +
    '.enc-fondo{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.55);display:flex;padding:20px;overflow-y:auto;}' +
    '.enc-fondo .enc{margin:auto;width:100%;}';
  document.head.appendChild(css);

  function enviar(ctx, motivo, texto) {
    var params = new URLSearchParams(location.search);
    var origen = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].map(function (k) { return params.get(k); }).filter(Boolean).join(' / ');
    var body = new URLSearchParams();
    body.append(E.nombre, 'ENCUESTA');
    body.append(E.apellidos, '-');
    body.append(E.telefono, '-');
    body.append(E.correo, 'encuesta@flambao.com');
    body.append(E.mesa, 'ENCUESTA · ' + ctx.categoria + ', ' + ctx.dia + ' ' + ctx.hora + ' · Motivo: ' + (motivo || 'Respuesta propia') + (texto ? ' · "' + texto + '"' : ''));
    body.append(E.origen, origen || 'directo / sin UTM');
    fetch('https://docs.google.com/forms/d/e/' + FORM_ID + '/formResponse', { method: 'POST', body: body, mode: 'no-cors', keepalive: true })
      .catch(function (e) { console.log('[Flambao] No se pudo enviar la encuesta:', e); });
    if (typeof window.fbq === 'function') fbq('trackCustom', 'Encuesta_NoEncaja', { content_name: 'foster', motivo: motivo || 'Respuesta propia' });
  }

  // Botón grande: hace la "foto" de la mesa y abre el WhatsApp de Flambao con el mensaje ya escrito
  function guardar(zona, ctx) {
    var url = new URL('unit-table.html', location.href);
    url.search = new URLSearchParams({ categoria: ctx.categoria, dia: ctx.dia, hora: ctx.hora }).toString();
    var texto = '¡Hola Flambao! Quiero guardarme esta mesa y recibir updates de mesas 🙌\n' +
      ctx.categoria + ' · Foster Hollywood Sant Boi · ' + ctx.dia + ' · ' + ctx.hora + ' h\n' + url.toString();
    zona.innerHTML = '<p class="enc-cargando">Haciendo la foto de tu mesa…</p>';

    function pintar(blob) {
      zona.innerHTML = '';
      if (blob) {
        var img = document.createElement('img');
        img.className = 'enc-foto';
        img.alt = 'Foto de tu mesa';
        img.src = URL.createObjectURL(blob);
        zona.appendChild(img);
      }
      var a = document.createElement('a');
      a.className = 'enc-wa';
      a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Enviar al WhatsApp';
      a.addEventListener('click', function () {
        marcarHecha();
        if (typeof window.fbq === 'function') fbq('trackCustom', 'Guardar_Mesa_WhatsApp', { content_name: 'foster' });
      });
      zona.appendChild(a);
      if (blob) {
        var g = document.createElement('button');
        g.type = 'button';
        g.className = 'enc-cerrar';
        g.textContent = 'Guardar la foto en mi móvil';
        g.addEventListener('click', function () {
          var file = new File([blob], 'mesa-flambao.png', { type: 'image/png' });
          var bajar = function () { var d = document.createElement('a'); d.href = URL.createObjectURL(blob); d.download = 'mesa-flambao.png'; d.click(); };
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({ files: [file] }).catch(function (err) { if (!err || err.name !== 'AbortError') bajar(); });
          } else bajar();
        });
        zona.appendChild(g);
      }
    }
    // Si la foto falla, se puede enviar el mensaje igualmente
    Promise.resolve().then(function () { return ctx.foto(); }).then(pintar, function (err) { console.log('[Flambao] No se pudo hacer la foto:', err); pintar(null); });
  }

  function montar(cont, ctx, alCerrar) {
    var box = document.createElement('div');
    box.className = 'enc';
    box.innerHTML = '<div class="enc-guardar"><button type="button" class="enc-wa">¡Guárdate la mesa para después y además recibirás updates de mesas!!</button></div>' +
      '<button type="button" class="enc-porque" aria-expanded="false">¿Qué es lo que no te encaja?</button>' +
      '<div class="enc-panel" hidden>' +
      MOTIVOS.map(function (m) { return '<button type="button" class="enc-op" aria-pressed="false">' + m + '</button>'; }).join('') +
      '<textarea maxlength="300" placeholder="Pon tu respuesta" aria-label="Pon tu respuesta"></textarea>' +
      '<button type="button" class="enc-enviar" disabled>Enviar</button>' +
      '</div>' +
      (alCerrar ? '<button type="button" class="enc-cerrar">Ahora no</button>' : '');
    var motivo = '';
    var panel = box.querySelector('.enc-panel'), porque = box.querySelector('.enc-porque');
    porque.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      porque.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
    });
    box.querySelector('.enc-wa').addEventListener('click', function () { guardar(box.querySelector('.enc-guardar'), ctx); });
    var txt = box.querySelector('textarea'), btn = box.querySelector('.enc-enviar');
    function revisar() { btn.disabled = !motivo && !txt.value.trim(); }
    box.querySelectorAll('.enc-op').forEach(function (b) {
      b.addEventListener('click', function () {
        motivo = b.textContent;
        box.querySelectorAll('.enc-op').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        revisar();
      });
    });
    txt.addEventListener('input', revisar);
    btn.addEventListener('click', function () {
      enviar(ctx, motivo, txt.value.trim());
      marcarHecha();
      porque.hidden = true;
      panel.innerHTML = '<h3>¡Gracias por contárnoslo!</h3>';
      if (alCerrar) setTimeout(alCerrar, 1400);
    });
    if (alCerrar) box.querySelector('.enc-cerrar').addEventListener('click', function () { marcarHecha(); alCerrar(); });
    cont.appendChild(box);
  }

  function popup(ctx) {
    if (yaHecha() || estaSentado(ctx) || document.querySelector('.enc-fondo')) return;
    var fondo = document.createElement('div');
    fondo.className = 'enc-fondo';
    function cerrar() { fondo.remove(); }
    montar(fondo, ctx, cerrar);
    fondo.addEventListener('click', function (e) { if (e.target === fondo) { marcarHecha(); cerrar(); } });
    document.body.appendChild(fondo);
  }

  window.FlambaoEncuesta = { montar: montar, popup: popup };
})();
