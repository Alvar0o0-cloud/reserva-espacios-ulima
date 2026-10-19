
import { Link } from 'react-router'

function DetalleReserva() {
  return (
    <div className="w-full pb-8">

      {/* Ruta de navegación */}
      <div className="mt-2 text-sm text-[#6A7A78]">
        <Link to="/mis-reservas">
          Mis reservas
        </Link>
        <span className="text-[#152322]">
          {' / RSV-2026-0473'}
        </span>
      </div>

      {/* Encabezado de la reserva */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[30px] font-bold text-[#152322]">
              RSV-2026-0473
            </h1>
            <span className="rounded-[3px] bg-[#E9F0F9] px-3 py-1 text-xs font-semibold text-[#3B6FA8]">
              Confirmada
            </span>
          </div>
          <p className="mt-1 text-sm text-[#6A7A78]">
            Registrada el 12/09/2026 a las 20:14
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-[3px] border border-[#136F63] px-5 py-3 text-sm font-semibold text-[#136F63]"
          >
            Agregar a mi calendario
          </button>
          <button
            type="button"
            className="rounded-[3px] border border-[#B4322B] px-5 py-3 text-sm font-semibold text-[#B4322B]"
          >
            Cancelar reserva
          </button>
        </div>
      </div>

      {/* Dos columnas principales */}
      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,2.45fr)_minmax(300px,1fr)]">

        {/* Columna izquierda */}
        <div className="space-y-4">

          {/* Datos de la reserva */}
          <section className="rounded-[5px] border border-[#DEE5E4] bg-white p-5">
            <h2 className="mb-4 text-xl font-semibold text-[#136F63]">
              Datos de la reserva
            </h2>

            <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase text-[#6A7A78]">
                  Espacio
                </p>
                <p className="text-sm text-[#152322]">
                  Laboratorio de Cómputo H-304
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-[#6A7A78]">
                  Ubicación
                </p>
                <p className="text-sm text-[#152322]">
                  Edificio de Ingeniería, piso 3
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-[#6A7A78]">
                  Fecha
                </p>
                <p className="text-sm text-[#152322]">
                  14/09/2026
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-[#6A7A78]">
                  Bloque
                </p>
                <p className="text-sm text-[#152322]">
                  10:00 – 11:00
                </p>
              </div>

              <div className="sm:col-span-2">
                <p className="text-xs font-semibold uppercase text-[#6A7A78]">
                  Motivo
                </p>
                <p className="text-sm text-[#152322]">
                  Avance del proyecto final de Programación Web
                </p>
              </div>
            </div>
          </section>

          {/* Lista de invitados */}
          <section className="rounded-[5px] border border-[#DEE5E4] bg-white p-5">
            <h2 className="mb-2 text-xl font-semibold text-[#136F63]">
              Invitados · 3 de 29
            </h2>

            <div className="divide-y divide-[#DEE5E4] text-sm">
              <div className="flex flex-wrap justify-between gap-2 py-3">
                <span>Diego Salazar Mendoza</span>
                <span className="text-[#6A7A78]">
                  diego.salazar@ulima.edu.pe
                </span>
              </div>

              <div className="flex flex-wrap justify-between gap-2 py-3">
                <span>Valeria Chávez Ríos</span>
                <span className="text-[#6A7A78]">
                  valeria.chavez@ulima.edu.pe
                </span>
              </div>

              <div className="flex flex-wrap justify-between gap-2 py-3">
                <span>Renzo Paredes Núñez</span>
                <span className="text-[#6A7A78]">
                  renzo.paredes@ulima.edu.pe
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Columna derecha: Trazabilidad */}
        <section className="h-fit rounded-[5px] border border-[#DEE5E4] bg-white p-5">
          <h2 className="mb-4 text-xl font-semibold text-[#136F63]">
            Trazabilidad
          </h2>

          <div className="space-y-5">

            <div className="flex gap-3">
              <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-[#136F63]" />
              <div>
                <p className="text-sm font-semibold text-[#152322]">
                  Reserva creada
                </p>
                <p className="text-xs text-[#6A7A78]">
                  12/09/2026 20:14 · Camila Rojas
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-[#136F63]" />
              <div>
                <p className="text-sm font-semibold text-[#152322]">
                  Invitados notificados
                </p>
                <p className="text-xs text-[#6A7A78]">
                  12/09/2026 20:15 · Sistema
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-[#136F63]" />
              <div>
                <p className="text-sm font-semibold text-[#152322]">
                  Estado: confirmada
                </p>
                <p className="text-xs text-[#6A7A78]">
                  13/09/2026 08:00 · Sistema
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-[#DEE5E4] bg-white" />
              <div>
                <p className="text-sm font-semibold text-[#6A7A78]">
                  Registro de llegada
                </p>
                <p className="text-xs text-[#6A7A78]">
                  Pendiente · tolerancia hasta 10:15
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-[3px] bg-[#F6F8F8] p-3 text-xs leading-5 text-[#6A7A78]">
            Puedes cancelar hasta las 08:00 del 14/09/2026 sin acumular inasistencias.
          </div>
        </section>
      </div>
    </div>
  )
}

export default DetalleReserva
