
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Layout from './components/layout/Layout'

// HU-2: Catálogo de espacios
import { rutasCatalogo } from './features/catalogo/rutasCatalogo.jsx'

// HU-4: Mis reservas
import MisReservas from './features/reservas/MisReservas'
import ConfirmacionReserva from './features/reservas/ConfirmacionReserva'
import MisReservasVacio from './features/reservas/MisReservasVacio'
import DetalleReserva from './features/reservas/DetalleReserva'
import ModalesReserva from './features/reservas/ModalesReserva'

// Layout compartido de las pantallas de HU-4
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

        {/* Página principal temporal */}
        <Route
          path="/"
          element={<Navigate to="/espacios" replace />}
        />

        {/* HU-2: Catálogo de espacios */}
        {rutasCatalogo}

        {/* HU-4.1: Confirmación de reserva */}
        <Route
          path="/reservas/confirmacion"
          element={
            <PaginaReservas>
              <ConfirmacionReserva />
            </PaginaReservas>
          }
        />

        {/* HU-4.2: Mis reservas */}
        <Route
          path="/mis-reservas"
          element={
            <PaginaReservas mostrarCorreo={true}>
              <MisReservas />
            </PaginaReservas>
          }
        />

        {/* HU-4.3: Sin reservas */}
        <Route
          path="/mis-reservas/vacio"
          element={
            <PaginaReservas nombre="Diego Salazar">
              <MisReservasVacio />
            </PaginaReservas>
          }
        />

        {/* HU-4.4: Detalle de reserva */}
        <Route
          path="/mis-reservas/detalle"
          element={
            <PaginaReservas>
              <DetalleReserva />
            </PaginaReservas>
          }
        />

        {/* HU-4.5: Modales */}
        <Route
          path="/reservas/modales"
          element={<ModalesReserva />}
        />

        {/* Página no encontrada */}
        <Route
          path="*"
          element={
            <PaginaReservas>
              <p>Página no encontrada</p>
            </PaginaReservas>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
