import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEspacios } from "../contexto/useEspacios.js";
import { LIMITE_CODIGO, LIMITE_DESCRIPCION, LIMITE_FOTOS, LIMITE_NOMBRE, PABELLONES } from "../constantes.js";
import { tieneErrores, validarDatosGenerales, validarUrlFoto } from "../utils/validaciones.js";
import Campo from "../componentes/Campo.jsx";
import EncabezadoGestion from "../componentes/EncabezadoGestion.jsx";
import EspacioNoEncontrado from "../componentes/EspacioNoEncontrado.jsx";

const PISOS = Array.from({ length: 15 }, (_, i) => String(i + 1));

// Los selects trabajan con texto; el servicio convierte los id a número al guardar.
function formularioVacio(catalogos) {
  return {
    codigo: "",
    nombre: "",
    id_tipo_espacio: "",
    id_sede: String(catalogos.sedes[0]?.id_sede ?? ""),
    pabellon: "",
    piso: "1",
    aforo: "",
    descripcion: "",
    fotos: [],
  };
}

function aFormulario(espacio) {
  return {
    codigo: espacio.codigo,
    nombre: espacio.nombre,
    id_tipo_espacio: String(espacio.id_tipo_espacio),
    id_sede: String(espacio.id_sede),
    pabellon: espacio.pabellon,
    piso: String(espacio.piso),
    aforo: String(espacio.aforo),
    descripcion: espacio.descripcion,
    fotos: espacio.fotos.map((f) => f.url),
  };
}

// Vista 2.3 · Nuevo espacio y edición de datos generales.
export default function FormularioEspacio() {
  const { id } = useParams();
  const { cargando, obtenerPorId } = useEspacios();

  // Se espera la carga también al crear: sin la lista no se puede validar el código único.
  if (cargando) return <p className="cat-cargando">Cargando…</p>;
  if (!id) return <FormularioDatos />;

  const espacio = obtenerPorId(id);
  if (!espacio) return <EspacioNoEncontrado />;
  // key: si cambia el espacio, el formulario se reinicia con sus datos.
  return <FormularioDatos key={espacio.id_espacio} espacio={espacio} />;
}

function FormularioDatos({ espacio }) {
  const esEdicion = Boolean(espacio);
  const { espacios, catalogos, crear, actualizarDatos, mostrarAviso } = useEspacios();
  const navegar = useNavigate();

  const [datos, setDatos] = useState(() => (espacio ? aFormulario(espacio) : formularioVacio(catalogos)));
  const [errores, setErrores] = useState({});
  const [intentoGuardar, setIntentoGuardar] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [urlFoto, setUrlFoto] = useState("");
  const [errorFoto, setErrorFoto] = useState(null);

  const validar = (valores) => validarDatosGenerales(valores, espacios, catalogos, espacio?.id_espacio ?? null);

  // Tras el primer intento de guardar, los errores se recalculan mientras se escribe.
  function actualizarCampos(cambios) {
    const nuevos = { ...datos, ...cambios };
    setDatos(nuevos);
    if (intentoGuardar) setErrores(validar(nuevos));
  }

  function elegirPabellon(nombre) {
    const pabellon = PABELLONES.find((p) => p.nombre === nombre);
    const cambios = { pabellon: nombre };
    // Ayuda: si el código está vacío, se propone la letra del pabellón.
    if (pabellon && !datos.codigo.trim()) cambios.codigo = `${pabellon.prefijo}-`;
    actualizarCampos(cambios);
  }

  function agregarFoto() {
    const url = urlFoto.trim();
    const mensaje = validarUrlFoto(url, datos.fotos);
    if (mensaje) {
      setErrorFoto(mensaje);
      return;
    }
    actualizarCampos({ fotos: [...datos.fotos, url] });
    setUrlFoto("");
    setErrorFoto(null);
  }

  // Cambia el orden de una foto (FOTO_ESPACIO.orden): la primera es la principal.
  function moverFoto(indice, desplazamiento) {
    const fotos = [...datos.fotos];
    const destino = indice + desplazamiento;
    [fotos[indice], fotos[destino]] = [fotos[destino], fotos[indice]];
    actualizarCampos({ fotos });
  }

  const quitarFoto = (url) => actualizarCampos({ fotos: datos.fotos.filter((f) => f !== url) });

  async function guardar(e) {
    e.preventDefault();
    setIntentoGuardar(true);
    const encontrados = validar(datos);
    setErrores(encontrados);
    if (tieneErrores(encontrados)) return;

    setGuardando(true);
    try {
      if (esEdicion) {
        const actualizado = await actualizarDatos(espacio.id_espacio, datos);
        mostrarAviso("exito", `Se guardaron los cambios de ${actualizado.codigo}.`);
        navegar("/encargado/espacios");
      } else {
        const nuevo = await crear(datos);
        mostrarAviso("exito", `${nuevo.codigo} se creó. Ahora registra su equipamiento.`);
        navegar(`/encargado/espacios/${nuevo.id_espacio}/equipamiento`);
      }
    } catch (err) {
      // Si la capa de datos rechaza algo (por ejemplo, código repetido), se muestra junto al campo.
      if (err.errores) setErrores(err.errores);
      else mostrarAviso("error", err.message);
      setGuardando(false);
    }
  }

  const mensajesError = Object.values(errores);

  return (
    <section>
      {esEdicion ? (
        <EncabezadoGestion espacio={espacio} seccion="Datos generales" />
      ) : (
        <>
          <nav className="cat-migas" aria-label="Ruta de navegación">
            <Link to="/encargado/espacios">Espacios</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Nuevo espacio</span>
          </nav>
          <div className="cat-encabezado">
            <h1>Nuevo espacio</h1>
          </div>
        </>
      )}

      <div className="cat-rejilla-lateral">
        <form className="cat-tarjeta" onSubmit={guardar} noValidate>
          {mensajesError.length > 0 && (
            <div className="cat-alerta cat-alerta--error" role="alert">
              <strong>
                Revisa {mensajesError.length} {mensajesError.length === 1 ? "campo" : "campos"}.
              </strong>{" "}
              {mensajesError.join(" ")}
            </div>
          )}

          <h2 className="cat-tarjeta__titulo">Identificación y ubicación</h2>
          <div className="cat-fila-campos cat-fila-campos--3">
            <Campo id="codigo" etiqueta="Código" error={errores.codigo} ayuda="Letra del pabellón y tres dígitos.">
              <input
                id="codigo"
                value={datos.codigo}
                maxLength={LIMITE_CODIGO}
                placeholder="E-203"
                aria-invalid={Boolean(errores.codigo)}
                onChange={(e) => actualizarCampos({ codigo: e.target.value.toUpperCase() })}
              />
            </Campo>
            <Campo id="nombre" etiqueta="Nombre" error={errores.nombre} className="cat-campo--doble">
              <input
                id="nombre"
                value={datos.nombre}
                maxLength={LIMITE_NOMBRE}
                placeholder="Sala de Estudio Grupal E-203"
                aria-invalid={Boolean(errores.nombre)}
                onChange={(e) => actualizarCampos({ nombre: e.target.value })}
              />
            </Campo>
          </div>

          <div className="cat-fila-campos cat-fila-campos--3">
            <Campo id="tipo" etiqueta="Tipo" error={errores.id_tipo_espacio}>
              <select
                id="tipo"
                value={datos.id_tipo_espacio}
                aria-invalid={Boolean(errores.id_tipo_espacio)}
                onChange={(e) => actualizarCampos({ id_tipo_espacio: e.target.value })}
              >
                <option value="">Elige un tipo</option>
                {catalogos.tiposEspacio.map((t) => (
                  <option key={t.id_tipo_espacio} value={t.id_tipo_espacio}>
                    {t.nombre}
                  </option>
                ))}
              </select>
            </Campo>
            <Campo id="sede" etiqueta="Sede" error={errores.id_sede}>
              <select
                id="sede"
                value={datos.id_sede}
                aria-invalid={Boolean(errores.id_sede)}
                onChange={(e) => actualizarCampos({ id_sede: e.target.value })}
              >
                {catalogos.sedes.map((s) => (
                  <option key={s.id_sede} value={s.id_sede}>
                    {s.nombre}
                  </option>
                ))}
              </select>
            </Campo>
            <Campo id="pabellon" etiqueta="Pabellón" error={errores.pabellon}>
              <select
                id="pabellon"
                value={datos.pabellon}
                aria-invalid={Boolean(errores.pabellon)}
                onChange={(e) => elegirPabellon(e.target.value)}
              >
                <option value="">Elige un pabellón</option>
                {PABELLONES.map((p) => (
                  <option key={p.nombre}>{p.nombre}</option>
                ))}
              </select>
            </Campo>
          </div>

          <div className="cat-fila-campos cat-fila-campos--3">
            <Campo id="piso" etiqueta="Piso" error={errores.piso}>
              <select id="piso" value={datos.piso} onChange={(e) => actualizarCampos({ piso: e.target.value })}>
                {PISOS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </Campo>
            <Campo id="aforo" etiqueta="Aforo" error={errores.aforo} ayuda="Personas que caben a la vez.">
              <input
                id="aforo"
                type="number"
                min={1}
                max={500}
                inputMode="numeric"
                value={datos.aforo}
                aria-invalid={Boolean(errores.aforo)}
                onChange={(e) => actualizarCampos({ aforo: e.target.value })}
              />
            </Campo>
          </div>

          <Campo
            id="descripcion"
            etiqueta="Descripción"
            error={errores.descripcion}
            ayuda={`${datos.descripcion.length} de ${LIMITE_DESCRIPCION} caracteres.`}
          >
            <textarea
              id="descripcion"
              rows={3}
              value={datos.descripcion}
              aria-invalid={Boolean(errores.descripcion)}
              placeholder="Sala con pizarra acrílica y mesa de trabajo para seis personas."
              onChange={(e) => actualizarCampos({ descripcion: e.target.value })}
            />
          </Campo>

          <h2 className="cat-tarjeta__titulo">Galería de fotografías</h2>
          <p className="cat-texto-secundario">
            Pega la dirección web de cada imagen (hasta {LIMITE_FOTOS}). La primera es la foto principal. La carga
            de archivos no forma parte del alcance del proyecto.
          </p>
          {datos.fotos.length > 0 && (
            <ul className="cat-galeria-edicion">
              {datos.fotos.map((url, i) => (
                <li key={url}>
                  <img src={url} alt={`Fotografía ${i + 1}`} />
                  <div className="cat-galeria-edicion__acciones">
                    <button
                      type="button"
                      className="cat-boton-icono"
                      onClick={() => moverFoto(i, -1)}
                      disabled={i === 0}
                      aria-label={`Mover la fotografía ${i + 1} antes`}
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="cat-boton-icono"
                      onClick={() => moverFoto(i, 1)}
                      disabled={i === datos.fotos.length - 1}
                      aria-label={`Mover la fotografía ${i + 1} después`}
                    >
                      →
                    </button>
                    <button
                      type="button"
                      className="cat-boton-icono"
                      onClick={() => quitarFoto(url)}
                      aria-label={`Quitar la fotografía ${i + 1}`}
                    >
                      ✕
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className={`cat-campo ${errorFoto || errores.fotos ? "cat-campo--error" : ""}`}>
            <label htmlFor="url-foto">Dirección de la imagen</label>
            <div className="cat-fila-accion">
              <input
                id="url-foto"
                type="url"
                placeholder="https://…"
                value={urlFoto}
                onChange={(e) => {
                  setUrlFoto(e.target.value);
                  setErrorFoto(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    agregarFoto();
                  }
                }}
              />
              <button type="button" className="cat-boton cat-boton--secundario" onClick={agregarFoto}>
                + Agregar fotografía
              </button>
            </div>
            {(errorFoto || errores.fotos) && <p className="cat-campo__error">{errorFoto || errores.fotos}</p>}
          </div>

          <div className="cat-pie-formulario">
            <Link to="/encargado/espacios" className="cat-boton cat-boton--secundario">
              Cancelar
            </Link>
            <button type="submit" className="cat-boton cat-boton--primario" disabled={guardando}>
              {guardando ? "Guardando…" : esEdicion ? "Guardar cambios" : "Guardar espacio"}
            </button>
          </div>
        </form>

        <aside className="cat-tarjeta cat-tarjeta--lateral">
          <h2 className="cat-tarjeta__titulo">Siguientes pasos</h2>
          {esEdicion ? (
            <ul className="cat-lista-enlaces">
              <li>
                <Link to={`/encargado/espacios/${espacio.id_espacio}/equipamiento`}>Equipamiento del espacio</Link>
              </li>
              <li>
                <Link to={`/encargado/espacios/${espacio.id_espacio}/horario`}>Horario de atención</Link>
              </li>
              <li>
                <Link to={`/espacios/${espacio.id_espacio}`}>Ver ficha pública</Link>
              </li>
            </ul>
          ) : (
            <p>Después de guardar podrás configurar el equipamiento y el horario de atención del espacio.</p>
          )}
          <p className="cat-texto-secundario">
            El código debe ser único dentro de la sede y empezar con la letra del pabellón.
          </p>
        </aside>
      </div>
    </section>
  );
}
