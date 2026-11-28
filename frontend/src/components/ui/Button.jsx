import { claseBoton } from './estilosBoton.js';

// Botón común. Variantes: primary, outline, ghost, danger, danger-outline, neutral (ver estilosBoton.js).
export default function Button({ variant = 'primary', loading = false, loadingText = 'Cargando…', className = '', children, disabled, ...props }) {
  return (
    <button
      disabled={disabled || loading}
      aria-busy={loading}
      className={claseBoton(variant, `disabled:cursor-not-allowed ${className}`)}
      {...props}
    >
      {loading && (
        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".3" strokeWidth="3" />
          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {loading ? loadingText : children}
    </button>
  );
}
