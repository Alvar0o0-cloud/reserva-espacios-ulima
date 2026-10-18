
function Footer() {
  return (
    <footer className="border-t border-[#DEE5E4] bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <p className="text-sm text-[#6A7A78]">
          Universidad de Lima · Campus Monterrico
        </p>

        <div className="flex flex-wrap gap-6 text-sm text-[#6A7A78]">
          <span>Reglamento de uso</span>
          <span>Mesa de ayuda</span>
          <a
            href="mailto:reservas@ulima.edu.pe"
            className="hover:text-[#136F63]"
          >
            reservas@ulima.edu.pe
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
