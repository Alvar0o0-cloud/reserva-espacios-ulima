import { useState } from "react";
import { Link } from "react-router-dom";
import { useEspacios } from "../contexto/useEspacios.js";
import EtiquetaEstado from "../componentes/EtiquetaEstado.jsx";
import EstadoVacio from "../componentes/EstadoVacio.jsx";

// Catálogo en modo lectura para visitantes y estudiantes. No muestra espacios dados de baja.
export default function CatalogoPublico() {
  const { espacios, catalogos, cargando, error } = useEspacios();
  const [idTipo, setIdTipo] = useState(null);

  if (cargando) return <p className="cat-cargando">Cargando catálogo…</p>;
  if (error) {
    return (
      <EstadoVacio simbolo="!" titulo="No se pudo cargar el catálogo">
        {error}
      </EstadoVacio>
    );
  }

  const visibles = espacios
    .filter((e) => e.estado !== "BAJA")
    .filter((e) => idTipo === null || e.id_tipo_espacio === idTipo)
    .sort((a, b) => a.codigo.localeCompare(b.codigo));

  return (
    <section>
      <div className="cat-encabezado">
        <div>
          <h1>Espacios del campus</h1>
          <p className="cat-subtitulo">Salas, laboratorios, cabinas y auditorios que se reservan por bloques.</p>
        </div>
      </div>

      <div className="cat-segmentos" role="group" aria-label="Filtrar por tipo">
        <button type="button" aria-pressed={idTipo === null} onClick={() => setIdTipo(null)}>
          Todos
        </button>
        {catalogos.tiposEspacio.map((t) => (
          <button
            key={t.id_tipo_espacio}
            type="button"
            aria-pressed={idTipo === t.id_tipo_espacio}
            onClick={() => setIdTipo(t.id_tipo_espacio)}
          >
            {t.nombre}
          </button>
        ))}
      </div>

      {visibles.length === 0 ? (
        <EstadoVacio
          titulo="No hay espacios de este tipo"
          acciones={
            <button type="button" className="cat-boton cat-boton--secundario" onClick={() => setIdTipo(null)}>
              Ver todos los espacios
            </button>
          }
        >
          Prueba con otro tipo de espacio.
        </EstadoVacio>
      ) : (
        <ul className="cat-catalogo">
          {visibles.map((espacio) => (
            <li key={espacio.id_espacio}>
              <Link to={`/espacios/${espacio.id_espacio}`} className="cat-tarjeta-espacio">
                {espacio.fotos[0] ? (
                  <img src={espacio.fotos[0].url} alt="" className="cat-tarjeta-espacio__foto" />
                ) : (
                  <div className="cat-foto-vacia cat-tarjeta-espacio__foto">{espacio.codigo}</div>
                )}
                <div className="cat-tarjeta-espacio__texto">
                  <h2>{espacio.nombre}</h2>
                  <p>
                    {espacio.pabellon} · Aforo {espacio.aforo}
                  </p>
                  {espacio.estado !== "DISPONIBLE" && <EtiquetaEstado estado={espacio.estado} />}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
