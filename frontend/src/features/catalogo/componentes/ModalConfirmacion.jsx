import Modal from "./Modal.jsx";

export default function ModalConfirmacion({
  titulo,
  children,
  textoConfirmar,
  peligro = false,
  procesando = false,
  onConfirmar,
  onCancelar,
}) {
  return (
    <Modal
      titulo={titulo}
      onCerrar={onCancelar}
      pie={
        <>
          <button type="button" className="cat-boton cat-boton--secundario" onClick={onCancelar}>
            Cancelar
          </button>
          <button
            type="button"
            className={`cat-boton ${peligro ? "cat-boton--peligro" : "cat-boton--primario"}`}
            onClick={onConfirmar}
            disabled={procesando}
          >
            {procesando ? "Procesando…" : textoConfirmar}
          </button>
        </>
      }
    >
      {children}
    </Modal>
  );
}
