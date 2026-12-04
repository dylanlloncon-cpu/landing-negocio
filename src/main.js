import { negocio } from './negocio.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' });

// "07:30" -> minutos desde medianoche
const aMinutos = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const formatoEspera = (min) => {
  if (min < 60) return `en ${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `en ${h} h ${m} min` : `en ${h} h`;
};

// Hora actual en Chile, aunque el visitante esté en otra zona horaria
function ahoraChile() {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Santiago',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t) => partes.find((p) => p.type === t).value;
  const dias = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return { dia: dias.indexOf(get('weekday')), minutos: Number(get('hour')) * 60 + Number(get('minute')) };
}

function linkWhatsapp(texto = negocio.mensajeWhatsapp) {
  return `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(texto)}`;
}

// ---------- Contenido estático ----------
$('[data-lema]').textContent = negocio.lema;
$('[data-descripcion]').textContent = negocio.descripcion;
$('[data-direccion]').textContent = negocio.direccion;
$('[data-mapa]').src = `https://maps.google.com/maps?q=${encodeURIComponent(negocio.mapaQuery)}&z=16&output=embed`;

$$('[data-wa]').forEach((a) => {
  a.href = linkWhatsapp(a.dataset.waTexto);
  a.target = '_blank';
  a.rel = 'noopener';
});

$('[data-productos]').innerHTML = negocio.productos
  .map(
    (p) => `<li class="precio-fila text-lg">
      <span>${p.nombre} <span class="text-pizarra/60 text-base">/ ${p.unidad}</span></span>
      <span class="precio">${clp.format(p.precio)}</span>
    </li>`,
  )
  .join('');

$('[data-pizarra-precios]').innerHTML = negocio.productos
  .filter((p) => p.pizarra)
  .map((p) => `<li class="flex justify-between gap-4"><span>${p.nombre}</span><span>${clp.format(p.precio)}</span></li>`)
  .join('');

$('[data-encargos]').innerHTML = negocio.encargos.map((e) => `<li>— ${e}</li>`).join('');

// ---------- Partes que dependen de la hora ----------
function actualizar() {
  const { dia, minutos } = ahoraChile();

  // Hornadas
  const proximaIdx = negocio.hornadas.findIndex((h) => aMinutos(h) > minutos);
  $('[data-hornadas]').innerHTML = negocio.hornadas
    .map((h, i) => {
      const estado = aMinutos(h) <= minutos ? 'salio' : i === proximaIdx ? 'proxima' : 'despues';
      const nota = { salio: 'salió', proxima: 'la próxima', despues: '' }[estado];
      return `<li class="hornada" data-estado="${estado}"><span>${h}</span><small>${nota || '&nbsp;'}</small></li>`;
    })
    .join('');
  $('[data-proxima]').textContent =
    proximaIdx === -1
      ? `Mañana sale a las ${negocio.hornadas[0]}`
      : `Próxima hornada ${formatoEspera(aMinutos(negocio.hornadas[proximaIdx]) - minutos)}`;

  // Horario: tabla con el día de hoy destacado
  $('[data-horario]').innerHTML = negocio.horario
    .map((h, i) => ({ ...h, i }))
    .slice(1)
    .concat({ ...negocio.horario[0], i: 0 }) // lunes primero, domingo al final
    .map(
      (h) => `<tr class="${h.i === dia ? 'text-hallulla font-bold' : ''}">
        <th scope="row" class="py-1.5 font-medium">${h.dia}${h.i === dia ? ' (hoy)' : ''}</th>
        <td class="py-1.5 text-right tabular-nums">${h.abre ? `${h.abre} a ${h.cierra}` : 'Cerrado'}</td>
      </tr>`,
    )
    .join('');

  // Abierto / cerrado ahora
  const hoy = negocio.horario[dia];
  const abierto = hoy.abre && minutos >= aMinutos(hoy.abre) && minutos < aMinutos(hoy.cierra);
  $('[data-estado]').innerHTML = abierto
    ? `<span class="text-wa">●</span> Abierto ahora, cerramos a las ${hoy.cierra}`
    : `<span class="text-letrero">●</span> Cerrado ahora${hoy.abre && minutos < aMinutos(hoy.abre) ? `, abrimos a las ${hoy.abre}` : ''}`;
}

actualizar();
setInterval(actualizar, 60_000);

// El botón flotante solo aparece cuando el botón principal ya no se ve
const flotante = $('[data-flotante]');
new IntersectionObserver(([e]) => {
  flotante.style.opacity = e.isIntersecting ? '0' : '1';
  flotante.style.pointerEvents = e.isIntersecting ? 'none' : 'auto';
  flotante.tabIndex = e.isIntersecting ? -1 : 0;
}).observe($('[data-cta-hero]'));

// ---------- Datos estructurados para Google (negocio local) ----------
const ld = {
  '@context': 'https://schema.org',
  '@type': 'Bakery',
  name: negocio.nombre,
  description: negocio.descripcion,
  telephone: negocio.telefonoVisible,
  address: { '@type': 'PostalAddress', streetAddress: negocio.direccion, addressLocality: 'Maipú', addressCountry: 'CL' },
  openingHoursSpecification: negocio.horario
    .filter((h) => h.abre)
    .map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][negocio.horario.indexOf(h)],
      opens: h.abre,
      closes: h.cierra,
    })),
};
const script = document.createElement('script');
script.type = 'application/ld+json';
script.textContent = JSON.stringify(ld);
document.head.appendChild(script);
