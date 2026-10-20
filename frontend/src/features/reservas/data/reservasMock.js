
/*
 * Datos de prueba para ReservaUL.
 * Basados en el diagrama ER acordado por el equipo.
 * No existe conexión con una base de datos.
 */

// Entidad ESPACIO
export const espaciosMock = [
  { id_espacio: 1, nombre: 'Laboratorio de Cómputo H-304', ubicacion: 'Edificio de Ingeniería' },
  { id_espacio: 2, nombre: 'Sala de Estudio Grupal E-201', ubicacion: 'Pabellón E' },
  { id_espacio: 3, nombre: 'Cabina de Grabación N-105', ubicacion: 'Pabellón N' },
  { id_espacio: 4, nombre: 'Sala de Reuniones A-410', ubicacion: 'Pabellón A' },
  { id_espacio: 5, nombre: 'Sala Biblioteca B-102', ubicacion: 'Biblioteca' },
  { id_espacio: 6, nombre: 'Laboratorio de Redes H-201', ubicacion: 'Ingeniería' },
]

// Entidad BLOQUE_HORARIO
export const bloquesMock = [
  { id_bloque: 1, id_espacio: 1, fecha: '2026-09-14', hora_inicio: '10:00', hora_fin: '11:00' },
  { id_bloque: 2, id_espacio: 2, fecha: '2026-09-15', hora_inicio: '18:00', hora_fin: '19:00' },
  { id_bloque: 3, id_espacio: 3, fecha: '2026-09-14', hora_inicio: '09:00', hora_fin: '10:00' },
  { id_bloque: 4, id_espacio: 4, fecha: '2026-09-17', hora_inicio: '14:00', hora_fin: '15:00' },
  { id_bloque: 5, id_espacio: 5, fecha: '2026-09-08', hora_inicio: '11:00', hora_fin: '12:00' },
  { id_bloque: 6, id_espacio: 6, fecha: '2026-09-03', hora_inicio: '16:00', hora_fin: '17:00' },
]

// Entidad RESERVA
export const reservasMock = [
  {
    id_reserva: 1,
    codigo_reserva: 'RSV-2026-0473',
    id_usuario: 1,
    id_bloque: 1,
    motivo: 'Avance del proyecto final de Programación Web',
    numero_asistentes: 4,
    estado: 'CONFIRMADA',
    fecha_creacion: '2026-09-12T20:14:00',
  },
  {
    id_reserva: 2,
    codigo_reserva: 'RSV-2026-0455',
    id_usuario: 1,
    id_bloque: 2,
    numero_asistentes: 6,
    estado: 'CONFIRMADA',
  },
  {
    id_reserva: 3,
    codigo_reserva: 'RSV-2026-0468',
    id_usuario: 1,
    id_bloque: 3,
    numero_asistentes: 2,
    estado: 'EN_CURSO',
  },
  {
    id_reserva: 4,
    codigo_reserva: 'RSV-2026-0480',
    id_usuario: 1,
    id_bloque: 4,
    numero_asistentes: 8,
    estado: 'CONFIRMADA',
  },
  {
    id_reserva: 5,
    codigo_reserva: 'RSV-2026-0402',
    id_usuario: 1,
    id_bloque: 5,
    estado: 'ATENDIDA',
    fecha_hora_llegada: '2026-09-08T11:04:00',
  },
  {
    id_reserva: 6,
    codigo_reserva: 'RSV-2026-0367',
    id_usuario: 1,
    id_bloque: 6,
    estado: 'INASISTENCIA',
  },
]

// Entidad RESERVA_INVITADO
export const invitadosMock = [
  { id_reserva: 1, nombre: 'Diego Salazar Mendoza', correo: 'diego.salazar@ulima.edu.pe' },
  { id_reserva: 1, nombre: 'Valeria Chávez Ríos', correo: 'valeria.chavez@ulima.edu.pe' },
  { id_reserva: 1, nombre: 'Renzo Paredes Núñez', correo: 'renzo.paredes@ulima.edu.pe' },
]

// Entidad RESERVA_EVENTO
export const eventosMock = [
  {
    id_evento: 1,
    id_reserva: 1,
    tipo_evento: 'CREACION',
    fecha_hora: '2026-09-12T20:14:00',
    descripcion: 'Reserva creada · Camila Rojas',
  },
  {
    id_evento: 2,
    id_reserva: 1,
    tipo_evento: 'NOTIFICACION',
    fecha_hora: '2026-09-12T20:15:00',
    descripcion: 'Invitados notificados · Sistema',
  },
  {
    id_evento: 3,
    id_reserva: 1,
    tipo_evento: 'CONFIRMACION',
    fecha_hora: '2026-09-13T08:00:00',
    descripcion: 'Estado: confirmada · Sistema',
  },
]
