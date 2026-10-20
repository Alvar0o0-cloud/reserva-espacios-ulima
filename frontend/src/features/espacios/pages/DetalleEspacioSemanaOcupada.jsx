import React from 'react'
import { Link } from 'react-router-dom'

export default function DetalleEspacioSemanaOcupada() {
  const diasSemana = [
    { nombre: 'Lun 14', fecha: '2026-09-14' },
    { nombre: 'Mar 15', fecha: '2026-09-15' },
    { nombre: 'Mié 16', fecha: '2026-09-16' },
    { nombre: 'Jue 17', fecha: '2026-09-17' },
    { nombre: 'Vie 18', fecha: '2026-09-18' },
    { nombre: 'Sáb 19', fecha: '2026-09-19' },
  ]

  const bloquesHorarios = [
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
  ]

  return (
    <div className="w-full min-h-screen bg-[#F6F8F8] px-8 py-8">
      {/* Encabezado con Título y Navegación de Fecha */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#152322]">
            Disponibilidad · Auditorio Q-101
          </h1>
          <p className="text-sm text-[#6A7A78] mt-1">
            Semana del 14/09/2026 al 19/09/2026
          </p>
        </div>

        {/* Botones de Navegación de Fecha */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex items-center justify-center w-9 h-9 rounded-md border border-[#DEE5E4] bg-white text-[#152322] hover:bg-gray-50 text-sm font-medium"
          >
            &lt;
          </button>
          <button
            type="button"
            className="px-4 py-2 rounded-md border border-[#136F63] bg-white text-[#136F63] font-semibold text-sm hover:bg-[#E2F1EE]"
          >
            Hoy
          </button>
          <button
            type="button"
            className="flex items-center justify-center w-9 h-9 rounded-md border border-[#DEE5E4] bg-white text-[#152322] hover:bg-gray-50 text-sm font-medium"
          >
            &gt;
          </button>
        </div>
      </div>

      {/* Banner Alerta de Semana Ocupada */}
      <div className="w-full rounded-lg border border-[#F3D19E] bg-[#FFF8EE] p-4 text-[#8C580C] text-sm font-medium mb-6">
        <span className="font-bold">Semana completa.</span> Los 68 bloques del
        14/09 al 19/09 están ocupados. Revisa la próxima semana o un espacio
        similar.
      </div>

      {/* Contenedor Principal del Calendario */}
      <div className="w-full rounded-xl border border-[#DEE5E4] bg-white p-6 shadow-sm">
        {/* Grilla del Calendario Semanal */}
        <div className="overflow-x-auto">
          <div className="min-w-[700px]">
            {/* Cabecera de días */}
            <div className="grid grid-cols-7 gap-3 mb-3 text-center">
              <div className="text-xs font-semibold text-[#6A7A78] self-center"></div>
              {diasSemana.map((dia) => (
                <div
                  key={dia.fecha}
                  className="text-sm font-bold text-[#152322]"
                >
                  {dia.nombre}
                </div>
              ))}
            </div>

            {/* Filas por Horario */}
            {bloquesHorarios.map((hora) => (
              <div
                key={hora}
                className="grid grid-cols-7 gap-3 mb-2 items-center"
              >
                <div className="text-xs text-[#6A7A78] text-right pr-2">
                  {hora}
                </div>
                {diasSemana.map((dia) => (
                  <div
                    key={`${dia.fecha}-${hora}`}
                    className="flex items-center justify-center rounded-lg border border-[#B3D6D2] bg-[#E8F4F1] py-2 text-xs font-semibold text-[#0D5249]"
                  >
                    Ocupado
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Acciones del pie de calendario */}
        <div className="flex flex-wrap items-center gap-4 mt-6">
          <button
            type="button"
            className="px-5 py-2.5 rounded-lg border border-[#136F63] bg-white text-[#136F63] font-semibold text-sm hover:bg-[#E2F1EE]"
          >
            Ver la próxima semana
          </button>
          <Link
            to="/"
            className="px-5 py-2.5 rounded-lg bg-[#0D5249] text-white font-semibold text-sm hover:bg-[#093C35]"
          >
            Ver espacios similares
          </Link>
        </div>
      </div>
    </div>
  )
}