import { Link } from "react-router-dom";
import EstadoVacio from "./EstadoVacio.jsx";

export default function EspacioNoEncontrado({ volverA = "/encargado/espacios" }) {
  return (
    <EstadoVacio
      simbolo="404"
      titulo="No encontramos este espacio"
      acciones={
        <Link to={volverA} className="cat-boton cat-boton--primario">
          Volver al listado
        </Link>
      }
    >
      Puede que haya sido eliminado o que la dirección haya cambiado.
    </EstadoVacio>
  );
}
