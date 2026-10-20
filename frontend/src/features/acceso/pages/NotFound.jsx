import { Link } from 'react-router-dom';
import { PublicLayout } from '../components/Layouts.jsx';

export default function NotFound() {
  return (
    <PublicLayout>
      <div className="mx-auto grid max-w-xl place-items-center px-6 py-28 text-center">
        <p className="font-display text-8xl font-extrabold text-brand">404</p>
        <h1 className="mt-4 text-2xl font-bold">Página no encontrada</h1>
        <p className="mt-3 text-muted">El espacio o la reserva que buscas ya no existe o cambió de dirección.</p>
        <Link to="/" className="mt-8 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Ir al inicio</Link>
      </div>
    </PublicLayout>
  );
}
