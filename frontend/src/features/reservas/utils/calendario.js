// "Agregar a mi calendario" (mockup 4.4): genera un archivo .ics que el estudiante abre
// con su calendario. No sincroniza con calendarios externos (fuera del alcance).
const compacto = (fecha, hora) => `${fecha.replaceAll('-', '')}T${hora.replace(':', '')}00`;
const escapar = (texto) => String(texto ?? '').replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');

export function descargarIcs(reserva) {
  const lineas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ReservaUL//Reservas//ES',
    'BEGIN:VEVENT',
    `UID:${reserva.codigo}@reservaul`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART:${compacto(reserva.fecha, reserva.hora_inicio)}`,
    `DTEND:${compacto(reserva.fecha, reserva.hora_fin)}`,
    `SUMMARY:${escapar(`${reserva.espacio.nombre} (${reserva.codigo})`)}`,
    `LOCATION:${escapar(`${reserva.espacio.pabellon}, piso ${reserva.espacio.piso}`)}`,
    `DESCRIPTION:${escapar(reserva.motivo)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const url = URL.createObjectURL(new Blob([lineas.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = `${reserva.codigo}.ics`;
  enlace.click();
  URL.revokeObjectURL(url);
}
