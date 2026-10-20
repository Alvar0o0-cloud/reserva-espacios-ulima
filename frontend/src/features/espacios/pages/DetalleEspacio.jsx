import React from 'react';
import { useNavigate } from 'react-router-dom';
export default function DetalleEspacio() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 w-full">
      {/* Contenido principal de ancho completo */}
      <div className="w-full px-6 py-6">
        
        {/* Cabecera de disponibilidad y controles de semana */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-1">Disponibilidad · H-304</h1>
            <p className="text-sm text-slate-600">Semana del 14/09/2026 al 19/09/2026</p>
          </div>
          
          {/* Controles de navegación de semana y botón Hoy */}
          <div className="flex items-center gap-3">
            {/* Leyenda rápida superior */}
            <div className="hidden xl:flex items-center gap-4 text-xs text-slate-600 mr-4 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 border border-slate-400 rounded-sm bg-white inline-block"></span> Libre</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-[#e6f4ea] border border-[#b7dfc5] inline-block"></span> Ocupado</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-[#0b5130] inline-block"></span> Mi reserva</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-slate-200 border border-slate-300 inline-block"></span> No disponible</span>
            </div>

            <div className="flex items-center bg-white border border-slate-300 rounded-lg shadow-sm">
              <button className="px-3 py-1.5 text-slate-600 hover:bg-slate-50 border-r border-slate-300 font-bold">&lt;</button>
              <button className="px-4 py-1.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">Hoy</button>
              <button className="px-3 py-1.5 text-slate-600 hover:bg-slate-50 border-l border-slate-300 font-bold">&gt;</button>
            </div>
          </div>
        </div>

        {/* Layout principal: Grilla de Horarios (Izq) y Panel Lateral de Resumen (Der) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          
          {/* Grilla Semanal de Disponibilidad (3 columnas en pantallas grandes) */}
          <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 shadow-sm overflow-x-auto">
            <div className="min-w-[700px]">
              
              {/* Cabecera de días de la semana */}
              <div className="grid grid-cols-7 text-center font-bold text-xs text-slate-700 border-b border-slate-200 pb-3 mb-2">
                <div className="text-slate-400">Hora</div>
                <div>Lun 14/09</div>
                <div>Mar 15/09</div>
                <div>Mié 16/09</div>
                <div>Jue 17/09</div>
                <div>Vie 18/09</div>
                <div>Sáb 19/09</div>
              </div>

              {/* Filas de Horarios */}
              {[
                { hora: '07:00', celdas: ['Libre', 'Libre', 'Libre', 'Libre', 'Libre', 'Cerrado'] },
                { hora: '08:00', celdas: ['Libre', 'Ocupado', 'Libre', 'Libre', 'Libre', 'Libre'] },
                { hora: '09:00', celdas: ['Ocupado', 'Libre', 'Libre', 'Ocupado', 'Libre', 'Libre'] },
                { hora: '10:00', celdas: ['Seleccionado', 'Ocupado', 'Libre', 'Libre', 'Ocupado', 'Libre'], highlight: true },
                { hora: '11:00', celdas: ['Libre', 'Libre', 'Ocupado', 'Libre', 'Libre', 'Ocupado'] },
                { hora: '12:00', celdas: ['Ocupado', 'Ocupado', 'Libre', 'Ocupado', 'Libre', 'Libre'] },
                { hora: '13:00', celdas: ['Libre', 'Ocupado', 'Ocupado', 'Libre', 'Ocupado', 'Cerrado'] },
                { hora: '14:00', celdas: ['Mi reserva', 'Ocupado', 'Ocupado', 'Ocupado', 'Libre', 'Cerrado'] },
                { hora: '15:00', celdas: ['Ocupado', 'Ocupado', 'Libre', 'Ocupado', 'Ocupado', 'Cerrado'] },
                { hora: '16:00', celdas: ['Ocupado', 'Ocupado', 'Ocupado', 'Libre', 'Ocupado', 'Cerrado'] },
                { hora: '17:00', celdas: ['Ocupado', 'Ocupado', 'Ocupado', 'Ocupado', 'Libre', 'Cerrado'] },
                { hora: '18:00', celdas: ['Ocupado', 'Mi reserva', 'Ocupado', 'Ocupado', 'Ocupado', 'Cerrado'] },
                { hora: '19:00', celdas: ['Ocupado', 'Ocupado', 'Ocupado', 'Libre', 'Cerrado', 'Cerrado'] },
                { hora: '20:00', celdas: ['Libre', 'Ocupado', 'Libre', 'Ocupado', 'Cerrado', 'Cerrado'] },
                { hora: '21:00', celdas: ['Libre', 'Libre', 'Libre', 'Libre', 'Cerrado', 'Cerrado'] }
              ].map((row, idx) => (
                <div key={idx} className="grid grid-cols-7 items-center text-xs py-1.5 border-b border-slate-100 last:border-none">
                  <span className="text-slate-400 font-medium text-center">{row.hora}</span>
                  
                  {row.celdas.map((estado, cIdx) => {
                    let estilos = "mx-0.5 py-1.5 px-1 rounded text-center font-medium text-[11px] transition-all ";
                    
                    if (estado === 'Libre') {
                      estilos += "bg-white border border-dashed border-slate-300 text-slate-700 hover:border-[#0b5130] cursor-pointer";
                    } else if (estado === 'Ocupado') {
                      estilos += "bg-[#e6f4ea] border border-[#b7dfc5] text-[#0b5130]";
                    } else if (estado === 'Mi reserva') {
                      estilos += "bg-[#0b5130] text-white font-bold shadow-sm";
                    } else if (estado === 'Seleccionado') {
                      estilos += "bg-[#0b5130] text-white font-bold ring-2 ring-offset-1 ring-[#0b5130] shadow-md";
                    } else {
                      estilos += "bg-slate-100 border border-slate-200 text-slate-400 opacity-60";
                    }

                    return (
                      <div key={cIdx} className={estilos}>
                        {estado === 'Seleccionado' ? 'Seleccionado' : estado}
                      </div>
                    );
                  })}
                </div>
              ))}

            </div>
          </div>

          {/* Panel Lateral Derecho (Ficha del espacio y resumen) */}
          <div className="space-y-4">
            
            {/* Tarjeta de información del espacio */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <div className="w-full h-28 bg-slate-100 border border-dashed border-slate-300 rounded-lg flex items-center justify-center text-xs text-slate-400 mb-3 font-medium">
                foto H-304
              </div>
              <span className="bg-[#e6f4ea] text-[#0b5130] text-[11px] font-semibold px-2 py-0.5 rounded">Disponible</span>
              <h3 className="font-bold text-slate-900 text-base mt-1 mb-1">Laboratorio de Cómputo H-304</h3>
              <p className="text-xs text-slate-600 mb-3">Edificio de Ingeniería, piso 3 · Aforo 30</p>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">30 computadoras · proyector · 2 pizarras acrílicas</p>
              <a href="#ficha" className="text-xs font-bold text-[#0b5130] hover:underline flex items-center gap-1">
                Ver ficha completa &rarr;
              </a>
            </div>

            {/* Resumen de la semana */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm text-xs space-y-2.5">
              <h4 className="font-bold text-slate-900 uppercase tracking-wide text-[11px] mb-3 text-slate-400">Resumen de la semana</h4>
              <div className="flex justify-between items-center text-slate-600">
                <span>Bloques libres</span>
                <span className="font-bold text-slate-900 text-sm">31</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Bloques ocupados</span>
                <span className="font-bold text-slate-900 text-sm">37</span>
              </div>
              <div className="flex justify-between items-center text-slate-600 pt-2 border-t border-slate-100">
                <span className="text-[#0b5130] font-medium">Mis reservas</span>
                <span className="font-bold text-[#0b5130] text-sm">2</span>
              </div>
            </div>

          </div>

        </div>

        {/* Barra Inferior Flotante de Confirmación de Bloque Seleccionado */}
        <div className="mt-6 bg-white border border-slate-200 rounded-xl p-4 shadow-md flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
              Lunes 14/09/2026 · 10:00 – 11:00
              <span className="w-2 h-2 rounded-full bg-[#0b5130] animate-pulse"></span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Laboratorio de Cómputo H-304 · Aforo 30 · Te quedan 3 horas esta semana</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="text-xs font-bold text-slate-600 hover:text-slate-900">
              Quitar selección
            </button>
            <button
  onClick={() => navigate('/reservas/confirmacion')}
  className="bg-[#0b5130] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#094026] transition-colors shadow-sm"
>
  Reservar este bloque
</button>
          </div>
        </div>

      </div>
    </div>
  );
}