
import Layout from './components/layout/Layout'

function App() {
  return (
    <Layout
      rol="estudiante"
      nombre="Camila Rojas"
      seccionActiva="Mis reservas"
    >
      <div>
        <h1 className="mb-2 text-3xl font-bold text-[#152322]">
          Bienvenido a ReservaUL
        </h1>

        <p className="text-[#6A7A78]">
          Plataforma de reserva de espacios de la
          Universidad de Lima.
        </p>

        <div className="mt-8 rounded-xl border border-[#DEE5E4] bg-white p-6">
          <h2 className="text-xl font-semibold text-[#136F63]">
            Diseño general configurado
          </h2>

          <p className="mt-2 text-[#6A7A78]">
            Aquí se mostrará el contenido de cada
            historia de usuario.
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default App
