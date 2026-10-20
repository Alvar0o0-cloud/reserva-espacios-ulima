
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Layout from './components/layout/Layout'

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

// Layout de HU-3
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

// Layout de HU-4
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

        {/* HU-4.1: Confirmación */}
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

        {/* HU-5: Operación diaria */}
        <Route
          path="/bandeja"
          element={<OperacionDiaria />}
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
