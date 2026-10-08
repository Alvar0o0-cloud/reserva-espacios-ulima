
import Layout from './components/layout/Layout'
import MisReservas from './features/reservas/MisReservas'

function App() {
  return (
    <Layout
      rol="estudiante"
      nombre="Camila Rojas"
      seccionActiva="Mis reservas"
    >
      <MisReservas />
    </Layout>
  )
}

export default App
