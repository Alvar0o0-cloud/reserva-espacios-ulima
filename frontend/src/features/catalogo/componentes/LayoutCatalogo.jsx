import { Outlet } from "react-router-dom";
import Layout from "../../../components/layout/Layout";
import AvisoFlotante from "./AvisoFlotante.jsx";

// Usa el Layout compartido del grupo (cabecera y pie comunes).
// El rol y el nombre son fijos mientras HU-1 no entregue el usuario autenticado (AuthContext).
export default function LayoutCatalogo({ rol, nombre, seccionActiva }) {
  return (
    <Layout rol={rol} nombre={nombre} seccionActiva={seccionActiva}>
      <div className="cat-app">
        <Outlet />
        <AvisoFlotante />
      </div>
    </Layout>
  );
}
