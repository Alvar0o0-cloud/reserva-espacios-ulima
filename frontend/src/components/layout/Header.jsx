const menus = {
  visitante: [
    "Espacios",
    "Reglas de uso",
    "Ayuda",
  ],
  estudiante: [
    "Buscar espacios",
    "Mis reservas",
    "Mis incidencias",
    "Mi cuenta",
  ],
  encargado: [
    "Espacios",
    "Bandeja del día",
    "Bloqueos",
    "Incidencias",
  ],
  administrador: [
    "Espacios",
    "Bandeja del día",
    "Incidencias",
    "Tablero",
    "Usuarios",
    "Configuración",
  ],
}

function Header({
  rol = "estudiante",
  nombre = "Jorge Ramírez",
  seccionActiva = "Mis reservas",
  onSelectSeccion,
}) {
  const opciones = menus[rol] ?? menus.visitante

  return (
    <header className="border-b border-[#DEE5E4] bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div className="flex flex-wrap items-center gap-8">
          <span className="text-xl font-bold text-[#136F63]">
            ReservaUL
          </span>

          <nav aria-label="Navegación principal" className="flex flex-wrap gap-5">
            {opciones.map((opcion) => (
              <span
                key={opcion}
                className={
                  opcion === seccionActiva
                    ? "font-semibold text-[#136F63]"
                    : "text-[#6A7A78]"
                }
              >
                {opcion}
              </span>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {rol !== "visitante" && (
            <>
              {/* Selector de Campus Monterrico al lado izquierdo de ENCARGADO */}
              <div className="flex items-center rounded-lg border border-[#DEE5E4] bg-white px-3 py-1.5 text-xs font-semibold text-[#152322] shadow-sm">
                <span>Campus Monterrico</span>
                <span className="ml-2 text-[#6A7A78]">▼</span>
              </div>

              <span className="rounded-full bg-[#E2F1EE] px-3 py-1 text-xs font-bold uppercase text-[#0D5249]">
                {rol}
              </span>
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E2F1EE] text-xs font-bold text-[#0D5249]">
                  JR
                </span>
                <span className="text-sm font-medium text-[#152322]">
                  {nombre}
                </span>
                <span className="text-xs text-[#6A7A78]">▼</span>
              </div>
            </>
          )}

          {rol === "visitante" && (
            <span className="text-sm text-[#136F63]">
              Ingresar
            </span>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
