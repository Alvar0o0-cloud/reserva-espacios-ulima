// Utilidades de fechas compartidas. Las fechas viajan como texto "AAAA-MM-DD"
// y las horas como "HH:MM", igual que en el contrato de datos.

const DIAS_CORTOS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const DIAS_LARGOS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const CLAVES_DIA = ["DOMINGO", "LUNES", "MARTES", "MIERCOLES", "JUEVES", "VIERNES", "SABADO"];

const dosDigitos = (n) => String(n).padStart(2, "0");

// "AAAA-MM-DD" -> Date local a mediodía (evita saltos por zona horaria).
export function aFecha(texto) {
  const [a, m, d] = texto.split("-").map(Number);
  return new Date(a, m - 1, d, 12);
}

export const aTextoFecha = (fecha) =>
  `${fecha.getFullYear()}-${dosDigitos(fecha.getMonth() + 1)}-${dosDigitos(fecha.getDate())}`;

export const hoy = () => aTextoFecha(new Date());

export function sumarDias(texto, dias) {
  const f = aFecha(texto);
  f.setDate(f.getDate() + dias);
  return aTextoFecha(f);
}

// Lunes de la semana a la que pertenece la fecha.
export function lunesDe(texto) {
  const f = aFecha(texto);
  const desdeLunes = (f.getDay() + 6) % 7;
  f.setDate(f.getDate() - desdeLunes);
  return aTextoFecha(f);
}

export const claveDia = (texto) => CLAVES_DIA[aFecha(texto).getDay()];

// "2026-11-27" -> "27/11/2026"
export const formatoFecha = (texto) => texto.split("-").reverse().join("/");

// "2026-11-27" -> "27/11"
export const formatoCorto = (texto) => texto.split("-").reverse().slice(0, 2).join("/");

// "2026-11-27" -> "Vie 27/11"
export const formatoDiaCorto = (texto) => `${DIAS_CORTOS[aFecha(texto).getDay()]} ${formatoCorto(texto)}`;

// "2026-11-27" -> "Viernes 27/11/2026"
export const formatoDiaLargo = (texto) => `${DIAS_LARGOS[aFecha(texto).getDay()]} ${formatoFecha(texto)}`;

// "07:30" -> 450
export function aMinutos(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

// 450 -> "07:30"
export const aHora = (minutos) => `${dosDigitos(Math.floor(minutos / 60))}:${dosDigitos(minutos % 60)}`;

// Momento exacto (Date) de una fecha y hora locales.
export function momento(fecha, hora) {
  const [a, m, d] = fecha.split("-").map(Number);
  const [h, min] = hora.split(":").map(Number);
  return new Date(a, m - 1, d, h, min);
}

// ISO -> "27/11/2026 a las 20:14"
export function formatoFechaHora(iso) {
  const f = new Date(iso);
  return `${formatoFecha(aTextoFecha(f))} a las ${dosDigitos(f.getHours())}:${dosDigitos(f.getMinutes())}`;
}
