// HU-4 · Servicio de reservas: llama al API de Express (src/api/cliente.js).
// Las reglas (tope, cruces, aforo, plazo de cancelación) las hace cumplir el API.
// El usuario sale del token; los parámetros idUsuario quedan por compatibilidad.
import { api } from "../../../api/cliente.js";

// GET /reservas/resumen-semanal?fecha=AAAA-MM-DD
export const resumenSemanal = (_idUsuario, fecha) => api.get("/reservas/resumen-semanal", { fecha });

// GET /reservas/mias
export const listarMisReservas = () => api.get("/reservas/mias");

// GET /reservas/:codigo
export const obtenerReserva = (_idUsuario, codigo) => api.get(`/reservas/${encodeURIComponent(codigo)}`);

// GET /reservas/evaluar?espacio&fecha&hora_inicio&hora_fin
export const evaluarBloque = (_idUsuario, { id_espacio, fecha, hora_inicio, hora_fin }) =>
  api.get("/reservas/evaluar", { espacio: id_espacio, fecha, hora_inicio, hora_fin });

// GET /usuarios/buscar?correo=
export const buscarPersonaPorCorreo = (correo) => api.get("/usuarios/buscar", { correo });

// POST /reservas  { id_espacio, fecha, hora_inicio, motivo, numero_asistentes, invitados }
export const crearReserva = (_idUsuario, datos) => api.post("/reservas", datos);

// GET /espacios/:id/reservas-vigentes
export const reservasVigentesDeEspacio = (idEspacio) => api.get(`/espacios/${idEspacio}/reservas-vigentes`);

// PATCH /reservas/:codigo/cancelar  { motivo? }
export const cancelarReserva = (_idUsuario, codigo, motivo = "") =>
  api.patch(`/reservas/${encodeURIComponent(codigo)}/cancelar`, { motivo });
