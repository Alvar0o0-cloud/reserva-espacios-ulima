function Footer() {
  return (
    <footer className="bg-[#111827] text-white py-4 mt-auto">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-gray-300">
        <p>Universidad de Lima · Panel de encargado · Campus Monterrico</p>
        <div className="flex items-center gap-6">
          <span>Manual de operación</span>
          <a href="mailto:soporte.reservas@ulima.edu.pe" className="hover:underline">
            soporte.reservas@ulima.edu.pe
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer