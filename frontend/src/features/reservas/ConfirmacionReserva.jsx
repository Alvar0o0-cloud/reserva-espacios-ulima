import { Link } from 'react-router-dom'

function ConfirmacionReserva() {
  // Datos de ejemplo del mockup 4.1
  const reserva = {
    codigo: 'RSV-2026-0473',
    espacio: 'Laboratorio de Cómputo H-304',
    fecha: '14/09/2026',
    bloque: '10:00 – 11:00',
    asistentes: '4 (3 invitados)',
    estado: 'Confirmada',
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-4">
      {/* Mensaje de éxito */}
      <div
        role="status"
        className="rounded-md border border-green-600 bg-green-50 px-4 py-3 text-sm text-green-700"
      >
        ✓ Reserva registrada correctamente.
      </div>

      {/* Tarjeta de confirmación */}
      <section className="rounded-xl border border-[#DEE5E4] bg-white p-6 sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E2F1EE] text-4xl font-bold text-green-700">
            ✓
          </div>

          <h1 className="mt-5 text-2xl font-bold text-[#152322]">
            Tu bloque quedó reservado
          </h1>

          <div className="mt-5 rounded-lg border border-dashed border-[#136F63] bg-[#E2F1EE] px-6 py-4">
            <p className="text-xs font-semibold text-[#0D5249]">
              CÓDIGO DE RESERVA
            </p>

            <p className="mt-1 text-3xl font-bold text-[#0D5249]">
              {reserva.codigo}
            </p>
          </div>
        </div>

        {/* Detalles de la reserva */}
        <div className="mt-6 border-t border-[#DEE5E4] pt-5">
          {[
            ['Espacio', reserva.espacio],
            ['Fecha', reserva.fecha],
            ['Bloque', reserva.bloque],
            ['Asistentes', reserva.asistentes],
            ['Estado', reserva.estado],
          ].map(([etiqueta, valor]) => (
            <div
              key={etiqueta}
              className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm"
            >
              <span className="text-[#6A7A78]">
                {etiqueta}
              </span>

              <span className="font-medium text-[#152322]">
                {valor}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Navegación hacia Mis reservas */}
      <div className="flex justify-center pt-2">
        <Link
          to="/mis-reservas"
          className="rounded-lg bg-[#136F63] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D5249]"
        >
          Ver mis reservas
        </Link>
      </div>
    </div>
  )
}

export default ConfirmacionReserva
