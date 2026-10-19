
function Footer({ mostrarCorreo = true }) {
  return (
    <footer className="bg-[#142522] text-[#E6EFED]">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6">

        {/* Información institucional */}
        <p className="text-xs text-[#D2DEDA]">
          Universidad de Lima · Campus Monterrico
        </p>

        {/* Enlaces e información */}
        <div className="flex flex-wrap items-center gap-6 text-xs text-[#D2DEDA]">
          <span>Reglamento de uso</span>
          <span>Mesa de ayuda</span>

          {mostrarCorreo && (
            <span>reservas@ulima.edu.pe</span>
          )}
        </div>
      </div>
    </footer>
  )
}

export default Footer
