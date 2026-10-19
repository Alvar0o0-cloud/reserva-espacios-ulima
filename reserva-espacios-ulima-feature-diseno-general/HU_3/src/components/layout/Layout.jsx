import Header from './Header'
import Footer from './Footer'

function Layout({
  children,
  rol = 'estudiante',
  nombre = 'Camila Rojas',
  seccionActiva = 'Mis reservas',
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8F8] w-full">
      <Header
        rol={rol}
        nombre={nombre}
        seccionActiva={seccionActiva}
      />

      <main className="w-full flex-1">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default Layout