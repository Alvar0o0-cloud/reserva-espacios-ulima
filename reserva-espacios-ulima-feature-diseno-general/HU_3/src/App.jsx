import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import BuscadorEspacios from './features/espacios/pages/BuscadorEspacios'
import BuscadorSinResultados from './features/espacios/pages/BuscadorSinResultados'
import DetalleEspacio from './features/espacios/pages/DetalleEspacio'
import DetalleEspacioSinDisponibilidad from './features/espacios/pages/DetalleEspacioSinDisponibilidad'
import DetalleEspacioSemanaOcupada from './features/espacios/pages/DetalleEspacioSemanaOcupada'

function App() {
  return (
    <Router>
      <Layout
        rol="estudiante"
        nombre="Camila Rojas"
        seccionActiva="Buscar espacios"
      >
        <Routes>
          {/* Ruta principal del buscador de espacios */}
          <Route path="/" element={<BuscadorEspacios />} />
          <Route path="/buscar" element={<BuscadorEspacios />} />
          <Route path="/buscar-sin-resultados" element={<BuscadorSinResultados />} />

          {/* Rutas para el detalle del calendario y disponibilidad */}
          <Route path="/detalle" element={<DetalleEspacio />} />
          <Route path="/detalle-sin-disponibilidad" element={<DetalleEspacioSinDisponibilidad />} />
          <Route path="/detalle-semana-ocupada" element={<DetalleEspacioSemanaOcupada />} />

          {/* Redirección por defecto a la búsqueda */}
          <Route path="*" element={<BuscadorEspacios />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App