import { useEffect, useState } from "react";
import Modal from "./Modal.jsx";
import { ESTADOS, TRANSICIONES } from "../constantes.js";
import { validarCambioEstado } from "../utils/validaciones.js";
import { useEspacios } from "../contexto/useEspacios.js";
import { reservasVigentesDeEspacio } from "../../reservas/servicios/reservasService.js";
import { formatoFecha } from "../../../utils/fechas.js";

const NOMBRE_OPCION = { DISPONIBLE: "Disponible", MANTENIMIENTO: "Mantenimiento", BAJA: "De baja" };

// Vista 2.7 · Cambio de estado del espacio: opciones segmentadas, motivo obligatorio
// y aviso de las reservas vigentes que se cancelarán.
export default function ModalCambioEstado({ espacio, onCerrar }) {
  const { cambiarEstado, mostrarAviso } = useEspacios();
  const opciones = TRANSICIONES[espacio.estado];
  const [estadoNuevo, setEstadoNuevo] = useState(opciones[0]);
  const [motivo, setMotivo] = useState("");
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [vigentes, setVigentes] = useState([]);

  useEffect(() => {
    let activo = true;
    reservasVigentesDeEspacio(espacio.id_espacio).then((lista) => activo && setVigentes(lista));
    return () => {
      activo = false;
    };
  }, [espacio.id_espacio]);

  const saleDeServicio = estadoNuevo !== "DISPONIBLE";
  const afectaReservas = saleDeServicio && vigentes.length > 0;

  async function confirmar() {
    const mensaje = validarCambioEstado(espacio.estado, estadoNuevo);
    if (mensaje) return setErrores({ general: mensaje });
    if (saleDeServicio && motivo.trim().length < 5) {
      return setErrores({ motivo: "Explica el motivo del cambio (mínimo 5 caracteres)." });
    }
    setGuardando(true);
    try {
      const { canceladas } = await cambiarEstado(espacio.id_espacio, estadoNuevo, motivo);
      const extra = canceladas > 0 ? ` Se cancelaron ${canceladas} reservas vigentes.` : "";
      mostrarAviso("exito", `${espacio.codigo} ahora está en estado «${ESTADOS[estadoNuevo].etiqueta}».${extra}`);
      onCerrar();
    } catch (e) {
      setErrores(e.errores && Object.keys(e.errores).length ? e.errores : { general: e.message });
      setGuardando(false);
    }
  }

  return (
    <Modal
      titulo={`Cambiar estado de ${espacio.codigo}`}
      onCerrar={onCerrar}
      pie={
        <>
          <button type="button" className="cat-boton cat-boton--texto" onClick={onCerrar}>
            Cancelar
          </button>
          <button
            type="button"
            className={`cat-boton ${afectaReservas || estadoNuevo === "BAJA" ? "cat-boton--peligro" : "cat-boton--primario"}`}
            onClick={confirmar}
            disabled={guardando}
          >
            {guardando ? "Guardando…" : afectaReservas ? "Cambiar estado y cancelar reservas" : ESTADOS[estadoNuevo].accion}
          </button>
        </>
      }
    >
      <fieldset className="cat-opciones-estado">
        <legend>Nuevo estado</legend>
        <div className="cat-segmentado">
          {opciones.map((opcion) => (
            <button
              key={opcion}
              type="button"
              aria-pressed={estadoNuevo === opcion}
              onClick={() => {
                setEstadoNuevo(opcion);
                setErrores({});
              }}
            >
              {NOMBRE_OPCION[opcion]}
            </button>
          ))}
        </div>
        <p className="cat-campo__ayuda">{ESTADOS[estadoNuevo].descripcion}</p>
      </fieldset>

      {saleDeServicio && (
        <div className={`cat-campo ${errores.motivo ? "cat-campo--error" : ""}`}>
          <label htmlFor="cat-motivo-estado">Motivo (obligatorio)</label>
          <textarea
            id="cat-motivo-estado"
            rows={3}
            maxLength={200}
            value={motivo}
            onChange={(e) => {
              setMotivo(e.target.value);
              setErrores({});
            }}
            aria-invalid={Boolean(errores.motivo)}
            placeholder="Ej. Cambio de computadoras y recableado eléctrico del laboratorio."
          />
          {errores.motivo ? (
            <p className="cat-campo__error" role="alert">{errores.motivo}</p>
          ) : (
            <p className="cat-campo__ayuda">El motivo se mostrará a los estudiantes afectados.</p>
          )}
        </div>
      )}

      {afectaReservas && (
        <div className="cat-alerta cat-alerta--advertencia" role="note">
          <strong>Atención:</strong> se cancelarán {vigentes.length}{" "}
          {vigentes.length === 1 ? "reserva vigente" : "reservas vigentes"} entre el {formatoFecha(vigentes[0].fecha)} y el{" "}
          {formatoFecha(vigentes[vigentes.length - 1].fecha)}. Los estudiantes verán el motivo en su reserva.
        </div>
      )}

      {errores.general && (
        <p className="cat-campo__error" role="alert">
          {errores.general}
        </p>
      )}
    </Modal>
  );
}
