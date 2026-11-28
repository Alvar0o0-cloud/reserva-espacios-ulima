import { useState } from "react";
import { useParams } from "react-router-dom";
import { useEspacios } from "../contexto/useEspacios.js";
import { LIMITE_NOMBRE_EQUIPAMIENTO } from "../constantes.js";
import { tieneErrores, validarEquipamiento } from "../utils/validaciones.js";
import EncabezadoGestion from "../componentes/EncabezadoGestion.jsx";
import EspacioNoEncontrado from "../componentes/EspacioNoEncontrado.jsx";
import EstadoVacio from "../componentes/EstadoVacio.jsx";

// ESPACIO_EQUIPAMIENTO + nombre de EQUIPAMIENTO -> filas editables { nombre, cantidad }
const aFilas = (equipamiento) => equipamiento.map((f) => ({ nombre: f.nombre, cantidad: String(f.cantidad) }));

// Vista 2.4 · Equipamiento del espacio como listado editable.
export default function EquipamientoEspacio() {
  const { id } = useParams();
  const { cargando, obtenerPorId } = useEspacios();
  if (cargando) return <p className="cat-cargando">Cargando espacio…</p>;
  const espacio = obtenerPorId(id);
  if (!espacio) return <EspacioNoEncontrado />;
  return <EditorEquipamiento key={espacio.id_espacio} espacio={espacio} />;
}

function EditorEquipamiento({ espacio }) {
  const { catalogos, actualizarEquipamiento, mostrarAviso } = useEspacios();
  const [filas, setFilas] = useState(() => aFilas(espacio.equipamiento));
  const [errores, setErrores] = useState({});
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevaCantidad, setNuevaCantidad] = useState("1");
  const [errorNuevo, setErrorNuevo] = useState(null);
  const [guardando, setGuardando] = useState(false);

  const hayCambios = JSON.stringify(filas) !== JSON.stringify(aFilas(espacio.equipamiento));
  const usados = new Set(filas.map((f) => f.nombre.trim().toLowerCase()));
  // Sugerencias: ítems de la tabla EQUIPAMIENTO que este espacio aún no tiene.
  const sugerencias = catalogos.equipamientos.filter((e) => !usados.has(e.nombre.toLowerCase()));

  function agregar(e) {
    e.preventDefault();
    const candidatas = [...filas, { nombre: nuevoNombre.trim(), cantidad: nuevaCantidad }];
    const error = validarEquipamiento(candidatas)[candidatas.length - 1];
    if (error) {
      setErrorNuevo(error);
      return;
    }
    setFilas(candidatas);
    setNuevoNombre("");
    setNuevaCantidad("1");
    setErrorNuevo(null);
  }

  function cambiarCantidad(indice, cantidad) {
    setFilas((actuales) => actuales.map((f, i) => (i === indice ? { ...f, cantidad } : f)));
    setErrores({});
  }

  function quitar(indice) {
    setFilas((actuales) => actuales.filter((_, i) => i !== indice));
    setErrores({});
  }

  function descartar() {
    setFilas(aFilas(espacio.equipamiento));
    setErrores({});
  }

  async function guardar() {
    const encontrados = validarEquipamiento(filas);
    setErrores(encontrados);
    if (tieneErrores(encontrados)) return;
    setGuardando(true);
    try {
      const actualizado = await actualizarEquipamiento(espacio.id_espacio, filas);
      setFilas(aFilas(actualizado.equipamiento));
      mostrarAviso("exito", `Se guardó el equipamiento de ${espacio.codigo} (${filas.length} ítems).`);
    } catch (err) {
      if (err.errores) setErrores(err.errores);
      else mostrarAviso("error", err.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section>
      <EncabezadoGestion espacio={espacio} seccion="Equipamiento" />

      <div className="cat-rejilla-lateral">
        <div className="cat-tarjeta">
          <div className="cat-tarjeta__cabecera">
            <h2 className="cat-tarjeta__titulo">Equipamiento de {espacio.codigo}</h2>
            <span className="cat-texto-secundario">
              {filas.length} {filas.length === 1 ? "ítem registrado" : "ítems registrados"}
            </span>
          </div>

          {filas.length === 0 ? (
            <EstadoVacio simbolo="⌗" titulo="Sin equipamiento registrado">
              Agrega los equipos y el mobiliario con los que cuenta este espacio.
            </EstadoVacio>
          ) : (
            <div className="cat-tabla-contenedor">
              <table className="cat-tabla">
                <thead>
                  <tr>
                    <th scope="col">Ítem</th>
                    <th scope="col" className="cat-num">
                      Cantidad
                    </th>
                    <th scope="col">
                      <span className="cat-solo-lector">Acciones</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filas.map((fila, i) => (
                    <tr key={fila.nombre} className={errores[i] ? "cat-fila--error" : ""}>
                      <td>
                        {fila.nombre}
                        {errores[i] && <p className="cat-campo__error">{errores[i]}</p>}
                      </td>
                      <td className="cat-num">
                        <input
                          type="number"
                          className="cat-input-cantidad"
                          min={1}
                          max={999}
                          value={fila.cantidad}
                          aria-label={`Cantidad de ${fila.nombre}`}
                          aria-invalid={Boolean(errores[i])}
                          onChange={(e) => cambiarCantidad(i, e.target.value)}
                        />
                      </td>
                      <td className="cat-num">
                        <button
                          type="button"
                          className="cat-boton cat-boton--texto cat-boton--peligro-texto"
                          onClick={() => quitar(i)}
                          aria-label={`Eliminar ${fila.nombre}`}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <form className="cat-agregar-item" onSubmit={agregar} noValidate>
            <div className={`cat-campo ${errorNuevo ? "cat-campo--error" : ""}`}>
              <label htmlFor="nuevo-item">Nuevo ítem</label>
              <input
                id="nuevo-item"
                list="items-sugeridos"
                placeholder="Proyector, micrófonos…"
                value={nuevoNombre}
                maxLength={LIMITE_NOMBRE_EQUIPAMIENTO}
                onChange={(e) => {
                  setNuevoNombre(e.target.value);
                  setErrorNuevo(null);
                }}
              />
              <datalist id="items-sugeridos">
                {sugerencias.map((s) => (
                  <option key={s.id_equipamiento} value={s.nombre} />
                ))}
              </datalist>
              {errorNuevo && <p className="cat-campo__error">{errorNuevo}</p>}
            </div>
            <div className="cat-campo">
              <label htmlFor="nueva-cantidad">Cantidad</label>
              <input
                id="nueva-cantidad"
                type="number"
                min={1}
                max={999}
                className="cat-input-cantidad"
                value={nuevaCantidad}
                onChange={(e) => {
                  setNuevaCantidad(e.target.value);
                  setErrorNuevo(null);
                }}
              />
            </div>
            <button type="submit" className="cat-boton cat-boton--secundario">
              Agregar ítem
            </button>
          </form>

          <div className="cat-pie-formulario">
            <button
              type="button"
              className="cat-boton cat-boton--secundario"
              onClick={descartar}
              disabled={!hayCambios || guardando}
            >
              Descartar
            </button>
            <button
              type="button"
              className="cat-boton cat-boton--primario"
              onClick={guardar}
              disabled={!hayCambios || guardando}
            >
              {guardando ? "Guardando…" : "Guardar equipamiento"}
            </button>
          </div>
        </div>

        <aside className="cat-tarjeta cat-tarjeta--lateral">
          <h2 className="cat-tarjeta__titulo">Para qué sirve</h2>
          <p>
            El equipamiento registrado alimenta los filtros de búsqueda de los estudiantes y se muestra en la ficha
            pública del espacio.
          </p>
          <p className="cat-texto-secundario">
            Si escribes un ítem que no está en la lista de sugerencias, se agrega al catálogo general de equipamiento.
          </p>
          {hayCambios && <p className="cat-alerta cat-alerta--info">Tienes cambios sin guardar.</p>}
        </aside>
      </div>
    </section>
  );
}
