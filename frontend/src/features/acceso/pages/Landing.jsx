import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import { buscarEspacios, obtenerCatalogosBusqueda } from '../../disponibilidad/servicios/disponibilidadService.js';
import { REGLAS_DESTACADAS } from '../../../constantes/reglas.js';
import { hoy } from '../../../utils/fechas.js';

const CONTENEDOR = 'mx-auto w-full max-w-7xl px-4 sm:px-6';

// Color de la insignia según cuántos bloques libres quedan hoy (mockup 1.1).
function claseLibres(n) {
  if (n === 0) return 'bg-[#FBEDED] text-danger';
  if (n <= 2) return 'bg-[#FFF5E8] text-warning';
  return 'bg-brand-light text-brand-dark';
}

function Foto({ texto, url, className = '' }) {
  if (url) return <img src={url} alt="" className={`object-cover ${className}`} />;
  return <div className={`foto-vacia ${className}`} aria-hidden="true">{texto}</div>;
}

export default function Landing() {
  const navigate = useNavigate();
  const [destacados, setDestacados] = useState(null);
  const [catalogos, setCatalogos] = useState({ sedes: [], tiposEspacio: [] });
  const [busqueda, setBusqueda] = useState({ sede: '', tipo: '', fecha: hoy() });

  useEffect(() => {
    obtenerCatalogosBusqueda().then(setCatalogos);
    // Los cuatro espacios con más bloques libres hoy.
    buscarEspacios({})
      .then((lista) => setDestacados([...lista].sort((a, b) => b.bloquesLibres - a.bloquesLibres).slice(0, 4)))
      .catch(() => setDestacados([]));
  }, []);

  // El buscador del hero lleva sus filtros a /buscar (si no hay sesión, el login devuelve ahí).
  function buscar(e) {
    e.preventDefault();
    const q = new URLSearchParams();
    if (busqueda.sede) q.set('sede', busqueda.sede);
    if (busqueda.tipo) q.set('tipo', busqueda.tipo);
    if (busqueda.fecha) q.set('fecha', busqueda.fecha);
    navigate(`/buscar?${q}`);
  }

  const set = (campo) => (e) => setBusqueda({ ...busqueda, [campo]: e.target.value });

  return (
    <>
      <section className="bg-white">
        <div className={`${CONTENEDOR} grid items-center gap-10 py-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:py-14`}>
          <div>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-ink lg:text-5xl">
              Reserva salas, laboratorios y cabinas del campus por bloques de una hora
            </h1>
            <p className="mt-4 max-w-xl text-base text-muted">
              Consulta la disponibilidad de la semana, elige tu bloque y confirma en menos de un minuto.
            </p>

            <form onSubmit={buscar} className="card mt-8 grid gap-3 p-4 shadow-sm sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
              <div>
                <label htmlFor="h-sede" className="label">Sede</label>
                <select id="h-sede" className="input" value={busqueda.sede} onChange={set('sede')}>
                  <option value="">Todas</option>
                  {catalogos.sedes.map((s) => <option key={s.id_sede} value={s.id_sede}>{s.nombre}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="h-tipo" className="label">Tipo de espacio</label>
                <select id="h-tipo" className="input" value={busqueda.tipo} onChange={set('tipo')}>
                  <option value="">Todos</option>
                  {catalogos.tiposEspacio.map((t) => <option key={t.id_tipo_espacio} value={t.id_tipo_espacio}>{t.nombre}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="h-fecha" className="label">Día</label>
                <input id="h-fecha" type="date" className="input" min={hoy()} value={busqueda.fecha} onChange={set('fecha')} />
              </div>
              <Button type="submit" className="h-[40px]">Buscar</Button>
            </form>
          </div>
          <Foto texto="fotografía · sala de estudio" className="h-64 rounded-[6px] lg:h-80" />
        </div>
      </section>

      <section className="border-y border-line bg-page">
        <div className={`${CONTENEDOR} py-12`}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-bold text-brand">Espacios destacados hoy</h2>
            <Link to="/espacios" className="text-sm font-semibold text-brand hover:text-brand-dark">Ver todo el catálogo →</Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {destacados === null &&
              Array.from({ length: 4 }, (_, i) => <div key={i} className="card h-56 animate-pulse" aria-hidden="true" />)}
            {destacados?.map((e) => (
              <Link key={e.id_espacio} to={`/espacios/${e.id_espacio}`} className="card overflow-hidden transition-shadow hover:shadow-md">
                <Foto texto={`foto ${e.codigo}`} url={e.foto} className="h-32 w-full" />
                <div className="p-4">
                  <h3 className="text-base font-bold leading-snug">{e.nombre}</h3>
                  <p className="mt-1 text-xs text-muted">{e.pabellon} · Aforo {e.aforo}</p>
                  <span className={`mt-3 inline-block rounded-[3px] px-2 py-1 text-xs font-semibold ${claseLibres(e.bloquesLibres)}`}>
                    {e.bloquesLibres > 0 ? `${e.bloquesLibres} bloques libres hoy` : 'Sin bloques libres hoy'}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div id="reglas" className="mt-8 grid scroll-mt-6 gap-6 rounded-[6px] border border-brand/15 bg-brand-light p-6 md:grid-cols-3">
            {REGLAS_DESTACADAS.map((r) => (
              <div key={r.titulo}>
                <h3 className="text-base font-bold text-brand-dark">{r.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/80">{r.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
