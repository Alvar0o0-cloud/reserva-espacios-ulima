import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Alert from '../../../components/ui/Alert.jsx';
import Button from '../../../components/ui/Button.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import { cancelarReserva, obtenerReserva } from '../servicios/reservasService.js';
import EtiquetaReserva from '../componentes/EtiquetaReserva.jsx';
import ModalCancelarReserva from '../componentes/ModalCancelarReserva.jsx';
import { descargarIcs } from '../utils/calendario.js';
import { formatoFecha, formatoFechaHora } from '../../../utils/fechas.js';
import { HORAS_MINIMAS_CANCELACION } from '../../../constantes/reglas.js';

// Trazabilidad: eventos derivados de los datos de la reserva (mockup 4.4).
function eventosDe(reserva, usuario) {
  const nombre = `${usuario.nombres.split(' ')[0]} ${usuario.apellidos.split(' ')[0]}`;
  const eventos = [{ titulo: 'Reserva creada', detalle: `${formatoFechaHora(reserva.fecha_creacion)} · ${nombre}` }];
  const n = reserva.invitados.length;
  if (n) eventos.push({ titulo: n === 1 ? 'Invitado registrado' : `${n} invitados registrados`, detalle: `${formatoFechaHora(reserva.fecha_creacion)} · Sistema` });
  if (reserva.estado === 'CANCELADA') {
    eventos.push({ titulo: 'Estado: cancelada', detalle: `${formatoFechaHora(reserva.fecha_cancelacion)} · ${reserva.motivo_cancelacion ?? ''}` });
  } else {
    eventos.push({ titulo: 'Estado: confirmada', detalle: `${formatoFechaHora(reserva.fecha_creacion)} · Sistema` });
    if (reserva.estado === 'FINALIZADA') eventos.push({ titulo: 'Bloque finalizado', detalle: `${formatoFecha(reserva.fecha)} a las ${reserva.hora_fin}` });
    else eventos.push({ titulo: 'Uso del espacio', detalle: `Pendiente · ${formatoFecha(reserva.fecha)} de ${reserva.hora_inicio} a ${reserva.hora_fin}`, pendiente: true });
  }
  return eventos;
}

export default function DetalleReserva() {
  const { codigo } = useParams();
  const { usuario } = useAuth();
  const [reserva, setReserva] = useState(null);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState(null);
  const [confirmando, setConfirmando] = useState(false);
  const [cancelando, setCancelando] = useState(false);

  useEffect(() => {
    obtenerReserva(usuario.id_usuario, codigo).then(setReserva).catch((err) => setError(err.message));
  }, [codigo, usuario.id_usuario]);

  async function cancelar(motivo) {
    setCancelando(true);
    try {
      setReserva(await cancelarReserva(usuario.id_usuario, codigo, motivo));
      setAviso({ tono: 'success', texto: 'Reserva cancelada. El bloque quedó libre.' });
    } catch (err) {
      setAviso({ tono: 'error', texto: err.message });
    } finally {
      setCancelando(false);
      setConfirmando(false);
    }
  }

  if (error) {
    return (
      <div className="mx-auto max-w-xl">
        <Alert tone="error" title="No encontramos la reserva.">{error}</Alert>
        <Link to="/mis-reservas" className="mt-4 inline-block text-sm font-semibold text-brand">← Volver a mis reservas</Link>
      </div>
    );
  }
  if (!reserva) return <p className="text-sm text-muted">Cargando reserva…</p>;

  const datos = [
    ['Espacio', reserva.espacio.nombre],
    ['Ubicación', `${reserva.espacio.pabellon}, piso ${reserva.espacio.piso}`],
    ['Fecha', formatoFecha(reserva.fecha)],
    ['Bloque', `${reserva.hora_inicio} – ${reserva.hora_fin}`],
  ];

  return (
    <div className="space-y-4">
      <nav className="text-xs text-muted" aria-label="Ruta de navegación">
        <Link to="/mis-reservas" className="hover:text-brand">Mis reservas</Link> / <span className="text-ink">{reserva.codigo}</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold">{reserva.codigo}</h1>
            <EtiquetaReserva estado={reserva.estado} />
          </div>
          <p className="mt-1 text-xs text-muted">Registrada el {formatoFechaHora(reserva.fecha_creacion)}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {reserva.estado === 'CONFIRMADA' && <Button variant="outline" onClick={() => descargarIcs(reserva)}>Agregar a mi calendario</Button>}
          {reserva.cancelable && <Button variant="danger-outline" onClick={() => setConfirmando(true)}>Cancelar reserva</Button>}
        </div>
      </div>

      {aviso && <Alert tone={aviso.tono}>{aviso.texto}</Alert>}

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-4">
          <section className="card p-5">
            <h2 className="titulo-seccion">Datos de la reserva</h2>
            <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {datos.map(([dt, dd]) => (
                <div key={dt}><dt className="label mb-1">{dt}</dt><dd className="text-sm font-medium">{dd}</dd></div>
              ))}
              <div className="sm:col-span-2"><dt className="label mb-1">Motivo</dt><dd className="text-sm font-medium">{reserva.motivo}</dd></div>
            </dl>
          </section>

          <section className="card p-5">
            <h2 className="titulo-seccion">Invitados · {reserva.invitados.length} de {Math.max(0, reserva.espacio.aforo - 1)}</h2>
            {reserva.invitados.length === 0 ? (
              <p className="mt-3 text-sm text-muted">No registraste invitados para esta reserva.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line">
                {reserva.invitados.map((i) => (
                  <li key={i.correo} className="flex flex-wrap justify-between gap-2 py-2.5 text-sm">
                    <span>{i.nombre}</span>
                    <span className="text-muted">{i.correo}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="card p-5">
          <h2 className="titulo-seccion">Trazabilidad</h2>
          <ol className="mt-4 space-y-4">
            {eventosDe(reserva, usuario).map((e) => (
              <li key={e.titulo} className="flex gap-3">
                <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${e.pendiente ? 'border-2 border-muted/50 bg-white' : 'bg-brand'}`} />
                <div>
                  <p className="text-sm font-semibold">{e.titulo}</p>
                  <p className="text-xs text-muted">{e.detalle}</p>
                </div>
              </li>
            ))}
          </ol>
          {reserva.estado === 'CONFIRMADA' && (
            <p className="mt-4 rounded-[4px] bg-page px-3 py-2.5 text-xs text-muted">
              {reserva.cancelable
                ? `Puedes cancelar hasta el ${formatoFechaHora(reserva.limite_cancelacion)}.`
                : `Ya pasó el plazo de cancelación (${HORAS_MINIMAS_CANCELACION} horas antes del inicio).`}
            </p>
          )}
        </aside>
      </div>

      <ModalCancelarReserva
        reserva={confirmando ? reserva : null}
        procesando={cancelando}
        onConfirmar={cancelar}
        onCancelar={() => setConfirmando(false)}
      />
    </div>
  );
}
