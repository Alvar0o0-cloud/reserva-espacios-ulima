import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../../../components/ui/Alert.jsx';
import EstadoVacio from '../../../components/ui/EstadoVacio.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import { cancelarReserva, listarMisReservas, resumenSemanal } from '../servicios/reservasService.js';
import EtiquetaReserva from '../componentes/EtiquetaReserva.jsx';
import ModalCancelarReserva from '../componentes/ModalCancelarReserva.jsx';
import { formatoCorto, formatoFecha } from '../../../utils/fechas.js';
import { claseBoton } from '../../../components/ui/estilosBoton.js';

function TarjetaReserva({ reserva, onCancelar }) {
  return (
    <article className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display font-bold">{reserva.espacio.nombre}</h3>
        <EtiquetaReserva estado={reserva.estado} />
      </div>
      <p className="mt-2 text-xs text-muted">
        {formatoFecha(reserva.fecha)} · {reserva.hora_inicio} – {reserva.hora_fin} · {reserva.espacio.pabellon}
      </p>
      <p className="mt-1 text-xs text-muted">
        {reserva.codigo} · {reserva.estado === 'CANCELADA' ? (reserva.motivo_cancelacion ?? 'cancelada') : `${reserva.numero_asistentes} asistentes`}
      </p>
      <div className="mt-3 flex gap-4 border-t border-line pt-3 text-xs">
        <Link to={`/mis-reservas/${reserva.codigo}`} className="font-semibold text-brand hover:underline">Ver detalle</Link>
        {reserva.cancelable && (
          <button type="button" onClick={() => onCancelar(reserva)} className="font-semibold text-danger hover:underline">Cancelar</button>
        )}
      </div>
    </article>
  );
}

export default function MisReservas() {
  const { usuario } = useAuth();
  const [reservas, setReservas] = useState(null);
  const [uso, setUso] = useState(null);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState(null);
  const [filtros, setFiltros] = useState({ estado: '', desde: '', hasta: '', texto: '' });
  const [porCancelar, setPorCancelar] = useState(null);
  const [cancelando, setCancelando] = useState(false);

  const cargar = useCallback(() => {
    Promise.all([listarMisReservas(usuario.id_usuario), resumenSemanal(usuario.id_usuario)])
      .then(([lista, resumen]) => {
        setReservas(lista);
        setUso(resumen);
        setError('');
      })
      .catch((err) => setError(err.message));
  }, [usuario.id_usuario]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  async function confirmarCancelacion(motivo) {
    setCancelando(true);
    try {
      await cancelarReserva(usuario.id_usuario, porCancelar.codigo, motivo);
      setAviso({ tono: 'success', texto: `Reserva ${porCancelar.codigo} cancelada. El bloque quedó libre.` });
      cargar();
    } catch (err) {
      setAviso({ tono: 'error', texto: err.message });
    } finally {
      setCancelando(false);
      setPorCancelar(null);
    }
  }

  const set = (campo) => (e) => setFiltros({ ...filtros, [campo]: e.target.value });
  const texto = filtros.texto.trim().toLowerCase();
  const filtradas = (reservas ?? []).filter(
    (r) =>
      (!filtros.estado || r.estado === filtros.estado) &&
      (!filtros.desde || r.fecha >= filtros.desde) &&
      (!filtros.hasta || r.fecha <= filtros.hasta) &&
      (!texto || r.codigo.toLowerCase().includes(texto) || r.espacio.nombre.toLowerCase().includes(texto) || r.espacio.codigo.toLowerCase().includes(texto)),
  );
  const proximas = filtradas.filter((r) => r.estado === 'CONFIRMADA');
  const historial = filtradas.filter((r) => r.estado !== 'CONFIRMADA').reverse();
  const hayFiltros = Object.values(filtros).some(Boolean);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Mis reservas</h1>
          {uso && (
            <p className="mt-1 text-xs text-muted">
              {uso.horasUsadas} de {uso.tope} horas usadas del {formatoCorto(uso.lunes)} al {formatoCorto(uso.domingo)}
            </p>
          )}
        </div>
        <Link to="/buscar" className={claseBoton('primary')}>Buscar un espacio</Link>
      </div>

      {aviso && <Alert tone={aviso.tono}>{aviso.texto}</Alert>}
      {error && <Alert tone="error">{error}</Alert>}

      {reservas === null && !error && <p className="text-sm text-muted">Cargando tus reservas…</p>}

      {reservas?.length === 0 && (
        <EstadoVacio
          titulo="Aún no tienes reservas"
          className="min-h-[360px] justify-center"
          acciones={<Link to="/buscar" className={claseBoton('primary')}>Buscar un espacio</Link>}
        >
          Busca una sala o un laboratorio y toma un bloque libre. Puedes reservar hasta {uso?.tope ?? 8} horas semanales.
        </EstadoVacio>
      )}

      {reservas?.length > 0 && (
        <>
          {/* Fila de filtros del mockup 4.2 */}
          <div className="card flex flex-wrap items-center gap-2 p-2.5 text-xs">
            <select aria-label="Estado" className="input w-auto py-2 text-xs font-medium" value={filtros.estado} onChange={set('estado')}>
              <option value="">Estado: Todos</option>
              <option value="CONFIRMADA">Estado: Confirmadas</option>
              <option value="FINALIZADA">Estado: Finalizadas</option>
              <option value="CANCELADA">Estado: Canceladas</option>
            </select>
            <label className="flex items-center gap-1.5 rounded-[4px] border border-line px-2 font-medium">
              Desde
              <input type="date" aria-label="Desde" className="border-0 bg-transparent py-1.5 text-xs outline-none" value={filtros.desde} onChange={set('desde')} />
            </label>
            <label className="flex items-center gap-1.5 rounded-[4px] border border-line px-2 font-medium">
              Hasta
              <input type="date" aria-label="Hasta" className="border-0 bg-transparent py-1.5 text-xs outline-none" value={filtros.hasta} min={filtros.desde || undefined} onChange={set('hasta')} />
            </label>
            <input type="search" aria-label="Buscar reserva" placeholder="Buscar por código o espacio…" className="input min-w-[200px] flex-1 py-2 text-xs" value={filtros.texto} onChange={set('texto')} />
          </div>

          {filtradas.length === 0 && (
            <EstadoVacio
              simbolo="⌕"
              titulo="Ninguna reserva coincide con los filtros"
              acciones={hayFiltros && <button type="button" onClick={() => setFiltros({ estado: '', desde: '', hasta: '', texto: '' })} className={claseBoton('outline')}>Limpiar filtros</button>}
            />
          )}

          {proximas.length > 0 && (
            <section>
              <h2 className="titulo-seccion mb-3">Próximas</h2>
              <div className="grid gap-3 md:grid-cols-2">
                {proximas.map((r) => <TarjetaReserva key={r.codigo} reserva={r} onCancelar={setPorCancelar} />)}
              </div>
            </section>
          )}

          {historial.length > 0 && (
            <section>
              <h2 className="titulo-seccion mb-3">Históricas</h2>
              <div className="grid gap-3 md:grid-cols-2">
                {historial.map((r) => <TarjetaReserva key={r.codigo} reserva={r} onCancelar={setPorCancelar} />)}
              </div>
            </section>
          )}
        </>
      )}

      <ModalCancelarReserva
        reserva={porCancelar}
        procesando={cancelando}
        onConfirmar={confirmarCancelacion}
        onCancelar={() => setPorCancelar(null)}
      />
    </div>
  );
}
