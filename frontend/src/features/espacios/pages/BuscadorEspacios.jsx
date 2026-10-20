


import { Link } from 'react-router-dom'

export default function BuscadorEspacios() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 w-full">
      {/* Contenido principal ocupando todo el ancho */}
      <div className="w-full px-6 py-6">

        {/* Título de la sección y contador */}
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-1">
              Espacios disponibles
            </h1>
            <p className="text-sm text-slate-600">
              4 resultados para el lunes 14/09/2026 entre 08:00 y 13:00
            </p>
          </div>

          <div className="flex items-center gap-2 border border-slate-300 rounded-lg px-3 py-2 bg-white shadow-sm text-sm">
            <span className="text-slate-600">Ordenar:</span>
            <select className="bg-transparent font-medium text-slate-800 focus:outline-none cursor-pointer">
              <option>proximidad</option>
            </select>
          </div>
        </div>

        {/* Filtros activos */}
        <div className="flex items-center gap-2 mb-6 flex-wrap text-sm">
          <span className="text-slate-600">Filtros activos:</span>

          <span className="bg-[#e6f4ea] text-[#0b5130] px-3 py-1 rounded-full flex items-center gap-1 font-medium border border-[#b7dfc5]">
            Sala de estudio grupal
            <button className="hover:text-red-600 font-bold ml-1">×</button>
          </span>

          <span className="bg-[#e6f4ea] text-[#0b5130] px-3 py-1 rounded-full flex items-center gap-1 font-medium border border-[#b7dfc5]">
            Aforo ≥ 6
            <button className="hover:text-red-600 font-bold ml-1">×</button>
          </span>

          <span className="bg-[#e6f4ea] text-[#0b5130] px-3 py-1 rounded-full flex items-center gap-1 font-medium border border-[#b7dfc5]">
            Pizarra acrílica
            <button className="hover:text-red-600 font-bold ml-1">×</button>
          </span>

          <span className="bg-[#e6f4ea] text-[#0b5130] px-3 py-1 rounded-full flex items-center gap-1 font-medium border border-[#b7dfc5]">
            08:00–13:00
            <button className="hover:text-red-600 font-bold ml-1">×</button>
          </span>

          <button className="text-[#0b5130] font-medium hover:underline ml-2">
            Limpiar todo
          </button>
        </div>

        {/* Layout de filtros y tarjetas */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Panel de filtros */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm h-fit">
            <h2 className="font-bold text-lg text-slate-900 mb-4">
              Filtros
            </h2>

            {/* Sede */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Sede
              </label>

              <select className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white focus:outline-none">
                <option>Campus Monterrico</option>
              </select>
            </div>

            {/* Tipo de espacio */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                Tipo de espacio
              </label>

              <div className="space-y-2 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="accent-[#0b5130] w-4 h-4 rounded"
                  />
                  Sala de estudio grupal
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                  <input
                    type="checkbox"
                    className="accent-[#0b5130] w-4 h-4 rounded"
                  />
                  Laboratorio de cómputo
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                  <input
                    type="checkbox"
                    className="accent-[#0b5130] w-4 h-4 rounded"
                  />
                  Cabina de grabación
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                  <input
                    type="checkbox"
                    className="accent-[#0b5130] w-4 h-4 rounded"
                  />
                  Auditorio
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                  <input
                    type="checkbox"
                    className="accent-[#0b5130] w-4 h-4 rounded"
                  />
                  Sala de reuniones
                </label>
              </div>
            </div>

            {/* Aforo mínimo */}
            <div className="mb-4">
              <div className="flex justify-between text-xs font-semibold text-slate-500 uppercase mb-1">
                <span>Aforo mínimo</span>
              </div>

              <input
                type="range"
                min="1"
                max="20"
                defaultValue="6"
                className="w-full accent-[#0b5130] cursor-pointer"
              />

              <span className="text-xs text-slate-600">
                6 personas o más
              </span>
            </div>

            {/* Equipamiento */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                Equipamiento
              </label>

              <div className="flex flex-wrap gap-1.5">
                <span className="bg-[#0b5130] text-white text-xs px-2.5 py-1 rounded-md font-medium">
                  Pizarra acrílica
                </span>
                <span className="border border-slate-300 text-slate-700 text-xs px-2.5 py-1 rounded-md">
                  Proyector
                </span>
                <span className="border border-slate-300 text-slate-700 text-xs px-2.5 py-1 rounded-md">
                  Televisor
                </span>
                <span className="border border-slate-300 text-slate-700 text-xs px-2.5 py-1 rounded-md">
                  Tomacorrientes
                </span>
                <span className="border border-slate-300 text-slate-700 text-xs px-2.5 py-1 rounded-md">
                  Micrófonos
                </span>
              </div>
            </div>

            {/* Día */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Día
              </label>

              <input
                type="text"
                defaultValue="14/09/2026"
                className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white"
              />
            </div>

            {/* Franja horaria */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Franja horaria
              </label>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  defaultValue="08:00"
                  className="border border-slate-300 rounded-lg p-2 text-sm text-center"
                />
                <input
                  type="text"
                  defaultValue="13:00"
                  className="border border-slate-300 rounded-lg p-2 text-sm text-center"
                />
              </div>
            </div>

            {/* Botones de filtros */}
            <button className="w-full bg-[#0b5130] text-white py-2.5 rounded-lg font-medium hover:bg-[#094026] transition-colors mb-2 shadow-sm">
              Aplicar filtros
            </button>

            <button className="w-full text-[#0b5130] text-sm py-1.5 font-medium hover:underline">
              Limpiar todo
            </button>
          </div>

          {/* Tarjetas */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

              {/* Tarjeta 1 */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex gap-4 items-center">
                <div className="w-32 h-28 bg-slate-100 border border-dashed border-slate-300 rounded-lg flex items-center justify-center text-xs text-slate-400 font-medium">
                  foto E-201
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-base mb-1">
                    Sala de Estudio Grupal E-201
                  </h3>
                  <p className="text-xs text-slate-600 mb-2">
                    E-201 · Pabellón E · Aforo 8
                  </p>
                  <p className="text-xs text-slate-500 mb-3">
                    Pizarra acrílica · Tomacorrientes
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#0b5130] bg-[#e6f4ea] px-2 py-1 rounded">
                      Próximo libre 09:00
                    </span>

                    <Link
                      to="/detalle"
                      className="text-xs font-bold text-[#0b5130] hover:underline"
                    >
                      Reservar
                    </Link>
                  </div>
                </div>
              </div>

              {/* Tarjeta 2 */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex gap-4 items-center">
                <div className="w-32 h-28 bg-slate-100 border border-dashed border-slate-300 rounded-lg flex items-center justify-center text-xs text-slate-400 font-medium">
                  foto B-102
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-base mb-1">
                    Sala Biblioteca B-102
                  </h3>
                  <p className="text-xs text-slate-600 mb-2">
                    B-102 · Biblioteca · Aforo 6
                  </p>
                  <p className="text-xs text-slate-500 mb-3">
                    Pizarra acrílica · Televisor
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#0b5130] bg-[#e6f4ea] px-2 py-1 rounded">
                      Próximo libre 10:00
                    </span>

                    <Link
                      to="/detalle"
                      className="text-xs font-bold text-[#0b5130] hover:underline"
                    >
                      Reservar
                    </Link>
                  </div>
                </div>
              </div>

              {/* Tarjeta 3 */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex gap-4 items-center">
                <div className="w-32 h-28 bg-slate-100 border border-dashed border-slate-300 rounded-lg flex gap-4 items-center justify-center text-xs text-slate-400 font-medium">
                  foto E-202
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-base mb-1">
                    Sala de Estudio Grupal E-202
                  </h3>
                  <p className="text-xs text-slate-600 mb-2">
                    E-202 · Pabellón E · Aforo 6
                  </p>
                  <p className="text-xs text-slate-500 mb-3">
                    Pizarra acrílica · Mesa de trabajo
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#0b5130] bg-[#e6f4ea] px-2 py-1 rounded">
                      Próximo libre 11:00
                    </span>

                    <Link
                      to="/detalle"
                      className="text-xs font-bold text-[#0b5130] hover:underline"
                    >
                      Reservar
                    </Link>
                  </div>
                </div>
              </div>

              {/* Tarjeta 4 */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex gap-4 items-center">
                <div className="w-32 h-28 bg-slate-100 border border-dashed border-slate-300 rounded-lg flex items-center justify-center text-xs text-slate-400 font-medium">
                  foto A-410
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-base mb-1">
                    Sala de Reuniones A-410
                  </h3>
                  <p className="text-xs text-slate-600 mb-2">
                    A-410 · Pabellón A · Aforo 12
                  </p>
                  <p className="text-xs text-slate-500 mb-3">
                    Televisor · Pizarra acrílica
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#0b5130] bg-[#e6f4ea] px-2 py-1 rounded">
                      Próximo libre 12:00
                    </span>

                    <Link
                      to="/detalle"
                      className="text-xs font-bold text-[#0b5130] hover:underline"
                    >
                      Reservar
                    </Link>
                  </div>
                </div>
              </div>

            </div>

            {/* Paginación */}
            <div className="flex justify-center items-center gap-1 mt-4">
              <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 bg-white text-slate-500 hover:bg-slate-50">
                &lt;
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded bg-[#0b5130] text-white font-medium">
                1
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-50">
                2
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 bg-white text-slate-500 hover:bg-slate-50">
                &gt;
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
