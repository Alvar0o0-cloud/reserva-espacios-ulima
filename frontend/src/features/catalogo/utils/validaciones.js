// Validaciones del catálogo. Son funciones puras (sin React ni almacenamiento),
// así se pueden reutilizar tal cual en el servidor de Express en la segunda entrega.
import {
  ESTADOS,
  LIMITE_CODIGO,
  LIMITE_DESCRIPCION,
  LIMITE_FOTOS,
  LIMITE_NOMBRE,
  LIMITE_NOMBRE_EQUIPAMIENTO,
  LIMITE_URL_FOTO,
  PABELLONES,
  TRANSICIONES,
} from "../constantes.js";
import { aMinutos } from "./horario.js";

const FORMATO_CODIGO = /^[A-Z]-\d{3}$/;

export const tieneErrores = (errores) => Object.keys(errores).length > 0;

const esEnteroEntre = (valor, min, max) => {
  if (valor === "" || valor === null || valor === undefined) return false;
  const n = Number(valor);
  return Number.isInteger(n) && n >= min && n <= max;
};

/**
 * datos: { codigo, nombre, id_sede, id_tipo_espacio, pabellon, piso, aforo, descripcion, fotos: [url] }
 * catalogos: { sedes, tiposEspacio } (filas de SEDE y TIPO_ESPACIO)
 */
export function validarDatosGenerales(datos, espaciosExistentes, catalogos, idActual = null) {
  const errores = {};
  const codigo = (datos.codigo ?? "").trim().toUpperCase();
  const idSede = Number(datos.id_sede);
  const pabellon = PABELLONES.find((p) => p.nombre === datos.pabellon);

  if (!codigo) {
    errores.codigo = "Ingresa el código del espacio.";
  } else if (codigo.length > LIMITE_CODIGO || !FORMATO_CODIGO.test(codigo)) {
    errores.codigo = "Usa el formato letra, guion y tres dígitos. Ejemplo: E-201.";
  } else if (pabellon && codigo[0] !== pabellon.prefijo) {
    errores.codigo = `En ${pabellon.nombre} el código empieza con ${pabellon.prefijo}-.`;
  } else if (
    // Regla 5 del diagrama: el código es único dentro de la sede.
    espaciosExistentes.some((e) => e.codigo === codigo && e.id_sede === idSede && e.id_espacio !== idActual)
  ) {
    errores.codigo = "Ya existe un espacio con este código en la sede.";
  }

  const nombre = (datos.nombre ?? "").trim();
  if (!nombre) errores.nombre = "Ingresa el nombre del espacio.";
  else if (nombre.length > LIMITE_NOMBRE) errores.nombre = `Máximo ${LIMITE_NOMBRE} caracteres.`;

  if (!catalogos.tiposEspacio.some((t) => t.id_tipo_espacio === Number(datos.id_tipo_espacio))) {
    errores.id_tipo_espacio = "Elige el tipo de espacio.";
  }
  if (!catalogos.sedes.some((s) => s.id_sede === idSede)) errores.id_sede = "Elige la sede.";
  if (!pabellon) errores.pabellon = "Elige el pabellón.";
  if (!esEnteroEntre(datos.piso, 1, 15)) errores.piso = "Elige un piso entre 1 y 15.";
  if (!esEnteroEntre(datos.aforo, 1, 500)) errores.aforo = "Ingresa un aforo entero entre 1 y 500.";

  if ((datos.descripcion ?? "").length > LIMITE_DESCRIPCION) {
    errores.descripcion = `Máximo ${LIMITE_DESCRIPCION} caracteres.`;
  }
  if ((datos.fotos ?? []).length > LIMITE_FOTOS) errores.fotos = `Máximo ${LIMITE_FOTOS} fotografías.`;
  return errores;
}

// Devuelve un mensaje de error o null si la dirección de la foto es válida.
export function validarUrlFoto(url, fotosActuales) {
  if (!url) return "Pega la dirección de la imagen.";
  if (url.length > LIMITE_URL_FOTO) return `La dirección admite hasta ${LIMITE_URL_FOTO} caracteres.`;
  if (fotosActuales.length >= LIMITE_FOTOS) return `La galería admite hasta ${LIMITE_FOTOS} fotografías.`;
  if (fotosActuales.includes(url)) return "Esta fotografía ya está en la galería.";
  try {
    const { protocol } = new URL(url);
    if (protocol !== "http:" && protocol !== "https:") throw new Error();
  } catch {
    return "La dirección debe empezar con http:// o https://.";
  }
  return null;
}

// filas: [{ nombre, cantidad }]. Devuelve { índiceDeFila: mensaje }.
export function validarEquipamiento(filas) {
  const errores = {};
  const vistos = new Set();
  filas.forEach((fila, i) => {
    const nombre = (fila.nombre ?? "").trim();
    const clave = nombre.toLowerCase();
    if (!nombre) errores[i] = "Escribe el nombre del ítem.";
    else if (nombre.length > LIMITE_NOMBRE_EQUIPAMIENTO) errores[i] = `Máximo ${LIMITE_NOMBRE_EQUIPAMIENTO} caracteres.`;
    else if (vistos.has(clave)) errores[i] = "Este ítem ya está en la lista.";
    else if (!esEnteroEntre(fila.cantidad, 1, 999)) errores[i] = "La cantidad debe ser un entero entre 1 y 999.";
    vistos.add(clave);
  });
  return errores;
}

// horario: filas de HORARIO_ATENCION. Devuelve { dia_semana: mensaje } y, si no hay días activos, { general }.
export function validarHorario(horario) {
  const errores = {};
  const activos = horario.filter((f) => f.activo);
  for (const fila of activos) {
    if (!fila.hora_apertura || !fila.hora_cierre) {
      errores[fila.dia_semana] = "Indica la hora de apertura y la de cierre.";
    } else if (aMinutos(fila.hora_cierre) <= aMinutos(fila.hora_apertura)) {
      errores[fila.dia_semana] = "El cierre debe ser posterior a la apertura.";
    } else if (aMinutos(fila.hora_cierre) - aMinutos(fila.hora_apertura) < Number(fila.duracion_bloque)) {
      errores[fila.dia_semana] = "El rango no alcanza para un bloque completo.";
    }
  }
  if (activos.length === 0) errores.general = "Abre al menos un día de la semana.";
  return errores;
}

// Devuelve un mensaje de error o null si la transición es válida.
export function validarCambioEstado(estadoActual, estadoNuevo) {
  if (!ESTADOS[estadoNuevo] || !TRANSICIONES[estadoActual]?.includes(estadoNuevo)) {
    return "Este cambio de estado no está permitido.";
  }
  return null;
}
