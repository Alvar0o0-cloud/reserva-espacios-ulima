// HU-2 · Servicio del catálogo: llama al API de Express (src/api/cliente.js).
// El API devuelve cada espacio ya armado (sede, tipo, fotos, equipamiento y horario).
import { api } from "../../../api/cliente.js";

// GET /espacios -> { espacios, catalogos }
export const cargarCatalogo = () => api.get("/espacios");

// GET /espacios/conteo-reservas -> { vigentes, totales }
export const contarReservas = () => api.get("/espacios/conteo-reservas");

// POST /espacios
export const crearEspacio = (datos) => api.post("/espacios", datos);

// PUT /espacios/:id
export const actualizarDatosGenerales = (id, datos) => api.put(`/espacios/${id}`, datos);

// PUT /espacios/:id/equipamiento  [{ nombre, cantidad }] -> { espacio, catalogos }
export const actualizarEquipamiento = (id, filas) => api.put(`/espacios/${id}/equipamiento`, filas);

// PUT /espacios/:id/horario  (una fila por día)
export const actualizarHorario = (id, horario) => api.put(`/espacios/${id}/horario`, horario);

// PATCH /espacios/:id/estado  { estado, motivo } -> { espacio, canceladas }
export const cambiarEstadoEspacio = (id, estado, motivo = "") => api.patch(`/espacios/${id}/estado`, { estado, motivo });

// DELETE /espacios/:id
export const eliminarEspacio = (id) => api.delete(`/espacios/${id}`);
