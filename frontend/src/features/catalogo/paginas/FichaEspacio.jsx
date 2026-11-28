import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useEspacios } from "../contexto/useEspacios.js";
import { REGLAS_USO } from "../constantes.js";
import { duracionHabitual, resumirHorario } from "../utils/horario.js";
import EtiquetaEstado from "../componentes/EtiquetaEstado.jsx";
import EstadoVacio from "../componentes/EstadoVacio.jsx";
import { bloquesLibresHoy } from "../../disponibilidad/servicios/disponibilidadService.js";
import { cantidadConNombre } from "../../../utils/texto.js";

// Ícono de cada equipamiento (glifos simples, como en el mockup 2.6).
const ICONOS = {
  Computadoras: "▣",
  Proyector: "▤",
  "Pizarra acrílica": "▥",
  Televisor: "◫",
  Tomacorrientes: "◈",
  "Mesa de trabajo": "▦",
  Micrófonos: "◉",
  Parlantes: "◎",
  Cámara: "◍",
};

function Foto({ foto, texto, className = "" }) {
  if (foto) return <img src={foto.url} alt="" className={`h-full w-full rounded-[6px] object-cover ${className}`} />;
  return <div className={`foto-vacia rounded-[6px] ${className}`} aria-hidden="true">{texto}</div>;
}

// Vista 2.6 · Ficha pública del espacio (la que ve el estudiante o el visitante).
export default function FichaEspacio() {
  const { id } = useParams();
  const { cargando, obtenerPorId } = useEspacios();
  const [libresHoy, setLibresHoy] = useState(null);

  useEffect(() => {
    let activo = true;
    bloquesLibresHoy(id).then((n) => activo && setLibresHoy(n));
    return () => {
      activo = false;
    };
  }, [id]);

  if (cargando) return <p className="cat-cargando">Cargando espacio…</p>;

  const espacio = obtenerPorId(id);
  if (!espacio || espacio.estado === "BAJA") {
    return (
      <EstadoVacio
        simbolo="404"
        titulo="Este espacio no está en el catálogo"
        acciones={
          <Link to="/espacios" className="cat-boton cat-boton--primario">
            Ver el catálogo
          </Link>
        }
      >
        Puede que haya sido dado de baja o que la dirección haya cambiado.
      </EstadoVacio>
    );
  }

  const enMantenimiento = espacio.estado === "MANTENIMIENTO";
  const duracion = duracionHabitual(espacio.horario);
  const [principal, segunda, tercera] = espacio.fotos;
  const datos = [
    ["Tipo", espacio.tipo],
    ["Aforo", `${espacio.aforo} personas`],
    ["Bloque", duracion ? `${duracion} minutos` : "Sin horario"],
  ];

  return (
    <section>
      <nav className="cat-migas" aria-label="Ruta de navegación">
        <Link to="/espacios">Catálogo</Link>
        <span aria-hidden="true">/</span>
        <span>{espacio.tipo}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{espacio.codigo}</span>
      </nav>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5">
          {/* Galería: una grande y dos pequeñas */}
          <div className="grid h-72 grid-cols-3 grid-rows-2 gap-3">
            <Foto foto={principal} texto={`fotografía principal · ${espacio.codigo}`} className="col-span-2 row-span-2" />
            <Foto foto={segunda} texto="foto 2" />
            <Foto foto={tercera} texto="foto 3" />
          </div>

          {espacio.descripcion && <p className="text-sm leading-relaxed text-muted">{espacio.descripcion}</p>}

          <div className="card p-5">
            <h2 className="titulo-seccion">Equipamiento</h2>
            {espacio.equipamiento.length > 0 ? (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {espacio.equipamiento.map((f) => (
                  <li key={f.id_equipamiento} className="flex items-center gap-2 text-sm">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[3px] bg-brand-light text-xs text-brand" aria-hidden="true">
                      {ICONOS[f.nombre] ?? "■"}
                    </span>
                    {cantidadConNombre(f.cantidad, f.nombre)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted">Este espacio no tiene equipamiento registrado.</p>
            )}
          </div>

          <div className="card grid gap-6 p-5 sm:grid-cols-2">
            <div>
              <h2 className="titulo-seccion">Horario de atención</h2>
              <ul className="mt-3 space-y-1 text-sm">
                {resumirHorario(espacio.horario).map((g) => (
                  <li key={g.dias}>
                    {g.dias} · {g.texto === "Cerrado" ? <span className="text-muted">cerrado</span> : g.texto}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="titulo-seccion">Reglas de uso</h2>
              <ul className="mt-3 space-y-1 text-sm">
                {REGLAS_USO.map((regla) => <li key={regla}>· {regla}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <EtiquetaEstado estado={espacio.estado} />
            <h1 className="mt-2 text-2xl font-extrabold leading-tight text-ink">{espacio.nombre}</h1>
            <p className="mt-1 text-xs text-muted">
              Código {espacio.codigo} · {espacio.pabellon}, piso {espacio.piso}
            </p>
            <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
              {datos.map(([dt, dd]) => (
                <div key={dt} className="flex justify-between gap-3">
                  <dt className="text-muted">{dt}</dt>
                  <dd className="font-medium">{dd}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Libres hoy</dt>
                <dd className="font-semibold text-brand">
                  {libresHoy === null ? "…" : `${libresHoy} ${libresHoy === 1 ? "bloque" : "bloques"}`}
                </dd>
              </div>
            </dl>

            {enMantenimiento && (
              <p className="cat-alerta cat-alerta--advertencia mt-4">En mantenimiento: por ahora no admite reservas nuevas.</p>
            )}

            {/* La disponibilidad pertenece a HU-3. Sin sesión, la ruta protegida lleva al login. */}
            {enMantenimiento ? (
              <button type="button" className="cat-boton cat-boton--primario cat-boton--ancho mt-4" disabled>
                Ver disponibilidad
              </button>
            ) : (
              <Link to={`/espacios/${espacio.id_espacio}/disponibilidad`} className="cat-boton cat-boton--primario cat-boton--ancho mt-4">
                Ver disponibilidad
              </Link>
            )}
          </div>

          <div className="card p-5">
            <p className="label">Cómo llegar</p>
            <div className="foto-vacia h-28 rounded-[4px]">mapa del campus</div>
            <p className="mt-2 text-xs text-muted">
              {espacio.sede} · {espacio.pabellon}, piso {espacio.piso}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
