import { Outlet } from "react-router-dom";
import AvisoFlotante from "./AvisoFlotante.jsx";

// Envoltorio de estilos de HU-2 (clases cat-*). La cabecera y el pie los pone el Layout común.
export default function LayoutCatalogo() {
  return (
    <div className="cat-app">
      <Outlet />
      <AvisoFlotante />
    </div>
  );
}
