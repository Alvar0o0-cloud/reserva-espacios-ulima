// Valores admitidos del catálogo (HU-2), según el diagrama entidad-relación del grupo.
// Sedes, tipos de espacio y equipamientos NO están aquí: vienen de sus tablas en la semilla.

// El pabellón es un texto dentro de ESPACIO. El código del espacio empieza con su letra.
export const PABELLONES = [
  { nombre: "Pabellón A", prefijo: "A" },
  { nombre: "Biblioteca", prefijo: "B" },
  { nombre: "Pabellón E", prefijo: "E" },
  { nombre: "Edificio de Ingeniería", prefijo: "H" },
  { nombre: "Pabellón N", prefijo: "N" },
  { nombre: "Pabellón Q", prefijo: "Q" },
];

// ESPACIO.estado
export const ESTADOS = {
  DISPONIBLE: {
    etiqueta: "Disponible",
    accion: "Marcar como disponible",
    descripcion: "Se puede reservar con normalidad.",
  },
  MANTENIMIENTO: {
    etiqueta: "Mantenimiento",
    accion: "Pasar a mantenimiento",
    descripcion: "No admite reservas nuevas mientras dure el trabajo.",
  },
  BAJA: {
    etiqueta: "De baja",
    accion: "Dar de baja",
    descripcion: "Sale del catálogo público y no admite reservas.",
  },
};

// Transiciones permitidas: estado actual -> estados a los que puede pasar.
export const TRANSICIONES = {
  DISPONIBLE: ["MANTENIMIENTO", "BAJA"],
  MANTENIMIENTO: ["DISPONIBLE", "BAJA"],
  BAJA: ["DISPONIBLE"],
};

// RESERVA.estado que cuentan como "vigentes" en el listado.
export const ESTADOS_RESERVA_VIGENTE = ["CONFIRMADA", "EN_CURSO"];

// HORARIO_ATENCION.dia_semana
export const DIAS_SEMANA = [
  { clave: "LUNES", etiqueta: "Lunes" },
  { clave: "MARTES", etiqueta: "Martes" },
  { clave: "MIERCOLES", etiqueta: "Miércoles" },
  { clave: "JUEVES", etiqueta: "Jueves" },
  { clave: "VIERNES", etiqueta: "Viernes" },
  { clave: "SABADO", etiqueta: "Sábado" },
  { clave: "DOMINGO", etiqueta: "Domingo" },
];

export const DURACIONES_BLOQUE = [30, 45, 60, 90, 120];

// Límites tomados de los tamaños de columna del diagrama.
export const LIMITE_CODIGO = 20;
export const LIMITE_NOMBRE = 150;
export const LIMITE_DESCRIPCION = 300;
export const LIMITE_URL_FOTO = 255;
export const LIMITE_NOMBRE_EQUIPAMIENTO = 80;
export const LIMITE_FOTOS = 6;

export const REGLAS_USO = [
  "Presenta tu carné al ingresar.",
  "Tolerancia de 15 minutos.",
  "No se permiten alimentos ni bebidas.",
  "Reporta cualquier equipo con fallas.",
];
