import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

// Al cambiar de página se vuelve arriba; si la URL trae #ancla (p. ej. /#reglas), se baja hasta ella.
function DesplazamientoPorRuta() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      // Espera a que la página pinte la sección.
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 50);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

// Estructura común: cabecera según la sesión, contenido y pie.
// Se usa como ruta padre en App.jsx, así ninguna página repite la cabecera.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-page text-ink">
      <DesplazamientoPorRuta />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

// Contenedor con márgenes para las vistas de la aplicación (catálogo, búsqueda, reservas).
export function Contenedor() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <Outlet />
    </div>
  );
}
