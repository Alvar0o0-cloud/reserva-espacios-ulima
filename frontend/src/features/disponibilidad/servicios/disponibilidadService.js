// HU-3 · Servicio de disponibilidad: llama al API de Express (src/api/cliente.js).
// El API calcula los bloques libres con el horario de atención menos las reservas confirmadas.
import { api } from "../../../api/cliente.js";
import { aFecha, hoy } from "../../../utils/fechas.js";

export const ESTADOS_CELDA = {
  LIBRE: "LIBRE",
  OCUPADO: "OCUPADO",
  MIA: "MIA",
  NO_DISPONIBLE: "NO_DISPONIBLE",
  CERRADO: "CERRADO",
};

// GET /catalogos -> { sedes, tiposEspacio, equipamientos }
export const obtenerCatalogosBusqueda = () => api.get("/catalogos");

// GET /disponibilidad/buscar?sede&tipos&aforoMin&equipamiento&fecha&desde&hasta&orden
export const buscarEspacios = (filtros = {}) =>
  api.get("/disponibilidad/buscar", {
    sede: filtros.id_sede,
    tipos: filtros.tipos?.join(","),
    aforoMin: filtros.aforoMin || undefined,
    equipamiento: filtros.equipamiento?.join(","),
    fecha: filtros.fecha,
    desde: filtros.desde,
    hasta: filtros.hasta,
    orden: filtros.orden,
  });

// GET /espacios/:id/disponibilidad?semana=AAAA-MM-DD (el API marca "Mi reserva" con el token)
export const obtenerSemana = (idEspacio, lunes) => api.get(`/espacios/${idEspacio}/disponibilidad`, { semana: lunes });

// GET /espacios/:id/similares?semana=AAAA-MM-DD
export const espaciosSimilares = (idEspacio, lunes) => api.get(`/espacios/${idEspacio}/similares`, { semana: lunes });

// GET /espacios/:id/libres-hoy -> { libres }
export const bloquesLibresHoy = async (idEspacio) => (await api.get(`/espacios/${idEspacio}/libres-hoy`)).libres;

// Utilidad para la vista: ¿la fecha está en el pasado?
export const esFechaPasada = (fecha) => aFecha(fecha) < aFecha(hoy());
