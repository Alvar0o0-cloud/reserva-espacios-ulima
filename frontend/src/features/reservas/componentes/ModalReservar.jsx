import { useEffect, useState } from 'react';
import Modal from '../../../components/ui/Modal.jsx';
import Button from '../../../components/ui/Button.jsx';
import Alert from '../../../components/ui/Alert.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import { buscarPersonaPorCorreo, crearReserva, evaluarBloque } from '../servicios/reservasService.js';
import { LIMITE_MOTIVO, esCorreoUlima } from '../../../constantes/reglas.js';
import { formatoCorto, formatoDiaLargo, formatoFecha } from '../../../utils/fechas.js';

// Caja verde con el espacio y el bloque (se repite en los tres estados del modal).
function ResumenBloque({ espacio, bloque, compacto = false }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] bg-brand-light px-4 py-3">
      <div>
        <p className="font-display text-base font-bold">{espacio.nombre}</p>
        {!compacto && <p className="text-xs text-brand-dark">Aforo {espacio.aforo} · {espacio.pabellon}</p>}
      </div>
      <div className="text-right">
        <p className="font-display text-base font-bold">{bloque.hora_inicio} – {bloque.hora_fin}</p>
        {!compacto && <p className="text-xs text-brand-dark">{formatoDiaLargo(bloque.fecha)}</p>}
      </div>
    </div>
  );
}

function CajaTope({ restantes, tope, agotado }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[4px] border border-line bg-page px-4 py-3 text-sm">
      <span>Tope semanal restante</span>
      <strong className={agotado ? 'text-danger' : 'text-brand'}>{restantes} de {tope} horas</strong>
    </div>
  );
}

// HU-4 · Formulario de reserva sobre un bloque libre. Lo abre el calendario de HU-3.
// Al abrirse revisa el tope semanal y los cruces (mockup 4.5) antes de pedir datos.
export default function ModalReservar({ espacio, bloque, onCerrar, onCreada }) {
  const { usuario } = useAuth();
  const [evaluacion, setEvaluacion] = useState(null);
  const [conflicto, setConflicto] = useState(null); // { tipo, mensaje } devuelto por el servidor al guardar
  const [motivo, setMotivo] = useState('');
  const [asistentes, setAsistentes] = useState('1');
  const [invitados, setInvitados] = useState([]);
  const [correoNuevo, setCorreoNuevo] = useState('');
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    let activo = true;
    evaluarBloque(usuario.id_usuario, { id_espacio: espacio.id_espacio, ...bloque }).then((r) => activo && setEvaluacion(r));
    return () => {
      activo = false;
    };
  }, [usuario.id_usuario, espacio.id_espacio, bloque]);

  const maxInvitados = Math.max(0, Number(asistentes || 0) - 1);
  const modo = conflicto?.tipo ?? (evaluacion?.superaTope ? 'TOPE' : evaluacion?.choque ? 'SOLAPAMIENTO' : 'NORMAL');
  const titulos = { NORMAL: 'Reservar bloque', TOPE: 'Reservar bloque · tope excedido', SOLAPAMIENTO: 'Reservar bloque · solapamiento', OCUPADO: 'Reservar bloque · no disponible' };

  async function agregarInvitado() {
    const correo = correoNuevo.trim().toLowerCase();
    if (!correo) return;
    const error = (texto) => setErrores((e) => ({ ...e, invitados: texto }));
    if (!esCorreoUlima(correo)) return error('Usa un correo @ulima.edu.pe.');
    if (correo === usuario.correo || invitados.some((i) => i.correo === correo)) return error('Ese correo ya está en la reserva.');
    if (invitados.length >= maxInvitados) return error('Aumenta los asistentes para agregar más invitados (tú cuentas como uno).');
    // Se limpia antes de buscar el nombre, para poder seguir escribiendo el siguiente correo.
    setCorreoNuevo('');
    error(undefined);
    const persona = await buscarPersonaPorCorreo(correo);
    setInvitados((lista) => (lista.some((i) => i.correo === persona.correo) ? lista : [...lista, persona]));
  }

  function validar() {
    const nuevos = {};
    if (!motivo.trim()) nuevos.motivo = 'Indica el motivo de la reserva.';
    else if (motivo.trim().length > LIMITE_MOTIVO) nuevos.motivo = `Máximo ${LIMITE_MOTIVO} caracteres.`;
    const n = Number(asistentes);
    if (!Number.isInteger(n) || n < 1) nuevos.numero_asistentes = 'Al menos 1.';
    else if (n > espacio.aforo) nuevos.numero_asistentes = `Máximo ${espacio.aforo}.`;
    if (invitados.length > maxInvitados) nuevos.invitados = 'Hay más invitados que asistentes declarados (tú cuentas como uno).';
    return nuevos;
  }

  async function onSubmit(e) {
    e.preventDefault();
    const nuevos = validar();
    setErrores(nuevos);
    setErrorGeneral('');
    if (Object.keys(nuevos).length) return;
    setGuardando(true);
    try {
      const reserva = await crearReserva(usuario.id_usuario, {
        id_espacio: espacio.id_espacio,
        fecha: bloque.fecha,
        hora_inicio: bloque.hora_inicio,
        motivo,
        numero_asistentes: Number(asistentes),
        invitados,
      });
      onCreada(reserva);
    } catch (err) {
      setGuardando(false);
      if (err.errores?.tipo) return setConflicto({ tipo: err.errores.tipo, mensaje: err.message });
      setErrores(err.errores ?? {});
      setErrorGeneral(err.message);
    }
  }

  const botonesConflicto = (
    <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
      <Button variant="ghost" onClick={onCerrar}>Elegir otro bloque</Button>
      <Button disabled>Confirmar reserva</Button>
    </div>
  );

  return (
    <Modal open onClose={guardando ? undefined : onCerrar} labelledBy="reservar-titulo" size="lg" align="left">
      <div className="flex items-start justify-between gap-4">
        <h2 id="reservar-titulo" className="text-xl font-bold">{titulos[modo]}</h2>
        <button type="button" onClick={onCerrar} disabled={guardando} className="text-xl leading-none text-muted hover:text-ink" aria-label="Cerrar">×</button>
      </div>

      {!evaluacion && <p className="mt-4 text-sm text-muted">Revisando tu tope semanal…</p>}

      {evaluacion && modo === 'TOPE' && (
        <div className="mt-4 space-y-3">
          <Alert tone="error" title="Tope de horas excedido.">
            Ya tienes {evaluacion.tope.horasUsadas} de {evaluacion.tope.tope} horas reservadas del {formatoCorto(evaluacion.tope.lunes)} al{' '}
            {formatoCorto(evaluacion.tope.domingo)}. Cancela una reserva o elige la próxima semana.
          </Alert>
          <ResumenBloque espacio={espacio} bloque={bloque} compacto />
          <CajaTope restantes={evaluacion.tope.horasRestantes} tope={evaluacion.tope.tope} agotado />
          {botonesConflicto}
        </div>
      )}

      {evaluacion && modo === 'SOLAPAMIENTO' && (
        <div className="mt-4 space-y-3">
          <Alert tone="warning" title="Solapamiento detectado.">
            {evaluacion.choque
              ? `Ya tienes una reserva el ${formatoFecha(evaluacion.choque.fecha)} de ${evaluacion.choque.hora_inicio} a ${evaluacion.choque.hora_fin} en ${evaluacion.choque.espacio} (${evaluacion.choque.codigo}).`
              : conflicto?.mensaje}
          </Alert>
          <ResumenBloque espacio={espacio} bloque={bloque} compacto />
          {botonesConflicto}
        </div>
      )}

      {evaluacion && modo === 'OCUPADO' && (
        <div className="mt-4 space-y-3">
          <Alert tone="error" title="Bloque no disponible.">{conflicto.mensaje}</Alert>
          <ResumenBloque espacio={espacio} bloque={bloque} compacto />
          {botonesConflicto}
        </div>
      )}

      {evaluacion && modo === 'NORMAL' && (
        <form onSubmit={onSubmit} noValidate className="mt-4">
          <ResumenBloque espacio={espacio} bloque={bloque} />

          {errorGeneral && <Alert tone="error" className="mt-4">{errorGeneral}</Alert>}

          <div className="mt-4">
            <label htmlFor="r-motivo" className="label">Motivo de la reserva</label>
            <input id="r-motivo" className={`input ${errores.motivo ? 'input-error' : ''}`} value={motivo} maxLength={LIMITE_MOTIVO}
              onChange={(e) => setMotivo(e.target.value)} placeholder="Ej. Avance del proyecto final" aria-invalid={!!errores.motivo} />
            {errores.motivo && <p role="alert" className="mt-1 text-xs text-danger">{errores.motivo}</p>}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-[110px_minmax(0,1fr)]">
            <div>
              <label htmlFor="r-asistentes" className="label">Asistentes</label>
              <input id="r-asistentes" type="number" min="1" max={espacio.aforo} className={`input ${errores.numero_asistentes ? 'input-error' : ''}`}
                value={asistentes} onChange={(e) => setAsistentes(e.target.value)} aria-invalid={!!errores.numero_asistentes} />
              {errores.numero_asistentes && <p role="alert" className="mt-1 text-xs text-danger">{errores.numero_asistentes}</p>}
            </div>
            <div>
              <label htmlFor="r-invitado" className="label">Invitados ({invitados.length} de {maxInvitados})</label>
              <div className={`flex min-h-[40px] flex-wrap items-center gap-1.5 rounded-[4px] border bg-white px-2 py-1.5 ${errores.invitados ? 'border-danger' : 'border-line focus-within:border-brand'}`}>
                {invitados.map((inv) => (
                  <span key={inv.correo} title={inv.correo} className="inline-flex items-center gap-1 rounded-[3px] bg-brand-light px-2 py-0.5 text-xs font-semibold text-brand-dark">
                    {inv.nombre}
                    <button type="button" onClick={() => setInvitados((l) => l.filter((x) => x.correo !== inv.correo))} aria-label={`Quitar a ${inv.nombre}`} className="hover:text-danger">×</button>
                  </span>
                ))}
                <input
                  id="r-invitado"
                  type="email"
                  value={correoNuevo}
                  onChange={(e) => setCorreoNuevo(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ',') {
                      e.preventDefault();
                      agregarInvitado();
                    }
                  }}
                  onBlur={() => correoNuevo && agregarInvitado()}
                  placeholder={invitados.length ? '' : 'correo@ulima.edu.pe y Enter'}
                  className="min-w-[150px] flex-1 border-0 bg-transparent py-1 text-sm outline-none"
                />
              </div>
              {errores.invitados && <p role="alert" className="mt-1 text-xs text-danger">{errores.invitados}</p>}
            </div>
          </div>

          <div className="mt-4">
            <CajaTope restantes={evaluacion.tope.horasRestantes} tope={evaluacion.tope.tope} />
          </div>

          <div className="mt-5 flex flex-wrap justify-end gap-3 border-t border-line pt-4">
            <Button type="button" variant="ghost" onClick={onCerrar} disabled={guardando}>Cancelar</Button>
            <Button type="submit" loading={guardando} loadingText="Reservando…">Confirmar reserva</Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
