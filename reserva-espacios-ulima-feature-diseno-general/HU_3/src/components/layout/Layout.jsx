
import Header from './Header'
import Footer from './Footer'

function Layout({
  children,
  rol = 'estudiante',
  nombre = 'Camila Rojas',
  seccionActiva = 'Mis reservas',
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8F8]">
      <Header
        rol={rol}
        nombre={nombre}
        seccionActiva={seccionActiva}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default Layout
