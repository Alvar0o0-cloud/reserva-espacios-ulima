import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo.jsx';
import SelectorCampus from './SelectorCampus.jsx';
import RoleBadge from '../ui/RoleBadge.jsx';
import { claseBoton } from '../ui/estilosBoton.js';
import { rutaInicioPorRol, useAuth } from '../../context/AuthContext.jsx';

// Menú por rol, como en los mockups. Solo vistas dentro del alcance (HU-1 a HU-4).
const MENUS = {
  VISITANTE: [
    ['/espacios', 'Espacios'],
    ['/#reglas', 'Reglas de uso'],
    ['/#ayuda', 'Ayuda'],
  ],
  ESTUDIANTE: [
    ['/buscar', 'Buscar espacios'],
    ['/mis-reservas', 'Mis reservas'],
    ['/mi-cuenta', 'Mi cuenta'],
  ],
  ENCARGADO: [['/encargado/espacios', 'Espacios']],
};

const claseEnlace = ({ isActive }) => `text-sm ${isActive ? 'font-semibold text-brand' : 'text-muted hover:text-brand'}`;

const CONTENEDOR ='mx-auto w-full max-w-7xl px-4 sm:px-6';

export default function Header() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const rol = usuario?.rol ?? 'VISITANTE';
  const enlaces = MENUS[rol] ?? MENUS.VISITANTE;

  const iniciales = usuario ? `${usuario.nombres[0]}${usuario.apellidos[0]}`.toUpperCase() : '';
  const nombreCorto = usuario ? `${usuario.nombres.split(' ')[0]} ${usuario.apellidos.split(' ')[0]}` : '';
  // Como en los mockups: en el login no se repite "Ingresar" ni en el registro "Crear cuenta".
  const mostrarIngresar = pathname !== '/login';
  const mostrarCrearCuenta = !pathname.startsWith('/registro');

  function cerrarSesion() {
    setMenuAbierto(false);
    logout();
    navigate('/login');
  }

  return (
    <header className="border-b border-line bg-white">
      <div className={`${CONTENEDOR} flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3`}>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <Logo to={usuario ? rutaInicioPorRol(rol) : '/'} />
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-1" aria-label="Principal">
            {enlaces.map(([ruta, texto]) =>
              ruta.includes('#') ? (
                <Link key={ruta} to={ruta} className="text-sm text-muted hover:text-brand">{texto}</Link>
              ) : (
                <NavLink key={ruta} to={ruta} end={ruta === '/espacios'} className={claseEnlace}>{texto}</NavLink>
              ),
            )}
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SelectorCampus />
          {usuario ? (
            <>
              <RoleBadge role={rol} />
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuAbierto((v) => !v)}
                  aria-expanded={menuAbierto}
                  aria-haspopup="menu"
                  className="flex items-center gap-2 rounded-[4px] px-1.5 py-1 hover:bg-page"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-light text-[11px] font-bold text-brand-dark">{iniciales}</span>
                  <span className="text-sm font-medium text-ink">{nombreCorto} ▾</span>
                </button>
                {menuAbierto && (
                  <div role="menu" className="absolute right-0 z-30 mt-2 w-48 rounded-[4px] border border-line bg-white py-1 shadow-lg">
                    <Link role="menuitem" to="/mi-cuenta" onClick={() => setMenuAbierto(false)} className="block px-4 py-2 text-sm hover:bg-page">
                      Mi cuenta
                    </Link>
                    <button role="menuitem" type="button" onClick={cerrarSesion} className="block w-full px-4 py-2 text-left text-sm text-danger hover:bg-page">
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {mostrarIngresar && <Link to="/login" className={claseBoton('outline', 'px-4 py-2 text-xs')}>Ingresar</Link>}
              {mostrarCrearCuenta && <Link to="/registro" className={claseBoton('primary', 'px-4 py-2 text-xs')}>Crear cuenta</Link>}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
