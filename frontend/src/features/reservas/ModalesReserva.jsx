

function ModalReservar() {
  return (
    <section className="flex h-full flex-col rounded-[6px] border border-[#DEE5E4] bg-white p-6 shadow-lg">

      {/* Encabezado */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-[24px] font-bold text-[#152322]">
          Reservar bloque
        </h2>
        <span className="text-2xl text-[#6A7A78]">
          ×
        </span>
      </div>

      {/* Información del espacio */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] bg-[#E2F1EE] p-4">
        <div>
          <p className="text-lg font-bold text-[#152322]">
            Laboratorio de Cómputo H-304
          </p>
          <p className="text-sm text-[#0D5249]">
            Aforo 30 · Edificio de Ingeniería
          </p>
        </div>

        <div className="text-right">
          <p className="text-lg font-bold text-[#152322]">
            10:00 – 11:00
          </p>
          <p className="text-sm text-[#0D5249]">
            Lunes 14/09/2026
          </p>
        </div>
      </div>

      {/* Motivo */}
      <div className="mt-5">
        <label className="mb-2 block text-xs font-bold uppercase text-[#6A7A78]">
          Motivo de la reserva
        </label>

        <input
          type="text"
          defaultValue="Avance del proyecto final de Programación Web"
          className="h-[48px] w-full rounded-[3px] border border-[#DEE5E4] bg-white px-3 text-sm text-[#152322]"
        />
      </div>

      {/* Asistentes e invitados */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-[145px_minmax(0,1fr)]">
        <div>
          <label className="mb-2 block text-xs font-bold uppercase text-[#6A7A78]">
            Asistentes
          </label>

          <input
            type="number"
            defaultValue={4}
            className="h-[46px] w-full rounded-[3px] border border-[#DEE5E4] bg-white px-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold uppercase text-[#6A7A78]">
            Invitados
          </label>

          <div className="flex min-h-[46px] flex-wrap items-center gap-2 rounded-[3px] border border-[#DEE5E4] p-2">
            {[
              'Diego Salazar',
              'Valeria Chávez',
              'Renzo Paredes',
            ].map((nombre) => (
              <span
                key={nombre}
                className="rounded-[3px] bg-[#E2F1EE] px-2 py-1 text-xs font-semibold text-[#0D5249]"
              >
                {nombre} ×
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tope semanal */}
      <div className="mt-5 flex items-center justify-between gap-3 rounded-[3px] border border-[#DEE5E4] bg-[#F6F8F8] p-4">
        <span className="text-sm text-[#152322]">
          Tope semanal restante
        </span>

        <span className="font-semibold text-[#136F63]">
          3 de 8 horas
        </span>
      </div>

      {/* Botones */}
      <div className="mt-auto flex flex-wrap items-center justify-end gap-5 border-t border-[#DEE5E4] pt-5">
        <button
          type="button"
          className="text-sm font-semibold text-[#136F63]"
        >
          Cancelar
        </button>

        <button
          type="button"
          className="rounded-[3px] bg-[#136F63] px-5 py-3 text-sm font-semibold text-white"
        >
          Confirmar reserva
        </button>
      </div>
    </section>
  )
}

function ModalErrores() {
  return (
    <section className="rounded-[6px] border border-[#DEE5E4] bg-white p-6 shadow-lg">

      {/* Error por tope semanal */}
      <h2 className="text-[23px] font-bold text-[#152322]">
        Reservar bloque · tope excedido
      </h2>

      <div className="mt-4 rounded-[4px] border border-[#B4322B] bg-[#FBEDED] p-4 text-sm leading-6 text-[#B4322B]">
        <strong>Tope de horas excedido.</strong> Ya tienes 8 de 8 horas reservadas del 14/09 al 19/09. Cancela una reserva o elige la próxima semana.
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[3px] bg-[#E2F1EE] p-4">
        <span className="font-semibold text-[#152322]">
          Sala de Estudio Grupal E-201
        </span>
        <span className="font-semibold text-[#152322]">
          16:00 – 17:00
        </span>
      </div>

      <div className="mt-4 flex justify-between gap-3 rounded-[3px] border border-[#DEE5E4] bg-[#F6F8F8] p-4">
        <span className="text-sm text-[#152322]">
          Tope semanal restante
        </span>

        <strong className="text-sm text-[#B4322B]">
          0 de 8 horas
        </strong>
      </div>

      {/* Error por solapamiento */}
      <div className="my-5 border-t border-[#DEE5E4]" />

      <h2 className="text-[23px] font-bold text-[#152322]">
        Reservar bloque · solapamiento
      </h2>

      <div className="mt-4 rounded-[4px] border border-[#B7791F] bg-[#FFF5E8] p-4 text-sm leading-6 text-[#855913]">
        <strong>Solapamiento detectado.</strong> Ya tienes una reserva el 14/09/2026 de 10:00 a 11:00 en la Sala de Reuniones A-410 (RSV-2026-0418).
      </div>

      {/* Botones */}
      <div className="mt-5 flex flex-wrap items-center justify-end gap-5">
        <button
          type="button"
          className="text-sm font-semibold text-[#136F63]"
        >
          Elegir otro bloque
        </button>

        <button
          type="button"
          disabled
          className="cursor-not-allowed rounded-[3px] bg-[#E6EAEA] px-5 py-3 text-sm font-semibold text-[#9BA9A6]"
        >
          Confirmar reserva
        </button>
      </div>
    </section>
  )
}

// Modal reutilizable desde MisReservas.jsx
export function ModalCancelar({ reserva, onClose, onConfirm }) {
  return (
    <section className="mx-auto mt-7 w-full max-w-[740px] rounded-[6px] border border-[#DEE5E4] bg-white p-6 shadow-lg">

      {/* Encabezado */}
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-[23px] font-bold text-[#152322]">
          ¿Cancelar la reserva {reserva?.codigo ?? 'RSV-2026-0473'}?
        </h2>

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar modal"
          className="text-2xl text-[#6A7A78] hover:text-[#152322]"
        >
          ×
        </button>
      </div>

      {/* Reserva seleccionada */}
      <div className="mt-4 rounded-[3px] bg-[#F6F8F8] p-4 text-sm font-medium text-[#152322]">
        {reserva
  ? `${reserva.espacio} · ${reserva.fecha} · ${reserva.horario}`
  : 'H-304 · 14/09/2026 · 10:00 – 11:00'}
      </div>

      {/* Advertencia */}
      <div className="mt-4 rounded-[4px] border border-[#B7791F] bg-[#FFF5E8] p-4 text-sm leading-6 text-[#855913]">
        <strong>Ventana de cancelación:</strong> faltan 14 horas para el inicio, así que la cancelación no genera inasistencia. Cancelar con menos de 2 horas suma una inasistencia a tu registro.
      </div>

      <p className="mt-5 text-sm leading-6 text-[#152322]">
        Actualmente tienes <strong>1 inasistencia</strong> acumulada. Al llegar a 3 se bloquean las reservas por 15 días.
      </p>

      {/* Motivo */}
      <div className="mt-5">
        <label className="mb-2 block text-xs font-bold uppercase text-[#6A7A78]">
          Motivo (opcional)
        </label>

        <input
          type="text"
          placeholder="Ej. Se reprogramó la reunión del grupo"
          className="h-[48px] w-full rounded-[3px] border border-[#DEE5E4] bg-white px-3 text-sm text-[#152322] placeholder:text-[#6A7A78]"
        />
      </div>

      {/* Botones */}
      <div className="mt-5 flex flex-wrap items-center justify-end gap-6 border-t border-[#DEE5E4] pt-5">
        <button
          type="button"
          onClick={onClose}
          className="text-sm font-semibold text-[#136F63]"
        >
          Mantener la reserva
        </button>

        <button
          type="button"
          onClick={onConfirm}
          className="rounded-[3px] bg-[#B4322B] px-5 py-3 text-sm font-semibold text-white"
        >
          Sí, cancelar
        </button>
      </div>
    </section>
  )
}

// Galería original del mockup 4.5
function ModalesReserva() {
  return (
    <div className="min-h-screen bg-white px-4 py-8">
      <div className="mx-auto max-w-[1500px]">

        {/* Área de presentación de modales */}
        <div className="rounded-[6px] border border-[#DEE5E4] bg-[#F6F8F8] p-6">

          {/* Modales superiores */}
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
            <ModalReservar />
            <ModalErrores />
          </div>

          {/* Modal inferior */}
          <ModalCancelar />

        </div>
      </div>
    </div>
  )
}

export default ModalesReserva
