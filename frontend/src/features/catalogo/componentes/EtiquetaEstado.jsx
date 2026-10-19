import { ESTADOS } from "../constantes.js";

export default function EtiquetaEstado({ estado }) {
  return (
    <span className={`cat-etiqueta cat-etiqueta--${estado.toLowerCase()}`}>
      {ESTADOS[estado]?.etiqueta ?? estado}
    </span>
  );
}
