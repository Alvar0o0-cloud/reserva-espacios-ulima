import { Link } from 'react-router-dom';
import { PublicLayout } from '../components/Layouts.jsx';
import { featuredSpaces, rules } from '../data/spaces.js';

function Photo({ label, className = '' }) {
  return (
    <div className={`grid place-items-center bg-brand-light text-xs text-brand/70 ${className}`} role="img" aria-label={label}>
      {label}
    </div>
  );
}

export default function Landing() {
  return (
    <PublicLayout footer="landing">
      {/* Hero */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:px-10 lg:py-20">
          <div>
            <h1 className="max-w-xl text-4xl font-extrabold leading-tight text-ink lg:text-5xl">
              Reserva salas, laboratorios y cabinas del campus por bloques de una hora
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
              Consulta la disponibilidad de la semana, elige tu bloque y confirma en menos de un minuto.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/registro" className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Crear cuenta</Link>
              <Link to="/login" className="rounded-lg border border-line px-6 py-3 text-sm font-semibold text-ink hover:bg-page">Ingresar</Link>
            </div>
          </div>
          <Photo label="fotografía · sala de estudio" className="h-72 rounded-xl lg:h-96" />
        </div>
      </section>

      {/* Espacios destacados */}
      <section id="espacios" className="mx-auto max-w-[1440px] px-6 py-14 lg:px-10">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold">Espacios destacados hoy</h2>
          <Link to="/login" className="text-sm font-semibold text-brand hover:text-brand-dark">Ver todo el catálogo →</Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredSpaces.map((s) => (
            <article key={s.code} className="card overflow-hidden">
              <Photo label={`foto ${s.code}`} className="h-36" />
              <div className="p-4">
                <h3 className="text-base font-bold leading-snug">{s.name}</h3>
                <p className="mt-1 text-sm text-muted">{s.place}</p>
                <p className={`mt-3 text-sm font-semibold ${s.free > 0 ? 'text-success' : 'text-danger'}`}>
                  {s.free > 0 ? `${s.free} bloques libres hoy` : 'Sin bloques libres hoy'}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Reglas */}
      <section id="reglas" className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-14 md:grid-cols-3 lg:px-10">
          {rules.map((r) => (
            <div key={r.title}>
              <h3 className="text-lg font-bold">{r.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{r.text}</p>
            </div>
          ))}
        </div>
      </section>
      <div id="ayuda" />
    </PublicLayout>
  );
}
