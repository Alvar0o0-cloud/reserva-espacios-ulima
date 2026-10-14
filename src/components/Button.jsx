const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark disabled:bg-brand/60',
  outline: 'border border-line bg-white text-ink hover:bg-page',
  danger: 'bg-danger text-white hover:opacity-90',
  ghost: 'text-brand hover:bg-brand-light',
};

export default function Button({ variant = 'primary', loading = false, loadingText = 'Cargando…', className = '', children, disabled, ...props }) {
  return (
    <button
      disabled={disabled || loading}
      aria-busy={loading}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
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
