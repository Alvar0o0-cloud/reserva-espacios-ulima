import { useState } from 'react';
import Modal from '../../../components/ui/Modal.jsx';
import Button from '../../../components/ui/Button.jsx';
import Alert from '../../../components/ui/Alert.jsx';
import { HORAS_MINIMAS_CANCELACION, LIMITE_MOTIVO } from '../../../constantes/reglas.js';
import { formatoFecha, formatoFechaHora, momento } from '../../../utils/fechas.js';

// "faltan 14 horas" / "faltan 2 días" hasta el inicio del bloque.
function tiempoRestante(reserva) {
  const minutos = Math.max(0, Math.round((momento(reserva.fecha, reserva.hora_inicio) - new Date()) / 60000));
  if (minutos >= 48 * 60) return `${Math.floor(minutos / 1440)} días`;
  if (minutos >= 60) return `${Math.floor(minutos / 60)} horas`;
  return `${minutos} minutos`;
}

// Mockup 4.5 · Confirmación antes de cancelar (acción destructiva), con motivo opcional.
// Se monta solo cuando hay una reserva elegida, así el motivo empieza vacío cada vez.
function Contenido({ reserva, procesando, onConfirmar, onCancelar }) {
  const [motivo, setMotivo] = useState('');
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <h2 id="cancelar-titulo" className="text-xl font-bold">¿Cancelar la reserva {reserva.codigo}?</h2>
        <button type="button" onClick={onCancelar} disabled={procesando} className="text-xl leading-none text-muted hover:text-ink" aria-label="Cerrar">×</button>
      </div>

      <p className="mt-4 rounded-[4px] bg-page px-4 py-3 text-sm font-medium">
        {reserva.espacio.codigo} · {formatoFecha(reserva.fecha)} · {reserva.hora_inicio} – {reserva.hora_fin}
      </p>

      <Alert tone="warning" title="Ventana de cancelación:" className="mt-3">
        faltan {tiempoRestante(reserva)} para el inicio. Puedes cancelar hasta {HORAS_MINIMAS_CANCELACION} horas antes del bloque
        (hasta el {formatoFechaHora(reserva.limite_cancelacion)}). El bloque quedará libre para otros estudiantes.
      </Alert>

      <div className="mt-4">
        <label htmlFor="c-motivo" className="label">Motivo (opcional)</label>
        <input id="c-motivo" className="input" maxLength={LIMITE_MOTIVO} value={motivo} onChange={(e) => setMotivo(e.target.value)}
          placeholder="Ej. Se reprogramó la reunión del grupo" />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
        <Button variant="ghost" onClick={onCancelar} disabled={procesando}>Mantener la reserva</Button>
        <Button variant="danger" onClick={() => onConfirmar(motivo)} loading={procesando} loadingText="Cancelando…">Sí, cancelar</Button>
      </div>
    </>
  );
}

export default function ModalCancelarReserva({ reserva, procesando, onConfirmar, onCancelar }) {
  return (
    <Modal open={Boolean(reserva)} onClose={procesando ? undefined : onCancelar} labelledBy="cancelar-titulo" size="lg" align="left">
      {reserva && <Contenido key={reserva.codigo} reserva={reserva} procesando={procesando} onConfirmar={onConfirmar} onCancelar={onCancelar} />}
    </Modal>
  );
}
