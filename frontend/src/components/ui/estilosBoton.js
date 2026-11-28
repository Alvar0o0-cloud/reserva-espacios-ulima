// Variantes de botón del mockup. Se comparten entre <Button> y los enlaces con aspecto de botón.
export const VARIANTES_BOTON = {
  primary: 'bg-brand text-white hover:bg-brand-dark disabled:bg-[#E6EAEA] disabled:text-[#9BA9A6]',
  outline: 'border border-brand bg-white text-brand hover:bg-brand-light disabled:opacity-50',
  ghost: 'text-brand hover:bg-brand-light disabled:opacity-50',
  danger: 'bg-danger text-white hover:opacity-90 disabled:opacity-50',
  'danger-outline': 'border border-danger bg-white text-danger hover:bg-red-50 disabled:opacity-50',
  neutral: 'border border-line bg-white text-ink hover:bg-page disabled:opacity-50',
};

const BASE = 'inline-flex items-center justify-center gap-2 rounded-[4px] px-4 py-2.5 text-sm font-semibold transition-colors';

// Clases para <Link> con aspecto de botón: claseBoton('outline', 'w-full')
export const claseBoton = (variant = 'primary', extra = '') => `${BASE} ${VARIANTES_BOTON[variant]} ${extra}`;
