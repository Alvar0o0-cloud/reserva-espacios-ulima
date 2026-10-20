import React, { useState } from 'react'
import Layout from '../components/layout/Layout'

// Barra para saltar entre las 6 vistas de la HU-5 (solo para desarrollo/demo).
// Déjala en true para ver las 6 vistas; cámbiala a false para ocultarla.
const MOSTRAR_SELECTOR_VISTAS = true

// ---------- Estilos reutilizables (según las capturas) ----------
const BADGE = {
  Atendida: 'bg-[#E3F3EA] text-[#1F7A4D]',
  Confirmada: 'bg-[#E6EEF8] text-[#2F5D9A]',
  Cancelada: 'bg-[#FDF0DC] text-[#B7791F]',
  'En curso': 'bg-[#FDF0DC] text-[#B7791F]',
  Inasistencia: 'bg-[#FBE4E2] text-[#B42318]',
}

const BTN_PRIMARIO =
  'rounded-md bg-[#136F63] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#0D5249]'
const BTN_CONTORNO =
  'rounded-md border border-[#136F63] bg-white px-4 py-1.5 text-sm font-semibold text-[#136F63] hover:bg-[#E2F1EE]'
const BTN_PELIGRO_CONTORNO =
  'rounded-md border border-[#DEE5E4] bg-white px-4 py-1.5 text-sm font-semibold text-[#B42318] hover:bg-rose-50'
const BTN_DESHABILITADO =
  'rounded-md border border-[#DEE5E4] bg-white px-4 py-1.5 text-sm font-semibold text-[#9AA6A4] cursor-not-allowed'

// ---------- Datos de la Bandeja (vista 5.1) ----------
// NOTA: las filas marcadas con "(*)" quedan cortadas en la captura, sus datos son de relleno.
const ESPACIOS = [
  {
    nombre: 'Laboratorio de Cómputo H-304',
    detalle: '5 reservas · Edificio de Ingeniería',
    mostrarEncabezado: true,
    alturaMax: 190,
    reservas: [
      { bloque: '07:00–08:00', estudiante: 'Diego Salazar Mendoza', motivo: 'Práctica de laboratorio', asistentes: 2, estado: 'Atendida', nota: 'Llegada 07:03' },
      { bloque: '09:00–10:00', estudiante: 'Lucía Ferreyra Ocampo', motivo: 'Taller de bases de datos', asistentes: 12, estado: 'Atendida', nota: 'Llegada 09:01' },
      { bloque: '10:00–11:00', estudiante: 'Camila Rojas Quispe', motivo: 'Avance del proyecto final', asistentes: 4, estado: 'Confirmada', acciones: 'actual' },
      { bloque: '15:00–16:00', estudiante: 'Renzo Paredes Núñez', motivo: 'Clase de repaso', asistentes: 6, estado: 'Confirmada', acciones: 'normal' }, // (*)
      { bloque: '17:00–18:00', estudiante: 'Andrea Villanueva Soto', motivo: 'Laboratorio de sistemas operativos', asistentes: 20, estado: 'Confirmada', acciones: 'normal' },
    ],
  },
  {
    nombre: 'Sala de Estudio Grupal E-201',
    detalle: '4 reservas · Pabellón E',
    mostrarEncabezado: false,
    reservas: [
      { bloque: '08:00–09:00', estudiante: 'Valeria Chávez Ríos', motivo: 'Trabajo grupal de Marketing', asistentes: 5, estado: 'Atendida', nota: 'Llegada 08:05' },
      { bloque: '11:00–12:00', estudiante: 'Sebastián Loayza Prado', motivo: 'Preparación de exposición', asistentes: 4, estado: 'Cancelada', nota: 'Cancelada por el estudiante' },
      { bloque: '16:00–17:00', estudiante: 'Mariana Tello Bustamante', motivo: 'Asesoría de tesis', asistentes: 3, estado: 'Confirmada', acciones: 'normal' },
    ],
  },
  {
    nombre: 'Cabina de Grabación N-105',
    detalle: '3 reservas · Pabellón N',
    mostrarEncabezado: false,
    alturaMax: 52,
    reservas: [
      { bloque: '09:00–10:00', estudiante: 'Camila Rojas Quispe', motivo: 'Grabación de podcast', asistentes: 2, estado: 'En curso', nota: 'Llegada 09:02' },
      { bloque: '11:00–12:00', estudiante: 'Joaquín Mena Salas', motivo: 'Grabación de entrevista', asistentes: 2, estado: 'Inasistencia', nota: 'Inasistencia registrada' }, // (*)
      { bloque: '14:00–15:00', estudiante: 'Paola Zevallos Vega', motivo: 'Ensayo de locución', asistentes: 3, estado: 'Confirmada', acciones: 'normal' }, // (*)
    ],
  },
]

// ---------- Tarjeta de un espacio con su tabla de reservas ----------
function TarjetaEspacio({ espacio, onLlegada, onCancelar }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#DEE5E4] bg-white shadow-sm">
      <div className="flex items-center justify-between bg-[#E2F1EE] px-6 py-3">
        <h3 className="font-bold text-[#0D5249]">{espacio.nombre}</h3>
        <span className="text-sm text-[#0D5249]">{espacio.detalle}</span>
      </div>

      <div
        className="overflow-y-auto"
        style={espacio.alturaMax ? { maxHeight: espacio.alturaMax } : undefined}
      >
        <table className="w-full text-left text-sm text-[#152322]">
          {espacio.mostrarEncabezado && (
            <thead className="border-b border-[#DEE5E4] bg-[#F6F8F8] text-xs uppercase tracking-wide text-[#6A7A78]">
              <tr>
                <th className="w-36 px-6 py-2.5 font-semibold">Bloque</th>
                <th className="w-64 px-6 py-2.5 font-semibold">Estudiante</th>
                <th className="px-6 py-2.5 font-semibold">Motivo</th>
                <th className="w-20 px-6 py-2.5 font-semibold">Asist.</th>
                <th className="w-32 px-6 py-2.5 font-semibold">Estado</th>
                <th className="w-72 px-6 py-2.5 font-semibold">Acciones</th>
              </tr>
            </thead>
          )}
          <tbody className="divide-y divide-[#DEE5E4]">
            {espacio.reservas.map((r) => (
              <tr key={r.bloque + r.estudiante} className={r.acciones === 'actual' ? 'bg-[#FAFBFB]' : ''}>
                <td className="w-36 px-6 py-3 font-semibold">{r.bloque}</td>
                <td className="w-64 px-6 py-3">{r.estudiante}</td>
                <td className="px-6 py-3 text-[#6A7A78]">{r.motivo}</td>
                <td className="w-20 px-6 py-3">{r.asistentes}</td>
                <td className="w-32 px-6 py-3">
                  <span className={'rounded px-2 py-0.5 text-xs font-bold ' + BADGE[r.estado]}>{r.estado}</span>
                </td>
                <td className="w-72 px-6 py-3">
                  {r.acciones === 'actual' && (
                    <div className="flex gap-2">
                      <button onClick={onLlegada} className={BTN_PRIMARIO}>Registrar llegada</button>
                      <button disabled className={BTN_DESHABILITADO}>Inasistencia</button>
                    </div>
                  )}
                  {r.acciones === 'normal' && (
                    <div className="flex gap-2">
                      <button className={BTN_CONTORNO}>Registrar llegada</button>
                      <button onClick={onCancelar} className={BTN_PELIGRO_CONTORNO}>Cancelar</button>
                    </div>
                  )}
                  {r.nota && <span className="text-[#6A7A78]">{r.nota}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function OperacionDiaria() {
  const [vistaActual, setVistaActual] = useState('5.1')
  const [modalAbierto, setModalAbierto] = useState(false)

  const abrirModal = () => { setVistaActual('5.6'); setModalAbierto(true) }

  return (
    <Layout rol="encargado" nombre="Jorge Ramírez" seccionActiva="Bandeja del día">
      <div className="space-y-6">
        
        {/* Barra superior para alternar entre las 6 vistas/casos de la HU-5 */}
        {MOSTRAR_SELECTOR_VISTAS && (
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
                className={'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ' + (vistaActual === v.id ? 'bg-[#136F63] text-white' : 'bg-[#F6F8F8] text-[#6A7A78] hover:bg-gray-200')}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}

        {/* VISTA 5.1: BANDEJA DEL DÍA CON RESERVAS */}
        {vistaActual === '5.1' && (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Bandeja del día</h1>
                <p className="text-sm text-[#6A7A78]">Lunes 14/09/2026 · 14 reservas en los espacios a mi cargo</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="rounded-md border border-[#DEE5E4] bg-white px-3 py-2 text-sm text-[#152322] hover:bg-gray-50">&lt;</button>
                <button className="rounded-md border border-[#136F63] bg-white px-4 py-2 text-sm font-semibold text-[#136F63]">Hoy</button>
                <button className="rounded-md border border-[#DEE5E4] bg-white px-3 py-2 text-sm text-[#152322] hover:bg-gray-50">&gt;</button>
                <button
                  onClick={() => setVistaActual('5.5')}
                  className="rounded-md border border-[#DEE5E4] bg-white px-4 py-2 text-sm font-medium text-[#152322] hover:bg-gray-50"
                >
                  Buscar reserva
                </button>
              </div>
            </div>

            {/* Contadores con colores exactos por estado */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              <div className="rounded-lg border border-[#DEE5E4] bg-white p-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#6A7A78]">Total del día</span>
                <p className="mt-1 text-3xl font-bold text-[#152322]">14</p>
              </div>
              <div className="rounded-lg border border-[#DEE5E4] bg-white p-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#2F5D9A]">Confirmadas</span>
                <p className="mt-1 text-3xl font-bold text-[#2F5D9A]">6</p>
              </div>
              <div className="rounded-lg border border-[#DEE5E4] bg-white p-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#1F7A4D]">Atendidas</span>
                <p className="mt-1 text-3xl font-bold text-[#1F7A4D]">5</p>
              </div>
              <div className="rounded-lg border border-[#DEE5E4] bg-white p-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#B42318]">Inasistencias</span>
                <p className="mt-1 text-3xl font-bold text-[#B42318]">2</p>
              </div>
              <div className="col-span-2 rounded-lg border border-[#DEE5E4] bg-white p-4 sm:col-span-1">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#B7791F]">Canceladas</span>
                <p className="mt-1 text-3xl font-bold text-[#B7791F]">1</p>
              </div>
            </div>

            {/* Tarjetas por espacio */}
            {ESPACIOS.map((espacio) => (
              <TarjetaEspacio
                key={espacio.nombre}
                espacio={espacio}
                onLlegada={() => setVistaActual('5.3')}
                onCancelar={abrirModal}
              />
            ))}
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
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-gray-900">Bandeja del día · lunes 14/09/2026</h1>

            <div className="rounded-md border border-[#7FBFB5] bg-[#E8F4F1] px-4 py-3 text-sm font-medium text-[#0D5249]">
              ✓ Llegada registrada a las 10:08 para RSV-2026-0473.
            </div>

            <div className="overflow-hidden rounded-xl border border-[#DEE5E4] bg-white shadow-sm">
              {/* Cabecera de la fila expandida */}
              <div className="flex items-center justify-between bg-[#E2F1EE] px-6 py-3 text-sm text-[#152322]">
                <div className="flex items-center gap-8">
                  <span className="font-semibold">10:00–11:00</span>
                  <span className="font-semibold">Camila Rojas Quispe</span>
                </div>
                <div className="flex items-center gap-8">
                  <span>4 asistentes</span>
                  <span className="text-xs font-bold text-[#2F5D9A]">Confirmada</span>
                  <span className="text-xs text-[#136F63]">▲</span>
                </div>
              </div>

              {/* Detalle de Camila */}
              <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-[1fr_320px]">
                <div className="grid grid-cols-2 content-start gap-x-8 gap-y-4 text-sm">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#6A7A78]">Reserva</span>
                    <p className="font-medium text-[#152322]">RSV-2026-0473</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#6A7A78]">Código de estudiante</span>
                    <p className="font-medium text-[#152322]">20221534</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#6A7A78]">Correo</span>
                    <p className="font-medium text-[#152322]">camila.rojas@ulima.edu.pe</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#6A7A78]">Inasistencias acumuladas</span>
                    <p className="font-medium text-[#152322]">1</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#6A7A78]">Motivo</span>
                    <p className="font-medium text-[#152322]">Avance del proyecto final de Programación Web</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#6A7A78]">Invitados</span>
                    <p className="font-medium text-[#152322]">Diego Salazar · Valeria Chávez · Renzo Paredes</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="rounded-md border border-[#E8C99A] bg-[#FDF0DC] p-3">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#8A5A12]">Tolerancia</span>
                    <p className="text-xl font-bold text-[#8A5A12]">Faltan 7 min</p>
                    <p className="text-xs text-[#8A5A12]">Podrás marcar la inasistencia a las 10:15.</p>
                  </div>
                  <button onClick={() => setVistaActual('5.1')} className="w-full rounded-md bg-[#136F63] py-3 text-sm font-semibold text-white hover:bg-[#0D5249]">
                    Registrar llegada
                  </button>
                  <button disabled className="w-full cursor-not-allowed rounded-md bg-[#EEF1F1] py-3 text-sm font-semibold text-[#9AA6A4]">
                    Marcar inasistencia
                  </button>
                  <button onClick={abrirModal} className="w-full rounded-md border border-[#E9B7B3] bg-white py-3 text-sm font-semibold text-[#B42318] hover:bg-rose-50">
                    Cancelar la reserva
                  </button>
                </div>
              </div>

              {/* Detalle de Andrea (tolerancia vencida) */}
              <div className="grid grid-cols-1 gap-6 border-t border-[#DEE5E4] bg-[#FAFBFB] p-6 md:grid-cols-[1fr_320px]">
                <div className="space-y-2 text-sm">
                  <p className="font-semibold text-[#152322]">Andrea Villanueva Soto · 17:00–18:00 · RSV-2026-0461</p>
                  <p className="text-[#6A7A78]">20219087 · andrea.villanueva@ulima.edu.pe · 2 inasistencias acumuladas</p>
                  <p className="text-[#6A7A78]">Motivo: Laboratorio de sistemas operativos · 20 asistentes</p>
                </div>

                <div className="space-y-3">
                  <div className="rounded-md border border-[#E9B7B3] bg-[#FBE4E2] p-3">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#B42318]">Tolerancia vencida</span>
                    <p className="text-xl font-bold text-[#B42318]">+16 min</p>
                  </div>
                  <button className="w-full rounded-md border border-[#136F63] bg-white py-3 text-sm font-semibold text-[#136F63] hover:bg-[#E2F1EE]">
                    Registrar llegada tardía
                  </button>
                  <button onClick={() => setVistaActual('5.1')} className="w-full rounded-md bg-[#B42318] py-3 text-sm font-semibold text-white hover:bg-[#8F1D14]">
                    Marcar inasistencia
                  </button>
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
