import { useState } from "react";
import { useParams } from "react-router-dom";
import { useEspacios } from "../contexto/useEspacios.js";
import { DIAS_SEMANA, DURACIONES_BLOQUE } from "../constantes.js";
import { aMinutos, contarBloquesSemana, etiquetaDia, generarBloques } from "../utils/horario.js";
import { tieneErrores, validarHorario } from "../utils/validaciones.js";
import EncabezadoGestion from "../componentes/EncabezadoGestion.jsx";
import EspacioNoEncontrado from "../componentes/EspacioNoEncontrado.jsx";

const DIAS_HABILES = ["MARTES", "MIERCOLES", "JUEVES", "VIERNES"];

// Vista 2.5 · Horario de atención por día (filas de HORARIO_ATENCION) y duración del bloque.
export default function HorarioEspacio() {
  const { id } = useParams();
  const { cargando, obtenerPorId } = useEspacios();
  if (cargando) return <p className="cat-cargando">Cargando espacio…</p>;
  const espacio = obtenerPorId(id);
  if (!espacio) return <EspacioNoEncontrado />;
  return <EditorHorario key={espacio.id_espacio} espacio={espacio} />;
}

function EditorHorario({ espacio }) {
  const { actualizarHorario, mostrarAviso, reservasVigentes } = useEspacios();
  const [horario, setHorario] = useState(() => structuredClone(espacio.horario));
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [diaVista, setDiaVista] = useState(() => espacio.horario.find((f) => f.activo)?.dia_semana ?? "LUNES");

  const hayCambios = JSON.stringify(horario) !== JSON.stringify(espacio.horario);
  const vigentes = reservasVigentes[espacio.id_espacio] ?? 0;

  function cambiarDia(dia, cambios) {
    setHorario((filas) => filas.map((f) => (f.dia_semana === dia ? { ...f, ...cambios } : f)));
    setErrores({});
  }

  function alternarDia(fila) {
    if (fila.activo) {
      cambiarDia(fila.dia_semana, { activo: false });
    } else {
      // Al abrir un día sin horas, se propone un horario base editable.
      cambiarDia(fila.dia_semana, {
        activo: true,
        hora_apertura: fila.hora_apertura ?? "08:00",
        hora_cierre: fila.hora_cierre ?? "18:00",
      });
    }
  }

  function copiarLunes() {
    setHorario((filas) => {
      const lunes = filas.find((f) => f.dia_semana === "LUNES");
      const { activo, hora_apertura, hora_cierre, duracion_bloque } = lunes;
      return filas.map((f) =>
        DIAS_HABILES.includes(f.dia_semana) ? { ...f, activo, hora_apertura, hora_cierre, duracion_bloque } : f,
      );
    });
    setErrores({});
  }

  async function guardar() {
    const encontrados = validarHorario(horario);
    setErrores(encontrados);
    if (tieneErrores(encontrados)) return;
    setGuardando(true);
    try {
      const actualizado = await actualizarHorario(espacio.id_espacio, horario);
      setHorario(structuredClone(actualizado.horario));
      mostrarAviso(
        "exito",
        `Horario de ${espacio.codigo} guardado: ${contarBloquesSemana(actualizado.horario)} bloques por semana.`,
      );
    } catch (err) {
      if (err.errores) setErrores(err.errores);
      else mostrarAviso("error", err.message);
    } finally {
      setGuardando(false);
    }
  }

  const filaVista = horario.find((f) => f.dia_semana === diaVista);
  const bloques = filaVista?.activo
    ? generarBloques(filaVista.hora_apertura, filaVista.hora_cierre, filaVista.duracion_bloque)
    : [];
  const nombreVista = etiquetaDia(diaVista).toLowerCase();
  const minutosSobrantes =
    bloques.length > 0
      ? aMinutos(filaVista.hora_cierre) -
        aMinutos(filaVista.hora_apertura) -
        bloques.length * Number(filaVista.duracion_bloque)
      : 0;

  return (
    <section>
      <EncabezadoGestion espacio={espacio} seccion="Horario de atención" />

      <div className="cat-rejilla-lateral">
        <div className="cat-tarjeta">
          <div className="cat-tarjeta__cabecera">
            <h2 className="cat-tarjeta__titulo">Horario de atención de {espacio.codigo}</h2>
            <button type="button" className="cat-boton cat-boton--texto" onClick={copiarLunes}>
              Copiar el lunes a martes–viernes
            </button>
          </div>

          {errores.general && (
            <div className="cat-alerta cat-alerta--error" role="alert">
              {errores.general}
            </div>
          )}

          <div className="cat-tabla-contenedor">
            <table className="cat-tabla cat-tabla--horario">
              <thead>
                <tr>
                  <th scope="col">Día</th>
                  <th scope="col">Apertura</th>
                  <th scope="col">Cierre</th>
                  <th scope="col">Duración del bloque</th>
                </tr>
              </thead>
              <tbody>
                {horario.map((fila) => {
                  const dia = fila.dia_semana;
                  const nombre = etiquetaDia(dia);
                  return (
                    <tr key={dia} className={errores[dia] ? "cat-fila--error" : ""}>
                      <td>
                        <label className="cat-check">
                          <input type="checkbox" checked={fila.activo} onChange={() => alternarDia(fila)} />
                          {nombre}
                        </label>
                        {errores[dia] && <p className="cat-campo__error">{errores[dia]}</p>}
                      </td>
                      {fila.activo ? (
                        <>
                          <td>
                            <input
                              type="time"
                              value={fila.hora_apertura ?? ""}
                              aria-label={`Apertura del ${nombre.toLowerCase()}`}
                              onChange={(e) => cambiarDia(dia, { hora_apertura: e.target.value })}
                            />
                          </td>
                          <td>
                            <input
                              type="time"
                              value={fila.hora_cierre ?? ""}
                              aria-label={`Cierre del ${nombre.toLowerCase()}`}
                              onChange={(e) => cambiarDia(dia, { hora_cierre: e.target.value })}
                            />
                          </td>
                          <td>
                            <select
                              value={fila.duracion_bloque}
                              aria-label={`Duración del bloque del ${nombre.toLowerCase()}`}
                              onChange={(e) => cambiarDia(dia, { duracion_bloque: Number(e.target.value) })}
                            >
                              {DURACIONES_BLOQUE.map((min) => (
                                <option key={min} value={min}>
                                  {min} minutos
                                </option>
                              ))}
                            </select>
                          </td>
                        </>
                      ) : (
                        <td colSpan={3} className="cat-texto-secundario">
                          Cerrado
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="cat-pie-formulario">
            <button
              type="button"
              className="cat-boton cat-boton--secundario"
              onClick={() => {
                setHorario(structuredClone(espacio.horario));
                setErrores({});
              }}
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
              {guardando ? "Guardando…" : "Guardar horario"}
            </button>
          </div>
        </div>

        <aside className="cat-tarjeta cat-tarjeta--lateral">
          <div className="cat-tarjeta__cabecera">
            <h2 className="cat-tarjeta__titulo">Vista previa</h2>
            <select aria-label="Día de la vista previa" value={diaVista} onChange={(e) => setDiaVista(e.target.value)}>
              {DIAS_SEMANA.map((d) => (
                <option key={d.clave} value={d.clave}>
                  {d.etiqueta}
                </option>
              ))}
            </select>
          </div>

          {bloques.length > 0 ? (
            <>
              <p>
                <strong>{bloques.length} bloques</strong> el {nombreVista}, de {filaVista.hora_apertura} a{" "}
                {filaVista.hora_cierre}.
              </p>
              <ul className="cat-bloques">
                {bloques.map((b) => (
                  <li key={b.hora_inicio}>
                    {b.hora_inicio}–{b.hora_fin}
                  </li>
                ))}
              </ul>
              {minutosSobrantes > 0 && (
                <p className="cat-alerta cat-alerta--advertencia">
                  Quedan {minutosSobrantes} minutos al final que no forman un bloque completo.
                </p>
              )}
            </>
          ) : (
            <p className="cat-texto-secundario">
              {filaVista?.activo ? "Este rango no genera bloques." : `El ${nombreVista} el espacio está cerrado.`}
            </p>
          )}

          <p className="cat-texto-secundario">
            Total semanal: {contarBloquesSemana(horario)} bloques. Al guardar, los bloques quedan disponibles para
            reserva.
          </p>
          {vigentes > 0 && hayCambios && (
            <p className="cat-alerta cat-alerta--info">
              Las {vigentes} reservas vigentes no se modifican: el nuevo horario aplica a los bloques futuros.
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}
