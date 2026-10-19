import { DIAS_SEMANA } from "../constantes.js";

// "07:30" -> 450
export function aMinutos(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

// 450 -> "07:30"
export function aHora(minutos) {
  const h = String(Math.floor(minutos / 60)).padStart(2, "0");
  const m = String(minutos % 60).padStart(2, "0");
  return `${h}:${m}`;
}

export const etiquetaDia = (clave) => DIAS_SEMANA.find((d) => d.clave === clave)?.etiqueta ?? clave;

// Devuelve solo los bloques completos que caben entre la apertura y el cierre.
export function generarBloques(horaApertura, horaCierre, duracionBloque) {
  if (!horaApertura || !horaCierre || !duracionBloque) return [];
  const inicio = aMinutos(horaApertura);
  const fin = aMinutos(horaCierre);
  const paso = Number(duracionBloque);
  const bloques = [];
  for (let t = inicio; t + paso <= fin; t += paso) {
    bloques.push({ hora_inicio: aHora(t), hora_fin: aHora(t + paso) });
  }
  return bloques;
}

const bloquesDeFila = (fila) =>
  fila.activo ? generarBloques(fila.hora_apertura, fila.hora_cierre, fila.duracion_bloque) : [];

// horario: filas de HORARIO_ATENCION de un espacio.
export const contarBloquesSemana = (horario) => horario.reduce((total, fila) => total + bloquesDeFila(fila).length, 0);

// Agrupa días seguidos con el mismo horario: [{ dias: "Lunes a jueves", texto: "07:00 – 22:00" }, …]
export function resumirHorario(horario) {
  const grupos = [];
  for (const { clave, etiqueta } of DIAS_SEMANA) {
    const fila = horario.find((f) => f.dia_semana === clave);
    const texto = fila?.activo ? `${fila.hora_apertura} – ${fila.hora_cierre}` : "Cerrado";
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.texto === texto) {
      ultimo.hasta = etiqueta;
      ultimo.cantidad += 1;
    } else {
      grupos.push({ desde: etiqueta, hasta: null, cantidad: 1, texto });
    }
  }
  return grupos.map((g) => {
    let dias = g.desde;
    if (g.cantidad === 2) dias = `${g.desde} y ${g.hasta.toLowerCase()}`;
    if (g.cantidad > 2) dias = `${g.desde} a ${g.hasta.toLowerCase()}`;
    return { dias, texto: g.texto };
  });
}

// Duración más usada en la semana (para la ficha pública).
export function duracionHabitual(horario) {
  const conteo = {};
  for (const fila of horario) {
    if (fila.activo) conteo[fila.duracion_bloque] = (conteo[fila.duracion_bloque] ?? 0) + 1;
  }
  const [masUsada] = Object.entries(conteo).sort((a, b) => b[1] - a[1]);
  return masUsada ? Number(masUsada[0]) : null;
}
