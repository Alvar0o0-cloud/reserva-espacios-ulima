
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router'

import Layout from './components/layout/Layout'

import MisReservas from './features/reservas/MisReservas'
import ConfirmacionReserva from './features/reservas/ConfirmacionReserva'
import MisReservasVacio from './features/reservas/MisReservasVacio'
import DetalleReserva from './features/reservas/DetalleReserva'
import ModalesReserva from './features/reservas/ModalesReserva'

// Layout compartido de las pantallas de reservas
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

        {/* Página inicial */}
        <Route
          path="/"
          element={<Navigate to="/mis-reservas" replace />}
        />

        {/* 4.1 Confirmación de reserva */}
        <Route
          path="/reservas/confirmacion"
          element={
            <PaginaReservas>
              <ConfirmacionReserva />
            </PaginaReservas>
          }
        />

        {/* 4.2 Mis reservas */}
        <Route
          path="/mis-reservas"
          element={
            <PaginaReservas mostrarCorreo={true}>
              <MisReservas />
            </PaginaReservas>
          }
        />

        {/* 4.3 Sin reservas registradas */}
        <Route
          path="/mis-reservas/vacio"
          element={
            <PaginaReservas nombre="Diego Salazar">
              <MisReservasVacio />
            </PaginaReservas>
          }
        />

        {/* 4.4 Detalle de reserva */}
        <Route
          path="/mis-reservas/detalle"
          element={
            <PaginaReservas>
              <DetalleReserva />
            </PaginaReservas>
          }
        />

        {/* 4.5 Modales de reserva y cancelación */}
        <Route
          path="/reservas/modales"
          element={<ModalesReserva />}
        />

        {/* Ruta no encontrada */}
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
