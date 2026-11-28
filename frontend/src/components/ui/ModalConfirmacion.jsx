import Modal from "./Modal.jsx";
import Button from "./Button.jsx";

// Diálogo de confirmación común para toda acción destructiva.
export default function ModalConfirmacion({
  open,
  titulo,
  children,
  textoConfirmar = "Confirmar",
  textoCancelar = "Volver",
  peligro = false,
  procesando = false,
  onConfirmar,
  onCancelar,
}) {
  return (
    <Modal open={open} onClose={procesando ? undefined : onCancelar} labelledBy="confirmacion-titulo" align="left">
      <h2 id="confirmacion-titulo" className="text-xl font-bold">
        {titulo}
      </h2>
      <div className="mt-3 text-sm leading-relaxed text-muted">{children}</div>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancelar} disabled={procesando}>
          {textoCancelar}
        </Button>
        <Button
          type="button"
          variant={peligro ? "danger" : "primary"}
          onClick={onConfirmar}
          loading={procesando}
          loadingText="Procesando…"
        >
          {textoConfirmar}
        </Button>
      </div>
    </Modal>
  );
}
