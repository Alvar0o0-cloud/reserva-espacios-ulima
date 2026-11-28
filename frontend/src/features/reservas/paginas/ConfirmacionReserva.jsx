import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Alert from '../../../components/ui/Alert.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import { obtenerReserva } from '../servicios/reservasService.js';
import EtiquetaReserva from '../componentes/EtiquetaReserva.jsx';
import { formatoFecha } from '../../../utils/fechas.js';
import { claseBoton } from '../../../components/ui/estilosBoton.js';

export default function ConfirmacionReserva() {
  const { codigo } = useParams();
  const { usuario } = useAuth();
  const [reserva, setReserva] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    obtenerReserva(usuario.id_usuario, codigo).then(setReserva).catch((err) => setError(err.message));
  }, [codigo, usuario.id_usuario]);

  if (error) return <Alert tone="error" title="No encontramos la reserva">{error}</Alert>;
  if (!reserva) return <p className="text-sm text-muted">Cargando reserva…</p>;

  const filas = [
    ['Espacio', reserva.espacio.nombre],
    ['Fecha', formatoFecha(reserva.fecha)],
    ['Bloque', `${reserva.hora_inicio} – ${reserva.hora_fin}`],
    ['Asistentes', `${reserva.numero_asistentes}${reserva.invitados.length ? ` (${reserva.invitados.length} ${reserva.invitados.length === 1 ? 'invitado' : 'invitados'})` : ''}`],
  ];

  return (
    <div className="mx-auto w-full max-w-2xl space-y-4">
      <Alert tone="success">Reserva registrada correctamente.</Alert>

      <section className="card p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-light text-3xl font-bold text-brand" aria-hidden="true">✓</div>
          <h1 className="mt-5 text-2xl font-bold">Tu bloque quedó reservado</h1>
          <div className="mt-5 rounded-[4px] bg-brand-light px-8 py-3">
            <p className="text-xs font-semibold text-brand-dark">CÓDIGO DE RESERVA</p>
            <p className="mt-1 text-3xl font-bold text-brand-dark">{reserva.codigo}</p>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-line border-t border-line text-sm">
          {filas.map(([dt, dd]) => (
            <div key={dt} className="flex justify-between gap-4 py-3"><dt className="text-muted">{dt}</dt><dd className="text-right font-semibold">{dd}</dd></div>
          ))}
          <div className="flex justify-between gap-4 py-3"><dt className="text-muted">Estado</dt><dd><EtiquetaReserva estado={reserva.estado} /></dd></div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link to={`/mis-reservas/${reserva.codigo}`} className={claseBoton('primary', 'flex-1')}>Ver detalle</Link>
          <Link to="/mis-reservas" className={claseBoton('outline', 'flex-1')}>Ir a mis reservas</Link>
        </div>
      </section>
    </div>
  );
}
