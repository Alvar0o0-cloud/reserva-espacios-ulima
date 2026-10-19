import React from 'react';

export default function BuscadorSinResultados() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 w-full">
      {/* Contenido principal de ancho completo */}
      <div className="w-full px-6 py-6">
        
        {/* Filtros activos superiores */}
        <div className="flex items-center gap-2 mb-6 flex-wrap text-sm">
          <span className="text-slate-600">Filtros activos:</span>
          <span className="bg-[#e6f4ea] text-[#0b5130] px-3 py-1 rounded-full flex items-center gap-1 font-medium border border-[#b7dfc5]">
            Auditorio <button className="hover:text-red-600 font-bold ml-1">×</button>
          </span>
          <span className="bg-[#e6f4ea] text-[#0b5130] px-3 py-1 rounded-full flex items-center gap-1 font-medium border border-[#b7dfc5]">
            Aforo ≥ 150 <button className="hover:text-red-600 font-bold ml-1">×</button>
          </span>
          <button className="text-[#0b5130] font-medium hover:underline ml-2">Limpiar todo</button>
        </div>

        {/* Layout de Filtros (izq) y Mensaje central de sin resultados (der) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Panel de Filtros izquierdo */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm h-fit">
            <h2 className="font-bold text-lg text-slate-900 mb-4">Filtros</h2>

            {/* Tipo de espacio */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Tipo de espacio</label>
              <select className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white focus:outline-none">
                <option>Auditorio</option>
              </select>
            </div>

            {/* Aforo mínimo */}
            <div className="mb-4">
              <div className="flex justify-between text-xs font-semibold text-slate-500 uppercase mb-1">
                <span>Aforo mínimo</span>
              </div>
              <input type="range" min="1" max="200" defaultValue="150" className="w-full accent-[#0b5130] cursor-pointer" />
              <span className="text-xs text-slate-600">150 personas o más</span>
            </div>

            {/* Día */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Día</label>
              <input type="text" defaultValue="14/09/2026" className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white" />
            </div>

            {/* Botón de acción de filtros */}
            <button className="w-full bg-[#0b5130] text-white py-2.5 rounded-lg font-medium hover:bg-[#094026] transition-colors mb-2 shadow-sm">
              Aplicar filtros
            </button>
          </div>

          {/* Contenedor central de aviso "Sin resultados" */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-slate-200 rounded-xl p-16 flex flex-col items-center justify-center text-center shadow-sm min-h-[500px]">
              
              {/* Icono de búsqueda vacía */}
              <div className="w-16 h-16 bg-[#e6f4ea] rounded-2xl flex items-center justify-center text-[#0b5130] mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {/* Título y descripción */}
              <h3 className="text-xl font-bold text-slate-900 mb-2">Ningún espacio cumple estos filtros</h3>
              <p className="text-sm text-slate-600 max-w-md mb-8">
                No hay auditorios con aforo mayor a 150 personas en el Campus Monterrico. Prueba reducir el aforo mínimo o cambiar el tipo de espacio.
              </p>

              {/* Botones de acción */}
              <div className="flex items-center gap-4">
                <button className="border border-[#0b5130] text-[#0b5130] px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-[#e6f4ea] transition-colors">
                  Quitar el aforo
                </button>
                <button className="bg-[#0b5130] text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-[#094026] transition-colors shadow-sm">
                  Limpiar filtros
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}