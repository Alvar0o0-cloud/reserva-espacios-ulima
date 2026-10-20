
function Footer({ mostrarCorreo = true, rol = 'estudiante' }) {
  const esEncargado = rol === 'encargado'

  return (
    <footer className="bg-[#142522] text-[#E6EFED]">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6">

        {/* Información institucional */}
        <p className="text-xs text-[#D2DEDA]">
          {esEncargado
            ? 'Universidad de Lima · Panel de encargado · Campus Monterrico'
            : 'Universidad de Lima · Campus Monterrico'}
        </p>

        {/* Enlaces e información */}
        <div className="flex flex-wrap items-center gap-6 text-xs text-[#D2DEDA]">
          {esEncargado ? (
            <>
              <span>Manual de operación</span>
              <span>soporte.reservas@ulima.edu.pe</span>
            </>
          ) : (
            <>
              <span>Reglamento de uso</span>
              <span>Mesa de ayuda</span>

              {mostrarCorreo && (
                <span>reservas@ulima.edu.pe</span>
              )}
            </>
          )}
        </div>
      </div>
    </footer>
  )
}

export default Footer
