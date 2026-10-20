import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/Layouts.jsx';
import Button from '../components/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function AccessDenied() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  return (
    <AppLayout>
      <div className="mx-auto grid max-w-xl place-items-center px-6 py-24 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-red-50 text-danger">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" /><path d="M5.6 5.6l12.8 12.8" />
          </svg>
        </div>
        <h1 className="mt-6 text-3xl font-extrabold">Acceso denegado</h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Tu cuenta de estudiante no tiene permisos sobre la bandeja del día, que es exclusiva del encargado de espacios.
          Si necesitas acceso, escribe a reservas@ulima.edu.pe.
        </p>
        <div className="mt-8 flex gap-3">
          <Button variant="outline" onClick={() => { logout(); navigate('/login'); }}>Cerrar sesión</Button>
          <Button onClick={() => navigate('/mis-reservas')}>Volver a mis reservas</Button>
        </div>
      </div>
    </AppLayout>
  );
}
