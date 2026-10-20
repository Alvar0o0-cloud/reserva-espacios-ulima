import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AccessDenied from '../pages/AccessDenied.jsx';

/** Redirige a /login sin sesión; muestra "Acceso denegado" si el rol no coincide. */
export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <AccessDenied />;
  return children;
}
