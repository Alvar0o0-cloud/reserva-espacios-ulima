// Capa de acceso a datos del catálogo (patrón Repository).
//
// Los datos se guardan con la MISMA forma que las tablas del diagrama entidad-relación:
// SEDE, TIPO_ESPACIO, ESPACIO, FOTO_ESPACIO, EQUIPAMIENTO, ESPACIO_EQUIPAMIENTO y HORARIO_ATENCION.
// Este archivo une esas tablas y entrega a las vistas un objeto "espacio" completo.
//
// Hoy: tablas del almacén local compartido (src/api/almacenLocal.js).
// Backend: se reemplaza el cuerpo de estas funciones por api.get/post/... (src/api/cliente.js).
import { guardarTablas, leerTablas, siguienteId, simularRed } from "../../../api/almacenLocal.js";
import { ErrorApi } from "../../../api/errores.js";
import { DIAS_SEMANA } from "../constantes.js";
import { cancelarReservasDeEspacio } from "../../reservas/servicios/reservasService.js";
import {
  tieneErrores,
  validarCambioEstado,
  validarDatosGenerales,
  validarEquipamiento,
  validarHorario,
} from "../utils/validaciones.js";

// Error 400 con los errores por campo (misma forma que devolverá el backend).
export class ErrorValidacion extends ErrorApi {
  constructor(errores, mensaje = "Revisa los datos ingresados.") {
    super(400, mensaje, errores);
    this.name = "ErrorValidacion";
  }
}

function buscarOFallar(tablas, idEspacio) {
  const espacio = tablas.espacio.find((e) => e.id_espacio === idEspacio);
  if (!espacio) throw new ErrorApi(404, "El espacio no existe o fue eliminado.");
  return espacio;
}

// ---------- Armado de la vista que usan las pantallas ----------

function armarVista(tablas, espacio) {
  const id = espacio.id_espacio;
  const nombreEquipo = (idEq) => tablas.equipamiento.find((e) => e.id_equipamiento === idEq)?.nombre ?? "";
  return {
    ...espacio,
    sede: tablas.sede.find((s) => s.id_sede === espacio.id_sede)?.nombre ?? "",
    tipo: tablas.tipo_espacio.find((t) => t.id_tipo_espacio === espacio.id_tipo_espacio)?.nombre ?? "",
    fotos: tablas.foto_espacio.filter((f) => f.id_espacio === id).sort((a, b) => a.orden - b.orden),
    equipamiento: tablas.espacio_equipamiento
      .filter((r) => r.id_espacio === id)
      .map((r) => ({ id_equipamiento: r.id_equipamiento, nombre: nombreEquipo(r.id_equipamiento), cantidad: r.cantidad })),
    horario: DIAS_SEMANA.map(({ clave }) => tablas.horario_atencion.find((h) => h.id_espacio === id && h.dia_semana === clave))
      .filter(Boolean),
  };
}

const vistaPorId = (tablas, id) => armarVista(tablas, buscarOFallar(tablas, id));

const catalogosDe = (tablas) => ({
  sedes: tablas.sede,
  tiposEspacio: tablas.tipo_espacio,
  equipamientos: tablas.equipamiento,
});

// ---------- Consultas ----------

// GET /espacios  (incluye sede, tipo, fotos, equipamiento y horario)
export async function cargarCatalogo() {
  await simularRed();
  const tablas = leerTablas();
  return {
    espacios: tablas.espacio.map((e) => armarVista(tablas, e)),
    catalogos: catalogosDe(tablas),
  };
}

// GET /espacios/conteo-reservas
// Lee (no modifica) BLOQUE_HORARIO y RESERVA, que pertenecen a HU-4.
// La reserva no apunta al espacio: se llega a él a través de su bloque.
// "Vigente" = confirmada y con el bloque todavía por terminar.
export async function contarReservas() {
  await simularRed();
  const tablas = leerTablas();
  const ahora = new Date();
  const bloques = new Map(tablas.bloque_horario.map((bl) => [bl.id_bloque, bl]));
  const vigentes = {};
  const totales = {};
  for (const reserva of tablas.reserva) {
    const bloque = bloques.get(reserva.id_bloque);
    if (!bloque) continue;
    const idEspacio = bloque.id_espacio;
    totales[idEspacio] = (totales[idEspacio] ?? 0) + 1;
    const fin = new Date(`${bloque.fecha}T${bloque.hora_fin}:00`);
    if (reserva.estado === "CONFIRMADA" && fin > ahora) vigentes[idEspacio] = (vigentes[idEspacio] ?? 0) + 1;
  }
  return { vigentes, totales };
}

// ---------- Escrituras ----------

function filaEspacio(datos) {
  return {
    codigo: datos.codigo.trim().toUpperCase(),
    nombre: datos.nombre.trim(),
    id_sede: Number(datos.id_sede),
    id_tipo_espacio: Number(datos.id_tipo_espacio),
    pabellon: datos.pabellon,
    piso: Number(datos.piso),
    aforo: Number(datos.aforo),
    descripcion: (datos.descripcion ?? "").trim(),
  };
}

// Reemplaza las filas de FOTO_ESPACIO de un espacio; el orden es la posición en la lista.
function reemplazarFotos(tablas, idEspacio, urls) {
  let idFoto = siguienteId(tablas.foto_espacio, "id_foto");
  const anteriores = tablas.foto_espacio.filter((f) => f.id_espacio === idEspacio);
  const nuevas = urls.map((url, i) => ({
    id_foto: anteriores.find((f) => f.url === url)?.id_foto ?? idFoto++,
    id_espacio: idEspacio,
    url,
    orden: i + 1,
  }));
  tablas.foto_espacio = [...tablas.foto_espacio.filter((f) => f.id_espacio !== idEspacio), ...nuevas];
}

function horarioPorDefecto(tablas, idEspacio) {
  let idHorario = siguienteId(tablas.horario_atencion, "id_horario");
  return DIAS_SEMANA.map(({ clave }) => {
    const activo = clave !== "DOMINGO";
    return {
      id_horario: idHorario++,
      id_espacio: idEspacio,
      dia_semana: clave,
      hora_apertura: activo ? "08:00" : null,
      hora_cierre: activo ? (clave === "SABADO" ? "14:00" : "22:00") : null,
      duracion_bloque: 60,
      activo,
    };
  });
}

// POST /espacios
export async function crearEspacio(datos) {
  await simularRed();
  const tablas = leerTablas();
  const errores = validarDatosGenerales(datos, tablas.espacio, catalogosDe(tablas));
  if (tieneErrores(errores)) throw new ErrorValidacion(errores);

  const id = siguienteId(tablas.espacio, "id_espacio");
  tablas.espacio.push({ id_espacio: id, ...filaEspacio(datos), estado: "DISPONIBLE" });
  reemplazarFotos(tablas, id, datos.fotos ?? []);
  tablas.horario_atencion.push(...horarioPorDefecto(tablas, id));
  guardarTablas(tablas);
  return vistaPorId(tablas, id);
}

// PUT /espacios/:id
export async function actualizarDatosGenerales(id, datos) {
  await simularRed();
  const tablas = leerTablas();
  buscarOFallar(tablas, id);
  const errores = validarDatosGenerales(datos, tablas.espacio, catalogosDe(tablas), id);
  if (tieneErrores(errores)) throw new ErrorValidacion(errores);

  tablas.espacio = tablas.espacio.map((e) => (e.id_espacio === id ? { ...e, ...filaEspacio(datos) } : e));
  reemplazarFotos(tablas, id, datos.fotos ?? []);
  guardarTablas(tablas);
  return vistaPorId(tablas, id);
}

// filas: [{ nombre, cantidad }]. Si un nombre no existe en EQUIPAMIENTO, se agrega al catálogo.
// PUT /espacios/:id/equipamiento
export async function actualizarEquipamiento(id, filas) {
  await simularRed();
  const errores = validarEquipamiento(filas);
  if (tieneErrores(errores)) throw new ErrorValidacion(errores);

  const tablas = leerTablas();
  buscarOFallar(tablas, id);
  const relaciones = filas.map((fila) => {
    const nombre = fila.nombre.trim();
    let item = tablas.equipamiento.find((e) => e.nombre.toLowerCase() === nombre.toLowerCase());
    if (!item) {
      item = { id_equipamiento: siguienteId(tablas.equipamiento, "id_equipamiento"), nombre };
      tablas.equipamiento.push(item);
    }
    return { id_espacio: id, id_equipamiento: item.id_equipamiento, cantidad: Number(fila.cantidad) };
  });
  tablas.espacio_equipamiento = [...tablas.espacio_equipamiento.filter((r) => r.id_espacio !== id), ...relaciones];
  guardarTablas(tablas);
  return { espacio: vistaPorId(tablas, id), catalogos: catalogosDe(tablas) };
}

// horario: filas de HORARIO_ATENCION del espacio (una por día).
// PUT /espacios/:id/horario
export async function actualizarHorario(id, horario) {
  await simularRed();
  const errores = validarHorario(horario);
  if (tieneErrores(errores)) throw new ErrorValidacion(errores);

  const tablas = leerTablas();
  buscarOFallar(tablas, id);
  let idHorario = siguienteId(tablas.horario_atencion, "id_horario");
  const filas = DIAS_SEMANA.map(({ clave }) => {
    const fila = horario.find((f) => f.dia_semana === clave);
    const anterior = tablas.horario_atencion.find((h) => h.id_espacio === id && h.dia_semana === clave);
    const activo = Boolean(fila?.activo);
    return {
      id_horario: anterior?.id_horario ?? idHorario++,
      id_espacio: id,
      dia_semana: clave,
      hora_apertura: activo ? fila.hora_apertura : null,
      hora_cierre: activo ? fila.hora_cierre : null,
      duracion_bloque: Number(fila?.duracion_bloque ?? 60),
      activo,
    };
  });
  tablas.horario_atencion = [...tablas.horario_atencion.filter((h) => h.id_espacio !== id), ...filas];
  guardarTablas(tablas);
  return vistaPorId(tablas, id);
}

// PATCH /espacios/:id/estado  { estado, motivo }
// Si el espacio deja de estar disponible, las reservas vigentes se cancelan con el motivo
// (función de HU-4), para que el estudiante lo vea en su reserva.
export async function cambiarEstadoEspacio(id, estadoNuevo, motivo = "") {
  await simularRed();
  const tablas = leerTablas();
  const actual = buscarOFallar(tablas, id);
  const error = validarCambioEstado(actual.estado, estadoNuevo);
  if (error) throw new ErrorApi(409, error);
  const texto = String(motivo ?? "").trim();
  if (estadoNuevo !== "DISPONIBLE" && texto.length < 5) {
    throw new ErrorValidacion({ motivo: "Explica el motivo del cambio (mínimo 5 caracteres)." });
  }
  tablas.espacio = tablas.espacio.map((e) => (e.id_espacio === id ? { ...e, estado: estadoNuevo } : e));
  const canceladas = estadoNuevo === "DISPONIBLE" ? 0 : cancelarReservasDeEspacio(tablas, id, texto);
  guardarTablas(tablas);
  return { espacio: vistaPorId(tablas, id), canceladas };
}

// Solo se elimina un espacio que nunca tuvo reservas: en la base de datos, las reservas
// (incluso las antiguas) lo referencian a través de BLOQUE_HORARIO. Para el resto, "dar de baja".
// DELETE /espacios/:id
export async function eliminarEspacio(id) {
  const { totales } = await contarReservas();
  const tablas = leerTablas();
  const espacio = buscarOFallar(tablas, id);
  const cantidad = totales[id] ?? 0;
  if (cantidad > 0) {
    throw new ErrorApi(409, `${espacio.codigo} tiene ${cantidad} reservas registradas y no se puede eliminar. Puedes darlo de baja.`);
  }
  tablas.espacio = tablas.espacio.filter((e) => e.id_espacio !== id);
  tablas.foto_espacio = tablas.foto_espacio.filter((f) => f.id_espacio !== id);
  tablas.espacio_equipamiento = tablas.espacio_equipamiento.filter((r) => r.id_espacio !== id);
  tablas.horario_atencion = tablas.horario_atencion.filter((h) => h.id_espacio !== id);
  guardarTablas(tablas);
}

