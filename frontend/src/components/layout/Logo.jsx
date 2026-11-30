import { Link } from 'react-router-dom';

// Logo de texto del mockup: "Reserva" en verde institucional y "UL" en tinta.
export default function Logo({ to = '/' }) {
  return (
    <Link to={to} className="font-display text-xl font-extrabold tracking-tight" aria-label="ReservaUL, ir al inicio">
      <span className="text-brand">Reserva</span>
      <span className="text-ink">UL</span>
    </Link>
  );
}
