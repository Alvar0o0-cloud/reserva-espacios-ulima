
import { Link } from 'react-router-dom'

const historias = [
  {
    codigo: 'HU-1',
    titulo: 'Cuenta y acceso',
    descripcion: 'Landing, autenticación y gestión de cuenta',
    pantallas: [
      ['Landing pública', '/'],
      ['Inicio de sesión', '/login'],
      ['Registro de estudiante', '/registro'],
      ['Registro de encargado', '/registro-encargado'],
      ['Recuperar contraseña', '/recuperar'],
      ['Mi cuenta (requiere sesión)', '/mi-cuenta'],
      ['Acceso denegado', '/acceso-denegado'],
      ['Mensajes del sistema', '/componentes/mensajes'],
      ['Página 404', '/ruta-inexistente'],
    ],
  },
  {
    codigo: 'HU-2',
    titulo: 'Catálogo de espacios',
    descripcion: 'Catálogo público y administración de espacios',
    pantallas: [
      ['Catálogo público', '/espacios'],
      ['Listado del encargado', '/encargado/espacios'],
      ['Crear espacio', '/encargado/espacios/nuevo'],
    ],
    nota: 'Las fichas, edición, equipamiento y horarios requieren un ID de espacio. Se accede a ellas desde el catálogo o listado.',
  },
  {
    codigo: 'HU-3',
    titulo: 'Búsqueda y disponibilidad',
    descripcion: 'Búsqueda de espacios y selección de horarios',
    pantallas: [
      ['Buscar espacios', '/buscar'],
      ['Búsqueda sin resultados', '/buscar-sin-resultados'],
      ['Detalle con disponibilidad', '/detalle'],
      ['Detalle sin disponibilidad', '/detalle-sin-disponibilidad'],
      ['Semana ocupada', '/detalle-semana-ocupada'],
    ],
  },
  {
    codigo: 'HU-4',
    titulo: 'Mis reservas',
    descripcion: 'Confirmación, historial y detalle de reservas',
    pantallas: [
      ['Confirmación de reserva', '/reservas/confirmacion'],
      ['Mis reservas', '/mis-reservas'],
      ['Sin reservas registradas', '/mis-reservas/vacio'],
      ['Detalle y trazabilidad', '/mis-reservas/detalle'],
      ['Modales de reserva y cancelación', '/reservas/modales'],
    ],
  },
  {
    codigo: 'HU-5',
    titulo: 'Operación diaria',
    descripcion: 'Bandeja y gestión de reservas del encargado',
    pantallas: [
      ['Abrir operación diaria', '/bandeja'],
    ],
    nota: 'Dentro de la bandeja utiliza los botones VISTAS HU-5 para acceder a las pantallas 5.1 a 5.6.',
  },
]

function IndiceDemo() {
  return (
    <main className="min-h-screen bg-[#F6F8F8] px-5 py-10">
      <div className="mx-auto max-w-6xl space-y-8">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/"
              className="text-sm font-semibold text-[#136F63] hover:underline"
            >
              ← Volver al inicio
            </Link>

            <h1 className="mt-4 text-3xl font-bold text-[#152322]">
              ReservaUL — Demostración
            </h1>

            <p className="mt-2 text-sm text-[#6A7A78]">
              Índice de pantallas del proyecto de Programación Web
            </p>
          </div>

          <span className="rounded-lg bg-[#E2F1EE] px-4 py-2 text-sm font-semibold text-[#0D5249]">
            5 historias de usuario
          </span>
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          {historias.map((historia) => (
            <section
              key={historia.codigo}
              className="rounded-xl border border-[#DEE5E4] bg-white p-6"
            >
              <div className="mb-5">
                <span className="text-xs font-bold text-[#136F63]">
                  {historia.codigo}
                </span>

                <h2 className="mt-1 text-xl font-bold text-[#152322]">
                  {historia.titulo}
                </h2>

                <p className="mt-1 text-sm text-[#6A7A78]">
                  {historia.descripcion}
                </p>
              </div>

              <div className="space-y-2">
                {historia.pantallas.map(([nombre, ruta]) => (
                  <Link
                    key={ruta}
                    to={ruta}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#DEE5E4] px-4 py-3 text-sm text-[#152322] transition-colors hover:border-[#136F63] hover:bg-[#E2F1EE]"
                  >
                    <span>{nombre}</span>
                    <span className="font-bold text-[#136F63]">
                      →
                    </span>
                  </Link>
                ))}
              </div>

              {historia.nota && (
                <p className="mt-4 rounded-lg bg-[#F6F8F8] p-3 text-xs leading-relaxed text-[#6A7A78]">
                  {historia.nota}
                </p>
              )}
            </section>
          ))}
        </div>

        <footer className="border-t border-[#DEE5E4] pt-5 text-center text-xs text-[#6A7A78]">
          Universidad de Lima · ReservaUL · Demostración frontend
        </footer>

      </div>
    </main>
  )
}

export default IndiceDemo
