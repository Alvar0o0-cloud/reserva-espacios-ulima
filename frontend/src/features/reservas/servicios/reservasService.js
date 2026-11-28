// HU-4 · Reservas.
// Dueña de BLOQUE_HORARIO, RESERVA y RESERVA_INVITADO. Lee ESPACIO y HORARIO_ATENCION (HU-2).
// Todas las reglas se validan aquí (y se repetirán en el backend): solapamiento,
// tope semanal, aforo, horario de atención y ventana de cancelación.
import { guardarTablas, leerTablas, siguienteId, simularRed } from "../../../api/almacenLocal.js";
import { errorConflicto, errorNoEncontrado, errorProhibido, errorValidacion } from "../../../api/errores.js";
import {
  HORAS_MINIMAS_CANCELACION,
  LIMITE_MOTIVO,
  ROLES,
  TOPE_HORAS_SEMANA,
  esCorreoUlima,
} from "../../../constantes/reglas.js";
import { generarBloques } from "../../catalogo/utils/horario.js";
import { aMinutos, claveDia, hoy, lunesDe, momento, sumarDias } from "../../../utils/fechas.js";

const horasDe = (bloque) => (aMinutos(bloque.hora_fin) - aMinutos(bloque.hora_inicio)) / 60;

// CONFIRMADA cuyo bloque ya terminó -> FINALIZADA (no se guarda, se calcula).
function estadoVisible(reserva, bloque, ahora) {
  if (reserva.estado === "CONFIRMADA" && momento(bloque.fecha, bloque.hora_fin) <= ahora) return "FINALIZADA";
  return reserva.estado;
}

function limiteCancelacion(bloque) {
  const limite = momento(bloque.fecha, bloque.hora_inicio);
  limite.setHours(limite.getHours() - HORAS_MINIMAS_CANCELACION);
  return limite;
}

function vistaReserva(tablas, reserva, ahora = new Date()) {
  const bloque = tablas.bloque_horario.find((b) => b.id_bloque === reserva.id_bloque);
  const espacio = tablas.espacio.find((e) => e.id_espacio === bloque.id_espacio);
  const estado = estadoVisible(reserva, bloque, ahora);
  const limite = limiteCancelacion(bloque);
  return {
    id_reserva: reserva.id_reserva,
    codigo: reserva.codigo_reserva,
    estado,
    motivo: reserva.motivo,
    numero_asistentes: reserva.numero_asistentes,
    fecha: bloque.fecha,
    hora_inicio: bloque.hora_inicio,
    hora_fin: bloque.hora_fin,
    espacio: {
      id_espacio: espacio.id_espacio,
      codigo: espacio.codigo,
      nombre: espacio.nombre,
      pabellon: espacio.pabellon,
      piso: espacio.piso,
      aforo: espacio.aforo,
    },
    invitados: tablas.reserva_invitado
      .filter((i) => i.id_reserva === reserva.id_reserva)
      .map(({ nombre, correo }) => ({ nombre, correo })),
    fecha_creacion: reserva.fecha_creacion,
    fecha_cancelacion: reserva.fecha_cancelacion,
    motivo_cancelacion: reserva.motivo_cancelacion,
    limite_cancelacion: limite.toISOString(),
    cancelable: estado === "CONFIRMADA" && ahora <= limite,
  };
}

function reservasConfirmadasDe(tablas, idUsuario) {
  return tablas.reserva
    .filter((r) => r.id_usuario === idUsuario && r.estado === "CONFIRMADA")
    .map((r) => ({ reserva: r, bloque: tablas.bloque_horario.find((b) => b.id_bloque === r.id_bloque) }));
}

function horasUsadasEnSemana(tablas, idUsuario, lunes) {
  const domingo = sumarDias(lunes, 6);
  return reservasConfirmadasDe(tablas, idUsuario)
    .filter(({ bloque }) => bloque.fecha >= lunes && bloque.fecha <= domingo)
    .reduce((total, { bloque }) => total + horasDe(bloque), 0);
}

function buscarEstudiante(tablas, idUsuario) {
  const usuario = tablas.usuario.find((u) => u.id_usuario === idUsuario);
  if (!usuario) throw errorNoEncontrado("La cuenta no existe.");
  if (usuario.rol !== ROLES.ESTUDIANTE) throw errorProhibido("Solo los estudiantes pueden reservar.");
  return usuario;
}

// ---------- Consultas ----------

// GET /reservas/resumen-semanal?fecha=AAAA-MM-DD
export async function resumenSemanal(idUsuario, fecha = hoy()) {
  await simularRed(150);
  const lunes = lunesDe(fecha);
  const usadas = horasUsadasEnSemana(leerTablas(), idUsuario, lunes);
  return {
    lunes,
    domingo: sumarDias(lunes, 6),
    horasUsadas: usadas,
    tope: TOPE_HORAS_SEMANA,
    horasRestantes: Math.max(0, TOPE_HORAS_SEMANA - usadas),
  };
}

// GET /reservas/mias
export async function listarMisReservas(idUsuario) {
  await simularRed(400);
  const tablas = leerTablas();
  const ahora = new Date();
  return tablas.reserva
    .filter((r) => r.id_usuario === idUsuario)
    .map((r) => vistaReserva(tablas, r, ahora))
    .sort((a, b) => `${a.fecha} ${a.hora_inicio}`.localeCompare(`${b.fecha} ${b.hora_inicio}`));
}

// GET /reservas/:codigo
export async function obtenerReserva(idUsuario, codigo) {
  await simularRed(250);
  const tablas = leerTablas();
  const reserva = tablas.reserva.find((r) => r.codigo_reserva === codigo);
  // Si no es del usuario se responde 404 (no se revela que existe).
  if (!reserva || reserva.id_usuario !== idUsuario) throw errorNoEncontrado("La reserva no existe.");
  return vistaReserva(tablas, reserva);
}

/**
 * GET /reservas/evaluar?espacio&fecha&hora
 * Revisión previa al abrir el formulario (mockup 4.5): tope semanal y cruce con otra reserva propia.
 * El servidor vuelve a validar todo al crear la reserva.
 */
export async function evaluarBloque(idUsuario, { id_espacio, fecha, hora_inicio, hora_fin }) {
  await simularRed(200);
  const tablas = leerTablas();
  const lunes = lunesDe(fecha);
  const usadas = horasUsadasEnSemana(tablas, idUsuario, lunes);
  const horas = horasDe({ hora_inicio, hora_fin });
  const inicio = aMinutos(hora_inicio);
  const fin = aMinutos(hora_fin);
  const choque = reservasConfirmadasDe(tablas, idUsuario).find(
    ({ bloque }) => bloque.fecha === fecha && aMinutos(bloque.hora_inicio) < fin && inicio < aMinutos(bloque.hora_fin),
  );
  const espacioChoque = choque && tablas.espacio.find((e) => e.id_espacio === choque.bloque.id_espacio);
  return {
    tope: { lunes, domingo: sumarDias(lunes, 6), horasUsadas: usadas, tope: TOPE_HORAS_SEMANA, horasRestantes: Math.max(0, TOPE_HORAS_SEMANA - usadas) },
    superaTope: usadas + horas > TOPE_HORAS_SEMANA,
    choque: choque
      ? {
          codigo: choque.reserva.codigo_reserva,
          fecha: choque.bloque.fecha,
          hora_inicio: choque.bloque.hora_inicio,
          hora_fin: choque.bloque.hora_fin,
          espacio: espacioChoque?.nombre ?? "",
        }
      : null,
    idEspacio: Number(id_espacio),
  };
}

// GET /usuarios/buscar?correo=
// Nombre del invitado: el de su cuenta si está registrado; si no, se arma con el correo.
export async function buscarPersonaPorCorreo(correo) {
  await simularRed(100);
  const limpio = String(correo ?? "").trim().toLowerCase();
  const usuario = leerTablas().usuario.find((u) => u.correo === limpio);
  if (usuario) return { nombre: `${usuario.nombres} ${usuario.apellidos}`, correo: limpio };
  const nombre = limpio
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1).replace(/d+$/, ""))
    .join(" ");
  return { nombre: nombre || limpio, correo: limpio };
}

// ---------- Escrituras ----------

function validarDatosReserva(datos, espacio, usuario) {
  const errores = {};
  const motivo = String(datos.motivo ?? "").trim();
  if (!motivo) errores.motivo = "Indica el motivo de la reserva.";
  else if (motivo.length > LIMITE_MOTIVO) errores.motivo = `Máximo ${LIMITE_MOTIVO} caracteres.`;

  const asistentes = Number(datos.numero_asistentes);
  if (!Number.isInteger(asistentes) || asistentes < 1) errores.numero_asistentes = "Indica al menos 1 asistente.";
  else if (asistentes > espacio.aforo) errores.numero_asistentes = `El aforo de ${espacio.codigo} es ${espacio.aforo} personas.`;

  const invitados = datos.invitados ?? [];
  if (Number.isInteger(asistentes) && invitados.length > Math.max(0, asistentes - 1)) {
    errores.invitados = "Hay más invitados que asistentes declarados (tú cuentas como uno).";
  } else {
    const correos = new Set();
    for (const inv of invitados) {
      const correo = String(inv.correo ?? "").trim().toLowerCase();
      if (!String(inv.nombre ?? "").trim() || !esCorreoUlima(correo)) {
        errores.invitados = "Cada invitado necesita nombre y correo @ulima.edu.pe.";
        break;
      }
      if (correo === usuario.correo || correos.has(correo)) {
        errores.invitados = "Hay invitados repetidos o te incluiste como invitado.";
        break;
      }
      correos.add(correo);
    }
  }
  return errores;
}

/**
 * POST /reservas
 * datos: { id_espacio, fecha, hora_inicio, motivo, numero_asistentes, invitados: [{ nombre, correo }] }
 */
export async function crearReserva(idUsuario, datos) {
  await simularRed(500);
  const tablas = leerTablas();
  const usuario = buscarEstudiante(tablas, idUsuario);
  const espacio = tablas.espacio.find((e) => e.id_espacio === Number(datos.id_espacio));
  if (!espacio) throw errorNoEncontrado("El espacio no existe.");
  if (espacio.estado !== "DISPONIBLE") throw errorConflicto(`${espacio.codigo} no admite reservas en este momento.`);

  // El bloque debe existir en el horario de atención de ese día.
  const horario = tablas.horario_atencion.find((h) => h.id_espacio === espacio.id_espacio && h.dia_semana === claveDia(datos.fecha));
  const bloqueHorario = horario?.activo
    ? generarBloques(horario.hora_apertura, horario.hora_cierre, horario.duracion_bloque).find((b) => b.hora_inicio === datos.hora_inicio)
    : null;
  if (!bloqueHorario) throw errorValidacion({}, "El bloque elegido no está dentro del horario de atención.");
  if (momento(datos.fecha, bloqueHorario.hora_inicio) <= new Date()) throw errorValidacion({}, "No puedes reservar un bloque que ya empezó.");

  const errores = validarDatosReserva(datos, espacio, usuario);
  if (Object.keys(errores).length) throw errorValidacion(errores);

  // Solapamiento con otras reservas del mismo espacio.
  const bloqueExistente = tablas.bloque_horario.find(
    (b) => b.id_espacio === espacio.id_espacio && b.fecha === datos.fecha && b.hora_inicio === bloqueHorario.hora_inicio,
  );
  if (bloqueExistente && tablas.reserva.some((r) => r.id_bloque === bloqueExistente.id_bloque && r.estado === "CONFIRMADA")) {
    throw errorConflicto("Otra persona acaba de reservar este bloque. Elige otro horario.", { tipo: "OCUPADO" });
  }

  // Solapamiento con las reservas del propio usuario (en cualquier espacio).
  const inicio = aMinutos(bloqueHorario.hora_inicio);
  const fin = aMinutos(bloqueHorario.hora_fin);
  const choque = reservasConfirmadasDe(tablas, idUsuario).find(
    ({ bloque }) => bloque.fecha === datos.fecha && aMinutos(bloque.hora_inicio) < fin && inicio < aMinutos(bloque.hora_fin),
  );
  if (choque) {
    throw errorConflicto(`Ya tienes la reserva ${choque.reserva.codigo_reserva} de ${choque.bloque.hora_inicio} a ${choque.bloque.hora_fin} ese día.`, { tipo: "SOLAPAMIENTO" });
  }

  // Tope de horas semanales.
  const usadas = horasUsadasEnSemana(tablas, idUsuario, lunesDe(datos.fecha));
  if (usadas + horasDe(bloqueHorario) > TOPE_HORAS_SEMANA) {
    throw errorConflicto(`Superas el tope de ${TOPE_HORAS_SEMANA} horas semanales: ya tienes ${usadas} h reservadas esa semana.`, { tipo: "TOPE" });
  }

  const bloque = bloqueExistente ?? {
    id_bloque: siguienteId(tablas.bloque_horario, "id_bloque"),
    id_espacio: espacio.id_espacio,
    fecha: datos.fecha,
    hora_inicio: bloqueHorario.hora_inicio,
    hora_fin: bloqueHorario.hora_fin,
  };
  if (!bloqueExistente) tablas.bloque_horario.push(bloque);

  const anio = datos.fecha.slice(0, 4);
  const correlativo = tablas.reserva.reduce((max, r) => Math.max(max, Number(r.codigo_reserva.split("-")[2])), 0) + 1;
  const reserva = {
    id_reserva: siguienteId(tablas.reserva, "id_reserva"),
    codigo_reserva: `RSV-${anio}-${String(correlativo).padStart(4, "0")}`,
    id_usuario: idUsuario,
    id_bloque: bloque.id_bloque,
    motivo: datos.motivo.trim(),
    numero_asistentes: Number(datos.numero_asistentes),
    estado: "CONFIRMADA",
    fecha_creacion: new Date().toISOString(),
    fecha_cancelacion: null,
    motivo_cancelacion: null,
  };
  tablas.reserva.push(reserva);

  let idInvitado = siguienteId(tablas.reserva_invitado, "id_invitado");
  for (const inv of datos.invitados ?? []) {
    tablas.reserva_invitado.push({
      id_invitado: idInvitado++,
      id_reserva: reserva.id_reserva,
      nombre: inv.nombre.trim(),
      correo: inv.correo.trim().toLowerCase(),
    });
  }

  guardarTablas(tablas);
  return vistaReserva(tablas, reserva);
}

// ---------- Usadas por HU-2 al poner un espacio en mantenimiento o de baja ----------

function confirmadasFuturasDeEspacio(tablas, idEspacio, ahora = new Date()) {
  return tablas.reserva
    .map((r) => ({ reserva: r, bloque: tablas.bloque_horario.find((b) => b.id_bloque === r.id_bloque) }))
    .filter(({ reserva, bloque }) => reserva.estado === "CONFIRMADA" && bloque.id_espacio === idEspacio && momento(bloque.fecha, bloque.hora_fin) > ahora)
    .sort((a, b) => `${a.bloque.fecha} ${a.bloque.hora_inicio}`.localeCompare(`${b.bloque.fecha} ${b.bloque.hora_inicio}`));
}

// GET /espacios/:id/reservas-vigentes
export async function reservasVigentesDeEspacio(idEspacio) {
  await simularRed(150);
  return confirmadasFuturasDeEspacio(leerTablas(), Number(idEspacio)).map(({ reserva, bloque }) => ({
    codigo: reserva.codigo_reserva,
    fecha: bloque.fecha,
    hora_inicio: bloque.hora_inicio,
  }));
}

// La llama el servicio de HU-2 dentro del cambio de estado (en el backend, en la misma transacción).
// Devuelve cuántas reservas se cancelaron.
export function cancelarReservasDeEspacio(tablas, idEspacio, motivo) {
  const afectadas = confirmadasFuturasDeEspacio(tablas, Number(idEspacio));
  const ahora = new Date().toISOString();
  for (const { reserva } of afectadas) {
    reserva.estado = "CANCELADA";
    reserva.fecha_cancelacion = ahora;
    reserva.motivo_cancelacion = `Cancelada por el encargado: ${motivo}`;
  }
  return afectadas.length;
}

// PATCH /reservas/:codigo/cancelar  { motivo? }
export async function cancelarReserva(idUsuario, codigo, motivo = "") {
  await simularRed(400);
  const tablas = leerTablas();
  const reserva = tablas.reserva.find((r) => r.codigo_reserva === codigo);
  if (!reserva || reserva.id_usuario !== idUsuario) throw errorNoEncontrado("La reserva no existe.");

  const vista = vistaReserva(tablas, reserva);
  if (vista.estado !== "CONFIRMADA") throw errorConflicto("Esta reserva ya no se puede cancelar.");
  if (!vista.cancelable) {
    throw errorConflicto(`Solo puedes cancelar hasta ${HORAS_MINIMAS_CANCELACION} horas antes del inicio del bloque.`);
  }

  reserva.estado = "CANCELADA";
  reserva.fecha_cancelacion = new Date().toISOString();
  const detalle = String(motivo ?? "").trim().slice(0, LIMITE_MOTIVO);
  reserva.motivo_cancelacion = detalle ? `Cancelada por el estudiante: ${detalle}` : "Cancelada por el estudiante.";
  guardarTablas(tablas);
  return vistaReserva(tablas, reserva);
}
