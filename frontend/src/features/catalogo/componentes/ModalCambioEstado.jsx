import { useState } from "react";
import Modal from "./Modal.jsx";
import EtiquetaEstado from "./EtiquetaEstado.jsx";
import { ESTADOS, TRANSICIONES } from "../constantes.js";
import { validarCambioEstado } from "../utils/validaciones.js";
import { useEspacios } from "../contexto/useEspacios.js";

// Vista 2.7 · Cambio de estado del espacio con sus transiciones permitidas.
export default function ModalCambioEstado({ espacio, reservasVigentes = 0, onCerrar }) {
  const { cambiarEstado, mostrarAviso } = useEspacios();
  const opciones = TRANSICIONES[espacio.estado];
  const [estadoNuevo, setEstadoNuevo] = useState(opciones[0]);
  const [error, setError] = useState(null);
  const [guardando, setGuardando] = useState(false);

  const afectaReservas = estadoNuevo !== "DISPONIBLE" && reservasVigentes > 0;

  async function confirmar() {
    const mensaje = validarCambioEstado(espacio.estado, estadoNuevo);
    if (mensaje) {
      setError(mensaje);
      return;
    }
    setGuardando(true);
    try {
      await cambiarEstado(espacio.id_espacio, estadoNuevo);
      mostrarAviso("exito", `${espacio.codigo} ahora está en estado «${ESTADOS[estadoNuevo].etiqueta}».`);
      onCerrar();
    } catch (e) {
      setError(e.message);
      setGuardando(false);
    }
  }

  return (
    <Modal
      titulo={`Cambiar estado de ${espacio.codigo}`}
      onCerrar={onCerrar}
      pie={
        <>
          <button type="button" className="cat-boton cat-boton--secundario" onClick={onCerrar}>
            Cancelar
          </button>
          <button
            type="button"
            className={`cat-boton ${estadoNuevo === "BAJA" ? "cat-boton--peligro" : "cat-boton--primario"}`}
            onClick={confirmar}
            disabled={guardando}
          >
            {guardando ? "Guardando…" : ESTADOS[estadoNuevo].accion}
          </button>
        </>
      }
    >
      <p className="cat-modal__actual">
        Estado actual: <EtiquetaEstado estado={espacio.estado} />
      </p>

      <fieldset className="cat-opciones-estado">
        <legend>Nuevo estado</legend>
        {opciones.map((opcion) => (
          <label key={opcion} className={`cat-opcion ${estadoNuevo === opcion ? "cat-opcion--activa" : ""}`}>
            <input
              type="radio"
              name="estado-nuevo"
              value={opcion}
              checked={estadoNuevo === opcion}
              onChange={() => {
                setEstadoNuevo(opcion);
                setError(null);
              }}
            />
            <span>
              <strong>{ESTADOS[opcion].etiqueta}</strong>
              <small>{ESTADOS[opcion].descripcion}</small>
            </span>
          </label>
        ))}
      </fieldset>

      {afectaReservas && (
        <div className="cat-alerta cat-alerta--advertencia" role="note">
          Este espacio tiene {reservasVigentes} {reservasVigentes === 1 ? "reserva vigente" : "reservas vigentes"}.
          Coordina su cancelación desde la operación diaria antes del cambio.
        </div>
      )}

      {error && (
        <p className="cat-campo__error" role="alert">
          {error}
        </p>
      )}
    </Modal>
  );
}
