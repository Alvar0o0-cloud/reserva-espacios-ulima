import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import { rutaInicioPorRol, useAuth } from '../../../context/AuthContext.jsx';

const NOMBRE_ROL = { ESTUDIANTE: 'estudiante', ENCARGADO: 'encargado' };

export default function AccessDenied() {
  const navigate = useNavigate();
  const { usuario, logout } = useAuth();
  return (
    <div className="mx-auto grid max-w-xl place-items-center px-6 py-24 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-[#FBEDED] text-danger">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M5.6 5.6l12.8 12.8" />
        </svg>
      </div>
      <h1 className="mt-6 text-3xl font-extrabold">Acceso denegado</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">
        Tu cuenta de {NOMBRE_ROL[usuario?.rol] ?? 'usuario'} no tiene permisos para ver esta página.
        Si necesitas acceso, escribe a reservas@ulima.edu.pe.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={() => { logout(); navigate('/login'); }}>Cerrar sesión</Button>
        <Button onClick={() => navigate(usuario?.rol === 'ESTUDIANTE' ? '/mis-reservas' : rutaInicioPorRol(usuario?.rol))}>
          {usuario?.rol === 'ESTUDIANTE' ? 'Volver a mis reservas' : 'Volver a espacios'}
        </Button>
      </div>
    </div>
  );
}
