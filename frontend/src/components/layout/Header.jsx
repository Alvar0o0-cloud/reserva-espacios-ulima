
import { Link, useLocation } from 'react-router'

const menus = {
  visitante: [
    'Espacios',
    'Reglas de uso',
    'Ayuda',
  ],
  estudiante: [
    'Buscar espacios',
    'Mis reservas',
    'Mis incidencias',
    'Mi cuenta',
  ],
  encargado: [
    'Espacios',
    'Bandeja del día',
    'Bloqueos',
    'Incidencias',
  ],
  administrador: [
    'Espacios',
    'Bandeja del día',
    'Incidencias',
    'Tablero',
    'Usuarios',
    'Configuración',
  ],
}

function Header({
  rol = 'estudiante',
  nombre = 'Camila Rojas',
  seccionActiva = 'Mis reservas',
}) {
  const opciones = menus[rol] ?? menus.visitante
  const { pathname } = useLocation()

  // Iniciales del nombre: Camila Rojas -> CR
  const iniciales = nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((palabra) => palabra.charAt(0).toUpperCase())
    .join('')

  // El selector aparece en el mockup 4.2
  const mostrarCampus =
    rol === 'estudiante' && pathname === '/mis-reservas'

  return (
    <header className="border-b border-[#DEE5E4] bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">

        {/* Logo y navegación */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="text-xl font-bold text-[#136F63]">
            ReservaUL
          </span>

          <nav
            aria-label="Navegación principal"
            className="flex flex-wrap items-center gap-5"
          >
            {opciones.map((opcion) => {
              const clases =
                opcion === seccionActiva
                  ? 'text-sm font-semibold text-[#136F63]'
                  : 'text-sm text-[#6A7A78] hover:text-[#136F63]'

              // Solo conectamos las rutas que ya existen
              if (rol === 'estudiante' && opcion === 'Mis reservas') {
                return (
                  <Link
                    key={opcion}
                    to="/mis-reservas"
                    className={clases}
                  >
                    {opcion}
                  </Link>
                )
              }

              return (
                <span key={opcion} className={clases}>
                  {opcion}
                </span>
              )
            })}
          </nav>
        </div>

        {/* Datos del usuario */}
        <div className="flex flex-wrap items-center gap-3">

          {mostrarCampus && (
            <select
              aria-label="Campus"
              defaultValue="Monterrico"
              className="rounded-md border border-[#DEE5E4] bg-white px-3 py-2 text-xs text-[#152322]"
            >
              <option value="Monterrico">
                Campus Monterrico
              </option>
            </select>
          )}

          {rol !== 'visitante' ? (
            <>
              {/* Rol */}
              <span className="rounded-[3px] bg-[#E2F1EE] px-3 py-1 text-xs font-bold uppercase text-[#0D5249]">
                {rol}
              </span>

              {/* Avatar con iniciales */}
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E2F1EE] text-xs font-bold text-[#0D5249]">
                {iniciales}
              </div>

              {/* Nombre y flecha */}
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-[#152322]">
                  {nombre}
                </span>

                <span
                  aria-hidden="true"
                  className="text-xs text-[#152322]"
                >
                  ▾
                </span>
              </div>
            </>
          ) : (
            <span className="text-sm font-medium text-[#136F63]">
              Ingresar
            </span>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
