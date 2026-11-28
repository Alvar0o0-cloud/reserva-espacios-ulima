// Estado vacío común: toda vista que pueda quedar sin datos lo usa.
// "enTarjeta" lo dibuja dentro de una tarjeta blanca grande, como en los mockups.
export default function EstadoVacio({ simbolo = '▢', titulo, children, acciones, enTarjeta = true, className = '' }) {
  return (
    <div className={`flex flex-col items-center px-6 py-16 text-center ${enTarjeta ? 'card' : ''} ${className}`}>
      <span className="grid h-12 w-12 place-items-center rounded-[4px] bg-brand-light text-xl text-brand" aria-hidden="true">
        {simbolo}
      </span>
      <h2 className="mt-4 text-xl font-bold">{titulo}</h2>
      {children && <div className="mt-2 max-w-md text-sm leading-relaxed text-muted">{children}</div>}
      {acciones && <div className="mt-5 flex flex-wrap justify-center gap-3">{acciones}</div>}
    </div>
  );
}
