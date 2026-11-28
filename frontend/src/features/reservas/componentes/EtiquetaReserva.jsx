import { ESTADOS_RESERVA } from '../../../constantes/reglas.js';

export default function EtiquetaReserva({ estado }) {
  const info = ESTADOS_RESERVA[estado] ?? { etiqueta: estado, clases: 'bg-slate-100 text-muted' };
  return <span className={`rounded-[3px] px-2 py-0.5 text-[11px] font-semibold ${info.clases}`}>{info.etiqueta}</span>;
}
