import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import EstadoVacio from '../../../components/ui/EstadoVacio.jsx';
import Alert from '../../../components/ui/Alert.jsx';
import Button from '../../../components/ui/Button.jsx';
import { leerSedePreferida } from '../../../components/layout/sedePreferida.js';
import { buscarEspacios, obtenerCatalogosBusqueda } from '../servicios/disponibilidadService.js';
import { formatoDiaLargo, hoy, lunesDe } from '../../../utils/fechas.js';

const POR_PAGINA = 6;
const AFORO_MAXIMO = 120;
const HORAS = Array.from({ length: 16 }, (_, i) => `${String(i + 7).padStart(2, '0')}:00`);

const vacios = () => ({ id_sede: '', tipos: [], aforoMin: 0, equipamiento: [], fecha: hoy(), desde: '', hasta: '', orden: 'proximidad' });

// Filtros iniciales: lo que llega en la URL (buscador de la landing) o la sede elegida en la cabecera.
function filtrosDesdeUrl(params) {
  const base = vacios();
  const tipo = Number(params.get('tipo'));
  return {
    ...base,
    id_sede: params.get('sede') || leerSedePreferida(),
    tipos: tipo ? [tipo] : [],
    fecha: params.get('fecha') && params.get('fecha') >= hoy() ? params.get('fecha') : base.fecha,
  };
}

const alternar = (lista, valor) => (lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor]);

function Chip({ children, onQuitar }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-[3px] bg-brand-light px-2 py-1 text-xs font-semibold text-brand-dark">
      {children}
      <button type="button" onClick={onQuitar} className="ml-0.5 hover:text-danger" aria-label={`Quitar filtro ${children}`}>×</button>
    </span>
  );
}

function TarjetaEspacio({ espacio, filtros }) {
  const consulta = new URLSearchParams({ semana: lunesDe(filtros.fecha) });
  if (filtros.desde) consulta.set('desde', filtros.desde);
  if (filtros.hasta) consulta.set('hasta', filtros.hasta);
  const enlace = `/espacios/${espacio.id_espacio}/disponibilidad?${consulta}`;
  const equipos = espacio.equipamiento.slice(0, 2).map((e) => e.nombre).join(' · ');

  return (
    <article className="card flex overflow-hidden">
      {espacio.foto ? (
        <img src={espacio.foto} alt="" className="w-28 shrink-0 object-cover sm:w-32" />
      ) : (
        <div className="foto-vacia w-28 shrink-0 sm:w-32" aria-hidden="true">foto {espacio.codigo}</div>
      )}
      <div className="min-w-0 flex-1 p-4">
        <h3 className="font-display text-base font-bold text-ink">{espacio.nombre}</h3>
        <p className="mt-1 text-xs text-muted">{espacio.codigo} · {espacio.pabellon} · Aforo {espacio.aforo}</p>
        {equipos && <p className="mt-0.5 text-xs text-muted">{equipos}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {espacio.proximoLibre ? (
            <span className="rounded-[3px] bg-brand-light px-2 py-1 text-xs font-semibold text-brand-dark">Próximo libre {espacio.proximoLibre}</span>
          ) : (
            <span className="rounded-[3px] bg-slate-100 px-2 py-1 text-xs font-semibold text-muted">Sin bloques libres en la franja</span>
          )}
          <Link to={enlace} className="text-xs font-semibold text-brand hover:underline">Reservar</Link>
        </div>
      </div>
    </article>
  );
}

export default function BuscadorEspacios() {
  const [params] = useSearchParams();
  const [catalogos, setCatalogos] = useState({ sedes: [], tiposEspacio: [], equipamientos: [] });
  // "borrador" es lo que se edita en el panel; "filtros" lo que se aplicó (mockup 3.1: botón Aplicar).
  const [borrador, setBorrador] = useState(() => filtrosDesdeUrl(params));
  const [filtros, setFiltros] = useState(() => filtrosDesdeUrl(params));
  const [respuesta, setRespuesta] = useState({ clave: null, lista: [], error: '' });
  const [pagina, setPagina] = useState(1);

  const clave = JSON.stringify(filtros);
  const cargando = respuesta.clave !== clave;
  const resultados = respuesta.lista;
  const error = cargando ? '' : respuesta.error;

  useEffect(() => {
    obtenerCatalogosBusqueda().then(setCatalogos);
  }, []);

  useEffect(() => {
    let activo = true;
    const consulta = JSON.parse(clave);
    buscarEspacios({ ...consulta, id_sede: consulta.id_sede ? Number(consulta.id_sede) : null })
      .then((lista) => activo && setRespuesta({ clave, lista, error: '' }))
      .catch((err) => activo && setRespuesta({ clave, lista: [], error: err.message }));
    return () => {
      activo = false;
    };
  }, [clave]);

  const aplicar = (nuevos) => {
    setPagina(1);
    setFiltros(nuevos);
    setBorrador(nuevos);
  };
  const editar = (campo, valor) =>
    setBorrador((b) => {
      const nuevo = { ...b, [campo]: valor };
      if (campo === 'desde' && nuevo.hasta && nuevo.hasta <= valor) nuevo.hasta = '';
      return nuevo;
    });
  const quitar = (cambios) => aplicar({ ...filtros, ...cambios });
  const limpiar = () => aplicar(vacios());

  const nombreDe = (lista, campo, id) => lista.find((x) => x[campo] === id)?.nombre ?? '';
  const chips = useMemo(() => {
    const lista = [];
    if (filtros.id_sede) lista.push({ texto: nombreDe(catalogos.sedes, 'id_sede', Number(filtros.id_sede)), cambios: { id_sede: '' } });
    filtros.tipos.forEach((id) => lista.push({ texto: nombreDe(catalogos.tiposEspacio, 'id_tipo_espacio', id), cambios: { tipos: filtros.tipos.filter((t) => t !== id) } }));
    if (filtros.aforoMin) lista.push({ texto: `Aforo ≥ ${filtros.aforoMin}`, cambios: { aforoMin: 0 } });
    filtros.equipamiento.forEach((id) => lista.push({ texto: nombreDe(catalogos.equipamientos, 'id_equipamiento', id), cambios: { equipamiento: filtros.equipamiento.filter((e) => e !== id) } }));
    if (filtros.desde || filtros.hasta) lista.push({ texto: `${filtros.desde || 'Apertura'}–${filtros.hasta || 'Cierre'}`, cambios: { desde: '', hasta: '' } });
    return lista;
  }, [filtros, catalogos]);

  const totalPaginas = Math.max(1, Math.ceil(resultados.length / POR_PAGINA));
  const visibles = resultados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const franja = filtros.desde || filtros.hasta ? ` entre ${filtros.desde || 'la apertura'} y ${filtros.hasta || 'el cierre'}` : '';

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
      <form className="card p-4" aria-label="Filtros" onSubmit={(e) => { e.preventDefault(); aplicar(borrador); }}>
        <h2 className="titulo-seccion">Filtros</h2>

        <div className="mt-3 space-y-4 text-sm">
          <div>
            <label htmlFor="f-sede" className="label">Sede</label>
            <select id="f-sede" className="input" value={borrador.id_sede} onChange={(e) => editar('id_sede', e.target.value)}>
              <option value="">Todas las sedes</option>
              {catalogos.sedes.map((s) => <option key={s.id_sede} value={s.id_sede}>{s.nombre}</option>)}
            </select>
          </div>

          <fieldset>
            <legend className="label">Tipo de espacio</legend>
            <div className="space-y-1.5">
              {catalogos.tiposEspacio.map((t) => (
                <label key={t.id_tipo_espacio} className="flex cursor-pointer items-center gap-2 text-[13px]">
                  <input type="checkbox" className="h-4 w-4 accent-brand" checked={borrador.tipos.includes(t.id_tipo_espacio)} onChange={() => editar('tipos', alternar(borrador.tipos, t.id_tipo_espacio))} />
                  {t.nombre}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="f-aforo" className="label">Aforo mínimo</label>
            <input id="f-aforo" type="range" min="0" max={AFORO_MAXIMO} step="1" className="w-full accent-brand"
              value={borrador.aforoMin} onChange={(e) => editar('aforoMin', Number(e.target.value))} />
            <p className="text-xs text-muted">{borrador.aforoMin ? `${borrador.aforoMin} personas o más` : 'Cualquier aforo'}</p>
          </div>

          <fieldset>
            <legend className="label">Equipamiento</legend>
            <div className="flex flex-wrap gap-1.5">
              {catalogos.equipamientos.map((e) => {
                const activo = borrador.equipamiento.includes(e.id_equipamiento);
                return (
                  <button key={e.id_equipamiento} type="button" aria-pressed={activo}
                    onClick={() => editar('equipamiento', alternar(borrador.equipamiento, e.id_equipamiento))}
                    className={`rounded-[3px] px-2 py-1 text-xs font-medium ${activo ? 'bg-brand text-white' : 'border border-line text-ink hover:bg-page'}`}>
                    {e.nombre}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="f-fecha" className="label">Día</label>
            <input id="f-fecha" type="date" className="input" min={hoy()} value={borrador.fecha} onChange={(e) => editar('fecha', e.target.value || hoy())} />
          </div>

          <fieldset>
            <legend className="label">Franja horaria</legend>
            <div className="grid grid-cols-2 gap-2">
              <select aria-label="Desde" className="input px-2" value={borrador.desde} onChange={(e) => editar('desde', e.target.value)}>
                <option value="">Desde</option>
                {HORAS.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
              <select aria-label="Hasta" className="input px-2" value={borrador.hasta} onChange={(e) => editar('hasta', e.target.value)}>
                <option value="">Hasta</option>
                {HORAS.filter((h) => !borrador.desde || h > borrador.desde).map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
          </fieldset>

          <Button type="submit" className="w-full">Aplicar filtros</Button>
          <button type="button" onClick={limpiar} className="w-full text-xs font-semibold text-brand hover:underline">Limpiar todo</button>
        </div>
      </form>

      <section aria-live="polite">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Espacios disponibles</h1>
            {!cargando && (
              <p className="mt-1 text-sm text-muted">
                {resultados.length} {resultados.length === 1 ? 'resultado' : 'resultados'} para el {formatoDiaLargo(filtros.fecha).toLowerCase()}{franja}
              </p>
            )}
          </div>
          <select aria-label="Ordenar" className="input w-auto py-2 text-xs font-medium" value={filtros.orden} onChange={(e) => quitar({ orden: e.target.value })}>
            <option value="proximidad">Ordenar: proximidad</option>
            <option value="aforo">Ordenar: aforo</option>
            <option value="sede">Ordenar: sede</option>
          </select>
        </div>

        {chips.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-muted">Filtros activos:</span>
            {chips.map((c) => <Chip key={c.texto} onQuitar={() => quitar(c.cambios)}>{c.texto}</Chip>)}
            <button type="button" onClick={limpiar} className="font-semibold text-brand hover:underline">Limpiar todo</button>
          </div>
        )}

        <div className="mt-4">
          {error && <Alert tone="error">{error}</Alert>}

          {/* Mockup 3.3: esqueletos mientras llega la respuesta */}
          {cargando && (
            <div className="space-y-3">
              <p className="flex items-center gap-2 text-sm text-muted">
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-brand" aria-hidden="true" />
                Buscando espacios disponibles…
              </p>
              {Array.from({ length: 3 }, (_, i) => (
                <div key={i} className="card flex gap-4 p-3" aria-hidden="true">
                  <div className="h-20 w-28 animate-pulse rounded-[4px] bg-page" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-3 w-3/5 animate-pulse rounded bg-page" />
                    <div className="h-3 w-2/5 animate-pulse rounded bg-page" />
                    <div className="h-3 w-1/2 animate-pulse rounded bg-page" />
                    <div className="h-5 w-24 animate-pulse rounded bg-page" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!cargando && !error && resultados.length === 0 && (
            <EstadoVacio
              simbolo="⌕"
              titulo="Ningún espacio cumple estos filtros"
              className="min-h-[360px] justify-center"
              acciones={
                <>
                  {filtros.aforoMin > 0 && <Button variant="outline" onClick={() => quitar({ aforoMin: 0 })}>Quitar el aforo</Button>}
                  <Button onClick={limpiar}>Limpiar filtros</Button>
                </>
              }
            >
              No hay espacios que cumplan estos filtros{filtros.aforoMin ? ` con aforo de ${filtros.aforoMin} personas o más` : ''}.
              Prueba reducir el aforo mínimo o cambiar el tipo de espacio.
            </EstadoVacio>
          )}

          {!cargando && resultados.length > 0 && (
            <>
              <div className="grid gap-3 xl:grid-cols-2">
                {visibles.map((e) => <TarjetaEspacio key={e.id_espacio} espacio={e} filtros={filtros} />)}
              </div>

              {totalPaginas > 1 && (
                <nav className="mt-5 flex items-center justify-center gap-1" aria-label="Paginación">
                  <button type="button" disabled={pagina === 1} onClick={() => setPagina((p) => p - 1)} className="h-7 w-7 rounded-[3px] border border-line bg-white text-sm disabled:opacity-40" aria-label="Página anterior">‹</button>
                  {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
                    <button key={n} type="button" onClick={() => setPagina(n)} aria-current={n === pagina ? 'page' : undefined}
                      className={`h-7 w-7 rounded-[3px] text-xs font-semibold ${n === pagina ? 'bg-brand text-white' : 'border border-line bg-white hover:bg-page'}`}>
                      {n}
                    </button>
                  ))}
                  <button type="button" disabled={pagina === totalPaginas} onClick={() => setPagina((p) => p + 1)} className="h-7 w-7 rounded-[3px] border border-line bg-white text-sm disabled:opacity-40" aria-label="Página siguiente">›</button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
