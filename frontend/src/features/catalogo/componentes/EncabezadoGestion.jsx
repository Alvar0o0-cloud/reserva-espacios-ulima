import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import EtiquetaEstado from "./EtiquetaEstado.jsx";
import ModalCambioEstado from "./ModalCambioEstado.jsx";
import { useEspacios } from "../contexto/useEspacios.js";

const claseSegunActiva = ({ isActive }) => `cat-pestana ${isActive ? "cat-pestana--activa" : ""}`;

// Migas, título y pestañas comunes a las vistas de edición de un espacio.
export default function EncabezadoGestion({ espacio, seccion }) {
  const { reservasVigentes } = useEspacios();
  const [mostrarEstado, setMostrarEstado] = useState(false);
  const base = `/encargado/espacios/${espacio.id_espacio}`;

  return (
    <>
      <nav className="cat-migas" aria-label="Ruta de navegación">
        <Link to="/encargado/espacios">Espacios</Link>
        <span aria-hidden="true">/</span>
        <span>{espacio.codigo}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{seccion}</span>
      </nav>

      <div className="cat-encabezado">
        <div>
          <h1>{espacio.nombre}</h1>
          <p className="cat-subtitulo">
            {espacio.pabellon}, piso {espacio.piso} · Aforo {espacio.aforo}
          </p>
        </div>
        <EtiquetaEstado estado={espacio.estado} />
      </div>

      <div className="cat-pestanas">
        <NavLink to={`${base}/editar`} className={claseSegunActiva}>
          Datos generales
        </NavLink>
        <NavLink to={`${base}/equipamiento`} className={claseSegunActiva}>
          Equipamiento
        </NavLink>
        <NavLink to={`${base}/horario`} className={claseSegunActiva}>
          Horario de atención
        </NavLink>
        <button type="button" className="cat-pestana" onClick={() => setMostrarEstado(true)}>
          Estado
        </button>
      </div>

      {mostrarEstado && (
        <ModalCambioEstado
          espacio={espacio}
          reservasVigentes={reservasVigentes[espacio.id_espacio] ?? 0}
          onCerrar={() => setMostrarEstado(false)}
        />
      )}
    </>
  );
}
