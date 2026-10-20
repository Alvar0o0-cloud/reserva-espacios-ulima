import { Link } from 'react-router-dom';

export default function Footer({ variant = 'public' }) {
  return (
    <footer className="mt-auto bg-brand-dark text-sm text-white/80">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-6 py-5 lg:px-10">
        <p>
          Universidad de Lima · Campus Monterrico
          {variant === 'landing' && ' · Av. Javier Prado Este 4600'}
        </p>
        <div className="flex flex-wrap gap-6">
          <Link to="/#reglas" className="hover:text-white">Reglamento de uso</Link>
          {variant === 'public' || variant === 'landing' ? (
            <a href="mailto:reservas@ulima.edu.pe" className="hover:text-white">reservas@ulima.edu.pe</a>
          ) : (
            <>
              <a href="mailto:reservas@ulima.edu.pe" className="hover:text-white">Mesa de ayuda</a>
              <a href="mailto:reservas@ulima.edu.pe" className="hover:text-white">reservas@ulima.edu.pe</a>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
