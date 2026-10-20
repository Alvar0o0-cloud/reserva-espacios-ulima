
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Layout from './components/layout/Layout'

// HU-1: Acceso y cuentas
import Landing from './features/acceso/pages/Landing'
import Login from './features/acceso/pages/Login'
import RegisterStudent from './features/acceso/pages/RegisterStudent'
import RegisterManager from './features/acceso/pages/RegisterManager'
import ForgotPassword from './features/acceso/pages/ForgotPassword'
import Account from './features/acceso/pages/Account'
import AccessDenied from './features/acceso/pages/AccessDenied'
import AccessMessages from './features/acceso/pages/AccessMessages'
import NotFound from './features/acceso/pages/NotFound'
import ProtectedRoute from './features/acceso/components/ProtectedRoute'

// HU-2: Catálogo de espacios
import { rutasCatalogo } from './features/catalogo/rutasCatalogo.jsx'

// HU-3: Búsqueda y disponibilidad
import BuscadorEspacios from './features/espacios/pages/BuscadorEspacios'
import BuscadorSinResultados from './features/espacios/pages/BuscadorSinResultados'
import DetalleEspacio from './features/espacios/pages/DetalleEspacio'
import DetalleEspacioSinDisponibilidad from './features/espacios/pages/DetalleEspacioSinDisponibilidad'
import DetalleEspacioSemanaOcupada from './features/espacios/pages/DetalleEspacioSemanaOcupada'

// HU-4: Mis reservas
import MisReservas from './features/reservas/MisReservas'
import ConfirmacionReserva from './features/reservas/ConfirmacionReserva'
import MisReservasVacio from './features/reservas/MisReservasVacio'
import DetalleReserva from './features/reservas/DetalleReserva'
import ModalesReserva from './features/reservas/ModalesReserva'

// HU-5: Operación diaria
import OperacionDiaria from './h5/OperacionDiaria'
import IndiceDemo from './features/demo/IndiceDemo'

// Layout compartido para HU-3
function PaginaBusqueda({ children }) {
  return (
    <Layout
      rol="estudiante"
      nombre="Camila Rojas"
      seccionActiva="Buscar espacios"
    >
      {children}
    </Layout>
  )
}

// Layout compartido para HU-4
function PaginaReservas({
  children,
  nombre = 'Camila Rojas',
  mostrarCorreo = false,
}) {
  return (
    <Layout
      rol="estudiante"
      nombre={nombre}
      seccionActiva="Mis reservas"
      mostrarCorreo={mostrarCorreo}
    >
      {children}
    </Layout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HU-1: Inicio y acceso */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<RegisterStudent />} />
        <Route path="/registro-encargado" element={<RegisterManager />} />
        <Route path="/recuperar" element={<ForgotPassword />} />

        <Route
          path="/mi-cuenta"
          element={
            <ProtectedRoute>
              <Account />
            </ProtectedRoute>
          }
        />

        <Route
          path="/acceso-denegado"
          element={<AccessDenied />}
        />

        <Route
          path="/componentes/mensajes"
          element={<AccessMessages />}
        />

        {/* HU-2: Catálogo */}
        {rutasCatalogo}

        {/* HU-3: Búsqueda y disponibilidad */}
        <Route
          path="/buscar"
          element={
            <PaginaBusqueda>
              <BuscadorEspacios />
            </PaginaBusqueda>
          }
        />

        <Route
          path="/buscar-sin-resultados"
          element={
            <PaginaBusqueda>
              <BuscadorSinResultados />
            </PaginaBusqueda>
          }
        />

        <Route
          path="/detalle"
          element={
            <PaginaBusqueda>
              <DetalleEspacio />
            </PaginaBusqueda>
          }
        />

        <Route
          path="/detalle-sin-disponibilidad"
          element={
            <PaginaBusqueda>
              <DetalleEspacioSinDisponibilidad />
            </PaginaBusqueda>
          }
        />

        <Route
          path="/detalle-semana-ocupada"
          element={
            <PaginaBusqueda>
              <DetalleEspacioSemanaOcupada />
            </PaginaBusqueda>
          }
        />

        {/* HU-4: Mis reservas */}
        <Route
          path="/reservas/confirmacion"
          element={
            <PaginaReservas>
              <ConfirmacionReserva />
            </PaginaReservas>
          }
        />

        <Route
          path="/mis-reservas"
          element={
            <PaginaReservas mostrarCorreo={true}>
              <MisReservas />
            </PaginaReservas>
          }
        />

        <Route
          path="/mis-reservas/vacio"
          element={
            <PaginaReservas nombre="Diego Salazar">
              <MisReservasVacio />
            </PaginaReservas>
          }
        />

        <Route
          path="/mis-reservas/detalle"
          element={
            <PaginaReservas>
              <DetalleReserva />
            </PaginaReservas>
          }
        />

        <Route
          path="/reservas/modales"
          element={<ModalesReserva />}
        />

        {/* HU-5: Bandeja del encargado */}
        <Route
          path="/bandeja"
          element={<OperacionDiaria />}
        />

        
{/* Página de demostración */}
<Route path="/demo" element={<IndiceDemo />} />

{/* HU-1: Página no encontrada */}
<Route path="*" element={<NotFound />} />


      </Routes>
    </BrowserRouter>
  )
}

export default App
