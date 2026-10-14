import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import RegisterStudent from './pages/RegisterStudent.jsx';
import RegisterManager from './pages/RegisterManager.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import Account from './pages/Account.jsx';
import AccessDenied from './pages/AccessDenied.jsx';
import AccessMessages from './pages/AccessMessages.jsx';
import NotFound from './pages/NotFound.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

export default function App() {
  return (
    <Routes>
      {/* 1.1 – 1.5: visitante */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<RegisterStudent />} />
      <Route path="/registro-encargado" element={<RegisterManager />} />
      <Route path="/recuperar" element={<ForgotPassword />} />

      {/* 1.6: estudiante */}
      <Route path="/mi-cuenta" element={<ProtectedRoute><Account /></ProtectedRoute>} />

      {/* 1.7: ruta exclusiva de encargado → un estudiante ve "Acceso denegado" */}
      <Route
        path="/bandeja"
        element={<ProtectedRoute role="ENCARGADO"><div className="p-10">Bandeja del día (pendiente)</div></ProtectedRoute>}
      />
      <Route path="/acceso-denegado" element={<AccessDenied />} />

      {/* 1.9: galería de mensajes y modales */}
      <Route path="/componentes/mensajes" element={<AccessMessages />} />

      {/* 1.8 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
