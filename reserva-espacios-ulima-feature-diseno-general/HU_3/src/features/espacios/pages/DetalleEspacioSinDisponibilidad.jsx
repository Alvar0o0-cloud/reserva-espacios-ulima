import React from 'react';

export default function DetalleEspacioSinDisponibilidad() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 w-full">
      {/* Contenido principal de ancho completo */}
      <div className="w-full px-6 py-6">
        
        {/* Cabecera y controles de semana */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-1">Disponibilidad · Cabina de Grabación N-105</h1>
            <p className="text-sm text-slate-600">Filtro aplicado: 14/09/2026 – 19/09/2026 · entre 08:00 y 10:00</p>
          </div>
          
          <div className="flex items-center bg-white border border-slate-300 rounded-lg shadow-sm">
            <button className="px-3 py-1.5 text-slate-600 hover:bg-slate-50 border-r border-slate-300 font-bold">&lt;</button>
            <button className="px-4 py-1.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">Hoy</button>
            <button className="px-3 py-1.5 text-slate-600 hover:bg-slate-50 border-l border-slate-300 font-bold">&gt;</button>
          </div>
        </div>

        {/* Contenedor principal de aviso "Sin disponibilidad en la franja elegida" */}
        <div className="bg-white border border-slate-200 rounded-xl p-16 flex flex-col items-center justify-center text-center shadow-sm min-h-[500px]">
          
          {/* Icono de grilla */}
          <div className="w-16 h-16 bg-[#e6f4ea] rounded-2xl flex items-center justify-center text-[#0b5130] mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </div>

          {/* Título y descripción */}
          <h3 className="text-xl font-bold text-slate-900 mb-2">Sin bloques libres entre 08:00 y 10:00</h3>
          <p className="text-sm text-slate-600 max-w-md mb-8">
            La cabina N-105 no tiene bloques disponibles en la franja elegida. Amplía el rango horario o revisa otro espacio del mismo tipo.
          </p>

          {/* Botones de acción principales */}
          <div className="flex items-center gap-4 mb-10">
            <button className="border border-[#0b5130] text-[#0b5130] px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-[#e6f4ea] transition-colors">
              Ampliar a todo el día
            </button>
            <button className="bg-[#0b5130] text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-[#094026] transition-colors shadow-sm">
              Ver la próxima semana
            </button>
          </div>

          {/* Sección de espacios similares con disponibilidad */}
          <div className="w-full max-w-lg border-t border-slate-200 pt-6 text-left">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Espacios similares con disponibilidad</h4>
            
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-sm p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#0b5130] transition-colors cursor-pointer">
                <span className="text-slate-800 font-medium">Cabina de Grabación N-106 · Aforo 2</span>
                <span className="text-[#0b5130] font-bold text-xs flex items-center gap-1">3 bloques libres &rarr;</span>
              </div>

              <div className="flex justify-between items-center text-sm p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#0b5130] transition-colors cursor-pointer">
                <span className="text-slate-800 font-medium">Sala de Reuniones A-410 · Aforo 12</span>
                <span className="text-[#0b5130] font-bold text-xs flex items-center gap-1">5 bloques libres &rarr;</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}