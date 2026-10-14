import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo.jsx';
import RoleBadge from './RoleBadge.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const linkCls = ({ isActive }) =>
  `text-sm font-medium ${isActive ? 'text-brand' : 'text-ink/80 hover:text-brand'}`;

function CampusSelect() {
  return (
    <button type="button" className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink/80 hover:bg-page">
      Campus Monterrico ▾
    </button>
  );
}

/** Barra superior para visitantes (sin sesión). */
export function PublicNav({ hideLogin = false, hideRegister = false }) {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
            <a href="/#espacios" className="text-sm font-medium text-ink/80 hover:text-brand">Espacios</a>
            <a href="/#reglas" className="text-sm font-medium text-ink/80 hover:text-brand">Reglas de uso</a>
            <a href="/#ayuda" className="text-sm font-medium text-ink/80 hover:text-brand">Ayuda</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block"><CampusSelect /></span>
          {!hideLogin && <Link to="/login" className="rounded-lg px-4 py-2 text-sm font-semibold text-brand hover:bg-brand-light">Ingresar</Link>}
          {!hideRegister && <Link to="/registro" className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark">Crear cuenta</Link>}
        </div>
      </div>
    </header>
  );
}

const linksByRole = {
  ESTUDIANTE: [['/buscar', 'Buscar espacios'], ['/mis-reservas', 'Mis reservas'], ['/mis-incidencias', 'Mis incidencias'], ['/mi-cuenta', 'Mi cuenta']],
  ENCARGADO: [['/espacios', 'Espacios'], ['/bandeja', 'Bandeja del día'], ['/bloqueos', 'Bloqueos'], ['/incidencias', 'Incidencias']],
};

/** Barra superior para usuarios con sesión (estudiante o encargado). */
export function AppNav({ showCampus = true }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const role = user?.role || 'ESTUDIANTE';
  const links = linksByRole[role] || linksByRole.ESTUDIANTE;
  const initials = user ? (user.nombres[0] + user.apellidos[0]).toUpperCase() : 'CR';
  const shortName = user ? `${user.nombres.split(' ')[0]} ${user.apellidos.split(' ')[0]}` : 'Camila Rojas';

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-10">
          <Logo to="/mi-cuenta" />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
            {links.map(([to, text]) => (
              <NavLink key={to} to={to} className={linkCls}>{text}</NavLink>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {showCampus && <span className="hidden sm:block"><CampusSelect /></span>}
          <RoleBadge role={role} />
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-page"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-xs font-bold text-white">{initials}</span>
              <span className="hidden text-sm font-medium sm:block">{shortName} ▾</span>
            </button>
            {open && (
              <div className="absolute right-0 z-20 mt-2 w-48 rounded-lg border border-line bg-white py-1 shadow-lg">
                <Link to="/mi-cuenta" onClick={() => setOpen(false)} className="block px-4 py-2 text-sm hover:bg-page">Mi cuenta</Link>
                <button
                  type="button"
                  onClick={() => { logout(); navigate('/login'); }}
                  className="block w-full px-4 py-2 text-left text-sm text-danger hover:bg-page"
                >
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
