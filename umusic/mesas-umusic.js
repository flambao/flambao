// ═══════════════════════════════════════════════════════════════
//  MESAS DE UMUSIC · planes y días (lo usan index.html y unit-table.html de umusic)
//  Cada plan sale con DOS fechas: la de esa semana y la de la siguiente (mismo día de la semana).
//  Las fechas se calculan solas. Para cambiar algo, toca solo este bloque:
//    dow  = día de la semana (0 domingo · 1 lunes · 2 martes · 3 miércoles · 4 jueves · 5 viernes · 6 sábado)
//    hora = hora de la mesa
//    fechas = días sueltos 'AAAA-MM-DD' (en vez de dow)  ·  excluir = días que NO se ofrecen
//    nota = texto pequeño bajo el día (opcional)  ·  evento = pop-up de info ⓘ (opcional, ver EVENTOS en index.html)
// ═══════════════════════════════════════════════════════════════
window.MESAS_UMUSIC = {
  desde: '2026-11-30',     // las mesas arrancan la semana que viene (lunes 30 nov); antes de esa fecha no se ofrece ninguna
  cuantas: 2,              // cuántas fechas se enseñan por plan (esta semana y la siguiente)
  cierreHoras: -2,         // la mesa se sigue ofreciendo hasta 2 h DESPUÉS de empezar (negativo = después · 24 = se cierra 24 h antes · 0 = hasta que empiece)

  planes: {
    'Cena + Karaoke':         { dow: 5, hora: '20:00', nota: 'De 20:00 a 00:00 h · Menú 45 €', evento: 'Cara-oke' },   // viernes
    'Cena + DJ con pianista': { dow: 4, hora: '20:00', nota: '2 soft drinks o 1 copa · 15 €', evento: 'Música en Vivo' },                                         // jueves
    'Cena + Flamenco':        { dow: 0, hora: '20:00', nota: '2 soft drinks o 1 copa · 15 €', excluir: ['2026-12-13'] },                                                                   // domingo
    'Cata + Picoteo':         { fechas: ['2027-01-15'], hora: '18:30', nota: 'De 18:30 a 20:30 h · Vino blanco y tinto · Música en directo · 49 €' },   // cata
    'Cenas Flambao':          { dow: 3, hora: '20:00' }                                                                    // miércoles
  }
};

(function () {
  var C = window.MESAS_UMUSIC;
  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function ahoraMadrid() {
    var s = null;
    try { s = new Date().toLocaleString('sv-SE', { timeZone: 'Europe/Madrid' }); } catch (e) {}
    if (!s) { var d = new Date(); s = d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
    var m = s.match(/(\d+)-(\d+)-(\d+)\D+(\d+):(\d+)/);
    return Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  }
  var ahora = ahoraMadrid();
  var hoy = Math.floor(ahora / 86400000);
  var d0 = C.desde.split('-');
  var desde = Math.floor(Date.UTC(+d0[0], +d0[1] - 1, +d0[2]) / 86400000);
  var inicio = Math.max(hoy - 1, desde);   // un día antes, por si una mesa de anoche aún está dentro de su margen
  var res = {};
  Object.keys(C.planes).forEach(function (plan) {
    var P = C.planes[plan], h = P.hora.split(':');
    res[plan] = [];
    for (var n = 0; n < 150 && res[plan].length < (P.fechas ? P.fechas.length : C.cuantas); n++) {
      var dia = inicio + n, f = new Date(dia * 86400000);
      var iso = f.getUTCFullYear() + '-' + p2(f.getUTCMonth() + 1) + '-' + p2(f.getUTCDate());
      if (P.fechas ? P.fechas.indexOf(iso) === -1 : f.getUTCDay() !== P.dow) continue;
      if (P.excluir && P.excluir.indexOf(iso) !== -1) continue;
      var mesaMs = dia * 86400000 + (+h[0]) * 3600000 + (+h[1]) * 60000;
      if ((mesaMs - ahora) / 3600000 < C.cierreHoras) continue;
      var item = { dia: DIAS[f.getUTCDay()] + ', ' + f.getUTCDate() + ' de ' + MESES[f.getUTCMonth()], hora: P.hora,
                   fecha: f.getUTCFullYear() + '-' + p2(f.getUTCMonth() + 1) + '-' + p2(f.getUTCDate()) };
      if (P.nota) item.nota = P.nota;
      if (P.evento) item.evento = P.evento;
      res[plan].push(item);
    }
    if (!res[plan].length) delete res[plan];   // sin fechas por delante: el plan no se ofrece
  });
  window.MESAS_PROXIMAS = res;
})();
