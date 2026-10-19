import { useState } from "react";
import { Link } from "react-router-dom";
import { useEspacios } from "../contexto/useEspacios.js";
import { ESTADOS, PABELLONES } from "../constantes.js";
import EtiquetaEstado from "../componentes/EtiquetaEstado.jsx";
import EstadoVacio from "../componentes/EstadoVacio.jsx";
import ModalCambioEstado from "../componentes/ModalCambioEstado.jsx";
import ModalConfirmacion from "../componentes/ModalConfirmacion.jsx";

const FILTROS_INICIALES = { idTipo: "", estado: "", pabellon: "" };

// Vista 2.1 / 2.2 · Listado de espacios de la sede (rol encargado).
export default function ListadoEspacios() {
  const { espacios, catalogos, reservasVigentes, reservasTotales, cargando, error, eliminar, mostrarAviso } =
    useEspacios();
  const [idSedeElegida, setIdSedeElegida] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [espacioParaEstado, setEspacioParaEstado] = useState(null);
  const [espacioParaEliminar, setEspacioParaEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  if (cargando) return <p className="cat-cargando">Cargando espacios…</p>;
  if (error) {
    return (
      <EstadoVacio simbolo="!" titulo="No se pudo cargar el catálogo">
        {error}
      </EstadoVacio>
    );
  }

  // Por defecto, la primera sede. Cuando HU-1 entregue el usuario, será su id_sede_asignada.
  const idSede = idSedeElegida ?? catalogos.sedes[0]?.id_sede;
  const nombreSede = catalogos.sedes.find((s) => s.id_sede === idSede)?.nombre ?? "la sede";
  const espaciosDeLaSede = espacios.filter((e) => e.id_sede === idSede);
  const texto = busqueda.trim().toLowerCase();
  const resultado = espaciosDeLaSede
    .filter((e) => !filtros.idTipo || e.id_tipo_espacio === Number(filtros.idTipo))
    .filter((e) => !filtros.estado || e.estado === filtros.estado)
    .filter((e) => !filtros.pabellon || e.pabellon === filtros.pabellon)
    .filter((e) => !texto || e.codigo.toLowerCase().includes(texto) || e.nombre.toLowerCase().includes(texto))
    .sort((a, b) => a.codigo.localeCompare(b.codigo));

  const nombreTipo = (id) => catalogos.tiposEspacio.find((t) => t.id_tipo_espacio === Number(id))?.nombre;
  const filtrosActivos = [
    filtros.idTipo && { clave: "idTipo", texto: `Tipo: ${nombreTipo(filtros.idTipo)}` },
    filtros.estado && { clave: "estado", texto: `Estado: ${ESTADOS[filtros.estado].etiqueta}` },
    filtros.pabellon && { clave: "pabellon", texto: `Pabellón: ${filtros.pabellon}` },
    texto && { clave: "busqueda", texto: `Búsqueda: ${busqueda.trim()}` },
  ].filter(Boolean);

  const cambiarFiltro = (clave, valor) => setFiltros((actuales) => ({ ...actuales, [clave]: valor }));
  const quitarFiltro = (clave) => (clave === "busqueda" ? setBusqueda("") : cambiarFiltro(clave, ""));
  const limpiarTodo = () => {
    setBusqueda("");
    setFiltros(FILTROS_INICIALES);
  };

  async function confirmarEliminacion() {
    setEliminando(true);
    try {
      await eliminar(espacioParaEliminar.id_espacio);
      mostrarAviso("exito", `Se eliminó ${espacioParaEliminar.codigo} del catálogo.`);
    } catch (e) {
      mostrarAviso("error", e.message);
    } finally {
      setEliminando(false);
      setEspacioParaEliminar(null);
    }
  }

  return (
    <section>
      <div className="cat-encabezado">
        <div>
          <h1>Espacios</h1>
          <p className="cat-subtitulo">
            {espaciosDeLaSede.length} {espaciosDeLaSede.length === 1 ? "espacio" : "espacios"} en {nombreSede}
          </p>
        </div>
        <Link to="/encargado/espacios/nuevo" className="cat-boton cat-boton--primario">
          + Nuevo espacio
        </Link>
      </div>

      <div className="cat-barra-filtros">
        <input
          type="search"
          className="cat-buscador"
          placeholder="Buscar por código o nombre…"
          aria-label="Buscar por código o nombre"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <select aria-label="Sede" value={idSede ?? ""} onChange={(e) => setIdSedeElegida(Number(e.target.value))}>
          {catalogos.sedes.map((s) => (
            <option key={s.id_sede} value={s.id_sede}>
              {s.nombre}
            </option>
          ))}
        </select>
        <select aria-label="Tipo" value={filtros.idTipo} onChange={(e) => cambiarFiltro("idTipo", e.target.value)}>
          <option value="">Tipo: todos</option>
          {catalogos.tiposEspacio.map((t) => (
            <option key={t.id_tipo_espacio} value={t.id_tipo_espacio}>
              {t.nombre}
            </option>
          ))}
        </select>
        <select aria-label="Estado" value={filtros.estado} onChange={(e) => cambiarFiltro("estado", e.target.value)}>
          <option value="">Estado: todos</option>
          {Object.entries(ESTADOS).map(([clave, { etiqueta }]) => (
            <option key={clave} value={clave}>
              {etiqueta}
            </option>
          ))}
        </select>
        <select
          aria-label="Pabellón"
          value={filtros.pabellon}
          onChange={(e) => cambiarFiltro("pabellon", e.target.value)}
        >
          <option value="">Pabellón: todos</option>
          {PABELLONES.map((p) => (
            <option key={p.nombre}>{p.nombre}</option>
          ))}
        </select>
      </div>

      {filtrosActivos.length > 0 && (
        <div className="cat-chips">
          <span>Filtros activos:</span>
          {filtrosActivos.map((f) => (
            <button
              key={f.clave}
              type="button"
              className="cat-chip"
              onClick={() => quitarFiltro(f.clave)}
              aria-label={`Quitar filtro ${f.texto}`}
            >
              {f.texto} <span aria-hidden="true">✕</span>
            </button>
          ))}
          <button type="button" className="cat-boton cat-boton--texto" onClick={limpiarTodo}>
            Limpiar todo
          </button>
        </div>
      )}

      {espaciosDeLaSede.length === 0 ? (
        <EstadoVacio
          titulo="Aún no hay espacios en esta sede"
          acciones={
            <Link to="/encargado/espacios/nuevo" className="cat-boton cat-boton--primario">
              + Nuevo espacio
            </Link>
          }
        >
          Registra el primer espacio para que los estudiantes puedan reservarlo.
        </EstadoVacio>
      ) : resultado.length === 0 ? (
        <EstadoVacio
          titulo="Sin resultados para estos filtros"
          acciones={
            <>
              <button type="button" className="cat-boton cat-boton--secundario" onClick={limpiarTodo}>
                Limpiar filtros
              </button>
              <Link to="/encargado/espacios/nuevo" className="cat-boton cat-boton--primario">
                + Nuevo espacio
              </Link>
            </>
          }
        >
          Ningún espacio de {nombreSede} coincide con {filtrosActivos.map((f) => f.texto).join(", ")}.
        </EstadoVacio>
      ) : (
        <div className="cat-tabla-contenedor">
          <table className="cat-tabla">
            <thead>
              <tr>
                <th scope="col">Código</th>
                <th scope="col">Nombre y ubicación</th>
                <th scope="col">Tipo</th>
                <th scope="col" className="cat-num">
                  Aforo
                </th>
                <th scope="col">Estado</th>
                <th scope="col" className="cat-num" title="Reservas vigentes">
                  Reservas
                </th>
                <th scope="col">
                  <span className="cat-solo-lector">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {resultado.map((espacio) => {
                const id = espacio.id_espacio;
                const registradas = reservasTotales[id] ?? 0;
                return (
                  <tr key={id}>
                    <td className="cat-codigo">
                      {espacio.estado === "BAJA" ? (
                        espacio.codigo
                      ) : (
                        <Link to={`/espacios/${id}`} title="Ver ficha pública">
                          {espacio.codigo}
                        </Link>
                      )}
                    </td>
                    <td className="cat-celda-nombre">
                      {espacio.nombre}
                      <span className="cat-celda-nombre__ubicacion">
                        {espacio.pabellon}, piso {espacio.piso}
                      </span>
                    </td>
                    <td className="cat-celda-tipo">{espacio.tipo}</td>
                    <td className="cat-num">{espacio.aforo}</td>
                    <td>
                      <EtiquetaEstado estado={espacio.estado} />
                    </td>
                    <td className="cat-num">{reservasVigentes[id] ?? 0}</td>
                    <td>
                      <div className="cat-acciones">
                        <Link to={`/encargado/espacios/${id}/editar`} className="cat-boton cat-boton--chico">
                          Editar
                        </Link>
                        <button
                          type="button"
                          className="cat-boton cat-boton--chico"
                          onClick={() => setEspacioParaEstado(espacio)}
                        >
                          Estado
                        </button>
                        <button
                          type="button"
                          className="cat-boton cat-boton--chico cat-boton--peligro-texto"
                          onClick={() => setEspacioParaEliminar(espacio)}
                          disabled={registradas > 0}
                          title={registradas > 0 ? "Tiene reservas registradas: puedes darlo de baja" : undefined}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {espacioParaEstado && (
        <ModalCambioEstado
          espacio={espacioParaEstado}
          reservasVigentes={reservasVigentes[espacioParaEstado.id_espacio] ?? 0}
          onCerrar={() => setEspacioParaEstado(null)}
        />
      )}

      {espacioParaEliminar && (
        <ModalConfirmacion
          titulo={`¿Eliminar ${espacioParaEliminar.codigo}?`}
          textoConfirmar="Eliminar espacio"
          peligro
          procesando={eliminando}
          onConfirmar={confirmarEliminacion}
          onCancelar={() => setEspacioParaEliminar(null)}
        >
          <p>
            Se eliminará <strong>{espacioParaEliminar.nombre}</strong> con sus fotografías, su equipamiento y su
            horario. Esta acción no se puede deshacer.
          </p>
          <p className="cat-texto-secundario">Si solo quieres retirarlo del catálogo, cambia su estado a «De baja».</p>
        </ModalConfirmacion>
      )}
    </section>
  );
}
