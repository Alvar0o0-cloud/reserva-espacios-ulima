import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Alert from '../../../components/ui/Alert.jsx';
import Button from '../../../components/ui/Button.jsx';
import EstadoVacio from '../../../components/ui/EstadoVacio.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import { ESTADOS_CELDA, espaciosSimilares, obtenerSemana } from '../servicios/disponibilidadService.js';
import ModalReservar from '../../reservas/componentes/ModalReservar.jsx';
import { resumenSemanal } from '../../reservas/servicios/reservasService.js';
import EtiquetaEstado from '../../catalogo/componentes/EtiquetaEstado.jsx';
import { formatoDiaCorto, formatoDiaLargo, formatoFecha, hoy, lunesDe, sumarDias } from '../../../utils/fechas.js';
import { cantidadConNombre } from '../../../utils/texto.js';

// Leyenda y estilos de celda del mockup 3.4.
const LEYENDA = [
  ['Libre', 'border border-dashed border-muted/60 bg-white'],
  ['Ocupado', 'border border-brand/40 bg-brand-light'],
  ['Mi reserva', 'bg-brand-dark'],
  ['No disponible', 'rayado border border-line'],
];
const ESTILO_CELDA = {
  [ESTADOS_CELDA.OCUPADO]: 'border border-brand/40 bg-brand-light text-ink',
  [ESTADOS_CELDA.MIA]: 'bg-brand-dark font-semibold text-white',
  [ESTADOS_CELDA.NO_DISPONIBLE]: 'rayado text-muted',
  [ESTADOS_CELDA.CERRADO]: 'rayado text-muted',
};
const TEXTO_CELDA = { OCUPADO: 'Ocupado', MIA: 'Mi reserva', NO_DISPONIBLE: 'No disponible', CERRADO: 'Cerrado' };

const horasEnFranja = (horas, desde, hasta) => horas.filter((h) => (!desde || h >= desde) && (!hasta || h < hasta));
const contarLibres = (datos, horas) =>
  horas.reduce((n, h) => n + datos.dias.filter((d) => datos.celdas[`${d}|${h}`]?.estado === ESTADOS_CELDA.LIBRE).length, 0);

function ListaSimilares({ similares, semana }) {
  if (similares.length === 0) return <p className="text-sm text-muted">No hay espacios similares con bloques libres esta semana.</p>;
  return (
    <ul className="divide-y divide-line text-sm">
      {similares.map((s) => (
        <li key={s.id_espacio}>
          <Link to={`/espacios/${s.id_espacio}/disponibilidad?semana=${semana}`} className="flex justify-between gap-3 py-2 hover:text-brand">
            <span>{s.nombre} · Aforo {s.aforo}</span>
            <span className="shrink-0 font-semibold text-brand">{s.bloquesLibres} bloques libres →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function DisponibilidadEspacio() {
  const { id } = useParams();
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const semana = lunesDe(params.get('semana') || hoy());
  const desde = params.get('desde') || '';
  const hasta = params.get('hasta') || '';

  const [recarga, setRecarga] = useState(0);
  // Cada respuesta guarda la clave de la consulta; si no coincide con la actual, está cargando.
  const clave = `${id}|${semana}|${desde}|${hasta}|${recarga}`;
  const [respuesta, setRespuesta] = useState({ clave: null, datos: null, error: '', similares: [] });
  const [eleccion, setEleccion] = useState(null); // { clave, celda }
  const [restantes, setRestantes] = useState(null); // { clave, horas }
  const [reservando, setReservando] = useState(false);
  const [verSimilares, setVerSimilares] = useState(false);

  const cargando = respuesta.clave !== clave;
  const { datos, error, similares } = respuesta;
  const seleccion = eleccion?.clave === clave ? eleccion.celda : null;
  const horasRestantes = seleccion && restantes?.clave === `${seleccion.fecha}` ? restantes.horas : null;

  useEffect(() => {
    let activo = true;
    obtenerSemana(id, semana, usuario.id_usuario)
      .then(async (d) => {
        const sinLibres = contarLibres(d, horasEnFranja(d.horas, desde, hasta)) === 0;
        const parecidos = sinLibres ? await espaciosSimilares(id, semana) : [];
        if (activo) setRespuesta({ clave, datos: d, error: '', similares: parecidos });
      })
      .catch((err) => activo && setRespuesta({ clave, datos: null, error: err.message, similares: [] }));
    return () => {
      activo = false;
    };
  }, [clave, id, semana, desde, hasta, usuario.id_usuario]);

  // Horas que le quedan al estudiante en la semana del bloque elegido (mockup 3.4).
  useEffect(() => {
    if (!seleccion) return;
    let activo = true;
    resumenSemanal(usuario.id_usuario, seleccion.fecha).then((r) => activo && setRestantes({ clave: seleccion.fecha, horas: r.horasRestantes }));
    return () => {
      activo = false;
    };
  }, [seleccion, usuario.id_usuario]);

  const cambiarParams = (cambios) => {
    const nuevos = new URLSearchParams(params);
    Object.entries(cambios).forEach(([k, v]) => (v ? nuevos.set(k, v) : nuevos.delete(k)));
    setParams(nuevos);
  };
  const irASemana = (lunes) => cambiarParams({ semana: lunes });

  if (error) {
    return (
      <div className="mx-auto max-w-xl">
        <Alert tone="error" title="No se pudo cargar la disponibilidad.">{error}</Alert>
        <Link to="/buscar" className="mt-4 inline-block text-sm font-semibold text-brand">← Volver a la búsqueda</Link>
      </div>
    );
  }
  if (!datos) return <p className="text-sm text-muted">Cargando disponibilidad…</p>;

  const { espacio, dias, celdas, resumen } = datos;
  const horas = horasEnFranja(datos.horas, desde, hasta);
  const hayFranja = Boolean(desde || hasta);
  const libresEnFranja = contarLibres(datos, horas);
  const esSemanaActual = semana === lunesDe(hoy());
  const enMantenimiento = espacio.estado !== 'DISPONIBLE';
  const semanaCompleta = !enMantenimiento && resumen.libres === 0;
  const franjaSinLibres = !enMantenimiento && !semanaCompleta && hayFranja && libresEnFranja === 0;
  const textoFranja = `entre ${desde || 'la apertura'} y ${hasta || 'el cierre'}`;

  return (
    <div className="space-y-4">
      <nav className="text-xs text-muted" aria-label="Ruta de navegación">
        <Link to="/buscar" className="hover:text-brand">Buscar espacios</Link> / <span className="text-ink">{espacio.codigo}</span>
      </nav>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section className={`card p-4 sm:p-5 ${cargando ? 'opacity-60' : ''}`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl font-bold text-brand">Disponibilidad · {espacio.codigo}</h1>
              <p className="mt-0.5 text-xs text-muted">
                {hayFranja
                  ? `Filtro aplicado: ${formatoFecha(semana)} – ${formatoFecha(sumarDias(semana, 6))} · ${textoFranja}`
                  : `Semana del ${formatoFecha(semana)} al ${formatoFecha(sumarDias(semana, 6))}`}
              </p>
            </div>
            <div className="flex items-center gap-1.5" role="group" aria-label="Cambiar de semana">
              <button type="button" disabled={esSemanaActual || cargando} onClick={() => irASemana(sumarDias(semana, -7))} className="h-8 w-8 rounded-[4px] border border-line bg-white font-bold disabled:opacity-40" aria-label="Semana anterior">‹</button>
              <button type="button" onClick={() => irASemana(lunesDe(hoy()))} className="h-8 rounded-[4px] border border-brand bg-white px-3 text-xs font-semibold text-brand">Hoy</button>
              <button type="button" disabled={cargando} onClick={() => irASemana(sumarDias(semana, 7))} className="h-8 w-8 rounded-[4px] border border-line bg-white font-bold disabled:opacity-40" aria-label="Semana siguiente">›</button>
            </div>
          </div>

          <ul className="mt-3 flex flex-wrap gap-4 text-xs text-muted" aria-label="Leyenda">
            {LEYENDA.map(([texto, clase]) => (
              <li key={texto} className="flex items-center gap-1.5"><span className={`inline-block h-3 w-4 rounded-[2px] ${clase}`} />{texto}</li>
            ))}
          </ul>

          {enMantenimiento && <Alert tone="warning" className="mt-3">Este espacio está en mantenimiento y no admite reservas nuevas.</Alert>}
          {semanaCompleta && (
            <Alert tone="warning" className="mt-3" title="Semana completa.">
              Los {resumen.ocupados + resumen.mias} bloques del {formatoFecha(semana)} al {formatoFecha(sumarDias(semana, 6))} están ocupados. Revisa la próxima semana o un espacio similar.
            </Alert>
          )}

          {franjaSinLibres ? (
            // Mockup 3.6: la franja elegida no tiene bloques libres.
            <EstadoVacio
              simbolo="▦"
              enTarjeta={false}
              titulo={`Sin bloques libres ${textoFranja}`}
              acciones={
                <>
                  <Button variant="outline" onClick={() => cambiarParams({ desde: '', hasta: '' })}>Ampliar a todo el día</Button>
                  <Button onClick={() => irASemana(sumarDias(semana, 7))}>Ver la próxima semana</Button>
                </>
              }
            >
              {espacio.codigo} no tiene bloques disponibles en la franja elegida. Amplía el rango horario o revisa otro espacio del mismo tipo.
              <div className="mx-auto mt-5 w-full max-w-md border-t border-line pt-3 text-left">
                <p className="label">Espacios similares con disponibilidad</p>
                <ListaSimilares similares={similares} semana={semana} />
              </div>
            </EstadoVacio>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[620px] border-separate border-spacing-[3px] text-center text-[11px]">
                <thead>
                  <tr>
                    <th scope="col" className="w-12" />
                    {dias.map((d) => (
                      <th key={d} scope="col" className={`py-1.5 font-semibold ${d === hoy() ? 'text-brand' : 'text-ink'}`}>{formatoDiaCorto(d)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {horas.map((h) => (
                    <tr key={h}>
                      <th scope="row" className="pr-1 text-right font-medium text-muted">{h}</th>
                      {dias.map((d) => {
                        const celda = celdas[`${d}|${h}`];
                        if (celda.estado === ESTADOS_CELDA.LIBRE) {
                          const elegida = seleccion?.fecha === d && seleccion?.hora_inicio === h;
                          return (
                            <td key={d}>
                              <button type="button" onClick={() => setEleccion({ clave, celda })} aria-pressed={elegida}
                                aria-label={`Libre ${formatoDiaCorto(d)} ${celda.hora_inicio} a ${celda.hora_fin}`}
                                className={`w-full rounded-[3px] py-1.5 font-medium ${elegida ? 'bg-brand-dark text-white ring-2 ring-brand/40' : 'border border-line bg-white text-brand hover:border-brand'}`}>
                                {elegida ? 'Seleccionado' : 'Libre'}
                              </button>
                            </td>
                          );
                        }
                        return (
                          <td key={d}>
                            <span className={`block rounded-[3px] py-1.5 ${ESTILO_CELDA[celda.estado]}`}>{TEXTO_CELDA[celda.estado]}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {horas.length === 0 && (
                    <tr><td colSpan={dias.length + 1} className="py-10 text-sm text-muted">El espacio no atiende en esta franja.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {semanaCompleta && (
            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" onClick={() => irASemana(sumarDias(semana, 7))}>Ver la próxima semana</Button>
                <Button onClick={() => setVerSimilares((v) => !v)}>Ver espacios similares</Button>
              </div>
              {verSimilares && <ListaSimilares similares={similares} semana={semana} />}
            </div>
          )}

          {/* Barra de selección (mockup 3.4) */}
          {seleccion && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-line bg-page px-4 py-3">
              <div>
                <p className="text-sm font-bold">{formatoDiaLargo(seleccion.fecha)} · {seleccion.hora_inicio} – {seleccion.hora_fin}</p>
                <p className="text-xs text-muted">
                  {espacio.nombre} · Aforo {espacio.aforo}
                  {horasRestantes !== null && ` · Te quedan ${horasRestantes} ${horasRestantes === 1 ? 'hora' : 'horas'} esta semana`}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" onClick={() => setEleccion(null)}>Quitar selección</Button>
                <Button onClick={() => setReservando(true)}>Reservar este bloque</Button>
              </div>
            </div>
          )}
        </section>

        <aside className="space-y-4">
          <div className="card overflow-hidden">
            <div className="foto-vacia h-28" aria-hidden="true">foto {espacio.codigo}</div>
            <div className="p-4">
              <EtiquetaEstado estado={espacio.estado} />
              <p className="mt-2 font-display text-base font-bold">{espacio.nombre}</p>
              <p className="mt-1 text-xs text-muted">{espacio.pabellon}, piso {espacio.piso} · Aforo {espacio.aforo}</p>
              {espacio.equipamiento.length > 0 && (
                <p className="mt-1 text-xs text-muted">{espacio.equipamiento.slice(0, 3).map((e) => cantidadConNombre(e.cantidad, e.nombre)).join(' · ')}</p>
              )}
              <Link to={`/espacios/${espacio.id_espacio}`} className="mt-3 inline-block text-xs font-semibold text-brand hover:underline">Ver ficha completa →</Link>
            </div>
          </div>

          <div className="card p-4">
            <p className="label">Resumen de la semana</p>
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between"><dt>Bloques libres</dt><dd className="font-semibold">{resumen.libres}</dd></div>
              <div className="flex justify-between"><dt>Bloques ocupados</dt><dd className="font-semibold">{resumen.ocupados}</dd></div>
              <div className="flex justify-between"><dt>Mis reservas</dt><dd className="font-semibold text-brand">{resumen.mias}</dd></div>
            </dl>
          </div>
        </aside>
      </div>

      {reservando && seleccion && (
        <ModalReservar
          espacio={espacio}
          bloque={seleccion}
          onCerrar={() => {
            setReservando(false);
            setRecarga((n) => n + 1); // por si otra persona tomó el bloque
          }}
          onCreada={(reserva) => navigate(`/reservas/${reserva.codigo}/confirmacion`)}
        />
      )}
    </div>
  );
}
