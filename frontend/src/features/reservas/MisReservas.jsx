
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ModalCancelar } from './ModalesReserva'

import {
  reservasMock,
  bloquesMock,
  espaciosMock,
} from './data/reservasMock'

const etiquetasEstado = {
  CONFIRMADA: 'Confirmada',
  EN_CURSO: 'En curso',
  ATENDIDA: 'Atendida',
  INASISTENCIA: 'Inasistencia',
  CANCELADA: 'Cancelada',
}

const reservasPreparadas = reservasMock.map((reserva) => {
  const bloque = bloquesMock.find(
    (b) => b.id_bloque === reserva.id_bloque
  )

  const espacio = espaciosMock.find(
    (e) => e.id_espacio === bloque?.id_espacio
  )

  return {
    codigo: reserva.codigo_reserva,
    espacio: espacio?.nombre ?? 'Espacio no encontrado',
    fecha: bloque?.fecha
      ? bloque.fecha.split('-').reverse().join('/')
      : 'Fecha no disponible',
    horario: bloque
      ? `${bloque.hora_inicio} – ${bloque.hora_fin}`
      : 'Horario no disponible',
    ubicacion: espacio?.ubicacion ?? 'Ubicación no disponible',
    asistentes: `${reserva.numero_asistentes ?? 0} asistentes`,
    estado: etiquetasEstado[reserva.estado] ?? reserva.estado,
    detalle:
      reserva.estado === 'ATENDIDA'
        ? `Llegada registrada ${reserva.fecha_hora_llegada?.slice(11, 16) ?? ''}`
        : reserva.estado === 'INASISTENCIA'
          ? 'Marcada por Jorge Ramírez'
          : '',
  }
})

const proximas = reservasPreparadas.filter(
  (reserva) =>
    reserva.estado === 'Confirmada' ||
    reserva.estado === 'En curso'
)

const historicas = reservasPreparadas.filter(
  (reserva) =>
    reserva.estado === 'Atendida' ||
    reserva.estado === 'Inasistencia' ||
    reserva.estado === 'Cancelada'
)

const coloresEstado = {
  Confirmada: 'bg-blue-50 text-blue-700',
  'En curso': 'bg-amber-50 text-amber-700',
  Atendida: 'bg-green-50 text-green-700',
  Inasistencia: 'bg-red-50 text-red-700',
  Cancelada: 'bg-gray-100 text-gray-700',
}

function TarjetaReserva({
  reserva,
  historica = false,
  onCancelar,
}) {
  return (
    <article className="rounded-lg border border-[#DEE5E4] bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-[#152322]">
          {reserva.espacio}
        </h3>

        <span
          className={`rounded px-2 py-1 text-xs font-medium ${coloresEstado[reserva.estado] ?? ''}`}
        >
          {reserva.estado}
        </span>
      </div>

      <p className="mt-3 text-sm text-[#6A7A78]">
        {reserva.fecha} · {reserva.horario} · {reserva.ubicacion}
      </p>

      <p className="mt-2 text-sm text-[#6A7A78]">
        {reserva.codigo} · {historica ? reserva.detalle : reserva.asistentes}
      </p>

      {!historica && (
        <div className="mt-3 flex gap-4 border-t border-[#DEE5E4] pt-3 text-sm">
          <Link
            to="/mis-reservas/detalle"
            className="font-semibold text-[#136F63] hover:underline"
          >
            Ver detalle
          </Link>

          {reserva.estado === 'Confirmada' && (
            <button
              type="button"
              onClick={() => onCancelar(reserva)}
              className="font-semibold text-red-600 hover:underline"
            >
              Cancelar
            </button>
          )}
        </div>
      )}
    </article>
  )
}

function MisReservas() {
  const [reservaParaCancelar, setReservaParaCancelar] = useState(null)
  const [mensajeDemo, setMensajeDemo] = useState('')

  const cerrarModal = () => {
    setReservaParaCancelar(null)
  }

  const confirmarCancelacion = () => {
    setMensajeDemo(
      'Cancelación simulada: no se realizaron cambios en la reserva.'
    )
    setReservaParaCancelar(null)
  }

  return (
    <div className="space-y-5">

      {/* Encabezado */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#152322]">
            Mis reservas
          </h1>

          <p className="mt-2 text-sm text-[#6A7A78]">
            5 de 8 horas usadas del 14/09 al 19/09 · 1 inasistencia acumulada
          </p>
        </div>

        <Link
          to="/buscar"
          className="flex h-[38px] w-[148px] items-center justify-center rounded-[3px] bg-[#136F63] text-xs font-semibold text-white"
        >
          Buscar un espacio
        </Link>
      </div>

      {/* Aviso de demostración */}
      {mensajeDemo && (
        <div
          role="status"
          className="rounded-lg border border-[#136F63] bg-[#E2F1EE] p-4 text-sm text-[#0D5249]"
        >
          {mensajeDemo}
        </div>
      )}

      {/* Filtros visuales */}
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-[#DEE5E4] bg-white p-3 md:grid-cols-2 xl:grid-cols-4">
        <select
          aria-label="Estado"
          className="rounded-md border border-[#DEE5E4] bg-white p-2 text-sm"
        >
          <option>Estado: Todos</option>
          <option>Confirmada</option>
          <option>En curso</option>
          <option>Atendida</option>
          <option>Inasistencia</option>
        </select>

        <div className="flex h-[34px] items-center gap-1 whitespace-nowrap rounded-[3px] border border-[#DEE5E4] bg-white px-[10px] text-xs text-[#152322]">
          <span>Desde</span>
          <span>14/09/2026</span>
        </div>

        <div className="flex h-[34px] items-center gap-1 whitespace-nowrap rounded-[3px] border border-[#DEE5E4] bg-white px-[10px] text-xs text-[#152322]">
          <span>Hasta</span>
          <span>30/09/2026</span>
        </div>

        <input
          type="search"
          aria-label="Buscar reserva"
          placeholder="Buscar por código o espacio..."
          className="rounded-md border border-[#DEE5E4] p-2 text-sm"
        />
      </div>

      {/* Reservas próximas */}
      <section>
        <h2 className="mb-3 text-xl font-semibold text-[#136F63]">
          Próximas
        </h2>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {proximas.map((reserva) => (
            <TarjetaReserva
              key={reserva.codigo}
              reserva={reserva}
              onCancelar={setReservaParaCancelar}
            />
          ))}
        </div>
      </section>

      {/* Reservas históricas */}
      <section>
        <h2 className="mb-3 text-xl font-semibold text-[#136F63]">
          Históricas
        </h2>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {historicas.map((reserva) => (
            <TarjetaReserva
              key={reserva.codigo}
              reserva={reserva}
              historica
            />
          ))}
        </div>
      </section>

      {/* Modal superpuesto de cancelación */}
      {reservaParaCancelar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Confirmar cancelación de reserva"
            className="max-h-[90vh] w-full max-w-[760px] overflow-y-auto"
          >
            <ModalCancelar
              reserva={reservaParaCancelar}
              onClose={cerrarModal}
              onConfirm={confirmarCancelacion}
            />
          </div>
        </div>
      )}

    </div>
  )
}

export default MisReservas
