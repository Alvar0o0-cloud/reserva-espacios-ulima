
function MisReservasVacio() {
  return (
    <div>
      {/* Título */}
      <h1 className="text-[30px] font-bold text-[#152322]">
        Mis reservas
      </h1>

      {/* Barra de filtros */}
      <div className="mt-4 flex flex-wrap items-center gap-[12px] rounded-[5px] border border-[#DEE5E4] bg-white p-[12px]">

        <select
          aria-label="Estado"
          defaultValue="todos"
          className="h-[40px] rounded-[3px] border border-[#DEE5E4] bg-white px-3 text-sm text-[#152322]"
        >
          <option value="todos">Estado: Todos</option>
        </select>

        <input
          type="search"
          placeholder="Buscar por código o espacio..."
          aria-label="Buscar reservas"
          className="h-[40px] min-w-[220px] flex-1 rounded-[3px] border border-[#DEE5E4] bg-white px-3 text-sm text-[#152322] placeholder:text-[#6A7A78]"
        />

      </div>

      {/* Contenedor sin reservas */}
      <section className="mt-4 flex min-h-[550px] flex-col items-center justify-center rounded-[5px] border border-[#DEE5E4] bg-white px-6 py-12 text-center">

        {/* Ícono */}
        <div className="flex h-[72px] w-[72px] items-center justify-center rounded-[6px] bg-[#E2F1EE]">
          <span
            aria-hidden="true"
            className="h-[27px] w-[27px] rounded-[2px] border border-[#136F63]"
          />
        </div>

        {/* Mensaje principal */}
        <h2 className="mt-5 text-[24px] font-bold text-[#152322]">
          Aún no tienes reservas
        </h2>

        {/* Descripción */}
        <p className="mt-3 max-w-[460px] text-[15px] leading-6 text-[#6A7A78]">
          Busca una sala o un laboratorio y toma un bloque libre de
          esta semana. Puedes reservar hasta 8 horas semanales.
        </p>

        {/* Botón visual */}
        <button
          type="button"
          className="mt-4 h-[44px] rounded-xs bg-[#136F63] px-6 text-sm font-semibold text-white"
        >
          Buscar un espacio
        </button>

      </section>
    </div>
  )
}

export default MisReservasVacio
