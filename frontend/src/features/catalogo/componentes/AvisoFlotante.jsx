import { useEspacios } from "../contexto/useEspacios.js";

// Muestra el resultado de cada operación de escritura (guardar, eliminar, cambiar estado).
export default function AvisoFlotante() {
  const { aviso, cerrarAviso } = useEspacios();
  if (!aviso) return null;
  return (
    <div className={`cat-aviso cat-aviso--${aviso.tipo}`} role="status" key={aviso.id}>
      <span aria-hidden="true">{aviso.tipo === "exito" ? "✓" : "!"}</span>
      <p>{aviso.texto}</p>
      <button type="button" className="cat-boton-icono" onClick={cerrarAviso} aria-label="Cerrar aviso">
        ✕
      </button>
    </div>
  );
}
