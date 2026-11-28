import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import AccesoDenegado from "../features/acceso/pages/AccessDenied.jsx";

// Protege un grupo de rutas.
// Sin sesión -> /login (y luego vuelve a la página pedida). Rol distinto -> Acceso denegado.
export default function RutaProtegida({ roles }) {
  const { usuario } = useAuth();
  const ubicacion = useLocation();

  if (!usuario) return <Navigate to="/login" replace state={{ desde: ubicacion.pathname + ubicacion.search }} />;
  if (roles && !roles.includes(usuario.rol)) return <AccesoDenegado />;
  return <Outlet />;
}
