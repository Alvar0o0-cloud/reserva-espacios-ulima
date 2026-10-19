import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useEspacios } from "../contexto/useEspacios.js";
import { REGLAS_USO } from "../constantes.js";
import { duracionHabitual, resumirHorario } from "../utils/horario.js";
import EtiquetaEstado from "../componentes/EtiquetaEstado.jsx";
import EstadoVacio from "../componentes/EstadoVacio.jsx";

// Vista 2.6 · Ficha pública del espacio (la que ve el estudiante o el visitante).
export default function FichaEspacio() {
  const { id } = useParams();
  const { cargando, obtenerPorId } = useEspacios();
  const [fotoActiva, setFotoActiva] = useState(0);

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
  const indiceFoto = Math.min(fotoActiva, Math.max(espacio.fotos.length - 1, 0));
  const duracion = duracionHabitual(espacio.horario);

  return (
    <section>
      <nav className="cat-migas" aria-label="Ruta de navegación">
        <Link to="/espacios">Catálogo</Link>
        <span aria-hidden="true">/</span>
        <span>{espacio.tipo}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{espacio.codigo}</span>
      </nav>

      <div className="cat-ficha">
        <div className="cat-ficha__contenido">
          <div className="cat-ficha__galeria">
            {espacio.fotos.length > 0 ? (
              <img
                className="cat-ficha__foto-principal"
                src={espacio.fotos[indiceFoto].url}
                alt={`${espacio.nombre}, fotografía ${indiceFoto + 1}`}
              />
            ) : (
              <div className="cat-foto-vacia cat-ficha__foto-principal">Sin fotografías</div>
            )}
            {espacio.fotos.length > 1 && (
              <ul className="cat-ficha__miniaturas">
                {espacio.fotos.map((foto, i) => (
                  <li key={foto.id_foto}>
                    <button
                      type="button"
                      onClick={() => setFotoActiva(i)}
                      aria-label={`Ver fotografía ${i + 1}`}
                      aria-pressed={i === indiceFoto}
                    >
                      <img src={foto.url} alt="" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {espacio.descripcion && <p className="cat-ficha__descripcion">{espacio.descripcion}</p>}

          <div className="cat-ficha__bloques">
            <div className="cat-tarjeta">
              <h2 className="cat-tarjeta__titulo">Equipamiento</h2>
              {espacio.equipamiento.length > 0 ? (
                <ul className="cat-lista-equipo">
                  {espacio.equipamiento.map((f) => (
                    <li key={f.id_equipamiento}>
                      <span>{f.nombre}</span>
                      <strong>{f.cantidad}</strong>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="cat-texto-secundario">Este espacio no tiene equipamiento registrado.</p>
              )}
            </div>

            <div className="cat-tarjeta">
              <h2 className="cat-tarjeta__titulo">Horario de atención</h2>
              <dl className="cat-lista-horario">
                {resumirHorario(espacio.horario).map((g) => (
                  <div key={g.dias}>
                    <dt>{g.dias}</dt>
                    <dd>{g.texto}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="cat-tarjeta">
              <h2 className="cat-tarjeta__titulo">Reglas de uso</h2>
              <ul className="cat-lista-reglas">
                {REGLAS_USO.map((regla) => (
                  <li key={regla}>{regla}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="cat-tarjeta cat-ficha__resumen">
          <EtiquetaEstado estado={espacio.estado} />
          <h1>{espacio.nombre}</h1>
          <p className="cat-subtitulo">
            Código {espacio.codigo} · {espacio.pabellon}, piso {espacio.piso}
          </p>
          <dl className="cat-datos">
            <div>
              <dt>Tipo</dt>
              <dd>{espacio.tipo}</dd>
            </div>
            <div>
              <dt>Aforo</dt>
              <dd>{espacio.aforo} personas</dd>
            </div>
            <div>
              <dt>Bloque</dt>
              <dd>{duracion ? `${duracion} minutos` : "Sin horario"}</dd>
            </div>
            <div>
              <dt>Sede</dt>
              <dd>{espacio.sede}</dd>
            </div>
          </dl>

          {enMantenimiento && (
            <p className="cat-alerta cat-alerta--advertencia">
              En mantenimiento: por ahora no admite reservas nuevas.
            </p>
          )}

          {/* Estas rutas pertenecen a HU-3 (disponibilidad) y HU-6 (incidencias). */}
          {enMantenimiento ? (
            <button type="button" className="cat-boton cat-boton--primario cat-boton--ancho" disabled>
              Ver disponibilidad
            </button>
          ) : (
            <Link to={`/espacios/${espacio.id_espacio}/disponibilidad`} className="cat-boton cat-boton--primario cat-boton--ancho">
              Ver disponibilidad
            </Link>
          )}
          <Link to={`/incidencias/nueva?espacio=${espacio.id_espacio}`} className="cat-boton cat-boton--secundario cat-boton--ancho">
            Reportar incidencia
          </Link>
        </aside>
      </div>
    </section>
  );
}
