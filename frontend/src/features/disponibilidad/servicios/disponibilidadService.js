// HU-3 · Disponibilidad y búsqueda.
// Solo LEE tablas de otras historias: ESPACIO y HORARIO_ATENCION (HU-2), BLOQUE_HORARIO y RESERVA (HU-4).
// Los bloques libres no se guardan: se calculan a partir del horario de atención
// menos las reservas confirmadas.
import { leerTablas, simularRed } from "../../../api/almacenLocal.js";
import { errorNoEncontrado } from "../../../api/errores.js";
import { generarBloques } from "../../catalogo/utils/horario.js";
import { aFecha, claveDia, hoy, momento, sumarDias } from "../../../utils/fechas.js";

export const ESTADOS_CELDA = {
  LIBRE: "LIBRE",
  OCUPADO: "OCUPADO",
  MIA: "MIA",
  NO_DISPONIBLE: "NO_DISPONIBLE",
  CERRADO: "CERRADO",
};

// ---------- Lecturas auxiliares ----------

// Mapa "idEspacio|fecha|hora_inicio" -> id_usuario de cada reserva confirmada.
function mapaOcupacion(tablas) {
  const bloques = new Map(tablas.bloque_horario.map((b) => [b.id_bloque, b]));
  const ocupados = new Map();
  for (const reserva of tablas.reserva) {
    if (reserva.estado !== "CONFIRMADA") continue;
    const b = bloques.get(reserva.id_bloque);
    if (b) ocupados.set(`${b.id_espacio}|${b.fecha}|${b.hora_inicio}`, reserva.id_usuario);
  }
  return ocupados;
}

function bloquesDelDia(tablas, idEspacio, fecha) {
  const horario = tablas.horario_atencion.find((h) => h.id_espacio === idEspacio && h.dia_semana === claveDia(fecha));
  if (!horario?.activo) return [];
  return generarBloques(horario.hora_apertura, horario.hora_cierre, horario.duracion_bloque);
}

function resumenEspacio(tablas, espacio) {
  const equipamiento = tablas.espacio_equipamiento
    .filter((r) => r.id_espacio === espacio.id_espacio)
    .map((r) => ({
      id_equipamiento: r.id_equipamiento,
      nombre: tablas.equipamiento.find((e) => e.id_equipamiento === r.id_equipamiento)?.nombre ?? "",
      cantidad: r.cantidad,
    }));
  const foto = tablas.foto_espacio
    .filter((f) => f.id_espacio === espacio.id_espacio)
    .sort((a, b) => a.orden - b.orden)[0];
  return {
    id_espacio: espacio.id_espacio,
    codigo: espacio.codigo,
    nombre: espacio.nombre,
    pabellon: espacio.pabellon,
    piso: espacio.piso,
    aforo: espacio.aforo,
    estado: espacio.estado,
    id_sede: espacio.id_sede,
    id_tipo_espacio: espacio.id_tipo_espacio,
    sede: tablas.sede.find((s) => s.id_sede === espacio.id_sede)?.nombre ?? "",
    tipo: tablas.tipo_espacio.find((t) => t.id_tipo_espacio === espacio.id_tipo_espacio)?.nombre ?? "",
    equipamiento,
    foto: foto?.url ?? null,
  };
}

const yaPaso = (fecha, hora, ahora) => momento(fecha, hora) <= ahora;

// ---------- Consultas ----------

// GET /catalogos  (sedes, tipos de espacio y equipamiento para los filtros)
export async function obtenerCatalogosBusqueda() {
  await simularRed(100);
  const tablas = leerTablas();
  return { sedes: tablas.sede, tiposEspacio: tablas.tipo_espacio, equipamientos: tablas.equipamiento };
}

/**
 * GET /disponibilidad/buscar?sede&tipos&aforoMin&equipamiento&fecha&desde&hasta&orden
 * filtros: { id_sede, tipos: [id], aforoMin, equipamiento: [id], fecha, desde, hasta, orden }
 * Devuelve los espacios reservables que cumplen los filtros, con su próximo bloque libre
 * en la franja elegida (null si no queda ninguno).
 */
export async function buscarEspacios(filtros) {
  await simularRed(500);
  const tablas = leerTablas();
  const ocupados = mapaOcupacion(tablas);
  const ahora = new Date();
  const fecha = filtros.fecha || hoy();
  const desde = filtros.desde || "00:00";
  const hasta = filtros.hasta || "23:59";

  const resultados = tablas.espacio
    .filter((e) => e.estado === "DISPONIBLE")
    .filter((e) => !filtros.id_sede || e.id_sede === Number(filtros.id_sede))
    .filter((e) => !filtros.tipos?.length || filtros.tipos.includes(e.id_tipo_espacio))
    .filter((e) => !filtros.aforoMin || e.aforo >= Number(filtros.aforoMin))
    .filter((e) => {
      if (!filtros.equipamiento?.length) return true;
      const propios = tablas.espacio_equipamiento.filter((r) => r.id_espacio === e.id_espacio).map((r) => r.id_equipamiento);
      return filtros.equipamiento.every((id) => propios.includes(id));
    })
    .map((e) => {
      const libres = bloquesDelDia(tablas, e.id_espacio, fecha).filter(
        (b) =>
          b.hora_inicio >= desde &&
          b.hora_fin <= hasta &&
          !yaPaso(fecha, b.hora_inicio, ahora) &&
          !ocupados.has(`${e.id_espacio}|${fecha}|${b.hora_inicio}`),
      );
      return { ...resumenEspacio(tablas, e), proximoLibre: libres[0]?.hora_inicio ?? null, bloquesLibres: libres.length };
    });

  const porProximidad = (a, b) => (a.proximoLibre ?? "99:99").localeCompare(b.proximoLibre ?? "99:99") || a.codigo.localeCompare(b.codigo);
  const orden = {
    proximidad: porProximidad,
    aforo: (a, b) => a.aforo - b.aforo || porProximidad(a, b),
    sede: (a, b) => a.sede.localeCompare(b.sede) || a.codigo.localeCompare(b.codigo),
  };
  return resultados.sort(orden[filtros.orden] ?? porProximidad);
}

/**
 * GET /espacios/:id/disponibilidad?semana=AAAA-MM-DD
 * lunes: fecha del lunes de la semana. idUsuario: para marcar "Mi reserva".
 * Devuelve la grilla semanal: días (columnas), horas (filas) y el estado de cada celda.
 */
export async function obtenerSemana(idEspacio, lunes, idUsuario) {
  await simularRed(300);
  const tablas = leerTablas();
  const espacio = tablas.espacio.find((e) => e.id_espacio === Number(idEspacio));
  if (!espacio || espacio.estado === "BAJA") throw errorNoEncontrado("El espacio no existe o ya no está en el catálogo.");

  const ocupados = mapaOcupacion(tablas);
  const ahora = new Date();
  const fechas = Array.from({ length: 7 }, (_, i) => sumarDias(lunes, i));
  const bloquesPorDia = Object.fromEntries(fechas.map((f) => [f, bloquesDelDia(tablas, espacio.id_espacio, f)]));
  // El domingo solo se muestra si el espacio atiende ese día.
  const dias = fechas.filter((f, i) => i < 6 || bloquesPorDia[f].length > 0);

  const horas = [...new Set(dias.flatMap((f) => bloquesPorDia[f].map((b) => b.hora_inicio)))].sort();
  const celdas = {};
  const resumen = { libres: 0, ocupados: 0, mias: 0 };

  for (const fecha of dias) {
    for (const hora of horas) {
      const bloque = bloquesPorDia[fecha].find((b) => b.hora_inicio === hora);
      const clave = `${fecha}|${hora}`;
      if (!bloque) {
        celdas[clave] = { estado: ESTADOS_CELDA.CERRADO };
        continue;
      }
      const duenio = ocupados.get(`${espacio.id_espacio}|${fecha}|${hora}`);
      let estado = ESTADOS_CELDA.LIBRE;
      if (duenio !== undefined) estado = duenio === idUsuario ? ESTADOS_CELDA.MIA : ESTADOS_CELDA.OCUPADO;
      else if (espacio.estado !== "DISPONIBLE" || yaPaso(fecha, hora, ahora)) estado = ESTADOS_CELDA.NO_DISPONIBLE;

      if (estado === ESTADOS_CELDA.LIBRE) resumen.libres += 1;
      if (estado === ESTADOS_CELDA.OCUPADO) resumen.ocupados += 1;
      if (estado === ESTADOS_CELDA.MIA) resumen.mias += 1;
      celdas[clave] = { estado, fecha, hora_inicio: bloque.hora_inicio, hora_fin: bloque.hora_fin };
    }
  }

  return { espacio: resumenEspacio(tablas, espacio), dias, horas, celdas, resumen };
}

// GET /espacios/:id/similares?semana=AAAA-MM-DD
// Espacios del mismo tipo con bloques libres esa semana (para los estados vacíos).
export async function espaciosSimilares(idEspacio, lunes) {
  await simularRed(150);
  const tablas = leerTablas();
  const base = tablas.espacio.find((e) => e.id_espacio === Number(idEspacio));
  if (!base) return [];
  const ocupados = mapaOcupacion(tablas);
  const ahora = new Date();
  const fechas = Array.from({ length: 7 }, (_, i) => sumarDias(lunes, i));

  return tablas.espacio
    .filter((e) => e.id_espacio !== base.id_espacio && e.estado === "DISPONIBLE" && e.id_tipo_espacio === base.id_tipo_espacio)
    .map((e) => {
      const libres = fechas.reduce(
        (total, f) =>
          total +
          bloquesDelDia(tablas, e.id_espacio, f).filter(
            (b) => !yaPaso(f, b.hora_inicio, ahora) && !ocupados.has(`${e.id_espacio}|${f}|${b.hora_inicio}`),
          ).length,
        0,
      );
      return { ...resumenEspacio(tablas, e), bloquesLibres: libres };
    })
    .filter((e) => e.bloquesLibres > 0)
    .sort((a, b) => b.bloquesLibres - a.bloquesLibres)
    .slice(0, 3);
}

// GET /espacios/:id/libres-hoy
// Cantidad de bloques que todavía se pueden reservar hoy (ficha pública de HU-2).
export async function bloquesLibresHoy(idEspacio) {
  await simularRed(150);
  const tablas = leerTablas();
  const espacio = tablas.espacio.find((e) => e.id_espacio === Number(idEspacio));
  if (!espacio || espacio.estado !== "DISPONIBLE") return 0;
  const ocupados = mapaOcupacion(tablas);
  const ahora = new Date();
  const fecha = hoy();
  return bloquesDelDia(tablas, espacio.id_espacio, fecha).filter(
    (b) => !yaPaso(fecha, b.hora_inicio, ahora) && !ocupados.has(`${espacio.id_espacio}|${fecha}|${b.hora_inicio}`),
  ).length;
}

// Utilidad para la vista: ¿la fecha está en el pasado?
export const esFechaPasada = (fecha) => aFecha(fecha) < aFecha(hoy());
