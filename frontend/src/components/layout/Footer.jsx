import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const CONTENEDOR = 'mx-auto w-full max-w-7xl px-4 sm:px-6';

// Pie del mockup: cambia según el rol (el encargado ve su panel y soporte).
export default function Footer() {
  const { usuario } = useAuth();
  const { pathname } = useLocation();
  const esEncargado = usuario?.rol === 'ENCARGADO';
  const esLanding = pathname === '/';

  return (
    <footer id="ayuda" className="mt-auto bg-[#152322] text-xs text-white/75">
      <div className={`${CONTENEDOR} flex flex-wrap items-center justify-between gap-3 py-5`}>
        <p>
          {esEncargado
            ? 'Universidad de Lima · Panel de encargado · Campus Monterrico'
            : `Universidad de Lima · Campus Monterrico${esLanding ? ' · Av. Javier Prado Este 4600' : ''}`}
        </p>
        <div className="flex flex-wrap gap-6">
          {esEncargado ? (
            <>
              <span>Manual de operación</span>
              <a href="mailto:soporte.reservas@ulima.edu.pe" className="hover:text-white">soporte.reservas@ulima.edu.pe</a>
            </>
          ) : (
            <>
              <Link to="/#reglas" className="hover:text-white">Reglamento de uso</Link>
              {(usuario || esLanding) && <a href="mailto:reservas@ulima.edu.pe" className="hover:text-white">Mesa de ayuda</a>}
              <a href="mailto:reservas@ulima.edu.pe" className="hover:text-white">reservas@ulima.edu.pe</a>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
