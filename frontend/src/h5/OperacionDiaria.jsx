import React, { useState } from 'react'
import Layout from '../components/layout/Layout'

function OperacionDiaria() {
  const [vistaActual, setVistaActual] = useState('5.1')
  const [modalAbierto, setModalAbierto] = useState(false)

  return (
    <Layout rol="encargado" nombre="Jorge Ramírez" seccionActiva="Bandeja del día">
      <div className="space-y-6">
        
        {/* Barra superior para alternar entre las 6 vistas/casos de la HU-5 */}
        <div className="flex flex-wrap items-center gap-2 rounded-xl bg-white p-3 border border-[#DEE5E4] shadow-sm">
          <span className="text-xs font-bold uppercase text-[#6A7A78]">Vistas HU-5:</span>
          {[
            { id: '5.1', label: '5.1 Con Reservas' },
            { id: '5.2', label: '5.2 Sin Reservas' },
            { id: '5.3', label: '5.3 Fila Expandida' },
            { id: '5.4', label: '5.4 Bloqueo Mantenimiento' },
            { id: '5.5', label: '5.5 Búsqueda' },
            { id: '5.6', label: '5.6 Modal Cancelación' },
          ].map((v) => (
            <button
              key={v.id}
              onClick={() => {
                setVistaActual(v.id)
                if (v.id === '5.6') setModalAbierto(true)
                else setModalAbierto(false)
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                vistaActual === v.id
                  ? 'bg-[#136F63] text-white'
                  : 'bg-[#F6F8F8] text-[#6A7A78] hover:bg-gray-200'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* VISTA 5.1: BANDEJA DEL DÍA CON RESERVAS */}
        {vistaActual === '5.1' && (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Bandeja del día</h1>
                <p className="text-xs text-[#6A7A78]">Lunes 14/09/2026 · 14 reservas en los espacios a mi cargo</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center rounded-lg border border-[#DEE5E4] bg-white p-1">
                    <button className="px-2.5 py-1 text-xs text-[#6A7A78] hover:bg-gray-100 rounded">&lt;</button>
                    <span className="px-3 py-1 text-xs font-semibold text-[#152322]">Hoy</span>
                    <button className="px-2.5 py-1 text-xs text-[#6A7A78] hover:bg-gray-100 rounded">&gt;</button>
                  </div>
                  <button className="rounded-lg border border-[#DEE5E4] bg-white px-4 py-1.5 text-xs font-semibold text-[#152322] hover:bg-gray-50">
                    Buscar reserva
                  </button>
                </div>
              </div>
            </div>

            {/* Contadores con colores exactos por estado */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              <div className="rounded-xl border border-[#DEE5E4] bg-white p-4 shadow-sm">
                <span className="text-xs font-semibold uppercase text-[#6A7A78]">Total del día</span>
                <p className="mt-1 text-2xl font-bold text-gray-900">14</p>
              </div>
              <div className="rounded-xl border border-[#DEE5E4] bg-white p-4 shadow-sm">
                <span className="text-xs font-semibold uppercase text-blue-600">Confirmadas</span>
                <p className="mt-1 text-2xl font-bold text-blue-600">6</p>
              </div>
              <div className="rounded-xl border border-[#DEE5E4] bg-white p-4 shadow-sm">
                <span className="text-xs font-semibold uppercase text-emerald-600">Atendidas</span>
                <p className="mt-1 text-2xl font-bold text-emerald-600">5</p>
              </div>
              <div className="rounded-xl border border-[#DEE5E4] bg-white p-4 shadow-sm">
                <span className="text-xs font-semibold uppercase text-rose-600">Inasistencias</span>
                <p className="mt-1 text-2xl font-bold text-rose-600">2</p>
              </div>
              <div className="rounded-xl border border-[#DEE5E4] bg-white p-4 shadow-sm col-span-2 sm:col-span-1">
                <span className="text-xs font-semibold uppercase text-amber-600">Canceladas</span>
                <p className="mt-1 text-2xl font-bold text-amber-600">1</p>
              </div>
            </div>

            {/* Espacio 1: Laboratorio de Cómputo H-304 */}
            <div className="overflow-hidden rounded-xl border border-[#DEE5E4] bg-white shadow-sm">
              <div className="bg-[#E2F1EE] px-6 py-3 flex justify-between items-center border-b border-[#DEE5E4]">
                <h3 className="font-bold text-[#0D5249]">Laboratorio de Cómputo H-304</h3>
                <span className="text-xs font-medium text-[#0D5249]">5 reservas · Edificio de Ingeniería</span>
              </div>
              <table className="w-full text-left text-sm text-[#152322]">
                <thead className="bg-[#F6F8F8] text-xs uppercase text-[#6A7A78] border-b border-[#DEE5E4]">
                  <tr>
                    <th className="px-6 py-2.5 font-semibold">Bloque</th>
                    <th className="px-6 py-2.5 font-semibold">Estudiante</th>
                    <th className="px-6 py-2.5 font-semibold">Motivo</th>
                    <th className="px-6 py-2.5 font-semibold">Asist.</th>
                    <th className="px-6 py-2.5 font-semibold">Estado</th>
                    <th className="px-6 py-2.5 font-semibold text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DEE5E4]">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-3 text-xs font-semibold">07:00-08:00</td>
                    <td className="px-6 py-3 text-sm">Diego Salazar Mendoza</td>
                    <td className="px-6 py-3 text-xs text-[#6A7A78]">Práctica de laboratorio</td>
                    <td className="px-6 py-3 text-xs">2</td>
                    <td className="px-6 py-3"><span className="rounded bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">Atendida</span></td>
                    <td className="px-6 py-3 text-right text-xs text-[#6A7A78]">Llegada 07:03</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-3 text-xs font-semibold">09:00-10:00</td>
                    <td className="px-6 py-3 text-sm">Lucía Ferreyra Ocampo</td>
                    <td className="px-6 py-3 text-xs text-[#6A7A78]">Taller de bases de datos</td>
                    <td className="px-6 py-3 text-xs">12</td>
                    <td className="px-6 py-3"><span className="rounded bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">Atendida</span></td>
                    <td className="px-6 py-3 text-right text-xs text-[#6A7A78]">Llegada 09:01</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-3 text-xs font-semibold">10:00-11:00</td>
                    <td className="px-6 py-3 text-sm">Camila Rojas Quispe</td>
                    <td className="px-6 py-3 text-xs text-[#6A7A78]">Avance del proyecto final</td>
                    <td className="px-6 py-3 text-xs">4</td>
                    <td className="px-6 py-3"><span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700">Confirmada</span></td>
                    <td className="px-6 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => setVistaActual('5.3')} className="rounded bg-[#136F63] px-3 py-1 text-xs font-semibold text-white hover:bg-[#0D5249]">Registrar llegada</button>
                        <button onClick={() => { setVistaActual('5.6'); setModalAbierto(true); }} className="rounded border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50">Cancelar</button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VISTA 5.2: BANDEJA DEL DÍA · JORNADA SIN RESERVAS */}
        {vistaActual === '5.2' && (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Bandeja del día</h1>
                <p className="text-xs text-[#6A7A78]">Domingo 20/09/2026</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-lg border border-[#DEE5E4] bg-white p-1">
                  <button onClick={() => setVistaActual('5.1')} className="px-2.5 py-1 text-xs text-[#6A7A78] hover:bg-gray-100 rounded">&lt;</button>
                  <span className="px-3 py-1 text-xs font-semibold text-[#152322]">Hoy</span>
                  <button onClick={() => setVistaActual('5.1')} className="px-2.5 py-1 text-xs text-[#6A7A78] hover:bg-gray-100 rounded">&gt;</button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#DEE5E4] bg-white p-16 text-center shadow-sm flex flex-col items-center justify-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#E2F1EE] text-[#136F63] text-2xl">
                🌙
              </div>
              <h3 className="text-lg font-bold text-gray-900">No hay reservas para hoy</h3>
              <p className="mt-2 text-sm text-[#6A7A78] max-w-md mx-auto text-center">
                Los espacios del campus no atienden los domingos. Puedes revisar la jornada del lunes o registrar un bloqueo por mantenimiento.
              </p>
              <div className="mt-6 flex justify-center gap-4">
                <button onClick={() => setVistaActual('5.1')} className="rounded-lg border border-[#DEE5E4] px-4 py-2 text-sm font-semibold text-[#136F63] hover:bg-gray-50">
                  Ver el lunes 21/09
                </button>
                <button onClick={() => setVistaActual('5.4')} className="rounded-lg bg-[#136F63] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0D5249]">
                  Nuevo bloqueo
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VISTA 5.3: REGISTRO DE LLEGADA E INASISTENCIA · FILA EXPANDIDA */}
        {vistaActual === '5.3' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Bandeja del día · lunes 14/09/2026</h1>
              <button onClick={() => setVistaActual('5.1')} className="rounded-lg border border-[#DEE5E4] bg-white px-4 py-1.5 text-xs font-semibold text-[#136F63]">
                ← Volver a la Bandeja
              </button>
            </div>

            <div className="rounded-xl border border-emerald-300 bg-emerald-50/50 p-3 text-xs font-semibold text-emerald-800">
              ✓ Llegada registrada a las 10:08 para RSV-2026-0473.
            </div>

            <div className="rounded-xl border border-[#136F63] bg-white shadow-md overflow-hidden">
              <div className="bg-[#E2F1EE] px-6 py-3 flex justify-between items-center text-xs font-semibold text-[#0D5249]">
                <span>10:00–11:00 &nbsp;&nbsp;&nbsp;&nbsp; Camila Rojas Quispe</span>
                <div className="flex items-center gap-4">
                  <span>4 asistentes</span>
                  <span className="rounded bg-blue-50 px-2 py-0.5 font-bold text-blue-700">Confirmada</span>
                  <span>▲</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                <div className="md:col-span-2 space-y-3 text-xs">
                  <div>
                    <span className="text-[#6A7A78] uppercase">Reserva</span>
                    <p className="font-bold text-gray-900 text-sm">RSV-2026-0473</p>
                  </div>
                  <div>
                    <span className="text-[#6A7A78] uppercase">Correo</span>
                    <p className="font-medium text-gray-900">camila.rojas@ulima.edu.pe</p>
                  </div>
                  <div>
                    <span className="text-[#6A7A78] uppercase">Motivo</span>
                    <p className="font-medium text-gray-900">Avance del proyecto final de Programación Web</p>
                  </div>
                  <div>
                    <span className="text-[#6A7A78] uppercase">Invitados</span>
                    <p className="font-medium text-gray-900">Diego Salazar · Valeria Chávez · Renzo Paredes</p>
                  </div>
                </div>

                <div className="space-y-4 border-l border-[#DEE5E4] pl-6 flex flex-col justify-between">
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs">
                    <span className="font-bold text-amber-800 uppercase">Tolerancia</span>
                    <p className="text-lg font-extrabold text-amber-900 mt-0.5">Faltan 7 min</p>
                    <p className="text-[11px] text-amber-700 mt-1">Podrás marcar la inasistencia a las 10:15.</p>
                  </div>

                  <div className="space-y-2">
                    <button onClick={() => setVistaActual('5.1')} className="w-full rounded-lg bg-[#136F63] py-2.5 text-xs font-semibold text-white hover:bg-[#0D5249]">
                      Registrar llegada
                    </button>
                    <button className="w-full rounded-lg border border-rose-200 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-50">
                      Marcar inasistencia
                    </button>
                    <button onClick={() => { setVistaActual('5.6'); setModalAbierto(true); }} className="w-full rounded-lg border border-rose-200 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-50">
                      Cancelar la reserva
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VISTA 5.4: BLOQUEO POR MANTENIMIENTO */}
        {vistaActual === '5.4' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Nuevo bloqueo por mantenimiento</h1>
              <button onClick={() => setVistaActual('5.1')} className="rounded-lg border border-[#DEE5E4] bg-white px-4 py-1.5 text-xs font-semibold text-[#136F63]">
                ← Volver a la Bandeja
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Formulario */}
              <div className="rounded-xl border border-[#DEE5E4] bg-white p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-bold uppercase text-[#136F63]">Datos del bloqueo</h3>
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#6A7A78]">Espacio</label>
                  <select className="mt-1 w-full rounded-lg border border-[#DEE5E4] p-2.5 text-sm focus:border-[#136F63] bg-white">
                    <option>Laboratorio de Cómputo H-305</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#6A7A78]">Desde</label>
                    <input type="text" readOnly value="16/09/2026" className="mt-1 w-full rounded-lg border border-[#DEE5E4] p-2 text-sm bg-gray-50" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#6A7A78]">Hasta</label>
                    <input type="text" readOnly value="18/09/2026" className="mt-1 w-full rounded-lg border border-[#DEE5E4] p-2 text-sm bg-gray-50" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#6A7A78] mb-2">Bloques afectados</label>
                  <div className="flex gap-2 mb-3">
                    <span className="rounded bg-[#136F63] px-3 py-1 text-xs text-white font-semibold">Todo el día</span>
                    <span className="rounded border border-[#DEE5E4] px-3 py-1 text-xs text-[#6A7A78]">Rango horario</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'].map(h => (
                      <span key={h} className="rounded bg-emerald-50 border border-emerald-200 px-2 py-1 text-[11px] font-semibold text-emerald-800">{h}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#6A7A78]">Motivo</label>
                  <textarea rows="3" className="mt-1 w-full rounded-lg border border-[#DEE5E4] p-3 text-sm focus:border-[#136F63]" defaultValue="Cambio de 24 computadoras y recableado eléctrico del laboratorio."></textarea>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button onClick={() => setVistaActual('5.1')} className="rounded-lg border border-[#DEE5E4] px-4 py-2 text-sm font-semibold text-[#6A7A78]">Cancelar</button>
                  <button onClick={() => setVistaActual('5.1')} className="rounded-lg bg-[#136F63] px-4 py-2 text-sm font-semibold text-white">Bloquear y avisar</button>
                </div>
              </div>

              {/* Vista previa y afectación */}
              <div className="space-y-6">
                <div className="rounded-xl border border-[#DEE5E4] bg-white p-6 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold uppercase text-[#136F63]">Vista previa sobre el calendario</h3>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold text-[#6A7A78] border-b pb-2">
                    <span>Mié 16</span>
                    <span>Jue 17</span>
                    <span>Vie 18</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <span className="bg-gray-100 p-2 rounded text-gray-500">Bloqueado</span>
                      <span className="bg-gray-100 p-2 rounded text-gray-500">Bloqueado</span>
                      <span className="bg-gray-100 p-2 rounded text-gray-500">Bloqueado</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <span className="bg-rose-50 border border-rose-200 text-rose-700 p-2 rounded font-semibold">Se cancela</span>
                      <span className="bg-gray-100 p-2 rounded text-gray-500">Bloqueado</span>
                      <span className="bg-rose-50 border border-rose-200 text-rose-700 p-2 rounded font-semibold">Se cancela</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#DEE5E4] bg-white p-6 shadow-sm space-y-3">
                  <h4 className="font-bold text-sm text-gray-900">4 reservas se cancelarán</h4>
                  <div className="text-xs space-y-2 text-[#6A7A78] divide-y">
                    <div className="pt-1 flex justify-between"><span>RSV-2026-0491 · Diego Salazar</span><span>16/09 10:00</span></div>
                    <div className="pt-2 flex justify-between"><span>RSV-2026-0494 · Lucía Ferreyra</span><span>17/09 11:00</span></div>
                  </div>
                  <p className="text-[11px] text-amber-800 bg-amber-50 p-2.5 rounded border border-amber-200 mt-2">
                    Se enviará un correo con el motivo del bloqueo a cada estudiante afectado. Estas cancelaciones no generan inasistencias.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VISTA 5.5: BÚSQUEDA DE RESERVAS */}
        {vistaActual === '5.5' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Búsqueda de reservas</h1>
              <button onClick={() => setVistaActual('5.1')} className="rounded-lg border border-[#DEE5E4] bg-white px-4 py-1.5 text-xs font-semibold text-[#136F63]">
                ← Volver a la Bandeja
              </button>
            </div>

            <div className="rounded-xl border border-[#DEE5E4] bg-white p-4 shadow-sm flex flex-col md:flex-row gap-3 items-center">
              <input type="text" defaultValue="RSV-2026" className="flex-1 w-full rounded-lg border border-[#DEE5E4] p-2.5 text-sm" />
              <select className="rounded-lg border border-[#DEE5E4] p-2.5 text-sm bg-white"><option>Espacio: Todos</option></select>
              <select className="rounded-lg border border-[#DEE5E4] p-2.5 text-sm bg-white"><option>Estado: Todos</option></select>
              <button className="rounded-lg bg-[#136F63] px-6 py-2.5 text-sm font-semibold text-white w-full md:w-auto">Buscar</button>
            </div>

            <p className="text-xs text-[#6A7A78]">6 reservas encontradas para «RSV-2026»</p>

            <div className="overflow-hidden rounded-xl border border-[#DEE5E4] bg-white shadow-sm">
              <table className="w-full text-left text-sm text-[#152322]">
                <thead className="bg-[#F6F8F8] text-xs uppercase text-[#6A7A78] border-b border-[#DEE5E4]">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Código</th>
                    <th className="px-6 py-3 font-semibold">Usuario</th>
                    <th className="px-6 py-3 font-semibold">Espacio</th>
                    <th className="px-6 py-3 font-semibold">Fecha y Bloque</th>
                    <th className="px-6 py-3 font-semibold">Estado</th>
                    <th className="px-6 py-3 font-semibold text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DEE5E4]">
                  <tr>
                    <td className="px-6 py-3 font-bold text-[#136F63]">RSV-2026-0473</td>
                    <td className="px-6 py-3">Camila Rojas Quispe</td>
                    <td className="px-6 py-3 text-xs">Lab. de Cómputo H-304</td>
                    <td className="px-6 py-3 text-xs text-[#6A7A78]">14/09 · 10:00</td>
                    <td className="px-6 py-3"><span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700">Confirmada</span></td>
                    <td className="px-6 py-3 text-right text-xs font-semibold text-[#136F63]">Detalle</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3 font-bold text-[#136F63]">RSV-2026-0468</td>
                    <td className="px-6 py-3">Camila Rojas Quispe</td>
                    <td className="px-6 py-3 text-xs">Cabina de Grabación N-105</td>
                    <td className="px-6 py-3 text-xs text-[#6A7A78]">14/09 · 09:00</td>
                    <td className="px-6 py-3"><span className="rounded bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-700">En curso</span></td>
                    <td className="px-6 py-3 text-right text-xs font-semibold text-[#136F63]">Detalle</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VISTA 5.6: MODAL · CANCELACIÓN POR EL ENCARGADO */}
        {(vistaActual === '5.6' || modalAbierto) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-start border-b pb-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Cancelar la reserva RSV-2026-0455</h3>
                  <p className="text-xs text-[#6A7A78] mt-0.5">Sala de Estudio Grupal E-201 · 15/09/2026 · 18:00–19:00 · Camila Rojas Quispe</p>
                </div>
                <button onClick={() => { setModalAbierto(false); setVistaActual('5.1'); }} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold uppercase text-[#6A7A78] mb-1">Motivo (obligatorio)</label>
                  <select className="w-full rounded-lg border border-[#DEE5E4] p-2.5 text-sm bg-white font-medium text-gray-900">
                    <option>Corte programado de energía</option>
                  </select>
                  <p className="text-[11px] text-gray-500 mt-1">Opciones: mantenimiento correctivo · corte de energía · uso académico prioritario · incidencia reportada · otro.</p>
                </div>

                <div>
                  <label className="block font-semibold uppercase text-[#6A7A78] mb-1">Detalle</label>
                  <textarea rows="3" className="w-full rounded-lg border border-[#DEE5E4] p-3 text-sm focus:border-[#136F63]" defaultValue="Corte de energía en el Pabellón E de 17:00 a 20:00 por trabajos en el tablero eléctrico."></textarea>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-800">
                  El motivo será visible para la estudiante en su detalle de reserva y en el correo de aviso. Esta cancelación no genera inasistencia.
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button onClick={() => { setModalAbierto(false); setVistaActual('5.1'); }} className="rounded-lg border border-[#DEE5E4] px-4 py-2 text-sm font-semibold text-[#6A7A78]">Volver</button>
                  <button onClick={() => { setModalAbierto(false); setVistaActual('5.1'); }} className="rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800">Cancelar la reserva</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default OperacionDiaria