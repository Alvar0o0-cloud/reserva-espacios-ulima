import { HashRouter, Route, Routes } from 'react-router-dom';

import Layout, { Contenedor } from './components/layout/Layout.jsx';
import RutaProtegida from './components/RutaProtegida.jsx';

// HU-1 · Cuenta y acceso
import Landing from './features/acceso/pages/Landing.jsx';
import Login from './features/acceso/pages/Login.jsx';
import RegisterStudent from './features/acceso/pages/RegisterStudent.jsx';
import RegisterManager from './features/acceso/pages/RegisterManager.jsx';
import ForgotPassword from './features/acceso/pages/ForgotPassword.jsx';
import Account from './features/acceso/pages/Account.jsx';
import AccessDenied from './features/acceso/pages/AccessDenied.jsx';
import NotFound from './features/acceso/pages/NotFound.jsx';

// HU-2 · Catálogo de espacios (públicas + gestión del encargado)
import { rutasCatalogo } from './features/catalogo/rutasCatalogo.jsx';

// HU-3 · Disponibilidad y búsqueda
import BuscadorEspacios from './features/disponibilidad/paginas/BuscadorEspacios.jsx';
import DisponibilidadEspacio from './features/disponibilidad/paginas/DisponibilidadEspacio.jsx';

// HU-4 · Reservas
import MisReservas from './features/reservas/paginas/MisReservas.jsx';
import DetalleReserva from './features/reservas/paginas/DetalleReserva.jsx';
import ConfirmacionReserva from './features/reservas/paginas/ConfirmacionReserva.jsx';

export default function App() {
  return (
    // HashRouter (URLs como /#/mis-reservas) porque GitHub Pages solo sirve archivos:
    // con BrowserRouter, recargar /mis-reservas daría 404.
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* Públicas */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<RegisterStudent />} />
          <Route path="/registro-encargado" element={<RegisterManager />} />
          <Route path="/recuperar" element={<ForgotPassword />} />

          {/* Cualquier usuario con sesión */}
          <Route element={<RutaProtegida />}>
            <Route path="/mi-cuenta" element={<Account />} />
            <Route path="/acceso-denegado" element={<AccessDenied />} />
          </Route>

          <Route element={<Contenedor />}>
            {rutasCatalogo}

            {/* Solo estudiantes */}
            <Route element={<RutaProtegida roles={['ESTUDIANTE']} />}>
              <Route path="/buscar" element={<BuscadorEspacios />} />
              <Route path="/espacios/:id/disponibilidad" element={<DisponibilidadEspacio />} />
              <Route path="/mis-reservas" element={<MisReservas />} />
              <Route path="/mis-reservas/:codigo" element={<DetalleReserva />} />
              <Route path="/reservas/:codigo/confirmacion" element={<ConfirmacionReserva />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
