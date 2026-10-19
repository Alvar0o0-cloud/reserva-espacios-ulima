function Footer() {
  return (
    <footer className="border-t border-[#DEE5E4] bg-[#152322] w-full">
      <div className="w-full flex flex-wrap items-center justify-between gap-4 px-8 py-5">
        <p className="text-sm text-white font-bold">
          Universidad de Lima · Campus Monterrico
        </p>

        <div className="flex flex-wrap gap-6 text-sm text-white font-bold">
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